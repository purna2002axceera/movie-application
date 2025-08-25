
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CircularProgress,
} from "@mui/material";
import { memo, useEffect, useState } from "react";


interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Released?: string;
  Genre?: string;
  Poster: string;
  Actors?: string;
  Plot?: string;
  Director?: string;
}

const MovieContent: React.FC = memo(() => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const API_KEY = '34dc90ee';
  
  const fetchMovie = async () => {
    setLoading(true)
    try {
      const res = await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}` );
      setMovie(res.data);
      console.log(res.data);
      
    } catch (err) {
      console.error("Error fetching movie:", err);
    } finally {
     setLoading(false)
    }
  };

  useEffect(() => {
    if (id) { fetchMovie() }
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="70vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!movie) {
    return (
      <Typography variant="h6" color="error" textAlign="center">
        Movie not found.
      </Typography>
    );
  }

  return (
    <Box display="flex" justifyContent="center" mt={4}>
      <Card sx={{ maxWidth: 800, display: "flex", p: 2, boxShadow: 3 }}>
        <CardMedia
          component="img"
          image={movie.Poster ? movie.Poster : "/no-poster.png"}
          alt={movie.Title}
          sx={{ width: 300, borderRadius: 2 }}
        />
        <CardContent sx={{ flex: 1, ml: 3 }}>
          <Typography variant="h4" gutterBottom>
            {movie.Title} ({movie.Year})
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {movie.Released} | {movie.Genre}
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>Director:</strong> {movie.Director}
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>Actors:</strong> {movie.Actors}
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            {movie.Plot}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
});

MovieContent.displayName = "Movie Content";

export default MovieContent;
