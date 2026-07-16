import React from "react";
import { IconButton, Tooltip, Stack } from "@mui/material";
import { IconBell } from "@tabler/icons-react";

const IconColorButtons = () => (
  <Stack spacing={1} direction="row" justifyContent="center">
    <Tooltip
      title="Bell"
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: "#07ff72",
            color: "#122034",
          },
        },
      }}
    >
      <IconButton color="primary" aria-label="primary-bell">
        <IconBell width={18} />
      </IconButton>
    </Tooltip>
    <Tooltip
      title="Bell"
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: "#07ff72",
            color: "#122034",
          },
        },
      }}
    >
      <IconButton color="secondary" aria-label="secondary-bell">
        <IconBell width={18} />
      </IconButton>
    </Tooltip>
    <Tooltip
      title="Bell"
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: "#07ff72",
            color: "#122034",
          },
        },
      }}
    >
      <IconButton color="error" aria-label="error-bell">
        <IconBell width={18} />
      </IconButton>
    </Tooltip>
    <Tooltip
      title="Bell"
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: "#07ff72",
            color: "#122034",
          },
        },
      }}
    >
      <IconButton color="warning" aria-label="warning-bell">
        <IconBell width={18} />
      </IconButton>
    </Tooltip>
    <Tooltip
      title="Bell"
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: "#07ff72",
            color: "#122034",
          },
        },
      }}
    >
      <IconButton color="success" aria-label="success-bell">
        <IconBell width={18} />
      </IconButton>
    </Tooltip>
  </Stack>
);

export default IconColorButtons;
