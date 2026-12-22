// Z-Anatomy marks the body side with a trailing letter.
export const bothSides = (...names: string[]) => names.flatMap((name) => [`${name}l`, `${name}r`]);
