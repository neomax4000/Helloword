"""VAC · Todo en un video (10 dic 2026). Genera los guiones de los 12 capítulos y los 10 minis de glosario.

Uso:  python3 vac_todo_gen.py
Deja  guiones/vac-todo-01..12.json y vac-glo-01..10.json  (voz 3, sin whoosh: tono institucional)
      ../../app/src/vac-todo-specs.json  (escena de cada bloque, título y pregunta escrita de cada pieza)

Fuentes (no hay ficha oficial; Brandon pidió usar lo que ya hay):
  repo vac.tsx / vac2.tsx / vacad.tsx (videos publicados), Notion «VAC — información, objeciones y operación»,
  «Serie VAC — Guiones de video», catálogo de productos (VAC por validar) y el mínimo de $100,000 al año que dio Brandon.
Pendientes para Cumplimiento: ver guiones/videos-producidos/vac-todo.md.
"""
import json
from pathlib import Path

HERE = Path(__file__).parent
G = HERE / 'guiones'
SRC = HERE.parent.parent / 'app' / 'src'

# Cada bloque: (dicho, subtítulo con cortes, escena)
# escenas: hook{k,big,sub} · title{k,light,bold} · list{k,items[[t,s]],hi,num,span} · split{k,a[t,s],b[t,s],span}
#          big{k,n,label} · note{k,t} · def{term,d} · flow{span} · sum{span} · time{k,marks[[t,s]],span}
#          pie{span} · chat{t} · recap{items}
CAP = [
    dict(id='01', titulo='Lo que sobra no alcanza', pregunta='¿Cuántas veces has dicho «este mes sí ahorro»?', b=[
        ('Ahorrar con lo que te sobra casi nunca funciona.', 'Ahorrar con lo que te sobra | casi nunca funciona.',
         dict(s='hook', k='TU HÁBITO', big='LO QUE SOBRA', sub='casi nunca llega')),
        ('No es falta de ganas: el dinero que ves, se gasta.', 'No es falta de ganas: | el dinero que ves, | se gasta.',
         dict(s='title', k='NO ES FALTA DE GANAS', light='El dinero que se ve,', bold='se gasta.')),
        ('Lo que sí funciona es pagarte a ti primero: el ahorro sale antes que los gastos.', 'Lo que sí funciona | es pagarte a ti primero: | el ahorro sale | antes que los gastos.',
         dict(s='split', k='PÁGATE A TI PRIMERO', a=['1 · TU AHORRO', 'sale primero'], b=['2 · TUS GASTOS', 'con lo que queda'])),
        ('Y si además algo te obliga a sostenerlo, el hábito se vuelve plan.', 'Y si además algo te obliga | a sostenerlo, | el hábito se vuelve plan.',
         dict(s='title', k='DISCIPLINA', light='De hábito', bold='a plan.')),
        ('Para eso existe el vac, Vida Ahorro Creciente.', 'Para eso existe el VAC, | Vida Ahorro Creciente.',
         dict(s='big', k='EN ALIANZA CON ZURICH', n='VAC', label='Vida Ahorro Creciente')),
    ]),
    dict(id='02', titulo='Qué es el VAC', pregunta='¿Sabías que podías tener las dos cosas juntas?', b=[
        ('Protección y ahorro, en un solo instrumento.', 'Protección y ahorro, | en un solo instrumento.',
         dict(s='hook', k='QUÉ ES EL VAC', big='2 EN 1', sub='protección + ahorro')),
        ('Se llama Vida Ahorro Creciente, de Actinver, en alianza con Zurich.', 'Se llama | Vida Ahorro Creciente, | de Actinver, | en alianza con Zurich.',
         dict(s='title', k='EN ALIANZA CON ZURICH', light='Vida Ahorro', bold='Creciente')),
        ('Por un lado, es un seguro de vida para las personas que tú eliges.', 'Por un lado, | es un seguro de vida | para las personas | que tú eliges.',
         dict(s='split', k='DOS COSAS EN UNA', a=['SEGURO DE VIDA', 'para quien tú eliges'], b=['AHORRO', 'invertido en fondos'], span=2)),
        ('Por el otro, es un ahorro que se invierte en fondos de inversión.', 'Por el otro, | es un ahorro | que se invierte | en fondos de inversión.', None),
        ('Y es de largo plazo: está pensado para cinco años o más.', 'Y es de largo plazo: | está pensado | para cinco años o más.',
         dict(s='big', k='HORIZONTE', n='5+', label='años: pensado para el largo plazo')),
    ]),
    dict(id='03', titulo='¿Es para ti?', pregunta='¿Ya tienes tu fondo de emergencia?', b=[
        ('El vac no es el primer paso.', 'El VAC | no es el primer paso.',
         dict(s='hook', k='¿ES PARA TI?', big='NO ES EL PRIMER PASO', sub='')),
        ('Primero va tu fondo de emergencia: de tres a seis meses de tus gastos, a la mano.', 'Primero va | tu fondo de emergencia: | de tres a seis meses | de tus gastos, a la mano.',
         dict(s='list', k='EL ORDEN', num=True, span=3, items=[['FONDO DE EMERGENCIA', '3 a 6 meses de gastos, a la mano'], ['METAS DE MEDIANO PLAZO', 'lo que viene en pocos años'], ['LARGO PLAZO + PROTECCIÓN', 'aquí entra el VAC']], hi=2)),
        ('Después, tus metas de mediano plazo.', 'Después, | tus metas de mediano plazo.', None),
        ('Y ya con eso, el largo plazo y la protección. Ahí entra el vac.', 'Y ya con eso, | el largo plazo | y la protección. | Ahí entra el VAC.', None),
        ('La aportación parte de cien mil pesos al año.', 'La aportación parte | de cien mil pesos al año.',
         dict(s='big', k='APORTACIÓN', n='$100,000', label='al año, como punto de partida')),
        ('Es para quien piensa en años y quiere disciplina, no para el dinero que vas a necesitar pronto.', 'Es para quien piensa en años | y quiere disciplina, | no para el dinero | que vas a necesitar pronto.',
         dict(s='split', k='¿PARA QUIÉN ES?', a=['SÍ', 'Piensas en años y quieres disciplina'], b=['NO', 'Es dinero que vas a necesitar pronto'], neg=True)),
    ]),
    dict(id='04', titulo='A dónde va tu aportación', pregunta='¿Qué pesa más para ti: la protección o el ahorro?', b=[
        ('Tu aportación se divide en dos.', 'Tu aportación | se divide en dos.',
         dict(s='hook', k='TU APORTACIÓN', big='SE DIVIDE', sub='en dos')),
        ('Una parte cubre tu protección: la suma asegurada para tu familia.', 'Una parte cubre tu protección: | la suma asegurada | para tu familia.',
         dict(s='flow', k='A DÓNDE VA', span=2)),
        ('La otra se invierte en fondos de Actinver y forma tu ahorro.', 'La otra se invierte | en fondos de Actinver | y forma tu ahorro.', None),
        ('Ojo: ese ahorro está expuesto al mercado. Su valor puede subir o bajar.', 'Ojo: ese ahorro | está expuesto al mercado. | Su valor | puede subir o bajar.',
         dict(s='note', k='OJO', t='El ahorro está expuesto al mercado: su valor puede subir o bajar. No es garantía.')),
        ('La suma asegurada no depende del mercado; el saldo del ahorro, sí.', 'La suma asegurada | no depende del mercado; | el saldo del ahorro, sí.',
         dict(s='split', k='LA DIFERENCIA', a=['SUMA ASEGURADA', 'no depende del mercado'], b=['SALDO DEL AHORRO', 'sí puede variar'])),
    ]),
    dict(id='05', titulo='Si llegaras a faltar', pregunta='¿Quién depende hoy de tu ingreso?', b=[
        ('Si llegaras a faltar, tu familia no se queda con las manos vacías.', 'Si llegaras a faltar, | tu familia no se queda | con las manos vacías.',
         dict(s='hook', k='SI LLEGARAS A FALTAR', big='TU FAMILIA', sub='no se queda con las manos vacías')),
        ('Tus beneficiarios reciben la suma asegurada,', 'Tus beneficiarios reciben | la suma asegurada,',
         dict(s='sum', k='LO QUE RECIBEN', span=2)),
        ('más el saldo que llevas ahorrado.', 'más el saldo | que llevas ahorrado.', None),
        ('Así, tu ahorro también cuida a los tuyos.', 'Así, tu ahorro | también cuida | a los tuyos.',
         dict(s='title', k='AHORRO + PROTECCIÓN', light='Tu ahorro', bold='también cuida a los tuyos.')),
    ]),
    dict(id='06', titulo='Al final del plazo', pregunta='¿Para qué usarías ese ahorro?', b=[
        ('Si todo sale bien, el ahorro es para ti.', 'Si todo sale bien, | el ahorro es para ti.',
         dict(s='hook', k='AL FINAL DEL PLAZO', big='EL AHORRO', sub='es para ti')),
        ('Durante el plazo, tu familia tuvo protección.', 'Durante el plazo, | tu familia | tuvo protección.',
         dict(s='time', k='LA LÍNEA DEL PLAN', span=2, marks=[['HOY', 'empiezas a aportar'], ['DURANTE EL PLAZO', 'tu familia tiene protección'], ['AL FINAL', 'el saldo es tuyo']])),
        ('Y al terminar, el saldo de tu ahorro es tuyo.', 'Y al terminar, | el saldo de tu ahorro | es tuyo.', None),
        ('El monto final depende de cómo se comporten los fondos: no es una cifra garantizada.', 'El monto final depende | de cómo se comporten los fondos: | no es una cifra garantizada.',
         dict(s='note', k='IMPORTANTE', t='El saldo final depende de los fondos: puede subir o bajar. No es una cifra garantizada.')),
    ]),
    dict(id='07', titulo='El valor de rescate', pregunta='¿Sabías qué es el valor de rescate?', b=[
        ('Cancelar pronto casi siempre sale caro.', 'Cancelar pronto | casi siempre sale caro.',
         dict(s='hook', k='LO QUE CASI NADIE DICE', big='CANCELAR PRONTO', sub='casi siempre sale caro')),
        ('Si lo cancelas en los primeros años, el valor de rescate puede ser menor que lo que aportaste.', 'Si lo cancelas | en los primeros años, | el valor de rescate | puede ser menor | que lo que aportaste.',
         dict(s='def', term='VALOR DE RESCATE', d='Lo que te entregan si cancelas la póliza antes del plazo. En los primeros años puede ser menor que lo aportado.')),
        ('Y no hay una sola tabla: depende de tu edad, de tu monto y de tu caso.', 'Y no hay una sola tabla: | depende de tu edad, | de tu monto | y de tu caso.',
         dict(s='list', k='NO HAY UNA SOLA TABLA', items=[['TU EDAD', ''], ['TU MONTO', ''], ['TU CASO', '']])),
        ('Por eso, antes de firmar, pide tu tabla de valores y revísala con calma.', 'Por eso, antes de firmar, | pide tu tabla de valores | y revísala con calma.',
         dict(s='title', k='ANTES DE FIRMAR', light='Pide tu tabla', bold='de valores.')),
        ('Cinco años es el mínimo, no la meta.', 'Cinco años es el mínimo, | no la meta.',
         dict(s='big', k='HORIZONTE', n='5', label='años: el mínimo, no la meta')),
    ]),
    dict(id='08', titulo='Si un año no puedes pagar', pregunta='¿Tú qué harías: pausar, retirar o aportar más?', b=[
        ('Un mal año no tiene que tumbar tu plan.', 'Un mal año | no tiene que tumbar tu plan.',
         dict(s='hook', k='FLEXIBILIDAD', big='UN MAL AÑO', sub='no tiene que tumbar tu plan')),
        ('Desde el segundo año existe el periodo de descanso: puedes pausar tus pagos hasta doce meses seguidos, una sola vez.', 'Desde el segundo año | existe el periodo de descanso: | puedes pausar tus pagos | hasta doce meses seguidos, | una sola vez.',
         dict(s='def', term='PERIODO DE DESCANSO', d='Pausa de pagos de hasta 12 meses seguidos, desde el 2.º año y una sola vez en la vida de la póliza.')),
        ('Tu protección sigue, y los costos se cubren con lo que llevas ahorrado.', 'Tu protección sigue, | y los costos se cubren | con lo que llevas ahorrado.',
         dict(s='title', k='MIENTRAS DESCANSAS', light='La protección', bold='sigue.')),
        ('Pide tres cosas: saldo suficiente, no haber retirado más de la mitad, y avisar con treinta días hábiles.', 'Pide tres cosas: | saldo suficiente, | no haber retirado más de la mitad, | y avisar con treinta días hábiles.',
         dict(s='list', k='REQUISITOS', num=True, items=[['SALDO SUFICIENTE', 'en tu fondo'], ['NO HABER RETIRADO', 'más de la mitad'], ['AVISAR', 'con 30 días hábiles']])),
        ('Si necesitas dinero, desde el segundo año puedes hacer hasta dos retiros parciales al año, con comisión los primeros diez años.', 'Si necesitas dinero, | desde el segundo año | puedes hacer hasta dos | retiros parciales al año, | con comisión | los primeros diez años.',
         dict(s='big', k='RETIROS PARCIALES', n='2', label='al año desde el 2.º año · con comisión los primeros 10 años')),
        ('Y si te sobra, puedes hacer hasta tres aportaciones extra al año.', 'Y si te sobra, | puedes hacer hasta tres | aportaciones extra al año.',
         dict(s='big', k='APORTACIONES EXTRA', n='3', label='al año, cuando te sobra')),
    ]),
    dict(id='09', titulo='Los 60 y el ISR', pregunta='¿A qué edad te gustaría retirarte?', b=[
        ('Cumplir sesenta puede cambiar tus impuestos.', 'Cumplir sesenta | puede cambiar tus impuestos.',
         dict(s='hook', k='LOS 60 Y EL ISR', big='60', sub='años')),
        ('Según la Ley del ISR, lo que recibes puede estar exento si lo cobras a partir de los sesenta años,', 'Según la Ley del ISR, | lo que recibes | puede estar exento | si lo cobras | a partir de los sesenta años,',
         dict(s='list', k='LEY DEL ISR', num=True, span=2, items=[['COBRARLO DESDE LOS 60', 'años de edad'], ['AL MENOS 5 AÑOS', 'de póliza'], ['OTROS REQUISITOS', 'de la ley vigente']])),
        ('y si la póliza tiene al menos cinco años, entre otros requisitos.', 'y si la póliza | tiene al menos cinco años, | entre otros requisitos.', None),
        ('Lo dice el artículo noventa y tres, fracción veintiuno.', 'Lo dice el artículo | noventa y tres, | fracción veintiuno.',
         dict(s='def', term='ART. 93, FRACC. XXI · LISR', d='Exención de ISR sujeta a requisitos. No es automática: depende de tu caso.')),
        ('Cada caso es distinto: revísalo con tu asesor y con tu contador.', 'Cada caso es distinto: | revísalo con tu asesor | y con tu contador.',
         dict(s='title', k='TU CASO', light='Revísalo con tu asesor', bold='y tu contador.')),
    ]),
    dict(id='10', titulo='Coberturas adicionales', pregunta='¿Cuál cobertura sumarías a tu plan?', b=[
        ('Tu plan puede cubrir más que el fallecimiento.', 'Tu plan puede cubrir | más que el fallecimiento.',
         dict(s='hook', k='COBERTURAS ADICIONALES', big='MÁS QUE', sub='el fallecimiento')),
        ('Hay coberturas adicionales, por ejemplo, por accidente, por invalidez y por enfermedades graves.', 'Hay coberturas adicionales, | por ejemplo, | por accidente, | por invalidez | y por enfermedades graves.',
         dict(s='list', k='POR EJEMPLO', items=[['ACCIDENTE', ''], ['INVALIDEZ', ''], ['ENFERMEDADES GRAVES', '']])),
        ('Se pueden contratar de los dieciocho a los cincuenta y cuatro años.', 'Se pueden contratar | de los dieciocho | a los cincuenta y cuatro años.',
         dict(s='big', k='EDAD PARA CONTRATARLAS', n='18–54', label='años')),
        ('Se agregan según tu caso, y están sujetas a condiciones.', 'Se agregan según tu caso, | y están sujetas a condiciones.',
         dict(s='title', k='SEGÚN TU CASO', light='Sujetas a', bold='condiciones.')),
    ]),
    dict(id='11', titulo='Beneficiarios', pregunta='¿A quién pondrías como beneficiario?', b=[
        ('Tú decides quién recibe.', 'Tú decides | quién recibe.',
         dict(s='hook', k='BENEFICIARIOS', big='TÚ DECIDES', sub='quién recibe')),
        ('Puedes nombrar a las personas que quieras, y darle un porcentaje a cada una.', 'Puedes nombrar | a las personas que quieras, | y darle un porcentaje | a cada una.',
         dict(s='pie', k='PORCENTAJES', span=2)),
        ('Los porcentajes tienen que sumar cien por ciento.', 'Los porcentajes | tienen que sumar | cien por ciento.', None),
        ('Y actualízalos cuando cambie tu vida: pareja, hijos, lo que sea. Eso no se cambia solo.', 'Y actualízalos | cuando cambie tu vida: | pareja, hijos, lo que sea. | Eso no se cambia solo.',
         dict(s='title', k='CUANDO CAMBIE TU VIDA', light='Eso no se cambia', bold='solo.')),
    ]),
    dict(id='12', titulo='Avísales', pregunta='¿Ya les dijiste a los tuyos?', b=[
        ('Un seguro que tu familia no conoce, no sirve.', 'Un seguro que tu familia | no conoce, | no sirve.',
         dict(s='hook', k='EL PASO QUE NADIE HACE', big='AVÍSALES', sub='')),
        ('Muchas veces el seguro existe, y la familia ni se entera.', 'Muchas veces el seguro existe, | y la familia | ni se entera.',
         dict(s='title', k='PASA MÁS DE LO QUE CREES', light='El seguro existe…', bold='y nadie lo sabe.')),
        ('Platícalo sin solemnidad: con qué compañía está, y que son tus beneficiarios.', 'Platícalo sin solemnidad: | con qué compañía está, | y que son tus beneficiarios.',
         dict(s='chat', t='Oye, tengo un ahorro con seguro de vida y estás como beneficiario. Está con Actinver y Zurich.')),
        ('Y guarda una copia de la póliza donde la puedan encontrar.', 'Y guarda una copia | de la póliza | donde la puedan encontrar.',
         dict(s='title', k='LA PÓLIZA', light='Guárdala donde', bold='la encuentren.')),
        ('Ahorro, protección y un plan que sí se sostiene: eso es el vac.', 'Ahorro, protección | y un plan que sí se sostiene: | eso es el VAC.',
         dict(s='recap', items=['AHORRO', 'PROTECCIÓN', 'PLAN'])),
    ]),
]

