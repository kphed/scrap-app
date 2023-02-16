import '@rainbow-me/rainbowkit/styles.css';

import Head from 'next/head';
import { Provider as ReduxProvider } from 'react-redux';
import { CacheProvider } from '@emotion/react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { getDefaultWallets, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { configureChains, createClient, WagmiConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { infuraProvider } from 'wagmi/providers/infura';
import { jsonRpcProvider } from 'wagmi/providers/jsonRpc';
import { publicProvider } from 'wagmi/providers/public';
import { RTL } from '../components/rtl';
import { SplashScreen } from '../components/splash-screen';
import { Toaster } from '../components/toaster';
import {
  SettingsConsumer,
  SettingsProvider,
} from '../contexts/settings-context';
import { store } from '../store';
import { createTheme } from '../theme';
import { createEmotionCache } from '../utils/create-emotion-cache';
// Remove if nprogress is not used
import '../libs/nprogress';
// Remove if mapbox is not used
import '../libs/mapbox';
// Remove if locales are not used
import '../locales/i18n';
import { SettingsButton } from '../components/settings-button';
import { SettingsDrawer } from '../components/settings-drawer';

const clientSideEmotionCache = createEmotionCache();

const { chains, provider } = configureChains(
  [mainnet],
  [
    alchemyProvider({ apiKey: 'QYg9rOKRdVJN1-52vSuwwd-v_mknz85X' }),
    infuraProvider({ apiKey: 'e77ced3943d04271a01ac601e219b3a3' }),
    jsonRpcProvider({
      rpc: () => ({
        http: 'https://eth.llamarpc.com/rpc/01GS84BTC415XH76RH6E67GVY7',
        webSocket: 'wss://eth.llamarpc.com/rpc/01GS84BTC415XH76RH6E67GVY7',
      }),
    }),
    publicProvider(),
  ]
);
const { connectors } = getDefaultWallets({
  appName: 'Scrap.sh',
  chains,
});

const wagmiClient = createClient({
  autoConnect: true,
  connectors,
  provider,
});

const App = (props) => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  const getLayout = Component.getLayout ?? ((page) => page);

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <title>Scrap.sh</title>
        <meta
          name="viewport"
          content="initial-scale=1, width=device-width"
        />
      </Head>
      <ReduxProvider store={store}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <SettingsProvider>
            <SettingsConsumer>
              {(settings) => {
                // Prevent theme flicker when restoring custom settings from browser storage
                if (!settings.isInitialized) {
                  // return null;
                }

                const theme = createTheme({
                  colorPreset: settings.colorPreset,
                  contrast: settings.contrast,
                  direction: settings.direction,
                  paletteMode: settings.paletteMode,
                  responsiveFontSizes: settings.responsiveFontSizes,
                });

                // Display the loading page
                const showSplashScreen = false;

                return (
                  <ThemeProvider theme={theme}>
                    <Head>
                      <meta
                        name="color-scheme"
                        content={settings.paletteMode}
                      />
                      <meta
                        name="theme-color"
                        content={theme.palette.neutral[900]}
                      />
                    </Head>
                    <RTL direction={settings.direction}>
                      <CssBaseline />
                      {showSplashScreen ? (
                        <SplashScreen />
                      ) : (
                        <WagmiConfig client={wagmiClient}>
                          <RainbowKitProvider chains={chains}>
                            {getLayout(<Component {...pageProps} />)}
                            <SettingsButton
                              onClick={settings.handleDrawerOpen}
                            />
                            <SettingsDrawer
                              canReset={settings.isCustom}
                              onClose={settings.handleDrawerClose}
                              onReset={settings.handleReset}
                              onUpdate={settings.handleUpdate}
                              open={settings.openDrawer}
                              values={{
                                colorPreset: settings.colorPreset,
                                contrast: settings.contrast,
                                direction: settings.direction,
                                paletteMode: settings.paletteMode,
                                responsiveFontSizes:
                                  settings.responsiveFontSizes,
                                stretch: settings.stretch,
                                layout: settings.layout,
                                navColor: settings.navColor,
                              }}
                            />
                          </RainbowKitProvider>
                        </WagmiConfig>
                      )}
                      <Toaster />
                    </RTL>
                  </ThemeProvider>
                );
              }}
            </SettingsConsumer>
          </SettingsProvider>
        </LocalizationProvider>
      </ReduxProvider>
    </CacheProvider>
  );
};

export default App;
