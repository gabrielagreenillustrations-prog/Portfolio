#!/usr/bin/env python3
"""Local dev server with SPA fallback — mirrors the Vercel rewrite so deep links
like /work/n1co-assistant load index.html instead of 404ing. Run from repo root:
    python3 scripts/dev-server.py           # http://localhost:8000
Only for local preview; production uses vercel.json.
"""
import os
from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT = 8000


class SPAHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.translate_path(self.path)
        # If the request doesn't map to a real file/dir, serve index.html.
        if not os.path.exists(path) or os.path.isdir(path) and not os.path.exists(os.path.join(path, "index.html")):
            if "." not in os.path.basename(self.path.split("?")[0]):
                self.path = "/index.html"
        return super().do_GET()


if __name__ == "__main__":
    print(f"Dev server (SPA fallback) → http://localhost:{PORT}")
    HTTPServer(("", PORT), SPAHandler).serve_forever()