GLO = [
    ('01', 'Suma asegurada', 'Suma asegurada.', 'Es la cantidad que recibe tu familia si llegaras a faltar.', 'En el vac, no depende del mercado.', 'En el VAC no depende del mercado.'),
    ('02', 'Beneficiario', 'Beneficiario.', 'Es la persona que tú eliges para recibir el dinero del seguro.', 'Puedes nombrar a varios, con porcentajes que sumen cien por ciento.', 'Varios, con porcentajes que sumen 100 %.'),
    ('03', 'Póliza', 'Póliza.', 'Es el contrato de tu seguro: dice qué cubre, cuánto, y en qué condiciones.', 'Guárdala donde tu familia la pueda encontrar.', 'Guárdala donde tu familia la encuentre.'),
    ('04', 'Aportación', 'Aportación.', 'Es lo que pagas a tu plan: cubre tu protección y forma tu ahorro.', 'En el vac, parte de cien mil pesos al año.', 'En el VAC parte de $100,000 al año.'),
    ('05', 'Valor de rescate', 'Valor de rescate.', 'Es lo que te entregan si cancelas antes del plazo.', 'En los primeros años, puede ser menor que lo que aportaste.', 'Al principio puede ser menor que lo aportado.'),
    ('06', 'Unit Linked', 'Iúnit línkt.', 'Es un seguro de vida cuyo ahorro se invierte en fondos.', 'Por eso, su valor puede subir o bajar.', 'Su valor puede subir o bajar.'),
    ('07', 'Periodo de descanso', 'Periodo de descanso.', 'Es una pausa en tus pagos, de hasta doce meses seguidos.', 'En el vac, desde el segundo año, y una sola vez.', 'Desde el 2.º año y una sola vez.'),
    ('08', 'Retiro parcial', 'Retiro parcial.', 'Es sacar una parte de tu ahorro sin cancelar el plan.', 'En el vac, hasta dos al año, con comisión los primeros diez años.', 'Hasta 2 al año · comisión los primeros 10 años.'),
    ('09', 'Aportación extra', 'Aportación extra.', 'Es dinero que agregas a tu ahorro cuando te sobra.', 'En el vac, hasta tres al año.', 'En el VAC, hasta 3 al año.'),
    ('10', 'Exención de ISR', 'Exención de i ese erre.', 'Significa que un ingreso no paga impuesto sobre la renta.', 'En un seguro con ahorro aplica con requisitos, como cobrarlo desde los sesenta años.', 'Con requisitos, como cobrarlo desde los 60.'),
]
GLO_DEF = {  # definición escrita en la tarjeta
    '01': 'La cantidad que recibe tu familia si llegaras a faltar.',
    '02': 'La persona que eliges para recibir el dinero del seguro.',
    '03': 'El contrato de tu seguro: qué cubre, cuánto y en qué condiciones.',
    '04': 'Lo que pagas a tu plan: cubre tu protección y forma tu ahorro.',
    '05': 'Lo que te entregan si cancelas antes del plazo.',
    '06': 'Seguro de vida cuyo ahorro se invierte en fondos.',
    '07': 'Pausa en tus pagos de hasta 12 meses seguidos.',
    '08': 'Sacar una parte de tu ahorro sin cancelar el plan.',
    '09': 'Dinero que agregas a tu ahorro cuando te sobra.',
    '10': 'Un ingreso que no paga impuesto sobre la renta.',
}

