import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { getCount, reset } from '../InternalMenuState/InternalMenuState.ts'

export const getMenuHideCommands = async (
  restoreFocus = true,
): Promise<Readonly<{ commands: RenderCommand | readonly []; newMenus: readonly [] }>> => {
  if (getCount() === 0) {
    return {
      commands: [],
      newMenus: [],
    }
  }
  reset()
  return {
    commands: [/* Menu.hide */ 'Menu.hide', /* restoreFocus */ restoreFocus],
    newMenus: [],
  }
}
