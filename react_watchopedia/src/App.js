import logo from './logo.svg';
import './App.css';
import Header from './Header';
import MoviePage from './MovieComponents/MoviePage';
import Counter from './Counter';

function App() {
  return (
    <div className="App">
   <Header/>
   <div className= "p-2 m-2 row text-center">
      <Counter/>
      <MoviePage/>
   </div>
    </div>
  );
}

export default App;
