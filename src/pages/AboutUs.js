import React from "react";
import { Box, Container, Typography, Paper, Skeleton, Avatar, Chip } from "@mui/material";
import EmojiEventsIcon    from "@mui/icons-material/EmojiEvents";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import LocalShippingIcon  from "@mui/icons-material/LocalShipping";
import CategoryIcon       from "@mui/icons-material/Category";
import StarIcon           from "@mui/icons-material/Star";
import VerifiedIcon       from "@mui/icons-material/Verified";
import PageLayout         from "../components/PageLayout";
import { useApp }         from "../context/AppContext";

const PINK   = "#e91e8c";
const MAROON = "#5a0032";
const GOLD   = "#f0c040";

const TestimonialCard = ({ name, city, rating, text, avatar }) => (
  <Paper sx={{ p:3, borderRadius:3, border:"1px solid #f0f0f0",
    boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.25s",
    "&:hover":{ boxShadow:"0 6px 20px rgba(233,30,140,0.1)" } }}>
    <Box sx={{ display:"flex", alignItems:"center", gap:1.5, mb:1.5 }}>
      <Avatar src={avatar} alt={name} sx={{ width:46, height:46, border:`2px solid ${PINK}` }} />
      <Box>
        <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON }}>{name}</Typography>
        <Typography sx={{ fontSize:12, color:"#888" }}>{city}</Typography>
      </Box>
      <Box sx={{ ml:"auto", display:"flex", gap:0.2 }}>
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} sx={{ fontSize:13,
            color:i < Math.round(rating) ? "#f59e0b" : "#e0e0e0" }} />
        ))}
      </Box>
    </Box>
    <Typography sx={{ color:"#555", fontSize:13, lineHeight:1.7, fontStyle:"italic" }}>
      "{text}"
    </Typography>
  </Paper>
);

