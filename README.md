# Demo

These two files demonstrate PR Test Lens working end-to-end.

`useCheckout.ts` carries a `@tested-by` annotation pointing at `useCheckout.test.ts`. When both files appear in the same PR diff, the extension injects a toggle bar below the source file header. Clicking it expands the test diff inline.

## How to generate the demo PR

```bash
git checkout -b demo/checkout-hook
git add example/
git commit -m "add checkout hook with test coverage"
git push -u origin demo/checkout-hook
gh pr create --title "Demo: checkout hook" --body "Demonstrates PR Test Lens."
```

Open the PR's **Files changed** tab with the extension installed. A blue `▶ useCheckout.test.ts` bar should appear below the `useCheckout.ts` file header.
