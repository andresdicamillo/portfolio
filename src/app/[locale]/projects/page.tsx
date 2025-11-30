"use client";

import { useTranslations } from "next-intl";
import { Box, Typography, Stack, Container } from "@mui/material";
import ProjectCard from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { FiFolder } from "react-icons/fi";

export default function ProjectsPage() {
  const t = useTranslations("projects");

  return (
    <Container maxWidth="lg">
      <Box component="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 5 }}>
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
              <FiFolder size={28} style={{ color: "#7dd3fc" }} />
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
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ flexWrap: "wrap" }}>
          <Box sx={{ flex: { xs: "1 1 100%", md: "1 1 calc(50% - 12px)" } }}>
            <ProjectCard
              title={t("edebafutbol.title")}
              description={t("edebafutbol.description")}
              tech={["PHP", "MySQL", "JavaScript", "HTML", "CSS", "jQuery"]}
              link="https://www.edebafutbol.com.ar"
              index={1}
            />
          </Box>
          <Box sx={{ flex: { xs: "1 1 100%", md: "1 1 calc(50% - 12px)" } }}>
            <ProjectCard
              title={t("portfolio.title")}
              description={t("portfolio.description")}
              tech={["Next.js", "React", "TypeScript", "Tailwind CSS"]}
              index={0}
            />
          </Box>
        </Stack>
      </Box>
    </Container>
  );
}
