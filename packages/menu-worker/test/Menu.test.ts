import { beforeEach, expect, jest, test } from '@jest/globals'
import { focusFirst } from '../src/parts/FocusFirst/FocusFirst.ts'
import { focusLast } from '../src/parts/FocusLast/FocusLast.ts'
import { focusNext } from '../src/parts/FocusNext/FocusNext.ts'
import { focusPrevious } from '../src/parts/FocusPrevious/FocusPrevious.ts'
import * as InternalMenuState from '../src/parts/InternalMenuState/InternalMenuState.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'

beforeEach(() => {
  jest.resetAllMocks()
})

const invokeRenderer = jest.fn<(...args: readonly unknown[]) => Promise<unknown>>(async () => {
  throw new Error('not implemented')
})
jest.unstable_mockModule('../src/parts/RendererProcess/RendererProcess.js', () => ({ invoke: invokeRenderer }))
jest.unstable_mockModule('../src/parts/SharedProcess/SharedProcess.js', () => {
  return {
    invoke: jest.fn(() => {
      throw new Error('not implemented')
    }),
  }
})

const SharedProcess = await import('../src/parts/SharedProcess/SharedProcess.ts')

const { handleMouseEnter } = await import('../src/parts/HandleMouseEnter/HandleMouseEnter.ts')
const { selectIndex } = await import('../src/parts/SelectIndex/SelectIndex.ts')
const Menu = await import('../src/parts/Menu/Menu.ts')

test.skip('show', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  await Menu.show(0, 0, 'file')
  expect(invokeRenderer).toHaveBeenCalledTimes(1)
  expect(invokeRenderer).toHaveBeenCalledWith('Menu.show', 0, 0, 250, 200, 0, expect.any(Array))
})

test.skip('hide', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  await Menu.hide()
  expect(invokeRenderer).toHaveBeenCalledTimes(1)
  expect(invokeRenderer).toHaveBeenCalledWith(909_090, 3, 7901)
})

test.skip('focusFirst', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusFirst()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(0)
})

test.skip('focusFirst - no items', async () => {
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusFirst()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(-1)
})

test.skip('focusFirst - with disabled items and separators', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFile',
          label: 'new File',
        },
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          command: '0',
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          command: '0',
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusFirst()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(3)
})

test.skip('focusLast', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 0,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusLast()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(2)
})

test.skip('focusLast - no items', async () => {
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusFirst()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(-1)
})

test.skip('focusLast - with disabled items and separators', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          command: '0',
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFile',
          label: 'new File',
        },
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          command: '0',
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusLast()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(0)
})

test.skip('focusPrevious', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 1,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusPrevious()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(0)
})

test.skip('focusPrevious - at start', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 0,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusPrevious()
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(2)
})

test.skip('focusPrevious - when no focus', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusPrevious()
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(2)
})

test.skip('focusPrevious - with separator', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusPrevious()
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(0)
})

test.skip('focusPrevious - with disabled items and separators', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFile',
          label: 'new File',
        },
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          command: '0',
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          command: '0',
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusPrevious()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(3)
})

test.skip('focusPrevious - no items', async () => {
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusPrevious()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(-1)
})

test.skip('focusPrevious - no focusable items', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFile',
          label: 'new File',
        },
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          command: '0',
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusPrevious()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(-1)
})

test.skip('focusNext', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 0,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusNext()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(1)
})

// TODO also test focusPrevious with disabled items and separators

test.skip('focusNext - no items', async () => {
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusNext()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(-1)
})

test.skip('focusNext - no focusable items', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFile',
          label: 'new File',
        },
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          command: '0',
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusNext()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(-1)
})

test.skip('focusNext - with disabled items and separators', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFile',
          label: 'new File',
        },
        {
          command: '0',
          flags: /* Disabled */ 5,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          command: '0',
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          command: '0',
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusNext()
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(3)
})

test.skip('focusNext - at end', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusNext()
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(0)
})

test.skip('focusNext - when no focus', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: -1,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: /* None */ 0,
          id: 'newFolder',
          label: 'new Folder',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusNext()
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(0)
})

test.skip('focusNext - with separator', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 0,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          flags: /* None */ 0,
          id: 'newWindow',
          label: 'new Window',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  await focusNext()
  expect(InternalMenuState.getAll()[0].focusedIndex).toBe(2)
})

test.skip('resetFocusedIndex', async () => {
  // InternalMenuState.focs .focusedIndex = 2
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [],
      level: 0,
      x: 0,
      y: 0,
    },
    {
      focusedIndex: 2,
      items: [],
      level: 0,
      x: 0,
      y: 0,
    },
    {
      focusedIndex: 2,
      items: [],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  // await resetFocusedIndex()
  // expect(InternalMenuState..focusedIndex).toBe(-1)
})

