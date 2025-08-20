import './App.css';
import { Provider } from 'react-redux';
import Header from './layout/Header';
import { store } from './Redux/store';
import DestinationIndex from './components/DestinationIndex';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <Header/>
        <DestinationIndex/>
      </Provider>
    </div>
  );
}

export default App;
