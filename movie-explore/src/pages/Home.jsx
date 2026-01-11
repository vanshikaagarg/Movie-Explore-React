import { useEffect, useRef, useState } from "react"
import Movielist from "../components/Movielist"

function Home(){
    const[movies,setmovies]=useState([])
     const[loading,setloading]=useState(false)

    const searchref=useRef()

    const fetchMovies=async(query)=>{
        setloading(true)
        const res=await fetch(`http://www.omdbapi.com/?apikey=1436da61&s=${query}`)
        const data=await res.json();
        console.log(data)
        setmovies(data.Search || [])
        setloading(false)
    }
    useEffect(()=>{
        fetchMovies("Avengers")
    }, [])

    const handlesearch=(e)=>{
        e.preventDefault();
        const query=searchref.current.value.trim();
        if(query) fetchMovies(query)
    }
return (
    <>
    <div className="home">
		<form onSubmit={handlesearch}>
			<input ref={searchref} className="searchInput" placeholder="Search for a movie..."/>
			<button type="submit">Search 🔎</button>
		</form>

        {loading ? <p>Loading....</p>: <Movielist movies={movies}/> }
		
	</div>	
    </>
)
}
export default Home