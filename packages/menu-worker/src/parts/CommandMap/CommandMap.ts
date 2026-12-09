import { closeSubMenu } from '../CloseSubMenu/CloseSubMenu.ts'
import * as ContextMenu from '../ContextMenu/ContextMenu.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import { focusFirst } from '../FocusFirst/FocusFirst.ts'
import { focusIndex } from '../FocusIndex/FocusIndex.ts'
import { focusLast } from '../FocusLast/FocusLast.ts'
import { focusNext } from '../FocusNext/FocusNext.ts'
import { focusPrevious } from '../FocusPrevious/FocusPrevious.ts'
import * as GetCommands from '../GetCommands/GetCommands.ts'
import * as GetKeyBindings from '../GetKeyBindings/GetKeyBindings.ts'
import { getMenuHideCommands } from '../GetMenuHideCommands/GetMenuHideCommands.ts'
import * as GetMenuIds from '../GetMenuIds/GetMenuIds.ts'
import { getMenuShowCommands } from '../GetMenuShowCommands/GetMenuShowCommands.ts'
import * as HandleContextMenu from '../HandleContextMenu/HandleContextMenu.ts'
import { handleMessagePort } from '../HandleMessagePort/HandleMessagePort.ts'
import { handleMouseEnter } from '../HandleMouseEnter/HandleMouseEnter.ts'
import { handleMouseLeave } from '../HandleMouseLeave/HandleMouseLeave.ts'
import { hide } from '../Hide/Hide.ts'
import { hideSubMenus } from '../HideSubMenus/HideSubMenus.ts'
import * as LoadContent from '../LoadContent/LoadContent.ts'
import * as MenuEntries from '../MenuEntries/MenuEntries.ts'
import * as MenuEntriesOpenRecent from '../MenuEntriesOpenRecent/MenuEntriesOpenRecent.ts'
import * as Render2 from '../Render2/Render2.ts'
import * as RenderEventListeners from '../RenderEventListeners/RenderEventListeners.ts'
import * as SaveState from '../SaveState/SaveState.ts'
import { selectCurrent } from '../SelectCurrent/SelectCurrent.ts'
import { selectIndex } from '../SelectIndex/SelectIndex.ts'
import { selectItem } from '../SelectItem/SelectItem.ts'
import { showSubMenu } from '../ShowSubMenu/ShowSubMenu.ts'
import * as WrapCommand from '../WrapCommand/WrapCommand.ts'

export const commandMap = {
  'Menu.closeSubMenu': closeSubMenu,
  'Menu.diff2': Diff2.diff2,
  'Menu.focusFirst': focusFirst,
  'Menu.focusIndex': focusIndex,
  'Menu.focusLast': focusLast,
  'Menu.focusNext': focusNext,
  'Menu.focusPrevious': focusPrevious,
  'Menu.getCommands': GetCommands.getCommandIds,
  'Menu.getHideCommands': getMenuHideCommands,
  'Menu.getKeyBindings': GetKeyBindings.getKeyBindings,
  'Menu.getMenuEntries': GetMenuIds.getMenuEntries,
  'Menu.getMenuIds': GetMenuIds.getMenuIds,
  'Menu.getMenus': MenuEntries.getMenus,
  'Menu.getOpenRecentMenuEntries': MenuEntriesOpenRecent.getOpenRecentMenuEntries,
  'Menu.getShowCommands': getMenuShowCommands,
  'Menu.handleContextMenu': HandleContextMenu.handleContextMenu,
  'Menu.handleMessagePort': handleMessagePort,
  'Menu.handleMouseEnter': handleMouseEnter,
  'Menu.handleMouseLeave': handleMouseLeave,
  'Menu.hide': hide,
  'Menu.hideSubMenus': hideSubMenus,
  'Menu.loadContent': WrapCommand.wrapCommand(LoadContent.loadContent),
  'Menu.render2': Render2.render2,
  'Menu.renderEventListeners': RenderEventListeners.renderEventListeners,
  'Menu.saveState': SaveState.saveState,
  'Menu.selectCurrent': selectCurrent,
  'Menu.selectIndex': selectIndex,
  'Menu.selectItem': selectItem,
  'Menu.show': ContextMenu.show,
  'Menu.show2': ContextMenu.show2,
  'Menu.show2Below': ContextMenu.show2Below,
  'Menu.showSubMenu': showSubMenu,
}
