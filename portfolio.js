'use strict';

const views = document.querySelectorAll('[data-view]');
const frames = document.querySelectorAll('[data-frame]');
views.forEach((view, index) => {
  view.addEventListener('click', () => {
    views.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
    frames.forEach((frame, i) => { frame.hidden = i !== index; });
  });
});
