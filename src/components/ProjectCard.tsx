"use client";

import Link from "next/link";
import { Card, CardContent, Typography, Stack, Chip, Box } from "@mui/material";
import { motion } from "framer-motion";
import { FiExternalLink, FiCode } from "react-icons/fi";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  index?: number;
};

export default function ProjectCard({
  title,
  description,
  tech,
  link,
  index = 0,
}: ProjectCardProps) {
  const cardContent = (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        background: "linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.7) 100%)",
        border: "1px solid rgba(56, 189, 248, 0.1)",
        borderRadius: 3,
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, #38bdf8 0%, #7dd3fc 50%, #a78bfa 100%)",
          opacity: 0,
          transition: "opacity 0.3s ease",
        },
        "&:hover": {
          borderColor: "rgba(56, 189, 248, 0.4)",
          transform: "translateY(-8px)",
          boxShadow: "0 20px 40px -10px rgba(56, 189, 248, 0.3)",
          "&::before": {
            opacity: 1,
          },
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 2 }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              background:
                "linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <FiCode size={24} style={{ color: "#7dd3fc" }} />
          </Box>
          {link && (
            <Box
              sx={{
                color: "primary.light",
                opacity: 0.7,
                transition: "all 0.2s ease",
                "&:hover": {
                  opacity: 1,
                  transform: "scale(1.1)",
                },
              }}
            >
              <FiExternalLink size={20} />
            </Box>
          )}
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 1.5,
            fontSize: "1.25rem",
            background: link ? "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 100%)" : "none",
            WebkitBackgroundClip: link ? "text" : "none",
            WebkitTextFillColor: link ? "transparent" : "inherit",
            backgroundClip: link ? "text" : "none",
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mb: 2.5,
            lineHeight: 1.8,
            fontSize: "0.9375rem",
          }}
        >
          {description}
        </Typography>
        <Stack direction="row" spacing={0.75} flexWrap="wrap" gap={0.75}>
          {tech.map((item) => (
            <Chip
              key={item}
              label={item}
              size="small"
              sx={{
                background:
                  "linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(56, 189, 248, 0.05) 100%)",
                color: "primary.light",
                fontSize: "0.75rem",
                height: "28px",
                border: "1px solid rgba(56, 189, 248, 0.2)",
                fontWeight: 500,
                backdropFilter: "blur(10px)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, rgba(56, 189, 248, 0.25) 0%, rgba(56, 189, 248, 0.15) 100%)",
                  borderColor: "rgba(56, 189, 248, 0.4)",
                },
                transition: "all 0.2s ease",
              }}
            />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] as const }}
    >
      {link ? (
        <Link href={link} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </motion.div>
  );
}
