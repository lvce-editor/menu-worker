import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as MenuEntriesEdit from '../MenuEntriesEdit/MenuEntriesEdit.ts'
import * as MenuEntriesFile from '../MenuEntriesFile/MenuEntriesFile.ts'
import * as MenuEntriesGo from '../MenuEntriesGo/MenuEntriesGo.ts'
import * as MenuEntriesHelp from '../MenuEntriesHelp/MenuEntriesHelp.ts'
import * as MenuEntriesOpenRecent from '../MenuEntriesOpenRecent/MenuEntriesOpenRecent.ts'
import * as MenuEntriesRun from '../MenuEntriesRun/MenuEntriesRun.ts'
import * as MenuEntriesSelection from '../MenuEntriesSelection/MenuEntriesSelection.ts'
import * as MenuEntriesTerminal from '../MenuEntriesTerminal/MenuEntriesTerminal.ts'
import * as MenuEntriesTitleBar from '../MenuEntriesTitleBar/MenuEntriesTitleBar.ts'
import * as MenuEntriesView from '../MenuEntriesView/MenuEntriesView.ts'

const menus = [
  MenuEntriesEdit,
  MenuEntriesFile,
  MenuEntriesGo,
  MenuEntriesHelp,
  MenuEntriesRun,
  MenuEntriesSelection,
  MenuEntriesTerminal,
  MenuEntriesTitleBar,
  MenuEntriesView,
  MenuEntriesOpenRecent,
]

export const getMenus = (): readonly (typeof menus)[number][] => {
  return menus
}

export const getMenuEntries = async (id: MenuEntry['id'], ...args: readonly unknown[]): Promise<readonly MenuEntry[]> => {
  return RendererWorker.invoke('Menu.getMenuEntries', id, ...args)
}

export const getMenuEntries2 = async (uid: number, menuId: MenuEntry['id'], ...args: readonly unknown[]): Promise<readonly MenuEntry[]> => {
  return RendererWorker.invoke('Menu.getMenuEntries2', uid, menuId, ...args)
}
