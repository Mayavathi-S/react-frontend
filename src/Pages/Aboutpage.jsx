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
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

const appointmentHref = "/appointment";

const stats = [
  ["15+", "Years of Experience"],
  ["50+", "Expert Doctors"],
  ["20K+", "Happy Patients"],
  ["24/7", "Emergency Services"],
];

const missionCards = [
  {
    icon: <TrackChangesOutlinedIcon />,
    title: "Our Mission",
    description: "To provide accessible, affordable and quality healthcare services to every individual with compassion and dedication.",
  },
  {
    icon: <VisibilityOutlinedIcon />,
    title: "Our Vision",
    description: "To become a trusted healthcare institution recognized for medical excellence, innovation and patient satisfaction.",
  },
  {
    icon: <FavoriteBorderIcon />,
    title: "Our Values",
    description: "We believe in honesty, respect, teamwork, responsibility and compassionate patient care.",
  },
];

const reasons = [
  [<PeopleAltOutlinedIcon />, "Experienced Specialists", "Our skilled doctors provide professional medical consultation and treatment."],
  [<MedicalServicesOutlinedIcon />, "Modern Facilities", "We use modern medical equipment and advanced healthcare technology."],
  [<FavoriteBorderIcon />, "Patient-Centred Care", "Every patient receives personal attention and compassionate support."],
  [<AccessTimeOutlinedIcon />, "24/7 Emergency Support", "Our emergency services are available to provide medical assistance anytime."],
];

function SectionHeading({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: "center", mb: 4 }}>
      <Typography variant="h4" component="h2" fontWeight={750} color="#07536f">{title}</Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>{subtitle}</Typography>
    </Box>
  );
}

