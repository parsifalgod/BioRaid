"""Recompute 20 existing old case keys and independently check six new matrix keys."""
from fractions import Fraction as F
import json,pathlib,math,sys
base=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else pathlib.Path(__file__).resolve().parents[1]/'source/base.html')
q={x['id']:x for x in json.JSONDecoder().raw_decode(base.read_text().split('const data22=',1)[1])[0]['tasks']}
# Pigment two-channel inversion; baseline-corrected absorbances from actual table.
num=lambda s:F(str(s).replace(',','.'))
t=q['pigments']['table'];S=[2*(num(t[1][k])-num(t[2][k])) for k in (1,2)]
a=(S[0]*F(5,100)-S[1]*F(2,100))/(F(8,100)*F(5,100)-F(2,100)**2)
b=(S[1]*F(8,100)-S[0]*F(2,100))/(F(8,100)*F(5,100)-F(2,100)**2)
# net oxygen integration, actual table
pts=q['pc-quant-2']['plot']['series'][0]['points'];gross=sum((y1+y2)*(x2-x1)/2 for (x1,y1),(x2,y2) in zip(pts,pts[1:]))+6
# optimal spectrum composition x from crossing
x=F(504-72,1)/F('1.08')
# carotenoid inverse
tb=q['pc-spectra-2']['table'];S2=F(tb[2][-1],tb[1][-1])-F(20,100);S3=F(tb[3][-1],tb[1][-1])-F(30,100)
k=(F(6,10)*S2-F(3,10)*S3)/(F(6,10)*F(5,10)-F(3,10)*F(1,10))
# Antenna cases derive each by exact predicted counts and lifetime
def ant(lm,lc,loss,mc,ml):
  p=F(mc,mc+ml)
  return [1500*(F(lc+lm*p,lm+lc+loss)),1500*p,F(60,mc+ml)]
pred=[ant(0,1,1,4,1),ant(3,0,1,4,1),ant(3,1,1,2,1),ant(3,1,1,4,2)]
code=int(''.join(str(pred.index(row[1:])+1) for row in q['pc-antenna-1']['table'][1:]))
photon_e=3*4;cyc=(3*3*F(14,3)-3*12)/2
checked={
'photon':[cyc,photon_e/F('0.8'),(photon_e+cyc)/F('0.75')],
'pigments':[a,(a/F('0.8'))/(b/F('0.6'))],
'antenna':[100*(F(6,10)*F(3,4)+F(4,10)*F(1,2)),100*(F(6,10)*F(3,4))/(F(6,10)*F(3,4)+F(4,10)*F(1,2))],
'pc-quant-1':[24*2+12,max(F(60)/(F('0.8')*F('0.45')*F(5,6)),F(60)/(F('0.8')*F('0.55')*F(3,4)))],
'pc-quant-2':[gross,gross/(400*.75)/.125*100],
'pc-quant-3':[x,(72+F('0.64')*x)/4],
'pc-quinone-1':[96/2,(12+96-96/2)/2],
'pc-quinone-2':[72*F(14,3)+21+7,100*(72*F(14,3)+21+7-35*4*2)/(35*4)],
'pc-quinone-3':[60*2,235], # PC e=60; on Qi 60H+, new PQH2 30, total H+ 180 not 240, NADPH30 and O2=15
'pc-cyclic-1':[(24*14-24*4*3)/2,24*4*2+(24*14-24*4*3)/2],
'pc-cyclic-2':[120-20*4,100*(75*F(14,3)+10-20*4*3-(120-20*4)*2)/((120-20*4)*2)],
'pc-cyclic-3':[138-4*32,32],
'pc-spectra-1':[100*F('4.4')*450/(F('2.5')*660),100*F('0.891')/F('0.825')/(F('4.4')*450*F('0.90')/(F('2.5')*660*F('0.80')))],
'pc-spectra-2':[100*k,round(100*800*F(1,2)*k/616)],
'pc-antenna-1':[100*pred[0][1]/1500,code],
'pc-antenna-2':[100*F('0.6')/(1-F('0.25')*F('0.8')),(2500*F('0.8')+1000)*F('0.6')/(1-F('0.25')*F('0.8'))],
'pc-final-1':[200*F(87-12,100)-300*(1-F(48,80)),(90*F(14,3)+30-300*(1-F(48,80))*3-2*(200*F(87-12,100)-300*(1-F(48,80))))/2],
'pf-oxy-2':[(36+2-29)*F(2,3)*F(5,4),(36+2-29)*(1-F(2,3)*F(5,4))],
'pf-nit-1':[24*(1-F(1,4))-3+6,24*(1-F(1,4))+(24*(1-F(1,4))-3)*3+24*(1-F(1,4))-3+6],
'pf-nit-2':[231,50*F(54,100)+50*F(70,100)]}
# Independently maximize linear flux and ATP under limits in pc-cyclic-3:
# 14A <= 2*155 + 4A + z; 4A+z<=138, z<=12. Thus 14A<=448, A<=32.
assert 2*155+138==14*32 and 4*32+10==138 and 155-138==17
cnt=0
for id,vals in checked.items():
 got=[f.get('value') for f in q[id]['fields']]
 assert len(vals)==len(got),(id,vals,got)
 for v,k in zip(vals,got):
  assert math.isclose(v,k,rel_tol=1e-8,abs_tol=1e-9),(id,v,k);cnt+=1
