import * as Diff from '../Diff/Diff.ts'
import * as MenuStates from '../MenuStates/MenuStates.ts'

export const diff2 = (uid: number): readonly number[] => {
  const { newState, oldState } = MenuStates.get(uid)
  return Diff.diff(oldState, newState)
}
