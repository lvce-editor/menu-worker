import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as ElectronMenuItemFlags from '../ElectronMenuItemFlags/ElectronMenuItemFlags.ts'
import * as MenuEntries from '../MenuEntries/MenuEntries.ts'
import * as MenuItemFlags from '../MenuItemFlags/MenuItemFlags.ts'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'

const convertMenuItem = (menuItem: MenuEntry): Readonly<{ label?: string; type?: string }> => {
  const { flags, label } = menuItem
  switch (flags) {
    case MenuItemFlags.Separator:
      return {
        type: ElectronMenuItemFlags.Separator,
      }
    default:
      return {
        label,
      }
  }
}

const convertMenuItems = (menuItems: readonly MenuEntry[]): readonly Readonly<{ label?: string; type?: string }>[] => {
  return menuItems.map(convertMenuItem)
}

const getItem = (items: readonly MenuEntry[], label: unknown): MenuEntry | undefined => {
  for (const item of items) {
    if (item.label === label) {
      return item
    }
  }
  return undefined
}

export const openContextMenu = async (x: number, y: number, id: MenuEntry['id'], ...args: readonly unknown[]): Promise<void> => {
  const entries = await MenuEntries.getMenuEntries(id, ...args)
  const electronMenuItems = convertMenuItems(entries)
  const event = (await RendererWorker.invoke('ElectronContextMenu.openContextMenu', electronMenuItems, x, y)) as Readonly<{
    type: string
    data?: string
  }>
  if (event.type === 'close') {
    return
  }
  const item = getItem(entries, event.data)
  if (!item) {
    return
  }
  const commandArgs = item.args || []
  await RendererWorker.invoke(item.command as string, ...commandArgs)
}
