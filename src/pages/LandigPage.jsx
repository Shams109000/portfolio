import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  Typography,
  Box,
  Button,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import DownloadIcon from "@mui/icons-material/Download";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import "../css/LandingPage.css";
import "../index.css";

import SkillsSection from "./SkillsSection";
import About from "./About";
import ProjectSection from "./Projects";

const LandingPage = () => {
  return (
    <Container
      id="landing"
      fluid
      className="landing-page"
      style={styles.container}
    >
      <Row
        className="align-items-center"
        style={{
          minHeight: "90vh",
          position: "relative",
        }}
      >
        {/* Background Glow */}
        <Box sx={styles.blueGlow} />
        <Box sx={styles.purpleGlow} />

        {/* LEFT */}
        <Col
          xs={12}
          lg={6}
          className="d-flex flex-column justify-content-center"
          style={{
            paddingLeft: "clamp(1.5rem, 5vw, 5rem)",
            paddingRight: "1.5rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              sx={{
                color: "#1976d2",
                fontWeight: 700,
                letterSpacing: 2,
                mb: 1,
              }}
            >
              👋 Hello, I'm
            </Typography>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 600,
                  lineHeight: 1.1,
                  mb: 2,
                  fontSize: {
                    xs: "2.5rem",
                    md: "4rem",
                  },
                }}
              >
                MD SHAMS ALAM
                <br />
                ANSARI
              </Typography>
            </motion.div>

            <Typography
              variant="h4"
              sx={{
                color: "#1976d2",
                fontWeight: 600,
                mb: 3,
              }}
            >
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  2000,
                  "MERN Stack Developer",
                  2000,
                  "React Developer",
                  2000,
                  "Node.js Developer",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </Typography>

            <Typography sx={styles.description}>
              Passionate about building modern and scalable
              <strong style={{ color: "#1976d2" }}>
                {" "}
                MERN Stack{" "}
              </strong>
              applications. I enjoy creating fast, responsive, and
              user-friendly web experiences while writing clean,
              maintainable code and continuously learning new
              technologies.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mt: 2,
              }}
            >
              <Button
                href="/portfolio/SHAMS_CV.pdf"
                download
                variant="contained"
                startIcon={<DownloadIcon />}
                sx={styles.button}
              >
                Resume
              </Button>

              <Button
                href="https://github.com/Shams109000"
                target="_blank"
                variant="outlined"
                startIcon={<GitHubIcon />}
                sx={styles.githubButton}
              >
                GitHub
              </Button>
            </Box>
          </motion.div>
        </Col>

        {/* RIGHT */}
        <Col
          xs={12}
          lg={6}
          className="d-flex justify-content-center mt-5 mt-lg-0"
        >
          <motion.div
            animate={{
              y: [0, -18, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Box
              sx={{
                background:
                  "linear-gradient(135deg,#00E5FF,#1976d2,#8E24AA)",
                p: "6px",
                borderRadius: "30px",
                boxShadow:
                  "0 25px 60px rgba(25,118,210,.35)",
              }}
            >
              <Box
                component="img"
                src="/portfolio/codingImage.webp"
                alt="Coding Illustration"
                sx={{
                  width: {
                    xs: "100%",
                    md: "500px",
                  },
                  borderRadius: "25px",
                  background: "#fff",
                  p: 1,
                  transition: ".4s",

                  "&:hover": {
                    transform: "scale(1.04)",
                  },
                }}
              />
            </Box>
          </motion.div>
        </Col>
      </Row>

      <div id="about">
        <About />
      </div>

      <div id="skills">
        <SkillsSection />
      </div>

      <div id="projects">
        <ProjectSection />
      </div>
    </Container>
  );
};

const styles = {
  container: {
    background: "linear-gradient(135deg,#F8FBFF,#DCEEFF)",
    minHeight: "100vh",
    paddingTop: "5rem",
    overflow: "hidden",
  },

  description: {
    maxWidth: "560px",
    color: "#555",
    fontSize: "1.1rem",
    lineHeight: 1.9,
  },

  button: {
    background: "linear-gradient(45deg,#1976d2,#42a5f5)",
    borderRadius: "30px",
    px: 4,
    py: 1.4,
    textTransform: "none",
    fontWeight: 700,

    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow:
        "0 12px 25px rgba(25,118,210,.35)",
    },
  },

  githubButton: {
    borderRadius: "30px",
    px: 4,
    py: 1.4,
    textTransform: "none",
    fontWeight: 700,
    borderWidth: 2,

    "&:hover": {
      borderWidth: 2,
      background: "#1976d2",
      color: "#fff",
      transform: "translateY(-4px)",
    },
  },

  blueGlow: {
    position: "absolute",
    width: 260,
    height: 260,
    background: "#42A5F5",
    borderRadius: "50%",
    filter: "blur(120px)",
    opacity: 0.25,
    top: 50,
    right: 80,
    zIndex: 0,
  },

  purpleGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    background: "#AB47BC",
    borderRadius: "50%",
    filter: "blur(110px)",
    opacity: 0.2,
    bottom: 50,
    left: 80,
    zIndex: 0,
  },
};

export default LandingPage;