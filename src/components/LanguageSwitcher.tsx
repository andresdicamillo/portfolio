"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { Button, Menu, MenuItem, Box } from "@mui/material";
import { useState } from "react";
import LanguageIcon from "@mui/icons-material/Language";
import CheckIcon from "@mui/icons-material/Check";

const languages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (newLocale: string) => {
    handleClose();
    if (newLocale !== locale) {
      router.replace(pathname, { locale: newLocale });
    }
  };

  const currentLanguage = languages.find((lang) => lang.code === locale);

  return (
    <Box>
      <Button
        onClick={handleClick}
        sx={{
          minWidth: "auto",
          px: 1.5,
          py: 0.5,
          color: "text.secondary",
          "&:hover": {
            backgroundColor: "rgba(51, 65, 85, 0.3)",
          },
        }}
        startIcon={<LanguageIcon />}
      >
        {currentLanguage?.label || locale.toUpperCase()}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          "& .MuiPaper-root": {
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: "1px solid rgba(51, 65, 85, 0.3)",
            backdropFilter: "blur(10px)",
          },
        }}
      >
        {languages.map((lang) => (
          <MenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            selected={lang.code === locale}
            sx={{
              color: lang.code === locale ? "primary.light" : "text.secondary",
              "&:hover": {
                backgroundColor: "rgba(51, 65, 85, 0.3)",
              },
              "&.Mui-selected": {
                backgroundColor: "rgba(56, 189, 248, 0.1)",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, width: "100%" }}>
              <span>{lang.label}</span>
              {lang.code === locale && <CheckIcon sx={{ fontSize: "1rem", ml: "auto" }} />}
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
