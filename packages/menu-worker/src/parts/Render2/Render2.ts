import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as ApplyRender from '../ApplyRender/ApplyRender.ts'
import * as TitleBarMenuBarStates from '../MenuStates/MenuStates.ts'

export const render2 = async (uid: number, diffResult: readonly number[]): Promise<readonly RenderCommand[]> => {
  const { newState, oldState } = TitleBarMenuBarStates.get(uid)
  TitleBarMenuBarStates.set(uid, newState, newState)
  const commands = ApplyRender.applyRender(oldState, newState, diffResult)
  return commands
}
