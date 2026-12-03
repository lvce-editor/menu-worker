import { RendererWorker } from '@lvce-editor/rpc-registry'

export const invoke = async <Result>(method: string | number, ...params: readonly unknown[]): Promise<Result> => {
  return RendererWorker.invoke('WebView.compatRendererProcessInvoke', method, ...params)
}
