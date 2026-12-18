
// ==================================================
// 1. PERSONAL PROFILE
// ==================================================

export const profile = {
    name: 'Venigalla Bhanusri',
    phone: '+91 7569133973',
    email: 'bhanusri.venigalla03@gmail.com',
    github: 'https://github.com/bhanusri-123',
    linkedin: 'https://www.linkedin.com/in/venigalla-bhanusri-7865a2256/',
    location: 'Vijayawada, India',
    photo: '/certificates/mee.jpeg',
    aboutPhoto: '/certificates/passport.jpeg',
    resume: '/certificates/Venigalla_Bhanusri_Resume.pdf',
    formEndpoint: ''
};



// ==================================================
// 2. PROJECTS
// ==================================================

export const projects = [

    // ==============================================
    // ARTIFICIAL INTELLIGENCE
    // ==============================================

    // PROJECT 1: Employee Support AI

    {
        name: 'Employee Support AI',
        category: 'Artificial Intelligence',

        summary:
            'An intelligent employee helpdesk for routine requests and policy questions.',

        stack:
            'Python, LangChain, Gemini, RAG',

        details:
            'Combines weighted rule-based intent classification with an LLM fallback and grounded policy retrieval. Handles employee requests such as password resets, account unlocking, ticket management, leave balance and HR policy queries using mock employee and ticket data.',

        repo: 'https://github.com/bhanusri-123/Employee-support-ai',
        demo: '',
        image: ''
    },


    // PROJECT 2: TalentAlign AI

    {
        name: 'TalentAlign AI',
        category: 'Artificial Intelligence',

        summary:
            'An AI-powered resume matching and candidate ranking platform.',

        stack:
            'React, Streamlit, Python, SBERT, Qdrant',

        details:
            'Extracts resume text, generates semantic embeddings for resumes and job descriptions, ranks candidates based on similarity and identifies skill gaps. Developed during the Aptpath internship. The linked repository represents the Streamlit version.',

        repo: 'https://github.com/bhanusri-123/talentalign-streamlit',
        demo: '',
        image: ''
    },


    // PROJECT 3: Simple Disease Description Generator

    {
        name: 'Simple Disease Description Generator',
        category: 'Artificial Intelligence',

        summary:
            'Disease description generation using a custom-built medical dataset of 3,643 records.',

        stack:
            'Python, nanoGPT, GPT-2, PyTorch, SBERT',

        details:
            'Created a custom medical dataset from scratch, preprocessed disease descriptions for character-level model training and trained a nanoGPT model. Evaluated generated descriptions using semantic similarity. Developed during the 101GenAI Bootcamp as a research prototype, not a medical advice tool.',

        repo: 'https://github.com/bhanusri-123/Simple-Disease-Description-Generator-using-Fine-Tuned-GPT2',
        demo: '',
        image: ''
    },


    // ==============================================
    // SOFTWARE DEVELOPMENT
    // ==============================================

    // PROJECT 4: Fitness Management System

    {
        name: 'Fitness Management System',
        category: 'Software Development',

        summary:
            'A full-stack gym management application with member dashboards and trainer allocation.',

        stack:
            'React, Node.js, Express.js, MySQL',

        details:
            'Developed a gym management platform with authentication, member records, trainer allocation and dashboards. Integrated frontend and backend components through REST APIs and used MySQL for structured data management.',

        repo: '',
        demo: '',
        image: ''
    },


    // PROJECT 5: Shop Fusion

    {
        name: 'Shop Fusion – E-commerce',
        category: 'Software Development',

        summary:
            'A JavaScript-based e-commerce web application.',

        stack:
            'JavaScript',

        details:
            'A web development project exploring the implementation of an online shopping application.',

        repo: 'https://github.com/bhanusri-123/Shop-Fusion-e-commerce',
        demo: '',
        image: ''
    },


    // PROJECT 6: Finance Dashboard

    {
        name: 'Finance Dashboard',
        category: 'Software Development',

        summary:
            'A web-based dashboard for presenting financial information.',

        stack:
            'JavaScript',

        details:
            'Developed a dashboard project focused on presenting financial information through a web interface.',

        repo: 'https://github.com/bhanusri-123/finance-dashboard',
        demo: '',
        image: ''
    },


    // PROJECT 7: To-Do Application

    {
        name: 'To-Do Application',
        category: 'Software Development',

        summary:
            'A full-stack task management application.',

        stack:
            'React, Java, Spring Boot',

        details:
            'Developed a task management application using a React frontend and a Spring Boot backend, exploring full-stack application development and frontend-backend integration.',

        repo: 'https://github.com/bhanusri-123/Todo-App',
        demo: '',
        image: ''
    },


    // PROJECT 8: Image Pattern Generator

    {
        name: 'Image Pattern Generator',
        category: 'Software Development',

        summary:
            'An interactive desktop application for generating geometric image patterns.',

        stack:
            'Python, Pygame, UV',

        details:
            'Developed a custom desktop interface with image upload, configurable row input and pattern selection. Implemented modular UI components and pattern drawing logic during the 101GenAI Bootcamp.',

        repo: 'https://github.com/bhanusri-123/Image-Pattern-Generator',
        demo: '',
        image: ''
    },


    // PROJECT 9: Vishnu Pharmacy

    {
        name: 'Vishnu Pharmacy',
        category: 'Software Development',

        summary:
            'A medicine availability lookup system for the campus pharmacy.',

        stack:
            'Python, Tkinter, MySQL',

        details:
            'Developed a database-driven desktop application that allows students and staff to check medicine availability before visiting the campus pharmacy, reducing unnecessary visits and manual enquiries.',

        repo: '',
        demo: '',
        image: ''
    },


    // ==============================================
    // MACHINE LEARNING
    // ==============================================

    // PROJECT 10: Automated Grammar Scoring System

    {
        name: 'Automated Grammar Scoring System',
        category: 'Machine Learning',

        summary:
            'An automated grammar scoring system using audio features.',

        stack:
            'Python, Jupyter Notebook, Audio Feature Analysis',

        details:
            'Developed an automated grammar scoring system using audio features as part of the SHL Intern Hiring Assessment 2025.',

        repo: 'https://github.com/bhanusri-123/shl-grammar-scoring-assessment',
        demo: '',
        image: ''
    },


    // PROJECT 11: Store Sales Forecasting

    {
        name: 'Store Sales Forecasting',
        category: 'Machine Learning',

        summary:
            'Time-series analysis and forecasting of future store sales.',

        stack:
            'Python, Pandas, Matplotlib, Statsmodels, ARIMA, SARIMA',

        details:
            'Analyzed historical sales data to understand trends and seasonal patterns. Applied ARIMA and SARIMA time-series forecasting models to estimate future sales and explore data-driven demand forecasting.',

        repo: '',
        demo: '',
        image: ''
    },


    // PROJECT 12: Liver Cirrhosis Prediction

    {
        name: 'Liver Cirrhosis Prediction',
        category: 'Machine Learning',

        summary:
            'A machine learning research prototype for liver cirrhosis prediction.',

        stack:
            'Python, Flask, Scikit-learn, KNN, Random Forest, XGBoost',

        details:
            'Preprocessed structured medical data, handled missing values and compared KNN, Random Forest and XGBoost classification models. Integrated the prediction workflow into a Flask application. Developed as a research prototype, not a clinical diagnostic tool.',

        repo: 'https://github.com/bhanusri-123/Revolutionizing-Liver-Care',
        demo: '',
        image: ''
    },


    // PROJECT 13: Crop Yield Prediction

    {
        name: 'Crop Yield Prediction',
        category: 'Machine Learning',

        summary:
            'Machine learning-based prediction of agricultural crop yields.',

        stack:
            'Python, Pandas, Scikit-learn, Matplotlib',

        details:
            'Performed exploratory data analysis, data preprocessing, feature engineering and regression model evaluation on agricultural datasets to estimate crop yields.',

        repo: 'https://github.com/bhanusri-123/crop-yield-prediction',
        demo: '',
        image: ''
    },


    // PROJECT 14: Smart Traffic Violation Detection

    {
        name: 'Smart Traffic Violation Detection',
        category: 'Machine Learning',

        summary:
            'Computer vision-based traffic violation detection and number plate recognition.',

        stack:
            'Python, CNN, YOLOv5, OpenCV, OCR',

        details:
            'Developed an academic project exploring automated helmet violation and triple-riding detection, vehicle number plate recognition using OCR and e-challan workflows.',

        repo: 'https://github.com/bhanusri-123/Smart-Traffic-Violation-Detection-Using-CNN',
        demo: '',
        image: ''
    },


    // ==============================================
    // DATA ENGINEERING
    // ==============================================

    // PROJECT 15: Chunked Order Event Pipeline

    {
        name: 'Chunked Order Event Pipeline',
        category: 'Data Engineering',

        summary:
            'A memory-efficient data pipeline for processing large order datasets.',

        stack:
            'Python, SQLite, pytest, CSV, JSON, JSONL',

        details:
            'Designed a bounded-memory data pipeline for chunked ingestion, validation, transformation and publishing of large order datasets. Implemented rejected record handling, rerun-safe logging, automated tests and performance benchmarks.',

        repo: 'https://github.com/bhanusri-123/Chunked-order-event-pipeline',
        demo: '',
        image: ''
    },


    // PROJECT 16: Trade Data Quality Checker

    {
        name: 'Trade Data Quality Checker',
        category: 'Data Engineering',

        summary:
            'An automated data validation and quality checking system for financial trade records.',

        stack:
            'Python, Pandas, NumPy, JSON',

        details:
            'Developed an automated validation workflow to identify missing identifiers, duplicate records, invalid settlements and non-positive values in financial trade datasets. Generates structured exception reports and data quality summaries.',

        repo: 'https://github.com/bhanusri-123/Trade-Data-Quality-Checker',
        demo: '',
        image: ''
    }

];


