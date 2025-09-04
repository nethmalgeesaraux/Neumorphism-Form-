window.addEventListener("DOMContentLoaded",() => {
	const c = new Clock1(".clock");
});

class Clock1 {
	timeUpdateLoop = null;

	constructor(el) {
		this.el = document.querySelector(el);

		this.init();
	}
	init() {
		this.timeUpdate(true);
	}
	get timeAsObject() {
		const date = new Date();
		let h = date.getHours();
		const m = date.getMinutes();
		const s = date.getSeconds();
		const ap = h > 11 ? "PM" : "AM";
		// milliseconds since 1/1/1970
		const since1970 = date.getTime() - date.getTimezoneOffset() * 60 * 1000;
		// deal with midnight and 13:00
		if (h === 0) h += 12;
		else if (h > 12) h -= 12;

		return { h, m, s, ap, since1970 };
	}
	get timeAsString() {
		let { h, m, s, ap } = this.timeAsObject;
		// prepend 0 to the minute and second if single digits
		if (m < 10) m = `0${m}`;
		if (s < 10) s = `0${s}`;

		return `${h}:${m}:${s} ${ap}`;
	}
	timeUpdate(firstTime) {
		if (!firstTime) {
			const movingClass = "clock--moving";
			// reapply the animation class to keep the animation in sync with JS
			this.el?.classList.remove(movingClass);
			void this.el.offsetWidth;
			this.el?.classList.add(movingClass);
		}
		// update the `aria-label`
		this.el?.setAttribute("aria-label", this.timeAsString);
		// rotate the hands
		const time = this.timeAsObject;
		Object.keys(time).forEach(hand => {
			const handEl = this.el?.querySelector(`[data-hand="${hand}"]`);

			if (handEl) {
				let angle;
				let animateOffset;
				const roundDownSec = Math.floor(time.since1970 / 1000) * 1000;

				switch (hand) {
					case "h":
						const msIn12Hrs = 60 * 60 * 12 * 1000;
						angle = roundDownSec % msIn12Hrs / msIn12Hrs;
						animateOffset = 0.6;
						break;
					case "m":
						const msIn1Hr = 60 * 60 * 1000;
						angle = roundDownSec % msIn1Hr / msIn1Hr;
						animateOffset = 0.75;
						break;
					default:
						const msIn1Min = 60 * 1000;
						angle = roundDownSec % msIn1Min / msIn1Min;
						animateOffset = 0.9;
				}

				angle *= 360;

				if (firstTime === true) {
					handEl.animate(
						[
							{ offset: 0, transform: "rotate(0deg) scaleY(0)" },
							{ offset: 0.3, transform: "rotate(0deg) scaleY(0)" },
							{ offset: animateOffset, transform: `rotate(${angle}deg) scaleY(1)` },
							{ offset: 1, transform: `rotate(${angle}deg) scaleY(1)` },
						],
						{
							duration: 1000,
							easing: "ease-in-out"
						}
					);
				}
				handEl.style.transform = `rotate(${angle}deg)`;
			}
		});
		// loop
		clearTimeout(this.timeUpdateLoop);
		this.timeUpdateLoop = setTimeout(this.timeUpdate.bind(this),1e3);
	}
}