specs = {}
for c in CAP:
    vid = f"vac-todo-{c['id']}"
    bl = []
    esc = []
    for t, cut, e in c['b']:
        bl.append({'t': t, 'c': cut, 'p': 0.32})
        esc.append(e)
    bl[-1]['p'] = 0.1
    g = {'id': vid, 'voz': '3', 'velocidad': 1.0, 'estructura': 'producto · VAC todo en un video · capítulo ' + c['id'],
         'sin_whoosh': list(range(len(bl))), 'bloques': bl}
    json.dump(g, open(G / f'{vid}.json', 'w'), ensure_ascii=False, indent=1)
    specs[vid] = {'tipo': 'cap', 'n': int(c['id']), 'titulo': c['titulo'], 'pregunta': c['pregunta'], 'esc': esc}

for gid, term, dicho, d1, d2, nota in GLO:
    vid = f'vac-glo-{gid}'
    bl = [{'t': dicho, 'c': term, 'p': 0.3}, {'t': d1, 'c': d1, 'p': 0.3}, {'t': d2, 'c': d2, 'p': 0.1}]
    # subtítulos: cortes automáticos (sin | ) salvo el término
    g = {'id': vid, 'voz': '3', 'velocidad': 1.0, 'estructura': 'glosario VAC', 'sin_whoosh': [0, 1, 2], 'bloques': bl}
    json.dump(g, open(G / f'{vid}.json', 'w'), ensure_ascii=False, indent=1)
    specs[vid] = {'tipo': 'glo', 'n': int(gid), 'titulo': term, 'pregunta': '¿Conocías este término?', 'def': GLO_DEF[gid], 'nota': nota}

json.dump(specs, open(SRC / 'vac-todo-specs.json', 'w'), ensure_ascii=False, indent=1)
print('ok', len(specs), 'piezas')
