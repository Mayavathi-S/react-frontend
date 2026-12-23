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

function ForgotPassword() {
  const handleReset = (event) => {
    event.preventDefault();
    alert("Password recovery demonstration only. Connect an email service and secure backend to send a reset link.");
  };

  return (
    <Box sx={{ bgcolor: "#f5f9fc", color: "#263746", minHeight: "100vh", animation: "pageAppear 1s ease" }}>
      <AppBar position="static" color="inherit" elevation={1}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: "wrap", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#087cae" }}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h6" fontWeight={800}>Med<Box component="span" sx={{ color: "#16b9a5" }}>Care</Box></Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={{ xs: 0.5, md: 2 }} sx={{ flexWrap: "wrap", justifyContent: "center" }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "/#services"], ["Doctors", "/#doctors"], ["Appointment", "/appointment"], ["Contact", "/#contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color="text.primary" sx={{ px: 0.5, fontSize: 13, transition: "color .3s", "&:hover": { color: "#16b9a5" } }}>{label}</Link>
            ))}
          </Stack>
          <Button variant="contained" href="/login" sx={{ bgcolor: "#087cae", textTransform: "none", "&:hover": { bgcolor: "#16b9a5" } }}>Login / Sign Up</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: 190, background: "linear-gradient(rgba(5,48,76,.85),rgba(5,48,76,.85)), url('/hmimage.jpeg') center/cover", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "white", textAlign: "center", px: 2, py: 4, animation: "bannerZoom 1.2s ease" }}>
        <Typography variant="h3" component="h1" fontWeight="bold" sx={{ fontSize: { xs: 30, sm: 36 }, animation: "titleReveal 1s ease .2s both" }}>Forgot Password</Typography>
        <Typography sx={{ mt: 1 }}>Recover Your MedCare Patient Account</Typography>
      </Box>

      <Container component="section" maxWidth="md" sx={{ py: 5, textAlign: "center" }}>
        <Typography variant="h4" component="h2" fontWeight="bold" color="#174b68" sx={{ fontSize: { xs: 26, sm: 32 } }}>Welcome to MedCare Hospital</Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>Recover access to your healthcare account securely.</Typography>

        <Paper sx={{ maxWidth: 650, mx: "auto", p: { xs: 2.5, sm: 4 }, borderRadius: 2, borderTop: "3px solid #16b9a5", boxShadow: "0 3px 12px rgba(0,0,0,.07)", textAlign: "left", transition: "box-shadow .3s, transform .3s", animation: "cardReveal 1s ease", "&:hover": { transform: "translateY(-3px)", boxShadow: "0 12px 28px rgba(8,124,174,.15)" } }}>
          <Typography variant="h5" color="#087cae" fontWeight="bold">Forgot Password?</Typography>
          <Typography color="text.secondary" variant="body2" lineHeight={1.7} sx={{ mt: 1, mb: 3 }}>
            Forgot your password? Enter your registered email address to request password recovery instructions.
          </Typography>

          <Box component="form" onSubmit={handleReset}>
            <TextField fullWidth label="Registered Email Address" name="email" type="email" placeholder="Enter your registered email" autoComplete="email" required />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 2.5, py: 1.4, bgcolor: "#087cae", fontWeight: "bold", transition: "all .3s", "&:hover": { bgcolor: "#16b9a5", transform: "scale(1.02)" }, "&:active": { transform: "scale(.98)" } }}>Reset Password</Button>
          </Box>

          <Stack spacing={0.5} alignItems="center" sx={{ mt: 2.5 }}>
            <Typography variant="body2" color="text.secondary">Remember your password? <Link href="/login" underline="hover" fontWeight="bold">Back to Login</Link></Typography>
            <Typography variant="body2" color="text.secondary">New patient? <Link href="/signup" underline="hover" fontWeight="bold">Create Account</Link></Typography>
          </Stack>
        </Paper>
      </Container>

      <Box sx={{ bgcolor: "#eaf8fb", py: 4, px: 2, textAlign: "center" }}>
        <Typography variant="h5" component="h2" fontWeight="bold" color="#174b68" sx={{ mb: 1.5 }}>Your Health Information Is Important to Us</Typography>
        <Typography color="text.secondary" maxWidth={750} mx="auto" lineHeight={1.8}>
          MedCare Hospital values patient privacy and information security. We aim to provide a safe and convenient experience for managing your healthcare account, appointments and patient information.
        </Typography>
      </Box>

      <Box component="footer" sx={{ bgcolor: "#12374c", color: "white", py: 4, px: { xs: 3, md: "5.5%" }, animation: "footerReveal 1.2s ease" }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" color="#16b9a5" mb={1.5}>MedCare Hospital</Typography>
            <Typography variant="body2" lineHeight={2}>Providing trusted healthcare services with compassion and care.</Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="#16b9a5" mb={1.5}>Quick Links</Typography>
            <Stack spacing={0.7}>
              <Link href="/" color="white" underline="hover">Home</Link>
              <Link href="/about" color="white" underline="hover">About Us</Link>
              <Link href="/#services" color="white" underline="hover">Services</Link>
              <Link href="/#doctors" color="white" underline="hover">Doctors</Link>
              <Link href="/appointment" color="white" underline="hover">Appointment</Link>
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="#16b9a5" mb={1.5}>Contact Information</Typography>
            <Typography variant="body2" lineHeight={2}>Bengaluru, India<br />+91 98765 43210<br />info@medcare.com</Typography>
          </Grid>
        </Grid>
        <Box sx={{ borderTop: "1px solid #456273", mt: 3, pt: 2, textAlign: "center" }}>
          <Typography variant="body2">© 2026 MedCare Hospital. All Rights Reserved.</Typography>
          <Typography variant="body2" mt={1}>
            <Link href="/privacy-policy" color="white" underline="hover">Privacy Policy</Link>
            {" | "}
            <Link href="/terms-and-conditions" color="white" underline="hover">Terms &amp; Conditions</Link>
          </Typography>
        </Box>
      </Box>

      <style>{`
        @keyframes pageAppear { from { opacity: 0; } to { opacity: 1; } }
        @keyframes bannerZoom { from { opacity: .5; } to { opacity: 1; } }
        @keyframes titleReveal { from { transform: translateY(-25px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes cardReveal { from { transform: translateY(25px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes footerReveal { from { opacity: 0; transform: translateY(25px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }
      `}</style>
    </Box>
  );
}

export default ForgotPassword;
