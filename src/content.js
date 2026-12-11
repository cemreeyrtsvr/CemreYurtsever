export const LINKS = {
  github: "https://github.com/cemreeyrtsvr",
  linkedin: "https://www.linkedin.com/in/cemre-yurtsever",
  email: "cyurtsever64@gmail.com",
};

const repo = (name) => `${LINKS.github}/${name}`;

// Asistanın gerçekten ürettiği cümleler (speech/sentence_builder.py)
const ASSISTANT_SENTENCES = [
  { tr: "Dikkat! Önünüzde bir bisiklet var.", en: "Warning! There is a bicycle in front of you.", warning: true },
  { tr: "Sağ tarafınızda bir kapı var.", en: "There is a door on your right." },
  { tr: "Solunuzdaki kişi önünüze geçti.", en: "The person on your left moved in front of you." },
];

export const content = {
  tr: {
    meta: {
      title: "Cemre Yurtsever",
      description:
        "Yazılım mühendisliği öğrencisi Cemre Yurtsever. Görme engelliler için sesli asistan, Django ve C# projeleri.",
    },
    skip: "İçeriğe geç",
    nav: { projects: "Projeler", contact: "İletişim", language: "Dil" },
    intro: {
      name: "Cemre Yurtsever",
      role: "Yazılım Mühendisliği Öğrencisi",
      detect: "piramit 0.97",
      sirius: "Sirius. Eski Mısır’da şafakta yeniden görünmesi Nil taşkınının ve yeni yılın habercisiydi.",
      text: [
        "C# ile masaüstü uygulamalar yazarak başladım: soket tabanlı bir sohbet programı, konuşma tanıma, yüz tespiti.",
        "Şimdi Python ile görüntü işleme ve yapay zekâ üzerinde çalışıyorum. Son projem, görme engelliler için kamerayla çalışan bir sesli asistan.",
      ],
    },
    links: { github: "GitHub", linkedin: "LinkedIn", email: "E-posta" },
    featured: {
      label: "Öne çıkan proje",
      heading: "Görme engelliler için sesli asistan",
      body: [
        "Kameradan gelen görüntüdeki nesneleri tanıyan ve ne gördüğünü Türkçe söyleyen bir masaüstü asistanı. Her nesneye türüne ve ne kadar yakın olduğuna göre bir risk puanı veriyor, en riskli olanı önce söylüyor. Aynı nesneyi kareler arasında takip ediyor; yer değiştirirse haber veriyor.",
        "Tabelaları ve yazıları okuyabiliyor, “önümde ne var?” gibi sesli sorulara cevap veriyor. Konuşma tanıma (Vosk) ve dil modeli (Phi-4-mini, Foundry Local üzerinde) bilgisayarın kendisinde çalışıyor.",
      ],
      stepsLabel: "Bir karenin yolculuğu",
      steps: [
        ["Kamera", "OpenCV ile kare alınır"],
        ["Nesne tespiti", "YOLO11"],
        ["Risk puanı", "tür, yakınlık, yön"],
        ["Türkçe cümle", "öncelik sırasıyla"],
        ["Ses", "edge-tts"],
      ],
      saysHeading: "Asistanın kurduğu cümlelerden",
      saysNote: null,
      sentences: ASSISTANT_SENTENCES,
      listen: "Sesli dinle",
      stop: "Durdur",
      stack: "Python, FastAPI, OpenCV, Ultralytics YOLO11, Tesseract OCR, Vosk, edge-tts, Phi-4-mini",
      repoLabel: "Kodu GitHub’da incele",
      repo: repo("AIAccessibilityAssistant"),
    },
    projectsHeading: "Diğer projeler",
    codeLabel: "Kodu gör",
    projects: [
      {
        name: "E-Sağlık Connect",
        repo: repo("Online-Consultation-System"),
        tech: "Python, Django, SQLite, Jitsi Meet",
        text: "Danışanları diyetisyen, psikolog ve fizyoterapistlerle buluşturan web uygulaması. Uzman müsait saatlerini giriyor, danışan randevu alıyor ve ücret sanal bakiyeden düşülüyor. Taraflar uygulama içinden mesajlaşıyor, görüşme Jitsi ile görüntülü yapılıyor.",
      },
      {
        name: "Kütüphane otomasyonu",
        repo: repo("KutuphaneOtomasyonu"),
        tech: "C#, Windows Forms, SQL Server, Gemini API",
        text: "Öğrenci ve personel için ayrı girişleri olan masaüstü kütüphane sistemi. Personel ekranında istatistik grafikleri var; öğrencilere Gemini API ile kitap önerisi yapılıyor.",
      },
      {
        name: "Sohbet uygulaması",
        repo: repo("Chat-App"),
        tech: "C#, TCP soketleri, Windows Forms",
        text: "Aynı ağdaki birden fazla kişinin mesajlaştığı sunucu ve istemci programı. Sunucu bağlanan herkesi tutuyor ve gelen mesajı hepsine dağıtıyor.",
      },
      {
        name: "Konuşmadan yazıya",
        repo: repo("SpeechToText"),
        tech: "C#, NAudio, Vosk",
        text: "Mikrofondan gelen Türkçe konuşmayı internet olmadan yazıya çeviren masaüstü uygulaması. Vosk’u ilk burada kullandım, sesli asistanda da aynı kütüphane var.",
      },
      {
        name: "Yüz tespiti",
        repo: repo("OpenCv"),
        tech: "C#, OpenCvSharp",
        text: "Web kamerası görüntüsündeki yüzleri Haar cascade ile bulup çerçeve içine alan uygulama.",
      },
      {
        name: "Flappy Bird",
        repo: repo("FlappyBird"),
        tech: "C#, Windows Forms",
        text: "C# öğrenirken yaptığım Flappy Bird kopyası.",
      },
    ],
    toolsHeading: "Kullandıklarım",
    tools: [
      ["C# ve .NET", "Windows Forms, TCP soketleri, OpenCvSharp, NAudio, SQL Server"],
      ["Python", "Django, FastAPI, OpenCV, Ultralytics YOLO, Tesseract, Vosk"],
      ["Veri", "NumPy, pandas, Jupyter", { label: "çalışma notlarım", href: repo("PythonForDataScience") }],
      ["Web", "HTML, CSS, JavaScript, React (bu site)"],
      ["Diğer", "Java, Git"],
    ],
    contact: {
      heading: "İletişim",
      text: "Staj, iş ya da ortak bir proje için e-posta atabilirsin.",
      copy: "Adresi kopyala",
      copied: "Kopyalandı",
      location: "Türkiye",
    },
    colophon: "Renkler lapis lazuli ve altından; ikisi de eski Mısır’ın gözdesiydi.",
  },

  en: {
    meta: {
      title: "Cemre Yurtsever",
      description:
        "Cemre Yurtsever, software engineering student. A voice assistant for people with visual impairments, plus Django and C# projects.",
    },
    skip: "Skip to content",
    nav: { projects: "Projects", contact: "Contact", language: "Language" },
    intro: {
      name: "Cemre Yurtsever",
      role: "Software Engineering Student",
      detect: "pyramid 0.97",
      sirius: "Sirius. In ancient Egypt, its return to the dawn sky heralded the Nile flood and the new year.",
      text: [
        "I started out writing C# desktop apps: a socket-based chat program, speech recognition, face detection.",
        "These days I work on computer vision and AI with Python. My latest project is a camera-based voice assistant for people with visual impairments.",
      ],
    },
    links: { github: "GitHub", linkedin: "LinkedIn", email: "Email" },
    featured: {
      label: "Featured project",
      heading: "A voice assistant for people with visual impairments",
      body: [
        "A desktop assistant that recognises objects in the camera feed and says what it sees, in Turkish. It gives each object a risk score based on its type and how close it is, and mentions the riskiest one first. It tracks the same object across frames and speaks up when it changes position.",
        "It can read signs and printed text, and answers spoken questions like “what’s in front of me?”. Speech recognition (Vosk) and the language model (Phi-4-mini on Foundry Local) run on the computer itself.",
      ],
      stepsLabel: "What happens to one frame",
      steps: [
        ["Camera", "frame captured with OpenCV"],
        ["Object detection", "YOLO11"],
        ["Risk score", "type, distance, direction"],
        ["Turkish sentence", "most urgent first"],
        ["Speech", "edge-tts"],
      ],
      saysHeading: "Things the assistant says",
      saysNote: "It speaks Turkish; translations below each line.",
      sentences: ASSISTANT_SENTENCES,
      listen: "Listen in Turkish",
      stop: "Stop",
      stack: "Python, FastAPI, OpenCV, Ultralytics YOLO11, Tesseract OCR, Vosk, edge-tts, Phi-4-mini",
      repoLabel: "Read the code on GitHub",
      repo: repo("AIAccessibilityAssistant"),
    },
    projectsHeading: "Other projects",
    codeLabel: "View code",
    projects: [
      {
        name: "E-Sağlık Connect",
        repo: repo("Online-Consultation-System"),
        tech: "Python, Django, SQLite, Jitsi Meet",
        text: "A web app that connects clients with dietitians, psychologists and physiotherapists. Consultants publish their available hours, clients book a slot and the fee comes out of an in-app balance. Both sides can message each other, and sessions run as Jitsi video calls.",
      },
      {
        name: "Library management system",
        repo: repo("KutuphaneOtomasyonu"),
        tech: "C#, Windows Forms, SQL Server, Gemini API",
        text: "A desktop library system with separate logins for students and staff. Staff get statistics charts; students get book recommendations from the Gemini API.",
      },
      {
        name: "Chat app",
        repo: repo("Chat-App"),
        tech: "C#, TCP sockets, Windows Forms",
        text: "A server and client program that lets several people on the same network message each other. The server keeps track of everyone connected and relays each message to all of them.",
      },
      {
        name: "Speech to text",
        repo: repo("SpeechToText"),
        tech: "C#, NAudio, Vosk",
        text: "A desktop app that turns Turkish speech from the microphone into text, without an internet connection. This is where I first used Vosk; the voice assistant uses it too.",
      },
      {
        name: "Face detection",
        repo: repo("OpenCv"),
        tech: "C#, OpenCvSharp",
        text: "Finds faces in a webcam feed with a Haar cascade and draws a box around each one.",
      },
      {
        name: "Flappy Bird",
        repo: repo("FlappyBird"),
        tech: "C#, Windows Forms",
        text: "A Flappy Bird clone I made while learning C#.",
      },
    ],
    toolsHeading: "What I use",
    tools: [
      ["C# and .NET", "Windows Forms, TCP sockets, OpenCvSharp, NAudio, SQL Server"],
      ["Python", "Django, FastAPI, OpenCV, Ultralytics YOLO, Tesseract, Vosk"],
      ["Data", "NumPy, pandas, Jupyter", { label: "my study notebooks", href: repo("PythonForDataScience") }],
      ["Web", "HTML, CSS, JavaScript, React (this site)"],
      ["Other", "Java, Git"],
    ],
    contact: {
      heading: "Contact",
      text: "For internships, jobs or a project together, send me an email.",
      copy: "Copy address",
      copied: "Copied",
      location: "Türkiye",
    },
    colophon: "Colours borrowed from lapis lazuli and gold, both prized in ancient Egypt.",
  },
};