const AboutUs = ({ onCartClick }) => {
  const { allProducts, categories, testimonials, loading, siteSettings } = useApp();
  const {
    siteName    = "BEST Embroidery Designs",
    yearFounded = "2010",
    yearsExp    = "15+",
    citiesServed= "500+",
    footerDesc  = "",
  } = siteSettings;

  const stats = [
    { icon:<DesignServicesIcon sx={{ fontSize:38, color:PINK }} />,
      value: allProducts.length > 0 ? `${allProducts.length}+` : "5000+",
      label:"Unique Designs" },
    { icon:<CategoryIcon sx={{ fontSize:38, color:PINK }} />,
      value: categories.length > 0 ? `${categories.length}+` : "8+",
      label:"Design Categories" },
    { icon:<EmojiEventsIcon sx={{ fontSize:38, color:PINK }} />,
      value:yearsExp, label:"Years Experience" },
    { icon:<LocalShippingIcon sx={{ fontSize:38, color:PINK }} />,
      value:citiesServed, label:"Cities Delivered" },
  ];

  return (
    <PageLayout onCartClick={onCartClick}>
      <Box sx={{ minHeight:"100vh", bgcolor:"#f8f9fa" }}>

        {/* Hero */}
        <Box sx={{ bgcolor:MAROON, py:{ xs:6, md:9 }, textAlign:"center",
          position:"relative", overflow:"hidden" }}>
          <Box sx={{ position:"absolute", top:-60, left:-60, width:200, height:200,
            borderRadius:"50%", bgcolor:"rgba(233,30,140,0.12)" }} />
          <Box sx={{ position:"absolute", bottom:-40, right:-40, width:160, height:160,
            borderRadius:"50%", bgcolor:"rgba(240,192,64,0.1)" }} />
          <Box sx={{ position:"relative", zIndex:1 }}>
            <Chip label="Our Story" size="small"
              sx={{ bgcolor:"rgba(233,30,140,0.25)", color:"#fce4ec", fontWeight:700, mb:2 }} />
            <Typography sx={{ color:GOLD, fontWeight:900, fontSize:{ xs:28, md:40 },
              fontFamily:"'Cormorant Garamond', serif", mb:2 }}>
              About {siteName}
            </Typography>
            <Typography sx={{ color:"#f3c0d0", fontSize:{ xs:15, md:17 },
              maxWidth:560, mx:"auto", lineHeight:1.7 }}>
              {yearsExp} years of delivering premium embroidery designs —
              combining tradition and innovation
            </Typography>
          </Box>
        </Box>

        <Container maxWidth="lg" sx={{ py:6 }}>

          {/* Stats */}
          <Box sx={{ display:"grid",
            gridTemplateColumns:{ xs:"repeat(2,1fr)", md:"repeat(4,1fr)" },
            gap:3, mb:7 }}>
            {stats.map((s, i) => (
              <Paper key={i} sx={{ p:3, textAlign:"center", borderRadius:3,
                boxShadow:"0 4px 20px rgba(0,0,0,0.07)", border:"1px solid #f0f0f0",
                transition:"transform 0.25s",
                "&:hover":{ transform:"translateY(-4px)",
                  boxShadow:"0 8px 28px rgba(233,30,140,0.12)" } }}>
                <Box sx={{ mb:1 }}>{s.icon}</Box>
                {loading
                  ? <Skeleton variant="text" width={80} height={36} sx={{ mx:"auto" }} />
                  : <Typography sx={{ fontSize:30, fontWeight:900, color:MAROON, lineHeight:1.2 }}>
                      {s.value}
                    </Typography>}
                <Typography sx={{ color:"#888", fontSize:13, mt:0.5 }}>{s.label}</Typography>
              </Paper>
            ))}
          </Box>

          {/* Story */}
          <Box sx={{ display:"grid",
            gridTemplateColumns:{ xs:"1fr", md:"1fr 1fr" },
            gap:5, alignItems:"center", mb:7 }}>
            <Box>
              <Chip label={`Since ${yearFounded}`} size="small"
                sx={{ bgcolor:"#fce4ec", color:PINK, fontWeight:700, mb:2 }} />
              <Typography sx={{ fontWeight:800, fontSize:{ xs:24, md:30 }, color:MAROON,
                fontFamily:"'Cormorant Garamond', serif", mb:2.5 }}>
                Our Story
              </Typography>
              <Typography sx={{ color:"#555", lineHeight:1.9, mb:2, fontSize:15 }}>
                Founded in {yearFounded} in Hyderabad, {siteName} today delivers premium
                embroidery designs to millions of customers across India.
              </Typography>
              <Typography sx={{ color:"#555", lineHeight:1.9, mb:2.5, fontSize:15 }}>
                {footerDesc || "From blouse designs to bridal collections, our experienced artisans create stunning designs using the finest threads."}
              </Typography>
              <Box sx={{ display:"flex", gap:1.5, flexWrap:"wrap" }}>
                {categories.slice(0, 4).map((cat, i) => (
                  <Chip key={i} label={cat.title} size="small"
                    sx={{ bgcolor:"#fafafa", border:`1px solid ${PINK}`,
                      color:PINK, fontWeight:600, fontSize:11 }} />
                ))}
              </Box>
            </Box>
            <Box sx={{ position:"relative" }}>
              <Box component="img"
                src="https://images.unsplash.com/photo-1583391733956-6c77a0c4f95f?w=500&q=80"
                alt="About"
                sx={{ width:"100%", borderRadius:3,
                  boxShadow:"0 8px 32px rgba(0,0,0,0.15)", display:"block" }} />
              <Box sx={{ position:"absolute", bottom:-16, right:-16, bgcolor:PINK,
                color:"#fff", p:2, borderRadius:2, textAlign:"center",
                boxShadow:"0 4px 16px rgba(233,30,140,0.4)" }}>
                <Typography sx={{ fontWeight:900, fontSize:22, lineHeight:1 }}>{yearsExp}</Typography>
                <Typography sx={{ fontSize:11, fontWeight:600 }}>Years</Typography>
              </Box>
            </Box>
          </Box>

          {/* Categories Grid */}
          {categories.length > 0 && (
            <Box sx={{ mb:7 }}>
              <Typography sx={{ fontWeight:800, fontSize:{ xs:22, md:28 }, color:MAROON,
                fontFamily:"'Cormorant Garamond', serif", textAlign:"center", mb:1 }}>
                Our Design Categories
              </Typography>
              <Typography sx={{ color:"#888", textAlign:"center", fontSize:13, mb:4 }}>
                {categories.length} categories loaded dynamically from the database
              </Typography>
              <Box sx={{ display:"grid",
                gridTemplateColumns:{ xs:"repeat(2,1fr)", sm:"repeat(3,1fr)",
                  md:"repeat(4,1fr)", lg:"repeat(8,1fr)" }, gap:2 }}>
                {categories.map((cat) => (
                  <Paper key={cat.id} sx={{ p:1.5, textAlign:"center", borderRadius:2.5,
                    border:"1px solid #f0f0f0", cursor:"pointer", transition:"all 0.25s",
                    "&:hover":{ transform:"translateY(-4px)",
                      boxShadow:"0 8px 20px rgba(233,30,140,0.15)", borderColor:PINK } }}>
                    <Box component="img" src={cat.image} alt={cat.title}
                      sx={{ width:54, height:54, objectFit:"cover",
                        borderRadius:"50%", mb:1, border:`2px solid ${PINK}` }}
                      onError={e => e.target.style.display="none"} />
                    <Typography sx={{ fontSize:10, fontWeight:700, color:MAROON, lineHeight:1.3 }}>
                      {cat.title}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            </Box>
          )}

          {/* Values */}
          <Box sx={{ mb:7 }}>
            <Typography sx={{ fontWeight:800, fontSize:{ xs:22, md:28 }, color:MAROON,
              fontFamily:"'Cormorant Garamond', serif", textAlign:"center", mb:4 }}>
              Our Values
            </Typography>
            <Box sx={{ display:"grid",
              gridTemplateColumns:{ xs:"1fr", md:"repeat(3,1fr)" }, gap:3 }}>
              {[
                { emoji:"✨", title:"Quality First",
                  desc:"We use premium quality materials and threads in every design for the best craftsmanship." },
                { emoji:"💖", title:"Customer Satisfaction",
                  desc:"Customer satisfaction is our top priority. Every order receives personal attention." },
                { emoji:"🚀", title:"Fast Delivery",
                  desc:`We deliver within 3–5 days of order confirmation. Currently serving ${citiesServed} cities.` },
              ].map((v, i) => (
                <Paper key={i} sx={{ p:3, borderRadius:3, borderTop:`4px solid ${PINK}`,
                  boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.25s",
                  "&:hover":{ boxShadow:"0 6px 24px rgba(233,30,140,0.12)" } }}>
                  <Typography sx={{ fontSize:32, mb:1.5 }}>{v.emoji}</Typography>
                  <Typography sx={{ fontWeight:700, fontSize:16, color:MAROON, mb:1 }}>{v.title}</Typography>
                  <Typography sx={{ color:"#666", fontSize:14, lineHeight:1.7 }}>{v.desc}</Typography>
                </Paper>
              ))}
            </Box>
          </Box>

          {/* Testimonials */}
          {(loading || testimonials.length > 0) && (
            <Box sx={{ mb:4 }}>
              <Typography sx={{ fontWeight:800, fontSize:{ xs:22, md:28 }, color:MAROON,
                fontFamily:"'Cormorant Garamond', serif", textAlign:"center", mb:1 }}>
                Customer Reviews
              </Typography>
              <Typography sx={{ color:"#888", textAlign:"center", fontSize:13, mb:4 }}>
                {testimonials.length} reviews loaded from the database
              </Typography>
              {loading ? (
                <Box sx={{ display:"grid",
                  gridTemplateColumns:{ xs:"1fr", md:"repeat(3,1fr)" }, gap:3 }}>
                  {[...Array(3)].map((_,i) => (
                    <Paper key={i} sx={{ p:3, borderRadius:3 }}>
                      <Box sx={{ display:"flex", gap:1.5, mb:1.5 }}>
                        <Skeleton variant="circular" width={46} height={46} />
                        <Box sx={{ flex:1 }}>
                          <Skeleton variant="text" width="60%" />
                          <Skeleton variant="text" width="40%" />
                        </Box>
                      </Box>
                      <Skeleton variant="text" /><Skeleton variant="text" />
                    </Paper>
                  ))}
                </Box>
              ) : (
                <Box sx={{ display:"grid",
                  gridTemplateColumns:{ xs:"1fr", md:"repeat(3,1fr)" }, gap:3 }}>
                  {testimonials.map((t, i) => (
                    <TestimonialCard key={t.id||i} {...t} />
                  ))}
                </Box>
              )}
            </Box>
          )}

          {/* Trust badges */}
          <Box sx={{ bgcolor:MAROON, borderRadius:3, p:4, textAlign:"center" }}>
            <Typography sx={{ color:GOLD, fontWeight:800, fontSize:20, mb:3,
              fontFamily:"'Cormorant Garamond', serif" }}>
              Why Choose {siteName.split(" ")[0]}?
            </Typography>
            <Box sx={{ display:"grid",
              gridTemplateColumns:{ xs:"repeat(2,1fr)", md:"repeat(4,1fr)" }, gap:2 }}>
              {[
                { emoji:"🏆", label:"Premium Quality" },
                { emoji:"🚚", label:"Fast Delivery" },
                { emoji:"🔒", label:"Secure Payment" },
                { emoji:"💯", label:"100% Authentic" },
              ].map((b, i) => (
                <Box key={i} sx={{ p:2, bgcolor:"rgba(255,255,255,0.08)",
                  borderRadius:2, border:"1px solid rgba(255,255,255,0.12)" }}>
                  <Typography sx={{ fontSize:28, mb:0.5 }}>{b.emoji}</Typography>
                  <Typography sx={{ color:"#fff", fontSize:13, fontWeight:600 }}>{b.label}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </PageLayout>
  );
};
export default AboutUs;
