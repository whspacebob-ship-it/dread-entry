from scipy.io.wavfile import read,write
import numpy as np,glob
from scipy import signal
R=44100
rng=np.random.default_rng(57)
bank={}
for f in sorted(glob.glob('*.wav')):
 r,x=read(f);x=x.astype(float).reshape(len(x),-1).mean(1)
 x=x[np.argmax(abs(x)>.024*max(abs(x))):]
 bank[f]=x/max(np.sqrt(np.mean(z*z)) for z in np.array_split(x,len(x)//4300))
files=list(bank)
groups={'h':{57:0,60:1,50:2,43:3},'b':{50:14,41:15,53:16},'s':{36:11,50:12,43:13},'v':{69:5,62:6},'t':{47:4}}
def note(at,group,n,d,v,pan=0,rev=False):
 if type(group)==str:
  g=groups[group];base=min(g,key=lambda b:abs(b-n));i=g[base];shift=n-base
 else:i=group;shift=n
 x=bank[files[i]]
 ratio=2**(shift/12)
 u=np.arange(min(int(d*R),int(len(x)/ratio)))
 a=np.interp(u*ratio,np.arange(len(x)),x)
 a*=np.minimum(1,u/160)*np.minimum(1,(len(a)-u)/min(.29*R,len(a)*.36))**1.5
 if rev:a=a[::-1]
 j=int(at*R)
 mix[j:j+len(a)]+=a[:,None]*v*np.sqrt([1-pan,1+pan])
def horns(a,n,d,v):
 for delay,bend,p in [(0,0,-.4),(.017,.068,.19),(.031,-.055,-.13)]:
  note(a+delay,'h',n+bend,d,v*.42,p)
def low(a,n,d,v):
 note(a,'b',n,d,v*.76,.35)
 note(a+.026,'b',n-.055,d,v*.45,-.21)
def drum(a,v):
 note(a,7,0,2.45,v)
 note(a+.01,8,-2,.85,v*.6,.14)
def hit(a,n):
 drum(a,1.25);note(a,9,-2,3,.36,.34);note(a,'t',n,1.6,.73,-.2)
for k,key in enumerate(['sky','maw','king']):
 mix=np.zeros((R*10,2))
 if k==0:
  note(0,9,-7,2.16,.31,-.55,True)
  note(.03,'v',74,2.04,.27,-.6)
  for j,n in enumerate([38,45,38,39,38,45,38,39,41,45]):
   note(.04+j*.172,'s',n,.36,.32+j*.048,-.32)
  for a,n,d,v in [(.18,57,.58,.42),(.86,58,.74,.65),(2.2,62,1.12,1.2),(3.48,60,.42,.85),(3.94,58,.4,.9),(4.4,57,1.16,1),(5.76,51,.53,.9),(6.46,50,1.88,1.18)]:horns(a,n,d,v)
  for a,n,d in [(2.2,38,.72),(3.12,38,.35),(3.49,41,.62),(4.4,45,.9),(5.76,39,.52),(6.46,38,2)]:
   low(a,n,d,.9);note(a,'t',n,.79,.75)
  hit(2.2,38);hit(6.46,38)
  for j in range(8):note(4.41+j*.157,'s',[38,45,41,39][j%4],.34,.61,-.32)
  note(6.48,'v',69,1.94,.25,-.5)
 elif k==1:
  note(0,10,-10,3,.52)
  for a in [.28,1.33,2.2,3.7,4.36,5.04,6.46]:drum(a,.68 if a<2 else 1.12)
  for a,n,d in [(.24,36,.72),(1.3,35,.61),(2.2,32,1.42),(3.7,32,.51),(4.36,32,.52),(5.04,38,1.05),(6.46,32,2.15)]:
   low(a,n,d,.42 if a<2 else 1.06);note(a,'s',n+12,.56,.71,-.3)
  for a,n,d in [(2.22,51,1.24),(3.71,52,.46),(4.37,51,.52),(5.05,50,1.05),(6.46,44,2.22)]:horns(a,n,d,.78)
  note(2.21,10,-6,5,.49);note(5.07,9,-10,1.33,.36,.32,True)
  note(6.46,10,-8,3.47,.52)
 else:
  note(0,'v',67,2.24,.31,-.5)
  for j in range(12):note(.1+j*.15,'t',43,.27,.1+.04*j,.28)
  for a,n,d in [(.16,50,.61),(.86,55,.55),(1.48,58,.4),(2.2,62,1.35),(3.65,65,.51),(4.23,63,.52),(4.82,62,.72),(5.63,60,.58),(6.46,67,2.21)]:
   horns(a,n,d,.72 if a<2 else 1)
   if a>2:horns(a+.04,n-7,d,.46)
  for a,n in [(2.2,43),(3.65,41),(4.82,46),(5.63,48),(6.46,43)]:
   low(a,n,1,.86);note(a,'s',n,.5,.63,-.28)
  hit(2.2,43);hit(6.46,43)
  note(6.48,'v',74,2.46,.32,-.5)
 t=np.arange(R*3)/R
 for i in range(2):
  ir=signal.sosfilt(signal.butter(2,[125,6300],fs=R,btype='band',output='sos'),rng.normal(size=len(t)))*np.exp(-3.25*t)*(t>.03)
  mix[:,i]+=.33*signal.fftconvolve(mix.mean(1),ir/np.linalg.norm(ir))[:len(mix)]
 mix=signal.sosfilt(signal.butter(2,30,fs=R,btype='highpass',output='sos'),mix,axis=0)
 mix*=np.clip((10-np.arange(len(mix))/R)[:,None]/1.2,0,1)
 mix=np.tanh(mix/(mix.std()*5))
 write('sounds/'+key+'.wav',R,(mix*[18400,17700,16700][k]/max(abs(mix.ravel()))).astype('int16'))
