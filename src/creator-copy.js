const keys = [
  "creatorCategory", "subtitleHint", "startOffset", "captionSeconds", "gapSeconds", "captionCount",
  "videoBitrate", "audioBitrate", "reservePercent", "streamHours", "totalBitrate",
  "uploadTarget", "dataEstimate", "coverHeading", "coverSubheading", "coverTag",
  "aspectRatio", "backgroundImage", "coverAccent", "coverPreview"
];

const rows = {
  en: {
    ui: `Creator tools|Put one caption on each line. Blank lines are ignored.|Start offset (seconds)|Seconds per caption|Gap between captions (seconds)|Captions|Video bitrate (kbps)|Audio bitrate (kbps)|Upload headroom (%)|Stream duration (hours)|Total bitrate|Suggested upload speed|Estimated data use|Main title|Supporting text|Small label|Canvas ratio|Background image|Accent color|Preview`,
    tools: `Subtitle file maker~Turn a line-by-line transcript into downloadable SRT or WebVTT subtitles in your browser.
Live streaming bitrate calculator~Estimate upload speed headroom and data use from your video and audio bitrates.
Video cover maker~Design a custom video or livestream cover and export it as a PNG without uploading your image.`
  },
  "zh-CN": {
    ui: `创作者工具|每行填写一条字幕，空行会自动忽略。|开始时间（秒）|每条字幕时长（秒）|字幕间隔（秒）|字幕条数|视频码率（kbps）|音频码率（kbps）|上传速度余量（%）|直播时长（小时）|总码率|建议上传速度|预计流量|主标题|补充文字|角标文字|画布比例|背景图片|强调色|预览`,
    tools: `字幕文件生成器~按行粘贴文稿，在浏览器中生成并下载 SRT 或 WebVTT 字幕文件。
直播码率与流量计算器~根据视频和音频码率估算所需上传速度余量及直播流量。
视频封面制作器~制作视频或直播封面并导出 PNG，图片无需上传。`
  },
  "zh-TW": {
    ui: `創作者工具|每行填寫一條字幕，空白行會自動略過。|開始時間（秒）|每條字幕秒數|字幕間隔（秒）|字幕筆數|影片位元率（kbps）|音訊位元率（kbps）|上傳速度餘裕（%）|直播時長（小時）|總位元率|建議上傳速度|預估流量|主標題|補充文字|角標文字|畫布比例|背景圖片|強調色|預覽`,
    tools: `字幕檔產生器~逐行貼上文字，在瀏覽器中產生並下載 SRT 或 WebVTT 字幕檔。
直播位元率與流量計算器~根據影片和音訊位元率估算所需上傳速度餘裕與直播流量。
影片封面製作器~製作影片或直播封面並匯出 PNG，圖片無需上傳。`
  },
  es: {
    ui: `Herramientas para creadores|Escribe un subtítulo por línea. Se ignoran las líneas vacías.|Desfase inicial (segundos)|Segundos por subtítulo|Pausa entre subtítulos (segundos)|Subtítulos|Tasa de video (kbps)|Tasa de audio (kbps)|Margen de subida (%)|Duración del directo (horas)|Tasa total|Velocidad de subida recomendada|Uso de datos estimado|Título principal|Texto de apoyo|Etiqueta pequeña|Relación del lienzo|Imagen de fondo|Color de acento|Vista previa`,
    tools: `Creador de archivos de subtítulos~Convierte una transcripción línea por línea en subtítulos SRT o WebVTT descargables desde el navegador.
Calculadora de bitrate para directos~Estima el margen de subida y el consumo de datos según las tasas de video y audio.
Creador de portadas de video~Diseña una portada para videos o directos y expórtala como PNG sin subir imágenes.`
  },
  "pt-BR": {
    ui: `Ferramentas para criadores|Escreva uma legenda por linha. Linhas vazias são ignoradas.|Deslocamento inicial (segundos)|Segundos por legenda|Intervalo entre legendas (segundos)|Legendas|Taxa de vídeo (kbps)|Taxa de áudio (kbps)|Margem de upload (%)|Duração da live (horas)|Taxa total|Velocidade de upload sugerida|Uso estimado de dados|Título principal|Texto de apoio|Etiqueta pequena|Proporção da tela|Imagem de fundo|Cor de destaque|Prévia`,
    tools: `Criador de arquivo de legendas~Transforme uma transcrição linha por linha em legendas SRT ou WebVTT para baixar no navegador.
Calculadora de bitrate para lives~Estime a margem de upload e o consumo de dados com base nas taxas de vídeo e áudio.
Criador de capa de vídeo~Crie uma capa para vídeo ou live e exporte em PNG sem enviar suas imagens.`
  },
  fr: {
    ui: `Outils pour créateurs|Saisissez un sous-titre par ligne. Les lignes vides sont ignorées.|Décalage initial (secondes)|Secondes par sous-titre|Intervalle entre sous-titres (secondes)|Sous-titres|Débit vidéo (kbps)|Débit audio (kbps)|Marge de débit montant (%)|Durée du direct (heures)|Débit total|Débit montant conseillé|Consommation estimée|Titre principal|Texte secondaire|Petite étiquette|Format du canevas|Image d’arrière-plan|Couleur d’accent|Aperçu`,
    tools: `Créateur de fichiers de sous-titres~Transformez une transcription ligne par ligne en fichier SRT ou WebVTT à télécharger dans le navigateur.
Calculateur de débit pour direct~Estimez la marge de débit montant et la consommation selon les débits vidéo et audio.
Créateur de couverture vidéo~Créez une couverture vidéo ou de direct et exportez-la en PNG sans envoyer vos images.`
  },
  de: {
    ui: `Creator-Tools|Eine Untertitelzeile pro Zeile eingeben. Leere Zeilen werden ignoriert.|Startversatz (Sekunden)|Sekunden pro Untertitel|Abstand zwischen Untertiteln (Sekunden)|Untertitel|Videobitrate (kbps)|Audiobitrate (kbps)|Upload-Reserve (%)|Streamdauer (Stunden)|Gesamtbitrate|Empfohlene Uploadrate|Geschätzter Datenverbrauch|Haupttitel|Zusatztext|Kleines Label|Seitenverhältnis|Hintergrundbild|Akzentfarbe|Vorschau`,
    tools: `Untertiteldatei erstellen~Wandeln Sie ein zeilenweises Transkript im Browser in herunterladbare SRT- oder WebVTT-Untertitel um.
Bitratenrechner für Livestreams~Schätzen Sie Upload-Reserve und Datenverbrauch anhand der Video- und Audiobitrate.
Video-Cover erstellen~Gestalten Sie ein Video- oder Stream-Cover und exportieren Sie es als PNG, ohne Bilder hochzuladen.`
  },
  ja: {
    ui: `クリエイターツール|1行に字幕を1つ入力します。空行は無視されます。|開始オフセット（秒）|字幕の表示秒数|字幕間の間隔（秒）|字幕数|映像ビットレート（kbps）|音声ビットレート（kbps）|上り速度の余裕（%）|配信時間（時間）|合計ビットレート|推奨アップロード速度|推定データ使用量|メインタイトル|補足テキスト|小さなラベル|キャンバス比率|背景画像|アクセントカラー|プレビュー`,
    tools: `字幕ファイルメーカー~行ごとの文字起こしから、ブラウザーでSRTまたはWebVTT字幕を作成してダウンロードします。
ライブ配信ビットレート計算~映像・音声ビットレートから必要な上り速度とデータ使用量を見積もります。
動画カバーメーカー~動画や配信のカバー画像をデザインし、画像をアップロードせずPNGで保存します。`
  },
  ko: {
    ui: `크리에이터 도구|한 줄에 자막 하나를 입력하세요. 빈 줄은 무시됩니다.|시작 오프셋(초)|자막 표시 시간(초)|자막 간격(초)|자막 수|영상 비트레이트(kbps)|오디오 비트레이트(kbps)|업로드 여유율(%)|방송 시간(시간)|총 비트레이트|권장 업로드 속도|예상 데이터 사용량|메인 제목|보조 문구|작은 라벨|캔버스 비율|배경 이미지|강조 색상|미리보기`,
    tools: `자막 파일 만들기~줄 단위 대본을 브라우저에서 다운로드 가능한 SRT 또는 WebVTT 자막으로 변환합니다.
라이브 방송 비트레이트 계산기~영상 및 오디오 비트레이트로 업로드 여유 속도와 데이터 사용량을 추정합니다.
영상 커버 만들기~영상이나 라이브 커버를 디자인하고 이미지를 업로드하지 않고 PNG로 내보냅니다.`
  },
  hi: {
    ui: `क्रिएटर टूल|हर पंक्ति में एक कैप्शन लिखें। खाली पंक्तियाँ अनदेखी होंगी।|शुरुआती अंतर (सेकंड)|प्रति कैप्शन सेकंड|कैप्शन के बीच अंतर (सेकंड)|कैप्शन|वीडियो बिटरेट (kbps)|ऑडियो बिटरेट (kbps)|अपलोड अतिरिक्त क्षमता (%)|स्ट्रीम अवधि (घंटे)|कुल बिटरेट|सुझाई गई अपलोड गति|अनुमानित डेटा उपयोग|मुख्य शीर्षक|सहायक टेक्स्ट|छोटा लेबल|कैनवास अनुपात|पृष्ठभूमि छवि|मुख्य रंग|पूर्वावलोकन`,
    tools: `सबटाइटल फ़ाइल निर्माता~पंक्ति-दर-पंक्ति ट्रांसक्रिप्ट को ब्राउज़र में डाउनलोड करने योग्य SRT या WebVTT सबटाइटल में बदलें।
लाइव स्ट्रीम बिटरेट कैलकुलेटर~वीडियो और ऑडियो बिटरेट से अपलोड अतिरिक्त गति और डेटा उपयोग का अनुमान लगाएँ।
वीडियो कवर निर्माता~वीडियो या लाइव कवर डिज़ाइन करें और छवि अपलोड किए बिना PNG निर्यात करें।`
  },
  ar: {
    ui: `أدوات صُنّاع المحتوى|اكتب سطرًا واحدًا لكل ترجمة. تُتجاهل الأسطر الفارغة.|إزاحة البداية (ثوانٍ)|ثوانٍ لكل ترجمة|الفاصل بين الترجمات (ثوانٍ)|الترجمات|معدل الفيديو (kbps)|معدل الصوت (kbps)|هامش سرعة الرفع (%)|مدة البث (ساعات)|معدل البت الإجمالي|سرعة الرفع المقترحة|استهلاك البيانات التقديري|العنوان الرئيسي|نص إضافي|وسم صغير|نسبة اللوحة|صورة الخلفية|لون التمييز|معاينة`,
    tools: `إنشاء ملف ترجمة~حوّل نصًا مُقسّمًا إلى أسطر إلى ملف ترجمة SRT أو WebVTT قابل للتنزيل داخل المتصفح.
حاسبة معدل البث المباشر~قدّر هامش سرعة الرفع واستهلاك البيانات وفق معدلَي الفيديو والصوت.
إنشاء غلاف فيديو~صمّم غلافًا للفيديو أو البث وصدّره بصيغة PNG دون رفع صورك.`
  },
  ur: {
    ui: `تخلیق کار ٹولز|ہر سطر میں ایک کیپشن لکھیں۔ خالی سطریں نظر انداز ہوں گی۔|آغاز کا وقفہ (سیکنڈ)|فی کیپشن سیکنڈ|کیپشن کے درمیان وقفہ (سیکنڈ)|کیپشنز|ویڈیو بٹریٹ (kbps)|آڈیو بٹریٹ (kbps)|اپ لوڈ اضافی گنجائش (%)|اسٹریم کا دورانیہ (گھنٹے)|کل بٹریٹ|تجویز کردہ اپ لوڈ رفتار|متوقع ڈیٹا استعمال|مرکزی عنوان|اضافی متن|چھوٹا لیبل|کینوس تناسب|پس منظر کی تصویر|نمایاں رنگ|پیش منظر`,
    tools: `سب ٹائٹل فائل بنائیں~لائن بہ لائن متن کو براؤزر میں ڈاؤن لوڈ کے قابل SRT یا WebVTT سب ٹائٹلز میں بدلیں۔
لائیو اسٹریم بٹریٹ کیلکولیٹر~ویڈیو اور آڈیو بٹریٹ سے اپ لوڈ کی اضافی رفتار اور ڈیٹا استعمال کا اندازہ لگائیں۔
ویڈیو کور بنائیں~ویڈیو یا لائیو اسٹریم کور ڈیزائن کریں اور تصویر اپ لوڈ کیے بغیر PNG میں محفوظ کریں۔`
  },
  bn: {
    ui: `ক্রিয়েটর টুল|প্রতি লাইনে একটি ক্যাপশন লিখুন। ফাঁকা লাইন উপেক্ষা করা হবে।|শুরুর ব্যবধান (সেকেন্ড)|প্রতি ক্যাপশনের সেকেন্ড|ক্যাপশনের মধ্যবর্তী বিরতি (সেকেন্ড)|ক্যাপশন|ভিডিও বিটরেট (kbps)|অডিও বিটরেট (kbps)|আপলোড অতিরিক্ত ক্ষমতা (%)|স্ট্রিমের সময় (ঘণ্টা)|মোট বিটরেট|প্রস্তাবিত আপলোড গতি|আনুমানিক ডেটা ব্যবহার|মূল শিরোনাম|সহায়ক লেখা|ছোট লেবেল|ক্যানভাস অনুপাত|পটভূমির ছবি|অ্যাকসেন্ট রং|প্রিভিউ`,
    tools: `সাবটাইটেল ফাইল নির্মাতা~লাইন ধরে লেখা ট্রান্সক্রিপ্ট থেকে ব্রাউজারে ডাউনলোডযোগ্য SRT বা WebVTT সাবটাইটেল তৈরি করুন।
লাইভ স্ট্রিম বিটরেট ক্যালকুলেটর~ভিডিও ও অডিও বিটরেট অনুযায়ী আপলোড গতি ও ডেটা ব্যবহারের হিসাব করুন।
ভিডিও কভার নির্মাতা~ভিডিও বা লাইভ কভার ডিজাইন করে ছবি আপলোড না করেই PNG হিসেবে রপ্তানি করুন।`
  },
  id: {
    ui: `Alat kreator|Tulis satu teks takarir per baris. Baris kosong diabaikan.|Jeda awal (detik)|Detik per takarir|Jarak antar takarir (detik)|Takarir|Bitrate video (kbps)|Bitrate audio (kbps)|Cadangan kecepatan unggah (%)|Durasi streaming (jam)|Bitrate total|Kecepatan unggah yang disarankan|Perkiraan penggunaan data|Judul utama|Teks pendukung|Label kecil|Rasio kanvas|Gambar latar|Warna aksen|Pratinjau`,
    tools: `Pembuat file subtitle~Ubah transkrip per baris menjadi subtitle SRT atau WebVTT yang dapat diunduh langsung di browser.
Kalkulator bitrate siaran langsung~Perkirakan cadangan kecepatan unggah dan penggunaan data dari bitrate video dan audio.
Pembuat sampul video~Desain sampul video atau siaran langsung dan ekspor sebagai PNG tanpa mengunggah gambar.`
  },
  it: {
    ui: `Strumenti per creator|Inserisci un sottotitolo per riga. Le righe vuote vengono ignorate.|Scostamento iniziale (secondi)|Secondi per sottotitolo|Intervallo tra sottotitoli (secondi)|Sottotitoli|Bitrate video (kbps)|Bitrate audio (kbps)|Margine di upload (%)|Durata della diretta (ore)|Bitrate totale|Velocità di upload consigliata|Consumo dati stimato|Titolo principale|Testo di supporto|Etichetta piccola|Formato della tela|Immagine di sfondo|Colore accento|Anteprima`,
    tools: `Creatore di file sottotitoli~Trasforma una trascrizione riga per riga in sottotitoli SRT o WebVTT da scaricare nel browser.
Calcolatore bitrate per dirette~Stima il margine di upload e il consumo dati in base ai bitrate video e audio.
Creatore copertine video~Crea una copertina per video o dirette ed esportala in PNG senza caricare immagini.`
  },
  nl: {
    ui: `Creatortools|Plaats één ondertitel per regel. Lege regels worden genegeerd.|Startverschuiving (seconden)|Seconden per ondertitel|Tussenruimte (seconden)|Ondertitels|Videobitrate (kbps)|Audiobitrate (kbps)|Uploadreserve (%)|Streamduur (uur)|Totale bitrate|Aanbevolen uploadsnelheid|Geschat dataverbruik|Hoofdtitel|Ondersteunende tekst|Klein label|Canvasverhouding|Achtergrondafbeelding|Accentkleur|Voorbeeld`,
    tools: `Ondertitelbestand maken~Zet een transcript per regel in de browser om naar downloadbare SRT- of WebVTT-ondertitels.
Bitratecalculator voor livestreams~Schat uploadreserve en dataverbruik op basis van video- en audiobitrates.
Videocovermaker~Ontwerp een cover voor video of livestream en exporteer als PNG zonder afbeeldingen te uploaden.`
  },
  pl: {
    ui: `Narzędzia twórcy|Wpisz jeden napis w każdym wierszu. Puste wiersze są pomijane.|Przesunięcie początkowe (sekundy)|Sekundy na napis|Odstęp między napisami (sekundy)|Napisy|Bitrate wideo (kbps)|Bitrate audio (kbps)|Zapas wysyłania (%)|Czas transmisji (godziny)|Łączny bitrate|Zalecana prędkość wysyłania|Szacowane zużycie danych|Tytuł główny|Tekst dodatkowy|Mała etykieta|Proporcje płótna|Obraz tła|Kolor akcentu|Podgląd`,
    tools: `Generator plików napisów~Zamień transkrypcję w osobnych wierszach na plik SRT lub WebVTT do pobrania w przeglądarce.
Kalkulator bitrate transmisji na żywo~Oszacuj zapas łącza wysyłającego i zużycie danych na podstawie bitrate'u audio i wideo.
Tworzenie okładki wideo~Zaprojektuj okładkę filmu lub transmisji i wyeksportuj PNG bez przesyłania obrazów.`
  },
  ru: {
    ui: `Инструменты автора|Введите одну строку субтитров на каждой строке. Пустые строки игнорируются.|Смещение начала (сек.)|Секунд на строку|Интервал между строками (сек.)|Субтитры|Битрейт видео (кбит/с)|Битрейт аудио (кбит/с)|Запас скорости отдачи (%)|Длительность эфира (часы)|Общий битрейт|Рекомендуемая скорость отдачи|Расход трафика|Основной заголовок|Дополнительный текст|Небольшая метка|Формат холста|Фоновое изображение|Акцентный цвет|Предпросмотр`,
    tools: `Создание файла субтитров~Преобразуйте построчную расшифровку в файл SRT или WebVTT прямо в браузере.
Калькулятор битрейта трансляции~Оцените запас исходящей скорости и расход трафика по битрейту видео и аудио.
Создание обложки видео~Создайте обложку видео или эфира и экспортируйте PNG без загрузки изображений.`
  },
  th: {
    ui: `เครื่องมือครีเอเตอร์|พิมพ์คำบรรยายหนึ่งรายการต่อบรรทัด ระบบจะข้ามบรรทัดว่าง|เวลาเริ่มต้น (วินาที)|วินาทีต่อคำบรรยาย|ช่วงห่างระหว่างคำบรรยาย (วินาที)|คำบรรยาย|บิตเรตวิดีโอ (kbps)|บิตเรตเสียง (kbps)|เผื่อความเร็วอัปโหลด (%)|ระยะเวลาสตรีม (ชั่วโมง)|บิตเรตรวม|ความเร็วอัปโหลดที่แนะนำ|ปริมาณข้อมูลโดยประมาณ|หัวข้อหลัก|ข้อความเสริม|ป้ายกำกับเล็ก|สัดส่วนพื้นที่|ภาพพื้นหลัง|สีเน้น|ตัวอย่าง`,
    tools: `สร้างไฟล์คำบรรยาย~เปลี่ยนบทถอดเสียงทีละบรรทัดเป็นไฟล์ SRT หรือ WebVTT ที่ดาวน์โหลดได้ในเบราว์เซอร์
เครื่องคำนวณบิตเรตไลฟ์สตรีม~คำนวณความเร็วอัปโหลดสำรองและปริมาณข้อมูลจากบิตเรตวิดีโอและเสียง
สร้างปกวิดีโอ~ออกแบบปกวิดีโอหรือไลฟ์และส่งออกเป็น PNG โดยไม่ต้องอัปโหลดภาพ`
  },
  tr: {
    ui: `İçerik üretici araçları|Her satıra bir altyazı yazın. Boş satırlar yok sayılır.|Başlangıç kaydırması (saniye)|Altyazı başına saniye|Altyazılar arası boşluk (saniye)|Altyazılar|Video bit hızı (kbps)|Ses bit hızı (kbps)|Yükleme payı (%)|Yayın süresi (saat)|Toplam bit hızı|Önerilen yükleme hızı|Tahmini veri kullanımı|Ana başlık|Destek metni|Küçük etiket|Tuval oranı|Arka plan görseli|Vurgu rengi|Önizleme`,
    tools: `Altyazı dosyası oluşturucu~Satır satır bir dökümü tarayıcıda indirilebilir SRT veya WebVTT altyazılarına dönüştürün.
Canlı yayın bit hızı hesaplayıcı~Video ve ses bit hızlarına göre yükleme payını ve veri kullanımını tahmin edin.
Video kapak oluşturucu~Video veya yayın kapağı tasarlayın ve görselleri yüklemeden PNG olarak dışa aktarın.`
  },
  uk: {
    ui: `Інструменти автора|Вводьте один рядок субтитрів у кожному рядку. Порожні рядки ігноруються.|Зсув початку (секунди)|Секунд на субтитр|Проміжок між субтитрами (секунди)|Субтитри|Бітрейт відео (кбіт/с)|Бітрейт аудіо (кбіт/с)|Запас швидкості передавання (%)|Тривалість трансляції (години)|Загальний бітрейт|Рекомендована швидкість передавання|Орієнтовне використання даних|Основний заголовок|Додатковий текст|Мала мітка|Співвідношення полотна|Фонове зображення|Акцентний колір|Перегляд`,
    tools: `Створення файлу субтитрів~Перетворіть посторінкову розшифровку на файл SRT або WebVTT для завантаження у браузері.
Калькулятор бітрейту трансляції~Оцініть запас швидкості передавання й використання даних за бітрейтом відео та аудіо.
Створення обкладинки відео~Створіть обкладинку відео або трансляції та експортуйте PNG без завантаження зображень.`
  },
  vi: {
    ui: `Công cụ cho nhà sáng tạo|Mỗi dòng nhập một phụ đề. Dòng trống sẽ được bỏ qua.|Độ lệch bắt đầu (giây)|Số giây mỗi phụ đề|Khoảng cách giữa phụ đề (giây)|Phụ đề|Bitrate video (kbps)|Bitrate âm thanh (kbps)|Dự phòng tốc độ tải lên (%)|Thời lượng phát (giờ)|Tổng bitrate|Tốc độ tải lên đề xuất|Ước tính dữ liệu sử dụng|Tiêu đề chính|Văn bản bổ sung|Nhãn nhỏ|Tỷ lệ khung hình|Ảnh nền|Màu nhấn|Xem trước`,
    tools: `Tạo tệp phụ đề~Chuyển bản chép lời theo từng dòng thành tệp SRT hoặc WebVTT có thể tải xuống ngay trong trình duyệt.
Máy tính bitrate livestream~Ước tính tốc độ tải lên dự phòng và dữ liệu sử dụng dựa trên bitrate video và âm thanh.
Tạo ảnh bìa video~Thiết kế ảnh bìa video hoặc livestream và xuất PNG mà không cần tải ảnh lên.`
  }
};

export const creatorCopy = Object.fromEntries(Object.entries(rows).map(([code, row]) => {
  const values = row.ui.split("|");
  const toolRows = row.tools.split("\n").map((line) => line.split("~"));
  if (values.length !== keys.length || toolRows.length !== 3 || toolRows.some((tool) => tool.length !== 2)) {
    throw new Error(`Invalid creator copy for ${code}`);
  }
  return [code, {
    ui: Object.fromEntries(keys.map((key, index) => [key, values[index]])),
    tools: Object.fromEntries([
      "subtitle-maker", "streaming-bitrate-calculator", "video-cover-maker"
    ].map((slug, index) => {
      const [title, description] = toolRows[index];
      return [slug, { title, description, intro: description }];
    }))
  }];
}));
