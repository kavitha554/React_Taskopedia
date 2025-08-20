import logo from './logo.svg';
import './App.css';
import Header from './Layout/Header';
import MainBody from './Images/MainBody';
import Footer from './Layout/Footer';

function App() {
  return (
    <div style={{ backgroundColor: "black", color: "grey" }}>
    <Header />
    <div className="px-4">
      <MainBody />
    </div>
    <Footer />
  </div>
  );
}

export default App;
