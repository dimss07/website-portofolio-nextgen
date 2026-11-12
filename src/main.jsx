import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { registerGSAP } from './animations/scrollAnimations.js'
import './index.css'

registerGSAP()
createRoot(document.getElementById('root')).render(<App />)
