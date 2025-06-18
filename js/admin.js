let editingEventIndex = null;

document.addEventListener("DOMContentLoaded", function () {
  let works = [];
  let blogs = [];
  let events = [];

  async function fetchData(type) {
    const response = await fetch(`content/load.php?type=${type}`);
    if (!response.ok) return [];
    return await response.json();
  }

  async function loadAllData() {
    works = await fetchData("works");
    blogs = await fetchData("blogs");
    events = await fetchData("events");
    // Захист від не-масиву
    if (!Array.isArray(events)) events = [];
    displayWorks();
    displayBlogs();
    displayEvents();
  }

  const addWorkForm = document.getElementById("addWorkForm");
  const addBlogForm = document.getElementById("addBlogForm");

  let editingWorkIndex = null;
  let editingBlogIndex = null;

  async function uploadImage(file) {
    if (!file) return null;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("upload.php", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();
      if (result.success) {
        return result.path;
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      alert("Error uploading image: " + error.message);
      return null;
    }
  }

  // Modify your work form submission
  document
    .getElementById("addWorkForm")
    .addEventListener("submit", async function (e) {
      e.preventDefault();

      const imageFile = document.getElementById("workImage").files[0];
      let imagePath = null;

      if (imageFile) {
        imagePath = await uploadImage(imageFile);
        if (!imagePath) {
          return; // Stop if image upload failed
        }
      }

      const work = {
        title: document.getElementById("workTitle").value,
        technologies: document
          .getElementById("workTechnologies")
          .value.split(","),
        maindescription: document.getElementById("workMainDescription").value,
        description: document.getElementById("workDescription").value,
        linkproject: document.getElementById("workLinkProject").value,
        linkcode: document.getElementById("workLinkCode").value,
        image:
          imagePath ||
          (editingWorkIndex !== null ? works[editingWorkIndex].image : null),
      };

      // Якщо редагування, видаляємо старий і додаємо новий
      let wasEdit = editingWorkIndex !== null;
      if (wasEdit) {
        await fetch("content/save.php?type=works&edit=" + editingWorkIndex, {
          method: "POST",
          body: JSON.stringify(work),
        });
        editingWorkIndex = null;
        alert("Work updated successfully!");
      } else {
        await fetch("content/save.php?type=works", {
          method: "POST",
          body: JSON.stringify(work),
        });
        alert("Work added successfully!");
      }
      this.reset();
      await loadAllData();
    });

  // Modify your blog form submission
  document
    .getElementById("addBlogForm")
    .addEventListener("submit", async function (e) {
      e.preventDefault();

      const imageFile = document.getElementById("blogImage").files[0];
      let imagePath = null;

      if (imageFile) {
        imagePath = await uploadImage(imageFile);
        if (!imagePath) {
          return; // Stop if image upload failed
        }
      }

      const blog = {
        categories: document.getElementById("blogCategories").value.split(","),
        title: document.getElementById("blogTitle").value,
        date: document.getElementById("blogDate").value,
        readTime: document.getElementById("blogReadTime").value,
        content: document.getElementById("blogContent").value,
        image:
          imagePath ||
          (editingBlogIndex !== null ? blogs[editingBlogIndex].image : null),
      };

      let method = "add";
      let payload = blog;
      if (editingBlogIndex !== null) {
        await fetch("content/save.php?type=blogs&delete=" + editingBlogIndex, {
          method: "POST",
          body: JSON.stringify({}),
        });
        editingBlogIndex = null;
      }
      await fetch("content/save.php?type=blogs", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      this.reset();
      await loadAllData();
      alert("Blog added successfully!");
    });

  // Відображення роботи
  function displayWorks() {
    const worksList = document.getElementById("worksList");
    worksList.innerHTML = ""; // Очищаємо список

    (works || []).forEach((work, index) => {
      const workCard = document.createElement("div");
      workCard.classList.add("card");
      workCard.innerHTML = `
                <img src="${work.image}" alt="${work.title}">
                <h3>${work.title}</h3>
                <p>Technologies: ${work.technologies}</p>
                <p>Main description: ${work.maindescription}</p>
                <p>${work.description.substring(0, 100)}...</p>
                <p>Discord Link: ${work.linkproject}</p>
                <p>Twitter Link: ${work.linkcode}</p>
                <button onclick="editWork(${index})">Edit</button>
                <button onclick="deleteWork(${index})">Delete</button>
            `;
      worksList.appendChild(workCard);
    });
  }

  // Відображення блогів
  function displayBlogs() {
    const blogList = document.getElementById("blogList");
    blogList.innerHTML = ""; // Очищаємо список

    (blogs || []).forEach((blog, index) => {
      const blogCard = document.createElement("div");
      blogCard.classList.add("card");
      blogCard.innerHTML = `
                <img src="${blog.image}" alt="${blog.title}">
                <p>Categories: ${blog.categories.join(", ")}</p>
                <h3>${blog.title}</h3>
                <p>${blog.date} ${blog.readTime} min read</p>
                <p>${blog.content.substring(0, 100)}...</p>
                <button onclick="editBlog(${index})">Edit</button>
                <button onclick="deleteBlog(${index})">Delete</button>
            `;
      blogList.appendChild(blogCard);
    });
  }

  // Редагування роботи
  window.editWork = function (index) {
    const work = works[index];
    document.getElementById("workTitle").value = work.title;
    document.getElementById("workMainDescription").value = work.maindescription;
    document.getElementById("workDescription").value = work.description;
    document.getElementById("workTechnologies").value = work.technologies;
    document.getElementById("workLinkProject").value = work.linkproject;
    document.getElementById("workLinkCode").value = work.linkcode;
    // Не можна виставити файл у file input, залишаємо як є
    editingWorkIndex = index;
  };

  // Видалення роботи
  window.deleteWork = async function (index) {
    await fetch("content/save.php?type=works&delete=" + index, {
      method: "POST",
      body: JSON.stringify({}),
    });
    await loadAllData();
  };

  // Редагування блогу
  window.editBlog = function (index) {
    const blog = blogs[index];
    document.getElementById("blogTitle").value = blog.title;
    document.getElementById("blogContent").value = blog.content;
    document.getElementById("blogDate").value = blog.date;
    document.getElementById("blogReadTime").value = blog.readTime;
    document.getElementById("blogCategories").value = blog.categories.join(",");
    editingBlogIndex = index;
  };

  // Видалення блогу
  window.deleteBlog = async function (index) {
    await fetch("content/save.php?type=blogs&delete=" + index, {
      method: "POST",
      body: JSON.stringify({}),
    });
    await loadAllData();
  };

  // Event form submission
  // --- EVENTS ---
  document
    .getElementById("addEventForm")
    .addEventListener("submit", async function (e) {
      e.preventDefault();
      const event = {
        title: document.getElementById("eventTitle").value,
        type: document.getElementById("eventType").value,
        date: document.getElementById("eventDate").value,
        startTime: document.getElementById("eventStartTime").value,
        endTime: document.getElementById("eventEndTime").value,
        place: document.getElementById("eventPlace").value,
        description: document.getElementById("eventDescription").value,
      };

      if (editingEventIndex !== null) {
        await fetch(
          "content/save.php?type=events&delete=" + editingEventIndex,
          {
            method: "POST",
            body: JSON.stringify({}),
          }
        );
        editingEventIndex = null;
      }
      await fetch("content/save.php?type=events", {
        method: "POST",
        body: JSON.stringify(event),
      });
      this.reset();
      await loadAllData();
      alert("Event added successfully!");
    });

  function displayEvents() {
    const eventsList = document.getElementById("eventsList");
    eventsList.innerHTML = "";
    (Array.isArray(events) ? events : []).forEach((event, index) => {
      const eventCard = document.createElement("div");
      eventCard.classList.add("event-card");
      eventCard.innerHTML = `
            <h3>${event.title}</h3>
            <p class="event-type">${event.type}</p>
            <div class="event-datetime">
                <span>${new Date(event.date).toLocaleDateString("en-US", {
                  weekday: "long",
                })}</span>
                <span>${event.date}</span>
                <span>${event.startTime} - ${event.endTime}</span>
            </div>
            <p>${event.place}</p>
            <p>${event.description}</p>
                <button onclick="editEvent(${index})">Edit</button>
                <button onclick="deleteEvent(${index})">Delete</button>
        `;
      eventsList.appendChild(eventCard);
    });
  }

  window.editEvent = function (index) {
    const event = events[index];
    document.getElementById("eventTitle").value = event.title;
    document.getElementById("eventType").value = event.type;
    document.getElementById("eventDate").value = event.date;
    document.getElementById("eventStartTime").value = event.startTime;
    document.getElementById("eventEndTime").value = event.endTime;
    document.getElementById("eventPlace").value = event.place;
    document.getElementById("eventDescription").value = event.description;
    editingEventIndex = index;
  };

  window.deleteEvent = async function (index) {
    await fetch("content/save.php?type=events&delete=" + index, {
      method: "POST",
      body: JSON.stringify({}),
    });
    await loadAllData();
  };

  // Call displayEvents when the page loads
  loadAllData();
});
