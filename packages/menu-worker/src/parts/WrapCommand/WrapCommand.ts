import type { MenuState } from '../MenuState/MenuState.ts'
import * as MenuStates from '../MenuStates/MenuStates.ts'

export interface WrappedFn<Args extends readonly unknown[]> {
  (uid: number, ...args: Args): Promise<void>
}

interface Fn<Args extends readonly unknown[]> {
  (state: MenuState, ...args: Args): MenuState | Promise<MenuState>
}

export const wrapCommand = <Args extends readonly unknown[]>(fn: Fn<Args>): WrappedFn<Args> => {
  const wrapped = async (uid: number, ...args: Args): Promise<void> => {
    const { newState } = MenuStates.get(uid)
    const newerState = await fn(newState, ...args)
    if (newState === newerState) {
      return
    }
    const latest = MenuStates.get(uid)
    MenuStates.set(uid, latest.oldState, newerState)
  }
  return wrapped
}
