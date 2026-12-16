"""Opcional: recuperar originales desde tu computadora si el servidor sigue activo."""
import json, urllib.request, pathlib, concurrent.futures
root=pathlib.Path(__file__).resolve().parent; data=json.loads((root/'recursos.json').read_text());
def fetch(item):
 path=root/item['path']; path.parent.mkdir(parents=True,exist_ok=True)
 try:
  req=urllib.request.Request(item['url'],headers={'User-Agent':'Mozilla/5.0','Referer':'https://elenaygerardo.mardenubes.mx/'})
  with urllib.request.urlopen(req,timeout=20) as r: b=r.read();ct=r.headers.get('Content-Type','')
  valid=(b.startswith(b'\xff\xd8\xff') or b.startswith(b'\x89PNG\r\n\x1a\n')) if item['tipo']=='fondo' else b[:4] in (b'wOF2',b'wOFF',b'OTTO',b'\x00\x01\x00\x00')
  if not valid:raise ValueError('No es un archivo del tipo esperado')
  path.write_bytes(b); print('OK',path.name);return item['path']
 except Exception as e:print('FALTA',path.name,str(e));return None
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool: ok=set(pool.map(fetch,data['recursos']))
import re
faces=[]
for face in data['font_faces']:
 refs=re.findall(r'url\("\.\./([^\"]+)"\)',face)
 if refs and all((root/p).is_file() for p in refs):faces.append(face)
(root/'css/fuentes.css').write_text('\n'.join(faces),encoding='utf-8');print('Descargados:',len(ok-{None}),'de',len(data['recursos']))
