import React from 'react';
import Dashboard from './Dashboard';
import InputForm from './InputForm';
import './App.css';

function App() {
  // 現在のページのURLパスを取得します
  const path = window.location.pathname;

  // URLのパスが '/input' なら入力フォームを、それ以外なら表示ダッシュボードを表示します
  if (path === '/input') {
    return <InputForm />;
  } else {
    return <Dashboard />;
  }
}

export default App;

