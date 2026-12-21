import React, { useState } from "react";
import axios from "axios";
import {
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/signup",
        {
          username: username,
          password: password,
          role: "user",
        }
      );

      alert(response.data.message);

      setUsername("");
      setPassword("");

      // Automatically go to Login page
      navigate("/login");

    } catch (error) {
      console.log("Signup Error:", error);

      if (error.response) {
        alert(`Error: ${error.response.data.detail}`);
      } else {
        alert("Server connection failed!");
      }
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >
      <Card
        sx={{
          width: 450,
          padding: 2,
          boxShadow: 5,
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            align="center"
            color="primary"
            gutterBottom
          >
            ✨ Sign Up
          </Typography>

          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            variant="contained"
            color="secondary"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleSignup}
          >
            🚀 SIGN UP
          </Button>

          <Typography
            align="center"
            sx={{ mt: 3 }}
          >
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </Typography>

        </CardContent>
      </Card>
    </Box>
  );
};

export default Signup;