import http.server,json,os
os.chdir('/tmp/srv')
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Access-Control-Allow-Origin','*'); super().end_headers()
    def do_GET(self):
        if self.path.startswith('/latest.json'):
            v=open('/tmp/latest').read().strip(); u=f'http://localhost:8123/{v}/'
            b=json.dumps({'tag_name':'v'+v,'assets':[{'name':n,'browser_download_url':u+n} for n in('web-n2.zip','web-n2.zip.sig')]}).encode()
            self.send_response(200); self.send_header('Content-Type','application/json'); self.end_headers(); self.wfile.write(b)
        else: super().do_GET()
http.server.ThreadingHTTPServer(('',8123),H).serve_forever()
