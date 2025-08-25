import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      hero: {
        title: "Are you starving?",
        subtitle: "Within a few clicks, find meals that are accessible near you",
        delivery: "Delivery",
        pickup: "Pickup",
        findFood: "Find Food",
        addressPlaceholder: "Enter Your Address",
      },
      card: {
        title: "Greys Vage",
        remaining: "{{count}} Days Remaining",
      },
      howItWorks: {
        title: "How does it work",
        steps: {
          select: {
            title: "Select location",
            desc: "Choose the location where your food will be delivered.",
          },
          order: {
            title: "Choose order",
            desc: "Check over hundreds of menus to pick your favorite food.",
          },
          pay: {
            title: "Pay advanced",
            desc: "It's quick, safe, and simple. Select several methods of payment.",
          },
          enjoy: {
            title: "Enjoy meals",
            desc: "Food is made and delivered directly to your home.",
          },
        },
      },
      popularItems: {
        title: "Popular items",
        orderNow: "Order Now",
        foods: {
          cheese_burger: { title: "Cheese Burger", restaurant: "Burger Arena", price: "$3.88" },
          toffes_cake:   { title: "Toffe’s Cake",  restaurant: "Top Sticks",   price: "$4.00" },
          dancake:       { title: "Dancake",       restaurant: "Cake World",   price: "$1.99" },
          crispy_sandwitch: { title: "Crispy Sandwitch", restaurant: "Fastfood Dine", price: "$3.00" },
          thai_soup:     { title: "Thai Soup",     restaurant: "Foody man",    price: "$2.79" }
        }
      },
      searchByFood: {
        title: "Search by Food",
        categories: {
          pizza: "Pizza",
          burger: "Burger",
          noodles: "Noodles",
          sub: "Sub-sandwich",
          chowmein: "Chowmein",
          steak: "Steak",
        },
      },
      features: {
        daily: "Daily Discounts",
        live: "Live Tracing",
        quick: "Quick Delivery",
      },
      deals: {
        crispy: {
          title: "Best deals Crispy Sandwiches",
          desc: "Enjoy the large size of sandwiches. Complete perfect slice of sandwiches.",
        },
        chicken: {
          title: "Celebrate parties with Fried Chicken",
          desc: "Get the best fried chicken smeared with a lip smacking lemon chili flavor. Check out best deals for fried chicken.",
        },
        button: "Proceed to order",
      },
      footer: {
        company: "Company",
        contact: "Contact",
        legal: "Legal",
        fields: {
          about: "About us",
          team: "Team",
          careers: "Careers",
          blog: "Blog",
          help: "Help & Support",
          partner: "Partner with us",
          ride: "Ride with us",
          terms: "Terms & Conditions",
          refund: "Refund & Cancellation",
          privacy: "Privacy Policy",
          cookie: "Cookie Policy",
        },
        
        subscribe: "Receive exclusive offers in your mailbox",
        inputPlaceholder: "Enter Your email",
        subscribeBtn: "Subscribe",
      },
    },
  },

  uz: {
    translation: {
      hero: {
        title: "Och qoldingizmi?",
        subtitle: "Bir necha bosish orqali yaqin atrofdagi taomlarni toping",
        delivery: "Yetkazib berish",
        pickup: "Olib ketish",
        findFood: "Taom topish",
        addressPlaceholder: "Manzilingizni kiriting",
      },
      card: {
        title: "Greys Vage",
        remaining: "Yana {{count}} kun qoldi",
      },
      howItWorks: {
        title: "Qanday ishlaydi",
        steps: {
          select: {
            title: "Joyni tanlang",
            desc: "Taom yetkaziladigan joyni tanlang.",
          },
          order: {
            title: "Buyurtmani tanlang",
            desc: "Yuzlab menyulardan sevimli taomingizni tanlang.",
          },
          pay: {
            title: "Oldindan to'lang",
            desc: "Bu tez, xavfsiz va oson. To‘lov usullarini tanlang.",
          },
          enjoy: {
            title: "Taomdan bahra oling",
            desc: "Taom tayyorlanadi va uyingizgacha yetkaziladi.",
          },
        },
      },
      popularItems: {
        title: "Mashhur taomlar",
        orderNow: "Buyurtma berish",
        foods: {
          cheese_burger: { title: "Pishloqli burger", restaurant: "Burger Arena", price: "$3.88" },
          toffes_cake:   { title: "Toffi torti",      restaurant: "Top Sticks",   price: "$4.00" },
          dancake:       { title: "Dancake",          restaurant: "Cake World",   price: "$1.99" },
          crispy_sandwitch: { title: "Qarsildoq sendvich", restaurant: "Fastfood Dine", price: "$3.00" },
          thai_soup:     { title: "Tay sho‘rva",      restaurant: "Foody man",    price: "$2.79" }
        }
      },
      searchByFood: {
        title: "Taom bo‘yicha qidiruv",
        categories: {
          pizza: "Pizza",
          burger: "Burger",
          noodles: "Noodles",
          sub: "Sub-sandwich",
          chowmein: "Chowmein",
          steak: "Steak",
        },
      },
      features: {
        daily: "Kundalik chegirmalar",
        live: "Jonli kuzatuv",
        quick: "Tez yetkazib berish",
      },
      deals: {
        crispy: {
          title: "Eng yaxshi takliflar — Qarsildoq sendvichlar",
          desc: "Katta o‘lchamdagi sendvichlardan rohatlaning. Mukammal bo‘laklar.",
        },
        chicken: {
          title: "Bayramlaringizni qovurilgan tovuq bilan nishonlang",
          desc: "Limonli achchiq ta'mdagi qovurilgan tovuqni tatib ko‘ring. Eng yaxshi takliflarni o‘tkazib yubormang.",
        },
        button: "Buyurtmaga o‘tish",
      },
      footer: {
        company: "Kompaniya",
        contact: "Aloqa",
        legal: "Yuridik",
        fields: {
          about: "Biz haqimizda",
          team: "Jamoa",
          careers: "Karyera",
          blog: "Blog",
          help: "Yordam & Qo‘llab-quvvatlash",
          partner: "Biz bilan hamkorlik",
          ride: "Biz bilan yurish",
          terms: "Foydalanish shartlari",
          refund: "Qaytarish & Bekor qilish",
          privacy: "Maxfiylik siyosati",
          cookie: "Cookie siyosati",
        },
        subscribe: "Pochtangizga maxsus takliflar kelsin",
        inputPlaceholder: "Email manzilingizni kiriting",
        subscribeBtn: "Obuna bo‘lish",
      },
    },
  },

  ru: {
    translation: {
      hero: {
        title: "Вы голодны?",
        subtitle: "В несколько кликов найдите еду поблизости",
        delivery: "Доставка",
        pickup: "Самовывоз",
        findFood: "Найти еду",
        addressPlaceholder: "Введите ваш адрес",
      },
      card: {
        title: "Greys Vage",
        remaining: "Осталось {{count}} дней",
      },
      howItWorks: {
        title: "Как это работает",
        steps: {
          select: {
            title: "Выберите местоположение",
            desc: "Выберите место, куда будет доставлена еда.",
          },
          order: {
            title: "Выберите заказ",
            desc: "Выберите любимую еду из сотен меню.",
          },
          pay: {
            title: "Предоплата",
            desc: "Быстро, безопасно и просто. Выберите способ оплаты.",
          },
          enjoy: {
            title: "Наслаждайтесь едой",
            desc: "Еда готовится и доставляется прямо к вам домой.",
          },
        },
      },
      popularItems: {
        title: "Популярные блюда",
        orderNow: "Заказать сейчас",
        foods: {
          cheese_burger: { title: "Чизбургер", restaurant: "Бургер Арена", price: "$3.88" },
          toffes_cake:   { title: "Торт Тоффи", restaurant: "Топ Стикс",   price: "$4.00" },
          dancake:       { title: "Данкейк",    restaurant: "Мир Тортов",  price: "$1.99" },
          crispy_sandwitch: { title: "Хрустящий сэндвич", restaurant: "Фастфуд Дайн", price: "$3.00" },
          thai_soup:     { title: "Тайский суп", restaurant: "Фуди мэн",   price: "$2.79" }
        }
      },
      searchByFood: {
        title: "Поиск по блюдам",
        categories: {
          pizza: "Пицца",
          burger: "Бургер",
          noodles: "Лапша",
          sub: "Саб-сэндвич",
          chowmein: "Чоумейн",
          steak: "Стейк",
        },
      },
      features: {
        daily: "Ежедневные скидки",
        live: "Отслеживание в реальном времени",
        quick: "Быстрая доставка",
      },
      deals: {
        crispy: {
          title: "Лучшие предложения — Хрустящие сэндвичи",
          desc: "Наслаждайтесь большими сэндвичами. Идеальные кусочки.",
        },
        chicken: {
          title: "Празднуйте с жареной курицей",
          desc: "Попробуйте жареную курицу с лимонно-острым вкусом. Лучшие предложения ждут вас.",
        },
        button: "Перейти к заказу",
      },
      footer: {
        company: "Компания",
        contact: "Контакты",
        legal: "Правовая информация",
        fields: {
          about: "О нас",
          team: "Команда",
          careers: "Карьера",
          blog: "Блог",
          help: "Помощь & Поддержка",
          partner: "Сотрудничество с нами",
          ride: "Работать с нами",
          terms: "Условия использования",
          refund: "Возврат & Отмена",
          privacy: "Политика конфиденциальности",
          cookie: "Политика Cookie",
        },
        subscribe: "Получайте эксклюзивные предложения на почту",
        inputPlaceholder: "Введите ваш email",
        subscribeBtn: "Подписаться",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // boshlang'ich til
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
