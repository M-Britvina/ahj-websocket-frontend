import createRequest from "./createRequest";

export default class ChatAPI {
  constructor() {
    this.baseUrl = "https://ahj-websocket-backend.onrender.com";
  }

  async register(username, callback) {
    try {
      const response = await createRequest({
        method: "POST",
        url: `${this.baseUrl}/new-user`,
        data: { name: username },
      });
      callback(response);
    } finally {
      // nothing
    }
  }
}
