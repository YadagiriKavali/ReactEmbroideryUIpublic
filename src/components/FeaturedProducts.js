import React from "react";
import { Box, Container, Button, CircularProgress, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SectionTitle from "./SectionTitle";
import ProductCard from "./ProductCard";
import { useApp } from "../context/AppContext";

const FeaturedProducts = () => {
  const { products, loading } = useApp();
  return (
    <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#f8f4f0" }}>
      <Container maxWidth="xl">
        <SectionTitle title="Featured Embroidery Designs" />
        {loading ? (
          <Box sx={{ textAlign: "center", py: 6 }}><CircularProgress sx={{ color: "#e91e8c" }} /></Box>
        ) : products.length === 0 ? (
          <Typography sx={{ textAlign: "center", color: "#888", py: 4 }}>No products found. Add products from the Admin panel!</Typography>
        ) : (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2,1fr)", sm: "repeat(3,1fr)", md: "repeat(6,1fr)" }, gap: { xs: 1.5, md: 2 } }}>
            {products.map(p => <ProductCard key={p.id} {...p} />)}
          </Box>
        )}
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button variant="outlined" endIcon={<ArrowForwardIcon />} sx={{ borderColor: "#e91e8c", color: "#e91e8c", fontSize: 13, fontWeight: 700, px: 4, py: 1.2, borderWidth: 1.5, "&:hover": { bgcolor: "#e91e8c", color: "#fff" } }}>
            VIEW ALL DESIGNS
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
export default FeaturedProducts;
