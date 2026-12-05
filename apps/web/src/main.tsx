// Kompositionswurzel: Hier werden die Schichten zusammengesteckt.
import { createRoot } from 'react-dom/client';
import { setupIonicReact } from '@ionic/react';
import { registerSW } from 'virtual:pwa-register';
import { LearningService } from './application/learningService';
import { LocalStorageRepository } from './infrastructure/localStorageRepository';
import { App } from './presentation/App';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/palettes/dark.system.css';
import './presentation/theme.css';

setupIonicReact({ mode: 'md' });
registerSW({ immediate: true });

const service = new LearningService(new LocalStorageRepository());
createRoot(document.getElementById('root')!).render(<App service={service} version={__APP_VERSION__} />);
