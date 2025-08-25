import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SearchIcon from "@mui/icons-material/Search";
import { Search, StyledInputBase } from "../styles_mui/NavbarStyles";
import Sidebar from "./Sidebar";
import { useNavigate } from "react-router-dom";
import { memo, useEffect, useState } from "react";


const Navbar: React.FC = memo(() => {
  const [open, setOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("")
  const navigate = useNavigate()
  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim()) {
        navigate(`/search/${search}`);
      }
    }, 500);
  
    return () => clearTimeout(timer);
  }, [search]);
  

  const handleSearch = (value: string) =>{
    setSearch(value)
  }

  return (
    <Box>
      <AppBar sx={{ background: "#0B0D24" }} position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              size="large"
              edge="start"
              aria-label="menu"
              sx={{ mr: 2, color:'white' }}
              // onClick={toggleDrawer}
            >
            {/* <MenuIcon/> */}
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              CINE FLIX LK
            </Typography>
          </Box>

          <Search
            className="!min-w-[400px]"
            sx={{
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Poppins",
              width: 300,
            }}
          >
            <SearchIcon sx={{ marginLeft: 2, maxWidth: 30 }} />
            <StyledInputBase 
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search…" 
              inputProps={{ "aria-label": "search" }} />
            </Search>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
             onClick={toggleDrawer}
             color="inherit">
              <FavoriteIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Sidebar open={open} toggleDrawer={toggleDrawer} />
    </Box>
  );
});

Navbar.displayName = "HeaderSectionNavigationBar";

export default Navbar;
