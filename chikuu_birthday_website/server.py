from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
import webbrowser
import mimetypes

ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)

mimetypes.add_type("audio/mpeg", ".mpeg")
mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("image/jpeg", ".jpg")
mimetypes.add_type("image/jpeg", ".jpeg")
mimetypes.add_type("image/svg+xml", ".svg")


class BirthdayHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


try:
    server = ThreadingHTTPServer(("127.0.0.1", 8000), BirthdayHandler)
except OSError as error:
    raise SystemExit(
        "Port 8000 is already in use. Close the existing birthday website "
        "window, or stop the program using port 8000, then run this app again."
    ) from error
port = server.server_address[1]
address = f"http://127.0.0.1:{port}/"

print("=" * 48)
print("Chikuu Birthday Website is running")
print(f"Open this address: {address}")
print("Keep this window open while using the website.")
print("Press Ctrl+C to stop the server.")
print("=" * 48)

try:
    webbrowser.open(address)
except Exception as error:
    print(f"Could not open the browser automatically: {error}")

try:
    server.serve_forever()
except KeyboardInterrupt:
    print("\nServer stopped.")
finally:
    server.server_close()
