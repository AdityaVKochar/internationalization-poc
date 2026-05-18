import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n
.use(initReactI18next)
.init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
            title: "Who are we?",
            description: "IoT enabled platform to drive operational excellence in ETP and STP management as well as live water accounting to achieve water neutrality"
        }
      },
      hi: {
        translation: {
            title: "हम कौन हैं?",
            description: "ईओटी-सक्षम प्लेटफॉर्म ईटीपी और एसटीपी प्रबंधन में परिचालन उत्कृष्टता लाने के साथ-साथ जल तटस्थता प्राप्त करने के लिए लाइव जल लेखांकन को बढ़ावा देगा।"
        }
      }
    }
  });

  export default i18n;
