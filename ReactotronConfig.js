import apisaucePlugin from 'reactotron-apisauce';
import Reactotron, {
  networking,
  openInEditor,
  trackGlobalErrors,
  trackGlobalLogs,
} from 'reactotron-react-native';

Reactotron.configure()
  .use(
    apisaucePlugin({
      // ignoreContentTypes: /^(image)\/.\*$/i // <--- a way to skip printing the body of some requests (default is any image)
    }),
  ) // <-- here we go!!!
  .use(networking())
  .use(openInEditor())
  .use(
    trackGlobalErrors({
      veto: (frame) =>
        frame.fileName.indexOf('/node_modules/react-native/') >= 0,
    }),
  )
  .use(trackGlobalLogs())
  .configure({
    name: 'React Native Sniff',
  })
  .useReactNative({
    asyncStorage: false, // there are more options to the async storage.
    networking: {
      // optionally, you can turn it off with false.
      ignoreUrls: /symbolicate/,
    },
    editor: false, // there are more options to editor
    errors: { veto: (stackFrame) => false }, // or turn it off with false
    overlay: false, // just turning off overlay
    log: true,
  })
  .connect()
  .clear();

console.tron = Reactotron;
