import { supportedLocales } from "../locales.js";

const keys = [
  "title", "description", "daily", "campaign", "stage", "tilesLeft", "tray",
  "matchHint", "stageClear", "nextStage", "retry", "challenge", "shareDaily"
];

const rows = {
  en: `Stacklock: Daily Tile Match|Uncover layered tiles, match triplets, and clear a daily puzzle with a seven-slot tray. Play today's shared puzzle or climb an escalating campaign.|Daily challenge|Campaign|Stage|Tiles left|Tray|Match three identical tiles. Keep the seven-slot tray from filling.|Stage cleared|Next stage|Try again|Challenge a friend|I cleared today's Stacklock puzzle. Can you beat my run?`,
  "zh-CN": `叠锁：每日三消闯关|揭开叠层图块，将三枚相同图块配成一组，在七格托盘限制下清空每日关卡。也可挑战逐步升压的闯关模式。|每日挑战|闯关模式|关卡|剩余图块|托盘|选中三枚相同图块即可消除；别让七格托盘装满。|关卡通过|下一关|再试一次|挑战好友|我通关了今天的叠锁挑战，你能打破我的记录吗？`,
  "zh-TW": `疊鎖：每日三消闖關|揭開疊層方塊，將三枚相同方塊配成一組，在七格托盤限制下清空每日關卡。也可挑戰逐步升壓的闖關模式。|每日挑戰|闖關模式|關卡|剩餘方塊|托盤|選取三枚相同方塊即可消除；別讓七格托盤裝滿。|關卡通過|下一關|再試一次|挑戰好友|我通關了今天的疊鎖挑戰，你能打破我的紀錄嗎？`,
  es: `Stacklock: puzzle diario de fichas|Descubre fichas en capas, reúne tríos y supera el reto diario con una bandeja de siete espacios. Juega el desafío compartido de hoy o avanza en una campaña cada vez más difícil.|Reto diario|Campaña|Nivel|Fichas restantes|Bandeja|Combina tres fichas iguales. Evita llenar la bandeja de siete espacios.|Nivel superado|Siguiente nivel|Intentar de nuevo|Desafiar a un amigo|Superé el Stacklock de hoy. ¿Puedes mejorar mi partida?`,
  "pt-BR": `Stacklock: desafio diário de peças|Revele peças em camadas, forme trios e vença o desafio diário com uma bandeja de sete espaços. Jogue o desafio compartilhado de hoje ou avance em uma campanha cada vez mais difícil.|Desafio diário|Campanha|Fase|Peças restantes|Bandeja|Combine três peças iguais. Não deixe a bandeja de sete espaços encher.|Fase concluída|Próxima fase|Tentar novamente|Desafiar um amigo|Venci o Stacklock de hoje. Você consegue superar minha partida?`,
  fr: `Stacklock : puzzle quotidien de tuiles|Révélez les tuiles superposées, formez des trios et terminez le défi quotidien avec un plateau de sept cases. Jouez au défi commun du jour ou progressez dans une campagne de plus en plus difficile.|Défi quotidien|Campagne|Niveau|Tuiles restantes|Plateau|Associez trois tuiles identiques. Ne remplissez pas le plateau de sept cases.|Niveau terminé|Niveau suivant|Réessayer|Défier un ami|J’ai terminé le Stacklock du jour. Peux-tu faire mieux ?`,
  de: `Stacklock: tägliches Kachelrätsel|Decke gestapelte Kacheln auf, bilde Dreiergruppen und löse das Tagesrätsel mit einem Fach für sieben Kacheln. Spiele das gemeinsame Tagesrätsel oder meistere eine immer schwierigere Kampagne.|Tagesrätsel|Kampagne|Level|Kacheln übrig|Ablage|Kombiniere drei gleiche Kacheln. Fülle nicht alle sieben Ablageplätze.|Level geschafft|Nächstes Level|Erneut versuchen|Freund herausfordern|Ich habe Stacklock heute geschafft. Kannst du meinen Lauf schlagen?`,
  ja: `Stacklock：毎日のタイルパズル|重なったタイルをめくり、同じ絵柄を3枚そろえて、7枠のトレイを使い切る前に今日のパズルをクリアしよう。全員共通の日替わり問題か、難しくなるキャンペーンに挑戦。|デイリーチャレンジ|キャンペーン|ステージ|残りタイル|トレイ|同じタイルを3枚そろえて消そう。7枠のトレイをいっぱいにしないで。|ステージクリア|次のステージ|もう一度|友だちに挑戦|今日のStacklockをクリアしたよ。記録を超えられる？`,
  ko: `Stacklock: 오늘의 타일 퍼즐|겹친 타일을 열고 같은 타일 세 개를 맞춰 7칸 트레이가 차기 전에 오늘의 퍼즐을 완료하세요. 모두가 함께 푸는 오늘의 도전이나 점점 어려워지는 캠페인에 도전하세요.|오늘의 도전|캠페인|스테이지|남은 타일|트레이|같은 타일 세 개를 맞추세요. 7칸 트레이를 가득 채우지 마세요.|스테이지 완료|다음 스테이지|다시 도전|친구에게 도전|오늘의 Stacklock을 깼어요. 제 기록을 넘을 수 있나요?`,
  hi: `Stacklock: रोज़ की टाइल पहेली|परतों वाली टाइलें खोलें, एक जैसी तीन टाइलें मिलाएँ और सात खाने वाली ट्रे भरने से पहले आज की पहेली पूरी करें। आज की साझा चुनौती खेलें या बढ़ती कठिनाई वाले अभियान में आगे बढ़ें।|रोज़ की चुनौती|अभियान|चरण|बाकी टाइलें|ट्रे|एक जैसी तीन टाइलें मिलाएँ। सात खानों वाली ट्रे को भरने से बचें।|चरण पूरा|अगला चरण|फिर कोशिश करें|दोस्त को चुनौती दें|मैंने आज का Stacklock पूरा किया। क्या आप मेरा रिकॉर्ड तोड़ सकते हैं?`,
  ar: `Stacklock: لغز القطع اليومي|اكشف القطع المتراكبة وطابق ثلاث قطع متشابهة لإكمال لغز اليوم قبل امتلاء الصينية ذات الخانات السبع. العب تحدي اليوم المشترك أو تقدم في حملة تزداد صعوبة.|تحدي اليوم|الحملة|المرحلة|القطع المتبقية|الصينية|طابق ثلاث قطع متطابقة. لا تملأ الخانات السبع في الصينية.|اكتملت المرحلة|المرحلة التالية|حاول مجدداً|تحدَّ صديقاً|أنهيت تحدي Stacklock اليوم. هل تستطيع تحطيم نتيجتي؟`,
  ur: `Stacklock: روزانہ ٹائل پہیلی|تہہ در تہہ ٹائلیں کھولیں، ایک جیسی تین ٹائلیں ملائیں اور سات خانوں والی ٹرے بھرنے سے پہلے آج کی پہیلی مکمل کریں۔ آج کا مشترکہ چیلنج کھیلیں یا بڑھتی مشکل والی مہم میں آگے بڑھیں۔|روزانہ چیلنج|مہم|مرحلہ|باقی ٹائلیں|ٹرے|ایک جیسی تین ٹائلیں ملائیں۔ سات خانوں والی ٹرے کو بھرنے سے بچیں۔|مرحلہ مکمل|اگلا مرحلہ|دوبارہ کوشش|دوست کو چیلنج کریں|میں نے آج کا Stacklock مکمل کیا۔ کیا آپ میرا ریکارڈ توڑ سکتے ہیں؟`,
  bn: `Stacklock: প্রতিদিনের টাইল ধাঁধা|স্তর করা টাইল খুলুন, একই তিনটি টাইল মেলান এবং সাত ঘরের ট্রে ভরে যাওয়ার আগে আজকের ধাঁধা শেষ করুন। সবার জন্য একই দৈনিক চ্যালেঞ্জ খেলুন বা ক্রমশ কঠিন অভিযানে এগিয়ে যান।|দৈনিক চ্যালেঞ্জ|অভিযান|ধাপ|বাকি টাইল|ট্রে|একই তিনটি টাইল মেলান। সাত ঘরের ট্রে ভরে যেতে দেবেন না।|ধাপ সম্পন্ন|পরের ধাপ|আবার চেষ্টা|বন্ধুকে চ্যালেঞ্জ|আজকের Stacklock শেষ করেছি। আমার রেকর্ড ভাঙতে পারবে?`,
  id: `Stacklock: puzzle ubin harian|Buka ubin bertumpuk, cocokkan tiga ubin yang sama, dan selesaikan puzzle harian sebelum baki tujuh slot penuh. Mainkan tantangan bersama hari ini atau lanjutkan kampanye yang makin sulit.|Tantangan harian|Kampanye|Tahap|Ubin tersisa|Baki|Cocokkan tiga ubin yang sama. Jangan biarkan baki tujuh slot penuh.|Tahap selesai|Tahap berikutnya|Coba lagi|Tantang teman|Aku menuntaskan Stacklock hari ini. Bisa kalahkan rekorku?`,
  it: `Stacklock: rompicapo giornaliero|Scopri le tessere sovrapposte, abbina gruppi di tre e completa il rompicapo del giorno prima di riempire il vassoio da sette spazi. Gioca la sfida comune di oggi o affronta una campagna sempre più difficile.|Sfida quotidiana|Campagna|Livello|Tessere rimaste|Vassoio|Abbina tre tessere uguali. Non riempire il vassoio da sette spazi.|Livello completato|Livello successivo|Riprova|Sfida un amico|Ho completato Stacklock oggi. Riesci a battere la mia partita?`,
  nl: `Stacklock: dagelijkse tegelpuzzel|Onthul gestapelde tegels, vorm drietallen en voltooi de dagelijkse puzzel voordat het vak met zeven plekken vol is. Speel de gezamenlijke uitdaging van vandaag of speel een steeds moeilijkere campagne.|Dagelijkse uitdaging|Campagne|Level|Tegels over|Vak|Combineer drie dezelfde tegels. Maak het vak met zeven plekken niet vol.|Level voltooid|Volgend level|Opnieuw proberen|Daag een vriend uit|Ik heb Stacklock vandaag gehaald. Kun jij mijn run verbeteren?`,
  pl: `Stacklock: codzienna łamigłówka|Odkrywaj ułożone warstwami kafelki, łącz trójki i ukończ codzienną łamigłówkę, zanim zapełni się siedmiomiejscowa tacka. Zagraj we wspólne wyzwanie dnia lub przechodź coraz trudniejszą kampanię.|Codzienne wyzwanie|Kampania|Poziom|Pozostałe kafelki|Tacka|Połącz trzy identyczne kafelki. Nie zapełnij tacki z siedmioma miejscami.|Poziom ukończony|Następny poziom|Spróbuj ponownie|Rzuć wyzwanie znajomemu|Ukończyłem dzisiejszy Stacklock. Dasz radę pobić mój wynik?`,
  ru: `Stacklock: ежедневная головоломка|Открывайте плитки слоями, собирайте тройки и проходите ежедневную головоломку, пока не заполнится лоток на семь ячеек. Играйте в общее испытание дня или продвигайтесь по усложняющейся кампании.|Задание дня|Кампания|Уровень|Осталось плиток|Лоток|Соберите три одинаковые плитки. Не заполняйте все семь ячеек лотка.|Уровень пройден|Следующий уровень|Попробовать снова|Бросить вызов другу|Я прошёл сегодняшний Stacklock. Сможешь побить мой результат?`,
  th: `Stacklock: ปริศนาไทล์ประจำวัน|เปิดไทล์ที่ซ้อนกัน จับคู่ไทล์เหมือนกันสามชิ้น และผ่านด่านประจำวันก่อนถาดเจ็ดช่องจะเต็ม เล่นโจทย์ประจำวันเดียวกันกับทุกคนหรือไต่แคมเปญที่ยากขึ้นเรื่อย ๆ|ความท้าทายประจำวัน|แคมเปญ|ด่าน|ไทล์ที่เหลือ|ถาด|จับคู่ไทล์เหมือนกันสามชิ้น อย่าปล่อยให้ถาดเจ็ดช่องเต็ม|ผ่านด่าน|ด่านถัดไป|ลองอีกครั้ง|ท้าเพื่อน|ฉันผ่าน Stacklock วันนี้แล้ว คุณทำคะแนนดีกว่าได้ไหม`,
  tr: `Stacklock: Günlük Taş Bulmacası|Katmanlı taşları aç, aynı üç taşı eşleştir ve yedi yuvalı tepsi dolmadan günlük bulmacayı bitir. Herkesle aynı günlük mücadeleyi oyna veya giderek zorlaşan kampanyada ilerle.|Günlük mücadele|Kampanya|Bölüm|Kalan taş|Tepsi|Aynı üç taşı eşleştir. Yedi yuvalı tepsiyi doldurma.|Bölüm tamamlandı|Sonraki bölüm|Tekrar dene|Arkadaşına meydan oku|Bugünkü Stacklock'u tamamladım. Rekorumu geçebilir misin?`,
  uk: `Stacklock: щоденна головоломка|Відкривайте плитки шарами, збирайте трійки й проходьте щоденну головоломку, поки не заповнилася таця на сім комірок. Грайте у спільне випробування дня або просувайтеся кампанією, що стає складнішою.|Щоденне випробування|Кампанія|Рівень|Залишилося плиток|Таця|Зберіть три однакові плитки. Не заповнюйте всі сім комірок таці.|Рівень пройдено|Наступний рівень|Спробувати знову|Кинути виклик другу|Я пройшов сьогоднішній Stacklock. Зможеш побити мій результат?`,
  vi: `Stacklock: câu đố ô gạch hằng ngày|Mở các ô xếp lớp, ghép ba ô giống nhau và hoàn thành câu đố hôm nay trước khi khay bảy ô đầy. Chơi thử thách chung trong ngày hoặc chinh phục chiến dịch ngày càng khó.|Thử thách hằng ngày|Chiến dịch|Màn|Ô còn lại|Khay|Ghép ba ô giống nhau. Đừng để khay bảy ô đầy.|Qua màn|Màn tiếp theo|Thử lại|Thách đấu bạn bè|Tôi đã qua Stacklock hôm nay. Bạn có thể vượt thành tích của tôi không?`
};

