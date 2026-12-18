from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import argparse, json, re
from PIL import Image, ImageOps

parser=argparse.ArgumentParser()
parser.add_argument("site",type=Path)
parser.add_argument("--stats",type=Path,required=True)
args=parser.parse_args()
root=args.site.resolve()
assets=root/"assets"
source=sorted(p for p in assets.rglob("*") if p.suffix.lower() in {".png",".jpg",".jpeg",".gif"} and p.stat().st_size>=95*1024)
targets={}
for p in source:
    target=p.with_suffix(".webp")
    if not target.exists() and target not in targets:
        targets[target]=p

def encode(pair):
    target,p=pair
    rel=p.relative_to(root).as_posix()
    old=p.stat().st_size
    tmp=target.with_suffix(".candidate")
    try:
        with Image.open(p) as im:
            n=getattr(im,"n_frames",1)
            loop=im.info.get("loop",1)
            dims=im.size
            # WebP does not support the very tall archival originals. Keep these
            # intact; the displayed detail sheets already use smaller slices.
            if max(dims)>16383 or (n>1 and loop!=0):
                return None
            if n>1:
                frames=[]; times=[]
                for i in range(n):
                    im.seek(i)
                    frames.append(im.convert("RGBA"))
                    times.append(max(10,int(im.info.get("duration",100) or 100)))
                frames[0].save(tmp,format="WEBP",save_all=True,append_images=frames[1:],duration=times,loop=0,quality=85,alpha_quality=100,method=3)
                del frames
                with Image.open(tmp) as check:
                    if check.n_frames<2 or check.info.get("loop")!=0 or check.size!=dims:
                        return None
                    ticks=[]
                    for i in range(check.n_frames): check.seek(i); check.load(); ticks.append(check.info.get("duration",0))
                    if sum(ticks)!=sum(times): return None
            else:
                frame=ImageOps.exif_transpose(im)
                dims=frame.size
                ui=bool(re.search(r"(?:assets/(?:gen2-live|eink|custom)/|(?:/|-)rev-|(?:/|-)gen[12]-|screen|device)",rel))
                # Screen artwork stays pixel-exact when a lossless variant wins.
                frame.save(tmp,format="WEBP",lossless=ui,quality=90,method=4,alpha_quality=100,icc_profile=im.info.get("icc_profile",b""))
                with Image.open(tmp) as check:
                    check.load()
                    if check.size!=dims:return None
            new=tmp.stat().st_size
            if new>old*.85:return None
            tmp.replace(target)
            return dict(src=rel,dst=target.relative_to(root).as_posix(),old=old,new=new,frames=n,output_frames=check.n_frames,width=dims[0],height=dims[1])
    finally:
        tmp.unlink(missing_ok=True)

# The two largest animations are encoded one at a time to bound memory.
static=[x for x in targets.items() if x[1].suffix.lower()!=".gif"]
animations=sorted((x for x in targets.items() if x[1].suffix.lower()==".gif"),key=lambda x:-x[1].stat().st_size)
with ThreadPoolExecutor(max_workers=4) as t:
    made=list(t.map(encode,static))
made.extend(encode(item) for item in animations)
made=[x for x in made if x]
mapping={a["src"]:a["dst"] for a in made}
(root/"webp-assets.js").write_text("(()=>{const m="+json.dumps(mapping,separators=(",",":"))+";window.PortfolioImage=(p)=>typeof p==='string'?(m[p]||p):p;})();\n",encoding="utf-8")
pattern=re.compile(r'(?<![a-zA-Z0-9_./-])(?:'+ '|'.join(re.escape(a) for a in sorted(mapping,key=len,reverse=True))+r')(?![a-zA-Z0-9_./-])')
for p in root.iterdir():
    if p.suffix not in {".html",".css",".js"} or p.name in {"webp-assets.js","gen2-media.js","gen1-media.js"}:continue
    s=p.read_text(encoding="utf-8")
    after=pattern.sub(lambda m:mapping[m.group(0)],s)
    if p.suffix==".html":
        after=after.replace("</head>",'  <script src="webp-assets.js?v=121" defer></script>\n</head>')
        # The map must be available before the other deferred scripts execute.
        after=after.replace('  <script src="webp-assets.js?v=121" defer></script>\n','',1)
        idx=after.index("<script")
        after=after[:idx]+'<script src="webp-assets.js?v=121" defer></script>\n  '+after[idx:]
        after=re.sub(r'((?:src|href)=")((?:[^"?#/]+\.)?(?:js|css))(?:\?v=\d+)?(")',r"\1\2?v=121\3",after)
    if after!=s:p.write_text(after,encoding="utf-8")

