import re, json
from pathlib import Path
src=Path('/mnt/data/Pasted text.txt').read_text(encoding='utf-8')
lines=src.splitlines()
sections=[]; current=None; q=None
for raw in lines:
    line=raw.strip()
    if not line or line.startswith('# Evaluación'):
        continue
    m=re.match(r'^##\s+Sección\s+(\d+):\s*(.+)$', line)
    if m:
        current={'id':int(m.group(1)), 'title':m.group(2).strip(), 'description':'', 'questions':[]}
        sections.append(current); q=None; continue
    m=re.match(r'^(\d+)\.\s*(.+)$', line)
    if m:
        q={'id':int(m.group(1)), 'text':m.group(2).strip(), 'type':'text', 'options':[], 'required':True}
        current['questions'].append(q); continue
    if line.startswith('*') and q:
        q['options'].append(line.lstrip('*').strip()); continue
    m=re.match(r'^Preguntas\s+(\d+)\s+a\s+(\d+):\s+escala del 1 al 5\.$', line, re.I)
    if m:
        lo,hi=map(int,m.groups())
        for s in sections:
            for qq in s['questions']:
                if lo<=qq['id']<=hi:
                    qq['type']='scale5'
        continue
    if q:
        ll=line.lower()
        if ll.startswith('respuesta corta'):
            q['type']='text'
        elif ll.startswith('respuesta larga'):
            q['type']='textarea'
        elif ll=='fecha.':
            q['type']='date'
        elif ll=='hora.':
            q['type']='time'
        elif 'escribir horas y minutos' in ll:
            q['type']='duration'
        elif 'respuesta numérica' in ll:
            q['type']='number'
        elif 'escala del 1 al 5' in ll:
            q['type']='scale5'
        elif 'escala del 1 al 10' in ll:
            q['type']='scale10'
        else:
            # Any prose before the first question belongs to section description.
            pass
    elif current:
        current['description']=(current['description']+' '+line).strip()

# Any question with options becomes radio, except q108 multi-select.
for s in sections:
    for qq in s['questions']:
        if qq['options']:
            qq['type']='checkbox' if qq['id']==108 else 'radio'

# Optional/conditional logic.
conditions={
  13:{'question':12,'operator':'equals','value':'No'},
  24:{'question':23,'operator':'equals','value':'Sí'},
  26:{'question':25,'operator':'equals','value':'Sí'},
  39:{'question':38,'operator':'equals','value':'Sí'},
  54:{'question':53,'operator':'equals','value':'Sí'},
  64:{'question':63,'operator':'notEquals','value':'No'},
  95:{'question':94,'operator':'equals','value':'Sí'},
  97:{'question':96,'operator':'equals','value':'Sí'},
  109:{'question':108,'operator':'notContainsOnly','value':'Ninguno'},
  110:{'question':108,'operator':'notContainsOnly','value':'Ninguno'},
  111:{'question':108,'operator':'notContainsOnly','value':'Ninguno'},
  121:{'question':120,'operator':'notEquals','value':'No'},
  146:{'question':145,'operator':'equals','value':'Sí'},
}
for s in sections:
    for qq in s['questions']:
        if qq['id'] in conditions:
            qq['condition']=conditions[qq['id']]
        # Long-form prompts can use a one-click No aplica response.
        if qq['type']=='textarea':
            qq['allowNA']=True

# Hints/descriptions.
section_hints={
 4:'“Facilidad de uso” se refiere a qué tan sencillo fue navegar, encontrar el contenido, identificar los botones y comprender qué debía hacer en cada momento.',
 5:'“Calidad de la presentación” se refiere a la apariencia visual, organización, legibilidad y calidad de imágenes, audio, videos, diapositivas y consistencia entre los materiales.',
 10:'Evalúe la comodidad y funcionamiento del curso específicamente desde el equipo que utilizó.',
 11:'Compare su experiencia digital con las reuniones o capacitaciones presenciales habituales.'
}
for s in sections:
    if s['id'] in section_hints:
        s['description']=section_hints[s['id']]

# Friendly section icons.
icons={1:'person',2:'devices',3:'timer',4:'navigation',5:'presentation',6:'video',7:'content',8:'interactive',9:'technical',10:'device',11:'compare',12:'star'}
for s in sections: s['icon']=icons[s['id']]

out=Path('/mnt/data/talentlms-pilot-form/questions.json')
out.write_text(json.dumps(sections, ensure_ascii=False, indent=2), encoding='utf-8')
print('sections',len(sections),'questions',sum(len(s['questions']) for s in sections))
print('ids', [s['questions'][0]['id'] for s in sections], [s['questions'][-1]['id'] for s in sections])