function buildCopy(code, row) {
  const values = row.split("|");
  if (values.length !== keys.length) {
    throw new Error(`${code}: expected ${keys.length} Stacklock strings, received ${values.length}`);
  }
  return Object.fromEntries(keys.map((key, index) => [key, values[index]]));
}

const gameplayKeys = [
  "tapTile", "matchThree", "clearBoard", "undo", "hint", "hintUsed", "warning", "stars", "progress"
];

const followGlowCopy = {
  en: "Follow the glow: tap a top treasure.",
  "zh-CN": "跟着发光牌，点顶层宝物。",
  "zh-TW": "跟著發光牌，點選頂層寶物。",
  es: "Sigue el brillo y toca una ficha superior.",
  "pt-BR": "Siga o brilho e toque uma peça do topo.",
  fr: "Suivez la lueur et touchez une tuile visible.",
  de: "Folge dem Leuchten und tippe auf eine sichtbare Kachel.",
  ja: "光るタイルに従って、一番上をタップ。",
  ko: "빛나는 타일을 따라 맨 위 타일을 누르세요.",
  hi: "चमकती टाइल देखें और ऊपर की टाइल चुनें।",
  ar: "اتبع اللمعان واضغط على قطعة ظاهرة.",
  ur: "چمکتی ٹائل دیکھ کر اوپر والی ٹائل چنیں۔",
  bn: "আলো জ্বলা টাইল দেখে ওপরের টাইলটি বেছে নিন।",
  id: "Ikuti cahaya dan pilih ubin paling atas.",
  it: "Segui il bagliore e tocca una tessera visibile.",
  nl: "Volg de gloed en tik op een zichtbare tegel.",
  pl: "Podążaj za blaskiem i wybierz widoczny kafelek.",
  ru: "Следуйте за свечением и выберите верхнюю плитку.",
  th: "แตะไทล์ด้านบนที่กำลังเรืองแสง",
  tr: "Parlayan taşı izle ve en üstteki taşa dokun.",
  uk: "Слідуйте за сяйвом і виберіть верхню плитку.",
  vi: "Theo ánh sáng và chọn ô ở trên cùng."
};

