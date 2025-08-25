import React, { useContext } from "react";
import { Box, Typography, Divider, Drawer } from "@mui/material";
import MovieCard from "./Card";
import FavoritesContext from "../context/FavouritesContext";
import type { SidebarProps } from '../components/Interfaces'


const Sidebar: React.FC<SidebarProps> = React.memo(({ open, toggleDrawer }) => {
  const drawerWidth = 350;
  const { state } = useContext(FavoritesContext)

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={toggleDrawer}
      PaperProps={{
        sx: { width: drawerWidth, backgroundColor: "#191930", color: "white" }
      }}
    >
      <Box sx={{ paddingTop: 2 }}>
        <Typography
          variant="h6"
          sx={{ textAlign: "center", fontWeight: "bold", marginBottom: 2 }}
        >
          Favourites
        </Typography>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />
        <Box sx={{ display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', padding:7, gap:3}}>
          {  state.favourites && state.favourites.map((movie)=>{
              return <MovieCard data={movie}/>
            }) }
          {
            state.favourites.length < 1 &&
           <Typography>No movies currently</Typography>
          }
        </Box>
      </Box>
    </Drawer>
  );
});

Sidebar.displayName = "Sidebar";

export default Sidebar;
