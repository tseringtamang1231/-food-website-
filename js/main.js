// Fade images in and stop the shimmer once each one has loaded
document.querySelectorAll(".img-wrap img").forEach(function (img) {
  var wrap = img.parentElement;
  function done() {
    wrap.classList.add("loaded");
  }
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener("load", done);
    img.addEventListener("error", done);
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
