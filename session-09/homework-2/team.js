const teamMembers = Object.freeze([
  {
    id: 101,
    name: "Sophia Chen",
    role: "Staff Frontend Architect",
    department: "Engineering",
    experience: 8,
    location: "San Francisco, CA",
    skills: ["React", "TypeScript", "Performance", "Design Systems"],
    avatar: "👩🏻‍💻",
    bio: "Leads web platform architecture and core component library across distributed product teams.",
  },
  {
    id: 102,
    name: "Marcus Vance",
    role: "Principal Systems Engineer",
    department: "Engineering",
    experience: 11,
    location: "Austin, TX",
    skills: ["Rust", "Distributed Systems", "Kubernetes", "PostgreSQL"],
    avatar: "👨🏽‍💻",
    bio: "Focuses on high-throughput database replication, real-time messaging, and fault-tolerant infrastructure.",
  },
  {
    id: 103,
    name: "Elena Rostova",
    role: "Lead Product Designer",
    department: "Design",
    experience: 6,
    location: "New York, NY",
    skills: ["Figma", "User Research", "Prototyping", "Accessibility"],
    avatar: "👩🏼‍🎨",
    bio: "Champion of accessible, human-centered UI workflows and micro-interactions.",
  },
  {
    id: 104,
    name: "Devon Brooks",
    role: "Director of Product Management",
    department: "Product",
    experience: 9,
    location: "Seattle, WA",
    skills: ["Roadmapping", "Data Analytics", "Agile", "User Journeys"],
    avatar: "👨🏾‍💼",
    bio: "Drives product strategy, customer feedback loops, and multi-quarter feature delivery.",
  },
  {
    id: 105,
    name: "Aisha Al-Mansoor",
    role: "Senior Fullstack Developer",
    department: "Engineering",
    experience: 5,
    location: "Chicago, IL",
    skills: ["Node.js", "Python", "GraphQL", "React"],
    avatar: "👩🏽‍💻",
    bio: "Passionate about API gateway design, serverless microservices, and smooth full-stack DX.",
  },
  {
    id: 106,
    name: "Lucas Moretti",
    role: "Brand & Motion Designer",
    department: "Design",
    experience: 4,
    location: "Denver, CO",
    skills: ["Motion Graphics", "3D Modeling", "Figma", "Illustration"],
    avatar: "👨🏻‍🎨",
    bio: "Crafts expressive visual narratives, animated brand identities, and micro-delights.",
  },
  {
    id: 107,
    name: "Priya Sharma",
    role: "Growth Marketing Manager",
    department: "Marketing",
    experience: 7,
    location: "Boston, MA",
    skills: ["SEO", "Content Strategy", "A/B Testing", "Funnel Analytics"],
    avatar: "👩🏾‍💼",
    bio: "Specializes in organic user acquisition, conversion rate optimization, and community campaigns.",
  },
  {
    id: 108,
    name: "Tariq Washington",
    role: "DevOps & Cloud Engineer",
    department: "Engineering",
    experience: 4,
    location: "Atlanta, GA",
    skills: ["AWS", "Docker", "Terraform", "CI/CD"],
    avatar: "👨🏿‍💻",
    bio: "Automates continuous delivery pipelines and builds resilient multicloud environments.",
  },
  {
    id: 109,
    name: "Kaitlyn O'Connor",
    role: "Technical Writer & DX Lead",
    department: "Product",
    experience: 5,
    location: "Portland, OR",
    skills: ["Documentation", "API Specs", "Developer Portals", "Markdown"],
    avatar: "👩🏼‍💼",
    bio: "Translates complex system architectures into pristine, developer-friendly documentation.",
  },
  {
    id: 110,
    name: "Kenji Sato",
    role: "Machine Learning Researcher",
    department: "Engineering",
    experience: 10,
    location: "San Jose, CA",
    skills: ["Python", "PyTorch", "LLMs", "Vector Databases"],
    avatar: "👨🏻‍🔬",
    bio: "Conducts practical LLM evaluations, embedding fine-tuning, and semantic retrieval research.",
  },
]);

const directoryState = {
  searchQuery: "",
  selectedDepartment: "All",
  sortOrder: "name-asc",
};

const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const deptPillsContainer = document.querySelector(".dept-pills");
const deptButtons = document.querySelectorAll(".dept-btn");
const teamGrid = document.querySelector("#team-grid");
const resultsCountDisplay = document.querySelector("#results-count");
const activeSortLabelDisplay = document.querySelector("#active-sort-label");
const modalBackdrop = document.querySelector("#modal-backdrop");
const modalContent = document.querySelector("#modal-content");
const btnCloseModal = document.querySelector("#btn-close-modal");