test.skip('focusIndexMouse - focusing submenu index should show submenu', async () => {
  invokeRenderer.mockResolvedValue(undefined)
  InternalMenuState.set([
    {
      focusedIndex: 0,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          flags: /* SubMenu */ 4,
          id: 'openRecent',
          label: 'Open Recent',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  jest.mocked(SharedProcess.invoke).mockImplementation(async (method) => {
    switch (method) {
      case 'FileSystem.readFile':
        return '["/test/folder-1"]'
      case 'Platform.getRecentlyOpenedPath':
        return '/test/recently-opened.json'
      default:
        throw new Error('unexpected message')
    }
  })
  invokeRenderer.mockResolvedValue(undefined)
  await handleMouseEnter(0, 2, 0, 0, 1)
  expect(InternalMenuState.getAll()).toHaveLength(2)
  expect(invokeRenderer).toHaveBeenCalledTimes(2)
  expect(invokeRenderer).toHaveBeenNthCalledWith(2, [
    'Menu.show',
    150,
    50,
    250,
    116,
    [
      {
        args: ['/test/folder-1'],
        command: 7633,
        flags: 0,
        label: '/test/folder-1',
      },
      {
        command: 5432,
        flags: 1,
        id: 'separator',
        label: 'Separator',
      },
      {
        command: -1,
        flags: 0,
        id: 'more',
        label: 'More...',
      },
      {
        command: 5432,
        flags: 1,
        id: 'separator',
        label: 'Separator',
      },
      {
        command: 5432,
        flags: 0,
        id: 'clearRecentlyOpened',
        label: 'Clear Recently Opened',
      },
    ],
    1,
    2,
  ])
})

test.skip('focusIndexMouse - focusing submenu index should do nothing when already focused', async () => {
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          flags: /* SubMenu */ 4,
          id: 'openRecent',
          label: 'Open Recent',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
    {
      focusedIndex: 0,
      items: [
        {
          command: '-1',
          flags: 0,
          label: '/test/folder-1',
        },
        {
          command: '5432',
          flags: 1,
          id: 'separator',
          label: 'Separator',
        },
        {
          command: '-1',
          flags: 0,
          id: 'more',
          label: 'More...',
        },
        {
          command: '5432',
          flags: 1,
          id: 'separator',
          label: 'Separator',
        },
        {
          command: '5432',
          flags: 0,
          id: 'clearRecentlyOpened',
          label: 'Clear Recently Opened',
        },
      ],
      level: 1,
      x: 0,
      y: 0,
    },
  ])
  jest.mocked(SharedProcess.invoke).mockImplementation(async (method) => {
    switch (method) {
      case 'FileSystem.readFile':
        return '["/test/folder-1"]'
      case 'Platform.getRecentlyOpenedPath':
        return '/test/recently-opened.json'
      default:
        throw new Error('unexpected message')
    }
  })
  invokeRenderer.mockResolvedValue(undefined)
  await handleMouseEnter(0, 2, 0, 0, 1)
  expect(InternalMenuState.getAll()).toHaveLength(2)
  expect(invokeRenderer).not.toHaveBeenCalled()
})

test.skip('selectIndex - should do nothing when already focused', async () => {
  InternalMenuState.set([
    {
      focusedIndex: 2,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          flags: /* SubMenu */ 4,
          id: 'openRecent',
          label: 'Open Recent',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
    {
      focusedIndex: 0,
      items: [
        {
          command: '-1',
          flags: 0,
          label: '/test/folder-1',
        },
        {
          command: '5432',
          flags: 1,
          id: 'separator',
          label: 'Separator',
        },
        {
          command: '-1',
          flags: 0,
          id: 'more',
          label: 'More...',
        },
        {
          command: '5432',
          flags: 1,
          id: 'separator',
          label: 'Separator',
        },
        {
          command: '5432',
          flags: 0,
          id: 'clearRecentlyOpened',
          label: 'Clear Recently Opened',
        },
      ],
      level: 1,
      x: 0,
      y: 0,
    },
  ])
  jest.mocked(SharedProcess.invoke).mockImplementation(async (method) => {
    switch (method) {
      case 'FileSystem.readFile':
        return '["/test/folder-1"]'
      case 'Platform.getRecentlyOpenedPath':
        return '/test/recently-opened.json'
      default:
        throw new Error('unexpected message')
    }
  })
  invokeRenderer.mockResolvedValue(undefined)
  await selectIndex(0, 2)
  expect(InternalMenuState.getAll()).toHaveLength(2)
  expect(invokeRenderer).not.toHaveBeenCalled()
})

test.skip('focusIndexMouse - focusing other index should hide submenu', async () => {
  InternalMenuState.set([
    {
      focusedIndex: 0,
      items: [
        {
          flags: /* None */ 0,
          id: 'newFile',
          label: 'new File',
        },
        {
          flags: MenuItemFlags.Separator,
          id: 'separator',
          label: 'Separator',
        },
        {
          flags: /* SubMenu */ 4,
          id: 'openRecent',
          label: 'Open Recent',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
    {
      focusedIndex: 0,
      items: [
        {
          flags: /* None */ 0,
          id: 'more',
          label: 'More...',
        },
      ],
      level: 0,
      x: 0,
      y: 0,
    },
  ])
  invokeRenderer.mockResolvedValue(undefined)
  await handleMouseEnter(0, 1, 0, 0, 1)
  expect(InternalMenuState.getAll()).toHaveLength(1)
  expect(invokeRenderer).toHaveBeenCalledTimes(1)
  expect(invokeRenderer).toHaveBeenCalledWith(7904, 1)
})
