import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './state_management/store.js'
import Button from './Button.jsx'
import FullPage from './FullPage.jsx'
import MyForm from './Form.jsx'
import Table from './Table.jsx'
import { DataUser } from './fakeData.jsx'



export const EditAction = ({ href, id }) => {
  return (
    <a href={href + id}>Edit {id}</a>
  )
}
export const DeleteAction = () => {
  return (
    <button>Delete</button>
  )
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <Table
        heading={[{ title: "اسم المستخدم", field: "uname" }, { title: "البريد الالكتروني", field: "mail" }, { title: "رقم الهاتف", field: "phone" }]}
        data={DataUser}
        actions={[<DeleteAction />, <EditAction type="edit" href="/user/edit" />]}
      />

      {/* <App /> */}
      {/* <FullPage />
      <Button />
      <MyForm />
      <button onClick={() => { document.querySelector('html').className === "light" ? document.querySelector('html').className = "dark" : document.querySelector('html').className = "light" }}>{document.querySelector('html').className}</button> */}
    </Provider>
  </StrictMode>,
)
