import type { MenuViewport } from '../GetMenuBounds/GetMenuBounds.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
// TODO lazyload menuEntries and use Command.execute (maybe)
import { getMenuBounds } from '../GetMenuBounds/GetMenuBounds.ts'
import * as GetMenuEntriesWithKeyBindings from '../GetMenuEntriesWithKeyBindings/GetMenuEntriesWithKeyBindings.ts'
import * as GetMenuVirtualDom from '../GetMenuVirtualDom/GetMenuVirtualDom.ts'
import * as GetVisibleMenuItems from '../GetVisibleMenuItems/GetVisibleMenuItems.ts'
import { addMenuInternal, getCount } from '../InternalMenuState/InternalMenuState.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'

export const MENU_WIDTH = 150

export { getMenuWidth } from '../GetMenuWidth/GetMenuWidth.ts'

export * from '../GetMenuHeight/GetMenuHeight.ts'

// TODO difference between focusing with mouse or keyboard
// with mouse -> open submenu
// with keyboard -> don't open submenu, only focus

// TODO handle printable letter and focus item that starts with that letter

// TODO pageup / pagedown keys

// TODO more tests

export const show = async (x: number, y: number, id: MenuEntry['id'], mouseBlocking = false, ...args: readonly unknown[]): Promise<void> => {
  const items = await GetMenuEntriesWithKeyBindings.getMenuEntriesWithKeyBindings(id, ...args)
  const viewport = await RendererProcess.invoke<MenuViewport>('Menu.getViewport')
  const bounds = await getMenuBounds({ items, viewport, x, y })
  const menu = addMenuInternal({
    args,
    focusedIndex: -1,
    id,
    items,
    level: getCount(),
    viewport,
    width: bounds.width,
    x: bounds.x,
    y: bounds.y,
  })
  const visible = GetVisibleMenuItems.getVisible(menu.items, -1, false, menu.level)
  const dom = GetMenuVirtualDom.getMenuVirtualDom(visible).slice(1)
  await RendererProcess.invoke(
    /* Menu.show */ 'Menu.showMenu',
    /* x */ bounds.x,
    /* y */ bounds.y,
    /* width */ bounds.width,
    /* height */ bounds.height,
    /* items */ menu.items,
    /* level */ menu.level,
    /* parentIndex */ -1,
    /* dom */ dom,
    /* mouseBlocking */ mouseBlocking,
  )
}

const show2Internal = async (
  uid: number,
  menuId: MenuEntry['id'],
  x: number,
  y: number,
  mouseBlocking: boolean,
  openBelow: boolean,
  ...args: readonly unknown[]
): Promise<void> => {
  const items = await GetMenuEntriesWithKeyBindings.getMenuEntriesWithKeyBindings2(uid, menuId, ...args)
  const viewport = await RendererProcess.invoke<MenuViewport>('Menu.getViewport', uid)
  const bounds = await getMenuBounds({ items, openBelow, viewport, x: x + viewport.x, y: y + viewport.y })
  const menu = addMenuInternal({
    args,
    focusedIndex: -1,
    id: menuId,
    items,
    level: getCount(),
    uid,
    viewport,
    width: bounds.width,
    x: bounds.x,
    y: bounds.y,
  })
  const visible = GetVisibleMenuItems.getVisible(menu.items, -1, false, menu.level)
  const dom = GetMenuVirtualDom.getMenuVirtualDom(visible).slice(1)
  await RendererProcess.invoke(
    /* Menu.show */ 'Menu.showMenu',
    /* x */ bounds.x,
    /* y */ bounds.y,
    /* width */ bounds.width,
    /* height */ bounds.height,
    /* items */ menu.items,
    /* level */ menu.level,
    /* parentIndex */ -1,
    /* dom */ dom,
    /* mouseBlocking */ mouseBlocking,
  )
}

export const show2 = async (
  uid: number,
  menuId: MenuEntry['id'],
  x: number,
  y: number,
  mouseBlocking = false,
  ...args: readonly unknown[]
): Promise<void> => {
  return show2Internal(uid, menuId, x, y, mouseBlocking, false, ...args)
}

export const show2Below = async (
  uid: number,
  menuId: MenuEntry['id'],
  x: number,
  y: number,
  mouseBlocking = false,
  ...args: readonly unknown[]
): Promise<void> => {
  return show2Internal(uid, menuId, x, y, mouseBlocking, true, ...args)
}

export { hide } from '../Hide/Hide.ts'
