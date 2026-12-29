# VerifyScript study of tween.js

This study checks the two Bézier helpers, easing functions, interpolation and clock accessors. Calls from unchecked code still need to meet the preconditions.

Bézier interpolation returned NaN at the first point with 172 control values. Run `node verifyscript-repro.mjs` with Node 24 or newer to reproduce the observed behavior. The script passes when it observes the bug.

The study branch includes source refactors. Compare its behavior to a separate checkout of the unmodified base revision `09f2a635d7021d4f0c6be50a182ebc5be79ee2ba` with `node verifyscript-equivalence.mjs ../base-checkout` (Node 24 or later).

With the [VerifyScript CLI](https://github.com/bhouston/verifyscript) on your path, run this command from the repository root.

```sh
vsc check -p verifyscript.tsconfig.json
```

✅ Implemented on the study branch.
