import { ShareCardCaptureHostHandle } from '../components/ShareCardCaptureHost';

let hostHandle: ShareCardCaptureHostHandle | null = null;

export function registerShareCardHost(handle: ShareCardCaptureHostHandle | null) {
  hostHandle = handle;
}

export async function generateShareImage(data: any): Promise<string> {
  if (!hostHandle) throw new Error('ShareCard host not registered');
  return hostHandle.captureCard(data);
}

export default generateShareImage;
