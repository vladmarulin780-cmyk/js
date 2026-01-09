const thumbs = document.querySelectorAll('.thumb');
const bigImage = document.getElementById('bigImage');

if (thumbs.length > 0) {
  bigImage.src = thumbs[0].src;
  bigImage.alt = thumbs[0].alt;
}

thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    bigImage.src = thumb.src;      
    bigImage.alt = thumb.alt;      
  });
});
