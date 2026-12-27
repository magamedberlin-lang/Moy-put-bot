
const TOKEN = "ВСТАВИМ_ЧЕРЕЗ_CLOUDFLARE_SECRET";

const MENU = {
  keyboard: [
    ["📖 Коран", "🎯 Ежедневные цели"],
    ["🤲 Дуа", "🌱 Благие дела"],
    ["📊 Мой прогресс", "🏆 Достижения"]
  ],
  resize_keyboard: true
};

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Moy-put-bot is running");
    }

    const update = await request.json();
    const message = update.message;
    if (!message?.chat?.id) return new Response("OK");

    const chatId = message.chat.id;
    const text = message.text || "";
    let answer = "Добро пожаловать на твой путь! 🌙";

    if (text === "/start") {
      answer = "Ассаляму алейкум! 🌙\n\nДобро пожаловать в «Мой путь».\nВыбери раздел:";
    } else if (text.includes("Коран")) {
      answer = "📖 Раздел Корана\n\nОтмечай прочитанные страницы и приближайся к своей цели.";
    } else if (text.includes("Ежедневные")) {
      answer = "🎯 Твои ежедневные цели:\n\n☐ Намаз вовремя\n☐ Чтение Корана\n☐ Изучение арабского\n☐ Благие дела\n☐ Физическая активность";
    } else if (text.includes("Дуа")) {
      answer = "🤲 اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي\n\nАллахумма-хдини ва саддидни\n\nО Аллах, веди меня прямым путём и направляй меня к правильному.";
    } else if (text.includes("Благие дела")) {
      answer = "🌱 Каждое доброе дело имеет значение. Сегодня постарайся сделать хотя бы одно доброе дело.";
    } else if (text.includes("прогресс")) {
      answer = "📊 Твой путь начинается с сегодняшнего дня. Продолжай двигаться вперёд!";
    } else if (text.includes("Достижения")) {
      answer = "🏆 Твои достижения будут появляться по мере выполнения целей.";
    }

    const url = `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`;
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: answer,
        reply_markup: MENU
      })
    });

    return new Response("OK");
  }
};
