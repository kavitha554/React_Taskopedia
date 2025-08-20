import logo from './logo.svg';
import './App.css';
import Header from './Header';
import CyclOPediaClassPage from './CyclOPediaClassPage';
import CyclOPediaFuncPage from './CyclOPediaFuncPage';
function App() {
  return (
    <div>
    <Header />
    <div className="row text-white">
      <div className="col-6">
        <span className="h1 text-warning text-center">Class Component</span>
        <CyclOPediaClassPage />
      </div>
      <div className="col-6">
        <span className="h1 text-warning text-center">Func Component</span>
        <CyclOPediaFuncPage />
      </div>
    </div>
  </div>
  );
}

export default App;
