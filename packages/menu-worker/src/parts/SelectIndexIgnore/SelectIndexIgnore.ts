import type { OpenMenu } from '../InternalMenuState/InternalMenuState.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as ExecuteMenuItemCommand from '../ExecuteMenuItemCommand/ExecuteMenuItemCommand.ts'

export const selectIndexIgnore = async (menu: Readonly<OpenMenu>, item: MenuEntry): Promise<void> => {
  await ExecuteMenuItemCommand.executeMenuItemCommand(item)
}
