"""Measure the exact embedded Golos glyph metrics; no browser/pixel rendering claimed."""
import base64, io, json, re, sys
from pathlib import Path
from PIL import ImageFont
s=Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).parent.parent/'source/base.html').read_text()
a=s.index('const data22=')+len('const data22=');q=json.loads(s[a:s.index(';\n',a)])['tasks']
font=ImageFont.truetype(io.BytesIO(base64.b64decode(re.search(r'@font-face\{font-family:Golos;font-weight:500;src:url\(data:font/ttf;base64,([^)]*)\)',s).group(1))),13)
charts=[(t['id'],o['plot']) for t in q for o in [t,*t.get('fields',[]),*t.get('examVisual73',[])] if 'plot' in o]
clipped=[(i,round(font.getlength(p['x']),1),round(font.getlength(p['y']),1)) for i,p in charts if font.getlength(p['x'])>318 or font.getlength(p['y'])>333]
assert len(clipped)>=8;print('Previously clipped by viewBox: '+str(clipped));assert dict((i,x) for i,x,y in clipped)['bot6-28']>600
for w in (320,390,1280):
    # CSS: .wrap 94%; .bx max960; .zCase clamp(13px,2.6vw,26px), border; .arPlot max520px; figcaption margin 7px each.
    available=min(520,min(w*.94,960)-2*min(26,max(13,.026*w))-2)-2-(2 if w<=760 else 12)-14
    maximum=0
    for _,p in charts:
        for dim in ('x','y'):
            text='Ось '+dim.upper()+': '+p[dim];lines=['']
            for word in text.split():
                candidate=(lines[-1]+' '+word).strip()
                if font.getlength(candidate)>available and lines[-1]:lines.append(word)
                else:lines[-1]=candidate
            # CSS overflow-wrap:anywhere also breaks any single overlong token.
            assert all(font.getlength(line)<=available for line in lines), (w,text)
            maximum=max(maximum,len(lines))
    print(f'{w}px: wrapping caption width >= {available:.1f}px, longest label <= {maximum} lines, no overlong token')
