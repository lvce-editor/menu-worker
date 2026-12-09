import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { getMenuHeight } from '../GetMenuHeight/GetMenuHeight.ts'
// TODO lazyload menuEntries and use Command.execute (maybe)
import * as GetMenuMeasuredWidth from '../GetMenuMeasuredWidth/GetMenuMeasuredWidth.ts'

const MENU_TARGET_GAP = 5

// TODO difference between focusing with mouse or keyboard
// with mouse -> open submenu
// with keyboard -> don't open submenu, only focus

// TODO this code seems a bit too complicated, maybe it can be simplified

// TODO handle printable letter and focus item that starts with that letter

// TODO pageup / pagedown keys

// TODO more tests

export interface MenuViewport {
  readonly height: number
  readonly width: number
  readonly x: number
  readonly y: number
}

const unboundedViewport: MenuViewport = { height: Infinity, width: Infinity, x: 0, y: 0 }

interface MenuBoundsOptions {
  readonly items: readonly Pick<MenuEntry, 'flags' | 'label'>[]
  readonly openBelow?: boolean
  readonly viewport?: MenuViewport
  readonly x: number
  readonly y: number
}

export const getMenuBounds = async (options: MenuBoundsOptions): Promise<MenuViewport> => {
  const { items, openBelow = false, viewport = unboundedViewport } = options
  let { x, y } = options
  const menuWidth = await GetMenuMeasuredWidth.getMenuMeasuredWidth(items)
  const menuHeight = getMenuHeight(items)
  const right = viewport.x + viewport.width
  const bottom = viewport.y + viewport.height
  // TODO maybe only send labels and keybindings to ui (id not needed on ui)
  // TODO what about separators?

  if (x + menuWidth > right) {
    x -= menuWidth + MENU_TARGET_GAP
    x = Math.max(x, viewport.x)
  }
  if (!openBelow && y + menuHeight > bottom) {
    y -= menuHeight
    y = Math.max(y, viewport.y)
  }

  x = Math.max(viewport.x, Math.min(x, right - menuWidth))
  if (!openBelow) y = Math.max(viewport.y, Math.min(y, bottom - menuHeight))

  return {
    height: menuHeight,
    width: menuWidth,
    x,
    y,
  }
}
