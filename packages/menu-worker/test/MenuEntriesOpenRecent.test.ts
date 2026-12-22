import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as MenuEntriesOpenRecent from '../src/parts/MenuEntriesOpenRecent/MenuEntriesOpenRecent.ts'
import * as MenuEntryId from '../src/parts/MenuEntryId/MenuEntryId.ts'
import * as MenuEntrySeparator from '../src/parts/MenuEntrySeparator/MenuEntrySeparator.ts'
import * as MenuItemFlags from '../src/parts/MenuItemFlags/MenuItemFlags.ts'

const moreEntry = {
  command: 'QuickPick.showRecent',
  flags: MenuItemFlags.None,
  id: 'more',
  label: 'More ...',
}

const clearEntry = {
  command: 'RecentlyOpened.clearRecentlyOpened',
  flags: MenuItemFlags.None,
  id: 'clearRecentlyOpened',
  label: 'Clear Recently Opened',
}

test('id should be OpenRecent', () => {
  expect(MenuEntriesOpenRecent.id).toBe(MenuEntryId.OpenRecent)
})

test('getMenuEntries - no recent items', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return []
    },
  })

  const result = await MenuEntriesOpenRecent.getMenuEntries()
  expect(result).toStrictEqual([moreEntry, MenuEntrySeparator.menuEntrySeparator, clearEntry])
  expect(mockRpc.invocations).toStrictEqual([['RecentlyOpened.getRecentlyOpened']])
})

test('getMenuEntries - abbreviates and decodes home directory labels while keeping original uris', async () => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return ['file:///home/user/workspace%20%E2%80%93%20%C3%BC', 'file:///usr/lib/lvce/resources/app/playground']
    },
  })

  const result = await MenuEntriesOpenRecent.getMenuEntries()
  expect(result).toStrictEqual([
    {
      args: ['file:///home/user/workspace%20%E2%80%93%20%C3%BC'],
      command: 'Workspace.setUri',
      flags: MenuItemFlags.None,
      label: '~/workspace – ü',
    },
    {
      args: ['file:///usr/lib/lvce/resources/app/playground'],
      command: 'Workspace.setUri',
      flags: MenuItemFlags.None,
      label: '/usr/lib/lvce/resources/app/playground',
    },
    MenuEntrySeparator.menuEntrySeparator,
    moreEntry,
    MenuEntrySeparator.menuEntrySeparator,
    clearEntry,
  ])
})

test('getMenuEntries - de-duplicates recent items', async () => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return ['file:///home/user/project', 'file:///home/user/project', 'C:\\project', 42]
    },
  })

  const result = await MenuEntriesOpenRecent.getMenuEntries()
  expect(result.filter((entry) => entry.command === 'Workspace.setUri').map((entry) => entry.args)).toStrictEqual([['file:///home/user/project']])
})

test('getMenuEntries - limits to 10 recent items by default', async () => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return Array.from({ length: 15 }, (_, i) => `file:///home/user/project${i + 1}`)
    },
  })

  const result = await MenuEntriesOpenRecent.getMenuEntries()
  expect(result).toHaveLength(14)
  expect(result[0].label).toBe('~/project1')
  expect(result[9].label).toBe('~/project10')
  expect(result.slice(10).map((entry) => entry.id)).toStrictEqual(['separator', 'more', 'separator', 'clearRecentlyOpened'])
})

test.each([
  [0, 0],
  [1, 1],
  [3, 3],
])('getOpenRecentMenuEntries - limits recent entries to %s', async (limit, expectedCount) => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return ['file:///home/user/first.txt', 'file:///home/user/second.txt', 'file:///home/user/third.txt', 'file:///home/user/fourth.txt']
    },
  })

  const result = await MenuEntriesOpenRecent.getOpenRecentMenuEntries(limit)
  const recentEntries = result.filter((entry) => entry.command === 'Workspace.setUri')
  expect(recentEntries.map((entry) => entry.args?.[0])).toStrictEqual(
    ['file:///home/user/first.txt', 'file:///home/user/second.txt', 'file:///home/user/third.txt'].slice(0, expectedCount),
  )
  expect(result.slice(-3)).toStrictEqual([moreEntry, MenuEntrySeparator.menuEntrySeparator, clearEntry])
})

test('SSH recent entries display a readable path and preserve the reopen uri', async () => {
  const uri = 'remote-ssh://89.167.102.168/home/simon/my%20project'
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return [uri]
    },
  })

  const entries = await MenuEntriesOpenRecent.getOpenRecentMenuEntries(10)
  expect(entries[0]).toStrictEqual({
    args: [uri],
    command: 'Workspace.setUri',
    flags: MenuItemFlags.None,
    label: '/home/simon/my project [SSH: 89.167.102.168]',
  })
})

test('recent entries without an authority use Workspace.setPath', async () => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return ['untitled:workspace']
    },
  })

  const entries = await MenuEntriesOpenRecent.getOpenRecentMenuEntries(10)
  expect(entries[0]).toStrictEqual({
    args: ['untitled:workspace'],
    command: 'Workspace.setPath',
    flags: MenuItemFlags.None,
    label: 'untitled:workspace',
  })
})
