import Moviecard from "./Moviecard";

function Movielist({movies}){

if(movies.length===0){
    return<p>No Movies Found.</p>
}
return(
    <>
    <div className="movie-list">
        {movies.map((movie)=>(
        <Moviecard key={(movie.imdbID)} movie={movie}/>
        ))}
			
			
		</div>
    </>
)
}
export default Movielist;