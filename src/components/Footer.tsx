import { Box, Container, Typography, Stack } from "@mui/material";
import { SiNextdotjs, SiReact, SiTypescript } from "react-icons/si";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid rgba(56, 189, 248, 0.1)",
        mt: 8,
        py: 4,
        background: "linear-gradient(180deg, transparent 0%, rgba(15, 23, 42, 0.5) 100%)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              fontSize: "0.8125rem",
            }}
          >
            © {new Date().getFullYear()} Andrés Di Camillo
          </Typography>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontSize: "0.8125rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              Built with
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                "& svg": {
                  color: "primary.light",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    color: "primary.main",
                    transform: "scale(1.1)",
                  },
                },
              }}
            >
              <SiNextdotjs size={18} />
              <SiReact size={18} />
              <SiTypescript size={18} />
            </Box>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
