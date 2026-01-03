import Typography from "@mui/material/Typography";
import "./App.css";
import Search from "./components/Search";
import Grid from "@mui/material/Grid";
import { Button } from "@mui/material";
import { useBear } from "./shared/store/useSearch";

function App() {
  const increaseBears = useBear((state) => state.increasePopulation);
  const bears = useBear((state) => state.bears);

  return (
    <Grid
      direction="column"
      sx={{
        justifyContent: "center",
        alignItems: "flex-start",
      }}
      spacing={4}
    >
      <Typography variant="h3" mb={5} color="primary">
        Super search app
      </Typography>

      <Search placeholder="Pesquisar...." />

      <Button
        onClick={increaseBears}
        variant="contained"
        color="secondary"
        sx={{ mt: 4 }}
      >
        Aumentar ursos
      </Button>

      <span>Ursineos: {bears} </span>
    </Grid>
  );
}

export default App;