// ==================================================
// 3. TECHNICAL SKILLS
// ==================================================

export const skills = {

    'Languages':
        'Python, Java, C, C++, JavaScript, SQL',

    'Frontend':
        'React.js, HTML5, CSS3, Tailwind CSS, Bootstrap',

    'Backend':
        'FastAPI, Flask, Node.js, Express.js, REST APIs',

    'AI & NLP':
        'LangChain, RAG, Gemini API, SBERT, nanoGPT, PyTorch',

    'Data & ML':
        'Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, XGBoost',

    'Databases':
        'MySQL, PostgreSQL, MongoDB, SQLite, Qdrant',

    'Tools':
        'Git, GitHub, VS Code, Postman, Linux, UV',

    'Additional':
        'OpenCV, YOLOv5, Pygame, Tkinter, Redis, Celery'

};


// ==================================================
// 4. EDUCATION
// ==================================================

export const education = [

    [
        'Shri Vishnu Engineering College for Women',
        'B.Tech · Computer Science and Engineering',
        '2022–2026 · Bhimavaram',
        'CGPA 9.10'
    ],

    [
        'Sri Bhavishya Junior College',
        'Higher Secondary',
        '2020–2022 · Vijayawada',
        '90.6%'
    ],

    [
        'NSM Public School',
        'Secondary Education',
        '2020 · Vijayawada',
        '73.2%'
    ]

];


