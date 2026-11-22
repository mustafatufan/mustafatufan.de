// The language menu is a <details> element and works without this script.
// This only closes it on a click outside of it and on Escape.
(function () {
	var menu = document.querySelector('.lang-more');
	if (!menu) {
		return;
	}
	document.addEventListener('click', function (event) {
		if (menu.open && !menu.contains(event.target)) {
			menu.open = false;
		}
	});
	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape' && menu.open) {
			menu.open = false;
			menu.querySelector('summary').focus();
		}
	});
})();
