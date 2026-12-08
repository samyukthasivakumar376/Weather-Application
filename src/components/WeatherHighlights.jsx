
import { Box, Paper, Typography, Chip } from "@mui/material";

function Sparkline({ values }) {
  const validValues = (values || []).filter(
    (value) => Number.isFinite(value)
  );

  if (validValues.length < 2) return null;

  const min = Math.min(...validValues);
  const max = Math.max(...validValues);
  const range = max - min || 1;

  const points = validValues
    .map((value, index) => {
      const x = 5 + (index / (validValues.length - 1)) * 90;
      const y = 35 - ((value - min) / range) * 28;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <Box sx={{ width: "100%", height: 45, mt: 1 }}>
      <svg
        viewBox="0 0 100 42"
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      >
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Box>
  );
}

function getUVLevel(value) {
  if (value === null || value === undefined) {
    return {
      label: "Unavailable",
      color: "#aeb6c2",
    };
  }

  if (value <= 2) {
    return { label: "Low", color: "#43c59e" };
  }

  if (value <= 5) {
    return { label: "Moderate", color: "#f5c542" };
  }

  if (value <= 7) {
    return { label: "High", color: "#ff984f" };
  }

  if (value <= 10) {
    return { label: "Very High", color: "#ed6a8a" };
  }

  return { label: "Extreme", color: "#bd67dc" };
}

export default function WeatherHighlights({ highlights }) {
  if (!highlights) return null;

  const uv = highlights.uvIndex;
  const uvLevel = getUVLevel(uv);

  const cards = [
    {
      title: "UV INDEX",
      icon: "☀",
      value:
        Number.isFinite(uv) ? uv.toFixed(1) : "--",
      unit: "",
      color: "#ff805e",
      trend: [],
      description: uvLevel.label,
    },
    {
      title: "HUMIDITY",
      icon: "💧",
      value: highlights.humidity?.value,
      unit: "%",
      color: "#35cfc0",
      trend: highlights.humidity?.trend,
      description: "Moisture in the air",
    },
    {
      title: "WIND SPEED",
      icon: "≋",
      value: highlights.windSpeed?.value,
      unit: " m/s",
      color: "#a9bfff",
      trend: highlights.windSpeed?.trend,
      description: "Current wind speed",
    },
    {
      title: "VISIBILITY",
      icon: "◉",
      value: highlights.visibility?.value,
      unit: " km",
      color: "#c5c9ff",
      trend: highlights.visibility?.trend,
      description: "Viewing distance",
    },
    {
      title: "PRESSURE",
      icon: "♨",
      value: highlights.pressure?.value,
      unit: " hPa",
      color: "#e5a0df",
      trend: highlights.pressure?.trend,
      description: "Atmospheric pressure",
    },
  ];

  return (
    <Box className="dashboard-section">
      <Typography
        variant="h5"
        fontWeight="800"
        sx={{ mb: 2, color: "#ffffff" }}
      >
        Weather Highlights
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(5, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {cards.map((card) => (
          <Paper
            key={card.title}
            className="weather-card"
            elevation={3}
            sx={{
              p: { xs: 2, sm: 2.5 },
              minWidth: 0,
              borderRadius: 3,
              textAlign: "center",
              color: "#ffffff",
              background:
                "linear-gradient(145deg, #241333, #301b48)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <Typography
              sx={{
                fontSize: "2rem",
                color: card.color,
                mb: 1,
              }}
            >
              {card.icon}
            </Typography>

            <Typography
              variant="body2"
              fontWeight="bold"
              sx={{
                letterSpacing: 1,
                color: "#e9e0f2",
              }}
            >
              {card.title}
            </Typography>

            <Typography
              variant="h5"
              fontWeight="800"
              sx={{
                mt: 1.5,
                color: "#ffffff",
                overflowWrap: "anywhere",
              }}
            >
              {Number.isFinite(card.value)
                ? `${Number(card.value).toFixed(
                    card.title === "UV INDEX" ? 1 : 0
                  )}${card.unit}`
                : "--"}
            </Typography>

            {card.title === "UV INDEX" ? (
              <>
                <Chip
                  label={card.description}
                  size="small"
                  sx={{
                    mt: 1,
                    color: "#ffffff",
                    backgroundColor: uvLevel.color,
                    fontWeight: "bold",
                  }}
                />

                <Box
                  sx={{
                    height: 6,
                    mt: 2,
                    borderRadius: 5,
                    background:
                      "linear-gradient(90deg, #43c59e, #f5c542, #ff984f, #ed6a8a, #bd67dc)",
                    position: "relative",
                  }}
                >
                  {Number.isFinite(uv) && (
                    <Box
                      sx={{
                        position: "absolute",
                        left: `${Math.min(
                          Math.max((uv / 11) * 100, 0),
                          100
                        )}%`,
                        top: -4,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: "#ffffff",
                        border: "2px solid #241333",
                        transform: "translateX(-50%)",
                      }}
                    />
                  )}
                </Box>
              </>
            ) : (
              <>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#c5b5d8",
                    display: "block",
                    mt: 1,
                  }}
                >
                  {card.description}
                </Typography>

                <Box sx={{ color: card.color }}>
                  <Sparkline values={card.trend} />
                </Box>
              </>
            )}
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
