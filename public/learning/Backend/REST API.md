
```
// DELETE route
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter(post => post.id !== id);  // remove matching post
  res.json({ message: "Post deleted successfully", id });
});
```

```
<div class="post">
  <h3>@<%= post.username %></h3>
  <p><%= post.content %></p>
  
  <!-- delete button -->
  <button class="delete-btn" data-id="<%= post.id %>">Delete</button>
</div>

<!-- load axios -->
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
<script>
  // select all delete buttons
  document.querySelectorAll(".delete-btn").forEach(button => {
    button.addEventListener("click", async () => {
      let postId = button.getAttribute("data-id");

      try {
        // send DELETE request with axios
        let res = await axios.delete(`/posts/${postId}`);
        console.log(res.data);

        // optional: remove the post div from DOM without reloading
        button.parentElement.remove();
      } catch (err) {
        console.error("Error deleting post:", err);
      }
    });
  });
</script>

```