// ==================================================
// 5. PROFESSIONAL EXPERIENCE
// ==================================================

export const experience = [

    [
        'AI Intern · Aptpath',

        'Jul–Aug 2025',

        'Developed TalentAlign AI, working on resume processing, semantic ranking and application integration.'
    ]

];


// ==================================================
// 6. TRAINING & PROFESSIONAL DEVELOPMENT
// ==================================================

export const training = [

    [
        'Python Full Stack Trainee',

        'Python Full Stack with GenAI',

        'Underwent structured training in Python programming, MySQL, Flask, frontend development and generative AI, with a focus on practical application development and industry readiness.'
    ],

    [
        '101GenAI Bootcamp',

        'Jul 2026',

        'Completed two practical projects: Image Pattern Generator using Python and Pygame; and Simple Disease Description Generator, including custom medical dataset creation from scratch, preprocessing, nanoGPT training and semantic similarity evaluation.'
    ]

];




// ==================================================
// 7. CERTIFICATIONS & COURSES
// ==================================================

export const certificates = [

    // ==============================================
    // IBM - COGNITIVE CLASS
    // ==============================================

    {
        name: 'Machine Learning with Python',
        issuer: 'IBM · Cognitive Class',
        url: '/certificates/IBM ML.jpg'
    },


    // ==============================================
    // IBM - EDX CERTIFICATIONS
    // ==============================================

    {
        name: 'AI for Everyone: Master the Basics',
        issuer: 'IBM · edX',
        url: '/certificates/EDX AI for Everyone.pdf'
    },

    {
        name: 'Data Analytics Basics for Everyone',
        issuer: 'IBM · edX',
        url: '/certificates/EDX DA.pdf'
    },

    {
        name: 'Analyzing Data with Excel',
        issuer: 'IBM · edX',
        url: '/certificates/EDX Analyzing Data with excel.pdf'
    },

    {
        name: 'Introduction to Cloud Computing',
        issuer: 'IBM · edX',
        url: '/certificates/EDX cloud computing.pdf'
    },

    {
        name: 'Introduction to SQL',
        issuer: 'IBM · edX',
        url: '/certificates/EDX SQL.pdf'
    },

    {
        name: 'Visualizing Data with Python',
        issuer: 'IBM · edX',
        url: '/certificates/EDX Visualizing Data with python.pdf'
    },


    // ==============================================
    // CODEGNAN IT SOLUTIONS
    // Python Full Stack with GenAI
    // ==============================================

    {
        name: 'Python Module Completion',
        issuer: 'Codegnan · Python Full Stack with GenAI',
        url: '/certificates/Python.png'
    },

    {
        name: 'MySQL Module Completion',
        issuer: 'Codegnan · Python Full Stack with GenAI',
        url: '/certificates/MySQL.png'
    },

    {
        name: 'Flask Module Completion',
        issuer: 'Codegnan · Python Full Stack with GenAI',
        url: '/certificates/Flask.png'
    },

    {
        name: 'Frontend Module Completion',
        issuer: 'Codegnan · Python Full Stack with GenAI',
        url: '/certificates/Frontend.png'
    },

    {
        name: 'Data Structures and Algorithms with Python',
        issuer: 'Codegnan · Python Full Stack with GenAI',
        url: '/certificates/DSA-Python.png'
    },

    {
        name: 'Generative AI with Python',
        issuer: 'Codegnan · Python Full Stack with GenAI',
        url: '/certificates/GenAI-Python.png'
    }

];



// ==================================================
// 8. ACHIEVEMENTS & ACTIVITIES
// ==================================================

export const achievements = [

    [
        '01',
        'First place · Poster Presentation',
        'Violence Against Women'
    ],

    [
        '02',
        'College Ideathon Finalist',
        '2023'
    ],

    [
        '03',
        'Smart India Hackathon',
        'Proposed a Nonverbal Communication Detection System'
    ],

    [
        '04',
        'Psychology Club Coordinator',
        'Shri Vishnu Engineering College for Women'
    ],

    [
        '05',
        'Beyond the classroom',
        'Coding and design hackathons, swimming and badminton'
    ]

];