const gameplayRows = {
  en: `Pick a top treasure|Match 3 alike|Clear the island|Undo one pick|Hint|Tap the glowing treasure.|Almost full! Match a trio or undo your last pick.|Stars|Island journey`,
  "zh-CN": `点一枚顶层宝物|三枚相同即可消除|清空整座海岛|撤回一步|提示|点亮的宝物就是提示。|托盘快满了！凑成三消，或撤回上一步。|星星|海岛旅程`,
  "zh-TW": `點選頂層寶物|三枚相同即可消除|清空整座海島|復原一步|提示|發光的寶物就是提示。|托盤快滿了！湊成三消，或復原上一步。|星星|海島旅程`,
  es: `Elige un tesoro superior|Junta 3 iguales|Limpia la isla|Deshaz una selección|Pista|Toca el tesoro iluminado.|¡Casi llena! Forma un trío o deshaz tu último toque.|Estrellas|Ruta isleña`,
  "pt-BR": `Escolha um tesouro do topo|Junte 3 iguais|Limpe a ilha|Desfaça uma escolha|Dica|Toque no tesouro iluminado.|Quase cheia! Forme um trio ou desfaça a última escolha.|Estrelas|Jornada pelas ilhas`,
  fr: `Choisissez un trésor visible|Associez-en 3 identiques|Videz l’île|Annuler un choix|Indice|Touchez le trésor lumineux.|Presque plein ! Formez un trio ou annulez votre dernier choix.|Étoiles|Voyage des îles`,
  de: `Wähle einen sichtbaren Schatz|Drei gleiche verbinden|Räume die Insel leer|Zug rückgängig|Tipp|Tippe auf den leuchtenden Schatz.|Fast voll! Bilde ein Trio oder mache deinen letzten Zug rückgängig.|Sterne|Inselreise`,
  ja: `一番上のお宝を選ぶ|同じ絵柄を3つそろえる|島のお宝を全部集める|1手戻す|ヒント|光るお宝をタップ。|もうすぐ満杯！3つそろえるか、直前の手を戻そう。|星|島めぐり`,
  ko: `맨 위 보물 고르기|같은 보물 3개 맞추기|섬의 보물 모두 모으기|한 수 되돌리기|힌트|빛나는 보물을 누르세요.|곧 가득 차요! 세 개를 맞추거나 직전 선택을 되돌리세요.|별|섬 여행`,
  hi: `ऊपर का खज़ाना चुनें|एक जैसे 3 मिलाएँ|द्वीप खाली करें|एक चाल वापस लें|संकेत|चमकते खज़ाने को चुनें।|ट्रे भरने वाली है! तीन मिलाएँ या पिछली चाल वापस लें।|सितारे|द्वीप यात्रा`,
  ar: `اختر كنزاً ظاهراً|طابق 3 متشابهة|أفرغ الجزيرة|تراجع عن اختيار|تلميح|اضغط على الكنز المتوهج.|الصينية قاربت الامتلاء! طابق ثلاثة أو تراجع عن اختيارك الأخير.|نجوم|رحلة الجزر`,
  ur: `اوپر کا خزانہ چنیں|ایک جیسی 3 ملائیں|جزیرہ صاف کریں|ایک چال واپس لیں|اشارہ|چمکتے خزانے کو چنیں۔|ٹرے بھرنے والی ہے! تین ملائیں یا پچھلی چال واپس لیں۔|ستارے|جزیرے کا سفر`,
  bn: `উপরের ধন বেছে নিন|একই ৩টি মেলান|দ্বীপ খালি করুন|এক চাল ফিরিয়ে নিন|ইঙ্গিত|জ্বলজ্বলে ধনে চাপ দিন।|ট্রে প্রায় ভরে গেছে! তিনটি মেলান বা শেষ চাল ফিরিয়ে নিন।|তারা|দ্বীপযাত্রা`,
  id: `Pilih harta paling atas|Cocokkan 3 yang sama|Kosongkan pulau|Batalkan satu pilihan|Petunjuk|Ketuk harta yang menyala.|Hampir penuh! Cocokkan tiga atau batalkan pilihan terakhir.|Bintang|Jelajah pulau`,
  it: `Scegli un tesoro visibile|Abbina 3 tessere uguali|Svuota l’isola|Annulla una scelta|Suggerimento|Tocca il tesoro luminoso.|Quasi pieno! Forma un trio o annulla l’ultima scelta.|Stelle|Viaggio tra le isole`,
  nl: `Kies een zichtbare schat|Combineer 3 dezelfde|Maak het eiland leeg|Zet één zet terug|Hint|Tik op de oplichtende schat.|Bijna vol! Maak een trio of zet je laatste zet terug.|Sterren|Eilandreis`,
  pl: `Wybierz widoczny skarb|Połącz 3 takie same|Oczyść wyspę|Cofnij jeden ruch|Podpowiedź|Kliknij podświetlony skarb.|Prawie pełno! Ułóż trójkę lub cofnij ostatni ruch.|Gwiazdki|Podróż po wyspach`,
  ru: `Выберите верхнее сокровище|Соберите 3 одинаковых|Очистите остров|Отменить ход|Подсказка|Нажмите на подсвеченное сокровище.|Лоток почти полон! Соберите тройку или отмените последний ход.|Звёзды|Путешествие по островам`,
  th: `เลือกสมบัติชิ้นบนสุด|จับคู่ของเหมือนกัน 3 ชิ้น|เก็บของให้หมดเกาะ|ย้อนกลับหนึ่งครั้ง|คำใบ้|แตะสมบัติที่เรืองแสง|ถาดใกล้เต็มแล้ว! จับคู่สามชิ้นหรือย้อนกลับการเลือกก่อนหน้า|ดาว|เดินทางข้ามเกาะ`,
  tr: `Üstteki hazineyi seç|Aynı 3 taneyi eşleştir|Adayı temizle|Bir hamleyi geri al|İpucu|Parlayan hazineye dokun.|Tepsi dolmak üzere! Üçlü eşleştir veya son hamleni geri al.|Yıldız|Ada yolculuğu`,
  uk: `Виберіть верхній скарб|Зберіть 3 однакові|Очистіть острів|Скасувати хід|Підказка|Натисніть на підсвічений скарб.|Лоток майже повний! Зберіть трійку або скасуйте останній хід.|Зірки|Подорож островами`,
  vi: `Chọn kho báu trên cùng|Ghép 3 món giống nhau|Dọn sạch hòn đảo|Hoàn tác một lượt|Gợi ý|Chạm vào kho báu đang phát sáng.|Khay sắp đầy! Ghép bộ ba hoặc hoàn tác lượt vừa rồi.|Sao|Hành trình qua đảo`
};

