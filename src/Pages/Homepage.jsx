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
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import ChildCareOutlinedIcon from "@mui/icons-material/ChildCareOutlined";
import EmergencyOutlinedIcon from "@mui/icons-material/EmergencyOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";

const appointmentHref = "/appointment";

const services = [
  { icon: <FavoriteBorderIcon />, title: "Cardiology", description: "Advanced diagnosis and treatment for heart-related diseases." },
  { icon: <PsychologyOutlinedIcon />, title: "Neurology", description: "Specialized care for brain and nervous system disorders." },
  { icon: <AccessibilityNewIcon />, title: "Orthopedics", description: "Treatment for bone, joint and muscle problems." },
  { icon: <ChildCareOutlinedIcon />, title: "Pediatrics", description: "Complete healthcare services for children and infants." },
  { icon: <MedicalServicesOutlinedIcon />, title: "General Medicine", description: "Medical consultation and general health checkups." },
  { icon: <EmergencyOutlinedIcon />, title: "Emergency Care", description: "Immediate medical assistance for critical conditions." },
];

const doctors = [
  ["Dr. Ananya Rao", "Cardiologist", "photo-1612349317150-e413f6a5b16d"],
  ["Dr. S. Priyanka", "Neurologist", "photo-1559839734-2b71ea197ec2"],
  ["Dr. Karan Kumar", "General Physician", "photo-1622253692010-333f2da6031d"],
];

function SectionHeading({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: "center", mb: 4 }}>
      <Typography variant="h4" component="h2" fontWeight={750} color="#1a3f5a">
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>{subtitle}</Typography>
    </Box>
  );
}

