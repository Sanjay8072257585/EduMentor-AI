"""
EduMentor AI - AppSail Server Entry Point
Runs a standalone HTTP web server for Zoho Catalyst AppSail.
"""

import os
import sys
import json
from http.server import HTTPServer, BaseHTTPRequestHandler
from socketserver import ThreadingMixIn

# Add functions directory to path to reuse router and controllers
FUNCTION_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "functions", "edu_mentor_ai_function"))
if FUNCTION_DIR not in sys.path:
    sys.path.insert(0, FUNCTION_DIR)

try:
    from routes.router import dispatch_request
except ImportError:
    dispatch_request = None


class MockCatalystResponse:
    def __init__(self):
        self.status_code = 200
        self.headers = {"Content-Type": "application/json"}
        self.body = ""

    def set_status_code(self, code):
        self.status_code = code

    def set_header(self, key, value):
        self.headers[key] = value

    def write(self, content):
        if isinstance(content, (dict, list)):
            self.body = json.dumps(content)
        else:
            self.body = str(content)

    def send(self, content):
        self.write(content)


class MockCatalystRequest:
    def __init__(self, path, method, headers, body_data):
        self._path = path
        self._method = method
        self._headers = headers
        self._body_data = body_data

    def get_url_path(self):
        return self._path

    def get_http_method(self):
        return self._method

    def get_headers(self):
        return self._headers

    def get_request_body(self):
        return self._body_data


class AppSailHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        self._handle_request("GET")

    def do_POST(self):
        self._handle_request("POST")

    def do_PUT(self):
        self._handle_request("PUT")

    def do_DELETE(self):
        self._handle_request("DELETE")

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def _handle_request(self, method):
        content_length = int(self.headers.get('Content-Length', 0))
        body_bytes = self.rfile.read(content_length) if content_length > 0 else b""
        body_str = body_bytes.decode('utf-8') if body_bytes else ""
        
        try:
            body_json = json.loads(body_str) if body_str else {}
        except Exception:
            body_json = {}

        cat_req = MockCatalystRequest(self.path, method, dict(self.headers), body_json)
        cat_resp = MockCatalystResponse()

        if dispatch_request:
            try:
                dispatch_request(cat_req, cat_resp)
            except Exception as e:
                cat_resp.status_code = 500
                cat_resp.body = json.dumps({"status": "error", "message": str(e)})
        else:
            if self.path == "/health" or self.path == "/":
                cat_resp.status_code = 200
                cat_resp.body = json.dumps({"status": "success", "message": "EduMentor-AI AppSail is running!"})
            else:
                cat_resp.status_code = 404
                cat_resp.body = json.dumps({"status": "error", "message": "Router not initialized"})

        self.send_response(cat_resp.status_code)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        for k, v in cat_resp.headers.items():
            self.send_header(k, v)
        self.end_headers()

        response_bytes = cat_resp.body.encode('utf-8') if isinstance(cat_resp.body, str) else str(cat_resp.body).encode('utf-8')
        self.wfile.write(response_bytes)

    def log_message(self, format, *args):
        print(f"[AppSail] {self.address_string()} - {format % args}")


class ThreadedHTTPServer(ThreadingMixIn, HTTPServer):
    """Handle requests in a separate thread."""


def run():
    port = int(os.environ.get("PORT", 8080))
    server_address = ('0.0.0.0', port)
    httpd = ThreadedHTTPServer(server_address, AppSailHandler)
    print(f"🚀 EduMentor-AI AppSail server listening on port {port}...")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping AppSail server.")
        httpd.server_close()


if __name__ == "__main__":
    run()
