import type { Project } from "../types";

// Original projects. Projects added via the local admin live in public/projects.json
// and are prepended at runtime.
export const projects: Project[] = [
  {
    title: "Bank Churn Prediction",
    category: "Prediction",
    description:
      "bank churn prediksi menggunakan model XGboost dan random forest untuk mengidentifikasi kemungkinan nasabah berhenti menggunakan layanan bank berdasarkan pola data pelanggan.",
    image:
      "https://th.bing.com/th/id/OIP.LYHzqIMKNO1742iwEkKvfAHaEK?w=293&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/17mLH-vkJK4ChsrS91WxbgQu00wva_KpA/preview",
    githubLink: "https://github.com/Janlearns/bank_churn_data_prediction",
  },
  {
    title: "Phone Price Prediction",
    category: "Prediction",
    description:
      "memprediksi harga smartphone berdasarkan spesifikasi seperti RAM, storage, kamera, dan fitur lainnya menggunakan teknik machine learning.",
    image:
      "https://th.bing.com/th/id/OIP.4OYWnhVW-KBGlQfjk4IAfwHaEs?w=241&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1dXHjuUpvANFbm_jFCQg4p61nSQu9Xfrt/preview",
    githubLink: "https://github.com/Janlearns/HandPhonePricePrediction",
  },
  {
    title: "Convolutional Neural Network",
    category: "Model",
    description:
      "merupakan arsitektur CNN yang digunakan untuk memahami cara kerja convolutional layer, pooling layer, dan proses ekstraksi fitur pada data gambar.",
    image:
      "https://th.bing.com/th/id/OIP.AovBM3nLjKFL8SexWcYydAHaCd?w=334&h=116&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1GfJDa8IY-O3r0MwDg-hQ8P3g3BVNhfwM/preview",
    githubLink:
      "https://github.com/Janlearns/CNN-Convolutional-Neural-Network-",
  },
  {
    title: "Prediksi Harga Mobil",
    category: "Prediction",
    description:
      "memprediksi harga mobil berdasarkan fitur seperti tahun produksi, tipe kendaraan, kapasitas mesin, dan kondisi kendaraan menggunakan model regresi.",
    image:
      "https://th.bing.com/th/id/OIP.Aow260ppzEzBwoBTBNn53wHaE7?w=272&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1PMJJqy0cS1NYE1FYB7-LJ4vTt3Ulkckj/preview",
    githubLink: "https://github.com/Janlearns/CarPricePrediction",
  },
  {
    title: "LSTM project",
    category: "Model",
    description:
      "mempelajari arsitektur LSTM untuk memahami cara model deep learning memproses data sequential seperti teks atau time series.",
    image:
      "https://th.bing.com/th/id/OIP.46vRqaIYX_HIdwpeDT9RdQHaEc?w=286&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/114JR1DrR9uEsQy7tfBK_dvMwIWk6gKta/preview",
    githubLink: "https://github.com/Janlearns/RNN_project",
  },
  {
    title: "Deep Learning Project (DNN, CNN, RNN & LSTM)",
    category: "Model",
    description:
      "mempelajari berbagai jenis model deep learning seperti DNN, CNN, RNN, dan LSTM untuk memahami cara kerja dan aplikasi masing-masing model dalam berbagai jenis data.",
    image:
      "https://media.geeksforgeeks.org/wp-content/cdn-uploads/20230602113310/Neural-Networks-Architecture.png",
    link: "https://drive.google.com/file/d/1t9fInIessxj3Mv6l9wGWpCKYi0-1y_iU/preview",
    githubLink: "https://github.com/Janlearns/DNN_CNN_and_RNN-LSTM",
  },
  {
    title: "Analysis Sentiment With Pytorch and Data dummy",
    category: "Model",
    description: "mempelajari analisis sentimen menggunakan PyTorch.",
    image:
      "https://th.bing.com/th/id/OIP.xJ5Rk076M2suKRijzjDg9AAAAA?w=335&h=131&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1JpP5LqyjDJl1izgCrD77_TcGcWNSDNTk/preview",
    githubLink:
      "https://github.com/Janlearns/belajar/tree/main/pytorch/project_mandiri",
  },
  {
    title: "First Chatbot",
    category: "Chatbot",
    description: "membuat chatbot pertama dan sederhana.",
    image:
      "https://th.bing.com/th/id/OIP.txNbJOzEBa1Jq9_xj1ac_wHaE8?w=257&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1lFoQBDCEYUZCCIGuMRDq9aDj7zXZq7sb/preview",
    githubLink:
      "https://github.com/Janlearns/NLP_and_LLM/tree/main/project_1",
  },
  {
    title: "Named Entity Recognition (NER)",
    category: "NLP",
    description:
      "mempelajari teknik Named Entity Recognition (NER) untuk mengidentifikasi dan mengklasifikasikan entitas penting dalam teks seperti nama orang, organisasi, lokasi, dan lainnya.",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.q7alaeu3JfmJZH2xuSLECQHaD0?rs=1&pid=ImgDetMain&o=7&rm=3",
    link: "https://drive.google.com/file/d/1bVO19jUJk6iRzKNsRsRaLGaJ7xF25QTO/preview",
    githubLink: "https://github.com/Janlearns/NER_indonesia",
  },
  {
    title: "Brand Langchain Chatbot",
    category: "Chatbot",
    description:
      "membuat chatbot menggunakan framework Langchain yang dapat memahami konteks percakapan dan memberikan respons yang relevan berdasarkan input pengguna.",
    image:
      "https://th.bing.com/th/id/OIP.NROQIh-rERI1-guNTImYnQHaES?w=305&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1l-cMlIIN8UWvTyUqcd_yqBqHKgzG66ki/preview",
    githubLink: "https://github.com/Janlearns/Chatbot_outfit_langchain",
  },
  {
    title: "RAG untuk tingkat kemiskinan di indonesia",
    category: "RAG",
    description:
      "mempelajari penggunaan Retrieval-Augmented Generation (RAG) untuk menganalisis dan memahami tingkat kemiskinan di Indonesia.",
    image:
      "https://thf.bing.com/th/id/OIP.sF2H81QANUWrJy0dCZQGEQHaEO?w=257&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1SBtt2pvuOgWd6IU9Ga5TWP7fq2xZ8Lom/preview",
    githubLink:
      "https://github.com/Janlearns/RAG_untuk_tingkat_kemiskinan_di_indonesia",
  },
  {
    title: "Recommendation System",
    category: "Recommender System",
    description:
      "membuat sistem rekomendasi untuk memberikan saran film berdasarkan genre dan juga rating.",
    image:
      "https://thf.bing.com/th/id/OIP.dibdIKbpXLaIJ6dA6clKCwHaHa?w=156&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/1HQc7x2XKBYmvzTyYz_7xgWMmd1xJ91u9/preview",
    githubLink: "https://github.com/Janlearns/recomendation_system",
  },
  {
    title: "Contexflow-AI",
    category: "Chatbot",
    description:
      "membuat chatbot dengan model fine-tune agar mengerti konteks percakapan.",
    image:
      "https://th.bing.com/th/id/OIP.aNwH6c5khuxM9ZcUMlp3JAHaE8?w=236&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    link: "https://drive.google.com/file/d/13iobZTWeFY-lt3TlTNaTL2WWhbz3OV1-/preview",
    githubLink: "https://github.com/Janlearns/contextflow_ai_fine_tuning",
    demo: "https://janlearns-contextflow.streamlit.app/?embed=true&embed_options=dark_theme",
  },
];
