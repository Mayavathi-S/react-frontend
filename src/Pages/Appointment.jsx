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
  MenuItem,
  Paper,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

const departments = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Medicine", "Gynecology"];
const doctors = ["Dr. John Smith", "Dr. Sarah Wilson", "Dr. David Kumar", "Dr. Emily Johnson", "Dr. Priya Sharma", "Dr. Michael Thomas"];
const times = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "#fff",
    borderRadius: "4px",
    fontSize: 13,
    minHeight: 37,
  },
  "& .MuiOutlinedInput-input": { py: "8px", px: "11px" },
  "& .MuiSelect-select": { py: "8px", px: "11px" },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#cbd6df" },
  "& .Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#087cae" },
};

function getLocalDate() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().split("T")[0];
}

function Field({ label, children, ...props }) {
  return (
    <Box>
      <Typography component="label" htmlFor={props.name} sx={{ display: "block", mb: 0.6, color: "#263746", fontSize: 12, fontWeight: 600 }}>
        {label}{props.required ? " *" : ""}
      </Typography>
      {children || <TextField id={props.name} fullWidth size="small" sx={fieldSx} {...props} />}
    </Box>
  );
}

function Appointment() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Your appointment request has been submitted successfully!");
    event.currentTarget.reset();
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3f8fb", color: "#172b3d", fontFamily: "Arial, sans-serif" }}>
      <AppBar position="sticky" color="inherit" elevation={1}>
        <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, gap: 2, flexWrap: "wrap", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1, color: "#087cae" }}>
            <Box component="img" src="/medicare-icon.svg" alt="" sx={{ width: 30, height: 30 }} />
            <Typography variant="h6" fontWeight={800}>
              Med<Box component="span" sx={{ color: "#16b9a5" }}>Care</Box>
            </Typography>
          </Stack>
          <Stack component="nav" direction="row" spacing={{ xs: 0.5, md: 2 }} sx={{ flexWrap: "wrap", justifyContent: "center" }}>
            {[["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Doctors", "/doctors"], ["Appointment", "/appointment"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={label} href={href} underline="none" color={label === "Appointment" ? "#087cae" : "#34495e"} sx={{ px: 0.5, fontSize: 14, fontWeight: 600, "&:hover": { color: "#087cae" } }}>
                {label}
              </Link>
            ))}
          </Stack>
          <Button variant="contained" href="/login" sx={{ bgcolor: "#087cae", textTransform: "none", whiteSpace: "nowrap", "&:hover": { bgcolor: "#16b9a5" } }}>
            Login / Sign Up
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          height: 164,
          background: "linear-gradient(rgba(3,42,64,.84),rgba(3,42,64,.84)), url(https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85) center 45%/cover",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white",
          px: 2,
        }}
      >
        <Typography component="h1" sx={{ fontSize: { xs: 28, sm: 34 }, fontWeight: 700, lineHeight: 1.2 }}>Book an Appointment</Typography>
        <Typography sx={{ mt: 1, fontSize: 13 }}>Schedule Your Consultation With Our Expert Doctors</Typography>
      </Box>

      <Container maxWidth={false} sx={{ maxWidth: 970, px: { xs: 2, sm: 2.5 }, py: { xs: 3, sm: 5 } }}>
        <Grid container spacing={3} alignItems="flex-start">
          <Grid item xs={12} md={8}>
            <Paper elevation={1} sx={{ p: { xs: 2.5, sm: 3.2 }, borderRadius: 2, boxShadow: "0 5px 18px rgba(20,45,60,.08)" }}>
              <Typography component="h2" sx={{ color: "#087cae", fontSize: 20, fontWeight: 700 }}>Appointment Details</Typography>
              <Typography sx={{ color: "#657786", mt: 0.75, mb: 2.2, fontSize: 13 }}>Please fill in the details below to schedule your hospital appointment.</Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 1.5 }}>Patient details</Typography>
                <Grid container spacing={1.5}>
                  <Grid item xs={12} sm={6}><Field label="Patient Full Name" name="fullName" placeholder="Enter your full name" required /></Grid>
                  <Grid item xs={12} sm={6}><Field label="Age" name="age" type="number" placeholder="Enter your age" inputProps={{ min: 1, max: 120 }} required /></Grid>
                  <Grid item xs={12} sm={6}>
                    <Field label="Gender" name="gender" required>
                      <TextField id="gender" select fullWidth size="small" name="gender" defaultValue="" required sx={fieldSx}>
                        <MenuItem value="" disabled>Select Gender</MenuItem><MenuItem value="Male">Male</MenuItem><MenuItem value="Female">Female</MenuItem><MenuItem value="Other">Other</MenuItem>
                      </TextField>
                    </Field>
                  </Grid>
                  <Grid item xs={12} sm={6}><Field label="Phone Number" name="phone" type="tel" placeholder="Enter phone number" inputProps={{ pattern: "[0-9]{10}", maxLength: 10 }} required /></Grid>
                  <Grid item xs={12} sm={6}><Field label="Email Address" name="email" type="email" placeholder="Enter email address" required /></Grid>
                </Grid>

                <Typography sx={{ fontWeight: 700, fontSize: 14, mt: 2.2, mb: 1.5 }}>Appointment details</Typography>
                <Grid container spacing={1.5}>
                  <Grid item xs={12} sm={6}>
                    <Field label="Department" name="department" required>
                      <TextField id="department" select fullWidth size="small" name="department" defaultValue="" required sx={fieldSx}>
                        <MenuItem value="" disabled>Select Department</MenuItem>{departments.map((department) => <MenuItem key={department} value={department}>{department}</MenuItem>)}
                      </TextField>
                    </Field>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field label="Select Doctor" name="doctor" required>
                      <TextField id="doctor" select fullWidth size="small" name="doctor" defaultValue="" required sx={fieldSx}>
                        <MenuItem value="" disabled>Choose Doctor</MenuItem>{doctors.map((doctor) => <MenuItem key={doctor} value={doctor}>{doctor}</MenuItem>)}
                      </TextField>
                    </Field>
                  </Grid>
                  <Grid item xs={12} sm={6}><Field label="Appointment Date" name="appointmentDate" type="date" inputProps={{ min: getLocalDate() }} required /></Grid>
                  <Grid item xs={12} sm={6}>
                    <Field label="Appointment Time" name="appointmentTime" required>
                      <TextField id="appointmentTime" select fullWidth size="small" name="appointmentTime" defaultValue="" required sx={fieldSx}>
                        <MenuItem value="" disabled>Select Time</MenuItem>{times.map((time) => <MenuItem key={time} value={time}>{time}</MenuItem>)}
                      </TextField>
                    </Field>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field label="Appointment Type" name="appointmentType" required>
                      <TextField id="appointmentType" select fullWidth size="small" name="appointmentType" defaultValue="" required sx={fieldSx}>
                        <MenuItem value="" disabled>Select Type</MenuItem><MenuItem value="New Consultation">New Consultation</MenuItem><MenuItem value="Follow-up Visit">Follow-up Visit</MenuItem><MenuItem value="General Checkup">General Checkup</MenuItem>
                      </TextField>
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Field label="Reason for Appointment" name="reason">
                      <TextField id="reason" fullWidth size="small" name="reason" multiline minRows={3} placeholder="Describe your symptoms or reason for consultation" sx={{ ...fieldSx, "& .MuiOutlinedInput-root": { ...fieldSx["& .MuiOutlinedInput-root"], alignItems: "flex-start" } }} />
                    </Field>
                  </Grid>
                </Grid>

                <Button type="submit" fullWidth variant="contained" sx={{ mt: 2, py: 1.25, bgcolor: "#087cae", fontWeight: 700, textTransform: "none", "&:hover": { bgcolor: "#068e9a" } }}>
                  Confirm Appointment →
                </Button>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Stack spacing={2}>
              <InfoCard icon={<CalendarMonthOutlinedIcon />} title="Booking Information">
                ✓ Select your preferred department.<br />✓ Choose an available doctor.<br />✓ Select your preferred date and time.<br />✓ Submit your appointment request.
              </InfoCard>
              <InfoCard icon={<AccessTimeOutlinedIcon />} title="Hospital Hours">
                Monday - Saturday: 9 AM - 6 PM<br />Sunday: 9 AM - 1 PM<br />Emergency: 24/7
              </InfoCard>
              <InfoCard icon={<PhoneOutlinedIcon />} title="Need Help?">
                Contact our appointment desk for assistance.<br /><br />Phone: +91 98765 43210<br />Email: info@medcare.com
              </InfoCard>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Box component="footer" id="contact" sx={{ bgcolor: "#1a3f5a", color: "white", py: 5 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight={750}>MediCare Hospital</Typography>
              <Typography color="#b8cdd8" sx={{ mt: 1 }}>
                Providing trusted healthcare and quality medical services for everyone.
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>Quick Links</Typography>
              <Stack spacing={0.7}>
                {[["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Doctors", "/doctors"], ["Appointments", "/appointment"]].map(([label, href]) => (
                  <Link key={label} href={href} color="#b8cdd8" underline="hover">{label}</Link>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>Contact Us</Typography>
              <Typography color="#b8cdd8" lineHeight={1.9}>
                Bengaluru, India<br />+91 98765 43210<br />care@medicare.com
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ borderColor: "#456477", my: 3 }} />
          <Typography textAlign="center" variant="body2" color="#b8cdd8">
            © 2026 MediCare Hospital. All Rights Reserved.<br />
            <Link href="/privacy-policy" color="inherit" underline="hover">Privacy Policy</Link>
            {" · "}
            <Link href="/terms-and-conditions" color="inherit" underline="hover">Terms &amp; Conditions</Link>
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

function InfoCard({ icon, title, children }) {
  return (
    <Card elevation={1} sx={{ borderRadius: 2, boxShadow: "0 5px 16px rgba(20,45,60,.07)" }}>
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <Box sx={{ display: "flex", color: "#1687b5", "& svg": { fontSize: 18 } }}>{icon}</Box>
          <Typography sx={{ color: "#087cae", fontSize: 16, fontWeight: 700 }}>{title}</Typography>
        </Stack>
        <Typography sx={{ color: "#263746", fontSize: 13, lineHeight: 1.85 }}>{children}</Typography>
      </CardContent>
    </Card>
  );
}

export default Appointment;
