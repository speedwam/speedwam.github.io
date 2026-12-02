const pageVideos = Array.from(document.querySelectorAll<HTMLVideoElement>('video'));
pageVideos.forEach(video => video.addEventListener('play', () => {
  pageVideos.forEach(other => { if (other !== video) other.pause(); });
}));

const dialog = document.querySelector<HTMLDialogElement>('#figure-dialog');
const dialogImage = document.querySelector<HTMLImageElement>('#dialog-image');
const caption = document.querySelector('#figure-dialog-caption');
let lastFigureButton: HTMLButtonElement | null = null;
document.querySelectorAll<HTMLButtonElement>('[data-zoom-src]').forEach(button => {
  button.addEventListener('click', () => {
    if (!dialog || !dialogImage || !caption) return;
    dialogImage.src = button.dataset.zoomSrc || '';
    dialogImage.alt = button.querySelector('img')?.alt || '';
    caption.textContent = button.dataset.zoomCaption || '';
    lastFigureButton = button;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
document.getElementById('close-figure')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
dialog?.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  lastFigureButton?.focus({ preventScroll: true });
});

const copyButton = document.querySelector<HTMLButtonElement>('#copy-citation');
let copyFeedbackTimer: number | undefined;
copyButton?.addEventListener('click', async () => {
  window.clearTimeout(copyFeedbackTimer);
  const citation = document.getElementById('citation-text')?.textContent || '';
  const status = document.getElementById('copy-status');
  const label = copyButton.querySelector('span');
  try {
    await navigator.clipboard.writeText(citation);
    if (label) label.textContent = 'Copied';
    copyButton.dataset.state = 'copied';
    if (status) status.textContent = 'BibTeX citation copied to clipboard.';
    window.clearTimeout(copyFeedbackTimer);
    copyFeedbackTimer = window.setTimeout(() => {
      if (label) label.textContent = 'Copy';
      delete copyButton.dataset.state;
    }, 2200);
  } catch {
    window.clearTimeout(copyFeedbackTimer);
    delete copyButton.dataset.state;
    const content = document.getElementById('citation-text');
    if (content) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(content);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    if (label) label.textContent = 'Select & copy';
    if (status) status.textContent = 'Clipboard access is unavailable. The citation is selected; use your copy shortcut.';
  }
});

