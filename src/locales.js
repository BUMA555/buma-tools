import { creatorCopy } from "./creator-copy.js";
import { shortVideoCopy } from "./short-video-copy.js";

export const supportedLocales = [
  "en", "zh-CN", "zh-TW", "es", "pt-BR", "fr", "de", "ja", "ko", "hi", "ar",
  "ur", "bn", "id", "it", "nl", "pl", "ru", "th", "tr", "uk", "vi"
];

const uiKeys = `allTools|search|categories|home|open|back|input|output|clear|copy|download|generate|convert|format|minify|compress|merge|extract|loading|noFile|privacy|browserOnly|trySample|result|language|pageTitle|pageDescription|sample|text|characters|words|lines|quality|maxWidth|originalSize|newSize|selectFiles|pages|pageRange|cost|price|fee|quantity|discount|salePrice|profit|margin|markup|seconds|milliseconds|dateTime|from|to|length|weight|temperature|celsius|fahrenheit|meters|feet|kilograms|pounds|formatHint|invalidInput|success|error|copySuccess|downloadResult|dropFiles|generateAgain|category|aboutTool`.split("|");
const extraUiKeys = `uppercase|lowercase|deduplicate|trimLines|now|formatDate|selectCategory|qualityValue|createPdf|downloadPng|color|timestamp|unit|savings|profitHint`.split("|");
const categoryKeys = ["shortVideo", "creator", "developer", "image", "pdf", "business", "time", "conversion"];
const toolSlugs = [
  "qr-code-generator", "image-compressor", "pdf-merger", "pdf-page-extractor",
  "json-formatter", "text-counter", "base64-url-encoder", "profit-calculator",
  "discount-calculator", "timestamp-converter", "unit-converter"
];

