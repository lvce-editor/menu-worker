import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as HelpStrings from '../HelpStrings/HelpStrings.ts'
import * as MenuEntryId from '../MenuEntryId/MenuEntryId.ts'
import * as MenuEntrySeparator from '../MenuEntrySeparator/MenuEntrySeparator.ts'
import * as MenuItemFlags from '../MenuItemFlags/MenuItemFlags.ts'
import * as PlatformType from '../PlatformType/PlatformType.ts'

export const id = MenuEntryId.Help

export const getMenuEntries = async (platform: number): Promise<readonly MenuEntry[]> => {
  const autoUpdateSupported = false
  const entries = []
  if (platform !== PlatformType.Web) {
    entries.push(
      {
        command: 'Developer.toggleDeveloperTools',
        flags: MenuItemFlags.None,
        id: 'toggleDeveloperTools',
        label: HelpStrings.toggleDeveloperTools(),
      },
      {
        command: 'Developer.openProcessExplorer',
        flags: MenuItemFlags.RestoreFocus,
        id: 'openProcessExplorer',
        label: HelpStrings.openProcessExplorer(),
      },
    )
  }
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- feature flag: auto update is not supported yet, the entry is kept for when it is
  if (autoUpdateSupported) {
    entries.push(MenuEntrySeparator.menuEntrySeparator, {
      command: 'AutoUpdater.checkForUpdates',
      flags: MenuItemFlags.RestoreFocus,
      id: 'checkForUpdates',
      label: HelpStrings.checkForUpdates(),
    })
  }
  if (entries.length > 0) {
    entries.push(MenuEntrySeparator.menuEntrySeparator)
  }
  entries.push({
    command: 'About.showAbout',
    flags: MenuItemFlags.None,
    id: 'about',
    label: HelpStrings.about(),
  })
  return entries
}
