'use client';

import React, { Component } from 'react';

import MainPage from './pages/MainPage';
import './App.css';

class App extends Component {
  render() {
    return (
      <div id="app-wrapper" className="page-wrapper">
        <MainPage />
      </div>
    );
  }
}

export default App;
