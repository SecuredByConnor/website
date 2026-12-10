// Runs before the page paints so a saved light theme doesn't flash dark first.
(function () {
	try {
		var t = localStorage.getItem('theme');
		if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
	} catch (e) {}
})();
