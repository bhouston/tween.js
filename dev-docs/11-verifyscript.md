# VerifyScript study of tween.js

This study checks the scalar quadratic and cubic Bézier helpers. Six calls in the curve classes have unchecked preconditions.

Bézier interpolation returned NaN at the first point with 172 control values. Run `node verifyscript-repro.mjs` with Node 24 or newer to reproduce the observed behavior. The script passes when it observes the bug.

With the [VerifyScript CLI](https://github.com/bhouston/verifyscript) on your path, run this command from the repository root.

```sh
vsc check -p verifyscript.tsconfig.json
```

✅ Implemented on the study branch.
