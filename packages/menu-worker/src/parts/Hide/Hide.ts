import { getMenuHideCommands } from '../GetMenuHideCommands/GetMenuHideCommands.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'

export const hide = async (restoreFocus = true): Promise<void> => {
  const { commands } = await getMenuHideCommands(restoreFocus)
  const [method, ...args] = commands
  if (method) {
    await RendererProcess.invoke(method, ...args)
  }
}
