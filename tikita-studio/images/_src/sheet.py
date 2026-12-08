import sys
from PIL import Image
ids=sys.argv[2:];out=sys.argv[1]
ims=[Image.open(f'out/{i}.png').convert('RGB').resize((384,576)) for i in ids]
s=Image.new('RGB',(384*len(ims)+8*(len(ims)-1),576),'white')
for k,im in enumerate(ims): s.paste(im,(k*392,0))
s.save(out)
