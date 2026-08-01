import React from "react";
import { Box, Container, Typography, IconButton } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = () => {
  return (
    <Box sx={{ bgcolor: "#1976d2", color: "#ffffff", p: 3, mt: "auto" }}>
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <Typography variant="h6" gutterBottom>
          My Portfolio
        </Typography>
        <Typography variant="body2" gutterBottom>
          © {new Date().getFullYear()} Md Shams Alam Ansari. All rights reserved.
        </Typography>
      <Box
  sx={{
    "& .MuiIconButton-root": {
      color: "#fff",
      mx: 1,
      transition: "all 0.3s ease",
    },

    // "& .MuiIconButton-root:hover": {
    //   color: "#1976d2",
    //   bgcolor: "#fff",
    //   transform: "translateY(-5px) scale(1.1)",
    //   boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    // },
  }}
>
  <IconButton
  href="https://www.linkedin.com/in/md-shams-alam-ansari-28b458189/"
  target="_blank"
  rel="noopener noreferrer"
  sx={{
    // color: "#fff",
    mx: 1,
    transition: "all 0.3s ease",
    "&:hover": {
      color: "#0A66C2", // LinkedIn Blue
      bgcolor: "#fff",
      transform: "translateY(-5px) scale(1.1)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    },
  }}
>
  <LinkedInIcon />
</IconButton>

<IconButton
  href="https://github.com/Shams109000"
  target="_blank"
  rel="noopener noreferrer"
  sx={{
    // color: "#fff",
    mx: 1,
    transition: "all 0.3s ease",
    "&:hover": {
      color: "#181717", // GitHub Black
      bgcolor: "#fff",
      transform: "translateY(-5px) scale(1.1)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    },
  }}
>
  <GitHubIcon />
</IconButton>

<IconButton
  href="https://www.instagram.com/"
  target="_blank"
  rel="noopener noreferrer"
  sx={{
    // color: "#fff",
    mx: 1,
    transition: "all 0.3s ease",
    "&:hover": {
      color: "#E4405F", // Instagram Pink
      bgcolor: "#fff",
      transform: "translateY(-5px) scale(1.1)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    },
  }}
>
  <InstagramIcon />
</IconButton>
</Box>
      </Container>
    </Box>
  );
};

export default Footer;
