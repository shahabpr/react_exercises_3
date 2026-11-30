import ReactDom from 'react-dom/client'
import './App.css'
import App from './App.jsx'

const entryPoint = document.getElementById('root')
ReactDom.createRoot(entryPoint).render(
    <App />
);