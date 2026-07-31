import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ProductProvider from './component/ProductContext.jsx'
import SidebarProvider from './component/SidebarContext.jsx'
import CardProvider from './component/CardContext.jsx'


createRoot(document.getElementById('root')).render(
<SidebarProvider>
<CardProvider>
<ProductProvider>
<BrowserRouter basename="/shoppe_bond">
<App />
</BrowserRouter>
</ProductProvider>
</CardProvider>
</SidebarProvider>
)
