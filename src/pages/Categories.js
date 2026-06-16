import React from "react";
import { Box, Container, Typography, Card, CardMedia, CardContent, CircularProgress } from "@mui/material";
import PageLayout from "../components/PageLayout";
import { useApp } from "../context/AppContext";

const Categories = ({ onCartClick }) => {
  const { categories, loading, navigate } = useApp();
  return (
    <PageLayout onCartClick={onCartClick}>
      <Box sx={{ minHeight:"70vh", bgcolor:"#f8f4f0", py:5 }}>
        <Container maxWidth="xl">
          <Typography variant="h4" sx={{ fontWeight:800, color:"#5a0032", mb:1, fontFamily:"'Cormorant Garamond', serif" }}>Design Categories</Typography>
          <Typography sx={{ color:"#888", mb:4 }}>Browse our design categories</Typography>
          {loading ? <Box sx={{ textAlign:"center", py:8 }}><CircularProgress sx={{ color:"#e91e8c" }} /></Box> : (
            <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"repeat(2,1fr)", sm:"repeat(3,1fr)", md:"repeat(4,1fr)" }, gap:3 }}>
              {categories.map(cat => (
                <Card key={cat.id} onClick={() => navigate("designs", { categoryId:cat.id })}
                  sx={{ cursor:"pointer", borderRadius:3, overflow:"hidden", transition:"transform 0.25s, box-shadow 0.25s", "&:hover":{ transform:"translateY(-6px)", boxShadow:"0 12px 32px rgba(90,0,50,0.18)" } }}>
                  <CardMedia component="img" height="180" image={cat.image} alt={cat.title} sx={{ objectFit:"cover" }} />
                  <CardContent sx={{ bgcolor:"#5a0032", py:1.5 }}>
                    <Typography sx={{ color:"#f0c040", fontWeight:700, fontSize:14, textAlign:"center" }}>{cat.title}</Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </Container>
      </Box>
    </PageLayout>
  );
};
export default Categories;
