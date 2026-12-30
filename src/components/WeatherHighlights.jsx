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
      const y = 22 - ((value - min) / range) * 18;

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <Box sx={{ width: "100%", height: 22, mt: 0.5 }}>
      <svg
        viewBox="0 0 100 26"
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
  if (!Number.isFinite(value)) {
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
      icon: "☀️",
      value: uv,
      unit: "",
      color: "#ff805e",
      trend: [],
    },
    {
      title: "HUMIDITY",
      icon: "💧",
      value: highlights.humidity?.value,
      unit: "%",
      color: "#35cfc0",
      trend: highlights.humidity?.trend,
    },
    {
      title: "WIND SPEED",
      icon: "💨",
      value: highlights.windSpeed?.value,
      unit: " m/s",
      color: "#a9bfff",
      trend: highlights.windSpeed?.trend,
    },
    {
      title: "VISIBILITY",
      icon: "👁️",
      value: highlights.visibility?.value,
      unit: " km",
      color: "#c5c9ff",
      trend: highlights.visibility?.trend,
    },
    {
      title: "PRESSURE",
      icon: "📊",
      value: highlights.pressure?.value,
      unit: " hPa",
      color: "#e5a0df",
      trend: highlights.pressure?.trend,
    },
  ];

  return (
    <Box sx={{ minWidth: 0 }}>
      {/* Section Heading */}
      <Typography
        component="h2"
        sx={{
          mb: 0.75,
          color: "#17324d",
          fontWeight: 700,
          fontSize: "1rem",
          lineHeight: 1.2,
        }}
      >
        Weather Highlights
      </Typography>

      {/* Compact Highlights Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
            md: "repeat(5, minmax(0, 1fr))",
          },
          gap: 1,
        }}
      >
        {cards.map((card) => (
          <Paper
            key={card.title}
            className="weather-card"
            elevation={0}
            sx={{
              p: { xs: 1, md: 1.25 },
              minWidth: 0,
              borderRadius: 2,
              textAlign: "center",
              color: "#ffffff",
              background:
                "linear-gradient(145deg, #241333, #301b48)",
              border: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.25,
              boxSizing: "border-box",
            }}
          >
            {/* Icon and Title */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontSize: "1.15rem",
                  lineHeight: 1,
                }}
              >
                {card.icon}
              </Typography>

              <Typography
                sx={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: 0.4,
                  color: "#e9e0f2",
                }}
              >
                {card.title}
              </Typography>
            </Box>

            {/* Highlight Value */}
            <Typography
              sx={{
                fontWeight: 800,
                color: "#ffffff",
                fontSize: { xs: "1rem", md: "1.2rem" },
                lineHeight: 1.2,
              }}
            >
              {Number.isFinite(card.value)
                ? `${card.value.toFixed(
                    card.title === "UV INDEX" ? 1 : 0
                  )}${card.unit}`
                : "--"}
            </Typography>

            {/* UV Index Indicator */}
            {card.title === "UV INDEX" ? (
              <>
                <Chip
                  label={uvLevel.label}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: "0.65rem",
                    color: "#241333",
                    backgroundColor: uvLevel.color,
                    fontWeight: 700,
                  }}
                />

                <Box
                  sx={{
                    width: "90%",
                    height: 4,
                    mt: 0.5,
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
                        top: -2,
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#ffffff",
                        border: "1px solid #241333",
                        transform: "translateX(-50%)",
                      }}
                    />
                  )}
                </Box>
              </>
            ) : (
              <Box
                sx={{
                  color: card.color,
                  width: "100%",
                }}
              >
                <Sparkline values={card.trend} />
              </Box>
            )}
          </Paper>
        ))}
      </Box>
    </Box>
  );
}