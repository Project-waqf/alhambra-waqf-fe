import education from "../assets/svg/Graduation.svg";
import health from "../assets/health.png";
import build from "../assets/svg/build.svg";
import marketStall from "../assets/svg/MarketStall.svg";
import quran from "../assets/svg/Quran.svg";
import saveEarth from "../assets/svg/saveEarth.svg";
import lingkungan from "../assets/svg/Lingkungan.svg";
import shopping from "../assets/svg/ShoppingCalculation.svg";


const categories = [
  {
    id: 1,
    title: "Produktif Pembangunan",
    titleWakaf: "Produktif Pembangunan",
    icon: build,
    category: "pembangunan",
  },
  {
    id: 2,
    title: "Program Kesehatan",
    titleWakaf: "Kesehatan",
    icon: health,
    category: "kesehatan",
  },
  {
    id: 3,
    title: "Program Pendidikan",
    titleWakaf: "Pendidikan",
    icon: education,
    category: "pendidikan",
  },
  {
    id: 4,
    title: "Program Quran",
    titleWakaf: "Quran",
    icon: quran,
    category: "quran",
  },
  {
    id: 5,
    title: "Pijar Dakwah & Pilar",
    titleWakaf: "Pijar Dakwah & Pilar",
    icon: saveEarth,
    category: "dakwah",
  },
  {
    id: 6,
    title: "Usaha Produktif",
    titleWakaf: "Usaha Produktif",
    icon: shopping,
    category: "produktif",
  },
  {
    id: 7,
    title: "Pangan Barokah",
    titleWakaf: "Pangan Barokah",
    icon: marketStall,
    category: "pangan_barokah",
  },
  {
    id: 8,
    title: "Kemanusiaan & Lingkungan",
    titleWakaf: "Kemanusiaan & Lingkungan",
    icon: lingkungan,
    category: "kemanusiaan",
  },
];
export default categories;
