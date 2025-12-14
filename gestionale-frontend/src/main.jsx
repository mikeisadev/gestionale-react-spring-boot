import { createRoot } from 'react-dom/client'
import './index.css'
import Dashboard from './Dashboard.jsx'
import Utenti from './Utenti.jsx'
import Articoli from './Articoli.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './Layout.jsx'
import Pagine from './Pagine.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>

      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />

        <Route path="utenti" element={<Utenti />} />
        <Route path="pagine" element={<Pagine />} />
        <Route path="articoli" element={<Articoli />} />
        <Route path="categorie" element={<p>Qua avremo le categorie</p>} />
        <Route path="prodotti" element={<p>Qua avremo i prodotti</p>} />
      </Route>

    </Routes>
  </BrowserRouter>
)
