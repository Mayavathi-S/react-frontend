import React from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  Link,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";

const doctors = [
  {
    name: "Dr. Ananya Rao",
    specialty: "Cardiologist",
    experience: "12 years of experience",
    image: "photo-1559839734-2b71ea197ec2",
  },
  {
    name: "Dr. S. Priyanka",
    specialty: "Neurologist",
    experience: "10 years of experience",
    image: "photo-1594824476967-48c8b964273f",
  },
  {
    name: "Dr. Karan Kumar",
    specialty: "General Physician",
    experience: "9 years of experience",
    image: "photo-1612349317150-e413f6a5b16d",
  },
  {
    name: "Dr. Meera Sharma",
    specialty: "Pediatrician",
    experience: "11 years of experience",
    image: "photo-1582750433449-648ed127bb54",
  },
  {
    name: "Dr. Arjun Nair",
    specialty: "Orthopedic Surgeon",
    experience: "14 years of experience",
    image: "photo-1622253692010-333f2da6031d",
  },
  {
    name: "Dr. Kavya Menon",
    specialty: "Gynecologist",
    experience: "8 years of experience",
    image: "photo-1551833088-5a6b7b5c3d9a",
  },
];

function Doctors() {
  return (
    <Box sx={{ bgcolor: "#f5f9fc", color: "#263746", minHeight: "100vh" }}>
      <AppBar position="sticky" color="inherit" elevation={1}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: "wrap", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#087cae" }}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h6" fontWeight={800}>Med<Box component="span" sx={{ color: "#16b9a5" }}>Care</Box></Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={{ xs: 0.5, md: 2 }} sx={{ flexWrap: "wrap", justifyContent: "center" }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Doctors", "/doctors"], ["Appointment", "/appointment"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color={label === "Doctors" ? "#087cae" : "#34495e"} sx={{ px: 0.5, fontSize: 14, fontWeight: 600, "&:hover": { color: "#087cae" } }}>{label}</Link>
            ))}
          </Stack>
          <Button variant="contained" href="/login" sx={{ bgcolor: "#087cae", textTransform: "none", "&:hover": { bgcolor: "#16b9a5" } }}>Login / Sign Up</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: 260, background: "linear-gradient(rgba(5,48,76,.84),rgba(5,48,76,.84)), url(https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85) center/cover", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "white", textAlign: "center", px: 2, py: 5 }}>
        <Typography variant="h2" component="h1" fontWeight={800} sx={{ fontSize: { xs: 34, md: 44 } }}>Our Doctors</Typography>
        <Typography sx={{ mt: 1.5, fontSize: { xs: 15, md: 17 } }}>Meet our experienced team of compassionate healthcare professionals</Typography>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h4" component="h2" color="#174b68" fontWeight={750} sx={{ fontSize: { xs: 28, md: 34 } }}>Meet Our Specialists</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>Dedicated experts focused on your health and wellbeing.</Typography>
        </Box>

        <Grid container spacing={3}>
          {doctors.map((doctor) => (
            <Grid item xs={12} sm={6} md={4} key={doctor.name}>
              <Card variant="outlined" sx={{ height: "100%", textAlign: "center", borderColor: "#e7edf0", borderRadius: 2.5, transition: "transform .25s, box-shadow .25s", "&:hover": { transform: "translateY(-5px)", boxShadow: "0 10px 25px rgba(0,0,0,.1)" } }}>
                <CardContent sx={{ p: 3 }}>
                  <Avatar src={`https://images.unsplash.com/${doctor.image}?auto=format&fit=crop&w=320&h=320&q=80`} alt={doctor.name} sx={{ width: 132, height: 132, mx: "auto", mb: 2, border: "4px solid #e5f5fa" }} />
                  <Typography variant="h6" component="h3" fontWeight={750} color="#174b68">{doctor.name}</Typography>
                  <Typography color="#087cae" fontWeight={600} sx={{ mt: 0.5 }}>{doctor.specialty}</Typography>
                  <Stack direction="row" spacing={0.75} justifyContent="center" alignItems="center" sx={{ mt: 1.5, color: "text.secondary" }}>
                    <MedicalServicesOutlinedIcon fontSize="small" />
                    <Typography variant="body2">{doctor.experience}</Typography>
                  </Stack>
                  <Button href="/appointment" variant="outlined" startIcon={<CalendarMonthOutlinedIcon />} sx={{ mt: 2.5, borderColor: "#087cae", color: "#087cae", textTransform: "none", "&:hover": { borderColor: "#16b9a5", color: "#087cae", bgcolor: "#f2fbfc" } }}>Book Appointment</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: "#eaf6fa", textAlign: "center", px: 2, py: 5 }}>
        <Typography variant="h5" component="h2" fontWeight={750} color="#174b68">Need help choosing a specialist?</Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>Our care team can help you find the right department for your needs.</Typography>
        <Button href="/appointment" variant="contained" sx={{ bgcolor: "#087cae", textTransform: "none", px: 3, "&:hover": { bgcolor: "#16b9a5" } }}>Request an Appointment</Button>
      </Box>

      <Box component="footer" sx={{ bgcolor: "#1a3f5a", color: "white", py: 5 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>MedCare Hospital</Typography>
              <Typography color="#b8cdd8" sx={{ mt: 1 }}>Providing trusted healthcare and quality medical services for everyone.</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>Quick Links</Typography>
              <Stack spacing={0.7}>
                <Link href="/" color="#b8cdd8" underline="hover">Home</Link>
                <Link href="/about" color="#b8cdd8" underline="hover">About Us</Link>
                <Link href="/services" color="#b8cdd8" underline="hover">Services</Link>
                <Link href="/doctors" color="#b8cdd8" underline="hover">Doctors</Link>
                <Link href="/appointment" color="#b8cdd8" underline="hover">Appointments</Link>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>Contact Us</Typography>
              <Typography color="#b8cdd8" lineHeight={1.9}>Bengaluru, India<br />+91 98765 43210<br />care@medicare.com</Typography>
            </Grid>
          </Grid>
          <Divider sx={{ borderColor: "#456273", mt: 3, mb: 2 }} />
          <Typography textAlign="center" variant="body2" color="#d1dce2">© 2026 MedCare Hospital. All Rights Reserved.<br /><Link href="/privacy-policy" color="inherit" underline="hover">Privacy Policy</Link>{" | "}<Link href="/terms-and-conditions" color="inherit" underline="hover">Terms &amp; Conditions</Link></Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default Doctors;
