"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Box, Typography, Button, Stack, Chip, Container } from "@mui/material";
import { motion } from "framer-motion";
import { FiCode, FiBriefcase, FiMail, FiArrowRight } from "react-icons/fi";
import { SiNextdotjs, SiReact, SiTypescript, SiNodedotjs } from "react-icons/si";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99] as const,
    },
  },
};

const techIcons: Record<string, React.ReactNode> = {
  "Next.js": <SiNextdotjs size={16} />,
  React: <SiReact size={16} />,
  "React Native": <SiReact size={16} />,
  TypeScript: <SiTypescript size={16} />,
  "Node.js": <SiNodedotjs size={16} />,
};

export default function HomePage() {
  const t = useTranslations("home");

  const techStack = [
    "Next.js",
    "React",
    "React Native",
    "TypeScript",
    "Node.js",
    "Redux",
    "MobX",
    "GraphQL",
    "Material UI",
    "AWS",
  ];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Box
        component="section"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: 4, md: 6 },
          position: "relative",
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(60px)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ position: "relative", zIndex: 1 }}
        >
          <motion.div variants={itemVariants}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 0.75,
                mb: 3,
                borderRadius: 2,
                background:
                  "linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(125, 211, 252, 0.05) 100%)",
                border: "1px solid rgba(56, 189, 248, 0.2)",
                backdropFilter: "blur(10px)",
              }}
            >
              <FiCode size={16} style={{ color: "#7dd3fc" }} />
              <Typography
                variant="overline"
                sx={{
                  color: "primary.light",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                }}
              >
                {t("subtitle")}
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.75rem", sm: "3.5rem", md: "4.5rem", lg: "5rem" },
                fontWeight: 800,
                mb: 3,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 50%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t("title")}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                maxWidth: "42rem",
                lineHeight: 1.8,
                mb: 5,
                fontSize: { xs: "1rem", md: "1.125rem" },
              }}
            >
              {t("description")}
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mb: 6, flexWrap: "wrap" }}
            >
              <Button
                component={Link}
                href="/projects"
                variant="contained"
                size="large"
                endIcon={<FiArrowRight />}
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.75,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "1rem",
                  minWidth: { xs: "100%", sm: "auto" },
                  boxShadow: "0 10px 25px -5px rgba(56, 189, 248, 0.3)",
                  "&:hover": {
                    boxShadow: "0 15px 35px -5px rgba(56, 189, 248, 0.4)",
                    transform: "translateY(-2px)",
                  },
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {t("viewProjects")}
              </Button>
              <Button
                component={Link}
                href="/experience"
                variant="outlined"
                size="large"
                startIcon={<FiBriefcase />}
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.75,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "1rem",
                  minWidth: { xs: "100%", sm: "auto" },
                  borderColor: "rgba(56, 189, 248, 0.3)",
                  color: "text.primary",
                  background: "rgba(15, 23, 42, 0.5)",
                  backdropFilter: "blur(10px)",
                  "&:hover": {
                    borderColor: "primary.main",
                    background: "rgba(56, 189, 248, 0.1)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 25px -5px rgba(56, 189, 248, 0.2)",
                  },
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {t("viewExperience")}
              </Button>
              <Button
                component={Link}
                href="/contact"
                variant="outlined"
                size="large"
                startIcon={<FiMail />}
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.75,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "1rem",
                  minWidth: { xs: "100%", sm: "auto" },
                  borderColor: "rgba(56, 189, 248, 0.3)",
                  color: "text.primary",
                  background: "rgba(15, 23, 42, 0.5)",
                  backdropFilter: "blur(10px)",
                  "&:hover": {
                    borderColor: "primary.main",
                    background: "rgba(56, 189, 248, 0.1)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 25px -5px rgba(56, 189, 248, 0.2)",
                  },
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {t("contact")}
              </Button>
            </Stack>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mb: 2,
                fontWeight: 500,
                fontSize: "0.875rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {t("mainStack")}
            </Typography>
            <Stack direction="row" spacing={1.5} flexWrap="wrap" gap={1.5}>
              {techStack.map((tech) => (
                <Chip
                  key={tech}
                  icon={
                    techIcons[tech] ? (
                      <Box sx={{ color: "primary.light" }}>{techIcons[tech]}</Box>
                    ) : undefined
                  }
                  label={tech}
                  size="medium"
                  sx={{
                    background:
                      "linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(56, 189, 248, 0.05) 100%)",
                    color: "primary.light",
                    border: "1px solid rgba(56, 189, 248, 0.2)",
                    backdropFilter: "blur(10px)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    height: "36px",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, rgba(56, 189, 248, 0.25) 0%, rgba(56, 189, 248, 0.15) 100%)",
                      borderColor: "rgba(56, 189, 248, 0.4)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.2s ease",
                  }}
                />
              ))}
            </Stack>
          </motion.div>
        </motion.div>
      </Box>
    </Container>
  );
}
