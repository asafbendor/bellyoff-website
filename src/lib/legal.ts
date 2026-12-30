// The privacy page and the terms page, in the six languages of the site. English is the source; a change goes into all six.
import type { Lang } from '@/i18n/translations';

export interface LegalText {
  updated: string;
  sections: [title: string, text: string][];
  contact: string;
  ask: string;
}

export const LEGAL: Record<'privacy' | 'terms', Record<Lang, LegalText>> = {
  "privacy": {
    "en": {
      "updated": "Last updated: June 14, 2026",
      "sections": [
        [
          "Information We Collect",
          "BellyOff collects only the minimum information necessary to provide our service. We collect: profile data you provide (age, height, weight, waist measurement), workout completion data stored locally on your device, and anonymous analytics to improve the app."
        ],
        [
          "How We Use Your Information",
          "Your data is used solely to personalize your BellyOff experience and display your progress. We do not sell your data to third parties."
        ],
        [
          "Data Storage",
          "All personal health data is stored locally on your device. We do not transmit your health data to our servers."
        ],
        [
          "Advertising",
          "Free users may see ads provided by Google AdMob. AdMob may collect advertising identifiers in accordance with Google's privacy policy."
        ],
        [
          "In-App Purchases",
          "Premium subscriptions are processed through Google Play Billing. We do not store your payment information."
        ],
        [
          "Children's Privacy",
          "BellyOff is designed for adults 40 and older. We do not knowingly collect information from children under 16."
        ]
      ],
      "contact": "Contact",
      "ask": "For privacy questions:"
    },
    "he": {
      "updated": "עודכן לאחרונה: 14 ביוני 2026",
      "sections": [
        [
          "המידע שאנחנו אוספים",
          "BellyOff אוספת רק את המידע המינימלי שדרוש כדי לספק את השירות. אנחנו אוספים: פרטי פרופיל שמסרתם (גיל, גובה, משקל, היקף מותניים), נתונים על אימונים שהושלמו, שנשמרים מקומית במכשיר שלכם, ונתוני שימוש אנונימיים לשיפור האפליקציה."
        ],
        [
          "איך אנחנו משתמשים במידע",
          "המידע שלכם משמש אך ורק להתאמה אישית של החוויה ב-BellyOff ולהצגת ההתקדמות שלכם. אנחנו לא מוכרים את המידע שלכם לצדדים שלישיים."
        ],
        [
          "שמירת נתונים",
          "כל נתוני הבריאות האישיים נשמרים מקומית במכשיר שלכם. אנחנו לא מעבירים את נתוני הבריאות שלכם לשרתים שלנו."
        ],
        [
          "פרסום",
          "משתמשים ללא מנוי עשויים לראות פרסומות של Google AdMob. שירות AdMob עשוי לאסוף מזהי פרסום בהתאם למדיניות הפרטיות של Google."
        ],
        [
          "רכישות בתוך האפליקציה",
          "מינויי פרימיום מעובדים דרך מערכת החיוב של Google Play. אנחנו לא שומרים את פרטי התשלום שלכם."
        ],
        [
          "פרטיות ילדים",
          "BellyOff מיועדת למבוגרים בני 40 ומעלה. אנחנו לא אוספים ביודעין מידע מילדים מתחת לגיל 16."
        ]
      ],
      "contact": "יצירת קשר",
      "ask": "לשאלות בנושא פרטיות:"
    },
    "ar": {
      "updated": "آخر تحديث: 14 يونيو 2026",
      "sections": [
        [
          "المعلومات التي نجمعها",
          "يجمع BellyOff الحد الأدنى فقط من المعلومات اللازمة لتقديم خدمتنا. نجمع: بيانات الملف الشخصي التي تقدمها (العمر، الطول، الوزن، قياس الخصر)، وبيانات إتمام التمارين المخزنة محلياً على جهازك، وتحليلات مجهولة الهوية لتحسين التطبيق."
        ],
        [
          "كيف نستخدم معلوماتك",
          "تُستخدم بياناتك فقط لتخصيص تجربتك في BellyOff وعرض تقدمك. نحن لا نبيع بياناتك لأطراف ثالثة."
        ],
        [
          "تخزين البيانات",
          "تُخزَّن جميع البيانات الصحية الشخصية محلياً على جهازك. نحن لا ننقل بياناتك الصحية إلى خوادمنا."
        ],
        [
          "الإعلانات",
          "قد يرى مستخدمو النسخة المجانية إعلانات مقدمة من Google AdMob. قد يجمع AdMob معرّفات الإعلانات وفقاً لسياسة خصوصية Google."
        ],
        [
          "المشتريات داخل التطبيق",
          "تُعالج الاشتراكات المميزة عبر فوترة Google Play. نحن لا نخزن معلومات الدفع الخاصة بك."
        ],
        [
          "خصوصية الأطفال",
          "صُمم BellyOff للبالغين بعمر 40 عاماً فأكثر. نحن لا نجمع عن علم معلومات من الأطفال دون سن 16 عاماً."
        ]
      ],
      "contact": "التواصل معنا",
      "ask": "للاستفسارات المتعلقة بالخصوصية:"
    },
    "es": {
      "updated": "Última actualización: 14 de junio de 2026",
      "sections": [
        [
          "Información que recopilamos",
          "BellyOff recopila únicamente la información mínima necesaria para prestar nuestro servicio. Recopilamos: los datos de perfil que proporcionas (edad, altura, peso, medida de la cintura), los datos de los entrenamientos completados, guardados localmente en tu dispositivo, y análisis anónimos para mejorar la aplicación."
        ],
        [
          "Cómo usamos tu información",
          "Tus datos se utilizan únicamente para personalizar tu experiencia en BellyOff y mostrar tu progreso. No vendemos tus datos a terceros."
        ],
        [
          "Almacenamiento de datos",
          "Todos los datos personales de salud se almacenan localmente en tu dispositivo. No transmitimos tus datos de salud a nuestros servidores."
        ],
        [
          "Publicidad",
          "Los usuarios de la versión gratuita pueden ver anuncios proporcionados por Google AdMob. AdMob puede recopilar identificadores publicitarios de acuerdo con la política de privacidad de Google."
        ],
        [
          "Compras dentro de la aplicación",
          "Las suscripciones prémium se procesan a través de Google Play Billing. No almacenamos tu información de pago."
        ],
        [
          "Privacidad de los menores",
          "BellyOff está diseñada para adultos de 40 años o más. No recopilamos a sabiendas información de menores de 16 años."
        ]
      ],
      "contact": "Contacto",
      "ask": "Para consultas sobre privacidad:"
    },
    "de": {
      "updated": "Zuletzt aktualisiert: 14. Juni 2026",
      "sections": [
        [
          "Erhobene Daten",
          "BellyOff erhebt nur die minimal erforderlichen Daten zur Bereitstellung unseres Dienstes. Wir erheben: von Ihnen angegebene Profildaten (Alter, Größe, Gewicht, Taillenumfang), lokal auf Ihrem Gerät gespeicherte Daten zu abgeschlossenen Trainings sowie anonyme Nutzungsdaten zur Verbesserung der App."
        ],
        [
          "Wie wir Ihre Daten verwenden",
          "Ihre Daten werden ausschließlich dazu verwendet, Ihr BellyOff-Erlebnis zu personalisieren und Ihren Fortschritt anzuzeigen. Wir verkaufen Ihre Daten nicht an Dritte."
        ],
        [
          "Datenspeicherung",
          "Alle persönlichen Gesundheitsdaten werden lokal auf Ihrem Gerät gespeichert. Wir übermitteln Ihre Gesundheitsdaten nicht an unsere Server."
        ],
        [
          "Werbung",
          "Nutzern der kostenlosen Version wird möglicherweise Werbung über Google AdMob angezeigt. AdMob erhebt möglicherweise Werbe-IDs gemäß den Datenschutzbestimmungen von Google."
        ],
        [
          "In-App-Käufe",
          "Premium-Abonnements werden über Google Play Billing abgerechnet. Wir speichern Ihre Zahlungsinformationen nicht."
        ],
        [
          "Datenschutz für Kinder",
          "BellyOff richtet sich an Erwachsene ab 40 Jahren. Wir erheben wissentlich keine Daten von Kindern unter 16 Jahren."
        ]
      ],
      "contact": "Kontakt",
      "ask": "Bei Fragen zum Datenschutz:"
    },
    "fr": {
      "updated": "Dernière mise à jour : 14 juin 2026",
      "sections": [
        [
          "Informations que nous collectons",
          "BellyOff ne collecte que le minimum d'informations nécessaires pour fournir notre service. Nous collectons : les données de profil fournies (âge, taille, poids, tour de taille), les données sur les entraînements effectués stockées localement sur votre appareil et des données analytiques anonymes pour améliorer l'application."
        ],
        [
          "Utilisation de vos informations",
          "Vos données servent uniquement à personnaliser votre expérience BellyOff et à afficher vos progrès. Nous ne vendons pas vos données à des tiers."
        ],
        [
          "Stockage des données",
          "Toutes les données personnelles de santé sont stockées localement sur votre appareil. Nous ne transmettons pas vos données de santé à nos serveurs."
        ],
        [
          "Publicité",
          "Les utilisateurs de la version gratuite peuvent voir des publicités via Google AdMob. AdMob peut collecter des identifiants publicitaires conformément à la politique de confidentialité de Google."
        ],
        [
          "Achats intégrés",
          "Les abonnements Premium sont traités via la facturation Google Play. Nous ne stockons pas vos informations de paiement."
        ],
        [
          "Confidentialité des enfants",
          "BellyOff est conçu pour les adultes de 40 ans et plus. Nous ne collectons pas sciemment d'informations auprès d'enfants de moins de 16 ans."
        ]
      ],
      "contact": "Contact",
      "ask": "Pour toute question sur la confidentialité :"
    }
  },
  "terms": {
    "en": {
      "updated": "Last updated: June 14, 2026",
      "sections": [
        [
          "Use of the App",
          "BellyOff is a wellness app providing guided movement and breathing exercises. By using BellyOff, you agree to use it only for lawful, personal purposes."
        ],
        [
          "Medical Disclaimer",
          "BellyOff is not a medical program. The exercises provided are for general wellness purposes only. Consult your physician before starting any exercise program, especially if you have existing health conditions."
        ],
        [
          "Subscriptions and Billing",
          "Premium subscriptions are billed through Google Play. Subscriptions automatically renew unless cancelled at least 24 hours before the end of the current period. You may cancel at any time through your Google Play account."
        ],
        [
          "Refund Policy",
          "Refund requests are handled by Google Play in accordance with their refund policy."
        ],
        [
          "Intellectual Property",
          "All content in BellyOff, including workout routines, audio guidance, and visual content, is owned by BellyOff and protected by copyright law."
        ],
        [
          "Limitation of Liability",
          "BellyOff is provided \"as is.\" We are not liable for any injuries or health outcomes resulting from use of the app."
        ]
      ],
      "contact": "Contact",
      "ask": "For legal inquiries:"
    },
    "he": {
      "updated": "עודכן לאחרונה: 14 ביוני 2026",
      "sections": [
        [
          "השימוש באפליקציה",
          "BellyOff היא אפליקציית בריאות ורווחה שמציעה תרגילי תנועה ונשימה מודרכים. בשימוש ב-BellyOff אתם מסכימים להשתמש בה למטרות חוקיות ואישיות בלבד."
        ],
        [
          "הבהרה רפואית",
          "BellyOff אינה תוכנית רפואית. התרגילים מיועדים לרווחה כללית בלבד. התייעצו עם רופא לפני שמתחילים תוכנית אימונים כלשהי, במיוחד אם יש לכם בעיות בריאות קיימות."
        ],
        [
          "מינויים וחיוב",
          "מינויי פרימיום מחויבים דרך Google Play. המינויים מתחדשים אוטומטית, אלא אם בוטלו לפחות 24 שעות לפני סוף התקופה הנוכחית. אפשר לבטל בכל עת דרך חשבון Google Play שלכם."
        ],
        [
          "מדיניות החזרים",
          "בקשות להחזר מטופלות על ידי Google Play בהתאם למדיניות ההחזרים שלה."
        ],
        [
          "קניין רוחני",
          "כל התוכן ב-BellyOff, כולל שגרות האימון, ההדרכה הקולית והתוכן החזותי, הוא בבעלות BellyOff ומוגן בזכויות יוצרים."
        ],
        [
          "הגבלת אחריות",
          "BellyOff מסופקת \"כמות שהיא\" (AS IS). איננו אחראים לפציעות או לתוצאות בריאותיות שנובעות מהשימוש באפליקציה."
        ]
      ],
      "contact": "יצירת קשר",
      "ask": "לפניות משפטיות:"
    },
    "ar": {
      "updated": "آخر تحديث: 14 يونيو 2026",
      "sections": [
        [
          "استخدام التطبيق",
          "BellyOff هو تطبيق صحة وعافية يقدم تمارين حركة وتنفس موجّهة. باستخدامك BellyOff، فإنك توافق على استخدامه لأغراض شخصية وقانونية فقط."
        ],
        [
          "إخلاء المسؤولية الطبية",
          "BellyOff ليس برنامجاً طبياً. التمارين المقدمة هي لأغراض العافية العامة فقط. استشر طبيبك قبل البدء في أي برنامج تمارين، خاصةً إذا كنت تعاني من حالات صحية قائمة."
        ],
        [
          "الاشتراكات والفوترة",
          "تُفوتر الاشتراكات المميزة عبر Google Play. تتجدد الاشتراكات تلقائياً ما لم يتم إلغاؤها قبل 24 ساعة على الأقل من نهاية الفترة الحالية. يمكنك الإلغاء في أي وقت عبر حسابك في Google Play."
        ],
        [
          "سياسة الاسترداد",
          "تُعالج طلبات الاسترداد من قِبل Google Play وفقاً لسياسة الاسترداد الخاصة به."
        ],
        [
          "الملكية الفكرية",
          "جميع المحتويات في BellyOff، بما في ذلك روتينات التمارين والتوجيه الصوتي والمحتوى المرئي، مملوكة لـ BellyOff ومحمية بموجب قانون حقوق النشر."
        ],
        [
          "تحديد المسؤولية",
          "يُقدَّم BellyOff \"كما هو\". نحن غير مسؤولين عن أي إصابات أو نتائج صحية تنتج عن استخدام التطبيق."
        ]
      ],
      "contact": "التواصل معنا",
      "ask": "للاستفسارات القانونية:"
    },
    "es": {
      "updated": "Última actualización: 14 de junio de 2026",
      "sections": [
        [
          "Uso de la aplicación",
          "BellyOff es una aplicación de bienestar que ofrece ejercicios guiados de movimiento y respiración. Al usar BellyOff, aceptas utilizarla únicamente con fines lícitos y personales."
        ],
        [
          "Aviso médico",
          "BellyOff no es un programa médico. Los ejercicios ofrecidos son únicamente para fines de bienestar general. Consulta a tu médico antes de comenzar cualquier programa de ejercicios, especialmente si tienes problemas de salud previos."
        ],
        [
          "Suscripciones y facturación",
          "Las suscripciones prémium se facturan a través de Google Play. Las suscripciones se renuevan automáticamente salvo que se cancelen al menos 24 horas antes de que termine el período en curso. Puedes cancelar en cualquier momento desde tu cuenta de Google Play."
        ],
        [
          "Política de reembolsos",
          "Las solicitudes de reembolso son gestionadas por Google Play de acuerdo con su política de reembolsos."
        ],
        [
          "Propiedad intelectual",
          "Todo el contenido de BellyOff, incluidas las rutinas de ejercicios, las guías de audio y el contenido visual, es propiedad de BellyOff y está protegido por las leyes de derechos de autor."
        ],
        [
          "Limitación de responsabilidad",
          "BellyOff se ofrece \"tal cual\". No somos responsables de lesiones ni de consecuencias para la salud derivadas del uso de la aplicación."
        ]
      ],
      "contact": "Contacto",
      "ask": "Para consultas legales:"
    },
    "de": {
      "updated": "Zuletzt aktualisiert: 14. Juni 2026",
      "sections": [
        [
          "Nutzung der App",
          "BellyOff ist eine Wellness-App mit geführten Bewegungs- und Atemübungen. Durch die Nutzung von BellyOff erklären Sie sich einverstanden, die App nur für rechtmäßige, persönliche Zwecke zu nutzen."
        ],
        [
          "Medizinischer Haftungsausschluss",
          "BellyOff ist kein medizinisches Programm. Die bereitgestellten Übungen dienen ausschließlich dem allgemeinen Wohlbefinden. Konsultieren Sie Ihren Arzt, bevor Sie ein Trainingsprogramm beginnen, insbesondere wenn bereits gesundheitliche Beschwerden vorliegen."
        ],
        [
          "Abonnements und Abrechnung",
          "Premium-Abonnements werden über Google Play abgerechnet. Abonnements verlängern sich automatisch, sofern sie nicht mindestens 24 Stunden vor Ablauf des aktuellen Zeitraums gekündigt werden. Sie können jederzeit über Ihr Google-Play-Konto kündigen."
        ],
        [
          "Rückerstattungsrichtlinie",
          "Rückerstattungsanträge werden von Google Play gemäß deren Rückerstattungsrichtlinien bearbeitet."
        ],
        [
          "Geistiges Eigentum",
          "Alle Inhalte in BellyOff, einschließlich Trainingsroutinen, Audioanleitungen und visueller Inhalte, sind Eigentum von BellyOff und urheberrechtlich geschützt."
        ],
        [
          "Haftungsbeschränkung",
          "BellyOff wird ohne Mängelgewähr bereitgestellt. Wir haften nicht für Verletzungen oder gesundheitliche Folgen, die sich aus der Nutzung der App ergeben."
        ]
      ],
      "contact": "Kontakt",
      "ask": "Für rechtliche Anfragen:"
    },
    "fr": {
      "updated": "Dernière mise à jour : 14 juin 2026",
      "sections": [
        [
          "Utilisation de l'application",
          "BellyOff est une application de bien-être proposant des exercices guidés de mouvement et de respiration. En utilisant BellyOff, vous acceptez de l'utiliser uniquement à des fins légales et personnelles."
        ],
        [
          "Avertissement médical",
          "BellyOff n'est pas un programme médical. Les exercices proposés visent uniquement le bien-être général. Consultez votre médecin avant de commencer tout programme d'exercices, surtout en cas de problèmes de santé existants."
        ],
        [
          "Abonnements et facturation",
          "Les abonnements Premium sont facturés via Google Play. Les abonnements sont renouvelés automatiquement sauf annulation au moins 24 heures avant la fin de la période en cours. Vous pouvez annuler à tout moment via votre compte Google Play."
        ],
        [
          "Politique de remboursement",
          "Les demandes de remboursement sont gérées par Google Play conformément à sa politique de remboursement."
        ],
        [
          "Propriété intellectuelle",
          "Tout le contenu de BellyOff, y compris les routines d'entraînement, le guidage audio et le contenu visuel, appartient à BellyOff et est protégé par le droit d'auteur."
        ],
        [
          "Limitation de responsabilité",
          "BellyOff est fourni « tel quel ». Nous ne sommes pas responsables des blessures ou effets sur la santé résultant de l'utilisation de l'application."
        ]
      ],
      "contact": "Contact",
      "ask": "Pour toute question juridique :"
    }
  }
};
