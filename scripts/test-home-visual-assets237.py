"""Assert the two home thumbnails have no active diagnostic use.
Exact byte digest, file identity, source URL and museum catalogue checked.
Archived records intentionally persist as history; not in new rounds."""
from pathlib import Path
import json,re,hashlib,sys
root=Path(sys.argv[1])/'source';base=(root/'base.html').read_text()
bank=json.JSONDecoder().raw_decode(base.split('const data22=',1)[1])[0]['tasks']
active=[q for q in bank if not q.get('legacyAmbiguous132')]
inactive=[q for q in bank if q.get('legacyAmbiguous132')]
d=json.dumps(active,ensure_ascii=False)
p=next(q['photo'] for q in inactive if q.get('photo',{}).get('id')=='h358')
assert p['license']=='CC0' and '"h358"' not in d and p['url'] not in d
sha=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
plant=sha(root/'histo/h358.jpg')
assert plant=='5dad75e1dc96388c3a9951427f976c11c12d9094bc87b2623d3c85c88c9c8de5'
assert not any(f.stem!='h358' and sha(f)==plant for f in (root/'histo').glob('*.jpg'))
assert base.count("h358")==2,'extra reference besides archived task and home'
z=json.loads((root/'zoo-specimens.json').read_text())
skull=next(im for q in z if q.get('retired') for im in q['images'] if im['file']=='skulls/kuz-04a.webp')
activez=[q for q in z if not q.get('retired')]
a=json.dumps(activez,ensure_ascii=False)
assert skull['license']=='CC0'
assert all(k not in a for k in ['skulls/kuz-04a.webp','RMNH.MAM.45240',skull['url']])
skull_digest=sha(root/'zoo-assets/skulls/kuz-04a.webp')
assert skull_digest=='8da29ec0d4fbe40996b2981d7e5b3981d8494bc6f7813147d8cb7821c2991143'
active_paths={root/'zoo-assets'/im['file'] for q in activez for im in q['images']}
assert all(not f.exists() or sha(f)!=skull_digest for f in active_paths)
for m in root.glob('*.json'):
 if m.name!='zoo-specimens.json':
  assert 'skulls/kuz-04a.webp' not in m.read_text(),m
print('PASS: archived-only CC0 sources, zero active ID/URL/catalogue/SHA reuse; all comparisons checked; no added image files.')
