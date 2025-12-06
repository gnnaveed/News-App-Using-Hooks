import React, {Component, useState , useEffect} from "react";

// const App = () => {
//   const [count, setCount] = useState(0);
//   useEffect(()=>{
//     document.title = `Clicked ${count} times`;
//   });

//   const increment = () => {
//     setCount(count + 1);
//   };

//   return (
//     <div>
//    <h2 className=" flex  justify-center items-center  bg-orange-500 h-30 w-40 mx-auto text-center border-6 border-red-700 p-4 font-mono">Counter App</h2>
//   <button className="flex  justify-center items-center bg-red-600 h-10 w-30 my-10 mx-auto text-center hover:bg-red-300  border-2 rounded-lg text-sm" onClick={increment}>Clicked {count} times</button>
// </div>
//   );
// };

// export default App;

// class Component

// import React, { Component } from "react";

// class App extends Component {
//   state ={
//   count:0
//   };
// increment = ()=>{
//   this.setState({
//     count:this.state.count +1
//   });
// };

// render () {
// return(
//   <div><h2 className=" flex  justify-center items-center  bg-orange-500 h-30 w-40 mx-auto text-center border-6 border-red-700 p-4 font-mono">Counter App</h2>
//   <button className="flex  justify-center items-center bg-red-600 h-10 w-30 my-10 mx-auto text-center hover:bg-red-300  border-2 rounded-lg text-sm" onClick={this.increment}>Clicked {this.state.count} times</button>
// </div>


// );
    
 
// }
// }

// export default App;
//state
const App =()=>{
//method
  const [news, setNews]= useState([]);
  const [searchQuery, setSearchQuery]= useState("India Today")
  const [loading, setLoading]=useState()


//fetch NEWS
  const fetchNews = ()=> {
 setLoading(true);

    fetch(`http://hn.algolia.com/api/v1/search?query=${searchQuery}`)
    //convert that json it will return promise
    .then(result => result.json())
    // .then(data => console.log(data))
    //then it will handle that
    .then(data => setNews(data.hits))
    //if any error catch
    .catch(error => console.log(error));
   
    
};
  useEffect(()=>{
  fetchNews();
});

const handleChange =(e)=>{
  setSearchQuery(e.target.value);

};

 return(
   <div>
    <h2 className="flex justify-center text-xl items-center text-center bg-orange-500 h-10"> 🗞️News</h2>
    {loading ? <h2>Loading..</h2>:""}
    <form>
      <div className="flex justify-center items-center">
      <input className="border-2  items-center justify-center " type="text" value={searchQuery} onChange={handleChange}></input>
      <button className="bg-red-300 border-2 w-20 m-5 hover:bg-red-500" >Search</button></div>
    </form>
  {news.map((n, i) =>(
 <p className="text-center" key={i}>{n.title}</p>
    ))}
</div>
 );
};

export default App;
