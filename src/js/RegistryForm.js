export default class RegisterForm {
  constructor(container) {
    this.container = container;
  }

  createForm() {
    return `
      <form class="register-form">
        <div class="register-form-header">
          <h2>Выберите псевдоним</h2>
        </div>
        <input id="name" type="text" class="register-form-name" required="">
        <div class="register-form-message"></div>
        <div class="button-container">
          <button class="btn register-btn">Продолжить</button>
        </div>
      </form>
    `;
  }

  showForm() {
    this.container.insertAdjacentHTML("beforeend", this.createForm());
  }

  closeForm() {
    this.container.querySelector(".register-form").remove();
  }
}
