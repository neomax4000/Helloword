import json,subprocess,sys,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/helloword/kit/scripts/audio'); import kit as K
SR=48000
W={w['i']:w['s'] for w in json.load(open('/home/claude/helloword/kit/app/public/cam-cierre/words.json'))['words']}
v,_=sf.read('voz2.wav',dtype='float32')
TOTAL=32.46+2.4; N=int(TOTAL*SR); v=np.pad(v,(0,N-len(v)))[:N]
fx=np.zeros(N); rms=np.sqrt(np.mean(v[np.abs(v)>0.02]**2))
def add(x,t,db):
    g=rms*10**(db/20)/np.sqrt(np.mean(x**2)+1e-9); i=int(t*SR); j=min(N,i+len(x))
    if 0<=i<N: fx[i:j]+=x[:j-i]*g
add(K.impact(0.7),0.0,-12)
for t,up in [(W[13]-0.22,1),(W[21]-0.22,0),(W[31]-0.25,1),(W[67]-0.25,0),(W[89]-0.25,1)]: add(K.whoosh(0.28,up=bool(up)),t,-15)
add(K.riser(0.35),W[52]-0.45,-17); add(K.stamp(),W[54]-0.04,-11)
add(K.stamp(),W[61]-0.03,-13)
for i in [32,34,41,46]: add(K.pop(900,0.09),W[i]-0.05,-20)
for i in [75,78,81]: add(K.click(),W[i]-0.05,-19)
add(K.ding(1568,0.8),W[92]+0.05,-16); add(K.whoosh(0.3),32.46,-14)
subprocess.run(['python3','/home/claude/helloword/kit/scripts/audio/musica2.py',str(TOTAL),'mus.wav','3.6'],check=True)
m,_=sf.read('mus.wav',dtype='float32'); m=m[:N] if len(m)>=N else np.pad(m,((0,N-len(m)),(0,0)))
fade=np.ones(N); n=int(1.0*SR); fade[-n:]=np.linspace(1,0,n); m=m*fade[:,None]
sf.write('vfx.wav',np.stack([v+fx,v+fx],1).astype(np.float32),SR); sf.write('vonly.wav',v,SR); sf.write('m.wav',m.astype(np.float32),SR)
subprocess.run(['ffmpeg','-y','-v','error','-i','vfx.wav','-i','m.wav','-i','vonly.wav','-filter_complex',
 '[1:a]volume=0.30[m];[2:a]aformat=channel_layouts=stereo[sc];[m][sc]sidechaincompress=threshold=0.03:ratio=8:attack=10:release=280[md];[0:a][md]amix=inputs=2:duration=first:normalize=0[a]',
 '-map','[a]','-ar','48000','pre.wav'],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-i','pre.wav','-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr
I=float(json.loads(r[r.rfind('{'):r.rfind('}')+1])['input_i'])
out='/home/claude/helloword/kit/app/public/cam-cierre/mix.wav'
subprocess.run(['ffmpeg','-y','-v','error','-i','pre.wav','-af',f'volume={-14-I:.2f}dB,alimiter=limit=0.89:level=false','-ar','48000',out],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(r[r.rfind('{'):r.rfind('}')+1]); print('mix',j['input_i'],'LUFS pico',j['input_tp'])
