#!/usr/bin/env python3
"""Import visually reviewed JPEGs, their open-license metadata and aspect ratios."""
import json,re,shutil,sys
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1]
metadata,folder=Path(sys.argv[1]),Path(sys.argv[2])
rows=json.loads(metadata.read_text());dest=root/'source/histo'
assert rows and isinstance(rows,list)
dims={};files=[]
for a in rows:
 name=a['output'];assert re.fullmatch(r'h\d{2,4}\.jpg',name),name
 src=folder/name;target=dest/name
 assert src.is_file() and not target.exists() and name not in files,name
 assert all(a.get(k) for k in ('author','license','licenseUrl','url')),name
 assert a['url'].startswith('https://') and a['licenseUrl'].startswith('https://'),name
 with Image.open(src) as im:
  assert im.format=='JPEG' and list(im.size)==a['outputSize'],name
  im.verify()
 dims[src.stem]=a['outputSize'];files.append(name)
p=root/'source/base.html';s=p.read_text();i=s.index('const photoDims31=')+len('const photoDims31=');old,end=json.JSONDecoder().raw_decode(s[i:]);assert not set(old)&set(dims)
destMetadata=dest/metadata.name;assert not destMetadata.exists()
for name in files:shutil.copy2(folder/name,dest/name)
shutil.copy2(metadata,destMetadata)
old.update(dims);p.write_text(s[:i]+json.dumps(old,separators=(',',':'))+s[i+end:])
print('Imported',len(files),'verified source JPEGs; unverified R2 keys remain bundled until live checksum.')
