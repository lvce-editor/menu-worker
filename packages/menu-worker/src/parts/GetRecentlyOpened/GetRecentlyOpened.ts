import { RendererWorker } from '@lvce-editor/rpc-registry'

export const getRecentlyOpened = async (): Promise<readonly string[]> => {
  const recentlyOpened = await RendererWorker.invoke(/* RecentlyOpened.getRecentlyOpened */ 'RecentlyOpened.getRecentlyOpened')
  return recentlyOpened
}
