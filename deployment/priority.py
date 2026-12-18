import sys
from pathlib import Path
p=Path(sys.argv[1])
def edit(filename,changes):
 q=p/filename;s=q.read_text(encoding="utf-8")
 for old,new in changes:
  assert s.count(old)==1,(filename,old,s.count(old))
  s=s.replace(old,new)
 q.write_text(s,encoding="utf-8")
edit("portfolio-home.js",[
 ('alt="" loading="lazy" draggable="false"','alt="" loading="lazy" decoding="async" fetchpriority="low" draggable="false"'),
 ('      const offset = position - index + fraction;','''      const cover = card.querySelector('.work-slot img');
      if (cover && (active || position === (index + 1) % works.length)) {
        cover.fetchPriority = active ? 'auto' : 'low';
        cover.loading = 'eager';
      }
      const offset = position - index + fraction;'''),
])
edit("webp-assets.js",[
 ("window.PortfolioImage=(p)=>typeof p==='string'?(m[p]||p):p;","""window.PortfolioImage=(p)=>typeof p==='string'?(m[p]||p):p;
const originals=new Map(Object.entries(m).map(([old,webp])=>[new URL(webp,document.baseURI).href,new URL(old,document.baseURI).href]));
document.addEventListener('error',e=>{
 const image=e.target;
 if(!(image instanceof HTMLImageElement)) return;
 const fallback=originals.get(image.currentSrc||image.src);
 if(fallback&&image.src!==fallback) image.src=fallback;
},true);"""),
])
edit("gen2-media.js",[
 ("const record={key,src,still:Boolean((mood||mascot)&&match[2]!=='gif')};",
 """const liveAnimation=mascot?'assets/rev-mascot-'+mascot+'.gif':mood?'assets/rev-mood-v2-'+mood+'.gif':'';
   const record={key,src,still:Boolean(liveAnimation&&src!==liveAnimation&&src!==window.PortfolioImage(liveAnimation))};""")
])
import json,re,sys
from pathlib import Path
from PIL import Image,ImageOps
root=Path(sys.argv[1])
mapfile=root/'webp-assets.js'
js=mapfile.read_text(encoding='utf-8')
m=json.loads(re.search(r'const m=(\{.*?\});window',js).group(1))
raw_by_variant={v:k for k,v in m.items()}
data=root/'home-data.js'
s=data.read_text(encoding='utf-8')
a,b=s.index('  works: ['),s.index('  flowers: [')
gallery=s[a:b]
raw_for_thumb={}
out=root/'assets/gallery-fast'
out.mkdir(exist_ok=True)
before=after=0
def thumb(match):
    global before,after
    card,src=match.groups()
    raw=raw_by_variant.get(src,src)
    rel=f'assets/gallery-fast/{card}.webp'
    with Image.open(root/raw) as im:
        pic=ImageOps.exif_transpose(im)
        pic.thumbnail((1060,1060),Image.Resampling.LANCZOS)
        expected=pic.size
        pic.save(root/rel,format='WEBP',quality=85,alpha_quality=100,method=5,icc_profile=im.info.get('icc_profile',b''))
    with Image.open(root/rel) as check: assert check.size==expected
    before+=(root/raw).stat().st_size
    after+=(root/rel).stat().st_size
    raw_for_thumb[raw]=rel
    return match.group(0).replace("src: '"+src+"'","src: '"+rel+"'")
gallery=re.sub(r"id: '([a-z0-9-]+)'[^\n]+?src: '(assets/[^']+)'",thumb,gallery)
assert len(raw_for_thumb)==11
data.write_text(s[:a]+gallery+s[b:],encoding='utf-8')
js=js.replace('new Map(Object.entries(m).map(', 'new Map([...Object.entries(m),...Object.entries('+json.dumps(raw_for_thumb,separators=(',',':'))+')].map(')
mapfile.write_text(js,encoding='utf-8')
print(f'11 gallery covers: {before} original bytes -> {after} optimized bytes')
