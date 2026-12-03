import { ViewletCommand } from '@lvce-editor/constants'
import type { MenuState } from '../MenuState/MenuState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderFocusedIndex = (oldState: MenuState, newState: MenuState): RenderCommand | readonly [] => {
  if (newState.focusedIndex === -1) {
    return []
  }
  return [ViewletCommand.FocusSelector, '.ViewletTitleBarMenuBar']
}