const rows = {
  en: {
    label: "English",
    ui: `All tools|Search tools|Categories|Home|Open tool|Back to tools|Input|Output|Clear|Copy|Download|Generate|Convert|Format|Minify|Compress image|Merge PDFs|Extract pages|Working...|Choose a file first|Files stay on this device|Processed in your browser; nothing is uploaded.|Load sample|Result|Language|Free Online Tools|Fast, private utilities for PDFs, images, text, QR codes and everyday calculations.|Sample|Text|Characters|Words|Lines|Quality|Max width|Original size|New size|Select files|Pages|Page range|Cost|Price|Fee|Quantity|Discount|Sale price|Profit|Margin|Markup|Seconds|Milliseconds|Date and time|From|To|Length|Weight|Temperature|Celsius|Fahrenheit|Meters|Feet|Kilograms|Pounds|Enter valid JSON|Invalid input|Success|Error|Copied|Download result|Drop files here|Generate again|Category|About this tool|Uppercase|Lowercase|Remove duplicate lines|Trim lines|Now|Format date|Select a category|Quality: {value}%|Create PDF|Download PNG`,
    categories: `Developer|Images|PDF|Business|Date and time|Converters`,
    tools: `QR code generator~Create downloadable QR codes for links and text without uploading your data.
Image compressor~Reduce image file size and resize JPG, PNG, or WebP images in your browser.
Merge PDF files~Combine multiple PDF files into one document while keeping their page order.
Extract PDF pages~Save selected pages or page ranges from a PDF as a new file.
JSON formatter~Validate, format, and minify JSON with readable error feedback.
Text counter~Count words, characters, and lines, then clean up repeated lines.
Base64 and URL encoder~Encode or decode text with Base64 and URL encoding in either direction.
Profit calculator~Estimate profit, profit margin, and markup after fees and other costs.
Discount calculator~Calculate the sale price and savings from a discount percentage.
Unix timestamp converter~Convert Unix seconds or milliseconds to readable local and UTC dates.
Unit converter~Convert common units for length, weight, and temperature.`,
    rtl: false
  },
  "zh-CN": {
    label: "简体中文",
    ui: `所有工具|搜索工具|分类|首页|打开工具|返回工具集|输入|输出|清空|复制|下载|生成|转换|格式化|压缩|压缩图片|合并 PDF|提取页面|处理中...|请先选择文件|文件保留在本设备|在浏览器中处理，不会上传任何内容。|载入示例|结果|语言|免费在线工具|快速、私密的 PDF、图片、文本、二维码及日常计算工具。|示例|文本|字符数|字数|行数|质量|最大宽度|原始大小|压缩后大小|选择文件|页数|页码范围|成本|售价|费用|数量|折扣|折后价|利润|利润率|加价率|秒|毫秒|日期和时间|从|到|长度|重量|温度|摄氏度|华氏度|米|英尺|千克|磅|请输入有效的 JSON|输入无效|成功|出错|已复制|下载结果|将文件拖放到此处|再次生成|分类|工具介绍|转为大写|转为小写|删除重复行|清理行首尾空格|现在|格式化日期|选择分类|质量：{value}%|生成 PDF|下载 PNG`,
    categories: `开发工具|图片|PDF|经营计算|日期与时间|转换器`,
    tools: `二维码生成器~在线生成可下载的二维码，支持链接和文本，数据不会上传。
图片压缩~在浏览器中压缩并调整 JPG、PNG 或 WebP 图片大小。
PDF 合并~按原有页面顺序将多个 PDF 文件合并为一个文档。
PDF 页面提取~从 PDF 中选择页码或页码范围并另存为新文件。
JSON 格式化~验证、格式化或压缩 JSON，并显示易读的错误提示。
文本统计~统计字数、字符数和行数，也可清理重复行。
Base64 与 URL 编码~双向编码或解码文本，支持 Base64 和 URL 编码。
利润计算器~扣除费用和其他成本后，估算利润、利润率和加价率。
折扣计算器~根据折扣百分比计算折后价格与节省金额。
Unix 时间戳转换器~将 Unix 秒或毫秒转换为本地时间和 UTC 日期。
单位换算器~换算常用长度、重量和温度单位。`,
    rtl: false
  },
  "zh-TW": {
    label: "繁體中文",
    ui: `所有工具|搜尋工具|分類|首頁|開啟工具|返回工具集|輸入|輸出|清除|複製|下載|產生|轉換|格式化|壓縮|壓縮圖片|合併 PDF|擷取頁面|處理中...|請先選擇檔案|檔案保留在此裝置|在瀏覽器中處理，不會上傳任何內容。|載入範例|結果|語言|免費線上工具|快速、私密的 PDF、圖片、文字、QR Code 與日常計算工具。|範例|文字|字元數|字數|行數|品質|最大寬度|原始大小|壓縮後大小|選擇檔案|頁數|頁碼範圍|成本|售價|費用|數量|折扣|折後價|利潤|利潤率|加價率|秒|毫秒|日期與時間|從|到|長度|重量|溫度|攝氏|華氏|公尺|英尺|公斤|磅|請輸入有效的 JSON|輸入無效|成功|發生錯誤|已複製|下載結果|將檔案拖放至此處|再次產生|分類|工具介紹|轉為大寫|轉為小寫|刪除重複行|清理行首尾空格|現在|格式化日期|選擇分類|品質：{value}%|產生 PDF|下載 PNG`,
    categories: `開發工具|圖片|PDF|商務計算|日期與時間|轉換器`,
    tools: `QR Code 產生器~線上產生可下載的 QR Code，支援連結與文字，資料不會上傳。
圖片壓縮~在瀏覽器中壓縮並調整 JPG、PNG 或 WebP 圖片大小。
PDF 合併~依照原本頁面順序，將多個 PDF 檔案合併為一份文件。
PDF 頁面擷取~從 PDF 選取頁碼或頁碼範圍，並另存為新檔案。
JSON 格式化~驗證、格式化或壓縮 JSON，並顯示易讀的錯誤提示。
文字統計~統計字數、字元數與行數，也可清除重複行。
Base64 與 URL 編碼~雙向編碼或解碼文字，支援 Base64 與 URL 編碼。
利潤計算器~扣除費用和其他成本後，估算利潤、利潤率與加價率。
折扣計算器~依據折扣百分比計算折扣後價格與節省金額。
Unix 時間戳轉換器~將 Unix 秒或毫秒轉換為本地時間與 UTC 日期。
單位換算器~換算常見的長度、重量與溫度單位。`,
    rtl: false
  },
  es: {
    label: "Español",
    ui: `Todas las herramientas|Buscar herramientas|Categorías|Inicio|Abrir herramienta|Volver a las herramientas|Entrada|Salida|Borrar|Copiar|Descargar|Generar|Convertir|Dar formato|Minificar|Comprimir imagen|Unir PDF|Extraer páginas|Procesando...|Elige un archivo primero|Los archivos permanecen en este dispositivo|Se procesa en tu navegador; no se sube nada.|Cargar ejemplo|Resultado|Idioma|Herramientas online gratis|Utilidades rápidas y privadas para PDF, imágenes, texto, códigos QR y cálculos diarios.|Ejemplo|Texto|Caracteres|Palabras|Líneas|Calidad|Ancho máximo|Tamaño original|Tamaño nuevo|Elegir archivos|Páginas|Rango de páginas|Coste|Precio|Tarifa|Cantidad|Descuento|Precio rebajado|Beneficio|Margen|Recargo|Segundos|Milisegundos|Fecha y hora|Desde|Hasta|Longitud|Peso|Temperatura|Celsius|Fahrenheit|Metros|Pies|Kilogramos|Libras|Introduce un JSON válido|Entrada no válida|Correcto|Error|Copiado|Descargar resultado|Suelta los archivos aquí|Generar de nuevo|Categoría|Sobre esta herramienta`,
    categories: `Desarrollo|Imágenes|PDF|Negocio|Fecha y hora|Conversores`,
    tools: `Generador de códigos QR~Crea y descarga códigos QR para enlaces y texto sin subir tus datos.
Compresor de imágenes~Reduce el tamaño y cambia las dimensiones de imágenes JPG, PNG o WebP en el navegador.
Unir archivos PDF~Combina varios archivos PDF en un documento y conserva el orden de las páginas.
Extraer páginas PDF~Guarda páginas o rangos seleccionados de un PDF en un archivo nuevo.
Formateador JSON~Valida, formatea y minifica JSON con mensajes de error fáciles de entender.
Contador de texto~Cuenta palabras, caracteres y líneas; también elimina líneas repetidas.
Codificador Base64 y URL~Codifica o decodifica texto con Base64 y codificación de URL.
Calculadora de beneficios~Calcula el beneficio, el margen y el recargo después de costes y comisiones.
Calculadora de descuentos~Calcula el precio rebajado y el ahorro según el porcentaje de descuento.
Conversor de marcas de tiempo Unix~Convierte segundos o milisegundos Unix a fechas locales y UTC.
Conversor de unidades~Convierte unidades habituales de longitud, peso y temperatura.`,
    rtl: false
  },
  "pt-BR": {
    label: "Português (Brasil)",
    ui: `Todas as ferramentas|Buscar ferramentas|Categorias|Início|Abrir ferramenta|Voltar às ferramentas|Entrada|Saída|Limpar|Copiar|Baixar|Gerar|Converter|Formatar|Minificar|Comprimir imagem|Mesclar PDFs|Extrair páginas|Processando...|Escolha um arquivo primeiro|Os arquivos ficam neste dispositivo|O processamento ocorre no navegador; nada é enviado.|Carregar exemplo|Resultado|Idioma|Ferramentas online grátis|Utilitários rápidos e privados para PDF, imagens, texto, QR Codes e cálculos do dia a dia.|Exemplo|Texto|Caracteres|Palavras|Linhas|Qualidade|Largura máxima|Tamanho original|Novo tamanho|Selecionar arquivos|Páginas|Intervalo de páginas|Custo|Preço|Taxa|Quantidade|Desconto|Preço com desconto|Lucro|Margem|Markup|Segundos|Milissegundos|Data e hora|De|Até|Comprimento|Peso|Temperatura|Celsius|Fahrenheit|Metros|Pés|Quilogramas|Libras|Digite um JSON válido|Entrada inválida|Sucesso|Erro|Copiado|Baixar resultado|Solte os arquivos aqui|Gerar novamente|Categoria|Sobre esta ferramenta`,
    categories: `Desenvolvimento|Imagens|PDF|Negócios|Data e hora|Conversores`,
    tools: `Gerador de QR Code~Crie e baixe QR Codes para links e textos sem enviar seus dados.
Compressor de imagens~Reduza o tamanho e ajuste as dimensões de imagens JPG, PNG ou WebP no navegador.
Mesclar arquivos PDF~Combine vários PDFs em um documento mantendo a ordem das páginas.
Extrair páginas de PDF~Salve páginas ou intervalos escolhidos de um PDF em um novo arquivo.
Formatador de JSON~Valide, formate e minifique JSON com mensagens de erro fáceis de entender.
Contador de texto~Conte palavras, caracteres e linhas e remova linhas duplicadas.
Codificador Base64 e URL~Codifique ou decodifique textos com Base64 e codificação de URL.
Calculadora de lucro~Calcule lucro, margem e markup após taxas e outros custos.
Calculadora de desconto~Calcule o preço com desconto e a economia pelo percentual informado.
Conversor de timestamp Unix~Converta segundos ou milissegundos Unix em datas locais e UTC.
Conversor de unidades~Converta unidades comuns de comprimento, peso e temperatura.`,
    rtl: false
  },
  fr: {
    label: "Français",
    ui: `Tous les outils|Rechercher un outil|Catégories|Accueil|Ouvrir l’outil|Retour aux outils|Entrée|Sortie|Effacer|Copier|Télécharger|Générer|Convertir|Formater|Minifier|Compresser l’image|Fusionner les PDF|Extraire les pages|Traitement...|Choisissez d’abord un fichier|Les fichiers restent sur cet appareil|Le traitement se fait dans le navigateur, sans téléversement.|Charger un exemple|Résultat|Langue|Outils en ligne gratuits|Des outils rapides et privés pour PDF, images, texte, QR codes et calculs du quotidien.|Exemple|Texte|Caractères|Mots|Lignes|Qualité|Largeur maximale|Taille d’origine|Nouvelle taille|Choisir des fichiers|Pages|Plage de pages|Coût|Prix|Frais|Quantité|Remise|Prix remisé|Bénéfice|Marge|Majoration|Secondes|Millisecondes|Date et heure|De|À|Longueur|Poids|Température|Celsius|Fahrenheit|Mètres|Pieds|Kilogrammes|Livres|Saisissez un JSON valide|Entrée invalide|Réussi|Erreur|Copié|Télécharger le résultat|Déposez les fichiers ici|Générer à nouveau|Catégorie|À propos de cet outil`,
    categories: `Développement|Images|PDF|Commerce|Date et heure|Convertisseurs`,
    tools: `Générateur de QR code~Créez et téléchargez des QR codes pour des liens ou du texte sans envoyer vos données.
Compresseur d’images~Réduisez la taille et les dimensions d’images JPG, PNG ou WebP dans le navigateur.
Fusionner des PDF~Regroupez plusieurs PDF dans un seul document en conservant l’ordre des pages.
Extraire des pages PDF~Enregistrez des pages ou plages choisies d’un PDF dans un nouveau fichier.
Formateur JSON~Validez, formatez et minifiez du JSON avec des erreurs expliquées clairement.
Compteur de texte~Comptez les mots, caractères et lignes, puis supprimez les lignes en double.
Encodeur Base64 et URL~Encodez ou décodez du texte avec Base64 et l’encodage URL.
Calculateur de bénéfice~Estimez le bénéfice, la marge et la majoration après frais et coûts.
Calculateur de remise~Calculez le prix remisé et les économies selon un pourcentage.
Convertisseur d’horodatage Unix~Convertissez les secondes ou millisecondes Unix en dates locales et UTC.
Convertisseur d’unités~Convertissez les unités courantes de longueur, de poids et de température.`,
    rtl: false
  },
  de: {
    label: "Deutsch",
    ui: `Alle Werkzeuge|Werkzeuge suchen|Kategorien|Startseite|Werkzeug öffnen|Zurück zu den Werkzeugen|Eingabe|Ausgabe|Leeren|Kopieren|Herunterladen|Erstellen|Umrechnen|Formatieren|Minifizieren|Bild komprimieren|PDFs zusammenführen|Seiten extrahieren|Wird verarbeitet...|Bitte zuerst eine Datei auswählen|Dateien bleiben auf diesem Gerät|Die Verarbeitung läuft im Browser; es wird nichts hochgeladen.|Beispiel laden|Ergebnis|Sprache|Kostenlose Online-Tools|Schnelle, private Werkzeuge für PDFs, Bilder, Text, QR-Codes und Alltagsrechnungen.|Beispiel|Text|Zeichen|Wörter|Zeilen|Qualität|Maximale Breite|Originalgröße|Neue Größe|Dateien auswählen|Seiten|Seitenbereich|Kosten|Preis|Gebühr|Menge|Rabatt|Aktionspreis|Gewinn|Marge|Aufschlag|Sekunden|Millisekunden|Datum und Uhrzeit|Von|Bis|Länge|Gewicht|Temperatur|Celsius|Fahrenheit|Meter|Fuß|Kilogramm|Pfund|Gültiges JSON eingeben|Ungültige Eingabe|Erfolgreich|Fehler|Kopiert|Ergebnis herunterladen|Dateien hier ablegen|Erneut erstellen|Kategorie|Über dieses Werkzeug`,
    categories: `Entwicklung|Bilder|PDF|Geschäft|Datum und Uhrzeit|Umrechner`,
    tools: `QR-Code-Generator~Erstellen und laden Sie QR-Codes für Links und Texte herunter, ohne Daten hochzuladen.
Bildkompressor~Verringern Sie Dateigröße und Abmessungen von JPG-, PNG- oder WebP-Bildern im Browser.
PDF-Dateien zusammenführen~Kombinieren Sie mehrere PDFs in einem Dokument und behalten Sie die Seitenreihenfolge bei.
PDF-Seiten extrahieren~Speichern Sie ausgewählte Seiten oder Bereiche eines PDFs als neue Datei.
JSON-Formatierer~JSON validieren, formatieren und minimieren mit verständlichen Fehlermeldungen.
Textzähler~Zählen Sie Wörter, Zeichen und Zeilen und entfernen Sie doppelte Zeilen.
Base64- und URL-Encoder~Text mit Base64 und URL-Kodierung in beide Richtungen kodieren.
Gewinnrechner~Berechnen Sie Gewinn, Marge und Aufschlag nach Gebühren und weiteren Kosten.
Rabattrechner~Berechnen Sie den Angebotspreis und die Ersparnis anhand eines Rabattprozentsatzes.
Unix-Zeitstempel-Umrechner~Wandeln Sie Unix-Sekunden oder Millisekunden in lokale und UTC-Daten um.
Einheitenumrechner~Rechnen Sie gängige Einheiten für Länge, Gewicht und Temperatur um.`,
    rtl: false
  },
  ja: {
    label: "日本語",
    ui: `すべてのツール|ツールを検索|カテゴリー|ホーム|ツールを開く|ツール一覧に戻る|入力|出力|クリア|コピー|ダウンロード|生成|変換|整形|圧縮|画像を圧縮|PDFを結合|ページを抽出|処理中...|先にファイルを選択してください|ファイルはこの端末内に保存されます|ブラウザー内で処理され、アップロードされません。|サンプルを読み込む|結果|言語|無料オンラインツール|PDF、画像、テキスト、QRコード、日常計算に使える高速でプライベートなツール。|サンプル|テキスト|文字数|単語数|行数|品質|最大幅|元のサイズ|変換後のサイズ|ファイルを選択|ページ数|ページ範囲|原価|価格|手数料|数量|割引|割引後の価格|利益|利益率|上乗せ率|秒|ミリ秒|日時|開始|終了|長さ|重さ|温度|摂氏|華氏|メートル|フィート|キログラム|ポンド|有効な JSON を入力してください|入力が無効です|完了|エラー|コピーしました|結果をダウンロード|ここにファイルをドロップ|もう一度生成|カテゴリー|このツールについて`,
    categories: `開発|画像|PDF|ビジネス|日時|変換`,
    tools: `QRコード生成~リンクやテキストのQRコードを作成し、データをアップロードせずにダウンロードできます。
画像圧縮~JPG、PNG、WebP画像のファイルサイズや幅をブラウザー内で調整します。
PDF結合~複数のPDFをページ順を保ったまま1つの文書にまとめます。
PDFページ抽出~選択したページや範囲を新しいPDFとして保存します。
JSON整形~JSONを検証、整形、圧縮し、分かりやすいエラーを表示します。
テキストカウンター~単語数、文字数、行数を数え、重複行を削除します。
Base64・URLエンコーダー~Base64とURLエンコードでテキストを相互に変換します。
利益計算ツール~手数料や諸費用を考慮して利益、利益率、上乗せ率を計算します。
割引計算ツール~割引率から割引後の価格と節約額を計算します。
Unixタイムスタンプ変換~Unix秒またはミリ秒をローカル時刻とUTC日時に変換します。
単位変換~長さ、重さ、温度の一般的な単位を変換します。`,
    rtl: false
  },
  ko: {
    label: "한국어",
    ui: `모든 도구|도구 검색|카테고리|홈|도구 열기|도구 목록으로|입력|출력|지우기|복사|다운로드|생성|변환|서식 지정|최소화|이미지 압축|PDF 병합|페이지 추출|처리 중...|먼저 파일을 선택하세요|파일은 이 기기에 보관됩니다|브라우저에서 처리되며 업로드되지 않습니다.|예제 불러오기|결과|언어|무료 온라인 도구|PDF, 이미지, 텍스트, QR 코드 및 일상 계산을 위한 빠르고 안전한 도구입니다.|예제|텍스트|문자 수|단어 수|줄 수|품질|최대 너비|원본 크기|새 크기|파일 선택|페이지|페이지 범위|원가|가격|수수료|수량|할인|할인 가격|이익|이익률|마크업|초|밀리초|날짜 및 시간|시작|끝|길이|무게|온도|섭씨|화씨|미터|피트|킬로그램|파운드|올바른 JSON을 입력하세요|잘못된 입력|완료|오류|복사됨|결과 다운로드|여기에 파일을 놓으세요|다시 생성|카테고리|이 도구 소개`,
    categories: `개발|이미지|PDF|비즈니스|날짜 및 시간|변환기`,
    tools: `QR 코드 생성기~링크와 텍스트용 QR 코드를 만들고 데이터를 업로드하지 않고 다운로드하세요.
이미지 압축기~브라우저에서 JPG, PNG, WebP 이미지의 용량과 너비를 줄입니다.
PDF 병합~여러 PDF를 페이지 순서를 유지해 하나의 문서로 합칩니다.
PDF 페이지 추출~선택한 페이지나 범위를 새 PDF 파일로 저장합니다.
JSON 포맷터~JSON을 검증하고 보기 좋게 정리하거나 압축하며 오류를 쉽게 확인합니다.
텍스트 카운터~단어, 문자, 줄 수를 세고 중복된 줄을 제거합니다.
Base64 및 URL 인코더~Base64와 URL 인코딩으로 텍스트를 인코딩하거나 디코딩합니다.
수익 계산기~수수료와 비용을 반영해 이익, 마진, 마크업을 계산합니다.
할인 계산기~할인율을 기준으로 할인 가격과 절약 금액을 계산합니다.
Unix 타임스탬프 변환기~Unix 초 또는 밀리초를 현지 시간과 UTC 날짜로 변환합니다.
단위 변환기~길이, 무게, 온도의 일반적인 단위를 변환합니다.`,
    rtl: false
  },
  hi: {
    label: "हिन्दी",
    ui: `सभी टूल|टूल खोजें|श्रेणियाँ|होम|टूल खोलें|टूल सूची पर वापस जाएँ|इनपुट|आउटपुट|साफ़ करें|कॉपी करें|डाउनलोड करें|बनाएँ|बदलें|फ़ॉर्मैट करें|मिनिफ़ाई करें|इमेज संपीड़ित करें|PDF जोड़ें|पृष्ठ निकालें|प्रक्रिया जारी है...|पहले फ़ाइल चुनें|फ़ाइलें इसी डिवाइस पर रहती हैं|प्रक्रिया ब्राउज़र में होती है; कुछ अपलोड नहीं होता।|नमूना लोड करें|परिणाम|भाषा|मुफ़्त ऑनलाइन टूल|PDF, इमेज, टेक्स्ट, QR कोड और रोज़मर्रा की गणनाओं के लिए तेज़ और निजी टूल।|नमूना|टेक्स्ट|अक्षर|शब्द|पंक्तियाँ|गुणवत्ता|अधिकतम चौड़ाई|मूल आकार|नया आकार|फ़ाइलें चुनें|पृष्ठ|पृष्ठ सीमा|लागत|कीमत|शुल्क|मात्रा|छूट|छूट के बाद कीमत|मुनाफ़ा|मार्जिन|मार्कअप|सेकंड|मिलीसेकंड|तारीख और समय|से|तक|लंबाई|वज़न|तापमान|सेल्सियस|फ़ारेनहाइट|मीटर|फ़ीट|किलोग्राम|पाउंड|मान्य JSON दर्ज करें|इनपुट मान्य नहीं है|सफल|त्रुटि|कॉपी हो गया|परिणाम डाउनलोड करें|फ़ाइलें यहाँ छोड़ें|फिर से बनाएँ|श्रेणी|इस टूल के बारे में`,
    categories: `डेवलपर|इमेज|PDF|व्यवसाय|तारीख और समय|कन्वर्टर`,
    tools: `QR कोड जनरेटर~लिंक और टेक्स्ट के लिए डाउनलोड करने योग्य QR कोड बनाएँ; आपका डेटा अपलोड नहीं होता।
इमेज कंप्रेसर~ब्राउज़र में JPG, PNG या WebP इमेज का आकार और फ़ाइल साइज़ घटाएँ।
PDF मर्जर~कई PDF को पृष्ठों का क्रम बनाए रखते हुए एक दस्तावेज़ में जोड़ें।
PDF पृष्ठ निकालें~चुने हुए पृष्ठ या पृष्ठ सीमा को नई PDF फ़ाइल में सहेजें।
JSON फ़ॉर्मैटर~JSON की जाँच करें, फ़ॉर्मैट करें या छोटा करें और स्पष्ट त्रुटि संदेश देखें।
टेक्स्ट काउंटर~शब्द, अक्षर और पंक्तियाँ गिनें तथा दोहराई गई पंक्तियाँ हटाएँ।
Base64 और URL एन्कोडर~Base64 और URL एन्कोडिंग से टेक्स्ट को एन्कोड या डिकोड करें।
लाभ कैलकुलेटर~शुल्क और अन्य लागत घटाकर लाभ, मार्जिन और मार्कअप का अनुमान लगाएँ।
छूट कैलकुलेटर~छूट प्रतिशत के आधार पर बिक्री मूल्य और बचत की गणना करें।
Unix टाइमस्टैम्प कन्वर्टर~Unix सेकंड या मिलीसेकंड को स्थानीय और UTC तारीखों में बदलें।
यूनिट कन्वर्टर~लंबाई, वज़न और तापमान की सामान्य इकाइयों को बदलें।`,
    rtl: false
  },
  ar: {
    label: "العربية",
    ui: `كل الأدوات|ابحث عن أداة|الفئات|الرئيسية|افتح الأداة|العودة إلى الأدوات|الإدخال|الإخراج|مسح|نسخ|تنزيل|إنشاء|تحويل|تنسيق|تصغير|ضغط الصورة|دمج ملفات PDF|استخراج الصفحات|جارٍ المعالجة...|اختر ملفًا أولًا|تبقى الملفات على هذا الجهاز|تتم المعالجة في المتصفح ولا يتم رفع أي شيء.|تحميل عينة|النتيجة|اللغة|أدوات مجانية عبر الإنترنت|أدوات سريعة وخاصة لملفات PDF والصور والنصوص ورموز QR والحسابات اليومية.|عينة|النص|الأحرف|الكلمات|الأسطر|الجودة|أقصى عرض|الحجم الأصلي|الحجم الجديد|اختر الملفات|الصفحات|نطاق الصفحات|التكلفة|السعر|الرسوم|الكمية|الخصم|السعر بعد الخصم|الربح|الهامش|نسبة الزيادة|الثواني|المللي ثانية|التاريخ والوقت|من|إلى|الطول|الوزن|درجة الحرارة|مئوية|فهرنهايت|أمتار|أقدام|كيلوغرامات|أرطال|أدخل JSON صالحًا|إدخال غير صالح|تم بنجاح|خطأ|تم النسخ|تنزيل النتيجة|أفلت الملفات هنا|إنشاء مرة أخرى|الفئة|حول هذه الأداة`,
    categories: `للمطورين|الصور|PDF|الأعمال|التاريخ والوقت|المحوّلات`,
    tools: `منشئ رموز QR~أنشئ رموز QR قابلة للتنزيل للروابط والنصوص دون رفع بياناتك.
ضاغط الصور~قلّل حجم ملفات JPG أو PNG أو WebP وعدّل أبعادها داخل المتصفح.
دمج ملفات PDF~اجمع عدة ملفات PDF في مستند واحد مع الحفاظ على ترتيب الصفحات.
استخراج صفحات PDF~احفظ صفحات أو نطاقات محددة من ملف PDF في ملف جديد.
منسق JSON~تحقق من JSON ونسّقه أو صغّر حجمه مع رسائل أخطاء واضحة.
عداد النصوص~احسب الكلمات والأحرف والأسطر واحذف الأسطر المكررة.
محوّل Base64 وURL~شفّر النصوص أو فك ترميزها باستخدام Base64 وترميز URL.
حاسبة الربح~قدّر الربح والهامش ونسبة الزيادة بعد الرسوم والتكاليف الأخرى.
حاسبة الخصم~احسب السعر بعد الخصم والمبلغ الذي تم توفيره حسب النسبة.
محوّل طوابع Unix الزمنية~حوّل الثواني أو المللي ثانية إلى تواريخ محلية وUTC.
محوّل الوحدات~حوّل وحدات الطول والوزن ودرجة الحرارة الشائعة.`,
    rtl: true
  },
  ur: {
    label: "اردو",
    ui: `تمام ٹولز|ٹول تلاش کریں|زمرے|صفحۂ اول|ٹول کھولیں|ٹولز پر واپس جائیں|ان پٹ|آؤٹ پٹ|صاف کریں|کاپی کریں|ڈاؤن لوڈ کریں|بنائیں|تبدیل کریں|فارمیٹ کریں|مختصر کریں|تصویر کمپریس کریں|PDF ضم کریں|صفحات نکالیں|عمل جاری ہے...|پہلے فائل منتخب کریں|فائلیں اسی ڈیوائس پر رہتی ہیں|عمل براؤزر میں ہوتا ہے؛ کچھ بھی اپ لوڈ نہیں ہوتا۔|نمونہ لوڈ کریں|نتیجہ|زبان|مفت آن لائن ٹولز|PDF، تصاویر، متن، QR کوڈ اور روزمرہ حساب کے لیے تیز اور نجی ٹولز۔|نمونہ|متن|حروف|الفاظ|سطریں|معیار|زیادہ سے زیادہ چوڑائی|اصل سائز|نیا سائز|فائلیں منتخب کریں|صفحات|صفحات کی حد|لاگت|قیمت|فیس|مقدار|رعایت|رعایتی قیمت|منافع|مارجن|مارک اپ|سیکنڈ|ملی سیکنڈ|تاریخ اور وقت|سے|تک|لمبائی|وزن|درجہ حرارت|سیلسیس|فارن ہائیٹ|میٹر|فٹ|کلوگرام|پاؤنڈ|درست JSON درج کریں|ان پٹ درست نہیں|کامیاب|خرابی|کاپی ہو گیا|نتیجہ ڈاؤن لوڈ کریں|فائلیں یہاں چھوڑیں|دوبارہ بنائیں|زمرہ|اس ٹول کے بارے میں`,
    categories: `ڈیولپر|تصاویر|PDF|کاروبار|تاریخ اور وقت|تبدیل کنندہ`,
    tools: `QR کوڈ جنریٹر~لنکس اور متن کے لیے قابلِ ڈاؤن لوڈ QR کوڈ بنائیں؛ آپ کا ڈیٹا اپ لوڈ نہیں ہوتا۔
تصویر کمپریسر~براؤزر میں JPG، PNG یا WebP تصاویر کا سائز اور ابعاد کم کریں۔
PDF ضم کریں~کئی PDF فائلوں کو صفحات کی ترتیب برقرار رکھتے ہوئے ایک دستاویز بنائیں۔
PDF صفحات نکالیں~منتخب صفحات یا صفحاتی حدود کو نئی PDF فائل میں محفوظ کریں۔
JSON فارمیٹر~JSON کی توثیق، فارمیٹنگ یا مختصر کاری کریں اور واضح غلطیاں دیکھیں۔
متن شمار کریں~الفاظ، حروف اور سطریں گنیں اور دہرائی گئی سطریں ہٹائیں۔
Base64 اور URL انکوڈر~Base64 اور URL انکوڈنگ سے متن انکوڈ یا ڈی کوڈ کریں۔
منافع کیلکولیٹر~فیس اور دیگر اخراجات کے بعد منافع، مارجن اور مارک اپ کا اندازہ لگائیں۔
رعایت کیلکولیٹر~رعایت کی شرح سے فروخت کی قیمت اور بچت حساب کریں۔
Unix ٹائم اسٹیمپ کنورٹر~Unix سیکنڈ یا ملی سیکنڈ کو مقامی اور UTC تاریخ میں تبدیل کریں۔
یونٹ کنورٹر~لمبائی، وزن اور درجہ حرارت کی عام اکائیوں کو تبدیل کریں۔`,
    rtl: true
  },
  bn: {
    label: "বাংলা",
    ui: `সব টুল|টুল খুঁজুন|বিভাগ|হোম|টুল খুলুন|টুল তালিকায় ফিরুন|ইনপুট|আউটপুট|মুছুন|কপি|ডাউনলোড|তৈরি|রূপান্তর|ফরম্যাট|সংক্ষিপ্ত করুন|ছবি কমপ্রেস|PDF একত্র করুন|পৃষ্ঠা বের করুন|প্রক্রিয়াকরণ চলছে...|আগে একটি ফাইল বেছে নিন|ফাইল এই ডিভাইসেই থাকে|ব্রাউজারেই কাজ হয়; কিছু আপলোড করা হয় না।|নমুনা লোড|ফলাফল|ভাষা|বিনামূল্যের অনলাইন টুল|PDF, ছবি, লেখা, QR কোড ও দৈনন্দিন হিসাবের জন্য দ্রুত ও ব্যক্তিগত টুল।|নমুনা|লেখা|অক্ষর|শব্দ|লাইন|মান|সর্বোচ্চ প্রস্থ|আসল আকার|নতুন আকার|ফাইল বাছুন|পৃষ্ঠা|পৃষ্ঠা সীমা|খরচ|দাম|ফি|পরিমাণ|ছাড়|ছাড়ের পর দাম|লাভ|মার্জিন|মার্কআপ|সেকেন্ড|মিলিসেকেন্ড|তারিখ ও সময়|থেকে|পর্যন্ত|দৈর্ঘ্য|ওজন|তাপমাত্রা|সেলসিয়াস|ফারেনহাইট|মিটার|ফুট|কিলোগ্রাম|পাউন্ড|সঠিক JSON লিখুন|ইনপুট সঠিক নয়|সফল|ত্রুটি|কপি হয়েছে|ফলাফল ডাউনলোড|এখানে ফাইল ছেড়ে দিন|আবার তৈরি|বিভাগ|এই টুল সম্পর্কে`,
    categories: `ডেভেলপার|ছবি|PDF|ব্যবসা|তারিখ ও সময়|রূপান্তরক`,
    tools: `QR কোড জেনারেটর~লিংক ও লেখার জন্য ডাউনলোডযোগ্য QR কোড তৈরি করুন; আপনার তথ্য আপলোড হয় না।
ছবি কমপ্রেসর~ব্রাউজারে JPG, PNG বা WebP ছবির আকার ও মাত্রা কমান।
PDF মার্জার~একাধিক PDF-এর পৃষ্ঠার ক্রম রেখে একটি নথিতে একত্র করুন।
PDF পৃষ্ঠা বের করুন~নির্বাচিত পৃষ্ঠা বা পৃষ্ঠার সীমা নতুন PDF ফাইলে সংরক্ষণ করুন।
JSON ফরম্যাটার~JSON যাচাই, ফরম্যাট বা ছোট করুন এবং সহজে বোঝা ত্রুটি দেখুন।
টেক্সট কাউন্টার~শব্দ, অক্ষর ও লাইন গুনুন এবং পুনরাবৃত্ত লাইন সরান।
Base64 ও URL এনকোডার~Base64 ও URL এনকোডিং দিয়ে লেখা এনকোড বা ডিকোড করুন।
লাভ ক্যালকুলেটর~ফি ও অন্যান্য খরচ বাদ দিয়ে লাভ, মার্জিন ও মার্কআপ হিসাব করুন।
ছাড় ক্যালকুলেটর~ছাড়ের শতাংশ থেকে বিক্রয়মূল্য ও সাশ্রয় হিসাব করুন।
Unix টাইমস্ট্যাম্প রূপান্তরক~Unix সেকেন্ড বা মিলিসেকেন্ডকে স্থানীয় ও UTC তারিখে রূপান্তর করুন।
একক রূপান্তরক~দৈর্ঘ্য, ওজন ও তাপমাত্রার সাধারণ একক রূপান্তর করুন।`,
    rtl: false
  },
  id: {
    label: "Bahasa Indonesia",
    ui: `Semua alat|Cari alat|Kategori|Beranda|Buka alat|Kembali ke daftar alat|Masukan|Keluaran|Hapus|Salin|Unduh|Buat|Konversi|Format|Minifikasi|Kompres gambar|Gabungkan PDF|Ekstrak halaman|Sedang memproses...|Pilih file terlebih dahulu|File tetap di perangkat ini|Diproses di browser; tidak ada yang diunggah.|Muat contoh|Hasil|Bahasa|Alat Online Gratis|Alat cepat dan privat untuk PDF, gambar, teks, kode QR, dan perhitungan sehari-hari.|Contoh|Teks|Karakter|Kata|Baris|Kualitas|Lebar maksimum|Ukuran asli|Ukuran baru|Pilih file|Halaman|Rentang halaman|Biaya|Harga|Biaya layanan|Jumlah|Diskon|Harga setelah diskon|Laba|Margin|Markup|Detik|Milidetik|Tanggal dan waktu|Dari|Sampai|Panjang|Berat|Suhu|Celsius|Fahrenheit|Meter|Kaki|Kilogram|Pon|Masukkan JSON yang valid|Input tidak valid|Berhasil|Kesalahan|Tersalin|Unduh hasil|Letakkan file di sini|Buat lagi|Kategori|Tentang alat ini`,
    categories: `Developer|Gambar|PDF|Bisnis|Tanggal dan waktu|Konverter`,
    tools: `Pembuat kode QR~Buat dan unduh kode QR untuk tautan dan teks tanpa mengunggah data Anda.
Kompresor gambar~Kurangi ukuran file dan dimensi gambar JPG, PNG, atau WebP di browser.
Gabungkan file PDF~Satukan beberapa file PDF sambil mempertahankan urutan halamannya.
Ekstrak halaman PDF~Simpan halaman atau rentang pilihan dari PDF sebagai file baru.
Pemformat JSON~Validasi, format, dan minifikasi JSON dengan pesan kesalahan yang mudah dipahami.
Penghitung teks~Hitung kata, karakter, dan baris, lalu hapus baris yang berulang.
Encoder Base64 dan URL~Encode atau decode teks dengan Base64 dan pengodean URL.
Kalkulator laba~Perkirakan laba, margin, dan markup setelah biaya dan pengeluaran lainnya.
Kalkulator diskon~Hitung harga setelah diskon dan jumlah penghematan berdasarkan persentase.
Konverter timestamp Unix~Ubah detik atau milidetik Unix menjadi tanggal lokal dan UTC.
Konverter satuan~Konversi satuan umum untuk panjang, berat, dan suhu.`,
    rtl: false
  },
  it: {
    label: "Italiano",
    ui: `Tutti gli strumenti|Cerca strumenti|Categorie|Home|Apri strumento|Torna agli strumenti|Input|Output|Cancella|Copia|Scarica|Genera|Converti|Formatta|Minifica|Comprimi immagine|Unisci PDF|Estrai pagine|Elaborazione...|Seleziona prima un file|I file restano su questo dispositivo|Elaborazione nel browser; nessun file viene caricato.|Carica esempio|Risultato|Lingua|Strumenti online gratuiti|Utility rapide e private per PDF, immagini, testo, codici QR e calcoli quotidiani.|Esempio|Testo|Caratteri|Parole|Righe|Qualità|Larghezza massima|Dimensione originale|Nuova dimensione|Seleziona file|Pagine|Intervallo di pagine|Costo|Prezzo|Commissione|Quantità|Sconto|Prezzo scontato|Profitto|Margine|Ricarico|Secondi|Millisecondi|Data e ora|Da|A|Lunghezza|Peso|Temperatura|Celsius|Fahrenheit|Metri|Piedi|Chilogrammi|Libbre|Inserisci un JSON valido|Input non valido|Completato|Errore|Copiato|Scarica risultato|Trascina qui i file|Genera di nuovo|Categoria|Informazioni sullo strumento`,
    categories: `Sviluppo|Immagini|PDF|Business|Data e ora|Convertitori`,
    tools: `Generatore di codici QR~Crea e scarica codici QR per link e testi senza caricare i tuoi dati.
Compressore di immagini~Riduci dimensioni e peso di immagini JPG, PNG o WebP nel browser.
Unisci file PDF~Combina più PDF in un unico documento mantenendo l’ordine delle pagine.
Estrai pagine PDF~Salva pagine o intervalli selezionati da un PDF in un nuovo file.
Formattatore JSON~Convalida, formatta e minimizza JSON con messaggi di errore chiari.
Contatore di testo~Conta parole, caratteri e righe e rimuovi le righe duplicate.
Codificatore Base64 e URL~Codifica o decodifica testo con Base64 e codifica URL.
Calcolatore di profitto~Stima profitto, margine e ricarico dopo commissioni e altri costi.
Calcolatore di sconto~Calcola prezzo scontato e risparmio in base alla percentuale.
Convertitore timestamp Unix~Converti secondi o millisecondi Unix in date locali e UTC.
Convertitore di unità~Converti le unità più comuni di lunghezza, peso e temperatura.`,
    rtl: false
  },
  nl: {
    label: "Nederlands",
    ui: `Alle tools|Tools zoeken|Categorieën|Startpagina|Tool openen|Terug naar tools|Invoer|Uitvoer|Wissen|Kopiëren|Downloaden|Genereren|Omzetten|Formatteren|Minificeren|Afbeelding comprimeren|PDF's samenvoegen|Pagina's extraheren|Bezig met verwerken...|Kies eerst een bestand|Bestanden blijven op dit apparaat|Verwerkt in je browser; er wordt niets geüpload.|Voorbeeld laden|Resultaat|Taal|Gratis online tools|Snelle, privétools voor PDF's, afbeeldingen, tekst, QR-codes en dagelijkse berekeningen.|Voorbeeld|Tekst|Tekens|Woorden|Regels|Kwaliteit|Maximale breedte|Oorspronkelijke grootte|Nieuwe grootte|Bestanden kiezen|Pagina's|Paginabereik|Kosten|Prijs|Toeslag|Aantal|Korting|Prijs na korting|Winst|Marge|Opslag|Seconden|Milliseconden|Datum en tijd|Van|Tot|Lengte|Gewicht|Temperatuur|Celsius|Fahrenheit|Meters|Voet|Kilogram|Pond|Voer geldige JSON in|Ongeldige invoer|Geslaagd|Fout|Gekopieerd|Resultaat downloaden|Sleep bestanden hierheen|Opnieuw genereren|Categorie|Over deze tool`,
    categories: `Ontwikkeling|Afbeeldingen|PDF|Zakelijk|Datum en tijd|Converters`,
    tools: `QR-codegenerator~Maak downloadbare QR-codes voor links en tekst zonder je gegevens te uploaden.
Afbeeldingscompressor~Verklein JPG-, PNG- of WebP-bestanden en pas de afmetingen aan in je browser.
PDF-bestanden samenvoegen~Combineer meerdere PDF's tot één document met behoud van de paginavolgorde.
PDF-pagina's extraheren~Sla gekozen pagina's of paginabereiken uit een PDF op als nieuw bestand.
JSON-formatter~Valideer, formatteer en verklein JSON met duidelijke foutmeldingen.
Tekstteller~Tel woorden, tekens en regels en verwijder dubbele regels.
Base64- en URL-encoder~Codeer of decodeer tekst met Base64 en URL-codering.
Winstcalculator~Bereken winst, marge en opslag na kosten en toeslagen.
Kortingscalculator~Bereken de actieprijs en besparing op basis van een kortingspercentage.
Unix-tijdstempelconverter~Zet Unix-seconden of milliseconden om naar lokale en UTC-datums.
Eenhedenconverter~Zet gangbare lengte-, gewicht- en temperatuureenheden om.`,
    rtl: false
  },
  pl: {
    label: "Polski",
    ui: `Wszystkie narzędzia|Szukaj narzędzi|Kategorie|Strona główna|Otwórz narzędzie|Wróć do narzędzi|Wejście|Wyjście|Wyczyść|Kopiuj|Pobierz|Generuj|Konwertuj|Formatuj|Minifikuj|Kompresuj obraz|Połącz pliki PDF|Wyodrębnij strony|Przetwarzanie...|Najpierw wybierz plik|Pliki pozostają na tym urządzeniu|Przetwarzanie odbywa się w przeglądarce; nic nie jest wysyłane.|Wczytaj przykład|Wynik|Język|Darmowe narzędzia online|Szybkie i prywatne narzędzia do PDF, obrazów, tekstu, kodów QR i codziennych obliczeń.|Przykład|Tekst|Znaki|Słowa|Wiersze|Jakość|Maksymalna szerokość|Rozmiar oryginalny|Nowy rozmiar|Wybierz pliki|Strony|Zakres stron|Koszt|Cena|Opłata|Ilość|Rabat|Cena po rabacie|Zysk|Marża|Narzut|Sekundy|Milisekundy|Data i godzina|Od|Do|Długość|Masa|Temperatura|Celsjusz|Fahrenheit|Metry|Stopy|Kilogramy|Funty|Wpisz prawidłowy JSON|Nieprawidłowe dane|Gotowe|Błąd|Skopiowano|Pobierz wynik|Upuść pliki tutaj|Generuj ponownie|Kategoria|O tym narzędziu`,
    categories: `Programowanie|Obrazy|PDF|Biznes|Data i godzina|Konwertery`,
    tools: `Generator kodów QR~Twórz i pobieraj kody QR dla linków i tekstu bez wysyłania swoich danych.
Kompresor obrazów~Zmniejszaj rozmiar i wymiary obrazów JPG, PNG lub WebP w przeglądarce.
Łączenie plików PDF~Połącz wiele plików PDF w jeden dokument, zachowując kolejność stron.
Wyodrębnianie stron PDF~Zapisz wybrane strony lub zakresy stron z PDF jako nowy plik.
Formater JSON~Sprawdzaj, formatuj i minifikuj JSON z czytelnymi komunikatami o błędach.
Licznik tekstu~Policz słowa, znaki i wiersze oraz usuń powtarzające się wiersze.
Koder Base64 i URL~Koduj lub dekoduj tekst za pomocą Base64 i kodowania URL.
Kalkulator zysku~Oszacuj zysk, marżę i narzut po odliczeniu opłat i innych kosztów.
Kalkulator rabatu~Oblicz cenę po rabacie i oszczędność na podstawie procentu rabatu.
Konwerter znaczników czasu Unix~Zamień sekundy lub milisekundy Unix na daty lokalne i UTC.
Konwerter jednostek~Przeliczaj popularne jednostki długości, masy i temperatury.`,
    rtl: false
  },
  ru: {
    label: "Русский",
    ui: `Все инструменты|Поиск инструментов|Категории|Главная|Открыть инструмент|Назад к инструментам|Ввод|Вывод|Очистить|Копировать|Скачать|Создать|Преобразовать|Форматировать|Минифицировать|Сжать изображение|Объединить PDF|Извлечь страницы|Обработка...|Сначала выберите файл|Файлы остаются на этом устройстве|Обработка выполняется в браузере, файлы не загружаются.|Загрузить пример|Результат|Язык|Бесплатные онлайн-инструменты|Быстрые и приватные инструменты для PDF, изображений, текста, QR-кодов и повседневных расчётов.|Пример|Текст|Символы|Слова|Строки|Качество|Максимальная ширина|Исходный размер|Новый размер|Выбрать файлы|Страницы|Диапазон страниц|Себестоимость|Цена|Комиссия|Количество|Скидка|Цена со скидкой|Прибыль|Маржа|Наценка|Секунды|Миллисекунды|Дата и время|От|До|Длина|Вес|Температура|Цельсий|Фаренгейт|Метры|Футы|Килограммы|Фунты|Введите корректный JSON|Неверный ввод|Готово|Ошибка|Скопировано|Скачать результат|Перетащите файлы сюда|Создать ещё раз|Категория|Об инструменте`,
    categories: `Разработка|Изображения|PDF|Бизнес|Дата и время|Конвертеры`,
    tools: `Генератор QR-кодов~Создавайте и скачивайте QR-коды для ссылок и текста без загрузки данных.
Сжатие изображений~Уменьшайте размер файлов и меняйте размеры изображений JPG, PNG или WebP в браузере.
Объединение PDF~Объединяйте несколько PDF в один документ, сохраняя порядок страниц.
Извлечение страниц PDF~Сохраняйте выбранные страницы или диапазоны из PDF в новый файл.
Форматирование JSON~Проверяйте, форматируйте и минифицируйте JSON с понятными сообщениями об ошибках.
Счётчик текста~Считайте слова, символы и строки, а также удаляйте повторяющиеся строки.
Кодировщик Base64 и URL~Кодируйте и декодируйте текст с помощью Base64 и URL-кодирования.
Калькулятор прибыли~Рассчитайте прибыль, маржу и наценку после комиссий и других затрат.
Калькулятор скидки~Рассчитайте цену со скидкой и экономию по её проценту.
Конвертер Unix-времени~Преобразуйте Unix-секунды или миллисекунды в местную дату и UTC.
Конвертер единиц~Преобразуйте распространённые единицы длины, веса и температуры.`,
    rtl: false
  },
  th: {
    label: "ไทย",
    ui: `เครื่องมือทั้งหมด|ค้นหาเครื่องมือ|หมวดหมู่|หน้าแรก|เปิดเครื่องมือ|กลับไปยังเครื่องมือ|ข้อมูลเข้า|ข้อมูลออก|ล้าง|คัดลอก|ดาวน์โหลด|สร้าง|แปลง|จัดรูปแบบ|ย่อขนาด|บีบอัดรูปภาพ|รวม PDF|แยกหน้า|กำลังประมวลผล...|เลือกไฟล์ก่อน|ไฟล์จะอยู่ในอุปกรณ์นี้|ประมวลผลในเบราว์เซอร์และไม่มีการอัปโหลดข้อมูล|โหลดตัวอย่าง|ผลลัพธ์|ภาษา|เครื่องมือออนไลน์ฟรี|เครื่องมือรวดเร็วและเป็นส่วนตัวสำหรับ PDF รูปภาพ ข้อความ QR Code และการคำนวณทั่วไป|ตัวอย่าง|ข้อความ|อักขระ|คำ|บรรทัด|คุณภาพ|ความกว้างสูงสุด|ขนาดเดิม|ขนาดใหม่|เลือกไฟล์|หน้า|ช่วงหน้า|ต้นทุน|ราคา|ค่าธรรมเนียม|จำนวน|ส่วนลด|ราคาหลังลด|กำไร|อัตรากำไร|ส่วนบวกเพิ่ม|วินาที|มิลลิวินาที|วันที่และเวลา|จาก|ถึง|ความยาว|น้ำหนัก|อุณหภูมิ|เซลเซียส|ฟาเรนไฮต์|เมตร|ฟุต|กิโลกรัม|ปอนด์|กรอก JSON ที่ถูกต้อง|ข้อมูลไม่ถูกต้อง|สำเร็จ|ข้อผิดพลาด|คัดลอกแล้ว|ดาวน์โหลดผลลัพธ์|วางไฟล์ที่นี่|สร้างอีกครั้ง|หมวดหมู่|เกี่ยวกับเครื่องมือนี้`,
    categories: `นักพัฒนา|รูปภาพ|PDF|ธุรกิจ|วันที่และเวลา|ตัวแปลง`,
    tools: `ตัวสร้าง QR Code~สร้างและดาวน์โหลด QR Code สำหรับลิงก์และข้อความโดยไม่ต้องอัปโหลดข้อมูล
ตัวบีบอัดรูปภาพ~ลดขนาดไฟล์และปรับขนาดรูป JPG, PNG หรือ WebP ในเบราว์เซอร์
รวมไฟล์ PDF~รวมไฟล์ PDF หลายไฟล์เป็นเอกสารเดียวโดยรักษาลำดับหน้า
แยกหน้า PDF~บันทึกหน้าหรือช่วงหน้าที่เลือกจาก PDF เป็นไฟล์ใหม่
จัดรูปแบบ JSON~ตรวจสอบ จัดรูปแบบ และย่อ JSON พร้อมข้อความแจ้งข้อผิดพลาดที่เข้าใจง่าย
ตัวนับข้อความ~นับคำ อักขระ และบรรทัด พร้อมลบบรรทัดที่ซ้ำกัน
ตัวเข้ารหัส Base64 และ URL~เข้ารหัสหรือถอดรหัสข้อความด้วย Base64 และการเข้ารหัส URL
เครื่องคำนวณกำไร~ประเมินกำไร อัตรากำไร และส่วนบวกเพิ่มหลังหักค่าธรรมเนียมและต้นทุน
เครื่องคำนวณส่วนลด~คำนวณราคาหลังลดและยอดประหยัดจากเปอร์เซ็นต์ส่วนลด
ตัวแปลง Unix timestamp~แปลงวินาทีหรือมิลลิวินาที Unix เป็นวันที่ท้องถิ่นและ UTC
ตัวแปลงหน่วย~แปลงหน่วยความยาว น้ำหนัก และอุณหภูมิที่ใช้บ่อย`,
    rtl: false
  },
  tr: {
    label: "Türkçe",
    ui: `Tüm araçlar|Araçlarda ara|Kategoriler|Ana sayfa|Aracı aç|Araçlara dön|Girdi|Çıktı|Temizle|Kopyala|İndir|Oluştur|Dönüştür|Biçimlendir|Küçült|Görseli sıkıştır|PDF'leri birleştir|Sayfaları çıkar|İşleniyor...|Önce bir dosya seçin|Dosyalar bu cihazda kalır|İşlem tarayıcıda yapılır; hiçbir şey yüklenmez.|Örnek yükle|Sonuç|Dil|Ücretsiz Çevrimiçi Araçlar|PDF, görsel, metin, QR kodu ve günlük hesaplamalar için hızlı ve gizli araçlar.|Örnek|Metin|Karakter|Kelime|Satır|Kalite|Maksimum genişlik|Orijinal boyut|Yeni boyut|Dosyaları seç|Sayfalar|Sayfa aralığı|Maliyet|Fiyat|Ücret|Miktar|İndirim|İndirimli fiyat|Kâr|Marj|Kâr oranı|Saniye|Milisaniye|Tarih ve saat|Başlangıç|Bitiş|Uzunluk|Ağırlık|Sıcaklık|Santigrat|Fahrenhayt|Metre|Fit|Kilogram|Libre|Geçerli JSON girin|Geçersiz girdi|Başarılı|Hata|Kopyalandı|Sonucu indir|Dosyaları buraya bırakın|Yeniden oluştur|Kategori|Bu araç hakkında`,
    categories: `Geliştirici|Görseller|PDF|İşletme|Tarih ve saat|Dönüştürücüler`,
    tools: `QR kodu oluşturucu~Verilerinizi yüklemeden bağlantılar ve metinler için indirilebilir QR kodları oluşturun.
Görsel sıkıştırıcı~JPG, PNG veya WebP görsellerin boyutunu ve ölçülerini tarayıcıda küçültün.
PDF dosyalarını birleştir~Birden fazla PDF'yi sayfa sırasını koruyarak tek belgede birleştirin.
PDF sayfalarını çıkar~Seçilen sayfaları veya aralıkları yeni bir PDF dosyasına kaydedin.
JSON biçimlendirici~JSON'u doğrulayın, biçimlendirin veya küçültün; anlaşılır hata mesajları görün.
Metin sayacı~Kelime, karakter ve satırları sayın; yinelenen satırları kaldırın.
Base64 ve URL kodlayıcı~Metni Base64 ve URL kodlamasıyla kodlayın veya çözün.
Kâr hesaplayıcı~Ücret ve diğer maliyetlerden sonra kârı, marjı ve kâr oranını tahmin edin.
İndirim hesaplayıcı~İndirim yüzdesine göre indirimli fiyatı ve tasarrufu hesaplayın.
Unix zaman damgası dönüştürücü~Unix saniye veya milisaniyelerini yerel ve UTC tarihlerine dönüştürün.
Birim dönüştürücü~Yaygın uzunluk, ağırlık ve sıcaklık birimlerini dönüştürün.`,
    rtl: false
  },
  uk: {
    label: "Українська",
    ui: `Усі інструменти|Пошук інструментів|Категорії|Головна|Відкрити інструмент|Назад до інструментів|Вхідні дані|Результат|Очистити|Копіювати|Завантажити|Створити|Перетворити|Форматувати|Мініфікувати|Стиснути зображення|Об’єднати PDF|Витягти сторінки|Обробка...|Спочатку виберіть файл|Файли залишаються на цьому пристрої|Обробка відбувається у браузері; нічого не завантажується.|Завантажити приклад|Результат|Мова|Безкоштовні онлайн-інструменти|Швидкі приватні інструменти для PDF, зображень, тексту, QR-кодів і щоденних обчислень.|Приклад|Текст|Символи|Слова|Рядки|Якість|Максимальна ширина|Початковий розмір|Новий розмір|Вибрати файли|Сторінки|Діапазон сторінок|Собівартість|Ціна|Комісія|Кількість|Знижка|Ціна зі знижкою|Прибуток|Маржа|Націнка|Секунди|Мілісекунди|Дата й час|Від|До|Довжина|Вага|Температура|Цельсій|Фаренгейт|Метри|Фути|Кілограми|Фунти|Введіть коректний JSON|Некоректні дані|Готово|Помилка|Скопійовано|Завантажити результат|Перетягніть файли сюди|Створити ще раз|Категорія|Про цей інструмент`,
    categories: `Розробка|Зображення|PDF|Бізнес|Дата й час|Конвертери`,
    tools: `Генератор QR-кодів~Створюйте й завантажуйте QR-коди для посилань і тексту без передавання даних.
Стиснення зображень~Зменшуйте розмір файлів і змінюйте розміри JPG, PNG або WebP у браузері.
Об’єднання PDF~Об’єднуйте кілька PDF в один документ зі збереженням порядку сторінок.
Витягування сторінок PDF~Зберігайте вибрані сторінки або діапазони PDF в новому файлі.
Форматувач JSON~Перевіряйте, форматуйте й мініфікуйте JSON із зрозумілими повідомленнями про помилки.
Лічильник тексту~Рахуйте слова, символи та рядки, а також видаляйте дублікати рядків.
Кодувальник Base64 і URL~Кодуйте або декодуйте текст за допомогою Base64 та URL-кодування.
Калькулятор прибутку~Оцініть прибуток, маржу й націнку після комісій та інших витрат.
Калькулятор знижки~Обчисліть ціну зі знижкою та суму заощадження за відсотком.
Конвертер Unix-часу~Перетворюйте секунди або мілісекунди Unix на місцевий час і UTC.
Конвертер одиниць~Перетворюйте поширені одиниці довжини, ваги й температури.`,
    rtl: false
  },
  vi: {
    label: "Tiếng Việt",
    ui: `Tất cả công cụ|Tìm công cụ|Danh mục|Trang chủ|Mở công cụ|Quay lại danh sách|Đầu vào|Đầu ra|Xóa|Sao chép|Tải xuống|Tạo|Chuyển đổi|Định dạng|Thu gọn|Nén ảnh|Gộp PDF|Trích xuất trang|Đang xử lý...|Vui lòng chọn tệp trước|Tệp vẫn ở trên thiết bị này|Xử lý trong trình duyệt; không có dữ liệu nào được tải lên.|Tải ví dụ|Kết quả|Ngôn ngữ|Công cụ trực tuyến miễn phí|Công cụ nhanh và riêng tư cho PDF, hình ảnh, văn bản, mã QR và phép tính hằng ngày.|Ví dụ|Văn bản|Ký tự|Từ|Dòng|Chất lượng|Chiều rộng tối đa|Kích thước ban đầu|Kích thước mới|Chọn tệp|Trang|Phạm vi trang|Chi phí|Giá|Phí|Số lượng|Giảm giá|Giá sau giảm|Lợi nhuận|Biên lợi nhuận|Tỷ lệ cộng thêm|Giây|Mili giây|Ngày và giờ|Từ|Đến|Chiều dài|Khối lượng|Nhiệt độ|Độ C|Độ F|Mét|Feet|Kilôgam|Pound|Nhập JSON hợp lệ|Đầu vào không hợp lệ|Thành công|Lỗi|Đã sao chép|Tải kết quả|Thả tệp vào đây|Tạo lại|Danh mục|Giới thiệu công cụ`,
    categories: `Nhà phát triển|Hình ảnh|PDF|Kinh doanh|Ngày và giờ|Bộ chuyển đổi`,
    tools: `Trình tạo mã QR~Tạo và tải mã QR cho liên kết hoặc văn bản mà không tải dữ liệu lên.
Nén hình ảnh~Giảm dung lượng và đổi kích thước ảnh JPG, PNG hoặc WebP ngay trong trình duyệt.
Gộp tệp PDF~Gộp nhiều tệp PDF thành một tài liệu và giữ nguyên thứ tự trang.
Trích xuất trang PDF~Lưu các trang hoặc phạm vi trang đã chọn thành một tệp PDF mới.
Định dạng JSON~Kiểm tra, định dạng và thu gọn JSON với thông báo lỗi dễ hiểu.
Đếm văn bản~Đếm từ, ký tự và dòng, đồng thời xóa các dòng trùng lặp.
Bộ mã hóa Base64 và URL~Mã hóa hoặc giải mã văn bản bằng Base64 và mã hóa URL.
Máy tính lợi nhuận~Ước tính lợi nhuận, biên lợi nhuận và tỷ lệ cộng thêm sau phí và chi phí.
Máy tính giảm giá~Tính giá sau giảm và số tiền tiết kiệm theo phần trăm giảm giá.
Bộ chuyển đổi dấu thời gian Unix~Đổi giây hoặc mili giây Unix thành ngày giờ địa phương và UTC.
Bộ chuyển đổi đơn vị~Đổi các đơn vị phổ biến về chiều dài, khối lượng và nhiệt độ.`,
    rtl: false
  }
};