export default function Homepage() {
  return (
    <Box sx={{ color: "#333", bgcolor: "#fff", minHeight: "100vh" }}>
      <AppBar position="sticky" color="inherit" elevation={1} sx={{ borderBottom: "1px solid #edf1f3" }}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: { xs: "wrap", md: "nowrap" }, py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#0a7aa8" }}>
            <LocalHospitalOutlinedIcon />
            <Typography variant="h6" fontWeight={800}>MediCare</Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={2.5} sx={{ display: { xs: "none", md: "flex" } }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "#services"], ["Doctors", "#doctors"], ["Appointment", appointmentHref], ["Contact", "#contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color="text.primary" variant="body2" sx={{ "&:hover": { color: "#0a7aa8" } }}>{label}</Link>
            ))}
          </Stack>
          <Button href="/loginA.html" variant="contained" sx={{ bgcolor: "#0a7aa8", textTransform: "none", borderRadius: 1.25, whiteSpace: "nowrap", "&:hover": { bgcolor: "#08688f" } }}>
            Login / Sign Up
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ color: "white", background: "linear-gradient(90deg, #1a3f5a, #3a6a85, #a8bcc8)", py: { xs: 8, md: 11 }, minHeight: 350, display: "flex", alignItems: "center" }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 560 }}>
            <Typography variant="h1" fontWeight={800} lineHeight={1.2} sx={{ fontSize: { xs: 32, md: 42 } }}>Your Health Is Our First Priority</Typography>
            <Typography sx={{ mt: 2, mb: 3, lineHeight: 1.7, color: "#f0f5f7" }}>
              Welcome to MediCare Hospital. We provide quality healthcare services with experienced doctors, modern technology and compassionate care.
            </Typography>
            <Button href={appointmentHref} variant="contained" size="large" sx={{ bgcolor: "#00b894", textTransform: "none", fontWeight: 700, px: 3, py: 1.4, "&:hover": { bgcolor: "#009b7d" } }}>
              Book an Appointment
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={2.5}>
          {[
            ["🚑", "24/7 Emergency", "Emergency medical support anytime."],
            ["👨‍⚕️", "Expert Doctors", "Experienced and qualified specialists."],
            ["🏥", "Modern Facilities", "Advanced medical equipment and care."],
          ].map(([icon, title, description]) => (
            <Grid item xs={12} md={4} key={title}>
              <Card elevation={2} sx={{ height: "100%", textAlign: "center", borderRadius: 2 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography fontSize={28} aria-hidden="true">{icon}</Typography>
                  <Typography fontWeight={750} color="#1a3f5a" sx={{ mt: 1 }}>{title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box component="section" id="services" sx={{ py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <SectionHeading title="Our Medical Services" subtitle="Complete healthcare services under one roof" />
          <Grid container spacing={2.5}>
            {services.map(({ icon, title, description }) => (
              <Grid item xs={12} sm={6} md={4} key={title}>
                <Card variant="outlined" sx={{ height: "100%", borderColor: "#eee", borderRadius: 2, boxShadow: "0 2px 8px #eee", transition: "transform .2s, box-shadow .2s", "&:hover": { transform: "translateY(-4px)", boxShadow: 4 } }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ color: "#0a7aa8", "& svg": { fontSize: 32 } }}>{icon}</Box>
                    <Typography variant="h6" fontWeight={700} color="#0a7aa8" sx={{ mt: 1 }}>{title}</Typography>
                    <Typography color="text.secondary" variant="body2" lineHeight={1.7} sx={{ mt: 1 }}>{description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box component="section" id="about" sx={{ bgcolor: "#eaf4f8", py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box component="img" src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800" alt="MediCare Hospital" sx={{ width: "100%", height: { xs: 250, md: 320 }, objectFit: "cover", borderRadius: 2.5 }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" component="h2" fontWeight={750} color="#1a3f5a">About MediCare Hospital</Typography>
              <Typography color="text.secondary" lineHeight={1.8} sx={{ mt: 2 }}>MediCare Hospital is committed to delivering reliable and quality healthcare services. Our hospital combines skilled medical professionals, modern facilities and patient-focused care.</Typography>
              <Typography color="text.secondary" lineHeight={1.8} sx={{ mt: 1 }}>Our mission is to make healthcare accessible, safe and comfortable for every patient.</Typography>
              <Button href="/about" variant="contained" sx={{ mt: 2, bgcolor: "#0a7aa8", textTransform: "none" }}>Learn More</Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box component="section" id="doctors" sx={{ py: { xs: 6, md: 7 } }}>
        <Container maxWidth="lg">
          <SectionHeading title="Meet Our Specialists" subtitle="Experienced doctors for better healthcare" />
          <Grid container spacing={2.5} justifyContent="center">
            {doctors.map(([name, specialty, image]) => (
              <Grid item xs={12} sm={6} md={4} key={name}>
                <Card variant="outlined" sx={{ height: "100%", textAlign: "center", borderColor: "#eee", borderRadius: 2, boxShadow: "0 2px 8px #eee", p: 2 }}>
                  <Avatar src={`https://images.unsplash.com/${image}?w=300`} alt={name} sx={{ width: 120, height: 120, mx: "auto", my: 1 }} />
                  <CardContent>
                    <Typography variant="h6" component="h3" fontWeight={700}>{name}</Typography>
                    <Typography color="#0a7aa8">{specialty}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box component="section" sx={{ bgcolor: "#0a7aa8", color: "white", textAlign: "center", py: 6, px: 2 }}>
        <Typography variant="h4" component="h2" fontWeight={750}>Need Medical Assistance?</Typography>
        <Typography sx={{ mt: 1.5, mb: 3 }}>Schedule your appointment with our expert doctors today.</Typography>
        <Button href={appointmentHref} variant="contained" sx={{ bgcolor: "white", color: "#0a7aa8", px: 3, py: 1.2, textTransform: "none", fontWeight: 700, "&:hover": { bgcolor: "#edf6f8" } }}>Book Your Appointment</Button>
      </Box>

      <Box component="footer" id="contact" sx={{ bgcolor: "#1a3f5a", color: "white", py: 5 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight={750}>MediCare Hospital</Typography>
              <Typography color="#b8cdd8" sx={{ mt: 1 }}>Providing trusted healthcare and quality medical services for everyone.</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>Quick Links</Typography>
              <Stack spacing={0.7}>
                {[["Home", "/"], ["About Us", "/about"], ["Services", "#services"], ["Doctors", "#doctors"], ["Appointments", appointmentHref]].map(([label, href]) => <Link key={label} href={href} color="#b8cdd8" underline="hover">{label}</Link>)}
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>Contact Us</Typography>
              <Typography color="#b8cdd8" lineHeight={1.9}>📍 Bengaluru, India<br />📞 +91 98765 43210<br />✉️ care@medicare.com</Typography>
            </Grid>
          </Grid>
          <Divider sx={{ borderColor: "#456477", my: 3 }} />
          <Typography textAlign="center" variant="body2" color="#b8cdd8">© 2026 MediCare Hospital. All Rights Reserved.<br /><Link href="/privacy-policy" color="inherit" underline="hover">Privacy Policy</Link> · <Link href="/terms-and-conditions" color="inherit" underline="hover">Terms &amp; Conditions</Link></Typography>
        </Container>
      </Box>
    </Box>
  );
}
