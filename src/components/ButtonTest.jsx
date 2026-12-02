import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";

function ButtonTest() {
  return (
    <div>
      <h2>Material UI Button Test</h2>

      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          color="error"
          startIcon={<DeleteIcon />}
        >
          Delete
        </Button>

        <Button
          variant="contained"
          color="success"
          startIcon={<SendIcon />}
        >
          Submit
        </Button>

        <Button variant="outlined" disabled>
          Disabled
        </Button>
      </Stack>
    </div>
  );
}

export default ButtonTest;
