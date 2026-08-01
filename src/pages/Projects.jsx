import React from "react";
import { Grid, Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
const projects = [
  {
    title: "Hotel Booking App (Wanderlust)",
    description: "A full-stack hotel and villa booking platform similar to Airbnb. Users can browse and list hotels or villas, add comments and reviews, and enjoy a complete booking experience.",
    image: "/portfolio/airbnb.png",
    deploy: true,
    link: "https://wanderlust-2rlr.onrender.com/listings",
    code: "https://github.com/Shams109000/wanderlustProject",
  },
  {
    title: "E-commerce Website",
    description: "A robust online store for buying and selling products. Features include authentication, product search, filtering, sorting, and cart functionality.",
    image: "/portfolio/ecommerce2.png",
    deploy: false,
    code: "https://github.com/Shams109000/A-part-of-Ecommerce-Website-front-ned-",
    backendLink:
      "https://github.com/Shams109000/A-part-of-Ecommerce-Website-back-end-",
  },
  {
    title: "Tic Tac Toe Game",
    description: "A React-based Tic Tac Toe game demonstrating state management and interactive UI.",
    image: "/portfolio/tic-tac-toe.png",
    deploy: false,
    code: "https://github.com/Shams109000/tic-tac-toe",
  },
  {
    title: "Task Manager",
    description: "A task management app with CRUD operations and Local Storage support.",
    image: "/portfolio/task-manager.png",
    deploy: false,
    code: "https://github.com/Shams109000/todo-list",
  },
  {
    title: "Zerodha Clone",
    description: "A frontend clone of the Zerodha trading platform focusing on responsive UI.",
    image: "/portfolio/zerodha.png",
    deploy: false,
    code: "https://github.com/Shams109000/zerodhaClone",
  },
];

const ProjectSection = () => {
  return (
    <section style={{ padding: "2rem 0" }}>
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          fontWeight: 700,
          color: "#1976d2",
          mb: 6,
        }}
      >
        Featured Projects
      </Typography>
      <Grid container spacing={4}>
        {projects.map((project, index) => (
          <Grid item xs={12} md={6} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * 0.15
              }}
            >
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "20px",
                  overflow: "hidden",
                  border: "1px solid #E3EAF2",
                  background: "#fff",
                  transition: "all .35s ease",

                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 20px 40px rgba(25,118,210,.2)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  alt={project.title}
                  width={"100%"}
                  height="240"
                  image={project.image}
                  sx={{
                    objectFit: "cover",
                    transition: ".4s",
                    "&:hover img": {
                      transform: "scale(1.08)",
                    },
                  }}
                />
                <CardContent
                  sx={{
                    flexGrow: 1,
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                    }}
                  >
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.8,
                    }}
                  >
                    {project.description}
                  </Typography>
                </CardContent>

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 16px 16px' }}>
                  <Button
                    href={project.deploy ? project.link : project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      borderRadius: "30px",
                      px: 3,
                      textTransform: "none",
                      fontWeight: 600,
                    }}
                    variant="contained"
                  >
                    {project.deploy ? "View Project" : "View Code"}
                  </Button>
                  {project.backendLink && (
                    <Button
                      href={project.backendLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        borderRadius: "30px",
                        px: 3,
                        textTransform: "none",
                        fontWeight: 600,
                      }}
                      variant="contained"
                      color="primary"
                      aria-label={`View backend code for ${project.title}`}
                    >
                      View Backend Code
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </section>
  );
};

export default ProjectSection;
