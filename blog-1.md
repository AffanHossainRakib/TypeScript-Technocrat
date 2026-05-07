# Why `any` Is A Type-Safety Hole — Prefer `unknown`

## Introduction

Using `any` in TypeScript disables static checks for the value it types. This can silently introduce runtime bugs. `unknown` preserves type safety while still allowing flexible handling of unpredictable data.

## Body

### What `any` does

When a variable is typed `any`, the compiler permits any operation on it:

```ts
let data: any = fetchSomething();
// No compile-time error, even if data is not a string
console.log(data.trim());
```

If `data` is not a string at runtime this will throw.

### Why `unknown` is safer

`unknown` requires you to narrow the type before using it, forcing explicit checks:

```ts
let value: unknown = JSON.parse(input);
if (typeof value === "string") {
  // now safe to call string methods
  const trimmed = value.trim();
}
```

This pattern prevents accidental misuse and encourages defensive programming.

### Type narrowing

Type narrowing is the act of refining a broad type (like `unknown` or a union) to a specific subtype using runtime checks (`typeof`, `instanceof`, user-defined type guards). Narrowing is how TypeScript keeps code both flexible and safe.

## Conclusion

Avoid `any` unless absolutely necessary. Use `unknown` and explicit narrowing to handle untrusted or dynamic data with compile-time guarantees.
