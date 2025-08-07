import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './state_management/store.js'
import Button from './Button.jsx'
import FullPage from './FullPage.jsx'
import MyForm from './Form.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      {/* <App /> */}
      <FullPage />
      <Button />
      <MyForm />
      <button onClick={() => { document.querySelector('html').className === "light" ? document.querySelector('html').className = "dark" : document.querySelector('html').className = "light" }}>{document.querySelector('html').className}</button>
    </Provider>
  </StrictMode>,
)
