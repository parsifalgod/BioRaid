#!/usr/bin/env python3
"""Restore the byte-exact exported source if no editable copy exists."""
from pathlib import Path
import gzip, hashlib
root=Path(__file__).resolve().parents[1]
source=root/'source'/'base.html'
if not source.exists():
    data=gzip.decompress((root/'source'/'base.html.gz').read_bytes())
    expected=(root/'source'/'base.html.sha256').read_text().split()[0]
    if hashlib.sha256(data).hexdigest()!=expected:
        raise SystemExit('Export source checksum mismatch')
    source.write_bytes(data)
    print('Restored source/base.html (SHA-256 verified)')
