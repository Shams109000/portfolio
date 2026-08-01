import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";

const fallbackImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="24" fill="#e3f2fd" />
    <circle cx="60" cy="50" r="24" fill="#90caf9" />
    <path d="M32 96c6-17 20-27 28-27s22 10 28 27" fill="#42a5f5" />
    <text x="60" y="108" font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="#1565c0">Skill</text>
  </svg>
`)}`;

const skills = [
  { name: "HTML", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg" },
  { name: "CSS", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg" },
  { name: "JavaScript", image: "https://quintagroup.com/cms/js/js-image/javascript-logo.png" },
  { name: "React JS", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg" },
  { name: "Redux", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg" },
  { name: "MUI", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg" },
  { name: "Node JS", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg" },
  { name: "MongoDB", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original-wordmark.svg" },
  {
    name: "Git",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original-wordmark.svg"
  },
];

const SkillsSection = React.memo(() => {
  return (
    <section
      style={{
        padding: "4rem 0",
      }}
    >
      <Typography
  variant="h3"
  sx={{
    textAlign: "center",
    fontWeight: 700,
    mb: 5,
    color: "#1976d2",
    fontSize: {
      xs: "2rem",
      md: "3rem",
    },
  }}
>
  My Skills
</Typography>
      <Grid container spacing={2}>
        {skills.map((skill, index) => (
          <Grid item xs={6} sm={4} md={3} key={index}>
            <Card
              elevation={0}
              sx={{
                textAlign: "center",
                p: 2,
                borderRadius: "20px",
                background: "#fff",
                border: "1px solid #e3e3e3",
                transition: "all 0.35s ease",
                cursor: "pointer",

                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0 15px 35px rgba(25,118,210,.2)",
                  borderColor: "#1976d2",
                },

                "&:hover": {
                  transform: "translateY(-10px) scale(1.03)",
                  boxShadow: "0 15px 35px rgba(25,118,210,.2)",
                  borderColor: "#1976d2",
                },
              }}
            >
              <CardContent>
                <img
                  src={skill.image}
                  alt={skill.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage;
                  }}
                  style={{
                    width: 70,
                    height: 70,
                    objectFit: "contain",
                    transition: "transform .35s ease",
                    marginBottom: 16,
                  }}
                />
                <Typography variant="h6" sx={{ color: "#333" }}>{skill.name}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </section>
  );
});

export default SkillsSection;
