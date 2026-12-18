const rows = {
  en: {
    category: "Short-video tools",
    ui: {
      subtitleFile: "Subtitle file (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Cleans pasted or local subtitle text only; it does not transcribe video audio or fetch video links.",
      shortCopyTitle: "Post title",
      shortCopyBody: "Caption or description",
      shortCopyHashtags: "Hashtags",
      shortCopyPlatform: "Output layout",
      shortCopyPlatformNote: "Generic formatting only; YouTube Shorts separates title and description. No platform limits or publishing.",
      shortCopyGeneral: "General",
      shortCopyTitleSection: "Title",
      shortCopyDescriptionSection: "Description"
    },
    tools: {
      "subtitle-text-extractor": [
        "Subtitle text extractor",
        "Clean SRT or WebVTT subtitle text by removing timestamps and cue markup. Paste text or open a local subtitle file; no video URL is fetched."
      ],
      "short-video-copy-formatter": [
        "Short-video caption formatter",
        "Organize a title, caption, and hashtags into ready-to-copy layouts for TikTok, Reels, Shorts, Douyin, or Kuaishou."
      ]
    }
  },
  "zh-CN": {
    category: "短视频工具",
    ui: {
      subtitleFile: "字幕文件（.srt、.vtt、.txt）",
      subtitleExtractorHint: "仅清理粘贴或导入的字幕文本；不会识别视频语音或抓取视频链接。",
      shortCopyTitle: "发布标题",
      shortCopyBody: "正文或简介",
      shortCopyHashtags: "话题标签",
      shortCopyPlatform: "输出排版",
      shortCopyPlatformNote: "仅做通用排版；YouTube Shorts 会分开展示标题和简介。不套用平台限制，也不会代发。",
      shortCopyGeneral: "通用",
      shortCopyTitleSection: "标题",
      shortCopyDescriptionSection: "简介"
    },
    tools: {
      "subtitle-text-extractor": [
        "字幕文案提取器",
        "从 SRT 或 WebVTT 字幕中清除时间码和标记，提取纯文案。支持粘贴文本或读取本地字幕文件，不抓取视频链接。"
      ],
      "short-video-copy-formatter": [
        "短视频发布文案排版器",
        "整理标题、正文和话题标签，生成适合 TikTok、Reels、Shorts、抖音或快手的可复制排版。"
      ]
    }
  },
  "zh-TW": {
    category: "短影音工具",
    ui: {
      subtitleFile: "字幕檔案（.srt、.vtt、.txt）",
      subtitleExtractorHint: "僅整理貼上或匯入的字幕文字；不會辨識影片語音或擷取影片連結。",
      shortCopyTitle: "發布標題",
      shortCopyBody: "內文或簡介",
      shortCopyHashtags: "主題標籤",
      shortCopyPlatform: "輸出排版",
      shortCopyPlatformNote: "僅提供通用排版；YouTube Shorts 會分開顯示標題與簡介。不套用平台限制，也不會代發。",
      shortCopyGeneral: "通用",
      shortCopyTitleSection: "標題",
      shortCopyDescriptionSection: "簡介"
    },
    tools: {
      "subtitle-text-extractor": [
        "字幕文案擷取器",
        "從 SRT 或 WebVTT 字幕移除時間碼與標記，擷取純文字。可貼上文字或讀取本機字幕檔，不會抓取影片連結。"
      ],
      "short-video-copy-formatter": [
        "短影音發布文案排版器",
        "整理標題、內文與主題標籤，產生適合 TikTok、Reels、Shorts、抖音或快手的可複製排版。"
      ]
    }
  },
  es: {
    category: "Herramientas para videos cortos",
    ui: {
      subtitleFile: "Archivo de subtítulos (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Solo limpia subtítulos pegados o importados; no transcribe el audio del video ni obtiene enlaces.",
      shortCopyTitle: "Título de la publicación",
      shortCopyBody: "Texto o descripción",
      shortCopyHashtags: "Hashtags",
      shortCopyPlatform: "Formato de salida",
      shortCopyPlatformNote: "Formato genérico; YouTube Shorts separa título y descripción. No aplica límites ni publica.",
      shortCopyGeneral: "General",
      shortCopyTitleSection: "Título",
      shortCopyDescriptionSection: "Descripción"
    },
    tools: {
      "subtitle-text-extractor": [
        "Extractor de texto de subtítulos",
        "Limpia subtítulos SRT o WebVTT y elimina tiempos y etiquetas. Pega texto o abre un archivo local; no se obtienen videos por URL."
      ],
      "short-video-copy-formatter": [
        "Formato de texto para videos cortos",
        "Organiza títulos, descripciones y hashtags en formatos copiables para TikTok, Reels, Shorts, Douyin o Kuaishou."
      ]
    }
  },
  "pt-BR": {
    category: "Ferramentas para vídeos curtos",
    ui: {
      subtitleFile: "Arquivo de legendas (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Limpa apenas legendas coladas ou importadas; não transcreve o áudio nem busca links de vídeo.",
      shortCopyTitle: "Título da publicação",
      shortCopyBody: "Legenda ou descrição",
      shortCopyHashtags: "Hashtags",
      shortCopyPlatform: "Formato de saída",
      shortCopyPlatformNote: "Formatação genérica; o YouTube Shorts separa título e descrição. Sem limites ou publicação.",
      shortCopyGeneral: "Geral",
      shortCopyTitleSection: "Título",
      shortCopyDescriptionSection: "Descrição"
    },
    tools: {
      "subtitle-text-extractor": [
        "Extrator de texto de legendas",
        "Limpe legendas SRT ou WebVTT removendo tempos e marcações. Cole o texto ou abra um arquivo local; nenhum vídeo é buscado por URL."
      ],
      "short-video-copy-formatter": [
        "Formatador de texto para vídeos curtos",
        "Organize títulos, legendas e hashtags em formatos copiáveis para TikTok, Reels, Shorts, Douyin ou Kuaishou."
      ]
    }
  },
  fr: {
    category: "Outils vidéo courte",
    ui: {
      subtitleFile: "Fichier de sous-titres (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Nettoie uniquement les sous-titres collés ou importés ; ne transcrit pas l’audio et ne récupère pas de liens vidéo.",
      shortCopyTitle: "Titre de la publication",
      shortCopyBody: "Légende ou description",
      shortCopyHashtags: "Hashtags",
      shortCopyPlatform: "Format de sortie",
      shortCopyPlatformNote: "Mise en forme générique ; YouTube Shorts sépare titre et description. Pas de limites ni de publication.",
      shortCopyGeneral: "Général",
      shortCopyTitleSection: "Titre",
      shortCopyDescriptionSection: "Description"
    },
    tools: {
      "subtitle-text-extractor": [
        "Extracteur de texte de sous-titres",
        "Nettoyez les sous-titres SRT ou WebVTT en retirant horodatages et balises. Collez du texte ou ouvrez un fichier local, sans récupérer de vidéo par URL."
      ],
      "short-video-copy-formatter": [
        "Mise en forme de légende vidéo courte",
        "Organisez titre, description et hashtags dans des formats à copier pour TikTok, Reels, Shorts, Douyin ou Kuaishou."
      ]
    }
  },
  de: {
    category: "Kurzvideo-Tools",
    ui: {
      subtitleFile: "Untertiteldatei (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Bereinigt nur eingefügte oder importierte Untertitel; keine Audiotranskription und kein Abruf von Videolinks.",
      shortCopyTitle: "Beitragstitel",
      shortCopyBody: "Bildtext oder Beschreibung",
      shortCopyHashtags: "Hashtags",
      shortCopyPlatform: "Ausgabeformat",
      shortCopyPlatformNote: "Nur allgemeine Formatierung; YouTube Shorts trennt Titel und Beschreibung. Keine Limits oder Veröffentlichung.",
      shortCopyGeneral: "Allgemein",
      shortCopyTitleSection: "Titel",
      shortCopyDescriptionSection: "Beschreibung"
    },
    tools: {
      "subtitle-text-extractor": [
        "Untertiteltext extrahieren",
        "Bereinigen Sie SRT- oder WebVTT-Untertitel und entfernen Sie Zeitstempel und Markierungen. Text einfügen oder lokale Datei öffnen; keine Video-URL wird abgerufen."
      ],
      "short-video-copy-formatter": [
        "Kurzvideo-Beschriftung formatieren",
        "Ordnen Sie Titel, Beschreibung und Hashtags in kopierbare Formate für TikTok, Reels, Shorts, Douyin oder Kuaishou."
      ]
    }
  },
  ja: {
    category: "ショート動画ツール",
    ui: {
      subtitleFile: "字幕ファイル（.srt、.vtt、.txt）",
      subtitleExtractorHint: "貼り付けまたは読み込んだ字幕のみを整形します。動画音声の文字起こしや動画URLの取得はしません。",
      shortCopyTitle: "投稿タイトル",
      shortCopyBody: "本文・説明",
      shortCopyHashtags: "ハッシュタグ",
      shortCopyPlatform: "出力形式",
      shortCopyPlatformNote: "一般的な整形のみです。YouTube Shortsはタイトルと説明を分けます。文字数確認や投稿はしません。",
      shortCopyGeneral: "共通",
      shortCopyTitleSection: "タイトル",
      shortCopyDescriptionSection: "説明"
    },
    tools: {
      "subtitle-text-extractor": [
        "字幕テキスト抽出",
        "SRTまたはWebVTTからタイムコードとタグを取り除きます。字幕を貼り付けるかローカルファイルを開いてください。動画URLの取得は行いません。"
      ],
      "short-video-copy-formatter": [
        "ショート動画投稿文フォーマッター",
        "タイトル、本文、ハッシュタグをTikTok、Reels、Shorts、Douyin、Kuaishou向けのコピーしやすい形に整理します。"
      ]
    }
  },
  ko: {
    category: "숏폼 도구",
    ui: {
      subtitleFile: "자막 파일(.srt, .vtt, .txt)",
      subtitleExtractorHint: "붙여넣거나 불러온 자막만 정리합니다. 영상 음성 인식이나 영상 링크 가져오기는 지원하지 않습니다.",
      shortCopyTitle: "게시물 제목",
      shortCopyBody: "캡션 또는 설명",
      shortCopyHashtags: "해시태그",
      shortCopyPlatform: "출력 형식",
      shortCopyPlatformNote: "일반 서식만 제공합니다. YouTube Shorts는 제목과 설명을 분리합니다. 제한 확인이나 게시 기능은 없습니다.",
      shortCopyGeneral: "일반",
      shortCopyTitleSection: "제목",
      shortCopyDescriptionSection: "설명"
    },
    tools: {
      "subtitle-text-extractor": [
        "자막 텍스트 추출기",
        "SRT 또는 WebVTT 자막에서 타임코드와 태그를 제거합니다. 텍스트를 붙여넣거나 로컬 파일을 여세요. 동영상 URL을 가져오지 않습니다."
      ],
      "short-video-copy-formatter": [
        "숏폼 게시 문구 서식 도구",
        "제목, 캡션, 해시태그를 TikTok, Reels, Shorts, Douyin, Kuaishou용 복사 가능한 형식으로 정리합니다."
      ]
    }
  },
  hi: {
    category: "शॉर्ट वीडियो टूल",
    ui: {
      subtitleFile: "सबटाइटल फ़ाइल (.srt, .vtt, .txt)",
      subtitleExtractorHint: "केवल पेस्ट किए या आयात किए गए सबटाइटल साफ़ करता है; वीडियो ऑडियो का लिप्यंतरण या लिंक प्राप्त नहीं करता।",
      shortCopyTitle: "पोस्ट शीर्षक",
      shortCopyBody: "कैप्शन या विवरण",
      shortCopyHashtags: "हैशटैग",
      shortCopyPlatform: "आउटपुट प्रारूप",
      shortCopyPlatformNote: "सामान्य फ़ॉर्मैटिंग; YouTube Shorts शीर्षक और विवरण अलग रखता है। सीमाएँ लागू या पोस्ट नहीं करता।",
      shortCopyGeneral: "सामान्य",
      shortCopyTitleSection: "शीर्षक",
      shortCopyDescriptionSection: "विवरण"
    },
    tools: {
      "subtitle-text-extractor": [
        "सबटाइटल टेक्स्ट एक्सट्रैक्टर",
        "SRT या WebVTT से टाइमस्टैम्प और टैग हटाएँ। टेक्स्ट पेस्ट करें या स्थानीय फ़ाइल खोलें; वीडियो URL प्राप्त नहीं किया जाता।"
      ],
      "short-video-copy-formatter": [
        "शॉर्ट वीडियो कैप्शन फ़ॉर्मैटर",
        "TikTok, Reels, Shorts, Douyin या Kuaishou के लिए शीर्षक, विवरण और हैशटैग को कॉपी करने योग्य रूप में व्यवस्थित करें।"
      ]
    }
  },
  ar: {
    category: "أدوات الفيديو القصير",
    ui: {
      subtitleFile: "ملف ترجمة (.srt أو .vtt أو .txt)",
      subtitleExtractorHint: "ينظف نص الترجمة الملصق أو المستورد فقط؛ لا يحول صوت الفيديو إلى نص ولا يجلب روابط الفيديو.",
      shortCopyTitle: "عنوان المنشور",
      shortCopyBody: "التعليق أو الوصف",
      shortCopyHashtags: "وسوم",
      shortCopyPlatform: "تنسيق الإخراج",
      shortCopyPlatformNote: "تنسيق عام فقط؛ يفصل YouTube Shorts العنوان عن الوصف. لا تُطبّق قيود ولا يتم النشر.",
      shortCopyGeneral: "عام",
      shortCopyTitleSection: "العنوان",
      shortCopyDescriptionSection: "الوصف"
    },
    tools: {
      "subtitle-text-extractor": [
        "استخراج نص الترجمة",
        "نظّف ملفات SRT أو WebVTT بحذف التوقيتات والوسوم. الصق النص أو افتح ملفًا محليًا؛ لا يتم جلب فيديو عبر رابط."
      ],
      "short-video-copy-formatter": [
        "تنسيق نص الفيديو القصير",
        "رتّب العنوان والوصف والوسوم في تنسيقات قابلة للنسخ إلى TikTok وReels وShorts وDouyin وKuaishou."
      ]
    }
  },
  ur: {
    category: "مختصر ویڈیو ٹولز",
    ui: {
      subtitleFile: "سب ٹائٹل فائل (.srt، .vtt، .txt)",
      subtitleExtractorHint: "صرف پیسٹ یا درآمد کیے گئے سب ٹائٹل صاف کرتا ہے؛ ویڈیو کی آواز کو متن میں نہیں بدلتا اور لنک نہیں لیتا۔",
      shortCopyTitle: "پوسٹ کا عنوان",
      shortCopyBody: "کیپشن یا تفصیل",
      shortCopyHashtags: "ہیش ٹیگز",
      shortCopyPlatform: "آؤٹ پٹ فارمیٹ",
      shortCopyPlatformNote: "صرف عمومی ترتیب؛ YouTube Shorts عنوان اور تفصیل الگ دکھاتا ہے۔ حدیں لاگو یا پوسٹ نہیں ہوتی۔",
      shortCopyGeneral: "عام",
      shortCopyTitleSection: "عنوان",
      shortCopyDescriptionSection: "تفصیل"
    },
    tools: {
      "subtitle-text-extractor": [
        "سب ٹائٹل متن نکالنے والا",
        "SRT یا WebVTT سے ٹائم کوڈ اور ٹیگز ہٹائیں۔ متن پیسٹ کریں یا مقامی فائل کھولیں؛ ویڈیو URL حاصل نہیں کیا جاتا۔"
      ],
      "short-video-copy-formatter": [
        "مختصر ویڈیو کیپشن فارمیٹر",
        "TikTok، Reels، Shorts، Douyin یا Kuaishou کے لیے عنوان، تفصیل اور ہیش ٹیگز کو قابلِ نقل شکل میں ترتیب دیں۔"
      ]
    }
  },
  bn: {
    category: "শর্ট ভিডিও টুল",
    ui: {
      subtitleFile: "সাবটাইটেল ফাইল (.srt, .vtt, .txt)",
      subtitleExtractorHint: "শুধু পেস্ট বা আমদানি করা সাবটাইটেল পরিষ্কার করে; ভিডিওর অডিও লিখে বা ভিডিও লিংক আনে না।",
      shortCopyTitle: "পোস্টের শিরোনাম",
      shortCopyBody: "ক্যাপশন বা বিবরণ",
      shortCopyHashtags: "হ্যাশট্যাগ",
      shortCopyPlatform: "আউটপুট বিন্যাস",
      shortCopyPlatformNote: "সাধারণ বিন্যাস; YouTube Shorts শিরোনাম ও বিবরণ আলাদা করে। সীমা প্রয়োগ বা পোস্ট করে না।",
      shortCopyGeneral: "সাধারণ",
      shortCopyTitleSection: "শিরোনাম",
      shortCopyDescriptionSection: "বিবরণ"
    },
    tools: {
      "subtitle-text-extractor": [
        "সাবটাইটেল টেক্সট এক্সট্র্যাক্টর",
        "SRT বা WebVTT থেকে টাইমস্ট্যাম্প ও ট্যাগ সরান। লেখা পেস্ট করুন বা স্থানীয় ফাইল খুলুন; ভিডিও URL আনা হয় না।"
      ],
      "short-video-copy-formatter": [
        "শর্ট ভিডিও ক্যাপশন ফরম্যাটার",
        "TikTok, Reels, Shorts, Douyin বা Kuaishou-এর জন্য শিরোনাম, বিবরণ ও হ্যাশট্যাগ কপি করার মতো করে সাজান।"
      ]
    }
  },
  id: {
    category: "Alat video pendek",
    ui: {
      subtitleFile: "File subtitle (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Hanya membersihkan subtitle yang ditempel atau diimpor; tidak mentranskripsi audio video atau mengambil tautan.",
      shortCopyTitle: "Judul postingan",
      shortCopyBody: "Caption atau deskripsi",
      shortCopyHashtags: "Tagar",
      shortCopyPlatform: "Format keluaran",
      shortCopyPlatformNote: "Format umum saja; YouTube Shorts memisahkan judul dan deskripsi. Tanpa batas atau publikasi.",
      shortCopyGeneral: "Umum",
      shortCopyTitleSection: "Judul",
      shortCopyDescriptionSection: "Deskripsi"
    },
    tools: {
      "subtitle-text-extractor": [
        "Pengekstrak teks subtitle",
        "Bersihkan subtitle SRT atau WebVTT dengan menghapus stempel waktu dan tag. Tempel teks atau buka file lokal; video tidak diambil melalui URL."
      ],
      "short-video-copy-formatter": [
        "Pemformat caption video pendek",
        "Susun judul, caption, dan tagar menjadi format siap salin untuk TikTok, Reels, Shorts, Douyin, atau Kuaishou."
      ]
    }
  },
  it: {
    category: "Strumenti per video brevi",
    ui: {
      subtitleFile: "File sottotitoli (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Pulisce solo sottotitoli incollati o importati; non trascrive l’audio né recupera link video.",
      shortCopyTitle: "Titolo del post",
      shortCopyBody: "Didascalia o descrizione",
      shortCopyHashtags: "Hashtag",
      shortCopyPlatform: "Formato di output",
      shortCopyPlatformNote: "Solo formato generico; YouTube Shorts separa titolo e descrizione. Nessun limite o pubblicazione.",
      shortCopyGeneral: "Generale",
      shortCopyTitleSection: "Titolo",
      shortCopyDescriptionSection: "Descrizione"
    },
    tools: {
      "subtitle-text-extractor": [
        "Estrattore di testo dai sottotitoli",
        "Pulisci sottotitoli SRT o WebVTT rimuovendo tempi e tag. Incolla il testo o apri un file locale; non viene recuperato alcun video tramite URL."
      ],
      "short-video-copy-formatter": [
        "Formatta didascalie per video brevi",
        "Organizza titolo, descrizione e hashtag in formati copiabili per TikTok, Reels, Shorts, Douyin o Kuaishou."
      ]
    }
  },
  nl: {
    category: "Tools voor korte video's",
    ui: {
      subtitleFile: "Ondertitelbestand (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Reinigt alleen geplakte of geïmporteerde ondertitels; geen spraakherkenning of ophalen van videolinks.",
      shortCopyTitle: "Berichttitel",
      shortCopyBody: "Bijschrift of beschrijving",
      shortCopyHashtags: "Hashtags",
      shortCopyPlatform: "Uitvoerindeling",
      shortCopyPlatformNote: "Alleen algemene opmaak; YouTube Shorts scheidt titel en beschrijving. Geen limieten of plaatsing.",
      shortCopyGeneral: "Algemeen",
      shortCopyTitleSection: "Titel",
      shortCopyDescriptionSection: "Beschrijving"
    },
    tools: {
      "subtitle-text-extractor": [
        "Ondertiteltekst extraheren",
        "Verwijder tijdcodes en tags uit SRT- of WebVTT-ondertitels. Plak tekst of open een lokaal bestand; er wordt geen video-URL opgehaald."
      ],
      "short-video-copy-formatter": [
        "Bijschrift voor korte video's opmaken",
        "Orden titel, beschrijving en hashtags in kopieerbare indelingen voor TikTok, Reels, Shorts, Douyin of Kuaishou."
      ]
    }
  },
  pl: {
    category: "Narzędzia do krótkich filmów",
    ui: {
      subtitleFile: "Plik napisów (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Czyści tylko wklejone lub zaimportowane napisy; nie rozpoznaje mowy z filmu ani nie pobiera linków.",
      shortCopyTitle: "Tytuł posta",
      shortCopyBody: "Opis lub podpis",
      shortCopyHashtags: "Hashtagi",
      shortCopyPlatform: "Format wyjściowy",
      shortCopyPlatformNote: "Tylko ogólne formatowanie; YouTube Shorts rozdziela tytuł i opis. Bez limitów i publikacji.",
      shortCopyGeneral: "Ogólny",
      shortCopyTitleSection: "Tytuł",
      shortCopyDescriptionSection: "Opis"
    },
    tools: {
      "subtitle-text-extractor": [
        "Ekstraktor tekstu z napisów",
        "Wyczyść napisy SRT lub WebVTT, usuwając znaczniki czasu i tagi. Wklej tekst lub otwórz lokalny plik; wideo nie jest pobierane z URL."
      ],
      "short-video-copy-formatter": [
        "Formatowanie opisu krótkiego filmu",
        "Uporządkuj tytuł, opis i hashtagi w formatach do skopiowania dla TikTok, Reels, Shorts, Douyin lub Kuaishou."
      ]
    }
  },
  ru: {
    category: "Инструменты для коротких видео",
    ui: {
      subtitleFile: "Файл субтитров (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Очищает только вставленные или загруженные субтитры; не распознаёт речь и не получает ссылки на видео.",
      shortCopyTitle: "Заголовок публикации",
      shortCopyBody: "Подпись или описание",
      shortCopyHashtags: "Хэштеги",
      shortCopyPlatform: "Формат вывода",
      shortCopyPlatformNote: "Только общий формат; YouTube Shorts разделяет заголовок и описание. Без лимитов и публикации.",
      shortCopyGeneral: "Общий",
      shortCopyTitleSection: "Заголовок",
      shortCopyDescriptionSection: "Описание"
    },
    tools: {
      "subtitle-text-extractor": [
        "Извлечение текста субтитров",
        "Удалите таймкоды и теги из субтитров SRT или WebVTT. Вставьте текст или откройте локальный файл; видео по URL не загружается."
      ],
      "short-video-copy-formatter": [
        "Форматирование текста короткого видео",
        "Соберите заголовок, описание и хэштеги в форматы для копирования в TikTok, Reels, Shorts, Douyin или Kuaishou."
      ]
    }
  },
  th: {
    category: "เครื่องมือวิดีโอสั้น",
    ui: {
      subtitleFile: "ไฟล์คำบรรยาย (.srt, .vtt, .txt)",
      subtitleExtractorHint: "ล้างเฉพาะคำบรรยายที่วางหรือนำเข้า ไม่ถอดเสียงจากวิดีโอหรือดึงลิงก์วิดีโอ",
      shortCopyTitle: "ชื่อโพสต์",
      shortCopyBody: "คำบรรยายหรือรายละเอียด",
      shortCopyHashtags: "แฮชแท็ก",
      shortCopyPlatform: "รูปแบบผลลัพธ์",
      shortCopyPlatformNote: "จัดรูปแบบทั่วไปเท่านั้น YouTube Shorts แยกชื่อเรื่องกับคำอธิบาย ไม่ใช้ข้อจำกัดหรือเผยแพร่โพสต์",
      shortCopyGeneral: "ทั่วไป",
      shortCopyTitleSection: "ชื่อเรื่อง",
      shortCopyDescriptionSection: "รายละเอียด"
    },
    tools: {
      "subtitle-text-extractor": [
        "เครื่องมือดึงข้อความจากคำบรรยาย",
        "ลบรหัสเวลาและแท็กจากคำบรรยาย SRT หรือ WebVTT วางข้อความหรือเปิดไฟล์ในเครื่อง โดยไม่ดึงวิดีโอจาก URL"
      ],
      "short-video-copy-formatter": [
        "จัดรูปแบบแคปชันวิดีโอสั้น",
        "จัดชื่อเรื่อง รายละเอียด และแฮชแท็กเป็นรูปแบบพร้อมคัดลอกสำหรับ TikTok, Reels, Shorts, Douyin หรือ Kuaishou"
      ]
    }
  },
  tr: {
    category: "Kısa video araçları",
    ui: {
      subtitleFile: "Altyazı dosyası (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Yalnızca yapıştırılan veya içe aktarılan altyazıları temizler; video sesini yazıya dökmez veya bağlantı almaz.",
      shortCopyTitle: "Gönderi başlığı",
      shortCopyBody: "Açıklama veya altyazı",
      shortCopyHashtags: "Etiketler",
      shortCopyPlatform: "Çıktı düzeni",
      shortCopyPlatformNote: "Yalnızca genel biçimlendirme; YouTube Shorts başlık ve açıklamayı ayırır. Sınır veya yayın yoktur.",
      shortCopyGeneral: "Genel",
      shortCopyTitleSection: "Başlık",
      shortCopyDescriptionSection: "Açıklama"
    },
    tools: {
      "subtitle-text-extractor": [
        "Altyazı metni çıkarıcı",
        "SRT veya WebVTT altyazılarındaki zaman kodlarını ve etiketleri temizleyin. Metin yapıştırın veya yerel dosya açın; video URL'si alınmaz."
      ],
      "short-video-copy-formatter": [
        "Kısa video açıklama biçimlendirici",
        "Başlık, açıklama ve etiketleri TikTok, Reels, Shorts, Douyin veya Kuaishou için kopyalanabilir biçimde düzenleyin."
      ]
    }
  },
  uk: {
    category: "Інструменти для коротких відео",
    ui: {
      subtitleFile: "Файл субтитрів (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Очищає лише вставлені або імпортовані субтитри; не розпізнає мовлення та не отримує посилань на відео.",
      shortCopyTitle: "Заголовок допису",
      shortCopyBody: "Підпис або опис",
      shortCopyHashtags: "Хештеги",
      shortCopyPlatform: "Формат виводу",
      shortCopyPlatformNote: "Лише загальне форматування; YouTube Shorts розділяє назву й опис. Без лімітів і публікації.",
      shortCopyGeneral: "Загальний",
      shortCopyTitleSection: "Заголовок",
      shortCopyDescriptionSection: "Опис"
    },
    tools: {
      "subtitle-text-extractor": [
        "Витягування тексту субтитрів",
        "Очистьте субтитри SRT або WebVTT від часових міток і тегів. Вставте текст або відкрийте локальний файл; відео за URL не завантажується."
      ],
      "short-video-copy-formatter": [
        "Форматування підпису короткого відео",
        "Упорядкуйте заголовок, опис і хештеги у формати для копіювання в TikTok, Reels, Shorts, Douyin або Kuaishou."
      ]
    }
  },
  vi: {
    category: "Công cụ video ngắn",
    ui: {
      subtitleFile: "Tệp phụ đề (.srt, .vtt, .txt)",
      subtitleExtractorHint: "Chỉ làm sạch phụ đề được dán hoặc nhập; không chép lời từ âm thanh hay lấy liên kết video.",
      shortCopyTitle: "Tiêu đề bài đăng",
      shortCopyBody: "Chú thích hoặc mô tả",
      shortCopyHashtags: "Hashtag",
      shortCopyPlatform: "Định dạng đầu ra",
      shortCopyPlatformNote: "Chỉ định dạng chung; YouTube Shorts tách tiêu đề và mô tả. Không áp dụng giới hạn hay đăng bài.",
      shortCopyGeneral: "Chung",
      shortCopyTitleSection: "Tiêu đề",
      shortCopyDescriptionSection: "Mô tả"
    },
    tools: {
      "subtitle-text-extractor": [
        "Trích xuất văn bản phụ đề",
        "Làm sạch phụ đề SRT hoặc WebVTT bằng cách xóa mốc thời gian và thẻ. Dán văn bản hoặc mở tệp trên thiết bị; không tải video từ URL."
      ],
      "short-video-copy-formatter": [
        "Định dạng chú thích video ngắn",
        "Sắp xếp tiêu đề, mô tả và hashtag thành định dạng dễ sao chép cho TikTok, Reels, Shorts, Douyin hoặc Kuaishou."
      ]
    }
  }
};

const requiredUiKeys = [
  "subtitleFile", "subtitleExtractorHint", "shortCopyTitle", "shortCopyBody",
  "shortCopyHashtags", "shortCopyPlatform", "shortCopyPlatformNote", "shortCopyGeneral",
  "shortCopyTitleSection", "shortCopyDescriptionSection"
];

export const shortVideoCopy = Object.fromEntries(Object.entries(rows).map(([code, row]) => {
  const tools = Object.fromEntries(Object.entries(row.tools).map(([slug, [title, description]]) => [
    slug,
    { title, description, intro: description }
  ]));
  if (requiredUiKeys.some((key) => !row.ui[key]?.trim()) ||
      Object.values(tools).some((tool) => !tool.title.trim() || !tool.description.trim())) {
    throw new Error(`Invalid short-video copy for ${code}`);
  }
  return [code, { ...row, tools }];
}));
