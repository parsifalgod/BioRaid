#!/usr/bin/env python3
"""Repack after editing source/base.html; leaves the editable file in place."""
from pathlib import Path
import gzip, hashlib
root=Path(__file__).resolve().parents[1]
source=root/'source'/'base.html'; data=source.read_bytes()
(root/'source'/'base.html.gz').write_bytes(gzip.compress(data, compresslevel=9, mtime=0))
(root/'source'/'base.html.sha256').write_text(hashlib.sha256(data).hexdigest()+'  base.html\n')
print('Updated exact compressed source; commit base.html.gz and base.html.sha256')
