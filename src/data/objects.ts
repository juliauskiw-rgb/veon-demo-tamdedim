// Facts: veon/client.json (company.products_services) and veon/research/pages/*.txt, checked 2026-12-25.
import type { ImageMetadata } from "astro";
import central from "../assets/central.webp";
import central2 from "../assets/central-2.webp";
import druzhnii from "../assets/druzhnii.webp";
import halytskyi from "../assets/halytskyi.webp";
import harmoniia from "../assets/harmoniia.webp";
import parkovyi from "../assets/parkovyi.webp";
import parkovyi2 from "../assets/parkovyi-2.webp";
import prostir from "../assets/prostir.webp";
import sportyvnyi from "../assets/sportyvnyi.webp";
import tarnavsky from "../assets/tarnavsky.webp";

export interface Building {
  id: string; name: string; city: "ternopil" | "lviv"; address: string; floors: number;
  price: number; currency: "₴" | "$"; year: number; quarter: number;
  note: string; image: ImageMetadata; alt: string; second?: ImageMetadata; secondAlt?: string;
}

export const buildings: Building[] = [
  { id: "central", name: "ЖК Central", city: "lviv", address: "Львів, вул. Данила Галицького, 2а", floors: 5, price: 1100, currency: "$", year: 2027, quarter: 2, note: "Усього 40 квартир у Сокільниках. Підземний паркінг із ліфтом, вхід по Face ID, площа від 50 м².", image: central, alt: "Світлий п'ятиповерховий будинок ЖК Central серед сосен", second: central2, secondAlt: "Хол ЖК Central: дерев'яні панелі, поштові скриньки, кругле дзеркало" },
  { id: "parkovyi", name: "БЦ «Парковий»", city: "ternopil", address: "Тернопіль, вул. Бережанська, 42", floors: 9, price: 45500, currency: "₴", year: 2027, quarter: 2, note: "Комерційна нерухомість: приміщення для бізнесу, а не житло.", image: parkovyi, alt: "Бізнес-центр «Парковий» на перехресті, скляний перший поверх", second: parkovyi2, secondAlt: "Тераса зі столиками біля скляного фасаду «Паркового»" },
  { id: "druzhnii", name: "ЖК «Дружній Дім»", city: "ternopil", address: "Тернопіль, вул. Яреми, 18", floors: 10, price: 38000, currency: "₴", year: 2028, quarter: 4, note: "Єдина адреса в списку зі здачею у 2028 році.", image: druzhnii, alt: "ЖК «Дружній Дім»: десятиповерховий будинок із червоним торцем" },
  { id: "harmoniia", name: "ЖК «Гармонія»", city: "ternopil", address: "Тернопіль, вул. Бордуляка, 10", floors: 10, price: 43000, currency: "₴", year: 2029, quarter: 2, note: "На візуалізації верхні поверхи спускаються уступами із зеленими терасами.", image: harmoniia, alt: "ЖК «Гармонія» згори: уступи із зеленими терасами" },
  { id: "halytskyi", name: "ЖК «Галицький Двір»", city: "ternopil", address: "Тернопіль, с. Петриків", floors: 5, price: 39573, currency: "₴", year: 2029, quarter: 3, note: "П'ять поверхів у передмісті Тернополя.", image: halytskyi, alt: "П'ятиповерховий ЖК «Галицький Двір» у вечірньому світлі" },
  { id: "sportyvnyi", name: "ЖК «Спортивний»", city: "ternopil", address: "Тернопіль, вул. Спортивна", floors: 10, price: 33000, currency: "₴", year: 2029, quarter: 4, note: "Стеля 3 м, площа від 38 м², підземний паркінг. Бере участь у програмі єВідновлення.", image: sportyvnyi, alt: "Кутовий фасад ЖК «Спортивний» на тлі синього неба" },
  { id: "tarnavsky", name: "ЖК «Tarnavsky»", city: "ternopil", address: "Тернопіль, вул. Тарнавського, 7", floors: 11, price: 36500, currency: "₴", year: 2029, quarter: 4, note: "Одинадцять поверхів, найвищий будинок у списку. На візуалізації корпуси стоять навколо двору.", image: tarnavsky, alt: "ЖК «Tarnavsky» згори: корпуси навколо двору" },
  { id: "prostir", name: "ЖК «Простір»", city: "ternopil", address: "Тернопіль, вул. Текстильна", floors: 10, price: 49466, currency: "₴", year: 2031, quarter: 1, note: "П'ять секцій, двір без авто, дворівневий підземний паркінг. До центру до 6 хв на авто.", image: prostir, alt: "ЖК «Простір» на заході сонця: темний фасад із заокругленим кутом" },
];

export const byId = (id: string) => buildings.find((b) => b.id === id)!;
export const price = (b: Building) => `від ${String(b.price).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0${b.currency}`;
export const due = (b: Building) => `${b.quarter}\u00a0кв.\u00a0${b.year}`;

export const answers = [
  { id: "prostir", text: "…до центру шість хвилин", extra: "До 6 хв на авто" },
  { id: "sportyvnyi", text: "…стеля три метри", extra: "Висота стелі 3 м" },
  { id: "halytskyi", text: "…лише п'ять поверхів", extra: "Передмістя Тернополя" },
  { id: "druzhnii", text: "…здача у 2028 році", extra: "10 поверхів" },
];

export const PHONE = "tel:+380673503113";
export const PHONE_TEXT = "067\u00a0350\u00a031\u00a013";
export const TELEGRAM = "https://telegram.me/TamDeDim_bot";
export const SOON = "Розділ у розробці";
