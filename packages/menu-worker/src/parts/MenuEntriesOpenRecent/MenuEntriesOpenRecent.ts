import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as GetRecentlyOpened from '../GetRecentlyOpened/GetRecentlyOpened.ts'
import * as MenuEntryId from '../MenuEntryId/MenuEntryId.ts'
import * as MenuEntrySeparator from '../MenuEntrySeparator/MenuEntrySeparator.ts'
import * as MenuItemFlags from '../MenuItemFlags/MenuItemFlags.ts'
import * as OpenRecentStrings from '../OpenRecentStrings/OpenRecentStrings.ts'
import * as PathDisplay from '../PathDisplay/PathDisplay.ts'

const DefaultMaxMenuRecentEntries = 10

const toMenuItem = (folder: string): MenuEntry => {
  const homeDir = PathDisplay.getHomeDir(folder)
  const label = PathDisplay.getTitle(homeDir, folder)
  const command = folder.includes('://') ? 'Workspace.setUri' : 'Workspace.setPath'
  return {
    args: [folder],
    command,
    flags: MenuItemFlags.None,
    label,
  }
}

export const id = MenuEntryId.OpenRecent

export const getOpenRecentMenuEntries = async (maxMenuRecentEntries: number = DefaultMaxMenuRecentEntries): Promise<readonly MenuEntry[]> => {
  const allItems = await GetRecentlyOpened.getRecentlyOpened()
  const itemsToShow = allItems.slice(0, maxMenuRecentEntries)
  const items: MenuEntry[] = []
  if (itemsToShow.length > 0) {
    items.push(...itemsToShow.map(toMenuItem), MenuEntrySeparator.menuEntrySeparator)
  }
  items.push(
    {
      command: 'QuickPick.showRecent',
      flags: MenuItemFlags.None,
      id: 'more',
      label: OpenRecentStrings.moreDot(),
    },
    MenuEntrySeparator.menuEntrySeparator,
    {
      command: 'RecentlyOpened.clearRecentlyOpened',
      flags: MenuItemFlags.None,
      id: 'clearRecentlyOpened',
      label: OpenRecentStrings.clearRecentlyOpened(),
    },
  )
  return items
}

export const getMenuEntries = (): Promise<readonly MenuEntry[]> => {
  return getOpenRecentMenuEntries()
}
