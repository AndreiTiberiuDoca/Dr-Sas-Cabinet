const reviewsWidget = document.querySelector(".google-reviews");
const mapsKey = reviewsWidget?.dataset.googleMapsKey?.trim();

if (mapsKey) {
  const section = reviewsWidget.closest("section");
  const placeDetails = reviewsWidget.querySelector("gmp-place-details");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      loadGoogleReviews();
    }, {rootMargin: "240px"});
    observer.observe(section);
  } else {
    loadGoogleReviews();
  }

  function loadGoogleReviews() {
    const script = document.createElement("script");
    const apiUrl = new URL("https://maps.googleapis.com/maps/api/js");
    apiUrl.search = new URLSearchParams({
      key: mapsKey,
      v: "weekly",
      language: "ro",
      region: "RO",
      loading: "async",
      callback: "initCabinetReviews"
    });
    let expired = false;
    const timeout = setTimeout(fallback, 12000);

    function fallback() {
      expired = true;
      clearTimeout(timeout);
      reviewsWidget.hidden = true;
    }

    placeDetails.addEventListener("gmp-load", () => {
      clearTimeout(timeout);
      if (!expired) reviewsWidget.hidden = false;
    }, {once: true});
    placeDetails.addEventListener("gmp-error", fallback);
    window.initCabinetReviews = async () => {
      try {
        await window.google.maps.importLibrary("places");
      } catch {
        fallback();
      }
    };
    window.gm_authFailure = fallback;
    script.src = apiUrl.href;
    script.async = true;
    script.addEventListener("error", fallback, {once: true});
    document.head.append(script);
  }
}
