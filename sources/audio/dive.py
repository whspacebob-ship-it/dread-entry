from scipy.io.wavfile import read,write
import numpy as np,glob
from scipy import signal
R=44100
rng=np.random.default_rng(57)
bank={}
for f in sorted(set(glob.glob('*.wav'))-{'old.wav'}):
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
 drum(a,1.25);note(a,9,-2,2.9,.36,.34);note(a,'t',n,1.6,.73,-.2)
if True:
 k=0
 key='dive'
 mix=np.zeros((R*10,2))
 note(.01,9,-9,1.83,.19,-.62,True)
 for a,n,d,v in [(.06,50,.31,.38),(.39,57,.34,.52),(.75,56,.97,.68),(2.2,50,.33,.94),(2.54,57,.32,1),(2.88,56,1.12,1.2),(4.24,53,.56,.85),(4.92,52,.31,.78),(5.26,53,.32,.9),(5.6,57,.65,.96),(6.28,61,.54,1),(7.08,62,1.87,1.18)]:
  horns(a,n,d,v)
 for a,n,d in [(2.2,38,1.19),(3.56,39,.54),(4.24,41,.61),(4.92,38,.62),(5.6,33,.6),(6.28,45,.48),(7.08,38,1.92)]:
  low(a,n,d,.95)
  note(a,'t',n,.78,.61,.35)
 for j,n in enumerate([38,45,50,45,39,46,51,46,41,48,53,48,38,45,50,45,33,40,45,52]):
  note(2.2+.17*j+rng.uniform(-.01,.01),'s',n,.32,.68 if j%4==0 else .39,-.38)
 hit(2.2,38)
 note(2.85,'v',68,1.25,.22,-.54)
 drum(4.24,.81)
 note(5.24,9,-4,1.55,.31,.54,True)
 for i in range(7):note(5.6+i*.17,'t',45,.32,.26+.06*i)
 hit(7.08,38)
 horns(7.11,57,1.65,.56)
 note(7.12,'v',74,1.88,.32,-.42)
 note(7.08,10,-4,2.88,.44)
 t=np.arange(R*3)/R
 for i in range(2):
  ir=signal.sosfilt(signal.butter(2,[125,6300],fs=R,btype='band',output='sos'),rng.normal(size=len(t)))*np.exp(-3.25*t)*(t>.03)
  mix[:,i]+=.33*signal.fftconvolve(mix.mean(1),ir/np.linalg.norm(ir))[:len(mix)]
 mix=signal.sosfilt(signal.butter(2,30,fs=R,btype='highpass',output='sos'),mix,axis=0)
 mix*=np.clip((10-np.arange(len(mix))/R)[:,None]/1.2,0,1)
 mix=np.tanh(mix/(mix.std()*5))
 write('sounds/'+key+'.wav',R,(mix*[18400,17700,16700][k]/max(abs(mix.ravel()))).astype('int16'))
