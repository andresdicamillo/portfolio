"use client";

import { useTranslations } from "next-intl";
import { Box, Typography, Link as MuiLink, Stack, Paper, Container } from "@mui/material";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiLinkedin, FiMapPin } from "react-icons/fi";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function ContactPage() {
  const t = useTranslations("contact");

  const contactItems = [
    {
      icon: <FiMail size={24} />,
      label: t("email"),
      value: "andres.dicamillo@gmail.com",
      href: "mailto:andres.dicamillo@gmail.com",
      color: "#38bdf8",
    },
    {
      icon: <FiPhone size={24} />,
      label: t("phone"),
      value: "+54 15 3393-3052",
      href: "tel:+541533933052",
      color: "#7dd3fc",
    },
    {
      icon: <FiLinkedin size={24} />,
      label: "LinkedIn",
      value: "linkedin.com/in/andresdicamillo",
      href: "https://www.linkedin.com/in/andresdicamillo",
      color: "#a78bfa",
    },
    {
      icon: <FiMapPin size={24} />,
      label: t("location"),
      value: "San Isidro, Buenos Aires, Argentina",
      href: null,
      color: "#7dd3fc",
    },
  ];

  return (
    <Container maxWidth="md">
      <Box component="section">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants}>
            <Typography
              variant="h2"
              sx={{
                mb: 2,
                fontWeight: 700,
                background: "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t("title")}
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                mb: 5,
                lineHeight: 1.8,
                fontSize: "1.0625rem",
              }}
            >
              {t("description")}
            </Typography>
          </motion.div>

          <Stack spacing={3}>
            {contactItems.map((item) => (
              <motion.div key={item.label} variants={itemVariants}>
                <Paper
                  elevation={0}
                  component={item.href ? MuiLink : Box}
                  href={item.href || undefined}
                  target={item.href?.startsWith("http") ? "_blank" : undefined}
                  rel={item.href?.startsWith("http") ? "noreferrer" : undefined}
                  sx={{
                    p: 3.5,
                    background:
                      "linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)",
                    border: "1px solid rgba(56, 189, 248, 0.1)",
                    borderRadius: 3,
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    backdropFilter: "blur(10px)",
                    textDecoration: "none",
                    display: "block",
                    cursor: item.href ? "pointer" : "default",
                    "&:hover": {
                      borderColor: `rgba(${item.color === "#38bdf8" ? "56, 189, 248" : item.color === "#7dd3fc" ? "125, 211, 252" : "167, 139, 250"}, 0.4)`,
                      transform: "translateY(-4px)",
                      boxShadow: `0 20px 40px -10px rgba(${item.color === "#38bdf8" ? "56, 189, 248" : item.color === "#7dd3fc" ? "125, 211, 252" : "167, 139, 250"}, 0.2)`,
                    },
                  }}
                >
                  <Stack direction="row" spacing={3} alignItems="center">
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${item.color}20 0%, ${item.color}10 100%)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: `1px solid ${item.color}30`,
                        flexShrink: 0,
                      }}
                    >
                      <Box sx={{ color: item.color }}>{item.icon}</Box>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          mb: 0.5,
                          fontSize: "0.8125rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          fontWeight: 600,
                        }}
                      >
                        {item.label}
                      </Typography>
                      <Typography
                        variant="body1"
                        component={item.href ? "span" : "p"}
                        sx={{
                          color: "text.primary",
                          fontWeight: 500,
                          fontSize: "1.0625rem",
                          "&:hover": item.href
                            ? {
                                color: "primary.light",
                                textDecoration: "underline",
                              }
                            : {},
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </motion.div>
            ))}
          </Stack>
        </motion.div>
      </Box>
    </Container>
  );
}
