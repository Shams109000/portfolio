import React from "react";
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
} from "@mui/material";
import { styled } from "@mui/system";
import { motion } from "framer-motion";

const AnimatedImage = styled("img")({
  width: "100%",
  height: "100%",
  minHeight: "420px",
  objectFit: "cover",
  borderRadius: "20px",
  boxShadow: "0 20px 40px rgba(0,0,0,.15)",
  transition: "all .4s ease",

  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    filter: "brightness(1.05)",
    boxShadow: "0 25px 45px rgba(25,118,210,.25)",
  },
});

const AboutCard = styled(Paper)({
  height: "100%",
  minHeight: "420px",
  padding: "2.5rem",
  borderRadius: "20px",
  background: "#fff",
  border: "1px solid #E3EAF2",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  transition: "all .35s ease",

  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 20px 40px rgba(25,118,210,.18)",
  },
});

const chips = [
  "💻 MERN Stack",
  "⚛ React.js",
  "📚 MCA Student",
  "🚀 Full Stack Projects",
];

const About = () => {
  return (
    <section
      style={{
        padding: "5rem 0",
        background: "linear-gradient(135deg, #f0f4f8, #c6e0f5)",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontWeight: 700,
            color: "#1976d2",
            mb: 6,
            fontSize: { xs: "2.2rem", md: "3rem" },
          }}
        >
          About Me
        </Typography>

        <Grid container spacing={5} alignItems="stretch">
          {/* Image */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              alignItems: "stretch",
            }}
          >
            <motion.div
              style={{ width: "100%", height: "100%" }}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <AnimatedImage
                src="/portfolio/about.jpg"
              />
            </motion.div>
          </Grid>

          {/* Content */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex" }}
          >
            <motion.div
              style={{ width: "100%", height: "100%" }}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <AboutCard elevation={0}>
                <Typography
                  sx={{
                    color: "#1976d2",
                    fontWeight: 600,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    mb: 1,
                  }}
                >
                  About Me
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  MERN Stack Developer
                </Typography>

                <Typography
                  sx={{
                    color: "#555",
                    lineHeight: 1.9,
                    mb: 2,
                    fontSize: "1.05rem",
                  }}
                >
                  Hi, I'm <strong>MD Shams Alam Ansari</strong>, an MCA student and aspiring
                  <strong> MERN Stack Developer</strong> with a passion for building modern,
                  scalable, and responsive web applications. I enjoy turning ideas into
                  real-world products using React, Node.js, Express, and MongoDB.
                </Typography>

                <Typography
                  sx={{
                    color: "#555",
                    lineHeight: 1.9,
                    fontSize: "1.05rem",
                  }}
                >
                  I have experience developing full-stack applications, designing REST APIs,
                  implementing authentication, integrating databases, and deploying projects.
                  I enjoy learning new technologies, writing clean code, and creating
                  user-friendly digital experiences.
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1.5,
                    mt: "auto",
                    pt: 3,
                  }}
                >
                  {chips.map((chip) => (
                    <Paper
                      key={chip}
                      elevation={0}
                      sx={{
                        px: 2,
                        py: 1,
                        borderRadius: "30px",
                        bgcolor: "#EAF3FF",
                        color: "#1976d2",
                        fontWeight: 600,
                        border: "1px solid #C8DFFF",
                        transition: ".3s",

                        "&:hover": {
                          bgcolor: "#1976d2",
                          color: "#fff",
                          transform: "translateY(-3px)",
                        },
                      }}
                    >
                      {chip}
                    </Paper>
                  ))}
                </Box>
              </AboutCard>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

export default About;