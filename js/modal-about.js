function openMeowsModal() {
  const modal = document.getElementById("meowsModal");
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeMeowsModal() {
  const modal = document.getElementById("meowsModal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

// Close modal when clicking outside
document.addEventListener("click", function (event) {
  const modal = document.getElementById("meowsModal");
  if (event.target === modal) {
    closeMeowsModal();
  }
});


const professionData = {
  "community-manager": {
    title: "Community Manager",
    benefits: [
      "Lead and develop community strategy",
      "Build and maintain relationships with community members",
      "Create and manage engagement programs",
      "Analyze community metrics and provide insights",
      "Coordinate with other departments to ensure community needs are met",
      "Drive community growth and retention",
    ],
  },
  admin: {
    title: "Admin",
    benefits: [
      "Oversee platform security and stability",
      "Manage user permissions and access controls",
      "Implement and enforce community guidelines",
      "Handle technical issues and updates",
      "Maintain community infrastructure",
    ],
  },
  "lead-moderator": {
    title: "Lead Moderator",
    benefits: [
      "Supervise moderation team",
      "Develop and update moderation guidelines",
      "Handle escalated issues",
      "Train new moderators",
      "Ensure consistent moderation practices",
    ],
  },
  "lead-ambassador": {
    title: "Lead Ambassador",
    benefits: [
      "Guide ambassador program strategy",
      "Recruit and manage ambassadors",
      "Create ambassador initiatives",
      "Track ambassador performance",
      "Represent the community at key events",
    ],
  },
  "event-organiser": {
    title: "Event Organiser",
    benefits: [
      "Plan and execute community events",
      "Manage event budgets and resources",
      "Coordinate with speakers and partners",
      "Handle event logistics",
      "Create engaging event content",
    ],
  },
  moderator: {
    title: "Moderator",
    benefits: [
      "Monitor community discussions",
      "Enforce community guidelines",
      "Support community members",
      "Report issues and trends",
      "Maintain positive community atmosphere",
    ],
  },
  ambassador: {
    title: "Ambassador",
    benefits: [
      "Represent the community externally",
      "Create community content",
      "Engage with new members",
      "Provide community feedback",
      "Participate in community initiatives",
    ],
  },
};

function openProfessionModal(profession) {
  const modal = document.getElementById("professionModal");
  const title = document.getElementById("professionTitle");
  const benefits = document.getElementById("professionBenefits");

  title.textContent = professionData[profession].title;
  benefits.innerHTML = professionData[profession].benefits
    .map((benefit) => `<p>• ${benefit}</p>`)
    .join("");

  modal.style.display = "flex";
}

function closeProfessionModal() {
  document.getElementById("professionModal").style.display = "none";
}

// Close modal when clicking outside
document.addEventListener("click", function (event) {
  const modal = document.getElementById("professionModal");
  if (event.target === modal) {
    closeProfessionModal();
  }
});
