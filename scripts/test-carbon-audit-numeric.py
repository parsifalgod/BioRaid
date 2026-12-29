import json,math
from pathlib import Path
from fractions import Fraction as F
import sys
p=Path(sys.argv[1]) if len(sys.argv)>1 else Path('bioraid-account-site/.sites-checkout/source/base.html')
s=p.read_text();i=s.index('const data22=')+len('const data22=');d=json.loads(s[i:s.index(';\n',i)])
tasks={q['id']:q for q in d['tasks']}
vals={
'carbnew05':[2], 'carbnew06':[6*2], 'carbnew07':[9], 'carbnew08':[15*(2-1)],'carbnew11':[9], 'carbnew12':[6+4],
'carbexp01':[F(9)+F(3,2),F(5)+F(5,2)],
'carbexp03':[8*(4+2),8*(4+2-2)],'carbexp04':[F(75,30)], 'carbexp05':[60*F(20,100),60*(F(85,100)-F(20,100))],
'carbexp07':[F(6,2)], 'carbexp08':[15*F(5,2)], 'carbexp10':[15*F(80,100)],'carbexp19':[18*F(2,3)],'carbexp21':[12*3,12*4],
'carbexp24':[12,12], 'carbexp27':[F(4+9,2)], 'carbexp28':[100-35], 'carbexp29':[F(120*2*3,3*2+2*3+2*3),F(2,120)],
'carbexp30':[F(45,30),45*2], 'draw8new01':[20+20*F(3,4)*F(4,5),20*F(3,4),20*F(3,4)*F(4,5)*(1-1)]
}
vals['carbexp01']=[v/12 for v in vals['carbexp01']]
ids=[f'carbnew{i:02}' for i in range(1,14)]+[f'carbexp{i:02}' for i in (1,3,4,5,7,8,10,19,21,24,27,28,29,30)]+['draw8new01']
count=0
for id in ids:
 numeric=[f['value'] for f in tasks[id]['fields'] if 'value' in f]; expected=vals.get(id,[])
 assert len(numeric)==len(expected),(id,numeric,expected)
 for actual,exp in zip(numeric,expected):
  assert math.isclose(actual,float(exp),rel_tol=1e-10,abs_tol=1e-10),(id,actual,exp)
  count+=1
print(f'PASS: exact {len(ids)}-task sample, {count} numeric fields checked independently.')
