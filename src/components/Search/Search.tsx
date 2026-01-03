import { SearchRounded } from "@mui/icons-material";
import FormControl from "@mui/material/FormControl";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";

function Search({ placeholder }: { placeholder?: string }) {
  return (
    <FormControl variant="outlined" fullWidth>
      <OutlinedInput
        placeholder={placeholder || "Search..."}
        id="input-with-icon-adornment"
        startAdornment={
          <InputAdornment position="start">
            <SearchRounded />
          </InputAdornment>
        }
      />
    </FormControl>
  );
}

export default Search;
