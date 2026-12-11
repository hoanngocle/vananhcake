"""Local, read-only preview of supplied snapshots for visual comparison. Not part of the app."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit, unquote
ROOT = Path(__file__).resolve().parent.parent
ROUTES = {'/':'home/index.html','/menu':'menu/shop.html','/contact':'contact/contact.html','/shop':'menu/shop.html'}
class Reference(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        path = unquote(urlsplit(path).path)
        if path in ROUTES: return str(ROOT/ROUTES[path])
        if path == '/cart/getCount': return str(ROOT/'home/cart/getCount.html')
        relative = path.lstrip('/')
        for folder in ['home','menu','contact']:
            candidate = (ROOT/folder/relative).resolve()
            if candidate.is_relative_to(ROOT/folder) and candidate.is_file() and not candidate.read_bytes().startswith(b'No Content:'): return str(candidate)
        return str(ROOT/'home'/'__missing_reference_asset__')
    def log_message(self, *args): pass
print('Reference snapshots: http://127.0.0.1:3100', flush=True)
ThreadingHTTPServer(('127.0.0.1',3100),Reference).serve_forever()
