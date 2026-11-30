// JavaScript Document
// Every page loads this file, so each feature first checks that its elements exist.

console.log("JavaScript is successfully connected to the HTML document!");

// ---------------------------------------------------------------------------
// LAB 1: Variables, DOM selection, first interactivity
// ---------------------------------------------------------------------------
const siteTitle = "My Design Portfolio";
let projectCount = 3;
console.log("Site Title:", siteTitle);
console.log("Current Project count:", projectCount);

const mainHeading = document.querySelector("h1");
console.log("Selected Heading Element:", mainHeading);

if (mainHeading) {
	mainHeading.style.cursor = "pointer";

	mainHeading.addEventListener("click", function () {
		mainHeading.style.color = "#ffcc00"; // accent gold on click
		console.log("Heading was clicked! Interactivity unlocked.");
	});
}

// ---------------------------------------------------------------------------
// Mobile hamburger menu
// ---------------------------------------------------------------------------
const menuBtn = document.querySelector("#menu-btn");
const navList = document.querySelector("#nav-list");

if (menuBtn && navList) {
	menuBtn.addEventListener("click", function () {
		const isOpen = navList.classList.toggle("show-nav");
		menuBtn.setAttribute("aria-expanded", isOpen);
		console.log("Mobile navigation menu toggled!");
	});
}

// ---------------------------------------------------------------------------
// Light / Dark theme switcher (remembered between pages)
// ---------------------------------------------------------------------------
const themeBtn = document.querySelector("#theme-btn");
const bodyElement = document.body;

function applyTheme(isLight) {
	bodyElement.classList.toggle("light-theme", isLight);
	// The button names the mode you will switch TO
	themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
}

if (themeBtn) {
	let savedTheme = null;
	try { savedTheme = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
	applyTheme(savedTheme === "light");

	themeBtn.addEventListener("click", function () {
		const isLight = !bodyElement.classList.contains("light-theme");
		applyTheme(isLight);
		try { localStorage.setItem("theme", isLight ? "light" : "dark"); } catch (e) { /* ignore */ }
		console.log(isLight ? "Light Mode Activated" : "Dark Mode Activated");
	});
}

// ---------------------------------------------------------------------------
// LESSON 3: Dynamic data rendering & content filtering (Projects page)
// ---------------------------------------------------------------------------
const projects = [
	{
		title: "Snowman Scene",
		category: "animation",
		description: "I had to make a simple scene so I was thinking of what to create and I decided to build a simple snowman.",
		image: "images/Screenshot_2026-09-17_215927.png",
		alt: "3D snowman wearing a red top hat in front of a green backdrop"
	},
	{
		title: "3D Printable Heart",
		category: "3d",
		description: "I had to make a small 3D printable object and wanted to make a little heart.",
		image: "images/Screenshot_2026-09-17_220203.png",
		alt: "Red 3D heart model with a hole for a keychain"
	},
	{
		title: "Gummy Lego Duck",
		category: "hobby",
		description: "I got bored and slightly hungry and had gummies that are made to look like Legos, so I built a duck.",
		image: "images/20240421_164343.jpg",
		alt: "Lego-shaped gummies arranged to look like a duck"
	}
];

const categoryNames = { animation: "Animation", "3d": "3D Printing", hobby: "Free Time" };

const projectGrid = document.querySelector("#project-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function displayProjects(projectList) {
	if (!projectGrid) return;

	if (projectList.length === 0) {
		projectGrid.innerHTML = "<p>No project items found in this category.</p>";
		return;
	}

	let cardsHTML = "";
	projectList.forEach(function (project) {
		cardsHTML += `
			<article class="card">
				<img src="${project.image}" alt="${project.alt}" width="300" height="220" loading="lazy">
				<div class="card-body">
					<span class="tag">${categoryNames[project.category]}</span>
					<h3>${project.title}</h3>
					<p>${project.description}</p>
				</div>
			</article>`;
	});
	projectGrid.innerHTML = cardsHTML;
}

if (projectGrid) {
	displayProjects(projects);

	filterButtons.forEach(function (button) {
		button.addEventListener("click", function (e) {
			filterButtons.forEach(function (btn) {
				btn.classList.remove("active");
				btn.setAttribute("aria-pressed", "false");
			});
			e.currentTarget.classList.add("active");
			e.currentTarget.setAttribute("aria-pressed", "true");

			const selectedCategory = e.currentTarget.dataset.category;
			if (selectedCategory === "all") {
				displayProjects(projects);
			} else {
				displayProjects(projects.filter(function (item) {
					return item.category === selectedCategory;
				}));
			}
		});
	});
}

// ---------------------------------------------------------------------------
// Contact form validation (Contact page)
// ---------------------------------------------------------------------------
function isValidEmail(email) {
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailPattern.test(email);
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
	const nameInput = document.querySelector("#user-name");
	const emailInput = document.querySelector("#user-email");
	const messageInput = document.querySelector("#user-message");
	const formStatus = document.querySelector("#form-status");

	function setError(input, errorId, message) {
		const errorContainer = document.querySelector(errorId);
		errorContainer.textContent = message;
		input.classList.toggle("input-error", message !== "");
		input.setAttribute("aria-invalid", message !== "");
		return message === "";
	}

	function checkName() {
		return setError(nameInput, "#name-error", nameInput.value.trim() === "" ? "Name field cannot be empty." : "");
	}
	function checkEmail() {
		return setError(emailInput, "#email-error", isValidEmail(emailInput.value.trim()) ? "" : "Please enter a valid email address.");
	}
	function checkMessage() {
		return setError(messageInput, "#message-error", messageInput.value.trim() === "" ? "Please write a message." : "");
	}

	[[nameInput, checkName], [emailInput, checkEmail], [messageInput, checkMessage]].forEach(function (pair) {
		pair[0].addEventListener("input", function () {
			if (pair[0].classList.contains("input-error")) pair[1]();
		});
	});

	contactForm.addEventListener("submit", function (event) {
		event.preventDefault();
		console.log("Form submission caught by JavaScript!");

		const cleanName = nameInput.value.trim();

		const nameOk = checkName();
		const emailOk = checkEmail();
		const messageOk = checkMessage();

		if (nameOk && emailOk && messageOk) {
			formStatus.textContent = "Thanks, " + cleanName + "! Your message was received.";
			formStatus.classList.add("success");
			contactForm.reset();
		} else {
			formStatus.textContent = "";
			formStatus.classList.remove("success");
			const firstError = contactForm.querySelector(".input-error");
			if (firstError) firstError.focus();
		}
	});
}