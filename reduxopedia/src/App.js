import logo from './logo.svg';
import './App.css';
import Header from './app/layout/Header';
import ResetApp from './app/components/ResetApp';
import Counter from './app/components/Counter';
import DestinationList from './app/components/DestinationList';
import DestinationFact from './app/components/DestinationFact';
import { Provider } from 'react-redux';
import { store } from './redux/store';

function App() {
  return (
    <div className="text-white">
    <Provider store={store}>
      <Header />
      <ResetApp />
      <Counter />
      <div className="p-4 border text-center">
        <h4 className="text-success pb-4">Destination List</h4>
        <DestinationList />
        <DestinationFact />
      </div>
    </Provider>
    </div>
  );
}

export default App;