const extraUi = {
  en: `Uppercase|Lowercase|Remove duplicate lines|Trim lines|Now|Format date|Select a category|Quality: {value}%|Create PDF|Download PNG|Color|Timestamp|Unit|Savings|Enter your costs and price to estimate your profit.`,
  "zh-CN": `转为大写|转为小写|删除重复行|清理行首尾空格|现在|格式化日期|选择分类|质量：{value}%|生成 PDF|下载 PNG|颜色|时间戳|单位|节省金额|输入成本和售价以估算利润。`,
  "zh-TW": `轉為大寫|轉為小寫|刪除重複行|清理行首尾空格|現在|格式化日期|選擇分類|品質：{value}%|產生 PDF|下載 PNG|顏色|時間戳記|單位|節省金額|輸入成本與售價以估算利潤。`,
  es: `Mayúsculas|Minúsculas|Quitar líneas duplicadas|Quitar espacios de las líneas|Ahora|Formatear fecha|Elegir una categoría|Calidad: {value}%|Crear PDF|Descargar PNG|Color|Marca de tiempo|Unidad|Ahorro|Introduce tus costes y precio para estimar el beneficio.`,
  "pt-BR": `Maiúsculas|Minúsculas|Remover linhas duplicadas|Remover espaços das linhas|Agora|Formatar data|Escolher uma categoria|Qualidade: {value}%|Criar PDF|Baixar PNG|Cor|Carimbo de data e hora|Unidade|Economia|Informe custos e preço para estimar o lucro.`,
  fr: `Majuscules|Minuscules|Supprimer les lignes en double|Supprimer les espaces des lignes|Maintenant|Formater la date|Choisir une catégorie|Qualité : {value}%|Créer un PDF|Télécharger le PNG|Couleur|Horodatage|Unité|Économie|Saisissez vos coûts et votre prix pour estimer le bénéfice.`,
  de: `Großbuchstaben|Kleinbuchstaben|Doppelte Zeilen entfernen|Leerzeichen in Zeilen entfernen|Jetzt|Datum formatieren|Kategorie auswählen|Qualität: {value}%|PDF erstellen|PNG herunterladen|Farbe|Zeitstempel|Einheit|Ersparnis|Gib Kosten und Preis ein, um den Gewinn zu schätzen.`,
  ja: `大文字にする|小文字にする|重複行を削除|行の空白を削除|現在|日付を整形|カテゴリーを選択|品質: {value}%|PDFを作成|PNGをダウンロード|色|タイムスタンプ|単位|節約額|原価と価格を入力して利益を計算します。`,
  ko: `대문자로 변환|소문자로 변환|중복 줄 삭제|줄 공백 제거|현재|날짜 서식 지정|카테고리 선택|품질: {value}%|PDF 만들기|PNG 다운로드|색상|타임스탬프|단위|절약 금액|비용과 가격을 입력해 이익을 계산하세요.`,
  hi: `बड़े अक्षर|छोटे अक्षर|दोहराई पंक्तियाँ हटाएँ|पंक्तियों के खाली स्थान हटाएँ|अभी|तारीख फ़ॉर्मैट करें|श्रेणी चुनें|गुणवत्ता: {value}%|PDF बनाएँ|PNG डाउनलोड करें|रंग|टाइमस्टैम्प|इकाई|बचत|लाभ का अनुमान लगाने के लिए लागत और कीमत दर्ज करें।`,
  ar: `أحرف كبيرة|أحرف صغيرة|حذف الأسطر المكررة|إزالة المسافات من الأسطر|الآن|تنسيق التاريخ|اختر فئة|الجودة: {value}%|إنشاء PDF|تنزيل PNG|اللون|الطابع الزمني|الوحدة|التوفير|أدخل التكلفة والسعر لتقدير الربح.`,
  ur: `بڑے حروف|چھوٹے حروف|دہرائی گئی سطریں ہٹائیں|سطروں کے خالی حروف ہٹائیں|ابھی|تاریخ فارمیٹ کریں|زمرہ منتخب کریں|معیار: {value}%|PDF بنائیں|PNG ڈاؤن لوڈ کریں|رنگ|ٹائم اسٹیمپ|اکائی|بچت|منافع کا اندازہ لگانے کے لیے لاگت اور قیمت درج کریں۔`,
  bn: `বড় হাতের অক্ষর|ছোট হাতের অক্ষর|পুনরাবৃত্ত লাইন সরান|লাইনের ফাঁকা অংশ সরান|এখন|তারিখ ফরম্যাট|বিভাগ বেছে নিন|মান: {value}%|PDF তৈরি|PNG ডাউনলোড|রং|টাইমস্ট্যাম্প|একক|সাশ্রয়|লাভের হিসাব পেতে খরচ ও দাম লিখুন।`,
  id: `Huruf besar|Huruf kecil|Hapus baris duplikat|Hapus spasi pada baris|Sekarang|Format tanggal|Pilih kategori|Kualitas: {value}%|Buat PDF|Unduh PNG|Warna|Timestamp|Satuan|Penghematan|Masukkan biaya dan harga untuk memperkirakan laba.`,
  it: `Maiuscolo|Minuscolo|Rimuovi righe duplicate|Rimuovi spazi dalle righe|Ora|Formatta data|Seleziona una categoria|Qualità: {value}%|Crea PDF|Scarica PNG|Colore|Timestamp|Unità|Risparmio|Inserisci costi e prezzo per stimare il profitto.`,
  nl: `Hoofdletters|Kleine letters|Dubbele regels verwijderen|Spaties in regels verwijderen|Nu|Datum formatteren|Kies een categorie|Kwaliteit: {value}%|PDF maken|PNG downloaden|Kleur|Tijdstempel|Eenheid|Besparing|Voer kosten en prijs in om de winst te schatten.`,
  pl: `Wielkie litery|Małe litery|Usuń zduplikowane wiersze|Usuń spacje z wierszy|Teraz|Formatuj datę|Wybierz kategorię|Jakość: {value}%|Utwórz PDF|Pobierz PNG|Kolor|Znacznik czasu|Jednostka|Oszczędność|Wpisz koszty i cenę, aby oszacować zysk.`,
  ru: `Верхний регистр|Нижний регистр|Удалить повторяющиеся строки|Удалить пробелы в строках|Сейчас|Форматировать дату|Выберите категорию|Качество: {value}%|Создать PDF|Скачать PNG|Цвет|Метка времени|Единица измерения|Экономия|Укажите расходы и цену, чтобы оценить прибыль.`,
  th: `ตัวพิมพ์ใหญ่|ตัวพิมพ์เล็ก|ลบบรรทัดที่ซ้ำ|ลบช่องว่างในบรรทัด|ตอนนี้|จัดรูปแบบวันที่|เลือกหมวดหมู่|คุณภาพ: {value}%|สร้าง PDF|ดาวน์โหลด PNG|สี|การประทับเวลา|หน่วย|เงินที่ประหยัดได้|ป้อนต้นทุนและราคาเพื่อคำนวณกำไรโดยประมาณ`,
  tr: `Büyük harf|Küçük harf|Yinelenen satırları kaldır|Satır boşluklarını temizle|Şimdi|Tarihi biçimlendir|Kategori seçin|Kalite: {value}%|PDF oluştur|PNG indir|Renk|Zaman damgası|Birim|Tasarruf|Kârı tahmin etmek için maliyet ve fiyatı girin.`,
  uk: `Верхній регістр|Нижній регістр|Видалити повторювані рядки|Прибрати пробіли в рядках|Зараз|Форматувати дату|Виберіть категорію|Якість: {value}%|Створити PDF|Завантажити PNG|Колір|Мітка часу|Одиниця|Заощадження|Введіть витрати й ціну, щоб оцінити прибуток.`,
  vi: `Chữ hoa|Chữ thường|Xóa dòng trùng lặp|Xóa khoảng trắng trong dòng|Bây giờ|Định dạng ngày|Chọn danh mục|Chất lượng: {value}%|Tạo PDF|Tải PNG|Màu sắc|Dấu thời gian|Đơn vị|Tiền tiết kiệm|Nhập chi phí và giá bán để ước tính lợi nhuận.`
};

