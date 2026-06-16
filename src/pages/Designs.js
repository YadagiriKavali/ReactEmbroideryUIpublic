import React, { useState, useEffect } from "react";
import { Box, Container, Typography, TextField, InputAdornment, Select, MenuItem, FormControl, InputLabel, Chip, CircularProgress } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ProductCard from "../components/ProductCard";
import PageLayout from "../components/PageLayout";
import { useApp } from "../context/AppContext";
import { api } from "../services/api";

const Designs = ({ onCartClick }) => {
  const { allProducts, categories, pageData, loading } = useApp();
  const [search, setSearch]       = useState(pageData?.search || "");
  const [catFilter, setCatFilter] = useState(pageData?.categoryId || "all");
  const [sort, setSort]           = useState("default");
  const [filtered, setFiltered]   = useState([]);
  const [fetching, setFetching]   = useState(false);

  useEffect(() => { doFilter(); }, [search, catFilter, sort, allProducts]);

  const doFilter = async () => {
    setFetching(true);
    let list = [...allProducts];
    if (search.trim()) {
      const r = await api.products.search(search.trim());
      if (r.success) list = r.data;
    }
    if (catFilter !== "all") list = list.filter(p => p.categoryId === parseInt(catFilter));
    if (sort === "priceLow")  list.sort((a,b) => a.price - b.price);
    if (sort === "priceHigh") list.sort((a,b) => b.price - a.price);
    if (sort === "rating")    list.sort((a,b) => b.rating - a.rating);
    if (sort === "new")       list = list.filter(p=>p.isNew).concat(list.filter(p=>!p.isNew));
    setFiltered(list);
    setFetching(false);
  };

  return (
    <PageLayout onCartClick={onCartClick}>
      <Box sx={{ minHeight: "70vh", bgcolor: "#f8f4f0", py: 4 }}>
        <Container maxWidth="xl">
          <Typography variant="h4" sx={{ fontWeight:800, color:"#5a0032", mb:1, fontFamily:"'Cormorant Garamond', serif" }}>All Designs</Typography>
          <Typography sx={{ color:"#888", mb:3 }}>{filtered.length} designs found</Typography>

          <Box sx={{ display:"flex", gap:2, mb:4, flexWrap:"wrap" }}>
            <TextField size="small" placeholder="Search designs..." value={search} onChange={e => setSearch(e.target.value)}
              InputProps={{ startAdornment:<InputAdornment position="start"><SearchIcon sx={{ color:"#e91e8c" }} /></InputAdornment> }}
              sx={{ minWidth:240 }} />
            <FormControl size="small" sx={{ minWidth:180 }}>
              <InputLabel>Category</InputLabel>
              <Select value={catFilter} label="Category" onChange={e => setCatFilter(e.target.value)}>
                <MenuItem value="all">All Categories</MenuItem>
                {categories.map(c => <MenuItem key={c.id} value={c.id}>{c.title}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth:150 }}>
              <InputLabel>Sort By</InputLabel>
              <Select value={sort} label="Sort By" onChange={e => setSort(e.target.value)}>
                <MenuItem value="default">Default</MenuItem>
                <MenuItem value="priceLow">Price: Low → High</MenuItem>
                <MenuItem value="priceHigh">Price: High → Low</MenuItem>
                <MenuItem value="rating">Rating</MenuItem>
                <MenuItem value="new">New First</MenuItem>
              </Select>
            </FormControl>
            {catFilter !== "all" && <Chip label={categories.find(c=>c.id===parseInt(catFilter))?.title} onDelete={() => setCatFilter("all")} sx={{ bgcolor:"#fce4ec", color:"#e91e8c" }} />}
          </Box>

          {loading || fetching ? (
            <Box sx={{ textAlign:"center", py:8 }}><CircularProgress sx={{ color:"#e91e8c" }} /></Box>
          ) : (
            <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"repeat(2,1fr)", sm:"repeat(3,1fr)", md:"repeat(4,1fr)", lg:"repeat(6,1fr)" }, gap:2 }}>
              {filtered.map(p => <ProductCard key={p.id} {...p} />)}
            </Box>
          )}
        </Container>
      </Box>
    </PageLayout>
  );
};
export default Designs;