def fix(name, edits):
    p=root/name
    s=p.read_text(encoding="utf-8")
    for old,new in edits:
        assert old in s,(name,old)
        s=s.replace(old,new)
    p.write_text(s,encoding="utf-8")

f="window.PortfolioImage"
fix("custom-case.js",[
 ("window.CUSTOM_ASSETS?.[name]||`assets/custom/${name}.png`",f+"(window.CUSTOM_ASSETS?.[name]||`assets/custom/${name}.png`)"),
 ('loading="eager" decoding="sync"','loading="lazy" decoding="async"'),
])
fix("wudang-case.js", [('src="assets/wudang/${file}"','src="${'+f+"('assets/wudang/'+file)}"+'"')])
fix("shanxi-case.js",[('src="${base}${name}.png"','src="${'+f+'(base+name+\'.png\')}"')])
fix("xdf-case.js",[
 ('${base + (id === \'echo-pack\' ? \'echo-pack-display\' : id)}.png',"${"+f+"(base+(id==='echo-pack'?'echo-pack-display':id)+'.png')}"),
 ('${base}${kind}-detail-${i}.jpg','${'+f+'(base+kind+\'-detail-\'+i+\'.jpg\')}'),
 ("src:base+(id === 'echo-pack' ? 'echo-pack-display' : id)+'.png'","src:"+f+"(base+(id === 'echo-pack' ? 'echo-pack-display' : id)+'.png')"),
])
for name,key in [("gen2-revision.js","f"),("gen2-editorial.js","file"),("gen2-motion-story.js","f")]:
    fix(name,[('src="assets/${'+key+'}.png"','src="${'+f+"('assets/'+"+key+"+'.png')}"+'"')])
fix("gen2-revision.js",[
 ("src='assets/rev-mood-v2-'+(playing?'':'still-')+n+(playing?'.gif':'.png')","src="+f+"('assets/rev-mood-v2-'+(playing?'':'still-')+n+(playing?'.gif':'.png'))"),
 ("src='assets/rev-mascot-'+(playing?n+'.gif':'still-'+n+'.png')","src="+f+"('assets/rev-mascot-'+(playing?n+'.gif':'still-'+n+'.png'))"),
 ("img.src='assets/'+clean[i]+'.png'","img.src="+f+"('assets/'+clean[i]+'.png')"),
])
fix("gen2-media.js",[
 ("return 'assets/gen2-live/'+encodeURIComponent(item.key)+'-'+item.version+(still?'-still.png':'.'+extension);",
  "return "+f+"('assets/gen2-live/'+encodeURIComponent(item.key)+'-'+item.version+(still?'-still.png':'.'+extension));"),
])
fix("gen1-media.js",[
 ("media.src = src;","media.src = "+f+"(src);"),
 ("image.src = replacement || image.dataset.originalSrc;","image.src = "+f+"(replacement || image.dataset.originalSrc);"),
])
fix("gen1-case.js",[
 ("screen.src = 'assets/' + mode.src;","screen.src = "+f+"('assets/' + mode.src);"),
 ("image.src = 'assets/gen1-source-' + asset + '.png';","image.src = "+f+"('assets/gen1-source-' + asset + '.png');"),
])
fix("eink-case.js",[("image.src = 'assets/eink/' + file;","image.src = "+f+"('assets/eink/' + file);")])
fix("app.js",[("src:'assets/'+file,file,title,alt","src:"+f+"('assets/'+file),file,title,alt")])
args.stats.write_text(json.dumps(made,indent=2),encoding="utf-8")
print(f"{len(made)} optimized images, {sum(a['old'] for a in made)} original bytes, {sum(a['new'] for a in made)} WebP bytes")
