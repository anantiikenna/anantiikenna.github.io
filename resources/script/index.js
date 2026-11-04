// Building the modal elements for every project image (view1 ... view10)
let viewArray = [];
let vImgArray = [];
let imgArray = [];
let captionTextArray = [];
let closeXArray = [];

for (let i = 1; i <= 10; i++) {
  let view = document.getElementById('view' + i);
  let vImage = document.getElementById('vimage' + i);
  let img = document.getElementById('img' + String(i).padStart(2, '0'));
  let captionText = document.getElementById('caption' + i);
  let closeX = vImage ? vImage.querySelector('.close') : null;

  if (view && vImage && img && captionText && closeX) {
    viewArray.push(view);
    vImgArray.push(vImage);
    imgArray.push(img);
    captionTextArray.push(captionText);
    closeXArray.push(closeX);
  }
}

// Creating a function that executes each Click element.
let call = () => {
  for (let j = 0; j < viewArray.length; j++) {
    viewArray[j].onclick = function () {
      vImgArray[j].style.display = "block";
      captionTextArray[j].innerHTML = imgArray[j].alt;
    };
    closeXArray[j].onclick = function () {
      vImgArray[j].style.display = "none";
    };
  }

  window.addEventListener('mouseup', function (event) {
    for (let i = 0; i < vImgArray.length; i++) {
      if (event.target !== viewArray[i] && event.target !== imgArray[i]) {
        vImgArray[i].style.display = "none";
      }
    }
  });
}


call();
