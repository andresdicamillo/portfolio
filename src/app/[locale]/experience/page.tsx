"use client";

import { useTranslations } from "next-intl";
import { Box, Typography, Container } from "@mui/material";
import TimelineItem from "@/components/TimelineItem";
import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

const jobs = [
  "sonder",
  "jointly",
  "opus9",
  "azumo",
  "esaurio",
  "121ecommerce",
  "zenith",
  "freelance",
  "adverit",
  "crossingnet1",
  "ibm",
  "crossingnet2",
] as const;

const jobStacks: Record<string, string[]> = {
  sonder: [
    "Next.js",
    "React",
    "React Native",
    "Redux",
    "MobX",
    "Node.js",
    "Material UI",
    "Docker",
    "Apollo",
  ],
  jointly: ["React", "Redux", "MobX", "Node.js", "Apollo", "Material UI", "Docker", "Docspring"],
  opus9: ["React", "Redux", "Node.js", "Git"],
  azumo: ["React", "Redux", "Blockchain", "Node.js", "Git", "Jenkins"],
  esaurio: ["Angular", "Ionic", "Node.js", "SVN"],
  "121ecommerce": [
    "jQuery",
    "Node.js",
    "Gulp",
    "SASS",
    "PHP",
    "MySQL",
    "Magento",
    "Git",
    "Jenkins",
    "AWS",
  ],
  zenith: ["jQuery", "Dojo", "PHP", "MySQL", "Zend", "AWS", "Jenkins", "Jira"],
  freelance: ["PHP", "CodeIgniter", "MySQL", "jQuery", "HTML5", "CSS"],
  adverit: ["PHP", "MySQL", "JavaScript", "jQuery", "CSS", "HTML"],
  crossingnet1: ["PHP", "MySQL", "JavaScript", "CSS", "HTML"],
  ibm: ["TADDM", "Linux", "Shell"],
  crossingnet2: ["PHP", "MySQL", "JavaScript", "CSS", "HTML"],
};

export default function ExperiencePage() {
  const t = useTranslations("experience");
  const tJobs = useTranslations("jobs");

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
              <FiBriefcase size={28} style={{ color: "#7dd3fc" }} />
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
        <Box
          component="ul"
          sx={{
            borderLeft: "2px solid",
            borderColor: "rgba(56, 189, 248, 0.2)",
            pl: 0,
            m: 0,
            listStyle: "none",
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              left: "-2px",
              top: 0,
              bottom: 0,
              width: "2px",
              background: "linear-gradient(180deg, rgba(56, 189, 248, 0.4) 0%, transparent 100%)",
            },
          }}
        >
          {jobs.map((jobKey, index) => (
            <TimelineItem
              key={jobKey}
              role={tJobs(`${jobKey}.role`)}
              company={tJobs(`${jobKey}.company`)}
              period={tJobs(`${jobKey}.period`)}
              location={tJobs(`${jobKey}.location`)}
              description={tJobs(`${jobKey}.description`)}
              stack={jobStacks[jobKey]}
              index={index}
            />
          ))}
        </Box>
      </Box>
    </Container>
  );
}
