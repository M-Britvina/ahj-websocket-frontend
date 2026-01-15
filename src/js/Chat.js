import ChatAPI from "./api/ChatAPI";
import MessageList from "./MessageList";
import RegisterForm from "./RegistryForm";
import UserList from "./UserList";

export default class Chat {
  constructor(container) {
    this.container = container;
    this.api = new ChatAPI();
    this.websocket = null;
    this.name = null;
    this.registerForm = new RegisterForm(container);
    this.userList = null;
    this.messageList = null;
  }

  init() {
    this.registerForm.showForm();

    this.registerEvents();
  }

  onClick() {
    return (event) => {
      event.preventDefault();
      if (event.target.classList.contains("register-btn")) {
        this.registerUser();
      }
    };
  }

  registerUser() {
    const name = this.container.querySelector(".register-form-name").value;
    this.api.register(name, (response) => {
      if (response.status === "ok") {
        this.currentUser = response.user;
        this.registerForm.closeForm();
        this.userList = new UserList(this.container, this.currentUser);
        this.container.append(this.createChat());
        this.websocket = new WebSocket(
          "wss://ahj-websocket-backend.onrender.com/ws"
        );
        this.subscribeOnEvents();
      } else {
        this.container.querySelector(".register-form-message").innerText =
          response.message;
      }
    });
  }

  createChat() {
    const div = document.createElement("div");
    div.classList.add("chat");
    this.messageList = new MessageList(div);
    div.append(this.createMessageForm());
    return div;
  }

  createMessageForm() {
    const form = document.createElement("form");
    form.classList.add("message-form");
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Type your message here";
    input.classList.add("message-input");
    form.append(input);
    return form;
  }

  registerEvents() {
    this.container.addEventListener("click", this.onClick());
  }

  onMessage() {
    return (event) => {
      const data = JSON.parse(event.data);
      if (Array.isArray(data)) {
        this.userList.updateUserList(data);
      }
      if (data.type && data.type === "send") {
        this.renderMessage(data);
      }
    };
  }

  subscribeOnEvents() {
    this.websocket.addEventListener("message", this.onMessage());
    window.addEventListener("beforeunload", () => {
      this.sendMessage("exit");
    });
    this.container.addEventListener("submit", (event) => {
      if (!event.target.classList.contains("message-form")) {
        return;
      }
      event.preventDefault();
      const input = this.container.querySelector(".message-input");
      this.sendMessage("send", input.value);
      input.value = "";
    });
  }

  sendMessage(type, message) {
    this.websocket.send(
      JSON.stringify({
        type,
        message,
        user: this.currentUser,
        created: Date.now(),
      })
    );
  }

  renderMessage(message) {
    this.messageList.appendMessageItem(message, this.isMyMessage(message));
  }

  isMyMessage(message) {
    return this.currentUser.id === message.user.id;
  }
}
