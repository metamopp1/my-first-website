// Load saved posts from localStorage
window.onload = function() {
  const savedPosts = localStorage.getItem("blogPosts");
  if (savedPosts) {
    document.getElementById("top-posts").innerHTML = savedPosts;
  }
};

function addNewPost() {
  const title = document.getElementById("post-title").value;
  const text = document.getElementById("post-text").value;
  const imageUrl = document.getElementById("post-image-url").value;
  const imageFile = document.getElementById("post-image-file").files[0];

  if (!title && !text && !imageUrl && !imageFile) {
    alert("Please enter a headline, text, or image.");
    return;
  }

  const post = document.createElement("div");
  post.className = "blog-post";

  let content = `<h2>${title}</h2><p>${text}</p>`;

  // URL image
  if (imageUrl) {
    content += `<img src="${imageUrl}" alt="Post image">`;
  }

  // Local image
  if (imageFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
      content += `<img src="${e.target.result}" alt="Post image">`;
      post.innerHTML = content;

      const topPosts = document.getElementById("top-posts");
      topPosts.prepend(post);

      // Save updated posts to localStorage
      localStorage.setItem("blogPosts", topPosts.innerHTML);
    };
    reader.readAsDataURL(imageFile);
  } else {
    post.innerHTML = content;

    const topPosts = document.getElementById("top-posts");
    topPosts.prepend(post);

    // Save updated posts to localStorage
    localStorage.setItem("blogPosts", topPosts.innerHTML);
  }

  // Clear form fields
  document.getElementById("post-title").value = "";
  document.getElementById("post-text").value = "";
  document.getElementById("post-image-url").value = "";
  document.getElementById("post-image-file").value = "";
}
