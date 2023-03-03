import '@rainbow-me/rainbowkit/styles.css';

import { memo, useState } from 'react';
import Head from 'next/head';
import { Roboto } from 'next/font/google';
import { Provider as ReduxProvider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { configureChains, createClient, WagmiConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { infuraProvider } from 'wagmi/providers/infura';
import {
  getDefaultWallets,
  RainbowKitProvider,
  darkTheme,
  lightTheme,
} from '@rainbow-me/rainbowkit';
import { SplashScreen } from 'src/components/splash-screen';
import { Toaster } from 'src/components/toaster';
import {
  SettingsConsumer,
  SettingsProvider,
} from 'src/contexts/settings-context';
import store from 'src/store';
import contracts from 'src/contracts';
import { createTheme } from '../theme';

contracts.INIT_BASE();

const { chains, provider } = configureChains(
  [mainnet],
  [
    alchemyProvider({ apiKey: 'QYg9rOKRdVJN1-52vSuwwd-v_mknz85X' }),
    infuraProvider({ apiKey: 'e77ced3943d04271a01ac601e219b3a3' }),
  ]
);
const { connectors } = getDefaultWallets({
  appName: 'Wrap.sh',
  chains,
});
const wagmiClient = createClient({
  autoConnect: true,
  connectors,
  provider,
});
const walletDarkTheme = darkTheme();
const walletLightTheme = lightTheme();
const roboto = Roboto({
  weight: ['400', '500', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
});

const App = (props) => {
  const [showSplash, setShowSplash] = useState(true);
  const { Component, pageProps } = props;

  return (
    <WagmiConfig client={wagmiClient}>
      <Head>
        <title>Wrap.sh</title>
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
                  <CssBaseline enableColorScheme />
                  {showSplash ? (
                    <SplashScreen />
                  ) : (
                    <RainbowKitProvider
                      chains={chains}
                      theme={
                        settings.paletteMode === 'dark'
                          ? walletDarkTheme
                          : walletLightTheme
                      }
                    >
                      <main className={roboto.className}>
                        <Component
                          {...pageProps}
                          settings={settings}
                        />
                      </main>
                    </RainbowKitProvider>
                  )}
                  <Toaster />
                </ThemeProvider>
              );
            }}
          </SettingsConsumer>
        </SettingsProvider>
      </ReduxProvider>
    </WagmiConfig>
  );
};

export default memo(App);
