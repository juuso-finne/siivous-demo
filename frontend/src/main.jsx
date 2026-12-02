import { createRoot } from 'react-dom/client'
import QueryClientWrapper from './control/wrappers/QueryClientWrapper.jsx'
import RouterWrapper from './control/wrappers/RouterWrapper.jsx'

createRoot(document.getElementById('root')).render(
  <QueryClientWrapper>
    <RouterWrapper/>
  </QueryClientWrapper>
)
