// eslint-disable-next-line import/no-extraneous-dependencies
import moment from "moment";

export default class MessageList {
  constructor(container) {
    this.element = this.createMessageList();
    container.append(this.element);
  }

  createMessageList() {
    const div = document.createElement("div");
    div.classList.add("message-list");
    return div;
  }

  appendMessageItem(message, isMyMessage) {
    this.element.insertAdjacentHTML(
      "beforeend",
      `<div class="message-item${isMyMessage ? " my-message-item" : ""}">
          <div class="message-header${
            isMyMessage ? " my-message-header" : ""
          }">${isMyMessage ? "You" : message.user.name}, ${moment(
        message.created
      ).format("HH:mm DD.MM.YYYY")}</div>
          <div class="message-text">${message.message}</div>
        </div>`
    );

    this.element.scrollTop = this.element.scrollHeight;
  }
}
