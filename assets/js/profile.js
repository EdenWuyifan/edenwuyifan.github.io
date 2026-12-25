var filterButtons = document.querySelectorAll("[data-publication-filter]");
var publicationCards = document.querySelectorAll("[data-publication-year]");

filterButtons.forEach(function (button) {
	button.addEventListener("click", function () {
		var filter = button.getAttribute("data-publication-filter");

		filterButtons.forEach(function (item) {
			var active = item === button;
			item.classList.toggle("active", active);
			item.setAttribute("aria-pressed", active);
		});

		publicationCards.forEach(function (card) {
			card.hidden = filter !== "all" && card.getAttribute("data-publication-year") !== filter;
		});
	});
});

var holidayToggle = document.querySelector("[data-holiday-toggle]");
var holidayCard = document.querySelector("[data-holiday-card]");
var holidayFront = document.querySelector('[data-holiday-face="front"]');
var holidayInside = document.querySelector('[data-holiday-face="inside"]');
var holidayCaption = document.querySelector("[data-holiday-caption]");

if (holidayFront && holidayInside) {
	var showingInside = false;

	var updateHolidayFace = function () {
		holidayFront.hidden = showingInside;
		holidayInside.hidden = !showingInside;
		if (holidayToggle) {
			holidayToggle.setAttribute("aria-pressed", String(showingInside));
			holidayToggle.textContent = showingInside ? "View front cover" : "View inside card";
		}
		if (holidayCaption) {
			holidayCaption.textContent = showingInside
				? "Inside note · Click card to flip"
				: "Front cover · Click card to flip";
		}
	};

	var flipHolidayCard = function () {
		showingInside = !showingInside;
		updateHolidayFace();
	};

	if (holidayToggle) {
		holidayToggle.addEventListener("click", flipHolidayCard);
	}
	if (holidayCard) {
		holidayCard.addEventListener("click", flipHolidayCard);
		holidayCard.addEventListener("keydown", function (event) {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				flipHolidayCard();
			}
		});
	}
}

