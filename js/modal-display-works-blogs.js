document.addEventListener("DOMContentLoaded", async function () {
  const works = await fetch('content/load.php?type=works').then(res => res.json());
  const blogs = await fetch('content/load.php?type=blogs').then(res => res.json());

  const worksList = document.getElementById("worksList");
  const blogList = document.getElementById("blogList");

  // Модальні вікна
  const workModal = document.getElementById("workModal");
  const blogModal = document.getElementById("blogModal");
  const closeWorkModal = document.getElementById("closeWorkModal");
  const closeBlogModal = document.getElementById("closeBlogModal");

  // Функція для відкриття модального вікна Work
  function showWorkModal(work) {
    document.getElementById("workTitle").innerText = work.title;
    document.getElementById("workImage").src = work.image;
    document.getElementById("workMainDescription").innerText =
      work.maindescription;
    document.getElementById("workDescription").innerText = work.description;
    document.getElementById(
      "workTechnologies"
    ).innerText = `Technologies: ${work.technologies.join(", ")}`;

    // Встановлюємо посилання на проект та код
    const workLinkProject = document.getElementById("workLinkProject");
    const workLinkCode = document.getElementById("workLinkCode");

    // Якщо посилання існують, надаємо href та текст, якщо ні - ставимо замінник
    if (work.linkproject) {
      workLinkProject.href = work.linkproject;
      workLinkProject.innerText = "Discord Link";
    } else {
      workLinkProject.href = "#";
      workLinkProject.innerText = "No project link available";
    }

    if (work.linkcode) {
      workLinkCode.href = work.linkcode;
      workLinkCode.innerText = "Twitter Link";
    } else {
      workLinkCode.href = "#";
      workLinkCode.innerText = "No code link available";
    }

    // Перевірка на масив
    const techContainer = document.getElementById("workTechnologies");
    techContainer.innerHTML = "";
    if (Array.isArray(work.technologies.join(", "))) {
      work.technologies.forEach((tech) => {
        const techSpan = document.createElement("span");
        techSpan.innerText = tech;
        techContainer.appendChild(techSpan);
      });
    } else {
      techContainer.innerText = work.technologies; // Якщо це не масив, відобразимо як є
    }

    workModal.style.display = "block";
  }

  // Функція для відкриття модального вікна Blog
  function showBlogModal(blog) {
    document.getElementById("blogTitle").innerText = blog.title;
    document.getElementById("blogImage").src = blog.image;
    document.getElementById("blogContent").innerText = blog.content;
    document.getElementById(
      "blogCategories"
    ).innerText = `Categories: ${blog.categories.join(", ")}`;
    document.getElementById("blogDate").innerText = blog.date;
    document.getElementById(
      "blogReadTime"
    ).innerText = `${blog.readTime} min read`;
    blogModal.style.display = "block";
  }

  // Закриття модального вікна Work
  closeWorkModal.onclick = function () {
    workModal.style.display = "none";
  };

  // Закриття модального вікна Blog
  closeBlogModal.onclick = function () {
    blogModal.style.display = "none";
  };

  // Клік поза межами модального вікна - закриття
  window.onclick = function (event) {
    if (event.target == workModal) {
      workModal.style.display = "none";
    }
    if (event.target == blogModal) {
      blogModal.style.display = "none";
    }
  };

  // Відображення робіт
  if (worksList) {
    worksList.innerHTML = "";
    works.forEach((work, index) => {
      const workCard = document.createElement("div");
      workCard.classList.add("work-card");
      workCard.innerHTML = `
        <img class="work-card-image" src="${work.image}" alt="${work.title}">
        <div class="work-card-content">
          <h3 class="work-card-title">${work.title}</h3>
          <p class="work-card-tech">Technologies: ${(work.technologies || []).join(", ")}</p>
          <p class="work-card-main-descrip">${work.maindescription}</p>
          <div class="work-btn">
            <button class="viewDetailsBtn" data-index="${index}">View Details 
              <svg class="details-arrow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
              stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right 
              ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"><path d="M5 12h14">
              </path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
          </div>
        </div>
      `;
      worksList.appendChild(workCard);
    });
  }

  // Відображення блогів
  blogs.forEach((blog, index) => {
    const blogCard = document.createElement("div");
    blogCard.classList.add("blog-card");
    blogCard.innerHTML = `
      <img class="blog-card-image" src="${blog.image}" alt="${blog.title}">
      <div class="blog-card-content">
      <p class="blog-card-ctg">Categories: ${blog.categories.join(", ")}</p>
      <h3 class="blog-card-title">${blog.title}</h3>
      <div class="blog-card-date">
      <p>
      <svg class="blog-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar mr-1 h-3 w-3"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
      ${blog.date} </p>
      <p>
      <svg class="blog-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock mr-1 h-3 w-3"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
      </svg>${blog.readTime} min read</p>
      </div>
      <p class="blog-card-info">${blog.content.substring(0, 100)}...</p>
      <button class="readMoreBtn" data-index="${index}">Read More</button>
      </div>
    `;
    blogList.appendChild(blogCard);
  });

  // Додаємо обробники подій для кнопок
  document.querySelectorAll(".viewDetailsBtn").forEach((button) => {
    button.addEventListener("click", function (event) {
      const workIndex = event.target.getAttribute("data-index");
      showWorkModal(works[workIndex]);
    });
  });

  document.querySelectorAll(".readMoreBtn").forEach((button) => {
    button.addEventListener("click", function (event) {
      const blogIndex = event.target.getAttribute("data-index");
      showBlogModal(blogs[blogIndex]);
    });
  });
});
