#!/usr/bin/env python3
"""Merge only reviewed standalone exam projections. Keep the underlying practice tasks unchanged."""
from pathlib import Path
import json,sys
src=Path(__file__).resolve().parents[1]/'source/base.html'
s=src.read_text();i=s.index('const data22=')+len('const data22=');d=json.JSONDecoder().raw_decode(s[i:].lstrip())[0];byid={q['id']:q for q in d['tasks']}
i=s.index('const olympBank73=')+len('const olympBank73=');old,end=json.JSONDecoder().raw_decode(s[i:]);items={(x['id'],x['index'],x['part']):x for x in old}
def typ(f):
 return (f.get('responseType') or f.get('mode') or ('match' if 'left' in f else 'choice' if 'options' in f else 'text')) if f.get('type')=='diagram' else f.get('type','text' if 'accept' in f else 'num')
for file in sys.argv[1:]:
 for c in json.loads(Path(file).read_text()):
  q=byid[c['id']];f=q['fields'][c['index']];t=typ(f);n=c['part']
  assert (n==1 and t=='choice' and len(f['options'])==4 or n in (2,3) and t=='tf' and f['olympPart']==n and len(f['options'])==5 or n==4 and t=='match' or n==5 and t in ('num','numeric','number')),c
  assert all(r!=c['index'] and (q['fields'][r].get('svg') or q['fields'][r].get('diagram')) for r in c['referenceIndices']),c
  items[(c['id'],c['index'],c['part'])]=c
src.write_text(s[:i]+json.dumps(list(items.values()),ensure_ascii=False,separators=(',',':'))+s[i+end:])
from collections import Counter
print('Curated candidates:',dict(sorted(Counter(x['part'] for x in items.values()).items())), 'total',len(items))
