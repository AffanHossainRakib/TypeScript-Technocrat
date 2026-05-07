# Generics in TypeScript: Reusable, Type-Safe Building Blocks

## Introduction

Generics let you write code that works with many types while keeping strong typing. They power reusable functions and components without losing compile-time checks.

## Body

### Basic generic function

```ts
function identity<T>(value: T): T {
  return value;
}

const n = identity<number>(42);
const s = identity("hello");
```

### Constraining generics

You can constrain generics to ensure the passed types have required shape:

```ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Jane" };
const name = getProp(user, "name");
```

### Why generics matter

- Reuse: write once, use with many types.
- Safety: preserves type information across boundaries.
- Documentation: function signatures communicate constraints clearly.

## Conclusion

Generics are essential for building libraries and large systems in TypeScript: they enable abstraction without sacrificing the static guarantees developers rely on.
