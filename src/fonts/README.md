# Fonts

`mona-sans-latin-var-400-900.woff2` is Mona Sans (SIL Open Font License, see `MONA-SANS-OFL.txt`), latin subset
from `@fontsource-variable/mona-sans` 5.x, with its variable axes narrowed to what the site uses:
weight 400–900 and width 100–125%. That takes the file from 96 KB to 66 KB. Rebuild with fontTools:

```py
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
f = instancer.instantiateVariableFont(TTFont("mona-sans-latin-wdth-normal.woff2"), {"wght": (400, 900), "wdth": (100, 125)})
f.flavor = "woff2"; f.save("mona-sans-latin-var-400-900.woff2")
```

If a design needs weights under 400 or widths under 100%, rebuild with wider limits.
