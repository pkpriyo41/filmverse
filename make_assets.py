from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
P=Path(__file__).parent/'wireframes'; P.mkdir(exist_ok=True)
try:
    font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',18)
    bold=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
    small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14)
except: font=bold=small=ImageFont.load_default()
def base(title,sub):
    im=Image.new('RGB',(1200,760),'#f4f5f8'); d=ImageDraw.Draw(im)
    d.rounded_rectangle((25,20,1175,735),radius=22,fill='white',outline='#c7cad4',width=2)
    d.rectangle((26,21,1174,90),fill='#171925')
    d.text((60,42),'F  FILMVERSE',font=bold,fill='white')
    d.text((870,48),'HOME     DISCOVER     ABOUT',font=small,fill='#d5d2e8')
    d.text((60,112),title,font=bold,fill='#171925')
    d.text((60,147),sub,font=small,fill='#626779')
    return im,d
def wire1():
    im,d=base('Homepage wireframe','Initial layout concept – desktop view')
    d.rounded_rectangle((60,205,1140,510),radius=18,fill='#f0eef8',outline='#b9b2d8',width=2)
    d.text((95,240),'YOUR NEXT BINGE STARTS HERE',font=small,fill='#6b59aa')
    d.text((95,285),'Find a story worth staying in for.',font=bold,fill='#202230')
    d.text((95,340),'Short introduction explaining the TV discovery tool.',font=small,fill='#626779')
    d.rounded_rectangle((95,395,700,455),radius=12,fill='white',outline='#a9aabc',width=2)
    d.text((120,414),'Search a TV show…',font=font,fill='#85899a')
    d.rounded_rectangle((570,402,685,448),radius=8,fill='#7558df')
    d.text((592,415),'SEARCH',font=small,fill='white')
    d.text((60,555),'DISCOVER SHOWS',font=bold,fill='#202230')
    for x in [60,330,600,870]:
        d.rounded_rectangle((x,600,x+230,690),radius=12,fill='#ececf2',outline='#c7cad4',width=2)
        d.rectangle((x+15,615,x+70,675),fill='#d5d1e5')
        d.text((x+85,625),'Show card',font=font,fill='#45485a')
        d.text((x+85,652),'Poster + title',font=small,fill='#777b8b')
    im.save(P/'wireframe-homepage.png')
def wire2():
    im,d=base('Search results wireframe','Search results layout – desktop view')
    d.rounded_rectangle((60,190,1140,250),radius=12,fill='#f0eef8',outline='#b9b2d8',width=2)
    d.text((85,210),'[ Search query ]',font=font,fill='#777b8b')
    d.rounded_rectangle((950,198,1120,242),radius=8,fill='#7558df')
    d.text((990,210),'SEARCH',font=small,fill='white')
    d.text((60,280),'RESULTS FOR “DARK”',font=bold,fill='#202230')
    d.text((60,315),'Result count / status message',font=small,fill='#777b8b')
    for row in range(2):
      for col in range(4):
        x=60+col*270; y=355+row*165
        d.rounded_rectangle((x,y,x+245,y+145),radius=12,fill='#f5f5f8',outline='#c7cad4',width=2)
        d.rectangle((x+12,y+12,x+85,y+132),fill='#d9d5e8')
        d.text((x+102,y+24),'Show title',font=font,fill='#252738')
        d.text((x+102,y+52),'Year · Genre',font=small,fill='#777b8b')
        d.text((x+102,y+80),'★ Rating',font=small,fill='#92731b')
        d.rounded_rectangle((x+102,y+103,x+225,y+132),radius=7,fill='#e8e1ff')
        d.text((x+116,y+109),'MORE INFO',font=small,fill='#5c48a8')
    im.save(P/'wireframe-search-results.png')
wire1(); wire2()
