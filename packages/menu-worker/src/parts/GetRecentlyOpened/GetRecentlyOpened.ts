import { RendererWorker } from '@lvce-editor/rpc-registry'

export const getRecentlyOpened = async (): Promise<readonly string[]> => {
  return RendererWorker.getRecentlyOpened()
}
