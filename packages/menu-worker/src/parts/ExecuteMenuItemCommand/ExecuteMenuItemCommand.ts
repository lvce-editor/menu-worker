import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as ParentRpc from '../ParentRpc/ParentRpc.ts'

export const executeMenuItemCommand = async (item: Pick<MenuEntry, 'args' | 'command'>): Promise<void> => {
  await ParentRpc.invoke(item.command, ...(item.args || []))
}
