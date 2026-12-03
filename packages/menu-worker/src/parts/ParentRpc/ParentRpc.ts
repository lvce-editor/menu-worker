import type { Rpc } from '@lvce-editor/rpc'
import { RendererWorker } from '@lvce-editor/rpc-registry'

export const invoke = (method: string | undefined, ...params: readonly unknown[]): Promise<unknown> => {
  return RendererWorker.invoke(method as string, ...params)
}

export const set = (rpc: Rpc): void => {
  RendererWorker.set(rpc)
}
