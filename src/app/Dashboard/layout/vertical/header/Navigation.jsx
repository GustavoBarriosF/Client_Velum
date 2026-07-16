import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Menu from "@mui/material/Menu";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { IconChevronDown, IconHelp } from "@tabler/icons-react";
import AppLinks from "./AppLinks";
import QuickLinks from "./QuickLinks";
import { styled } from "@mui/material/styles";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const AppsButton = styled(Button)(({ theme, active }) => ({
  textTransform: "none",
  fontWeight: 500,
  borderRadius: 999,
  padding: "6px 14px",
  fontSize: "0.9rem",
  background: active ? "rgba(7, 255, 114, 0.18)" : "transparent",
  color: active ? COLORS.secondary : "rgba(255,255,255,0.8)",
  border: active ? `1px solid rgba(7,255,114,0.6)` : "1px solid transparent",
  transition: "all 0.25s ease",
  "&:hover": {
    background: "rgba(7, 255, 114, 0.12)",
    color: COLORS.secondary,
    borderColor: "rgba(7,255,114,0.5)",
  },
}));

const SimpleTextButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 500,
  fontSize: "0.9rem",
  color: "rgba(255,255,255,0.8)",
  "&:hover": {
    color: COLORS.secondary,
    background: "rgba(7, 255, 114, 0.08)",
  },
}));

const AppDD = () => {
  const [anchorEl2, setAnchorEl2] = useState(null);

  const handleClick2 = (event) => {
    setAnchorEl2(event.currentTarget);
  };

  const handleClose2 = () => {
    setAnchorEl2(null);
  };

  const open = Boolean(anchorEl2);

  return (
    <>
      <Box>
        <AppsButton
          aria-label="apps-menu"
          active={open ? 1 : 0}
          aria-controls="apps-menu"
          aria-haspopup="true"
          onClick={handleClick2}
          endIcon={
            <IconChevronDown
              size="15"
              style={{ marginLeft: "-5px", marginTop: "2px" }}
            />
          }
        >
          Apps
        </AppsButton>

        <Menu
          id="apps-menu"
          anchorEl={anchorEl2}
          keepMounted
          open={open}
          onClose={handleClose2}
          anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
          transformOrigin={{ horizontal: "left", vertical: "top" }}
          sx={{
            "& .MuiMenu-paper": {
              width: "850px",
              maxWidth: "95vw",
              background: `
                radial-gradient(circle at top left, rgba(7,255,114,0.14), transparent 55%),
                radial-gradient(circle at bottom right, rgba(7,255,114,0.10), transparent 55%),
                ${COLORS.primary}
              `,
              borderRadius: "18px",
              border: "1px solid rgba(7,255,114,0.25)",
              boxShadow: `
                0 18px 40px rgba(0,0,0,0.7),
                0 6px 18px rgba(7,255,114,0.18)
              `,
              overflow: "hidden",
            },
            "& .MuiMenu-paper ul": {
              p: 0,
            },
          }}
        >
          <Grid container>
            <Grid item sm={8} display="flex">
              <Box p={4} pr={0} pb={3}>
                <AppLinks />
                <Divider
                  sx={{
                    my: 2,
                    borderColor: "rgba(255,255,255,0.08)",
                  }}
                />
                <Box
                  sx={{
                    display: {
                      xs: "none",
                      sm: "flex",
                    },
                  }}
                  alignItems="center"
                  justifyContent="space-between"
                  pt={1}
                  pr={4}
                >
                  <Link href="/faq">
                    <Typography
                      variant="subtitle2"
                      fontWeight="600"
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        color: "rgba(255,255,255,0.85)",
                        "&:hover": { color: COLORS.secondary },
                      }}
                    >
                      <IconHelp width={24} />
                      Frequently Asked Questions
                    </Typography>
                  </Link>
                  <Button
                    variant="contained"
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      borderRadius: 999,
                      background: `linear-gradient(135deg, ${COLORS.secondary}, ${COLORS.light})`,
                      color: COLORS.primary,
                      "&:hover": {
                        background: `linear-gradient(135deg, ${COLORS.light}, ${COLORS.secondary})`,
                      },
                    }}
                  >
                    Check
                  </Button>
                </Box>
              </Box>
              <Divider
                orientation="vertical"
                sx={{ borderColor: "rgba(255,255,255,0.12)" }}
              />
            </Grid>
            <Grid item sm={4}>
              <Box p={4}>
                <QuickLinks />
              </Box>
            </Grid>
          </Grid>
        </Menu>
      </Box>

      <SimpleTextButton href="/apps/chats" component={Link}>
        Chat
      </SimpleTextButton>
      <SimpleTextButton href="/apps/calendar" component={Link}>
        Calendar
      </SimpleTextButton>
      <SimpleTextButton href="/apps/email" component={Link}>
        Email
      </SimpleTextButton>
    </>
  );
};

export default AppDD;
