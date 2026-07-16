import React from "react";
import CustomTextField from "../../theme-elements/CustomTextField";
import Autocomplete from "@mui/material/Autocomplete";

const ComboBoxAutocomplete = ({
  options = [],
  onChange,
  value,
  placeholder,
}) => (
  <Autocomplete
    disablePortal
    id="combo-box-demo"
    options={options}
    fullWidth
    value={value}
    onChange={(e, v) => {
      onChange(v);
    }}
    renderInput={(params) => (
      <CustomTextField
        {...params}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    )}
  />
);

export default ComboBoxAutocomplete;
