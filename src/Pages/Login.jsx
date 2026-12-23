import React from "react";
import {
  AppBar,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Grid,
  Link,
  Paper,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";

function Login() {
  const handleLogin = (event) => {
    event.preventDefault();
    alert("Login demonstration only. A secure authentication system is required.");
  };

  return (
    <Box sx={{ bgcolor: "#f5f9fc", color: "#263746", minHeight: "100vh", animation: "pageFade 1.2s ease-in-out" }}>
      <AppBar position="static" color="inherit" elevation={1}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: "wrap", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#087cae" }}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h6" fontWeight={800}>Med<Box component="span" sx={{ color: "#16b9a5" }}>Care</Box></Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={{ xs: 0.5, md: 2 }} sx={{ flexWrap: "wrap", justifyContent: "center" }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "/#services"], ["Doctors", "/#doctors"], ["Appointment", "/appointment"], ["Contact", "/#contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color="text.primary" sx={{ px: 0.5, fontSize: 13, "&:hover": { color: "#087cae" } }}>{label}</Link>
            ))}
          </Stack>
          <Button variant="contained" href="/login" sx={{ bgcolor: "#087cae", textTransform: "none", "&:hover": { bgcolor: "#16b9a5" } }}>Login / Sign Up</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: 190, background: "linear-gradient(rgba(5,48,76,.85),rgba(5,48,76,.85)), url('/hmimage.jpeg') center/cover", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "white", textAlign: "center", px: 2, py: 4 }}>
        <Typography variant="h3" component="h1" fontWeight="bold" sx={{ fontSize: { xs: 32, sm: 38 } }}>Patient Login</Typography>
        <Typography sx={{ mt: 1 }}>Login to Access Your MedCare Account</Typography>
      </Box>

      <Container component="section" maxWidth="md" sx={{ py: 5, textAlign: "center" }}>
        <Typography variant="h4" component="h2" fontWeight="bold" color="#174b68" sx={{ fontSize: { xs: 27, sm: 32 } }}>Welcome to MedCare Hospital</Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>Access your healthcare account and manage your medical appointments easily.</Typography>

        <Paper component="section" elevation={2} sx={{ maxWidth: 650, mx: "auto", p: { xs: 2.5, sm: 4 }, textAlign: "left", borderRadius: 2, borderTop: "3px solid #16b9a5" }}>
          <Typography variant="h5" color="#087cae" fontWeight="bold">Patient Login</Typography>
          <Typography color="text.secondary" variant="body2" sx={{ mt: 1, mb: 3 }}>Login to access your patient account and healthcare services.</Typography>

          <Box component="form" onSubmit={handleLogin}>
            <TextField fullWidth label="Email Address" name="email" type="email" placeholder="Enter your email" autoComplete="email" required margin="normal" />
            <TextField fullWidth label="Password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" required margin="normal" />

            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} sx={{ mt: 1, mb: 2 }}>
              <FormControlLabel control={<Checkbox size="small" />} label={<Typography variant="body2">Remember Me</Typography>} />
              <Link href="/forgot-password" underline="hover" fontWeight={700} variant="body2">Forgot Password?</Link>
            </Stack>

            <Button type="submit" fullWidth variant="contained" sx={{ py: 1.4, bgcolor: "#087cae", fontWeight: "bold", "&:hover": { bgcolor: "#16b9a5" } }}>Login</Button>
          </Box>

          <Typography textAlign="center" variant="body2" sx={{ mt: 2.5 }} color="text.secondary">
            Don&apos;t have an account? <Link href="/signup" underline="hover" fontWeight="bold">Sign Up</Link>
          </Typography>
        </Paper>
      </Container>

      <Box sx={{ bgcolor: "#eaf8fb", py: 4, px: 2, textAlign: "center" }}>
        <Typography variant="h5" component="h2" fontWeight="bold" color="#174b68" sx={{ mb: 1.5 }}>Your Health Information Is Important to Us</Typography>
        <Typography color="text.secondary" maxWidth={750} mx="auto" lineHeight={1.8}>
          MedCare Hospital values patient privacy and information security. We aim to provide a safe and convenient experience for managing your healthcare account, appointments and patient information.
        </Typography>
      </Box>

      <Box component="footer" sx={{ bgcolor: "#12374c", color: "white", py: 4, px: { xs: 3, md: "5.5%" }, animation: "footerUp 1.1s ease both" }}>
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
        @keyframes pageFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes footerUp { from { opacity: 0; transform: translateY(35px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
      `}</style>
    </Box>
  );
}

export default Login;
