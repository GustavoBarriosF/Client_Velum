import * as React from "react";
import { styled } from "@mui/system";
import Checkbox from "@mui/material/Checkbox";

const BpIcon = styled("span")(({ theme }) => ({
  borderRadius: 3,
  width: 19,
  height: 19,
  marginLeft: "4px",
  boxShadow:
    theme.palette.mode === "dark"
      ? `0 0 0 1px rgba(7, 255, 114, 0.4)`
      : `inset 0 0 0 1px rgba(7, 255, 114, 0.6)`,
  backgroundColor: "transparent",
  transition: "all 0.3s ease",

  ".Mui-focusVisible &": {
    outline:
      theme.palette.mode === "dark"
        ? `2px solid rgba(7, 255, 114, 0.5)`
        : `2px solid rgba(7, 255, 114, 0.7)`,
    outlineOffset: 2,
  },
  "input:hover ~ &": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(7, 255, 114, 0.1)"
        : "rgba(7, 255, 114, 0.1)",
    boxShadow:
      theme.palette.mode === "dark"
        ? `0 0 0 1px #07ff72`
        : `inset 0 0 0 1px #07ff72`,
  },
  "input:disabled ~ &": {
    boxShadow: "none",
    background:
      theme.palette.mode === "dark"
        ? "rgba(38, 38, 39, 0.5)"
        : theme.palette.grey[100],
    opacity: 0.5,
  },
}));

const BpCheckedIcon = styled(BpIcon)({
  boxShadow: "none",
  width: 19,
  height: 19,
  backgroundColor: "#07ff72",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "#04cc5a",
  },
  "&:before": {
    display: "block",
    width: 19,
    height: 19,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
      " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
      "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23122034'/%3E%3C/svg%3E\")",
    content: '""',
  },
});

// Checkbox personalizado con paleta de Veltrix Funding
function CustomCheckbox(props) {
  return (
    <Checkbox
      disableRipple
      color={props.color ? props.color : "default"}
      checkedIcon={
        <BpCheckedIcon
          sx={{
            backgroundColor: props.color ? `${props.color}.main` : "#07ff72",
            "&:hover": {
              backgroundColor: props.color ? `${props.color}.dark` : "#04cc5a",
            },
          }}
        />
      }
      icon={<BpIcon />}
      inputProps={{ "aria-label": "Checkbox demo" }}
      {...props}
    />
  );
}

export default CustomCheckbox;
