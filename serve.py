"""Open the static simulator on this machine with Python 3.9+."""
import os,sys,webbrowser
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
base = (Path(__file__).resolve().parent/'docs').resolve()
class Local(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript','.geo':'application/octet-stream','.bin':'application/octet-stream'}
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(base),**kwargs)
    def list_directory(self,path):self.send_error(404)
    def send_head(self):
        if self.headers.get('Host')!='127.0.0.1:'+str(self.server.server_port) or base not in Path(self.translate_path(self.path)).resolve().parents and self.translate_path(self.path).rstrip('/\\')!=str(base):
            self.send_error(403)
            return
        return super().send_head()
    def log_message(self,*args): pass
with ThreadingHTTPServer(('127.0.0.1',0),Local) as server:
    url = 'http://127.0.0.1:'+str(server.server_port)+'/'
    print('Campus Founder  '+url+'\nKeep this window open. Press Ctrl+C to stop.',flush=True)
    if '--open' in sys.argv:webbrowser.open(url)
    try:server.serve_forever()
    except KeyboardInterrupt:pass
