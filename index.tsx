
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const init = () => {
  const container = document.getElementById('root');
  if (!container) return;
  
  try {
    const root = ReactDOM.createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error("React Mount Error:", error);
    container.innerHTML = `<div style="padding:20px; color:red;">系統渲染失敗，請檢查控制台。</div>`;
  }
};

// 確保 DOM 完全載入後才執行
if (document.readyState === 'complete') {
  init();
} else {
  window.addEventListener('load', init);
}
