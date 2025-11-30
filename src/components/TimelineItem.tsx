import { Box, Typography, Chip, Stack } from "@mui/material";
import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

type TimelineItemProps = {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  stack?: string[];
  index?: number;
};

export default function TimelineItem({
  role,
  company,
  period,
  location,
  description,
  stack,
  index = 0,
}: TimelineItemProps) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] as const }}
      style={{
        listStyle: "none",
        position: "relative",
        paddingLeft: "3rem",
        paddingBottom: "3rem",
      }}
    >
      {/* Timeline line */}
      <Box
        sx={{
          position: "absolute",
          left: "1.5rem",
          top: "2rem",
          bottom: 0,
          width: "2px",
          background: "linear-gradient(180deg, rgba(56, 189, 248, 0.3) 0%, transparent 100%)",
        }}
      />

      {/* Timeline dot */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          top: "0.5rem",
          width: "3rem",
          height: "3rem",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(167, 139, 250, 0.2) 100%)",
          border: "2px solid",
          borderColor: "rgba(56, 189, 248, 0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1,
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 6px -1px rgba(56, 189, 248, 0.2)",
        }}
      >
        <Box
          sx={{
            width: "1rem",
            height: "1rem",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 100%)",
            boxShadow: "0 0 10px rgba(56, 189, 248, 0.5)",
          }}
        />
      </Box>

      {/* Content */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, rgba(15, 23, 42, 0.6) 0%, rgba(30, 41, 59, 0.4) 100%)",
          border: "1px solid rgba(56, 189, 248, 0.1)",
          borderRadius: 2,
          p: 3,
          backdropFilter: "blur(10px)",
          transition: "all 0.3s ease",
          "&:hover": {
            borderColor: "rgba(56, 189, 248, 0.3)",
            transform: "translateX(8px)",
            boxShadow: "0 10px 25px -5px rgba(56, 189, 248, 0.1)",
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <FiBriefcase size={18} style={{ color: "#7dd3fc", opacity: 0.8 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1.125rem" }}>
            {role}
          </Typography>
        </Box>
        <Typography
          component="span"
          sx={{
            color: "primary.light",
            fontWeight: 600,
            fontSize: "1rem",
            display: "block",
            mb: 1,
          }}
        >
          {company}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
            fontSize: "0.8125rem",
          }}
        >
          <Box
            component="span"
            sx={{
              width: "4px",
              height: "4px",
              borderRadius: "50%",
              background: "primary.main",
              display: "inline-block",
            }}
          />
          {period}
          {location && (
            <>
              <Box
                component="span"
                sx={{
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "primary.main",
                  display: "inline-block",
                }}
              />
              {location}
            </>
          )}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mb: stack ? 2 : 0,
            lineHeight: 1.8,
            fontSize: "0.9375rem",
          }}
        >
          {description}
        </Typography>
        {stack && (
          <Stack direction="row" spacing={0.75} flexWrap="wrap" gap={0.75}>
            {stack.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                sx={{
                  background:
                    "linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(56, 189, 248, 0.05) 100%)",
                  color: "primary.light",
                  fontSize: "0.7rem",
                  height: "24px",
                  border: "1px solid rgba(56, 189, 248, 0.2)",
                  fontWeight: 500,
                  backdropFilter: "blur(10px)",
                }}
              />
            ))}
          </Stack>
        )}
      </Box>
    </motion.li>
  );
}
