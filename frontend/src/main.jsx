import { createRoot } from 'react-dom/client'
import QueryClientWrapper from './control/wrappers/QueryClientWrapper.jsx'
import RouterWrapper from './control/wrappers/RouterWrapper.jsx'
import AuthContextWrapper from './control/wrappers/AuthContextWrapper.jsx';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


createRoot(document.getElementById('root')).render(
  <AuthContextWrapper>
    <QueryClientWrapper>
      <RouterWrapper/>
    </QueryClientWrapper>
  </AuthContextWrapper>
)
