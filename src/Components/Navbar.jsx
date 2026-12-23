
import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Stack,
  Link,
  CssBaseline
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import PsychologyIcon from "@mui/icons-material/Psychology";
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import EmergencyIcon from "@mui/icons-material/Emergency";

import "../App.css";

function App() {

  const services = [
    {
      title: "Cardiology",
      icon: <MonitorHeartIcon />,
      text: "Advanced diagnosis and treatment for heart-related diseases."
    },
    {
      title: "Neurology",
      icon: <PsychologyIcon />,
      text: "Specialized care for brain and nervous system disorders."
    },
    {
      title: "Orthopedics",
      icon: <AccessibilityNewIcon />,
      text: "Treatment for bone, joint and muscle problems."
    },
    {
      title: "Pediatrics",
      icon: <ChildCareIcon />,
      text: "Complete healthcare services for children and infants."
    },
    {
      title: "General Medicine",
      icon: <MedicalServicesIcon />,
      text: "Medical consultation and general health checkups."
    },
    {
      title: "Emergency Care",
      icon: <EmergencyIcon />,
      text: "Immediate medical assistance for critical conditions."
    }
  ];

  const doctors = [
    { name: "Dr. Anupriya", specialty: "Cardiologist" },
    { name: "Dr. S Priyanka", specialty: "Neurologist" },
    { name: "Dr. Kiran Kumar", specialty: "General Physician" }
  ];

  return (
    <>
      <CssBaseline />

      {/* HEADER */}
      <AppBar position="static" className="header">
        <Toolbar className="toolbar">

          <Typography className="logo"><Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30, verticalAlign: "middle", mr: 1 }} />Med<span>Care</span></Typography>

          <Stack direction="row" spacing={3} className="navigation">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/doctors">Doctors</Link>
            <Link href="/appointment">Appointment</Link>
            <Link href="/contact">Contact</Link>
          </Stack>

          <Button variant="contained" href="/login">
            Login / Sign Up
          </Button>

        </Toolbar>
      </AppBar>

      {/* HERO SECTION */}
      <Box className="hero">
        <Container>
          <Box className="hero-content">

            <Typography variant="h2">
              Your Health Is Our First Priority
            </Typography>

            <Typography className="hero-text">
              Welcome to MedCare Hospital. We provide quality
              healthcare services with experienced doctors,
              modern technology and compassionate care.
            </Typography>

            <Button
              variant="contained"
              color="secondary"
              href="/appointment"
            >
              Book an Appointment →
            </Button>

          </Box>
        </Container>
      </Box>

      {/* FEATURES */}
      <Container className="features">
        <Grid container spacing={3}>

          {[
            {
              title: "24/7 Emergency",
              text: "Emergency medical support anytime."
            },
            {
              title: "Expert Doctors",
              text: "Experienced and qualified specialists."
            },
            {
              title: "Modern Facilities",
              text: "Advanced medical equipment and care."
            }
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Card className="feature-card">
                <CardContent>
                  <Typography variant="h5">
                    {item.title}
                  </Typography>
                  <Typography>
                    {item.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}

        </Grid>
      </Container>

      {/* SERVICES */}
      <Container className="section">

        <Typography variant="h4" className="section-title">
          Our Medical Services
        </Typography>

        <Typography className="subtitle">
          Complete healthcare solutions under one roof
        </Typography>

        <Grid container spacing={3}>

          {services.map((service) => (
            <Grid item xs={12} sm={6} md={4} key={service.title}>
              <Card className="service-card">
                <CardContent>

                  <Box className="service-icon">
                    {service.icon}
                  </Box>

                  <Typography variant="h5">
                    {service.title}
                  </Typography>

                  <Typography>
                    {service.text}
                  </Typography>

                </CardContent>
              </Card>
            </Grid>
          ))}

        </Grid>
      </Container>

      {/* ABOUT */}
      <Box className="about">
        <Container>
          <Grid container spacing={5} alignItems="center">

            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/hmimage.jpeg"
                alt="Doctor providing patient care"
                className="about-image"
              />
            </Grid>

            <Grid item xs={12} md={6}>

              <Typography variant="h4">
                About MedCare Hospital
              </Typography>

              <Typography className="about-text">
                MedCare Hospital is committed to delivering
                reliable and quality healthcare services.
                Our hospital combines skilled medical professionals,
                modern facilities and patient-focused care.
              </Typography>

              <Typography className="about-text">
                Our mission is to make healthcare accessible,
                safe and comfortable for every patient.
              </Typography>

              <Button variant="contained" href="/about">
                Learn More
              </Button>

            </Grid>

          </Grid>
        </Container>
      </Box>

      {/* DOCTORS */}
      <Container className="section">

        <Typography variant="h4" className="section-title">
          Meet Our Specialists
        </Typography>

        <Typography className="subtitle">
          Experienced doctors for better healthcare
        </Typography>

        <Grid container spacing={3}>

          {doctors.map((doctor) => (
            <Grid item xs={12} sm={6} md={4} key={doctor.name}>
              <Card className="doctor-card">

                <Box className="doctor-icon">
                  <FavoriteIcon />
                </Box>

                <CardContent>
                  <Typography variant="h5">
                    {doctor.name}
                  </Typography>

                  <Typography color="secondary">
                    {doctor.specialty}
                  </Typography>
                </CardContent>

              </Card>
            </Grid>
          ))}

        </Grid>
      </Container>

      {/* APPOINTMENT */}
      <Box className="appointment">

        <Typography variant="h4">
          Need Medical Assistance?
        </Typography>

        <Typography>
          Schedule your appointment with our expert doctors today.
        </Typography>

        <Button variant="contained" href="/appointment">
          Book Your Appointment
        </Button>

      </Box>

      {/* FOOTER */}
      <Box component="footer" className="footer">
        <Container>

          <Grid container spacing={4}>

            <Grid item xs={12} md={4}>
              <Typography variant="h5">
                MedCare Hospital
              </Typography>

              <Typography>
                Providing trusted healthcare and quality
                medical services for everyone.
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h5">
                Quick Links
              </Typography>

              <Stack spacing={1}>
                <Link href="/">Home</Link>
                <Link href="/services">Our Services</Link>
                <Link href="/doctors">Doctors</Link>
                <Link href="/appointment">Appointments</Link>
              </Stack>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h5">
                Contact Us
              </Typography>

              <Typography>📍 Bengaluru, India</Typography>
              <Typography>☎ +91 98765 43210</Typography>
              <Typography>✉ info@medcare.com</Typography>
            </Grid>

          </Grid>

          <Box className="copyright">
            <Typography>
              © 2026 MedCare Hospital. All Rights Reserved.
            </Typography>

            <Link href="/privacy">Privacy Policy</Link>
            {" | "}
            <Link href="/terms">Terms & Conditions</Link>
          </Box>

        </Container>
      </Box>

    </>
  );
}

export default App;
