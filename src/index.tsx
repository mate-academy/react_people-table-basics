import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import { createRoot } from 'react-dom/client';
import { Root } from './Root';

createRoot(document.getElementById('root') as HTMLDivElement).render(
  <html className="has-navbar-fixed-top">
    <Root />
  </html>,
);
