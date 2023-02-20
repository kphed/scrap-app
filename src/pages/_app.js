import '@rainbow-me/rainbowkit/styles.css';

import { useState, useEffect } from 'react';
import Head from 'next/head';
import { Provider as ReduxProvider } from 'react-redux';
import { CacheProvider } from '@emotion/react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  getDefaultWallets,
  RainbowKitProvider,
  darkTheme,
  lightTheme,
} from '@rainbow-me/rainbowkit';
import { configureChains, createClient, WagmiConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { infuraProvider } from 'wagmi/providers/infura';
import { publicProvider } from 'wagmi/providers/public';
import { SplashScreen } from 'components/splash-screen';
import { Toaster } from 'components/toaster';
import { SettingsConsumer, SettingsProvider } from 'contexts/settings-context';
import { createEmotionCache } from 'utils/create-emotion-cache';
import { createTheme } from '../theme';
import store from 'src/scrap/store';
import contracts from 'src/scrap/contracts';

contracts.INIT_BASE();

const clientSideEmotionCache = createEmotionCache();

const { chains, provider } = configureChains(
  [mainnet],
  [
    alchemyProvider({ apiKey: 'QYg9rOKRdVJN1-52vSuwwd-v_mknz85X' }),
    infuraProvider({ apiKey: 'e77ced3943d04271a01ac601e219b3a3' }),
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
const walletDarkTheme = darkTheme();
const walletLightTheme = lightTheme();

const App = (props) => {
  const [showSplash, setShowSplash] = useState(true);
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
        <SettingsProvider
          showSplash={showSplash}
          setShowSplash={setShowSplash}
        >
          <SettingsConsumer>
            {(settings) => {
              const theme = createTheme({
                colorPreset: settings.colorPreset,
                contrast: settings.contrast,
                direction: settings.direction,
                paletteMode: settings.paletteMode,
                responsiveFontSizes: settings.responsiveFontSizes,
              });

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
                  <CssBaseline />
                  {showSplash ? (
                    <SplashScreen />
                  ) : (
                    <WagmiConfig client={wagmiClient}>
                      <RainbowKitProvider
                        chains={chains}
                        theme={
                          settings.paletteMode === 'dark'
                            ? walletDarkTheme
                            : walletLightTheme
                        }
                      >
                        {getLayout(
                          <Component
                            {...pageProps}
                            settings={settings}
                          />
                        )}
                      </RainbowKitProvider>
                    </WagmiConfig>
                  )}
                  <Toaster />
                </ThemeProvider>
              );
            }}
          </SettingsConsumer>
        </SettingsProvider>
      </ReduxProvider>
    </CacheProvider>
  );
};

export default App;
