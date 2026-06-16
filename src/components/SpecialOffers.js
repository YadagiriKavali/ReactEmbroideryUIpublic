import React from "react";
import { Box, Container, Typography } from "@mui/material";
import SectionTitle from "./SectionTitle";
import { useApp } from "../context/AppContext";

const SpecialOffers = () => {
  const { offers } = useApp();
  return (
    <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#fff" }}>
      <Container maxWidth="xl">
        <SectionTitle title="Special Offers For You" />
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4,1fr)" }, gap: { xs: 2, md: 2.5 } }}>
          {offers.map(offer => (
            <Box key={offer.id} sx={{ display: "flex", alignItems: "center", gap: 2, bgcolor: "#f8f4f0", borderRadius: 2, p: { xs: 2, md: 2.5 }, "&:hover": { boxShadow: "0 4px 18px rgba(0,0,0,0.1)" } }}>
              <Box sx={{ width: 52, height: 52, borderRadius: "50%", bgcolor: offer.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <i className={`fa-solid ${offer.icon}`} style={{ fontSize: 22, color: offer.iconColor }} />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: { xs: 12, md: 13.5 }, color: "#222" }}>{offer.title}</Typography>
                <Typography sx={{ fontSize: { xs: 11, md: 12 }, color: "#666" }}>{offer.subtitle}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};
export default SpecialOffers;
