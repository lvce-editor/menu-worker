import { VirtualDomElements } from '@lvce-editor/constants'
import { text, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { MenuItemRenderer } from '../MenuItemRenderer/MenuItemRenderer.ts'
import * as I18nString from '../I18NString/I18NString.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

const unsupportedMenuItemNode: VirtualDomNode = {
  childCount: 1,
  type: VirtualDomElements.Div,
}

export const getMenuItemsNoopDom: MenuItemRenderer = () => {
  return [unsupportedMenuItemNode, text(I18nString.i18nString(UiStrings.UnsupportedMenuItemType))]
}
