import React from 'react';
import './App.css';
import UsersList from './components/UsersList';
import DataUpload from './components/DataUpload';
import PlotDisplay from './components/PlotDisplay';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Users</h1>
        <UsersList />
        <hr style={{ margin: '30px 0' }} />
        <DataUpload />
        <hr style={{ margin: '30px 0' }} />
        <PlotDisplay />
      </header>
    </div>
  );
}
export default App;
