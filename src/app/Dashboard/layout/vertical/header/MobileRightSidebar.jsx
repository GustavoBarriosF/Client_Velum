import React, { useState } from "react";
import {
  IconApps,
  IconCalendarEvent,
  IconChevronDown,
  IconChevronUp,
  IconGridDots,
  IconMail,
  IconMessages,
} from "@tabler/icons-react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";

import Link from "next/link";
import AppLinks from "./AppLinks";
import QuickLinks from "./QuickLinks";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const MobileRightSidebar = () => {
  const [showDrawer, setShowDrawer] = useState(false);
  const [open, setOpen] = React.useState(true);

  const handleClick = () => {
    setOpen(!open);
  };

  const cartContent = (
    <Box>
      <Box px={1}>
        <List
          sx={{
            width: "100%",
            maxWidth: 360,
            bgcolor: "transparent",
          }}
          component="nav"
          aria-labelledby="nested-list-subheader"
        >
          <ListItemButton component={Link} href="/apps/chats">
            <ListItemIcon sx={{ minWidth: 35, color: COLORS.secondary }}>
              <IconMessages size="21" stroke="1.5" />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="inherit"
                >
                  Chats
                </Typography>
              }
            />
          </ListItemButton>
          <ListItemButton component={Link} href="/apps/calendar">
            <ListItemIcon sx={{ minWidth: 35, color: COLORS.secondary }}>
              <IconCalendarEvent size="21" stroke="1.5" />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="inherit"
                >
                  Calendar
                </Typography>
              }
            />
          </ListItemButton>
          <ListItemButton component={Link} href="/apps/email">
            <ListItemIcon sx={{ minWidth: 35, color: COLORS.secondary }}>
              <IconMail size="21" stroke="1.5" />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="inherit"
                >
                  Email
                </Typography>
              }
            />
          </ListItemButton>
          <ListItemButton onClick={handleClick}>
            <ListItemIcon sx={{ minWidth: 35, color: COLORS.secondary }}>
              <IconApps size="21" stroke="1.5" />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="inherit"
                >
                  Apps
                </Typography>
              }
            />
            {open ? (
              <IconChevronDown size="21" stroke="1.5" />
            ) : (
              <IconChevronUp size="21" stroke="1.5" />
            )}
          </ListItemButton>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box px={4} pt={3} overflow="hidden">
              <AppLinks />
            </Box>
          </Collapse>
        </List>
      </Box>

      <Box px={3} mt={3}>
        <QuickLinks />
      </Box>
    </Box>
  );

  return (
    <Box>
      <IconButton
        size="large"
        color="inherit"
        onClick={() => setShowDrawer(true)}
        sx={{
          ...(showDrawer && {
            color: COLORS.secondary,
          }),
        }}
      >
        <IconGridDots size="21" stroke="1.5" />
      </IconButton>

      <Drawer
        anchor="right"
        open={showDrawer}
        onClose={() => setShowDrawer(false)}
        PaperProps={{
          sx: {
            width: "300px",
            background: `
              radial-gradient(circle at top, rgba(7,255,114,0.12), transparent 60%),
              ${COLORS.primary}
            `,
            color: COLORS.light,
            borderLeft: "1px solid rgba(7,255,114,0.25)",
          },
        }}
      >
        <Box p={3} pb={0}>
          <Typography variant="h5" fontWeight={600}>
            Navigation
          </Typography>
        </Box>

        {cartContent}
      </Drawer>
    </Box>
  );
};

export default MobileRightSidebar;