function buildLocale(row, code) {
  const creator = creatorCopy[code];
  const shortVideo = shortVideoCopy[code];
  const allUiValues = row.ui.split("|");
  const uiValues = allUiValues.slice(0, uiKeys.length);
  const rowExtraValues = allUiValues.slice(uiKeys.length);
  const mappedExtraValues = extraUi[code].split("|");
  const extraValues = rowExtraValues.length === extraUiKeys.length
    ? rowExtraValues
    : rowExtraValues.length === extraUiKeys.length - 5
      ? [...rowExtraValues, ...mappedExtraValues.slice(-5)]
      : mappedExtraValues;
  const categoryValues = row.categories.split("|");
  const toolRows = row.tools.trim().split("\n").map((line) => line.split("~"));
  if (uiValues.length !== uiKeys.length) {
    throw new Error(`${row.label}: expected ${uiKeys.length} UI strings, received ${uiValues.length}`);
  }
  if (extraValues.length !== extraUiKeys.length) {
    throw new Error(`${row.label}: expected ${extraUiKeys.length} extra UI strings, received ${extraValues.length}`);
  }
  const baseCategoryKeys = categoryKeys.filter((key) => !["creator", "shortVideo"].includes(key));
  if (!creator || !shortVideo || categoryValues.length !== baseCategoryKeys.length) {
    throw new Error(`${row.label}: expected ${baseCategoryKeys.length} categories, received ${categoryValues.length}`);
  }
  if (toolRows.length !== toolSlugs.length || toolRows.some((tool) => tool.length !== 2)) {
    throw new Error(`${row.label}: expected ${toolSlugs.length} tool title/description pairs`);
  }
  const ui = Object.fromEntries([
    ...uiKeys.map((key, index) => [key, uiValues[index]]),
    ...extraUiKeys.map((key, index) => [key, extraValues[index]])
  ]);
  const categories = {
    shortVideo: shortVideo.category,
    creator: creator.ui.creatorCategory,
    ...Object.fromEntries(baseCategoryKeys.map((key, index) => [key, categoryValues[index]]))
  };
  const tools = Object.fromEntries(toolSlugs.map((slug, index) => {
    const [title, description] = toolRows[index];
    return [slug, { title, description, intro: `${description} ${ui.browserOnly}` }];
  }));
  return {
    label: row.label,
    rtl: row.rtl,
    ui: { ...ui, ...creator.ui, ...shortVideo.ui },
    categories,
    tools: { ...tools, ...creator.tools, ...shortVideo.tools }
  };
}

export const locales = Object.fromEntries(
  supportedLocales.map((code) => [code, buildLocale(rows[code], code)])
);
