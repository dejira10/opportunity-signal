/**
 * "Learn more" on a service card opens that service's dialog. Listens in the
 * capture phase, so the quote button inside closes this dialog before the quiz
 * opens its own, and focus ends up in the quiz.
 */
document.addEventListener(
  "click",
  (event) => {
    if (!(event.target instanceof Element)) return;
    const opener = event.target.closest<HTMLElement>("[data-service-open]");
    if (opener) {
      document.querySelector<HTMLDialogElement>(`#about-${opener.dataset.serviceOpen}`)?.showModal();
      return;
    }
    const dialog = event.target.closest<HTMLDialogElement>("[data-service-dialog]");
    if (dialog && (event.target === dialog || event.target.closest("[data-service-close], [data-quiz-open]"))) dialog.close();
  },
  true,
);
