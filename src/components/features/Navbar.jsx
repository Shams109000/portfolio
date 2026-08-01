import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Container,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-scroll";

const pages = [
  { name: "Home", href: "landing" },
  { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Projects", href: "projects" },
];

export default function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: "rgba(25,118,210,.75)",
        backdropFilter: "blur(15px)",
        borderBottom: "1px solid rgba(255,255,255,.15)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar>

          {/* Logo */}

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              flexGrow: 1,
              letterSpacing: 2,
              cursor: "pointer",
            }}
          >
            SHAMS
          </Typography>

          {/* Mobile */}

          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              color="inherit"
              onClick={(e) => setAnchorElNav(e.currentTarget)}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={() => setAnchorElNav(null)}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.name}
                  onClick={() => setAnchorElNav(null)}
                >
                  <Link
                    to={page.href}
                    smooth
                    duration={500}
                    offset={-80}
                  >
                    {page.name}
                  </Link>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Desktop */}

          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
            {pages.map((page) => (
              <Link
                key={page.name}
                to={page.href}
                smooth
                spy
                offset={-80}
                duration={500}
                activeClass="activeLink"
              >
                <Button
                  sx={{
                    color: "#fff",
                    px: 2,
                    borderRadius: "30px",
                    transition: "0.3s",

                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.15)",
                    },
                  }}
                >
                  {page.name}
                </Button>
              </Link>
            ))}
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}