const starGoals = {
  en: "★★★: basket ≤3 · ★★: ≤5",
  "zh-CN": "三星：托盘≤3格 · 二星：≤5格",
  "zh-TW": "三星：托盤≤3格 · 二星：≤5格",
  es: "★★★: bandeja ≤3 · ★★: ≤5",
  "pt-BR": "★★★: bandeja ≤3 · ★★: ≤5",
  fr: "★★★ : plateau ≤3 · ★★ : ≤5",
  de: "★★★: Ablage ≤3 · ★★: ≤5",
  ja: "★★★：トレイ3枚以下 · ★★：5枚以下",
  ko: "★★★: 트레이 3칸 이하 · ★★: 5칸 이하",
  hi: "★★★: ट्रे ≤3 · ★★: ≤5",
  ar: "★★★: الصينية ≤3 · ★★: ≤5",
  ur: "★★★: ٹرے ≤3 · ★★: ≤5",
  bn: "★★★: ট্রে ≤৩ · ★★: ≤৫",
  id: "★★★: baki ≤3 · ★★: ≤5",
  it: "★★★: vassoio ≤3 · ★★: ≤5",
  nl: "★★★: vak ≤3 · ★★: ≤5",
  pl: "★★★: tacka ≤3 · ★★: ≤5",
  ru: "★★★: лоток ≤3 · ★★: ≤5",
  th: "★★★: ถาดไม่เกิน 3 · ★★: ไม่เกิน 5",
  tr: "★★★: tepsi ≤3 · ★★: ≤5",
  uk: "★★★: таця ≤3 · ★★: ≤5",
  vi: "★★★: khay ≤3 · ★★: ≤5"
};

const titles = {
  en: "Tidebound Treasures: Tile Match",
  "zh-CN": "潮汐宝藏：三消闯关",
  "zh-TW": "潮汐寶藏：三消闖關",
  es: "Tesoros de marea: combina fichas",
  "pt-BR": "Tesouros da maré: combine peças",
  fr: "Trésors des marées : jeu de tuiles",
  de: "Gezeitenschätze: Kachelspiel",
  ja: "潮の宝探し：タイルマッチ",
  ko: "바다 보물 타일 매치",
  hi: "ज्वारीय खज़ाना: टाइल मिलान",
  ar: "كنوز المد والجزر: مطابقة البلاط",
  ur: "مدوجزر کے خزانے: ٹائل میچ",
  bn: "জোয়ারের ধন: টাইল মিল",
  id: "Harta Pasang: Cocokkan Ubin",
  it: "Tesori di marea: abbina le tessere",
  nl: "Getijdenschatten: tegelmatch",
  pl: "Skarby przypływu: dopasuj kafelki",
  ru: "Сокровища прилива: собери плитки",
  th: "ขุมทรัพย์คลื่นทะเล: จับคู่ไทล์",
  tr: "Gelgit Hazineleri: Taş Eşleştirme",
  uk: "Скарби припливу: збери плитки",
  vi: "Kho báu thủy triều: Ghép ô"
};

const descriptions = {
  en: "Clear 12 island stages by uncovering layered treasures and matching triplets before your seven-slot basket fills. Challenge the same daily puzzle as everyone else.",
  "zh-CN": "沿海岛地图逐关闯关，揭开叠层宝物，凑齐三枚相同宝物消除；七格托盘装满前清空牌面。也可挑战每日同题。",
  "zh-TW": "沿著海島地圖逐關闖關，揭開疊層寶物，湊齊三枚相同寶物消除；七格托盤裝滿前清空牌面。也可挑戰每日同題。",
  es: "Supera 12 islas: descubre tesoros apilados y reúne tríos antes de llenar la bandeja de siete espacios. También puedes jugar el reto diario compartido.",
  "pt-BR": "Vença 12 ilhas: revele tesouros empilhados e forme trios antes de encher a bandeja de sete espaços. Jogue também o desafio diário compartilhado.",
  fr: "Terminez 12 îles : révélez les trésors superposés et formez des trios avant de remplir le plateau à sept cases. Jouez aussi au défi commun du jour.",
  de: "Meistere 12 Inseln: Decke Schätze auf und bilde Dreiergruppen, bevor die Ablage mit sieben Plätzen voll ist. Spiele auch das gemeinsame Tagesrätsel.",
  ja: "12の島を攻略しよう。重なったお宝をめくり、7枠のトレイが埋まる前に同じ絵柄を3つそろえて消そう。全員共通の日替わり問題も遊べます。",
  ko: "12개 섬을 차례로 공략하세요. 겹친 보물을 열고 7칸 트레이가 차기 전에 같은 보물 세 개를 맞추세요. 모두가 함께 푸는 오늘의 퍼즐도 있어요.",
  hi: "12 द्वीप पार करें: परतों में छिपे खज़ाने खोलें और सात खाने वाली ट्रे भरने से पहले तीन समान चीज़ें मिलाएँ। आज की साझा पहेली भी खेलें।",
  ar: "اجتز 12 جزيرة: اكشف الكنوز المتراكبة وطابق ثلاث قطع متشابهة قبل امتلاء الصينية ذات الخانات السبع. والعب تحدي اليوم المشترك أيضاً.",
  ur: "12 جزیروں کے مراحل مکمل کریں: تہہ در تہہ خزانے کھولیں اور سات خانوں والی ٹرے بھرنے سے پہلے ایک جیسی تین چیزیں ملائیں۔ آج کا مشترکہ چیلنج بھی کھیلیں۔",
  bn: "১২টি দ্বীপের ধাপ পার করুন: স্তরে লুকানো ধন খুলুন এবং সাত ঘরের ট্রে ভরার আগে একই তিনটি মেলান। আজকের সবার জন্য একই ধাঁধাও খেলুন।",
  id: "Taklukkan 12 pulau: buka harta bertumpuk dan cocokkan tiga yang sama sebelum baki tujuh slot penuh. Mainkan juga puzzle harian bersama.",
  it: "Completa 12 isole: scopri i tesori sovrapposti e abbina tre tessere uguali prima di riempire il vassoio da sette spazi. Gioca anche la sfida comune del giorno.",
  nl: "Voltooi 12 eilanden: onthul gestapelde schatten en combineer drie dezelfde voordat het vak met zeven plekken vol is. Speel ook de gezamenlijke dagpuzzel.",
  pl: "Oczyść 12 wysp: odkrywaj ułożone warstwami skarby i łącz trójki, zanim zapełni się tacka z siedmioma polami. Zagraj też we wspólne wyzwanie dnia.",
  ru: "Пройдите 12 островов: открывайте сокровища слоями и собирайте тройки, пока не заполнился лоток на семь ячеек. Играйте и в общее задание дня.",
  th: "พิชิต 12 เกาะ เปิดสมบัติที่ซ้อนกันและจับคู่สามชิ้นก่อนถาดเจ็ดช่องจะเต็ม พร้อมเล่นโจทย์ประจำวันเดียวกันกับทุกคน",
  tr: "12 adayı tamamla: katmanlı hazineleri aç ve yedi yuvalı tepsi dolmadan üç eş parçayı eşleştir. Herkesle aynı günlük bulmacayı da oyna.",
  uk: "Пройдіть 12 островів: відкривайте скарби шарами й збирайте трійки, поки не заповнилася таця на сім комірок. Грайте також у спільне завдання дня.",
  vi: "Vượt qua 12 hòn đảo: mở kho báu xếp lớp và ghép ba món giống nhau trước khi khay bảy ô đầy. Bạn cũng có thể chơi câu đố chung mỗi ngày."
};

export const stacklockCopy = Object.fromEntries(
  supportedLocales.map((code) => {
    const copy = buildCopy(code, rows[code]);
    const gameplay = gameplayRows[code].split("|");
    if (gameplay.length !== gameplayKeys.length) {
      throw new Error(`${code}: expected ${gameplayKeys.length} gameplay strings, received ${gameplay.length}`);
    }
    return [code, {
      ...copy,
      title: titles[code],
      description: descriptions[code],
      starGoal: starGoals[code],
      followGlow: followGlowCopy[code],
      ...Object.fromEntries(gameplayKeys.map((key, index) => [key, gameplay[index]]))
    }];
  })
);
