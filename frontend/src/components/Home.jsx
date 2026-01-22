import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  // FETCH DATA
  const fetchData = () => {
    axios
      .get("http://localhost:3001/get")
      .then((res) => {
        setBlogs(res.data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // DELETE BLOG
  const deleteBlog = (id) => {
    axios
      .delete(`http://localhost:3001/delete/${id}`)
      .then(() => {
        alert("Deleted successfully");
        fetchData();
      })
      .catch((err) => console.log(err));
  };

  // UPDATE BLOG
  const updateBlog = (blog) => {
    navigate("/add", { state: blog });
  };

  return (
    <Grid container spacing={3} padding={3}>
      {blogs.map((blog) => (
        <Grid item xs={12} sm={6} md={4} key={blog._id}>
          <Card sx={{ height: "100%" }}>
            <CardMedia
              component="img"
              height="200"
              image={blog.img_url}
              alt="blog image"
            />
            <CardContent>
              <Typography variant="h6">{blog.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {blog.content}
              </Typography>
            </CardContent>

            <Grid container justifyContent="space-around" paddingBottom={2}>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => updateBlog(blog)}
              >
                UPDATE
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={() => deleteBlog(blog._id)}
              >
                DELETE
              </Button>
            </Grid>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Home;
