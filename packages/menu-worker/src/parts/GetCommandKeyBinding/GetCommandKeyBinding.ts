import type { KeyBinding } from '../KeyBinding/KeyBinding.ts'
const matchesArgs = (a: readonly unknown[] | undefined, b: readonly unknown[] | undefined): boolean => {
  if (!a && !b) {
    return true
  }
  if (!a || !b || a.length !== b.length) {
    return false
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false
    }
  }
  return true
}

export const getCommandKeyBinding = (
  keyBindings: readonly KeyBinding[],
  command: string | undefined,
  args: readonly unknown[] | undefined,
): KeyBinding | undefined => {
  for (const keyBinding of keyBindings) {
    if (keyBinding.command === command && matchesArgs(keyBinding.args, args)) {
      return keyBinding
    }
  }
  return undefined
}
