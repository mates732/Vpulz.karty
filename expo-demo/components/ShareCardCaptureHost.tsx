import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ViewShot from 'react-native-view-shot';
import ShareCardContent from './ShareCardContent';

export type ShareCardCaptureHostHandle = {
  captureCard: (data: any) => Promise<string>;
};

type CaptureRequest = {
  data: any;
  resolve: (uri: string) => void;
  reject: (err: Error) => void;
};

const ShareCardCaptureHost = forwardRef<ShareCardCaptureHostHandle>((_, ref) => {
  const [request, setRequest] = useState<CaptureRequest | undefined>();
  const viewShotRef = useRef<any>(null);

  useImperativeHandle(ref, () => ({
    captureCard: data => new Promise((resolve, reject) => setRequest({ data, resolve, reject })),
  }), []);

  React.useEffect(() => {
    if (!request) return;
    const t = setTimeout(async () => {
      try {
        if (!viewShotRef.current) throw new Error('view not ready');
        const uri = await viewShotRef.current.capture?.({ result: 'tmpfile', format: 'png' });
        if (!uri) throw new Error('capture failed');
        request.resolve(uri);
      } catch (e) {
        request.reject(e as Error);
      } finally {
        setRequest(undefined);
      }
    }, 80);
    return () => clearTimeout(t);
  }, [request]);

  return (
    <View style={styles.host} pointerEvents="none">
      {request ? (
        <ViewShot ref={viewShotRef} style={styles.shot} options={{ format: 'png', quality: 0.9 }}>
          <ShareCardContent data={request.data} />
        </ViewShot>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  host: { position: 'absolute', opacity: 0, width: 0, height: 0, zIndex: -1 },
  shot: { width: 1080, height: 1920 },
  card: { width: 1080, height: 1920, backgroundColor: '#05060D' },
});

export default ShareCardCaptureHost;
