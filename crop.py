from PIL import Image
import glob
S={1:("101421",1069),3:("101457",774),4:("101534",408),5:("101544",379),6:("101556",390),7:("101610",355)}
def c(n,name,*box):
    t,w=S[n]; im=Image.open(glob.glob(f"/mnt/user-data/uploads/*{t}.png")[0]).convert("RGB")
    k=im.width/w; o=im.crop(tuple(round(v*k) for v in box)); o.save(f"public/img/{name}.jpg",quality=95)
c(1,"hero",525,35,930,560); c(3,"about",405,61,668,538)
for i,x in enumerate((44,126,208,290)): c(4,f"s{i}",x,54,x+75,128)
for i,b in enumerate([(218,254,288,317),(297,265,356,324),(218,346,288,405),(297,337,357,389)]): c(4,f"g{i}",*b)
for i,(x,y) in enumerate([(66,76),(232,76),(66,211),(232,211)]): c(5,f"t{i}",x,y,x+84,y+96)
for i,x in enumerate((70,179,287)): c(6,f"a{i}",x,90,x+40,130)
c(7,"b0",25,39,346,211); c(7,"b1",188,265,346,406); c(7,"b2",25,409,184,513)
