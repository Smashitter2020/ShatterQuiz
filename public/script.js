const choices = document.querySelectorAll('.choice');
const dropzones = document.querySelectorAll('.dropzone-answers');
const submitBtn = document.getElementById('submitBtn');

let draggedEl = null;
let offsetX = 0;
let offsetY = 0;

function isInsideDropzone(x, y, zone) {
  const rect = zone.getBoundingClientRect();
  return (
    x >= rect.left &&
    x <= rect.right &&
    y >= rect.top &&
    y <= rect.bottom
  );
}

function resetDraggedStyle(el) {
  el.style.position = '';
  el.style.left = '';
  el.style.top = '';
  el.style.zIndex = '';
  el.style.width = 100 + "%";
}

choices.forEach(choice => {
  choice.addEventListener('pointerdown', e => {
    draggedEl = choice;

    const rect = choice.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    choice.style.position = 'absolute';
    choice.style.zIndex = 1000;
    choice.style.width = 50 + "%";

    moveAt(e.pageX, e.pageY);

    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
  });
});

function moveAt(pageX, pageY) {
  if (!draggedEl) return;
  draggedEl.style.left = pageX - offsetX + 'px';
  draggedEl.style.top = pageY - offsetY + 'px';
}

function onPointerMove(e) {
  moveAt(e.pageX, e.pageY);
}

function onPointerUp(e) {
  if (!draggedEl) return;

  let dropped = false;

  dropzones.forEach(zone => {
    if (isInsideDropzone(e.clientX, e.clientY, zone)) {
      zone.appendChild(draggedEl);
      dropped = true;
    }
  });

  if (!dropped) {
    document.querySelector('.choices').appendChild(draggedEl);
  }

  resetDraggedStyle(draggedEl);

  document.removeEventListener('pointermove', onPointerMove);
  document.removeEventListener('pointerup', onPointerUp);

  draggedEl = null;
}

submitBtn.addEventListener('click', () => {
  let correct = 0;
  let total = choices.length;
  const result = document.getElementById("result");

  dropzones.forEach(zone => {
    const expected = zone.dataset.draggableAnswer;
    const children = zone.querySelectorAll('.choice');

    children.forEach(child => {
      if (child.dataset.draggableAnswer === expected) {
        correct++;
      }
    });
  });
  
  if (correct >= total) {
    result.style.backgroundColor = "#66BB6A50";
  } else if(correct >= 4) {
    result.style.backgroundColor = "#FFEB3B50";
  } else if (correct >= 2) {
    result.style.backgroundColor = "#F57F1750";
  } else {
    result.style.backgroundColor = "#EF535050";
  }
  result.textContent = `You got ${correct} / ${total} correct.`;
  submitBtn.style.display = "none";
});