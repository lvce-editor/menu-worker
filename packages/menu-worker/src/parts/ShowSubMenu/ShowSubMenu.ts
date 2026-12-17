import type { OpenMenu } from '../InternalMenuState/InternalMenuState.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { getMenuBounds } from '../GetMenuBounds/GetMenuBounds.ts'
import { getMenuHeight } from '../GetMenuHeight/GetMenuHeight.ts'
import { getMenuMeasuredWidth } from '../GetMenuMeasuredWidth/GetMenuMeasuredWidth.ts'
import { getMenuVirtualDom } from '../GetMenuVirtualDom/GetMenuVirtualDom.ts'
import { getVisible } from '../GetVisibleMenuItems/GetVisibleMenuItems.ts'
import { addMenuInternal, get, getAll, getCount, set } from '../InternalMenuState/InternalMenuState.ts'
import { MENU_WIDTH } from '../Menu/Menu.ts'
import { getMenuEntries, getMenuEntries2 } from '../MenuEntries/MenuEntries.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'

const getSubMenuItems = async (parentMenu: Readonly<OpenMenu>, item: MenuEntry): Promise<readonly MenuEntry[]> => {
  const args = item.args || parentMenu.args || []
  if (typeof parentMenu.uid === 'number') {
    return getMenuEntries2(parentMenu.uid, item.id, ...args)
  }
  return getMenuEntries(item.id, ...args)
}

const getOpenSubMenuToLeft = (parentMenu: Readonly<OpenMenu>): boolean => {
  const options = parentMenu.args?.[0] as Readonly<{ openSubMenuToLeft?: boolean }> | undefined
  return parentMenu.openSubMenuToLeft === true || options?.openSubMenuToLeft === true
}

export const showSubMenuAtEnter = async (level: number, index: number, enterX: number, enterY: number): Promise<void> => {
  const parentMenu = get(level)
  const item = parentMenu.items[index]
  const existingSubMenu = getAll().at(level + 1)
  if (existingSubMenu?.parentIndex === index && existingSubMenu.id === item.id) {
    return
  }
  set(getAll().slice(0, level + 1))
  const subMenuItems = await getSubMenuItems(parentMenu, item)
  const openSubMenuToLeft = getOpenSubMenuToLeft(parentMenu)
  const width = await getMenuMeasuredWidth(subMenuItems)
  const parentWidth = parentMenu.width ?? MENU_WIDTH
  const itemOffset = getMenuHeight(parentMenu.items.slice(0, index)) - 8
  const requestedX = openSubMenuToLeft ? parentMenu.x - width : parentMenu.x + parentWidth
  const bounds = await getMenuBounds({ items: subMenuItems, viewport: parentMenu.viewport, x: requestedX, y: parentMenu.y + itemOffset })
  const x = openSubMenuToLeft || bounds.x === requestedX ? bounds.x : Math.max(parentMenu.viewport?.x ?? 0, parentMenu.x - width)
  const subMenu = addMenuInternal({
    args: item.args || parentMenu.args || [],
    enterX,
    enterY,
    focusedIndex: -1,
    id: item.id,
    items: subMenuItems,
    level: getCount(),
    openSubMenuToLeft,
    parentIndex: index,
    uid: parentMenu.uid,
    viewport: parentMenu.viewport,
    width,
    x,
    y: bounds.y,
  })
  const height = getMenuHeight(subMenuItems)
  const visible = getVisible(subMenu.items, -1, false, subMenu.level)
  const dom = getMenuVirtualDom(visible).slice(1)
  await RendererProcess.invoke(
    /* Menu.showMenu */ 'Menu.showMenu',
    /* x */ subMenu.x,
    /* y */ subMenu.y,
    /* width */ width,
    /* height */ height,
    /* items */ subMenu.items,
    /* level */ subMenu.level,
    /* parentIndex */ index,
    /* dom */ dom,
  )
}

export const showSubMenu = async (level: number, index: number): Promise<void> => {
  return showSubMenuAtEnter(level, index, -1, -1)
}
