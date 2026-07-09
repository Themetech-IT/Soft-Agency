(function ($) {
	'use strict';

	// Preloader
	window.onload = function () {
		setTimeout(function () {
			var loader = document.querySelector('.preloader-container');
			loader.classList.add("active_new");
			$('.preloader').addClass('active');

			//  document.body.style.overflow = 'hidden'; 
		}, 4000);


		const spans = document.querySelectorAll('.preloader-text span');
		spans.forEach((span, index) => {
			setTimeout(() => {
				span.style.opacity = '1';
				span.style.animation = ' expandWidth 10s forwards, fadeOut 5s forwards';
			}, index * 200);
		});
	};

	// Mobole menu closing
	document.addEventListener("DOMContentLoaded", function () {
		const navLinks = document.querySelectorAll(".nav-link");
		const navbarCollapse = document.querySelector(".navbar-collapse");

		navLinks.forEach((link) => {
			link.addEventListener("click", () => {
				if (navbarCollapse.classList.contains("show")) {
					new bootstrap.Collapse(navbarCollapse).hide();
				}
			});
		});
	});

	// Nav bar bg
	const navbar = document.getElementById('navbar');

	window.addEventListener('scroll', () => {
		if (window.scrollY > 100) {
			navbar.classList.add('scrolled');
		} else {
			navbar.classList.remove('scrolled');
		}
	});

	$(document).ready(function (e) {

		var sliderfor = $('.slider-for').slick({
			slidesToShow: 1,
			slidesToScroll: 1,
			arrows: false,
			dots: false,
			fade: true,
			asNavFor: '.slider-nav'
		});

		var slidernav = $('.slider-nav').slick({
			slidesToShow: 1,
			slidesToScroll: 1,
			asNavFor: '.slider-for',
			dots: true,
			arrows: false,
			appendDots: $(".custom-slick-dots")
		});

		$('.custom-slick-arrow-left').on('click', function () {
			$('.slider-for').slick('slickPrev');
			$('.slider-nav').slick('slickPrev');
		});
		$('.custom-slick-arrow-right').on('click', function () {
			$('.slider-for').slick('slickNext');
			$('.slider-nav').slick('slickNext');
		});
	});

	// Mixer
	var containerEl = document.querySelector(".portfolio-item");
	var mixer = mixitup(containerEl, {
		animation: {
			effects: "fade translateZ(-100px)",
			effectsIn: "fade translateY(-100%)",
			easing: "cubic-bezier(0.645, 0.045, 0.355, 1)"
		}
	});

	$("[data-fancybox]").fancybox({
		loop: true,
		hash: true,
		transitionEffect: "slide",
		clickContent: function (current, event) {
			return current.type === "image" ? "next" : false;
		}
	});

	// CounterUp
	$('.number').counterUp({
		delay: 10,
		time: 2000
	});

	new WOW().init();

	//Scroll 
	$(window).scroll(function () {
		if ($(this).scrollTop() > 100) {
			$(".back-to-top").fadeIn();
		} else {
			$(".back-to-top").fadeOut();
		}
	});
	$(".back-to-top").click(function () {
		$("html, body").animate({ scrollTop: 1 }, 1000)
	})

})(jQuery);