import React, { useEffect, useRef, useState } from 'react'
import "./TitleCards.css"
import { Link } from 'react-router-dom';

const TitleCards = ({title, category}) => {

const [apiData, setApiData]= useState([]);

const cardsRef = useRef();

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OGQ2NWQwMmU2MDE1OGY0ZTM1ZWQ4MWYxMjNkZDJjMyIsIm5iZiI6MTc1Mzk4MzYwMS4wMjQsInN1YiI6IjY4OGJhYTcxOTA1ZmZkOGMzNTVlMzNjMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.w_04hYiBwdPkhFqG3G2dNKXweUuNoJAjiLCKblylrhY'
  }
};



const handleWheel =(event)=>{
event.preventDefault();
cardsRef.current.scrollLeft += event.deltaY;
}

useEffect(()=>{

fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results) )
  .catch(err => console.error(err));

  cardsRef.current.addEventListener('wheel',handleWheel)
},[])

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card,index)=>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="image" />
            <p>{`${card.title.slice(0,25)}`}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards
