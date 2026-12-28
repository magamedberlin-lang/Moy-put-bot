export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response("Мой путь работает!");
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const secret = request.headers.get(
      "X-Telegram-Bot-Api-Secret-Token"
    );

    if (secret !== env.TELEGRAM_WEBHOOK_SECRET) {
      return new Response("Unauthorized", { status: 401 });
    }

    const update = await request.json();
    const message = update.message;

    if (message) {
      const chatId = message.chat.id;
      const text = message.text || "";

      await env.MOY_PUT_DATA.put(
        `chat:${chatId}`,
        JSON.stringify({ chatId })
      );

      const answer = text === "/start"
        ? "Ассаляму алейкум! Добро пожаловать в Мой путь! 🌱"
        : "Я здесь. Давай двигаться к нашим целям!";

      await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: answer
          })
        }
      );
    }

    return new Response("OK");
  }
};
