import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Paper,
  TextField,
  Grid,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Link,
  Stack,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

function Createaccount() {
  const handleSignup = (event) => {
    event.preventDefault();

    const password = event.target.password.value;
    const confirmPassword = event.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match.");
      return;
    }

    alert("Registration demonstration only. A secure backend is required.");
  };

  return (
    <Box sx={{ bgcolor: "#f5f9fc", minHeight: "100vh" }}>
      <AppBar position="static" sx={{ bgcolor: "white", boxShadow: 1 }}>
        <Toolbar
          sx={{
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
            py: 1,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h5" sx={{ color: "#087cae", fontWeight: "bold" }}>
              Med
              <Box component="span" sx={{ color: "#16b9a5" }}>
                Care
              </Box>
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Services", "/#services"],
              ["Doctors", "/#doctors"],
              ["Appointment", "/appointment"],
              ["Contact", "/#contact"],
            ].map(([label, href]) => (
              <Button key={label} href={href} sx={{ color: "#263746" }}>
                {label}
              </Button>
            ))}
          </Stack>

          <Button
            variant="contained"
            href="/loginA.html"
            sx={{ bgcolor: "#087cae", "&:hover": { bgcolor: "#16b9a5" } }}
          >
            Login
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          minHeight: 190,
          background:
            "linear-gradient(rgba(5,48,76,.85),rgba(5,48,76,.85)), url('/hmimage.jpeg') center/cover",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          px: 2,
          py: 4,
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          Create Patient Account
        </Typography>
        <Typography>Register with MediCare Hospital</Typography>
      </Box>

      <Container maxWidth="md" sx={{ py: 5 }}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h4" fontWeight="bold" color="#174b68">
            Welcome to MediCare Hospital
          </Typography>
          <Typography color="text.secondary" mt={1}>
            Register to access your patient account and healthcare services.
          </Typography>
        </Box>

        <Paper
          elevation={3}
          sx={{
            p: { xs: 2.5, sm: 4 },
            borderTop: "4px solid #16b9a5",
            borderRadius: 2,
            animation: "formReveal 0.8s ease",
          }}
        >
          <Typography variant="h5" color="#087cae" fontWeight="bold">
            Create Account
          </Typography>
          <Typography color="text.secondary" variant="body2" mb={3}>
            Register with MediCare Hospital to access our patient services.
          </Typography>

          <Box component="form" onSubmit={handleSignup}>
            <TextField
              fullWidth
              label="Full Name"
              name="fullName"
              placeholder="Enter your full name"
              required
              margin="normal"
            />

            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Date of Birth"
                  name="dateOfBirth"
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Gender"
                  name="gender"
                  defaultValue=""
                  required
                >
                  <MenuItem value="" disabled>
                    Select Gender
                  </MenuItem>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              margin="normal"
            />

            <TextField
              fullWidth
              label="Mobile Number"
              name="mobile"
              type="tel"
              placeholder="Enter mobile number"
              inputProps={{ pattern: "[0-9]{10}", maxLength: 10 }}
              required
              margin="normal"
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              placeholder="Create password"
              inputProps={{ minLength: 8 }}
              required
              margin="normal"
            />

            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Confirm password"
              inputProps={{ minLength: 8 }}
              required
              margin="normal"
            />

            <FormControlLabel
              sx={{ mt: 2, alignItems: "flex-start" }}
              control={<Checkbox required sx={{ color: "#16b9a5" }} />}
              label={
                <Typography variant="body2">
                  I agree to the{" "}
                  <Link href="/terms.html" underline="hover">
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy.html" underline="hover">
                    Privacy Policy
                  </Link>
                  .
                </Typography>
              }
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                py: 1.5,
                bgcolor: "#087cae",
                fontWeight: "bold",
                "&:hover": {
                  bgcolor: "#16b9a5",
                  transform: "translateY(-2px)",
                },
                transition: "0.3s",
              }}
            >
              Create Account
            </Button>
          </Box>

          <Typography textAlign="center" mt={3} color="text.secondary">
            Already registered?{" "}
            <Link href="/loginA.html" underline="hover" fontWeight="bold">
              Login
            </Link>
          </Typography>
        </Paper>
      </Container>

      <Box sx={{ bgcolor: "#eaf8fb", py: 5, px: 2, textAlign: "center" }}>
        <Typography variant="h5" fontWeight="bold" color="#174b68" mb={2}>
          Your Health Information Is Important to Us
        </Typography>
        <Typography
          color="text.secondary"
          maxWidth={750}
          mx="auto"
          lineHeight={1.8}
        >
          MediCare Hospital values patient privacy and information security. We
          aim to provide a safe and convenient experience for managing your
          healthcare account, appointments, and patient information.
        </Typography>
      </Box>

      <Box sx={{ bgcolor: "#12374c", color: "white", py: 5, px: { xs: 3, md: "5.5%" } }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" color="#16b9a5" mb={2}>
              MediCare Hospital
            </Typography>
            <Typography variant="body2" lineHeight={2}>
              Providing trusted healthcare services with compassion and care.
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" color="#16b9a5" mb={2}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              <Link href="/" color="white" underline="hover">Home</Link>
              <Link href="/about" color="white" underline="hover">About Us</Link>
              <Link href="/#services" color="white" underline="hover">Services</Link>
              <Link href="/#doctors" color="white" underline="hover">Doctors</Link>
              <Link href="/appointment" color="white" underline="hover">
                Appointment
              </Link>
            </Stack>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" color="#16b9a5" mb={2}>
              Contact Information
            </Typography>
            <Typography variant="body2" lineHeight={2}>
              Bengaluru, India
              <br />
              +91 98765 43210
              <br />
              info@medcare.com
            </Typography>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: "1px solid #456273", mt: 4, pt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            © 2026 MediCare Hospital. All Rights Reserved.
          </Typography>
          <Typography variant="body2" mt={1}>
            <Link href="/privacy.html" color="white" underline="hover">
              Privacy Policy
            </Link>
            {" | "}
            <Link href="/terms.html" color="white" underline="hover">
              Terms &amp; Conditions
            </Link>
          </Typography>
        </Box>
      </Box>

      <style>
        {`
          @keyframes formReveal {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
}

export default Createaccount;