export default function Aboutpage() {
  return (
    <Box sx={{ bgcolor: "#f7fbfd", color: "#263746", minHeight: "100vh" }}>
      <AppBar position="sticky" color="inherit" elevation={1} sx={{ borderBottom: "1px solid #edf1f3" }}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: { xs: "wrap", md: "nowrap" }, py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#087fa5" }}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h6" fontWeight={800}>MediCare</Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={2.5} sx={{ display: { xs: "none", md: "flex" } }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "/#services"], ["Doctors", "/#doctors"], ["Appointment", appointmentHref], ["Contact", "/#contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color={label === "About Us" ? "#087fa5" : "text.primary"} variant="body2" sx={{ fontWeight: 600 }}>{label}</Link>
            ))}
          </Stack>
          <Button href="/loginA.html" variant="contained" sx={{ bgcolor: "#087fa5", textTransform: "none", "&:hover": { bgcolor: "#066b8b" } }}>Login / Sign Up</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ background: "linear-gradient(rgba(4,48,70,.82),rgba(4,48,70,.75)), url(https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1500) center/cover", py: { xs: 8, md: 10 }, color: "white", textAlign: "center" }}>
        <Typography variant="h2" component="h1" fontWeight={800} sx={{ fontSize: { xs: 36, md: 44 } }}>About Us</Typography>
        <Typography sx={{ mt: 1 }}>Home / About Us</Typography>
      </Box>

      <Box component="section" sx={{ bgcolor: "white", py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 6 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box component="img" src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900" alt="Medical team caring for a patient" sx={{ width: "100%", height: { xs: 260, md: 350 }, objectFit: "cover", borderRadius: 3 }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" component="h2" fontWeight={750} color="#07536f">Welcome to MediCare Hospital</Typography>
              <Typography color="text.secondary" lineHeight={1.9} sx={{ mt: 2 }}>MediCare Hospital is dedicated to providing high-quality healthcare services with compassion, commitment and professionalism.</Typography>
              <Typography color="text.secondary" lineHeight={1.9} sx={{ mt: 1.5 }}>We believe that every patient deserves personalized attention, accurate diagnosis and effective treatment. Our hospital provides modern medical facilities supported by experienced healthcare professionals.</Typography>
              <Typography color="text.secondary" lineHeight={1.9} sx={{ mt: 1.5 }}>Our goal is to create a safe and comfortable environment where patients receive the best possible care.</Typography>
              <Button href="/#services" variant="contained" sx={{ mt: 2, bgcolor: "#087fa5", textTransform: "none" }}>Explore Our Services</Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: "#eaf6f8", py: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={2}>
            {stats.map(([value, label]) => (
              <Grid item xs={6} md={3} key={label}>
                <Box sx={{ textAlign: "center", p: 2 }}>
                  <Typography variant="h4" fontWeight={800} color="#087fa5">{value}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>{label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <SectionHeading title="Our Mission, Vision & Values" subtitle="Our commitment towards better healthcare" />
          <Grid container spacing={3}>
            {missionCards.map(({ icon, title, description }) => (
              <Grid item xs={12} md={4} key={title}>
                <Card sx={{ height: "100%", textAlign: "center", p: 2, borderRadius: 2, borderBottom: "3px solid #00b894", boxShadow: "0 3px 12px rgba(0,0,0,.06)" }}>
                  <CardContent>
                    <Box sx={{ color: "#087fa5", "& svg": { fontSize: 40 } }}>{icon}</Box>
                    <Typography variant="h6" fontWeight={700} color="#087fa5" sx={{ my: 1.5 }}>{title}</Typography>
                    <Typography variant="body2" color="text.secondary" lineHeight={1.8}>{description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box component="section" sx={{ bgcolor: "#eaf6f8", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <SectionHeading title="Why Choose MediCare?" subtitle="Making your healthcare experience better" />
          <Grid container spacing={2.5}>
            {reasons.map(([icon, title, description]) => (
              <Grid item xs={12} md={6} key={title}>
                <Card sx={{ height: "100%", borderRadius: 2 }}>
                  <CardContent sx={{ display: "flex", alignItems: "flex-start", gap: 2, p: 3 }}>
                    <Box sx={{ color: "#087fa5", "& svg": { fontSize: 32 } }}>{icon}</Box>
                    <Box>
                      <Typography variant="h6" fontWeight={700} color="#087fa5">{title}</Typography>
                      <Typography variant="body2" color="text.secondary" lineHeight={1.7} sx={{ mt: 0.5 }}>{description}</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ background: "linear-gradient(90deg,#087fa5,#00a99b)", color: "white", textAlign: "center", py: 6, px: 2 }}>
        <Typography variant="h4" component="h2" fontWeight={750}>Your Health Is Our Priority</Typography>
        <Typography sx={{ mt: 1.5, mb: 3 }}>Take the first step towards better health. Book your consultation with our doctors today.</Typography>
        <Button href={appointmentHref} variant="contained" sx={{ bgcolor: "white", color: "#087fa5", px: 3, py: 1.2, fontWeight: 700, textTransform: "none", "&:hover": { bgcolor: "#edf6f8" } }}>Book An Appointment →</Button>
      </Box>

      <Box component="footer" id="contact" sx={{ bgcolor: "#07394e", color: "white", py: 5 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight={750}>MediCare Hospital</Typography>
              <Typography color="#c5d7df" lineHeight={1.8} sx={{ mt: 1 }}>Your trusted healthcare partner. We provide quality medical services with care and compassion.</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>Quick Links</Typography>
              <Stack spacing={0.7}>
                {[["Home", "/"], ["About Us", "/about"], ["Services", "/#services"], ["Doctors", "/#doctors"], ["Appointment", appointmentHref]].map(([label, href]) => <Link key={label} href={href} color="#c5d7df" underline="hover">{label}</Link>)}
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>Contact Information</Typography>
              <Typography color="#c5d7df" lineHeight={2}>Bengaluru, India<br />+91 98765 43210<br />care@medicare.com</Typography>
            </Grid>
          </Grid>
          <Divider sx={{ borderColor: "#426071", my: 3 }} />
          <Typography textAlign="center" variant="body2" color="#c5d7df">© 2026 MediCare Hospital. All Rights Reserved.<br /><br /><Link href="/privacy.html" color="inherit" underline="hover">Privacy Policy</Link> | <Link href="/terms.html" color="inherit" underline="hover">Terms &amp; Conditions</Link></Typography>
        </Container>
      </Box>
    </Box>
  );
}
