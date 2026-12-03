import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as ApplyRender from '../ApplyRender/ApplyRender.ts'
import * as Diff from '../Diff/Diff.ts'
import * as TitleBarMenuBarStates from '../MenuStates/MenuStates.ts'

export const doRender = async (uid: number): Promise<readonly RenderCommand[]> => {
  const { newState, oldState } = TitleBarMenuBarStates.get(uid)
  const diffResult = Diff.diff(oldState, newState)
  const commands = ApplyRender.applyRender(oldState, newState, diffResult)
  return commands
}
