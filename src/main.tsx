import React from 'react';
import * as ReactDOMClient from 'react-dom/client';
import App from './app/App.tsx';
import './styles/index.css';

const createRoot = ReactDOMClient.createRoot || (ReactDOMClient as any).default?.createRoot || (ReactDOMClient as any).default;

if (createRoot) {
  createRoot(document.getElementById('root')!).render(<App />);
} else {
  console.error("Could not resolve createRoot from react-dom/client:", ReactDOMClient);
}