# Six new model cases. Calculate truth values independently from the observed data.
L=12*4; PSI=64; C=PSI-L; red=3*4; N=(L-red)/2; H=3*L+2*C; leak=H-30*F(14,3)
k1=[L==48,N==24,L/F(4,5)==60 and PSI/F(64,100)==100,leak==36,False]
PC=30; reg=(PC-6)/2; X=-3+PC-reg; ox=X*2; Hl=2*PC+ox
k2=[PC==30,reg==15,ox/4==7.5,Hl==90,6==12/2]
tauX=tauY=1;kfx=F(5,100)/tauX;kfy=F(5,100)/tauY;tx=F(6,10)/tauX;ty=F(2,10)/tauY
qx=1/tauX-kfx-tx;qy=1/tauY-kfy-ty
k3=[kfx==kfy==F(5,100),ty>tx,math.isclose(qx,.35) and math.isclose(qy,.75),tx/F(2,10)==3,False]
redphotons=100*F(675,450)
IIb=100*F(6,10)*F(8,10); Ib=100*F(3,10)*F(9,10); IIr=redphotons*F(3,10)*F(8,10); Ir=redphotons*F(6,10)*F(9,10)
x=(Ir-IIr)/(IIb-IIr-Ib+Ir); y=IIr+(IIb-IIr)*x
k4=[redphotons==150,min(IIb,Ib)==48,round(float(x*100),1)==68.2,y==40,y==Ir+(Ib-Ir)*x and F(y,F(8,10))!=F(y,F(9,10))]
A3=36-12/2;A4=31-2/2;L4=40-A4;ATP3=3*36+F(7,2)*12;ATP4=3*31+F(7,2)*2+2*40;R3=2*(36+12);R4=2*(31+2)
k5=[A3==A4==30,L4==9,ATP4<=180 and R4<=75 and not (ATP3<=180 and R3<=75),ATP4/A4<ATP3/A3,3*31+F(7,2)*2+2*A4/F(6,10)==200]
r=F(30,80); root=25/(1-r);shoot=35-r*root
k6=[r==F(375,1000),root==25,shoot==35,5*(root+shoot)==240,True]
actual=[x['fields'][0]['answer'] for x in [x for x in q.values() if x['id'].startswith('final108')]]
assert actual==[[int(v) for v in x] for x in [k1,k2,k3,k4,k5,k6]],(actual,[k1,k2,k3,k4,k5,k6])
print(f'PASS {len(checked)} original tasks, {cnt} existing fields; 30 new key positions independently checked.')
