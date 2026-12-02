import { createRoot } from 'react-dom/client'
import QueryClientWrapper from './control/wrappers/QueryClientWrapper.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <QueryClientWrapper>
    <App />
  </QueryClientWrapper>
)
