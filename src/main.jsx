// Ponto de entrada da aplicação React: monta a SPA no DOM e ativa o roteamento.
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/global.css';

// Renderiza o componente raiz dentro de StrictMode e BrowserRouter (History API sem recarregar a página).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
