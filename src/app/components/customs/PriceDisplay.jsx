// components/PriceDisplay.jsx
import { COLORS } from "@/utils/Colors";
import { Box, Typography } from "@mui/material";

export default function PriceDisplayComponent({
  amount,
  currency = "$",
  showCurrency = true,
  size = "medium", // small, medium, large
  color = "primary",
  fontWeight = "bold",
}) {
  const [dollars, cents] = amount.toFixed(2).split(".");

  // Tamaños configurables
  const sizeConfig = {
    small: { dollars: "1rem", cents: "0.5rem" },
    medium: { dollars: "1.2rem", cents: "0.7rem" },
    large: { dollars: "2rem", cents: "1rem" },
  };

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "flex-start",
        lineHeight: 1,
      }}
    >
      {showCurrency && (
        <Typography
          component="span"
          sx={{
            fontSize: sizeConfig[size].cents,
            verticalAlign: "super",
            marginRight: "2px",
            fontWeight: "normal",
            color: COLORS.black,
          }}
        >
          {currency}
        </Typography>
      )}

      <Typography
        component="span"
        sx={{
          fontSize: sizeConfig[size].dollars,
          fontWeight: fontWeight,
          color: COLORS.black,
        }}
      >
        {dollars}
      </Typography>

      <Typography
        component="span"
        sx={{
          fontSize: sizeConfig[size].cents,
          verticalAlign: "super",
          marginLeft: "1px",
          fontWeight: "normal",
          color: COLORS.black,
        }}
      >
        .{cents}
      </Typography>
    </Box>
  );
}
