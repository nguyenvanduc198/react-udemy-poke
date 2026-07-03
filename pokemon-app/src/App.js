
import { useEffect, useState } from 'react';
import './App.css';
import { getAllPokemon, getPokemon } from './utils/pokemon';
import Card from './components/Card/Card';
import Navbar from './components/Navbar/Navbar';
// import LinearProgress from "@material-ui/core/LinearProgress";
import React from 'react';
function App() {
  
  const initialURL = "https://pokeapi.co/api/v2/pokemon";
  const [loading, setLoading] =useState(true);
  const [pokemonData, setPokemonData] = useState([]);
  const [nextURL, setNextURL] = useState ("");
  const [prevURL, setPrevURL] = useState ("");


  useEffect(()=>{
     const fetchPokemonData = async() => {
     //全てぼけもｎ
    let res = await getAllPokemon(initialURL);

    loadPokemon(res.results);
    // console.log(res.next);
    setNextURL(res.next);
    setLoading(false);
    setPrevURL(res.previous);
    setLoading(false);
  };
  fetchPokemonData();


  },[]);

  const loadPokemon = async (data) => {
     let _pokemonData = await Promise.all(
      data.map((pokemon)=>{
        // console.log(pokemon);
        let pokemonRecord = getPokemon(pokemon.url);
        return pokemonRecord;
      })
     );
     setPokemonData(_pokemonData);
  };

  // console.log(pokemonData);

  const handleNextPage = async () => {
    setLoading(true);
    let data = await getAllPokemon(nextURL);
    // console.log(data);
    await loadPokemon(data.results);
    setNextURL(data.next);
    setPrevURL(data.previous);
    setLoading(false);
  };
  const handlePrevPage = async () => {
    if (!prevURL) return;
    setLoading(true);
    let data = await getAllPokemon(prevURL);
    // console.log(data);
    await loadPokemon(data.results);
    setPrevURL(data.previous);
    setNextURL(data.previous);
    setLoading(false);
  }; 

  return(   

  <>
  <Navbar/>
  <div className="App"> 
     {loading ? (
    <h1>  ロード中・・・</h1>
     ):(

      <>
       <div className="pokemonCardContainer">
        {pokemonData.map((pokemon,i)=>{
          return <Card key ={i}pokemon={pokemon} />;

        })
        }
      </div>
      <div className="btn">
        <button onClick={handlePrevPage}>前へ</button>
        <button onClick={handleNextPage}>次へ</button>
      </div>
    </>

  )}
  
  </div>
  
  </>
   );


}

export default App;

// function LinearProgressExample() {
//   const [countOfProgress, setCountOfProgress] = React.useState(0);

//   React.useEffect(() => {
//     const timer = setInterval(() => {
//       setCountOfProgress((oldProgress) => {
//         if (100 === oldProgress) return 0;
//         return Math.min(
//           oldProgress + Math.random() * 10,
//           100
//         );
//       });
//     }, 499);

//     return () => {
//       clearInterval(timer);
//     };
//   }, []);

//   return (
//     <div>
//       <h4>Làm thế nào để hiển thị LinearProgress trong ReactPrJS?</h4>
//       <LinearProgress
//         variant="determinate"
//         value={countOfProgress}
//       />
//     </div>
//   );
// }

// export default LinearProgressExample;

// export  { App, LinearProgressExample };