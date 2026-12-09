import type { KeyBinding } from '../KeyBinding/KeyBinding.ts'
import * as Assert from '../Assert/Assert.ts'
import * as Context from '../Context/Context.ts'
import * as Logger from '../Logger/Logger.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'

export const state = {
  keyBindingIdentifiers: new Uint32Array(),
  keyBindings: [] as readonly KeyBinding[],
  keyBindingSets: Object.create(null) as Record<string, readonly KeyBinding[]>,
  matchingKeyBindings: [] as readonly KeyBinding[],
}

export const getKeyBinding = (identifier: number): KeyBinding | undefined => {
  for (const keyBinding of state.matchingKeyBindings) {
    if (keyBinding.key === identifier) {
      return keyBinding
    }
  }
  return undefined
}

const getKey = (keyBinding: KeyBinding): number => {
  return keyBinding.key
}

const matchesContext = (keyBinding: KeyBinding): boolean => {
  if (!keyBinding.when) {
    return true
  }
  return Boolean(Context.get(keyBinding.when))
}

const getMatchingKeyBindings = (keyBindingSets: Readonly<Record<string, readonly KeyBinding[]>>): readonly KeyBinding[] => {
  return Object.values(keyBindingSets).toReversed().flat().filter(matchesContext)
}

const getAvailableKeyBindings = (keyBindings: readonly KeyBinding[]): Uint32Array<ArrayBuffer> => {
  return new Uint32Array(keyBindings.map(getKey))
}

export const update = async (): Promise<void> => {
  const matchingKeyBindings = getMatchingKeyBindings(state.keyBindingSets)
  const keyBindingIdentifiers = getAvailableKeyBindings(matchingKeyBindings)
  await RendererProcess.invoke('KeyBindings.setIdentifiers', keyBindingIdentifiers)
  state.matchingKeyBindings = matchingKeyBindings
  state.keyBindingIdentifiers = keyBindingIdentifiers
}

export const addKeyBindings = async (id: string, keyBindings: readonly KeyBinding[]): Promise<void> => {
  Assert.string(id)
  Assert.array(keyBindings)
  if (id in state.keyBindingSets) {
    Logger.warn(`cannot add keybindings multiple times: ${id}`)
    return
  }
  state.keyBindingSets[id] = keyBindings
  await update()
}

export const removeKeyBindings = async (id: string): Promise<void> => {
  const { keyBindingSets } = state
  if (!(id in keyBindingSets)) {
    Logger.warn(`cannot remove keybindings that are not registered: ${id}`)
    return
  }
  delete keyBindingSets[id]
  await update()
}

export const getKeyBindings = (): readonly KeyBinding[] => {
  return state.keyBindings
}
