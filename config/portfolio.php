<?php

/*
 * All portfolio content. Edit here; no database involved.
 * Private details (phone, home address, references) are deliberately absent.
 */
return [
    'name' => 'Nusrat Jahan Ankhi',
    'role' => 'Full-Stack Developer',
    'company' => 'Sky Tech Solutions (Marketorr)',
    'location' => 'Dhaka, Bangladesh',
    'roles' => ['Full-Stack Developer', 'Laravel and Inertia builder', 'Machine learning researcher'],
    // Moving text under the hero: only the technologies listed on the GitHub profile.
    'marquee' => ['JavaScript', 'TypeScript', 'Vue.js', 'PHP', 'Python', 'Jupyter Notebook', 'HTML5', 'CSS3', 'Git', 'GitHub'],
    'about' => [
        'Computer Science and Engineering graduate from Daffodil International University (CGPA 3.76 / 4.00), working as a Full-Stack Developer at Sky Tech Solutions (Marketorr).',
        'I turn ideas into production-ready web products across the front end, back end, databases and deployment. Alongside, I research deep learning for medical imaging and genomics, with published work.',
    ],
    'stats' => [
        ['value' => 3.76, 'decimals' => 2, 'suffix' => '', 'label' => 'CGPA out of 4.00'],
        ['value' => 2, 'decimals' => 0, 'suffix' => '', 'label' => 'Research papers'],
        ['value' => 30, 'decimals' => 0, 'suffix' => '+', 'label' => 'Test cases written'],
        ['value' => 17, 'decimals' => 0, 'suffix' => '', 'label' => 'Major issues found in QA'],
    ],
    'tagline' => 'I build production-ready web products across the front end, back end, databases and deployment, and I bring a machine learning background to data-driven systems.',
    'email' => 'nusratj.ankhi@gmail.com',
    'photo' => null, // e.g. '/images/nusrat-cutout.png' to show the halftone portrait again

    'socials' => [
        ['label' => 'GitHub', 'url' => 'https://github.com/Nussssu'],
        ['label' => 'LinkedIn', 'url' => 'https://www.linkedin.com/in/nusrat-jahan-ankhi-853290382/'],
        ['label' => 'Facebook', 'url' => 'https://www.facebook.com/share/1KwRu5hW1h/'],
        ['label' => 'Instagram', 'url' => 'https://www.instagram.com/nusrat_ankhi'],
    ],

    'experience' => [
        [
            'title' => 'Full-Stack Developer',
            'org' => 'Sky Tech Solutions (Marketorr)',
            'period' => 'December 2026 - Present',
            'summary' => 'Permanent full-stack role at Sky Tech Solutions, following a 3-month internship. Building and shipping web products end to end.',
        ],
        [
            'title' => 'Full-Stack Developer Intern',
            'org' => 'Sky Tech Solutions (Marketorr)',
            'period' => '3-month internship',
            'summary' => 'Started as a full-stack developer intern at Sky Tech Solutions (Marketorr).',
        ],
    ],

    'skills' => [
        ['group' => 'Full-stack', 'items' => ['PHP', 'Laravel', 'Inertia.js', 'JavaScript', 'TypeScript', 'Vue.js', 'HTML', 'CSS', 'Flask', 'MySQL', 'SQLite']],
        ['group' => 'AI / ML and data', 'items' => ['Python', 'PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'ML pipelines', 'Model evaluation']],
        ['group' => 'Languages and tools', 'items' => ['C', 'C++', 'Python', 'Git', 'Jupyter Notebook']],
    ],

    'projects' => [
        [
            'title' => 'Book Reads Archive: Digital Library System',
            'stack' => ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
            'points' => [
                'Web-based digital library with user authentication, book search and PDF download.',
                'Flask-Migrate and SQLAlchemy for structured, scalable database management.',
                'User-friendly interface with seamless navigation and personal note-taking.',
            ],
        ],
        [
            'title' => 'Intelligent Healthcare Appointment System',
            'stack' => ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
            'points' => [
                'Healthcare platform for doctor discovery, patient registration and appointment booking.',
                'Backend scheduling and doctor availability management with MySQL.',
                'Intuitive, responsive and accessible web interface.',
            ],
        ],
        [
            'title' => '4mC Site Prediction Web Application',
            'stack' => ['Python', 'Flask', 'PyTorch', 'HTML', 'CSS', 'JavaScript'],
            'points' => [
                'Predicts 4mC sites from DNA sequences, with upload and result viewing.',
                'Flask backend integrated with machine learning logic to process input and generate predictions.',
                'Responsive interface for data input and result visualization.',
            ],
        ],
        [
            'title' => 'Diabetes Classification using Machine Learning',
            'stack' => ['Python', 'Scikit-learn', 'Pandas', 'Seaborn'],
            'url' => 'https://github.com/Nussssu/Diabetes-Classification-with-ML',
            'points' => [
                'Data cleaning, encoding and feature scaling on a secondary diabetes dataset.',
                'Exploratory data analysis to find patterns among medical features.',
                'Compared Logistic Regression, Random Forest, SVM and Gradient Boosting.',
            ],
        ],
        [
            'title' => 'Web Application Testing: Rokomari.com',
            'stack' => ['Manual testing', 'System analysis'],
            'points' => [
                'Structured manual testing with 30+ test cases across login, search, cart, ordering, payment, UI/UX and navigation.',
                'Identified 17 major functional and interface issues, documented with reproducible steps, severity and screenshots.',
            ],
        ],
    ],

    'research' => [
        [
            'title' => 'DenseViT: A Hybrid Architecture of DenseNet and Vision Transformer for MRI Brain Tumor Classification using XAI',
            'venue' => 'IEEE, QPAIN 2026 (thesis defense paper)',
            'doi' => '10.1109/QPAIN69676.2026.11546357',
            'url' => 'https://github.com/Nussssu/MRI_Brain_Tumor_Prediction',
            'points' => [
                'Hybrid DenseNet + Vision Transformer (ViT) for multi-class tumor classification.',
                'LIME and SHAP used to explain predictions by highlighting important regions.',
            ],
        ],
        [
            'title' => 'CNN-BiLSTM: A Hybrid Deep Learning Model for DNA Methylation Site Prediction in Rosaceae Genomes',
            'venue' => 'IDAA 2025',
            'points' => [
                'Pipeline combining CNN and BiLSTM with OHE + NCP encoding to predict 4mC sites.',
                'Preprocessed DNA sequences, trained and evaluated the model, and deployed a Flask web server for real-time prediction.',
            ],
        ],
    ],

    'certifications' => [
        ['title' => 'Machine Learning with Python', 'issuer' => 'EDGE'],
    ],

    'education' => [
        ['school' => 'Daffodil International University', 'degree' => 'B.Sc. in Computer Science and Engineering', 'period' => 'Spring 2022 - Fall 2025', 'result' => 'CGPA 3.76 / 4.00'],
        ['school' => 'Ispahani Public School & College', 'degree' => 'HSC, Science', 'period' => '2019 - 2020', 'result' => 'GPA 5.00 / 5.00'],
        ['school' => 'Chandina Dr. Firoza Pilot Girls\' High School', 'degree' => 'SSC, Science', 'period' => '2013 - 2018', 'result' => 'GPA 5.00 / 5.00'],
    ],

    'awards' => [
        '100% tuition waiver from the university for consistent academic excellence.',
        'Primary School Scholarship from the Ministry of Education for outstanding PSC results.',
    ],

    'leadership' => [
        'Assistant General Secretary (Research Wing), Girls Computer and Programming Club, 2025.',
        'RASG Hall Volunteer, 2024-2025: helped organize seminars, workshops and university events.',
    ],
];
