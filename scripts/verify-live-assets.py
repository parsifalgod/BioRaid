#!/usr/bin/env python3
"""Verify owner-private reference assets using a short-lived Sites service token on stdin.
No account data access. Run from a built checkout, passing its verified live URL.
"""
import base64, hashlib, json, sys, time, urllib.request, urllib.parse
from pathlib import Path
root=Path(__file__).resolve().parents[1]
url=sys.argv[1].rstrip('/')
assert urllib.parse.urlparse(url).scheme=='https' and urllib.parse.urlparse(url).hostname.endswith('.chatgpt.site')
token=sys.stdin.readline().strip();assert token
headers={'OAI-Sites-Authorization':'Bearer '+token,'Content-Type':'application/json'}
def digest(data):return hashlib.sha256(data).hexdigest()
photo_files=sorted((root/'source/histo').glob('*.jpg'))
zoo_records=json.loads((root/'source/zoo-specimens.json').read_text())
# Match insertion order used in build-game.py / Object.values(ZOO_ASSETS).
zoo_files=list(dict.fromkeys(p['file'] for q in zoo_records for p in q['images']))
manifest=root/'source/assets-r2-verified.json'
prior=set(json.loads(manifest.read_text())) if '--incremental' in sys.argv and manifest.exists() else set()
def batch_starts(expected,known):
 if not known:return list(range(0,len(expected),12))
 selected={i//12*12 for i,key in enumerate(expected) if key not in known}
 if expected:selected.update((0,(len(expected)-1)//12*12))
 return sorted(selected)
def verify(path,expected):
 assert len(set(expected))==len(expected)
 verified=set();starts=batch_starts(expected,prior)
 for start in starts:
  # Sites may temporarily route individual requests to the immediately previous
  # worker during deployment propagation. Retry only an older manifest count;
  # mismatched keys at the expected count and newer versions still fail closed.
  for attempt in range(5):
   req=urllib.request.Request(url+path,data=json.dumps({'start':start}).encode(),headers=headers,method='POST')
   with urllib.request.urlopen(req,timeout=60) as r: v=json.load(r)
   total=v.get('total')
   if not isinstance(total,int) or total>=len(expected) or attempt==4:break
   print(path,'previous deployment count',total,'expected',len(expected),'retrying batch',start,flush=True)
   time.sleep(min(2**attempt,8))
  exact=expected[start:start+12]
  assert v['total']==len(expected) and v['verified']==len(exact) and v['next']==start+len(exact) and v['keys']==exact,(path,start,v.get('total'),len(expected))
  verified.update(v['keys'])
  print(path,start+len(exact),'/',len(expected),'verified this run',len(verified),flush=True)
 assert set(expected)<=verified|prior
 print(path,'all expected keys accounted for;',len(verified),'remote-verified this run;',len(expected)-len(verified),'previous verified immutable keys',flush=True)
 return expected
if '--seed' in sys.argv:
 keys=verify('/api/histo-maintenance',['histo/'+digest(f.read_bytes()) for f in photo_files])
 keys+=verify('/api/asset-maintenance',['zoo/'+digest((root/'source/zoo-assets'/f).read_bytes()) for f in zoo_files])
 manifest.write_text(json.dumps(sorted(keys),indent=2)+'\n')
 print('PASS: immutable R2 manifest complete; new and sampled keys remotely verified (full with no --incremental).',flush=True)
if '--offline' in sys.argv:
 offline=(root/'offline.html').read_text()
 placeholder='const photoAssets28={};';assert offline.count(placeholder)==1
 slot=offline.rfind('<script>\n',0,offline.index(placeholder));assert slot>=0
 expected_hash=hashlib.sha256();expected_size=0
 def chunks():
  yield offline[:slot].encode()
  for f in photo_files:
   assert f.stem.startswith('h') and f.stem[1:].isascii() and f.stem[1:].isdigit()
   yield ('<script type="application/octet-stream" id="br-photo-'+f.stem+'">').encode()
   yield base64.b64encode(f.read_bytes())
   yield b'</script>\n'
  yield offline[slot:].encode()
 for chunk in chunks():expected_size+=len(chunk);expected_hash.update(chunk)
 expected=expected_hash.hexdigest();size=0;h=hashlib.sha256()
 print('Expected',expected_size,'bytes,',len(photo_files),'photos,',expected,flush=True)
 req=urllib.request.Request(url+'/download-migration',headers=headers)
 with urllib.request.urlopen(req,timeout=90) as r:
  assert r.status==200 and 'text/html' in r.headers.get('Content-Type','')
  for chunk in iter(lambda:r.read(1024*1024),b''):size+=len(chunk);h.update(chunk)
 assert size==expected_size and h.hexdigest()==expected,(size,h.hexdigest())
 print('PASS: actual offline export byte exact',size,h.hexdigest(),flush=True)
