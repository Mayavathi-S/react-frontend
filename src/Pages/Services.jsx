import React from "react";
import {
  AppBar,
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
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import ChildCareOutlinedIcon from "@mui/icons-material/ChildCareOutlined";
import EmergencyOutlinedIcon from "@mui/icons-material/EmergencyOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import MedicationOutlinedIcon from "@mui/icons-material/MedicationOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import AirportShuttleOutlinedIcon from "@mui/icons-material/AirportShuttleOutlined";

const services = [
  [<FavoriteBorderIcon />, "Cardiology", "Complete heart care, ECG, cardiac screening, heart disease diagnosis and specialized treatment."],
  [<PsychologyOutlinedIcon />, "Neurology", "Diagnosis and treatment of brain disorders, nerve problems, migraines and neurological conditions."],
  [<AccessibilityNewIcon />, "Orthopedics", "Treatment for bone fractures, joint pain, arthritis, sports injuries and muscle disorders."],
  [<ChildCareOutlinedIcon />, "Pediatrics", "Specialized medical care for newborn babies, children, vaccinations and child health checkups."],
  [<MedicalServicesOutlinedIcon />, "General Medicine", "General consultations, fever treatment, diabetes management and routine health checkups."],
  [<FavoriteBorderIcon />, "Gynecology", "Women's healthcare, pregnancy consultation, maternity care and reproductive health services."],
  [<EmergencyOutlinedIcon />, "Emergency Services", "24-hour emergency medical assistance, urgent care and immediate patient support."],
  [<BiotechOutlinedIcon />, "Laboratory Services", "Blood tests, urine tests, diagnostic testing and laboratory investigation services."],
  [<MedicationOutlinedIcon />, "Pharmacy", "Availability of prescribed medicines, pharmaceutical support and medication guidance."],
];

const facilities = [
  [<MonitorHeartOutlinedIcon />, "ICU", "Intensive care facilities for critical patients."],
  [<BiotechOutlinedIcon />, "X-Ray", "Medical imaging for accurate diagnosis."],
  [<BedOutlinedIcon />, "Patient Rooms", "Comfortable and hygienic patient accommodation."],
  [<AirportShuttleOutlinedIcon />, "Ambulance", "Emergency patient transportation support."],
];

function Services() {
  return (
    <Box sx={{ bgcolor: "#f5f9fc", color: "#263746", minHeight: "100vh", animation: "servicesFade 1.2s ease-in-out" }}>
      <AppBar position="sticky" color="inherit" elevation={1}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: "wrap", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#087cae" }}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h6" fontWeight={800}>Med<Box component="span" sx={{ color: "#16b9a5" }}>Care</Box></Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={{ xs: 0.5, md: 2 }} sx={{ flexWrap: "wrap", justifyContent: "center" }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Doctors", "/doctors"], ["Appointment", "/appointment"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color={label === "Services" ? "#087cae" : "text.primary"} sx={{ px: 0.5, fontSize: 14, fontWeight: 600, "&:hover": { color: "#087cae" } }}>{label}</Link>
            ))}
          </Stack>
          <Button variant="contained" href="/login" sx={{ bgcolor: "#087cae", textTransform: "none", "&:hover": { bgcolor: "#16b9a5" } }}>Login / Sign Up</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: 260, background: "linear-gradient(rgba(5,48,76,.85),rgba(5,48,76,.85)), url(https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85) center/cover", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white", textAlign: "center", px: 2, py: 5 }}>
        <Typography variant="h2" component="h1" fontWeight={800} sx={{ fontSize: { xs: 34, md: 44 } }}>Our Medical Services</Typography>
        <Typography sx={{ mt: 1.5, fontSize: { xs: 15, md: 17 } }}>Comprehensive Healthcare Services for Every Patient</Typography>
      </Box>

      <Container sx={{ pt: { xs: 5, md: 7 }, pb: 2, textAlign: "center" }}>
        <Typography variant="h4" component="h2" fontWeight={750} color="#174b68" sx={{ fontSize: { xs: 27, md: 32 } }}>Healthcare Services Under One Roof</Typography>
        <Typography color="text.secondary" lineHeight={1.8} maxWidth={800} mx="auto" sx={{ mt: 1.5 }}>
          At MedCare Hospital, we provide comprehensive medical services with experienced specialists and advanced healthcare facilities. Our goal is to deliver safe, reliable and quality treatment for every patient.
        </Typography>
      </Container>

      <Container component="section" maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Grid container spacing={3}>
          {services.map(([icon, title, description]) => (
            <Grid item xs={12} sm={6} md={4} key={title}>
              <Card variant="outlined" sx={{ height: "100%", borderRadius: 2, borderColor: "#edf1f3", transition: "transform .25s, box-shadow .25s, border-color .25s", "&:hover": { transform: "translateY(-5px)", borderColor: "#16b9a5", boxShadow: "0 8px 24px rgba(0,0,0,.09)" } }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ width: 64, height: 64, bgcolor: "#e5f5fa", color: "#087cae", borderRadius: "50%", display: "grid", placeItems: "center", "& svg": { fontSize: 32 } }}>{icon}</Box>
                  <Typography variant="h6" fontWeight={700} color="#087cae" sx={{ mt: 2, mb: 1 }}>{title}</Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box component="section" sx={{ bgcolor: "#eaf6fa", py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" textAlign="center" color="#174b68" fontWeight={750} sx={{ mb: 4, fontSize: { xs: 28, md: 32 } }}>Our Hospital Facilities</Typography>
          <Grid container spacing={2.5}>
            {facilities.map(([icon, title, description]) => (
              <Grid item xs={12} sm={6} md={3} key={title}>
                <Card sx={{ height: "100%", textAlign: "center", borderRadius: 2 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ color: "#087cae", "& svg": { fontSize: 38 } }}>{icon}</Box>
                    <Typography variant="h6" color="#087cae" fontWeight={700} sx={{ mt: 1 }}>{title}</Typography>
                    <Typography variant="body2" color="text.secondary" lineHeight={1.6} sx={{ mt: 1 }}>{description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: "#087cae", color: "white", textAlign: "center", px: 2, py: 6 }}>
        <Typography variant="h4" component="h2" fontWeight={750} sx={{ fontSize: { xs: 27, md: 32 } }}>Book Your Medical Appointment</Typography>
        <Typography sx={{ mt: 1.5, mb: 3 }}>Get expert medical consultation from our experienced healthcare professionals.</Typography>
        <Button href="/appointment" variant="contained" sx={{ bgcolor: "white", color: "#087cae", px: 3, py: 1.3, fontWeight: 700, textTransform: "none", "&:hover": { bgcolor: "#eaf6fa" } }}>Book Appointment →</Button>
      </Box>

      <Box component="footer" id="contact" sx={{ bgcolor: "#1a3f5a", color: "white", py: 5, px: { xs: 3, md: "7%" }, animation: "footerSlideUp 1.2s ease both" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>MedCare Hospital</Typography>
              <Typography color="#b8cdd8" lineHeight={1.9}>Providing trusted healthcare and quality medical services for everyone.</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>Quick Links</Typography>
              <Stack spacing={0.7}>
                <Link href="/" color="#b8cdd8" underline="hover">Home</Link>
                <Link href="/about" color="#b8cdd8" underline="hover">About Us</Link>
                <Link href="/services" color="#b8cdd8" underline="hover">Services</Link>
                <Link href="/doctors" color="#b8cdd8" underline="hover">Doctors</Link>
                <Link href="/appointment" color="#b8cdd8" underline="hover">Appointment</Link>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>Contact Us</Typography>
              <Typography color="#b8cdd8" lineHeight={1.9}>Bengaluru, India<br />+91 98765 43210<br />care@medicare.com</Typography>
            </Grid>
          </Grid>
          <Divider sx={{ borderColor: "#456273", mt: 3, mb: 2 }} />
          <Typography textAlign="center" variant="body2" color="#d1dce2">
            © 2026 MedCare Hospital. All Rights Reserved.<br />
            <Link href="/privacy-policy" color="inherit" underline="hover">Privacy Policy</Link>{" | "}<Link href="/terms-and-conditions" color="inherit" underline="hover">Terms &amp; Conditions</Link>
          </Typography>
        </Container>
      </Box>

      <style>{`
        @keyframes servicesFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes footerSlideUp { from { opacity: 0; transform: translateY(35px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
      `}</style>
    </Box>
  );
}

export default Services;
