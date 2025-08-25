import React, { useCallback, useEffect, useState } from 'react';
import axios from "axios";
import { Box, CircularProgress, Typography, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid';
import MovieCard from '../components/Card';
import { useParams } from "react-router-dom";
import type { MovieDash } from '../components/Interfaces';


const Dashboard: React.FC = React.memo(() => {
  const API_KEY = '34dc90ee';
  const { query } = useParams<{ query: string }>();
  const [movies, setMovies] = useState<MovieDash[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchMovies = useCallback(async (query: string = "batman", year?: string) => {
    setLoading(true);
    try {
      const res = await axios.get(`https://www.omdbapi.com/`, {
        params: {  s: query,  y: year || undefined,  apikey: API_KEY}
      });
      setMovies(res.data.Search || []);
      console.log("results", res.data.Search);
    } catch (error) {
        console.log("error fetching data", error);
      setMovies([]);
    } finally {
    setLoading(false);
    }
  }, [API_KEY])

  const handleYearChange = (year: string) => {
    setSelectedYear(year);
    fetchMovies(query!, year); 
  };

  useEffect(() => {
    fetchMovies(query);
  }, [query, selectedYear, fetchMovies]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="70vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Box sx={{
        display: 'flex',
        gap: 2,
        mb: 2,
        ml: 3,
        py: 3,
        color: 'white',
        backgroundImage: 'linear-gradient(to right, #191930, white)',
        alignItems: 'center', px: 3
      }}>
        <Typography variant="h5">
          Filter Movies
        </Typography>
        <FormControl
          sx={{
            minWidth: 200,
            "& .MuiInputLabel-root": { color: "white" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "white" },
              "&:hover fieldset": { borderColor: "white" },
              "&.Mui-focused fieldset": { borderColor: "white" },
            },
          }}
          variant="outlined"
        >
          <InputLabel sx={{ color: 'white' }} id="year-label">Year</InputLabel>
          <Select
            labelId="year-label"
            value={selectedYear}
            onChange={(event) => handleYearChange(event.target.value as string)}
            label="Year"
            sx={{
              color: "yellow",
              "& .MuiSelect-icon": { color: "white" },
            }}
          >
            {Array.from({ length: 12 }, (_, i) => 2014 + i).map(year => (
              <MenuItem key={year} value={year.toString()}>{year}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Grid sx={{ display: "flex", alignItems: "center", justifyContent: "center" }} container spacing={4}>
        {movies && movies.length > 0 ? (
          movies.map((movie) => (
            <Grid item xs={12} sm={6} md={3} key={movie.imdbID}>
              <MovieCard data={movie} />
            </Grid>
          ))
        ) : (
          <Typography>No movies found</Typography>
        )}
      </Grid>
    </Box>
  );
});

export default Dashboard;
