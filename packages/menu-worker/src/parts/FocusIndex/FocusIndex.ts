import type { OpenMenu } from '../InternalMenuState/InternalMenuState.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'

// eslint-disable-next-line @typescript-eslint/prefer-readonly-parameter-types -- Update the shared open menu before sending the focus change.
export const focusIndex = async (menu: OpenMenu, index: number): Promise<void> => {
  if (menu.items.length === 0) {
    return
  }
  const oldFocusedIndex = menu.focusedIndex
  menu.focusedIndex = index
  await RendererProcess.invoke('Menu.focusIndex', /* level */ menu.level, /* oldFocusedIndex */ oldFocusedIndex, /* newFocusedIndex */ index)
}
