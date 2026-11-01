const form = document.querySelector("#contact-form");
const feedback = document.querySelector(".form-feedback");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  feedback.textContent = "Obrigado. Recebemos o seu pedido e entraremos em contacto em breve.";
  form.reset();
});
