const container = document.querySelector(".post-container");

if (container) {
    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    
    posts.forEach(function(post) {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.content}</p>
            <span>${post.date}</span>
            <button onclick="this.parentElement.remove()">حذف</button>
        `;
        container.appendChild(card);
    });
}