"use client";

import { useTranslations } from "next-intl";
import { Box, Typography, Paper, Stack, Chip, Container } from "@mui/material";
import { motion } from "framer-motion";
import { FiUser, FiCode, FiHeart } from "react-icons/fi";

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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.6, -0.05, 0.01, 0.99] as const,
    },
  },
};

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <Container maxWidth="md">
      <Box component="section">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  background:
                    "linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                }}
              >
                <FiUser size={28} style={{ color: "#7dd3fc" }} />
              </Box>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t("title")}
              </Typography>
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 3,
                background:
                  "linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)",
                border: "1px solid rgba(56, 189, 248, 0.1)",
                borderRadius: 3,
                backdropFilter: "blur(10px)",
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.9,
                  mb: 2,
                  fontSize: "1.0625rem",
                }}
              >
                {t("intro")}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.9,
                  fontSize: "1.0625rem",
                }}
              >
                {t("intro2")}
              </Typography>
            </Paper>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 3,
                background:
                  "linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)",
                border: "1px solid rgba(56, 189, 248, 0.1)",
                borderRadius: 3,
                backdropFilter: "blur(10px)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.5,
                    background:
                      "linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FiCode size={20} style={{ color: "#7dd3fc" }} />
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: "primary.light",
                  }}
                >
                  {t("specialties")}
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.9,
                  mb: 3,
                  fontSize: "1.0625rem",
                }}
              >
                {t("specialtiesDesc")}
              </Typography>
              <Stack direction="row" spacing={1.5} flexWrap="wrap" gap={1.5}>
                {[
                  "Next.js",
                  "React",
                  "React Native",
                  "Node.js",
                  "TypeScript",
                  "Redux",
                  "MobX",
                  "GraphQL",
                  "Material UI",
                  "AWS",
                  "Docker",
                  "Jenkins",
                ].map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="medium"
                    sx={{
                      background:
                        "linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(56, 189, 248, 0.05) 100%)",
                      color: "primary.light",
                      border: "1px solid rgba(56, 189, 248, 0.2)",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      height: "36px",
                      backdropFilter: "blur(10px)",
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
            </Paper>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                background:
                  "linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)",
                border: "1px solid rgba(56, 189, 248, 0.1)",
                borderRadius: 3,
                backdropFilter: "blur(10px)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.5,
                    background:
                      "linear-gradient(135deg, rgba(167, 139, 250, 0.2) 0%, rgba(56, 189, 248, 0.2) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FiHeart size={20} style={{ color: "#a78bfa" }} />
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: "secondary.light",
                  }}
                >
                  {t("moreAbout")}
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.9,
                  fontSize: "1.0625rem",
                }}
              >
                {t("moreAboutDesc")}
              </Typography>
            </Paper>
          </motion.div>
        </motion.div>
      </Box>
    </Container>
  );
}
