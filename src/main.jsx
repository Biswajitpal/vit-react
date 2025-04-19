import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import Context from './context/context.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Context>
      <App />
    </Context>    
  </StrictMode>,
)
