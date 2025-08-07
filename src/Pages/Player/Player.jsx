import React, { useEffect, useState } from 'react'
import "./Player.css"
import backarrow from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const {id} = useParams();
const navigate = useNavigate();

  const [apiData, setApiData] = useState({
name:"",
key:"",
published_at:"",
type:"",
  })

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OGQ2NWQwMmU2MDE1OGY0ZTM1ZWQ4MWYxMjNkZDJjMyIsIm5iZiI6MTc1Mzk4MzYwMS4wMjQsInN1YiI6IjY4OGJhYTcxOTA1ZmZkOGMzNTVlMzNjMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.w_04hYiBwdPkhFqG3G2dNKXweUuNoJAjiLCKblylrhY'
  }
};

useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])
  return (
    <div className='player'>
      <img src={backarrow} alt="" onClick={()=>{
        navigate(-2);
      }}/>
      <iframe height="90%" width="90%" src={`https://www.youtube.com/embed/${apiData.key}`} frameborder="0" title='trailer' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
