import { install } from 'react-native-quick-crypto';
// @ts-ignore
import { EventTarget, Event } from 'event-target-shim';
// @ts-ignore
import { polyfillGlobal } from 'react-native/Libraries/Utilities/PolyfillFunctions';

install();
polyfillGlobal('EventTarget', () => EventTarget);
polyfillGlobal('Event', () => Event);
