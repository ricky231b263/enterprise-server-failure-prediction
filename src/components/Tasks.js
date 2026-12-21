import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  Grid,
  Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Tasks = ({ token, setToken }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  };

  const getTasks = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data);
    } catch (err) {
      alert("Error fetching tasks");
    }
  };

  const saveTask = async () => {
    try {
      if (editId) {
        await axios.put(
          `http://127.0.0.1:8000/tasks/${editId}`,
          {
            title,
            description,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Task Updated Successfully ✅");
        setEditId(null);
      } else {
        await axios.post(
          "http://127.0.0.1:8000/tasks",
          {
            title,
            description,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Task Added Successfully ✅");
      }

      setTitle("");
      setDescription("");

      getTasks();
    } catch (err) {
      alert("Error saving task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/tasks/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task Deleted ✅");

      getTasks();
    } catch (err) {
      alert("Error deleting task");
    }
  };

  useEffect(() => {
    if (token) {
      getTasks();
    }
  }, [token]);

  return (
    <Box sx={{ maxWidth: 700, margin: "auto", mt: 4 }}>
      <Card sx={{ p: 3, boxShadow: 5 }}>
        <CardContent>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h4" color="primary">
              🎯 Task Manager
            </Typography>

            <Button
              variant="contained"
              color="error"
              onClick={handleLogout}
            >
              🚪 Logout
            </Button>
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Task Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                fullWidth
                variant="contained"
                color={editId ? "secondary" : "primary"}
                onClick={saveTask}
              >
                {editId ? "✏️ Update Task" : "➕ Add Task"}
              </Button>
            </Grid>
          </Grid>

          <Typography variant="h5" sx={{ mt: 4 }}>
            📋 All Tasks
          </Typography>

          {tasks.map((task) => (
            <Card
              key={task.id}
              sx={{
                mt: 2,
                backgroundColor: "#f5f9ff",
                boxShadow: 2,
              }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  color="secondary"
                >
                  {task.title}
                </Typography>

                <Typography>
                  {task.description}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    sx={{ mr: 1 }}
                    onClick={() => {
                      setTitle(task.title);
                      setDescription(task.description);
                      setEditId(task.id);
                    }}
                  >
                    ✏️ Edit
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => deleteTask(task.id)}
                  >
                    🗑️ Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Tasks;