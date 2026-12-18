# Akshay Kumar

<div align="center">
  <a href="https://www.linkedin.com/in/akshaysatyam2/">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="https://github.com/akshaysatyam2">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="https://www.kaggle.com/akshaysatyam2">
    <img src="https://img.shields.io/badge/Kaggle-20BEFF?style=for-the-badge&logo=kaggle&logoColor=white" alt="Kaggle"/>
  </a>
  <a href="https://huggingface.co/akshaysatyam2">
    <img src="https://img.shields.io/badge/Hugging_Face-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black" alt="Hugging Face"/>
  </a>
  <a href="https://medium.com/@akshaysatyam2/my-journey-building-a-diffusion-model-from-scratch-21dfe2fd98e5">
    <img src="https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white" alt="Medium"/>
  </a>
  <a href="https://akshaysatyam2.github.io/akshaysatyam2/">
    <img src="https://img.shields.io/badge/Portfolio-00F0FF?style=for-the-badge&logo=google-chrome&logoColor=black" alt="Portfolio"/>
  </a>
</div>

<br/>

<div align="center">
  <img src="https://komarev.com/ghpvc/?username=akshaysatyam2&label=Profile+Views&color=00f0ff&style=flat-square" alt="Profile Views"/>
</div>

---

## 👨‍💻 Summary & About Me

**Computer Vision & Applied AI/ML Engineer**

Specializing in production real-time computer vision (YOLO-family architectures, instance segmentation, multi-object tracking, 3D vision), multimodal AI verification pipelines, agentic RAG systems, and edge/cloud inference (DeepStream, ONNX Runtime, Kafka, MQTT, Docker, FastAPI, Flask). I focus on taking models beyond clean benchmarks and making them reliable under occlusion, shifting lighting, strict hardware limits, and human-in-the-loop (HITL) enterprise workflows.

