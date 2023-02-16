import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { useSettings } from '../../hooks/use-settings';
import { VerticalLayout } from './vertical-layout';
import { getSections } from './config';

export const Layout = (props) => {
  const settings = useSettings();
  const sections = getSections();

  return (
    <VerticalLayout
      sections={sections}
      navColor={settings.navColor}
      paletteMode={settings.paletteMode}
      togglePaletteMode={() => {
        settings.handleUpdate({
          paletteMode: settings.paletteMode === 'dark' ? 'light' : 'dark',
        });
      }}
      {...props}
    />
  );
};

Layout.propTypes = {
  children: PropTypes.node,
};
