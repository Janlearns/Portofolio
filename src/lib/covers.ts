/* The cover catalogue: which drawings exist, what the admin form calls them, and which
   words in a category or title point to them. */

export const COVERS: { id: string; label: string; words: string }[] = [
  { id: "prediction", label: "Prediksi", words: "prediction prediksi forecast forecasting regresi regression time series harga" },
  { id: "model", label: "Neural network", words: "model neural deep learning cnn rnn lstm transformer training ai" },
  { id: "chatbot", label: "Percakapan", words: "chatbot chat bot asisten assistant percakapan agent whatsapp telegram" },
  { id: "nlp", label: "Teks & token", words: "nlp text teks bahasa language ner token translation terjemahan ringkasan summarization" },
  { id: "rag", label: "Dokumen ke jawaban", words: "rag retrieval dokumen document llm knowledge search pencarian" },
  { id: "recommender", label: "Rekomendasi", words: "recommender system recommendation rekomendasi recomendation" },
  { id: "scatter", label: "Clustering", words: "clustering cluster segmentasi segmentation kmeans data science statistik statistics" },
  { id: "website", label: "Website", words: "web website situs frontend landing page html react laravel wordpress portfolio blog sistem informasi" },
  { id: "cyber", label: "Keamanan siber", words: "cyber security keamanan siber cybersecurity hacking pentest malware phishing enkripsi kriptografi password firewall ctf" },
  { id: "mobile", label: "Aplikasi mobile", words: "mobile android ios flutter kotlin swift app aplikasi hp" },
  { id: "vision", label: "Computer vision", words: "computer vision image gambar citra object detection deteksi objek yolo opencv wajah face ocr kamera" },
  { id: "dashboard", label: "Dashboard", words: "dashboard business intelligence bi tableau power looker visualisasi visualization analytics analisis analysis" },
  { id: "database", label: "Database", words: "database basis data sql postgresql mysql mongodb warehouse" },
  { id: "code", label: "Kode", words: "code kode programming software desktop cli tool library python java script extension ekstensi" },
  { id: "api", label: "API & backend", words: "api backend rest graphql microservice server integrasi json" },
  { id: "cloud", label: "Cloud & DevOps", words: "cloud devops docker kubernetes aws gcp azure deploy deployment mlops ci cd" },
  { id: "iot", label: "IoT & sensor", words: "iot arduino esp32 sensor embedded internet of things hardware elektronik smart home" },
  { id: "game", label: "Game", words: "game gim unity godot gaming permainan" },
  { id: "audio", label: "Audio & suara", words: "audio suara speech voice musik music sound podcast whisper" },
  { id: "shop", label: "Toko online", words: "ecommerce e-commerce toko shop online store marketplace kasir pos penjualan sales retail" },
  { id: "finance", label: "Keuangan", words: "finance keuangan saham stock trading crypto bank fintech investasi" },
  { id: "health", label: "Kesehatan", words: "health kesehatan medis medical penyakit rumah sakit hospital diagnosis jantung" },
  { id: "education", label: "Edukasi", words: "education edukasi pendidikan sekolah kampus e-learning elearning kursus quiz" },
  { id: "robot", label: "Robot", words: "robot robotic robotics robotika reinforcement" },
  { id: "blockchain", label: "Blockchain", words: "blockchain web3 smart contract nft ethereum" },
  { id: "network", label: "Jaringan", words: "network jaringan graph graf cisco mikrotik social sosial" },
  { id: "design", label: "Desain UI/UX", words: "design desain ui ux figma prototype branding logo grafis" },
  { id: "automation", label: "Otomasi", words: "automation otomasi otomatisasi workflow n8n zapier scraping scraper rpa" },
  { id: "map", label: "Peta & lokasi", words: "map peta lokasi gis geospatial geografis rute transportasi travel wisata" },
  { id: "generative", label: "AI generatif", words: "generative generatif gan diffusion image generation content konten creator" },
  { id: "sentiment", label: "Sentimen", words: "sentiment sentimen analysis analisis emosi emotion review ulasan opini" },
  { id: "pipeline", label: "Pipeline data", words: "etl pipeline data engineering airflow spark kafka engineer" },
  { id: "tree", label: "Pohon keputusan", words: "decision tree pohon keputusan random forest xgboost klasifikasi classification" },
  { id: "matrix", label: "Matriks evaluasi", words: "matrix confusion evaluasi evaluation heatmap korelasi correlation benchmark" },
  { id: "report", label: "Laporan & riset", words: "report laporan riset research paper jurnal skripsi makalah studi eda" },
  { id: "wallpaper", label: "Pemandangan", words: "wallpaper foto photo photography fotografi seni art lingkungan cuaca" },
  { id: "video", label: "Video", words: "video film animasi animation youtube streaming editing" },
];

const split = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);

/** Cover ids that fit the text, best first. Empty when nothing matches. */
export function suggestCovers(text: string): string[] {
  const words = split(text);
  return COVERS.map((c) => {
    const keys = split(c.words);
    let score = 0;
    for (const w of words) {
      if (keys.includes(w)) score += 3;
      else if (w.length > 3 && keys.some((k) => k.length > 3 && (k.startsWith(w) || w.startsWith(k)))) score += 1;
    }
    return { id: c.id, score };
  })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((c) => c.id);
}

export const isCover = (id: string) => COVERS.some((c) => c.id === id);

/** What a project shows: its own choice, else the best match for its category. */
export const coverFor = (category: string, chosen?: string) =>
  chosen && isCover(chosen) ? chosen : (suggestCovers(category)[0] ?? "scatter");