> 🌐 **Interactive Multilingual Portfolio (10 Languages, Dark/Light Themes):** [akshaysatyam2.github.io/akshaysatyam2](https://akshaysatyam2.github.io/akshaysatyam2/)

---

## 🛠️ Technical Skills

- **Programming:** Python, SQL, Java, JavaScript / HTML / CSS
- **Computer Vision:** Object Detection, Instance Segmentation, Multi-Object Tracking (IoU, SORT), 3D Multi-View Geometry & LiDAR, Pose Estimation, ANPR / OCR (EasyOCR, Tesseract), Facial Recognition (FRS), Video Analytics
- **Deep Learning & Multimodal AI:** PyTorch, TensorFlow, YOLO26 / YOLOv11 / YOLOv8, RT-DETR, MobileNetV2, OSNet Re-ID, Secured VLMs, Google Gemini, Claude (AWS Bedrock), LLMs, Hybrid GraphRAG, LongLLMLingua
- **Video & Edge Inference:** NVIDIA DeepStream, ONNX Runtime (CUDA / OpenVINO / CPU), OpenCV, Open3D, MediaPipe, WebRTC / PyAV, Multi-threading, Process Pooling
- **Deployment, Cloud & Data:** Docker, FastAPI, Flask, Kafka, MQTT (HiveMQ), Qdrant, FAISS, PostgreSQL, SQLite, Linux, AWS, Azure, GCP

---

## 🏆 Featured Case Study: Automated Vehicle Damage Assessment & AI Insurance Claim Verification System

- **Role:** Freelance AI / Computer Vision Engineer (Client Contract)
- **Domain:** Automotive Insurance Tech, Computer Vision, Multimodal AI, Human-in-the-Loop (HITL) Automation
- **Core Stack:** Python, Ultralytics YOLO26n-seg, YOLO26n, Secured Vision-Language Model (VLM), Google Gemini (Deep Escalation), OpenCV, Flask, JSON API, PDF Report Generation

### Overview

Built an end-to-end computer vision and multimodal AI pipeline to automate vehicle insurance claim inspection, damage verification, and part-level adjudication from standardized walkaround media and claimant documentation. Validated production performance on a primary target vehicle model and completed a separate paid technical handover training the client's internal engineer to replicate and scale the pipeline across additional vehicle types.

### Key Scope & Verified Metrics

- **Vehicle Part Instance Segmentation (`YOLO26n-seg`):** **72% Mask mAP@0.5**
- **Vehicle Damage Detection (`YOLO26n`):** **65% mAP@0.5**
- **Media Protocol:** 1 structured 360° clockwise walkaround video (starting from center) + 6–7 synchronized high-resolution still images per claim (plus optional *"Additional Damage"* text and image uploads for hidden/occluded parts)
- **Output & Reporting:** Structured JSON payload rendered in a Flask inspection dashboard with part-level `Approved` / `Not Approved` rationales and printable PDF claim reports
- **Delivery & Handover:** Validated end-to-end production pipeline on 1 target vehicle model + separate paid technical training enabling the client's engineer to retrain and scale across new vehicle models

### End-to-End Architecture Flow

```mermaid
flowchart TD
    A["Flask Web App: 360° Clockwise Walkaround Video + 6-7 High-Res Stills + Incident Docs + Additional Damage"] --> B["Stage 1: Part Instance Segmentation (YOLO26n-seg | 72% Mask mAP@0.5)"]
    B --> C["Stage 2: Part-Level Damage Detection (YOLO26n + OpenCV | 65% mAP@0.5)"]
    C --> D["Stage 3: Secured VLM Verification & Incident Reconciliation"]
    D --> E{"Confidence / Anomaly Threshold"}
    E -->|Standard Claim| F["Stage 4: Structured JSON Adjudication (Approved / Not Approved + Rationales)"]
    E -->|Complex / Flagged Claim| G["Stage 5: Google Gemini Deep Escalation (Historical Weather + Multi-Angle Analysis)"]
    G --> F
    H["Initial Customer / Agent Assessment (HITL)"] --> F
    F --> I["Flask Dashboard & Printable PDF Claim Report"]
```

### Detailed System Stages

1. **Standardized Media & Claim Capture (Flask):** Ingests a 360° clockwise walkaround video (starting from center) paired with 6–7 synchronized high-resolution stills to preserve fine fracture detail, alongside claimant narratives and optional *"Additional Damage"* text/image uploads for occluded parts or specific replacement requests.
2. **Stage 1 — Vehicle Part Segmentation (`YOLO26n-seg`, 72% Mask mAP@0.5):** Isolates individual exterior vehicle components across video frames and high-resolution stills.
3. **Stage 2 — Part-Level Damage Detection (`YOLO26n`, 65% mAP@0.5):** Evaluates segmented component regions with OpenCV refinement to localize broken components, structural breaks, dents, and uneven/deformed surfaces mapped directly to each vehicle part.
4. **Stage 3 — Multimodal Verification & Incident Mapping:** Passes frames and raw detections through a secured Vision-Language Model (VLM) to filter false positives and verify physical consistency against incident narratives and supplementary *"Additional Damage"* submissions.
5. **Stage 4 — Structured Adjudication (`JSON → Flask → PDF`):** Generates a structured JSON payload with part-by-part `Approved` / `Not Approved` decisions and explicit evidence-backed rationales, rendered in Flask with printable PDF claim reports.
6. **Stage 5 — Human-in-the-Loop (HITL) & Deep Escalation (`Google Gemini`):** Preserves and cross-checks initial customer/agent assessments and escalates borderline or anomalous claims to Google Gemini for historical weather lookup at the claimed date/time and multi-angle physical plausibility analysis.
7. **Paid Technical Handover:** Delivered full dataset preparation, training, and pipeline replication handover so the client's internal engineer could extend support across additional vehicle geometries.

---

## 💼 Work Experience

### 🚀 Freelance AI & Computer Vision Engineer — Client Contracts & PupsN
*Sep 2025 – Present · Remote*
- **Automated Vehicle Damage Assessment & AI Insurance Claim Verification:** Architected, validated, and handed over the dual-stage YOLO26 + Secured VLM + Gemini HITL claim platform detailed above.
- **PupsN Edge Vision Pipeline:** Engineered a 4-stage real-time vision pipeline for pet detection, tracking, OSNet Re-ID, and MobileNetV2 pose classification with sub-second inference under edge constraints.
- **Agentic Error-Diagnosis Assistant:** Developed an intelligent diagnostic assistant interpreting system error codes into documentation-grounded resolutions.
- **Automated Receipt-Processing MVP:** Built a multi-fallback information extraction MVP handling heterogeneous receipt formats with clean Excel export.
- **Real-Time CV Optimization & Dataset Engineering:** Consulted on optimizing an existing detection, tracking, and monitoring pipeline under occlusion and variable lighting, and prepared/annotated image datasets for supervised body-mark detection.

### 👁️ Computer Vision / Machine Learning Engineer — Loksun.AI, Bengaluru, KA
*Jan 2025 – Aug 2025*
- **Industrial PPE Detection System:** Fine-tuned **YOLOv11n** on a heavily augmented custom dataset and deployed to client edge sites, elevating production accuracy from 70% to **>99%** (`mAP50: 0.87`).
- **Multi-Source Facial Recognition System (FRS):** Built physical security access control achieving **>90% True Positive Rate** via process pooling and multi-threaded video stream ingestion, paired with a web monitoring UI for real-time alerts and email notifications.
- **Octopi Platform & GenAI Automation:** Deployed an autonomous SEO content agent using **Claude on AWS Bedrock**, led specialized RAG and agent pipelines (document processing, LinkedIn/email generation, and BolBil voice-to-invoice), and built a real-time mental health voice/text chatbot alongside continuous Facial Action Unit (FAU) binary classification.

### 🤖 AI/ML Intern — Techdome Solutions, Indore, MP
*Oct 2023 – Feb 2024*
- **Catalyst (AzureEdge Video Analytics):** Engineered a high-throughput streaming pipeline using **NVIDIA DeepStream, YOLOv8, Kafka, MQTT (HiveMQ), FastAPI, and SQL** for sub-second inference across concurrent video feeds and sensor streams.
- **RAG Resume Processor:** Built a vector-embedding NLP extraction pipeline improving resume parsing efficiency by **75%**.
- **ChatWithData (NL-to-SQL):** Developed a natural-language-to-SQL chatbot delivering automated data insights and visualizations.

### 🔬 Machine Learning Research Intern — Suvidha Foundation
*Aug 2023 – Sep 2023 · Remote*
- Implemented neural abstractive text summarization using sequence-to-sequence architecture, bidirectional LSTMs, attention, Pointer-Generator Networks, and coverage mechanisms on the CNN/DailyMail dataset to handle out-of-vocabulary words and repetition.

### 💻 Assoc. Solution Developer — Quadwave Consulting, Pune, MH
*Aug 2022 – Jan 2023*
- Developed backend services in Java and contributed to unit testing and module implementation.

---

## 🎓 Education

**Bachelor in Computer Application & Cyber Security (BCACS)**  
*Jharkhand Raksha Shakti University, Ranchi, JH (2020 – 2023)*  
- **CGPA:** 8.41 / 10

---

## 🔥 Featured Work & Projects

### 1. Computer Vision, 3D & Edge Systems

#### 🎥 SegStream: Native AI Green Screen
A lightweight, fully native alternative to OBS Studio eliminating physical green screens. Captures screen and webcam via WebRTC and runs `YOLO26n-seg` on ONNX Runtime (`CUDA → OpenVINO → CPU` auto-fallback) with PyAV audio/video sync for 30–60 FPS alpha compositing, local MP4 recording, and live RTSP streaming.
<div align="center">
  <video src="media/videos/SegStream-Demo_and_Walkthrough.webm" width="100%" controls></video>
  <br/>
  <a href="https://github.com/akshaysatyam2/SegStream"><strong>🔗 View SegStream Repository</strong></a>
  ·
  <a href="https://akshaysatyam2.github.io/akshaysatyam2/#work"><strong>🎬 Watch Demo on Portfolio</strong></a>
</div>

#### 🌐 3D Computer Vision & Multi-View Geometry
A first-principles 5-stage 3D vision repository spanning $SE(3)$ rigid transformations, pinhole camera projection, stereo epipolar geometry (8-point SVD), PointNet from scratch in PyTorch, Open3D LiDAR pipelines (voxel downsample → RANSAC → DBSCAN), and a modular `YOLO26` 2D-to-3D projection pipeline for 4K video tracking.
<div align="center">
  <video src="media/videos/3dcv-output.mp4" width="100%" controls></video>
  <br/>
  <img src="https://raw.githubusercontent.com/akshaysatyam2/3DCV/master/5_Object_Detection_2D_vs_3D/1_OpenCV_2D_vs_3D/output_comparison.png" width="460" alt="3DCV 2D vs 3D Comparison"/>
  <br/>
  <a href="https://github.com/akshaysatyam2/3DCV"><strong>🔗 View 3DCV Repository</strong></a>
  ·
  <a href="https://akshaysatyam2.github.io/akshaysatyam2/#work"><strong>🎬 Watch Demo on Portfolio</strong></a>
</div>

#### 🐾 PupsN Edge Vision Pipeline
A 4-stage edge vision pipeline (`YOLO26n → IoU Tracker → OSNet 512-d Re-ID → MobileNetV2 Pose`) engineered with decoupled `stream_worker` / `ai_worker` threads and RAM-cached SQLite embeddings to keep live streams smooth at 30 FPS on resource-constrained hardware.
<div align="center">
  <video src="media/videos/Final_Demo_PupsN_Edge.mp4" width="100%" controls></video>
  <br/>
  <a href="https://github.com/akshaysatyam2/PupsN_Edge"><strong>🔗 View PupsN_Edge Repository</strong></a>
  ·
  <a href="https://akshaysatyam2.github.io/akshaysatyam2/#work"><strong>🎬 Watch Demo on Portfolio</strong></a>
</div>

#### 🚦 Traffic Violation Detection & Monitoring System
Real-time traffic video analytics pipeline combining **YOLOv8**, **SORT** multi-object spatial tracking, and **EasyOCR** to detect traffic anomalies (wrong-way driving, illegal parking) and extract vehicle registration plates including HSRP formats.
<div align="center">
  <a href="https://github.com/akshaysatyam2/Traffic-Monitoring"><strong>🔗 View Traffic-Monitoring Repository</strong></a>
</div>

#### 🚁 Real-Time Drone & Smart Tracking
Comparative aerial object detection and tracking pipelines built with YOLO and SSD architectures tailored for small, low-altitude drones in complex environments.
<div align="center">
  <img src="https://raw.githubusercontent.com/akshaysatyam2/TrackDrones/master/Task%203/val_batch0_pred.jpg" width="420" alt="TrackDrones Validation Output"/>
  <br/>
  <a href="https://github.com/akshaysatyam2/TrackDrones"><strong>🔗 View TrackDrones Repository</strong></a>
</div>

#### 🔳 Robust QR Code Detection & Preprocessing Pipeline
An explicit 4-stage OpenCV + ZBar (`pyzbar`) fallback pipeline (`detectAndDecodeMulti → multi-scale → ROI CLAHE → ZBar`) with optional ArUco ROI constraints and 10 image preprocessing transforms for noisy, rotated, or low-contrast images (~0.3s/img).
<div align="center">
  <img src="https://raw.githubusercontent.com/akshaysatyam2/QRReader/master/Outputs/Picture_1_result.jpg" width="320" alt="QRReader Output 1"/>
  <img src="https://raw.githubusercontent.com/akshaysatyam2/QRReader/master/Outputs/Picture_2_result.jpg" width="320" alt="QRReader Output 2"/>
  <br/>
  <a href="https://github.com/akshaysatyam2/QRReader"><strong>🔗 View QRReader Repository</strong></a>
</div>

#### 🕵️ AI Proctoring System
Automated online exam integrity monitor fusing YOLOv8 person/device detection, MediaPipe landmarks, and ResNet features for eye-gaze estimation, 5-direction head-pose classification, and structured JSON audit telemetry.
<div align="center">
  <a href="https://github.com/akshaysatyam2/Test-Cheating-Detection"><strong>🔗 View Test-Cheating-Detection Repository</strong></a>
</div>

---

### 2. GenAI, RAG & Agentic Systems

#### 📚 Multimodal GraphRAG System
A production-grade RAG system combining dense/sparse hybrid search (`Qdrant + BM25` via RRF), adaptive document-scale chunking, TOC/Index noise exclusion, hierarchical section breadcrumbs, knowledge graph expansion (`SQLite / Neo4j`), cross-encoder re-ranking (`ms-marco-MiniLM-L-6-v2`), and `LongLLMLingua` prompt compression (1.5x–1.7x).
<div align="center">
  <img src="https://raw.githubusercontent.com/akshaysatyam2/RAG/master/docs/images/app_screenshot.png" width="100%" alt="Multimodal GraphRAG UI Interface"/>
  <br/>
  <a href="https://github.com/akshaysatyam2/RAG"><strong>🔗 View Multimodal GraphRAG Repository</strong></a>
</div>

#### 🧩 Modular RAG Framework
An MIT-licensed, API-free open-source RAG framework supporting `.txt`, `.pdf`, `.docx`, `.html`, `.json`, and `.xlsx` ingestion, dynamic chunking, FAISS vector search with local embeddings (`multi-qa-mpnet-base-dot-v1` / `all-MiniLM-L6-v2`), cross-encoder reranking, and dual CLI + Flask interfaces.
<div align="center">
  <a href="https://github.com/akshaysatyam2/rag-model-framework"><strong>🔗 View Modular RAG Framework Repository</strong></a>
</div>

#### 🤖 PupsN: Agentic AI Platform
Production multi-agent platform backed by **PostgreSQL** for conversational data processing, context-aware dynamic reminders/events, application management, and personalized email automation.
<div align="center">
  <a href="https://www.pupsn.com/"><strong>🌐 Visit PupsN Platform</strong></a>
</div>

#### 🧠 Generative Diffusion Engine from Scratch (DDPM)
A 6.59M-parameter Denoising Diffusion Probabilistic Model built from first principles in pure PyTorch—custom time- & class-conditioned U-Net with sinusoidal embeddings, GroupNorm, `[-1, 1]` normalization alignment, and a 1000-step Markov chain noise schedule.
<div align="center">
  <img src="https://raw.githubusercontent.com/akshaysatyam2/diffusion-model/main/images/mnist/download.png" width="76" alt="MNIST 1"/>
  <img src="https://raw.githubusercontent.com/akshaysatyam2/diffusion-model/main/images/mnist/download%20(1).png" width="76" alt="MNIST 2"/>
  <img src="https://raw.githubusercontent.com/akshaysatyam2/diffusion-model/main/images/mnist/download%20(2).png" width="76" alt="MNIST 3"/>
  <img src="https://raw.githubusercontent.com/akshaysatyam2/diffusion-model/main/images/mnist/download%20(3).png" width="76" alt="MNIST 4"/>
  <img src="https://raw.githubusercontent.com/akshaysatyam2/diffusion-model/main/images/mnist/download%20(4).png" width="76" alt="MNIST 5"/>
  <br/>
  <a href="https://github.com/akshaysatyam2/diffusion-model"><strong>🔗 View Diffusion Model Repository</strong></a>
</div>

#### 💬 ChatWithMe Conversational AI
A conversational AI application powered by a fine-tuned GPT-2 model trained to emulate personal chatting style with an interactive Streamlit chat interface.
<div align="center">
  <a href="https://github.com/akshaysatyam2/ChatWithMe"><strong>🔗 View ChatWithMe Repository</strong></a>
</div>

---

## ✍️ Technical Writing & Community Profiles

- **Medium Articles:**
  - 📝 [My Journey: Building a Diffusion Model from Scratch](https://medium.com/@akshaysatyam2/my-journey-building-a-diffusion-model-from-scratch-21dfe2fd98e5) — V1.0–V3.0 iterations, sinusoidal U-Net embeddings, resolution traps, normalization clashes, and BatchNorm troubleshooting.
  - 📝 [10 Image Processing Techniques for Computer Vision](https://akshaysatyam2.medium.com/10-image-processing-techniques-for-computer-vision-d3df124b803c) — Practical preprocessing guide for varying illumination, noise, shadows, and motion blur (linked with `QRReader`).
- **Kaggle ([akshaysatyam2](https://www.kaggle.com/akshaysatyam2)):** Published datasets and applied ML notebooks including `human-animal` and `Forage Cognizant`.
- **Hugging Face ([akshaysatyam2](https://huggingface.co/akshaysatyam2)):** Open community code contributions including usage snippets for 3D generative pipelines (`tencent/Hunyuan3D-2`).

---

### GitHub Activity

<div align="center">
  <img src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=akshaysatyam2&theme=tokyonight" alt="GitHub Stats" width="800"/>
  <br/><br/>
  <img src="https://streak-stats.demolab.com?user=akshaysatyam2&theme=tokyonight&hide_border=true&background=0d1117&stroke=00f0ff&ring=00f0ff&fire=00f0ff&currStreakLabel=00f0ff&currStreakNum=00f0ff&sideNums=00f0ff&dates=8b9494" alt="GitHub Streak" width="800"/>
</div>

---

## 📬 Let's Connect

Looking to collaborate on production vision pipelines, edge AI deployments, or multimodal RAG/agent systems? Let's talk.

- **Portfolio:** [akshaysatyam2.github.io/akshaysatyam2](https://akshaysatyam2.github.io/akshaysatyam2/)
- **Email:** [akshaysatyam2003@gmail.com](mailto:akshaysatyam2003@gmail.com)
- **Phone:** [+91 7488269891](tel:+917488269891)
- **LinkedIn:** [akshaysatyam2](https://www.linkedin.com/in/akshaysatyam2/)
- **GitHub:** [akshaysatyam2](https://github.com/akshaysatyam2)
- **Kaggle:** [akshaysatyam2](https://www.kaggle.com/akshaysatyam2)
- **Hugging Face:** [akshaysatyam2](https://huggingface.co/akshaysatyam2)

<div align="center">
  <img src="https://media.giphy.com/media/LnQjpWaON8nhr21vNW/giphy.gif" width="60" alt="Wave">
  <br/>
  <i>"Code. Vision. Scale."</i>
</div>
