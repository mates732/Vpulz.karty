import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { InteractionManager, StyleSheet, View } from 'react-native';
import ViewShot from 'react-native-view-shot';
import ShareCardContent from './ShareCardContent';
import { WorkoutSummary } from '../types/workout';

export type ShareCardCaptureHostHandle = {
  captureCard: (data: WorkoutSummary) => Promise<string>;
};

type CaptureRequest = {
  data: WorkoutSummary;
  resolve: (uri: string) => void;
  reject: (err: Error) => void;
};

const ShareCardCaptureHost = forwardRef<ShareCardCaptureHostHandle>((_, ref) => {
  const [request, setRequest] = useState<CaptureRequest | undefined>();
  const viewShotRef = useRef<ViewShot>(null);

  useImperativeHandle(
    ref,
    () => ({
      captureCard: data =>
        new Promise((resolve, reject) => {
          setRequest({ data, resolve, reject });
        }),
    }),
    [],
  );

  useEffect(() => {
    if (!request) return;
    const timer = setTimeout(() => {
      InteractionManager.runAfterInteractions(async () => {
        try {
          if (!viewShotRef.current) {
            throw new Error('Share card not ready');
          }
          const uri = await viewShotRef.current.capture?.();
          if (!uri) throw new Error('Failed to capture share card');
          request.resolve(uri);
        } catch (error) {
          request.reject(error as Error);
        } finally {
          setRequest(undefined);
        }
      });
    }, 80);
    return () => clearTimeout(timer);
  }, [request]);

  return (
    <View pointerEvents="none" style={styles.host} collapsable={false}>
      {request ? (
        <ViewShot ref={viewShotRef} style={styles.shot}>
          <ShareCardContent data={request.data} />
        </ViewShot>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    opacity: 0,
    width: 0,
    height: 0,
    zIndex: -1,
  },
  shot: {
    width: 1080,
    height: 1920,
  },
});

export default ShareCardCaptureHost;
