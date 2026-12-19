(() => {
	'use strict';

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* ----------------------------------------------------------------------
	   Header: subtle glass background once the page is scrolled
	   ---------------------------------------------------------------------- */
	const header = document.getElementById('header');

	const updateHeader = () => {
		header.classList.toggle('is-scrolled', window.scrollY > 12);
	};

	updateHeader();
	window.addEventListener('scroll', updateHeader, { passive: true });

	/* ----------------------------------------------------------------------
	   Mobile navigation
	   ---------------------------------------------------------------------- */
	const nav = document.getElementById('site-nav');
	const navToggle = document.querySelector('.nav-toggle');

	const setNavOpen = (open) => {
		nav.classList.toggle('is-open', open);
		navToggle.setAttribute('aria-expanded', String(open));
		navToggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
	};

	navToggle.addEventListener('click', () => {
		setNavOpen(!nav.classList.contains('is-open'));
	});

	nav.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => setNavOpen(false));
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && nav.classList.contains('is-open')) {
			setNavOpen(false);
			navToggle.focus();
		}
	});

	document.addEventListener('click', (event) => {
		if (nav.classList.contains('is-open') && !nav.contains(event.target) && !navToggle.contains(event.target)) {
			setNavOpen(false);
		}
	});

	window.addEventListener('resize', () => {
		if (window.innerWidth > 820) setNavOpen(false);
	});

	/* ----------------------------------------------------------------------
	   Reveal elements on scroll
	   ---------------------------------------------------------------------- */
	const revealItems = document.querySelectorAll('[data-reveal]');

	if (prefersReducedMotion || !('IntersectionObserver' in window)) {
		revealItems.forEach((item) => item.classList.add('is-visible'));
	} else {
		const revealObserver = new IntersectionObserver(
			(entries, observer) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				});
			},
			{ threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
		);

		revealItems.forEach((item) => revealObserver.observe(item));
	}

	/* ----------------------------------------------------------------------
	   Active navigation link based on the section in view
	   ---------------------------------------------------------------------- */
	const navLinks = new Map();

	document.querySelectorAll('.nav-link').forEach((link) => {
		const href = link.getAttribute('href') || '';
		const sectionId = link.dataset.section || (href.startsWith('#') ? href.slice(1) : '');
		if (sectionId) navLinks.set(sectionId, link);
	});

	if ('IntersectionObserver' in window && navLinks.size) {
		const setActiveLink = (id) => {
			navLinks.forEach((link, key) => {
				const isActive = key === id;
				link.classList.toggle('is-active', isActive);
				if (isActive) {
					link.setAttribute('aria-current', 'location');
				} else {
					link.removeAttribute('aria-current');
				}
			});
		};

		const spyObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					setActiveLink(entry.target.id === 'hero' ? null : entry.target.id);
				});
			},
			{ rootMargin: '-42% 0px -52% 0px', threshold: 0 }
		);

		['hero', ...navLinks.keys()].forEach((id) => {
			const section = document.getElementById(id);
			if (section) spyObserver.observe(section);
		});
	}

	/* ----------------------------------------------------------------------
	   Table-of-contents navigation (skills page)
	   ---------------------------------------------------------------------- */
	const subnavLinks = Array.from(document.querySelectorAll('.subnav-link'));

	if ('IntersectionObserver' in window && subnavLinks.length) {
		const subLinks = new Map(
			subnavLinks.map((link) => [(link.getAttribute('href') || '').slice(1), link])
		);

		const setSubnavActive = (id) => {
			subLinks.forEach((link, key) => {
				const isActive = key === id;
				link.classList.toggle('is-active', isActive);
				if (isActive) {
					link.setAttribute('aria-current', 'location');
				} else {
					link.removeAttribute('aria-current');
				}
			});
		};

		const subnavObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					setSubnavActive(entry.target.id === 'page-hero' ? null : entry.target.id);
				});
			},
			{ rootMargin: '-35% 0px -55% 0px', threshold: 0 }
		);

		['page-hero', ...subLinks.keys()].forEach((id) => {
			const target = document.getElementById(id);
			if (target) subnavObserver.observe(target);
		});
	}

	/* ----------------------------------------------------------------------
	   Terminal command: small typewriter loop
	   ---------------------------------------------------------------------- */
	const commandEl = document.getElementById('terminal-command');

	if (commandEl && !prefersReducedMotion) {
		const commands = ['npm run build', 'cargo build --release', 'zig build', 'git push origin main'];
		let commandIndex = 0;
		let charIndex = 0;
		let isDeleting = false;

		const type = () => {
			const current = commands[commandIndex];

			if (!isDeleting) {
				charIndex += 1;
				commandEl.textContent = current.slice(0, charIndex);

				if (charIndex === current.length) {
					isDeleting = true;
					window.setTimeout(type, 1700);
					return;
				}

				window.setTimeout(type, 60 + Math.random() * 55);
			} else {
				charIndex -= 1;
				commandEl.textContent = current.slice(0, charIndex);

				if (charIndex === 0) {
					isDeleting = false;
					commandIndex = (commandIndex + 1) % commands.length;
					window.setTimeout(type, 380);
					return;
				}

				window.setTimeout(type, 30);
			}
		};

		window.setTimeout(type, 1300);
	}

	/* ----------------------------------------------------------------------
	   Pointer spotlight on cards
	   ---------------------------------------------------------------------- */
	const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

	if (!prefersReducedMotion && supportsHover) {
		const spotlightCards = document.querySelectorAll('.skill-card, .project-card, .contact-card, [data-spotlight]');

		spotlightCards.forEach((card) => {
			card.addEventListener('pointermove', (event) => {
				const rect = card.getBoundingClientRect();
				card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
				card.style.setProperty('--my', `${event.clientY - rect.top}px`);
			});

			card.addEventListener('pointerleave', () => {
				card.style.removeProperty('--mx');
				card.style.removeProperty('--my');
			});
		});
	}

	/* ----------------------------------------------------------------------
	   Footer year
	   ---------------------------------------------------------------------- */
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
