import React from "react";
import { Box, Container, Typography, CircularProgress } from "@mui/material";
import SectionTitle from "./SectionTitle";
import { useApp } from "../context/AppContext";

const CategorySection = () => {
  const { categories, loading, navigate } = useApp();
  return (
    <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#fff" }}>
      <Container maxWidth="xl">
        <SectionTitle title="Explore Design Categories" />
        {loading ? <Box sx={{ textAlign: "center", py: 4 }}><CircularProgress sx={{ color: "#e91e8c" }} /></Box> : (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: { xs: 2, md: 2.5 }, justifyContent: "center" }}>
            {categories.map(cat => (
              <Box key={cat.id} onClick={() => navigate("designs", { categoryId: cat.id })} sx={{ textAlign: "center", cursor: "pointer", width: { xs: 90, sm: 105, md: 115 }, "&:hover .cat-ring": { transform: "scale(1.07)", boxShadow: "0 6px 24px rgba(233,30,140,0.22)" } }}>
                <Box className="cat-ring" sx={{ width: { xs: 86, md: 108 }, height: { xs: 86, md: 108 }, borderRadius: "50%", border: "3px solid #f0c040", overflow: "hidden", mx: "auto", mb: 1.2, transition: "transform 0.25s, box-shadow 0.25s", bgcolor: "#f8f4f0" }}>
                  <Box component="img" src={cat.image} alt={cat.title} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </Box>
                <Typography sx={{ fontSize: { xs: 11, md: 12 }, fontWeight: 600, color: "#222", lineHeight: 1.3 }}>{cat.title}</Typography>
              </Box>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
};
export default CategorySection;
