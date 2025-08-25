import React from "react";
import { Box, Typography, Button, Grid, Card, CardMedia, CardContent } from "@mui/material";
import { Link } from "react-router-dom";


const Dashboard: React.FC = () => {

  return (
    <Box sx={{ p: 2 , height:'100%'}}>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: "url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4')  ",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          borderRadius: 5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Typography variant="h2" sx={{ fontWeight: "bold", textShadow: "2px 2px 6px rgba(0,0,0,0.7)" }}>
          Cine Flix LK
        </Typography>
        <Typography variant="h6" sx={{ mt: 2, textShadow: "1px 1px 4px rgba(0,0,0,0.6)" }}>
          Your Gateway to the Best Movies
        </Typography>
        <Button
         component={Link}
          to={`/search/avengers`}
          variant="contained"
          color="primary"
          sx={{ mt: 3, backgroundColor: "#171E42", "&:hover": { backgroundColor: "#222B59" } , paddingX:10, paddingY:1}}
        >
          Explore Now
        </Button>
      </Box>

    </Box>
  );
};

export default Dashboard;
