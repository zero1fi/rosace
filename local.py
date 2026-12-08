# Le site sur http://localhost:4173, avec les mêmes adresses sans .html que sur GitHub
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

os.chdir(os.path.dirname(os.path.abspath(__file__)))


class Page(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = super().translate_path(path)
        return p + '.html' if not os.path.exists(p) and os.path.exists(p + '.html') else p


ThreadingHTTPServer(('127.0.0.1', 4173), Page).serve_forever()
