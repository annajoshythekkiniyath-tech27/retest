import { Box, Button, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();   // ✅ missing

  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    img_url: "",
  });

  // ✅ missing – load data when updating
  useEffect(() => {
    if (location.state != null) {
      setInputs({
        title: location.state.title,
        content: location.state.content,
        img_url: location.state.img_url,
      });
    }
  }, []);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const addData = () => {
    // ✅ UPDATE
    if (location.state != null) {
      axios
        .put(
          `http://localhost:3001/update/${location.state._id}`,
          inputs
        )
        .then((res) => {
          alert("Updated successfully");
          navigate("/");
        })
        .catch((err) => console.log(err));
    }
    // ✅ ADD
    else {
      axios
        .post("http://localhost:3001/add", inputs)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "90vh",
      }}
    >
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          width: "600px",
        }}
      >
        <TextField
          variant="outlined"
          placeholder="Title"
          onChange={inputHandler}
          name="title"
          value={inputs.title}
          fullWidth
        />

        <TextField
          variant="outlined"
          placeholder="Content"
          onChange={inputHandler}
          name="content"
          value={inputs.content}
          multiline
          rows={4}
        />

        <TextField
          variant="outlined"
          placeholder="Image URL"
          onChange={inputHandler}
          name="img_url"
          value={inputs.img_url}
        />

        <Button variant="contained" color="secondary" onClick={addData}>
          {location.state ? "UPDATE" : "SUBMIT"}
        </Button>
      </Box>
    </Box>
  );
};

export default Add;
