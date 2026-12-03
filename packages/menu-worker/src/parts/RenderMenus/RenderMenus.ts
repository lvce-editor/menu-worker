import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { OpenMenu } from '../InternalMenuState/InternalMenuState.ts'
import type { MenuState } from '../MenuState/MenuState.ts'
import * as GetMenuVirtualDom from '../GetMenuVirtualDom/GetMenuVirtualDom.ts'
import * as GetVisibleMenuItems from '../GetVisibleMenuItems/GetVisibleMenuItems.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

type MenuChange =
  | readonly ['updateMenu', Readonly<OpenMenu>, number, readonly VirtualDomNode[]]
  | readonly ['addMenu', Readonly<OpenMenu>, readonly VirtualDomNode[]]
  | readonly ['closeMenus', number]

export const renderMenus = (
  oldState: MenuState,
  newState: MenuState,
): readonly ['Viewlet.send', number, typeof RenderMethod.SetMenus, readonly MenuChange[], number] => {
  const oldMenus = oldState.menus
  const newMenus = newState.menus
  const oldLength = oldMenus.length
  const newLength = newMenus.length
  const commonLength = Math.min(oldLength, newLength)
  const changes: MenuChange[] = []
  for (let i = 0; i < commonLength; i++) {
    const oldMenu = oldMenus[i]
    const newMenu = newMenus[i]
    if (oldMenu === newMenu) {
      continue
    }
    const visible = GetVisibleMenuItems.getVisible(newMenu.items, newMenu.focusedIndex, newMenu.expanded ?? false, newMenu.level)
    const dom = GetMenuVirtualDom.getMenuVirtualDom(visible).slice(1)
    changes.push([/* method */ 'updateMenu', newMenu, /* newLength */ newLength, dom])
  }
  const difference = newLength - oldLength
  if (difference > 0) {
    const newMenu = newMenus[newLength - 1]
    const visible = GetVisibleMenuItems.getVisible(newMenu.items, newMenu.focusedIndex, newMenu.expanded ?? false, newMenu.level)
    const dom = GetMenuVirtualDom.getMenuVirtualDom(visible).slice(1)
    changes.push(['addMenu', newMenu, dom])
  } else if (difference < 0) {
    changes.push(['closeMenus', newLength])
  }
  return ['Viewlet.send', newState.uid, /* method */ RenderMethod.SetMenus, /* changes */ changes, newState.uid]
}
