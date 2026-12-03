import type { MenuState } from '../MenuState/MenuState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: MenuState, newState: MenuState): RenderCommand | readonly []
}
