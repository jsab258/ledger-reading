"""The same view cut out of pictures of different days (see-*.jpg), for 'How it changed'."""
from PIL import Image
D='pics/'
def sq(n,cx,cy,h,out,ar=1.,H=1000):
    w=h*ar; Image.open(D+n+'.jpg').convert('RGB').crop((round(cx-w/2),round(cy-h/2),round(cx+w/2),round(cy+h/2))).resize((round(H*ar),H),Image.LANCZOS).save(D+out+'.jpg',quality=88)
sq('man-1',310,300,590,'see-face-1');sq('man-3',415,455,790,'see-face-2');sq('man-8',366,622,716,'see-face-3')
sq('man-1',1597,270,441,'see-lamp-1');sq('man-8',1850,622,736,'see-lamp-2')
sq('bodies-1',2160,705,960,'see-mandy-1',.5,1400);sq('mandy-1',1425,690,1040,'see-mandy-2',.5,1400);sq('mandy-2',1808,630,1080,'see-mandy-3',.5,1400);sq('mandy-3',970,655,1310,'see-mandy-4',.5,1400)