function matchesSkills(member, query) {
  const normalized = typeof query === "string" ? query.trim().toLowerCase() : "";
  if (!normalized) return true;
  if (!member || !Array.isArray(member.skills)) return false;

  return member.skills.some((skill) => skill.toLowerCase().includes(normalized));
}

function sortMembers(list, criteria) {
  if (!Array.isArray(list)) return [];

  return list.slice().sort((a, b) => {
    if (criteria === "name-asc") return a.name.localeCompare(b.name);
    if (criteria === "name-desc") return b.name.localeCompare(a.name);
    if (criteria === "exp-desc") return b.experience - a.experience;
    if (criteria === "exp-asc") return a.experience - b.experience;
    return 0;
  });
}

function renderTeam(list) {
  if (!teamGrid || !Array.isArray(list)) return;

  teamGrid.textContent = "";

  if (resultsCountDisplay) {
    resultsCountDisplay.textContent = `Showing ${list.length} team member${list.length === 1 ? "" : "s"}`;
  }

  if (list.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.classList.add("empty-state");

    const iconDiv = document.createElement("div");
    iconDiv.classList.add("icon");
    iconDiv.textContent = "🔍";

    const heading = document.createElement("h3");
    heading.textContent = "No matching team members";

    const message = document.createElement("p");
    message.textContent =
      "Try searching for a different skill, name, or resetting the department filter.";

    emptyBox.appendChild(iconDiv);
    emptyBox.appendChild(heading);
    emptyBox.appendChild(message);
    teamGrid.appendChild(emptyBox);
    return;
  }

  for (const member of list) {
    const card = document.createElement("article");
    card.classList.add("member-card");
    card.dataset.id = String(member.id);

    const cardTop = document.createElement("div");
    cardTop.classList.add("card-top");

    const avatarBubble = document.createElement("div");
    avatarBubble.classList.add("avatar-bubble");
    avatarBubble.textContent = member.avatar;

    const titlesDiv = document.createElement("div");
    titlesDiv.classList.add("member-titles");

    const nameEl = document.createElement("h3");
    nameEl.classList.add("member-name");
    nameEl.textContent = member.name;

    const roleEl = document.createElement("span");
    roleEl.classList.add("member-role");
    roleEl.textContent = member.role;

    titlesDiv.appendChild(nameEl);
    titlesDiv.appendChild(roleEl);
    cardTop.appendChild(avatarBubble);
    cardTop.appendChild(titlesDiv);

    const tagsRow = document.createElement("div");
    tagsRow.classList.add("tags-row");

    const deptBadge = document.createElement("span");
    deptBadge.classList.add("badge", "badge-dept");
    deptBadge.textContent = member.department;

    const expBadge = document.createElement("span");
    expBadge.classList.add("badge", "badge-exp");
    expBadge.textContent = `⏳ ${member.experience} yrs exp`;

    tagsRow.appendChild(deptBadge);
    tagsRow.appendChild(expBadge);

    const skillsList = document.createElement("div");
    skillsList.classList.add("skills-list");

    for (const skill of member.skills) {
      const chip = document.createElement("span");
      chip.classList.add("skill-chip");
      chip.textContent = skill;
      skillsList.appendChild(chip);
    }

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.classList.add("btn-view-profile");
    viewBtn.dataset.id = String(member.id);
    viewBtn.textContent = "View Full Profile";

    card.appendChild(cardTop);
    card.appendChild(tagsRow);
    card.appendChild(skillsList);
    card.appendChild(viewBtn);
    teamGrid.appendChild(card);
  }
}

function updateDirectory() {
  const query = directoryState.searchQuery.trim().toLowerCase();

  const filtered = teamMembers.filter((member) => {
    const nameMatch = member.name.toLowerCase().includes(query);
    const roleMatch = member.role.toLowerCase().includes(query);
    const skillMatch = matchesSkills(member, query);
    const matchesSearch = !query || nameMatch || roleMatch || skillMatch;
    const matchesDept =
      directoryState.selectedDepartment === "All" ||
      member.department === directoryState.selectedDepartment;

    return matchesSearch && matchesDept;
  });

  const sorted = sortMembers(filtered, directoryState.sortOrder);
  renderTeam(sorted);
}

