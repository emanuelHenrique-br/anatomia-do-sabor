"""Calibra a pilha pelas silhuetas (Pillow), sem alterar as fotografias."""
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
path = root / 'src/data/ingredients.ts'
text = path.read_text(encoding='utf-8')
items = json.loads(text[text.index('= [')+2:text.rindex(']')+1])
thickness = [0.75, 0.22, 0.45, 0.36, 0.30, 0.24, 0.52, 0.30, 0.50]
for item, scale in zip(items, thickness):
    image = Image.open(root / f'public/ingredients/photo/{item["id"]}.webp')
    bounds = image.getchannel('A').point(lambda a: 255 if a >= 16 else 0).getbbox()
    item['photoScaleY'] = scale
    # Offset da silhueta em relação ao centro da imagem, em frações da largura.
    item['visibleTop'] = (bounds[1]/image.height-0.5)*(180/420)*scale
    item['visibleBottom'] = (bounds[3]/image.height-0.5)*(180/420)*scale
    item.pop('stiffness', None)
    item.pop('explodedSlot', None)
    item.pop('tiltX', None)
    item.pop('tiltZ', None)
    item.pop('scaleExploded', None)

for key, gap in [('assembledY', 0.004), ('explodedY', 0.080)]:
    cursor = 0
    for item in items:
        item[key] = cursor - item['visibleTop']
        cursor += item['visibleBottom'] - item['visibleTop'] + gap
    center = (cursor-gap)/2
    for item in items:
        item[key] = round((item[key]-center)*420, 6)

interface = '''export interface Ingredient {
  id: string;
  name: string;
  detail: string;
  assembledY: number;
  explodedY: number;
  photoScaleY: number;
  visibleTop: number;
  visibleBottom: number;
}

'''
path.write_text(interface + 'export const ingredients: readonly Ingredient[] = ' + json.dumps(items, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
print('Pilha calibrada: contornos separados em toda a interpolação.')
