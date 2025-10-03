import { useForm, Controller } from "react-hook-form";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import ClearIcon from "@mui/icons-material/Clear";
import Typography from "@mui/material/Typography";

type FormValues = {
  ships: string[];
};

const defaultShips: string[] = ["Titanic", "Black Pearl", "Nostromo"];

export default function ShipSelector() {
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: { ships: defaultShips },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Form values:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ width: 400 }}>
      <Controller
        name="ships"
        control={control}
        render={({ field }) => (
          <Box
            sx={{
              border: "1px solid rgba(0,0,0,0.23)",
              borderRadius: 1,
              padding: 1,
              minHeight: 56,
              position: "relative",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 0.5,
            }}
          >
            {/* Floating label */}
            <Typography
              variant="caption"
              sx={{
                position: "absolute",
                top: -8,
                left: 8,
                backgroundColor: "#fff",
                paddingX: 0.5,
                color: "rgba(0,0,0,0.6)",
              }}
            >
              Ships
            </Typography>

            {/* Chips */}
            {field.value.map((ship, index) => (
              <Chip
                key={ship}
                label={ship}
                onDelete={() => {
                  const newValue = [...field.value];
                  newValue.splice(index, 1);
                  field.onChange(newValue);
                }}
              />
            ))}

            {/* Clear all button */}
            {field.value.length > 0 && (
              <IconButton
                onClick={() => field.onChange([])}
                size="small"
                sx={{ marginLeft: "auto" }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        )}
      />

      <button type="submit" style={{ marginTop: "1rem" }}>
        Submit
      </button>
    </form>
  );
}
