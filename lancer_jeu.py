#!/usr/bin/env python3
"""Lance le jeu Adilou Vacances sur un port fixe, accessible aussi sur tablette via le Wi-Fi."""
import functools
import http.server
import json
import os
import socket
import socketserver
import subprocess
import sys
import time
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))
BIND_HOST = "0.0.0.0"
CHECK_HOST = "127.0.0.1"
PORT = 8742
LOCAL_URL = f"http://{CHECK_HOST}:{PORT}/"


def get_lan_ip() -> str:
    for target in (("8.8.8.8", 80), ("10.255.255.255", 1)):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
                s.connect(target)
                ip = s.getsockname()[0]
                if ip and not ip.startswith("127."):
                    return ip
        except OSError:
            continue
    return "127.0.0.1"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?", 1)[0] == "/api/lan-info":
            ip = get_lan_ip()
            payload = json.dumps({
                "ip": ip,
                "port": PORT,
                "url": f"http://{ip}:{PORT}/",
            }).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        super().do_GET()

    def log_message(self, format, *args):
        pass


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


def is_server_running() -> bool:
    try:
        with socket.create_connection((CHECK_HOST, PORT), timeout=0.3):
            return True
    except OSError:
        return False


def serve_forever() -> None:
    handler = functools.partial(QuietHandler, directory=ROOT)
    with ReusableTCPServer((BIND_HOST, PORT), handler) as httpd:
        httpd.serve_forever()


def open_browser() -> None:
    try:
        subprocess.Popen(
            ["xdg-open", LOCAL_URL],
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
    except Exception:
        webbrowser.open(LOCAL_URL)


def main() -> None:
    if "--serve" in sys.argv:
        serve_forever()
        return

    if not is_server_running():
        subprocess.Popen(
            [sys.executable, os.path.abspath(__file__), "--serve"],
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
        deadline = time.monotonic() + 2.5
        while time.monotonic() < deadline:
            if is_server_running():
                break
            time.sleep(0.05)

    if os.environ.get("ADILOU_NO_OPEN") != "1":
        open_browser()


if __name__ == "__main__":
    main()
