import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as GetRecentlyOpened from '../src/parts/GetRecentlyOpened/GetRecentlyOpened.ts'

test('getRecentlyOpened - normalizes and de-duplicates uris', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return [
        'file:///home/user/project1',
        '/home/user/project2',
        String.raw`C:\Users\user\project2`,
        'https://example.com',
        'https://example.com/',
        { label: 'project3', path: 'file:///home/user/project3' },
        'not a uri',
        'remote-ssh://host/home/user/project4',
        'file:///home/user/project1',
      ]
    },
  })

  const result = await GetRecentlyOpened.getRecentlyOpened()
  expect(result).toEqual(['file:///home/user/project1', 'https://example.com/', 'remote-ssh://host/home/user/project4'])
  expect(mockRpc.invocations).toEqual([['RecentlyOpened.getRecentlyOpened']])
})

test('getRecentlyOpened - empty result', async () => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return []
    },
  })

  await expect(GetRecentlyOpened.getRecentlyOpened()).resolves.toEqual([])
})

test('getRecentlyOpened - non-array result', async () => {
  using _mockRpc = RendererWorker.registerMockRpc({
    'RecentlyOpened.getRecentlyOpened'() {
      return undefined
    },
  })

  await expect(GetRecentlyOpened.getRecentlyOpened()).resolves.toEqual([])
})
