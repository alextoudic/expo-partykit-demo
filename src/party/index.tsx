import { useFocusEffect } from 'expo-router';
import { usePartySocket as usePartySocketReact } from 'partysocket/react';
import { createContext, useCallback, useContext, useRef } from 'react';

const Provider = createContext<{
  send: (message: string) => void;
  onMessage: (listener: (event: string) => void) => () => void;
} | null>(null);

interface PartyRootProps {
  children: React.ReactNode;
  host: string;
}

export const PartyRoot = ({ children, host }: PartyRootProps) => {
  const messageListeners = useRef<Map<string, (event: string) => void>>(new Map());

  const ws = usePartySocketReact({
    host,
    room: 'test-room',

    onOpen() {
      console.log('connected');
    },
    onMessage(e) {
      messageListeners.current.forEach((listener) => {
        listener(e.data);
      });
    },
    onClose() {
      console.log('closed');
    },
    onError(e) {
      console.log('error');
    },
  });

  const value = {
    send: (message: string) => ws.send(message),
    onMessage: (listener: (event: string) => void) => {
      const id = crypto.randomUUID();
      messageListeners.current.set(id, listener);
      return () => {
        messageListeners.current.delete(id);
      };
    },
  };

  return <Provider value={value}>{children}</Provider>;
};

export const usePartySend = () => {
  const context = useContext(Provider);
  if (!context) {
    throw new Error('useParty must be used within a PartyRoot');
  }
  return (message: string) => context.send(message);
};

export const usePartyOnMessage = (listener: (event: string) => void) => {
  const context = useContext(Provider);
  if (!context) {
    throw new Error('useParty must be used within a PartyRoot');
  }

  useFocusEffect(
    useCallback(() => {
      const unsubscribe = context.onMessage(listener);
      return () => unsubscribe();
    }, [context, listener])
  );
};
