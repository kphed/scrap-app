import { memo } from 'react';
import { useSettings } from '../../hooks/use-settings';
import { VerticalLayout } from './vertical-layout';
import { getSections } from './config';

const Layout = (props) => {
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

export default memo(Layout);
