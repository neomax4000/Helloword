"""Usa una voz de ElevenLabs ya generada (mp3 descargado) en lugar de Kokoro.

Uso:  python3 voz_eleven.py <id> <archivo.mp3>
Necesita guiones/<id>.eleven-bloques.json (inicio/fin de cada bloque, de las marcas de tiempo de ElevenLabs).
Deja kit/app/public/<id>/voz.wav (48 kHz mono) y words.json alineado con Whisper; luego corre mezcla_pro.py.
"""
import json, subprocess, sys
from comun import public
from alinear_pro import alinear

vid, mp3 = sys.argv[1], sys.argv[2]
D = public(vid)
D.mkdir(parents=True, exist_ok=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', mp3, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=7', '-ar', '48000', '-ac', '1', str(D / 'voz.wav')], check=True)
blocks = json.load(open(__file__.rsplit('/', 1)[0] + f'/guiones/{vid}.eleven-bloques.json'))
alinear(vid, blocks)
