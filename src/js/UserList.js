export default class UserList {
  constructor(container, currentUser) {
    this.element = this.createUserList();
    this.currentUser = currentUser;
    container.append(this.element);
  }

  createUserList() {
    const div = document.createElement("div");
    div.classList.add("user-list");
    return div;
  }

  updateUserList(userState) {
    this.element.innerHTML = "";
    userState.forEach((user) => {
      this.element.insertAdjacentHTML("beforeend", this.createUserView(user));
    });
  }

  createUserView(user) {
    const isMe = this.isMe(user);
    return `
      <div class="user-item">
        <div class="user-icon"></div>
        <div class="user-name${isMe ? " my-name" : ""}">
            ${isMe ? "You" : user.name}
        </div>
      </div>
    `;
  }

  isMe(user) {
    return this.currentUser.id === user.id;
  }
}
