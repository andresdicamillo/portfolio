"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { AppBar, Toolbar, Box, Button, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { FiHome, FiUser, FiBriefcase, FiFolder, FiMail } from "react-icons/fi";
import LanguageSwitcher from "./LanguageSwitcher";

const iconMap: Record<string, React.ReactNode> = {
  "/": <FiHome size={16} />,
  "/about": <FiUser size={16} />,
  "/experience": <FiBriefcase size={16} />,
  "/projects": <FiFolder size={16} />,
  "/contact": <FiMail size={16} />,
};

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  const links = [
    { href: "/", label: t("home"), icon: iconMap["/"] },
    { href: "/about", label: t("about"), icon: iconMap["/about"] },
    { href: "/experience", label: t("experience"), icon: iconMap["/experience"] },
    { href: "/projects", label: t("projects"), icon: iconMap["/projects"] },
    { href: "/contact", label: t("contact"), icon: iconMap["/contact"] },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(2, 6, 23, 0.8)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(56, 189, 248, 0.1)",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between", py: 1.5 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  background: "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontSize: "1.25rem",
                  "& .bracket": {
                    color: "primary.light",
                    opacity: 0.8,
                  },
                }}
              >
                <span className="bracket">{"<"}</span>
                ADC
                <span className="bracket">{"/>"}</span>
              </Typography>
            </motion.div>
          </Link>
          <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} style={{ textDecoration: "none" }}>
                  <Button
                    variant={active ? "contained" : "text"}
                    startIcon={link.icon}
                    sx={{
                      color: active ? "primary.contrastText" : "text.secondary",
                      backgroundColor: active
                        ? "linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)"
                        : "transparent",
                      "&:hover": {
                        backgroundColor: active
                          ? "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)"
                          : "rgba(56, 189, 248, 0.1)",
                        color: active ? "primary.contrastText" : "primary.light",
                      },
                      minWidth: "auto",
                      px: 2,
                      py: 1,
                      fontSize: "0.875rem",
                      borderRadius: 2,
                      fontWeight: active ? 600 : 500,
                      textTransform: "none",
                      transition: "all 0.2s ease",
                      boxShadow: active ? "0 4px 6px -1px rgba(56, 189, 248, 0.3)" : "none",
                    }}
                    aria-label={link.label}
                  >
                    <Box
                      component="span"
                      sx={{ display: { xs: "none", sm: "none", md: "inline" } }}
                    >
                      {link.label}
                    </Box>
                  </Button>
                </Link>
              );
            })}
            <Box sx={{ ml: 1 }}>
              <LanguageSwitcher />
            </Box>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