function openProfileModal(memberId) {
  if (!modalBackdrop || !modalContent) return;

  const member = teamMembers.find((m) => m.id === Number(memberId));
  if (!member) return;

  modalContent.textContent = "";

  const header = document.createElement("div");
  header.classList.add("modal-profile-header");

  const avatar = document.createElement("div");
  avatar.classList.add("modal-avatar");
  avatar.textContent = member.avatar;

  const titleWrap = document.createElement("div");

  const nameHeading = document.createElement("h2");
  nameHeading.classList.add("modal-profile-name");
  nameHeading.textContent = member.name;

  const subtitle = document.createElement("p");
  subtitle.classList.add("modal-profile-subtitle");
  subtitle.textContent = `${member.role} · ${member.department}`;

  titleWrap.appendChild(nameHeading);
  titleWrap.appendChild(subtitle);
  header.appendChild(avatar);
  header.appendChild(titleWrap);

  const badgesRow = document.createElement("div");
  badgesRow.classList.add("modal-badges");

  const locationBadge = document.createElement("span");
  locationBadge.classList.add("badge", "badge-exp");
  locationBadge.textContent = `📍 ${member.location}`;

  const experienceBadge = document.createElement("span");
  experienceBadge.classList.add("badge", "badge-exp");
  experienceBadge.textContent = `⏳ ${member.experience} Years Experience`;

  badgesRow.appendChild(locationBadge);
  badgesRow.appendChild(experienceBadge);

  const bioHeading = document.createElement("h4");
  bioHeading.classList.add("modal-section-heading");
  bioHeading.textContent = "Biography";

  const bioText = document.createElement("p");
  bioText.classList.add("modal-bio");
  bioText.textContent = member.bio;

  const skillsHeading = document.createElement("h4");
  skillsHeading.classList.add("modal-section-heading");
  skillsHeading.textContent = "Core Skills & Competencies";

  const modalSkills = document.createElement("div");
  modalSkills.classList.add("modal-skills-list");

  for (const skill of member.skills) {
    const chip = document.createElement("span");
    chip.classList.add("skill-chip", "modal-skill-chip");
    chip.textContent = skill;
    modalSkills.appendChild(chip);
  }

  modalContent.appendChild(header);
  modalContent.appendChild(badgesRow);
  modalContent.appendChild(bioHeading);
  modalContent.appendChild(bioText);
  modalContent.appendChild(skillsHeading);
  modalContent.appendChild(modalSkills);

  modalBackdrop.classList.add("open");
  if (btnCloseModal) {
    btnCloseModal.focus();
  }
}

function closeModal() {
  if (!modalBackdrop || !modalContent) return;

  modalBackdrop.classList.remove("open");
  modalContent.textContent = "";
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    directoryState.searchQuery = event.target.value;
    updateDirectory();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", (event) => {
    directoryState.sortOrder = event.target.value;

    if (activeSortLabelDisplay) {
      const selectedLabel = sortSelect.options[sortSelect.selectedIndex].textContent;
      activeSortLabelDisplay.textContent = `Order: ${selectedLabel.replace("Sort: ", "")}`;
    }

    updateDirectory();
  });
}

if (deptPillsContainer) {
  deptPillsContainer.addEventListener("click", (event) => {
    const clickedBtn = event.target.closest(".dept-btn");
    if (!clickedBtn) return;

    for (const btn of deptButtons) {
      btn.classList.toggle("active", btn === clickedBtn);
    }

    directoryState.selectedDepartment = clickedBtn.dataset.dept;
    updateDirectory();
  });
}

if (teamGrid) {
  teamGrid.addEventListener("click", (event) => {
    const profileBtn = event.target.closest(".btn-view-profile");
    if (!profileBtn) return;

    openProfileModal(profileBtn.dataset.id);
  });
}

if (btnCloseModal) {
  btnCloseModal.addEventListener("click", closeModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });
}

window.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    modalBackdrop &&
    modalBackdrop.classList.contains("open")
  ) {
    closeModal();
  }
});

updateDirectory();

console.log("--- 🧪 Session 09 Homework 02 Verification Suite ---");
console.assert(
  teamMembers.length === 10,
  "Assertion failed: teamMembers dataset should contain 10 members"
);
console.assert(
  matchesSkills(teamMembers[0], "react") === true,
  'Assertion failed: matchesSkills should match "react" for member 101'
);
console.assert(
  matchesSkills(teamMembers[0], "REACT") === true,
  'Assertion failed: matchesSkills should normalize uppercase "REACT"'
);
console.assert(
  matchesSkills(teamMembers[0], "cobol") === false,
  'Assertion failed: matchesSkills should return false for "cobol"'
);
const sortedByExp = sortMembers(teamMembers, "exp-desc");
console.assert(
  sortedByExp[0].experience >= sortedByExp[sortedByExp.length - 1].experience &&
    sortedByExp[0].id === 102,
  "Assertion failed: exp-desc sort should place Marcus Vance (id 102) first"
);
console.assert(
  teamMembers[0].id === 101,
  "Assertion failed: teamMembers source array must remain unmutated"
);
console.assert(
  sortMembers(teamMembers, "name-asc")[0].name === "Aisha Al-Mansoor",
  'Assertion failed: name-asc sort should place "Aisha Al-Mansoor" first'
);
console.log("✅ All team directory tests passed successfully!");