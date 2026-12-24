import {Theme} from '@astryxdesign/core/theme';
import {consoleTheme} from './themes/console';
import Landing from './pages/Landing';

export default function Root() {
  return (
    <Theme theme={consoleTheme} mode="dark">
      <Landing />
    </Theme>
  );
}
