#!/usr/bin/env python3
"""Append verified independent task packs without changing existing task IDs or ordering."""
import json,re,sys
from pathlib import Path
src=Path(__file__).resolve().parents[1]/'source/base.html'
s=src.read_text();off=s.index('const data22=');d=json.JSONDecoder().raw_decode(s[off+len('const data22='):].lstrip())[0]
ids={q['id'] for q in d['tasks']};tracks={q['track'] for q in d['tasks']};items=[]
for name in sys.argv[1:]:
 p=json.loads(Path(name).read_text());assert isinstance(p,list),name
 for q in p:
  assert q['id'] not in ids,('duplicate',q['id'])
  assert q.get('track') in tracks and all(q.get(k) for k in ('title','topic','text','why','sources')),q['id']
  assert q.get('networks') or (q.get('fields') and all(f.get('label') and f.get('explanation') for f in q['fields'])),q['id']
  ids.add(q['id']);items.append(q)
if not items:raise SystemExit('Pass one or more verified JSON packs.')
m=re.search(r'"tasks"\s*:\s*\[',s[off:]);start=off+m.end()-1;arr,end=json.JSONDecoder().raw_decode(s[start:]);pos=start+end-1
while s[pos-1].isspace():pos-=1
s=s[:pos]+',\n'+',\n'.join(json.dumps(q,ensure_ascii=False,indent=2) for q in items)+s[pos:]
src.write_text(s)
print('Appended',len(items),'tasks; total',len(ids))
