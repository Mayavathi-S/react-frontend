import React from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Grid,
  Link,
  Paper,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

const contactItems = [
  [<LocationOnOutlinedIcon />, "Hospital Address", <>MedCare Hospital,<br />Bengaluru, Karnataka,<br />India.</>],
  [<PhoneOutlinedIcon />, "Phone Number", "+91 98765 43210"],
  [<EmailOutlinedIcon />, "Email Address", "info@medcare.com"],
  [<AccessTimeOutlinedIcon />, "Working Hours", <>Monday – Saturday: 9 AM – 8 PM<br />Sunday: Emergency Services</>],
];

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you for contacting MedCare Hospital. This form is a demo and does not send messages yet.");
    event.currentTarget.reset();
  };

  return (
    <Box sx={{ bgcolor: "#f5f9fc", color: "#263746", minHeight: "100vh" }}>
      <AppBar position="sticky" color="inherit" elevation={1}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: "wrap", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#087cae" }}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h6" fontWeight={800}>Med<Box component="span" sx={{ color: "#16b9a5" }}>Care</Box></Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={{ xs: 0.5, md: 2 }} sx={{ flexWrap: "wrap", justifyContent: "center" }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Doctors", "/#doctors"], ["Appointment", "/appointment"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color={label === "Contact" ? "#087cae" : "#34495e"} sx={{ px: 0.5, fontSize: 14, fontWeight: 600, "&:hover": { color: "#087cae" } }}>{label}</Link>
            ))}
          </Stack>
          <Button variant="contained" href="/login" sx={{ bgcolor: "#087cae", textTransform: "none", "&:hover": { bgcolor: "#16b9a5" } }}>Login / Sign Up</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: 260, background: "linear-gradient(rgba(5,48,76,.85),rgba(5,48,76,.85)), url(https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=85) center/cover", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "white", textAlign: "center", px: 2, py: 5 }}>
        <Typography variant="h2" component="h1" fontWeight={800} sx={{ fontSize: { xs: 34, md: 44 } }}>Contact Us</Typography>
        <Typography sx={{ mt: 1.5, fontSize: { xs: 15, md: 17 } }}>We Are Always Here To Help You</Typography>
      </Box>

      <Container maxWidth="md" sx={{ textAlign: "center", pt: { xs: 5, md: 6 }, pb: 3 }}>
        <Typography variant="h4" component="h2" fontWeight={750} color="#174b68" sx={{ fontSize: { xs: 27, md: 32 } }}>Get In Touch With Us</Typography>
        <Typography color="text.secondary" lineHeight={1.8} sx={{ mt: 1.5 }}>
          Have questions about our healthcare services? Need assistance with appointments or medical information? Contact MedCare Hospital. Our team is always ready to help you with care and support.
        </Typography>
      </Container>

      <Container component="section" maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Grid container spacing={3.5}>
          <Grid item xs={12} md={5}>
            <Paper elevation={0} sx={{ height: "100%", bgcolor: "#087cae", color: "white", p: { xs: 3, sm: 4 }, borderRadius: 2.5 }}>
              <Typography variant="h5" fontWeight={750} sx={{ mb: 1.5 }}>Contact Information</Typography>
              <Typography lineHeight={1.8} sx={{ mb: 3 }}>Feel free to contact us through phone, email or visit our hospital. We are happy to assist you.</Typography>
              <Stack spacing={2.5}>
                {contactItems.map(([icon, title, detail]) => (
                  <Stack key={title} direction="row" spacing={1.5} alignItems="flex-start">
                    <Box sx={{ color: "#a7fff1", mt: 0.2 }}>{icon}</Box>
                    <Box>
                      <Typography fontWeight={700} color="#a7fff1">{title}</Typography>
                      <Typography sx={{ mt: 0.5, lineHeight: 1.8 }}>{detail}</Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={7}>
            <Paper elevation={2} sx={{ height: "100%", p: { xs: 3, sm: 4 }, borderRadius: 2.5 }}>
              <Typography variant="h5" component="h2" color="#174b68" fontWeight={750} sx={{ mb: 2.5 }}>Send Us A Message</Typography>
              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2}>
                  <TextField fullWidth label="Full Name" name="name" placeholder="Enter your full name" autoComplete="name" required />
                  <TextField fullWidth label="Email Address" name="email" type="email" placeholder="Enter your email address" autoComplete="email" required />
                  <TextField fullWidth label="Phone Number" name="phone" type="tel" placeholder="Enter your phone number" autoComplete="tel" inputProps={{ pattern: "[0-9]{10}", maxLength: 10 }} required />
                  <TextField fullWidth label="Subject" name="subject" placeholder="Enter subject" required />
                  <TextField fullWidth label="Your Message" name="message" multiline minRows={4} placeholder="Write your message here..." required />
                  <Button type="submit" variant="contained" sx={{ alignSelf: "flex-start", px: 4, py: 1.3, bgcolor: "#087cae", textTransform: "none", fontWeight: 700, "&:hover": { bgcolor: "#16a7a0" } }}>Send Message</Button>
                </Stack>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Box component="section" sx={{ bgcolor: "#eaf6fa", textAlign: "center", py: { xs: 5, md: 6 }, px: 2 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" color="#174b68" fontWeight={750} sx={{ fontSize: { xs: 27, md: 32 } }}>Find Our Hospital</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, mb: 3 }}>Visit MedCare Hospital for quality healthcare and professional medical services.</Typography>
          <Box sx={{ width: "100%", height: { xs: 270, md: 350 }, borderRadius: 2.5, overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,.08)" }}>
            <Box component="iframe" title="Map showing MedCare Hospital in Bengaluru" src="https://www.google.com/maps?q=Bengaluru,Karnataka,India&output=embed" loading="lazy" sx={{ width: "100%", height: "100%", border: 0 }} />
          </Box>
        </Container>
      </Box>

      <Box component="footer" sx={{ bgcolor: "#12374c", color: "white", py: 5, px: { xs: 3, md: "7%" } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>MedCare Hospital</Typography>
              <Typography color="#d1dce2" lineHeight={2}>Providing trusted healthcare services with compassion and care.</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>Quick Links</Typography>
              <Stack spacing={0.7}>
                <Link href="/" color="white" underline="hover">Home</Link>
                <Link href="/about" color="white" underline="hover">About Us</Link>
                <Link href="/services" color="white" underline="hover">Services</Link>
                <Link href="/#doctors" color="white" underline="hover">Doctors</Link>
                <Link href="/appointment" color="white" underline="hover">Appointment</Link>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" color="#36c9bd" fontWeight={700} mb={1.5}>Contact Us</Typography>
              <Typography color="#d1dce2" lineHeight={2}>Bengaluru, India<br />+91 98765 43210<br />info@medcare.com</Typography>
            </Grid>
          </Grid>
          <Box sx={{ textAlign: "center", borderTop: "1px solid #456273", mt: 3, pt: 2 }}>
            <Typography variant="body2" color="#d1dce2">© 2026 MedCare Hospital. All Rights Reserved.</Typography>
            <Typography variant="body2" mt={1}>
              <Link href="/privacy-policy" color="#d1dce2" underline="hover">Privacy Policy</Link>{" | "}
              <Link href="/terms-and-conditions" color="#d1dce2" underline="hover">Terms &amp; Conditions</Link>
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default Contact;
