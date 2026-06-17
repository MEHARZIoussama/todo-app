const saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", function() {
    const title = document.getElementById("titleInput").value;
    const content = document.getElementById("contentInput").value;

    if (title === "" || content === "") {
        alert("اكتب العنوان والمحتوى!");
        return;
    }

    const post = {
        title: title,
        content: content,
        date: new Date().toLocaleDateString()
    };

    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));

    window.location.href = "Blog.html";
});