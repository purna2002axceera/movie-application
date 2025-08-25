import * as React from "react";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import { useNavigate } from "react-router-dom";
import type { CardProps, Movie } from '../components/Interfaces'
import FavoritesContext from "../context/FavouritesContext";
import FavoriteIcon from "@mui/icons-material/Favorite";


const MovieCard: React.FC<CardProps> = React.memo(({ data }) => {
 const { state, dispatch } = React.useContext(FavoritesContext);
 const navigate = useNavigate()


 const handleNavigate = () =>{   navigate(`/content/${ data.imdbID }`) }
 
  const selectedMovie = React.useMemo(()=>{
   return state.favourites.find(movie=> movie.Title === data.Title)
   },[state.favourites, data.Title])

 const handleAddFav = (payload: Movie) =>{
   if( !selectedMovie ){
     dispatch({
       type: 'ADD_FAVORITE',
       payload: {
         imdbID: payload.imdbID,
         Title: payload.Title,
         Year: payload.Year,
         Poster: payload.Poster
       }
   })

  return alert(`Movie ${payload.Title} Added To Favourites`) }
  else{
   dispatch({
     type:'REMOVE_FAVORITE',
     payload: payload.imdbID,
   })
   return alert(`Movie ${payload.Title} Removed From Favourites`)
 }

 }
  return (
    <Box>
    <Card sx={{ maxWidth: 250, height: 440, position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea onClick={ handleNavigate } sx={{ flexGrow: 1, }}>
        <Box   sx={{ height: 330, width: 250 }}>
        <CardMedia
          sx={{ height: '100%', width:'100%', overflow:'hidden'}}
          component="img"
          image={data.Poster}
          alt="movie poster"
        />
        </Box>
        <CardContent sx={{ height:80,   marginBottom:10}}>
          <Typography
            gutterBottom
            variant="subtitle2"
            component="div"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              height:60,
              marginBottom:10,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {data.Title}
          </Typography>
        </CardContent>
      </CardActionArea>
  
      <Box sx={{ textAlign: 'center', position:'absolute', bottom:10, left:10 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {data.Year}
        </Typography>
      </Box>
      <Box sx={{ textAlign: 'center', position:'absolute', bottom:10, right:10, cursor:'pointer' }}>
        <FavoriteIcon 
        onClick={ ()=> handleAddFav( data ) }
        />
      </Box>
    </Card>
  </Box>  
  );
});

MovieCard.displayName = "Movie Card";

export default MovieCard;
