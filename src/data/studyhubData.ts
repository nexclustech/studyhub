import { Course, SkillProgram, StudentTestimonial } from '../types/studyhub';

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_studyhub_students_1795793857934.jpg';

export const COURSES: Course[] = [
  {
    id: 'fsc-physics-optics',
    title: 'FSc & Entry Test Physics: Optics, Waves & Mechanics',
    subtitle:
      'Master conceptual derivations, numerical problem-solving, and ECAT/NUST past-paper techniques.',
    subject: 'Physics',
    level: 'College',
    curriculumLabel: 'FSc Part I & II · ECAT / NUST',
    instructor: 'Dr. Tariq Mahmood',
    instructorRole: 'Senior Physics Lecturer',
    city: 'Lahore',
    totalDuration: '6h 40m',
    enrolledCount: '18,400 learners',
    thumbnail: '/src/assets/images/course_physics_lab_1795793858819.jpg',
    description:
      'Built for intermediate students across BISE Lahore, Federal Board, and entry-test aspirants. Every lesson connects physical intuition with step-by-step board and MCQ numerical execution.',
    lessons: [
      {
        id: 'phys-1',
        moduleTitle: 'Module 01: Geometric & Wave Optics',
        title: 'Refraction, Snell’s Law & Prism Dispersion',
        duration: '14:20',
        durationSeconds: 180,
        summary:
          'Understand how light bends across media boundaries, why refractive index varies with wavelength, and how minimum deviation is calculated in FSc numericals.',
        keyTakeaways: [
          'Derive and apply n1 sin(θ1) = n2 sin(θ2) across multi-layer media.',
          'Calculate critical angle and total internal reflection thresholds.',
          'Solve prism minimum deviation MCQs without lengthy algebra.',
        ],
        visualTheme: 'optics',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Wavefront Transition Across Media',
            boardFormula: 'v = f · λ   |   n = c / v',
            caption:
              'When light enters glass from air, frequency remains constant while speed and wavelength decrease.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Snell’s Law & Refractive Index',
            boardFormula: 'n₁ sin(θ₁) = n₂ sin(θ₂)',
            caption:
              'Rays bend toward the normal when entering a denser optical medium (n₂ > n₁).',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Prism Dispersion & Spectrum',
            boardFormula: 'n = sin((A + Dₘ)/2) / sin(A/2)',
            caption:
              'Violet wavelengths experience higher refractive index and deviate more than red light.',
          },
        ],
      },
      {
        id: 'phys-2',
        moduleTitle: 'Module 01: Geometric & Wave Optics',
        title: 'Young’s Double Slit Interference & Fringe Spacing',
        duration: '16:10',
        durationSeconds: 180,
        summary:
          'Visual derivation of path difference, constructive versus destructive interference conditions, and rapid ratio shortcuts for entry tests.',
        keyTakeaways: [
          'Distinguish coherent from incoherent light sources.',
          'Compute fringe spacing Δy = λL / d when medium or slit distance changes.',
          'Identify central bright fringe shifts with thin mica plates.',
        ],
        visualTheme: 'optics',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Coherent Wave Superposition',
            boardFormula: 'ΔS = d sin(θ) = mλ',
            caption:
              'Path difference equal to an integer multiple of wavelength yields constructive bright fringes.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Fringe Width Formula',
            boardFormula: 'Δy = (λ · L) / d',
            caption:
              'Doubling the screen distance L doubles fringe spacing, while doubling slit separation d halves it.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Interference in Water vs Air',
            boardFormula: 'Δy_medium = Δy_air / n',
            caption:
              'Immersing the apparatus in water shrinks wavelength by 1/n, tightening the interference pattern.',
          },
        ],
      },
      {
        id: 'phys-3',
        moduleTitle: 'Module 02: Mechanics & Rotational Motion',
        title: 'Projectile Motion, Range Symmetry & Vector Components',
        duration: '15:05',
        durationSeconds: 180,
        summary:
          'Break two-dimensional motion into independent horizontal and vertical components for clean FSc Part I board proofs and ECAT speed.',
        keyTakeaways: [
          'Resolve initial velocity into vx = v cos(θ) and vy = v sin(θ).',
          'Prove equal horizontal ranges for complementary launch angles (θ and 90° - θ).',
          'Calculate maximum height and time of flight under gravity.',
        ],
        visualTheme: 'optics',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Independent X and Y Axes',
            boardFormula: 'ax = 0   |   ay = -g',
            caption:
              'Horizontal velocity stays constant throughout flight in the absence of air drag.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Time of Flight & Peak Height',
            boardFormula: 'H = v₀² sin²(θ) / 2g',
            caption:
              'At the trajectory apex, vertical velocity vy drops to zero while horizontal velocity remains v₀ cos(θ).',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Range Formula & 45° Maximum',
            boardFormula: 'R = (v₀² sin(2θ)) / g',
            caption:
              'Maximum horizontal range occurs when sin(2θ) = 1, corresponding to a 45° launch angle.',
          },
        ],
      },
    ],
    materials: [
      {
        id: 'mat-phys-1',
        title: 'Optics & Wave Interference Formula Sheet',
        format: 'Study Sheet',
        pagesOrSize: '4 Sections · Quick Reference',
        category: 'Formula Sheet',
        summary:
          'Concise equations for Snell’s law, lens maker formula, diffraction gratings, and Michelson interferometer.',
        content: `STUDYHUB FORMULA REFERENCE — FSC PHYSICS (OPTICS & WAVES)

1. REFRACTION & SNELL'S LAW
   - Absolute refractive index: n = c / v
   - Snell's Law: n₁ sin(θ₁) = n₂ sin(θ₂)
   - Critical angle (denser to rarer): sin(θc) = n₂ / n₁
   - Prism refractive index: n = sin((A + Dm) / 2) / sin(A / 2)

2. INTERFERENCE & DIFFRACTION
   - Young's Double Slit Fringe Spacing: Δy = λL / d
   - Bright fringe position: y_m = m (λL / d)
   - Dark fringe position: y_m = (m + 1/2)(λL / d)
   - Diffraction grating equation: d sin(θ) = nλ  (where d = 1 / N)

3. ENTRY TEST SHORTCUTS (ECAT / NUST)
   - Complementary angles θ and (90° - θ) produce identical projectile range.
   - At θ = 76°, projectile Range equals 4 × Maximum Height (R = H when tan θ = 4).
   - Fringe width in liquid of index n reduces to Δy / n.`,
      },
      {
        id: 'mat-phys-2',
        title: 'ECAT & Board Solved Numerical Set (Optics & Motion)',
        format: 'Practice Set',
        pagesOrSize: '12 Worked Problems',
        category: 'Practice Set',
        summary:
          'Step-by-step worked numericals modeled on BISE and NUST NET questions with unit checks.',
        content: `WORKED PRACTICE PROBLEMS — PHYSICS

Problem 1:
A ray of light passes from air (n₁ = 1.00) into crown glass (n₂ = 1.52) at an angle of incidence of 35°. Find the angle of refraction.
Solution:
  n₁ sin(35°) = n₂ sin(θ₂)
  1.00 × 0.5736 = 1.52 × sin(θ₂)
  sin(θ₂) = 0.3774  =>  θ₂ ≈ 22.17°

Problem 2:
In Young's double slit experiment, slit separation is 0.4 mm and screen distance is 1.5 m. Using green light of 540 nm, find fringe spacing.
Solution:
  Δy = λL / d = (540 × 10⁻⁹ × 1.5) / (0.4 × 10⁻³)
  Δy = 2.025 × 10⁻³ m = 2.025 mm`,
      },
    ],
    quiz: [
      {
        id: 'q-phys-1',
        prompt:
          'When a light wave travels from air into glass, which property remains unchanged?',
        options: [
          'Wavelength',
          'Wave speed',
          'Frequency',
          'Direction of propagation',
        ],
        correctIndex: 2,
        explanation:
          'Frequency is determined by the source of light and stays constant across media boundaries, while speed and wavelength decrease.',
      },
      {
        id: 'q-phys-2',
        prompt:
          'In Young’s double slit experiment, if the distance between the slits is doubled and screen distance is kept constant, the fringe spacing:',
        options: [
          'Doubles',
          'Becomes half',
          'Becomes four times',
          'Remains unchanged',
        ],
        correctIndex: 1,
        explanation:
          'Since Δy = λL / d, fringe spacing is inversely proportional to slit separation d.',
      },
      {
        id: 'q-phys-3',
        prompt:
          'For a projectile launched on level ground, at what angle does maximum horizontal range equal four times the maximum height?',
        options: ['30°', '45°', '60°', '76°'],
        correctIndex: 1,
        explanation:
          'At 45°, R = v₀²/g and H = v₀²/(4g), so R = 4H.',
      },
      {
        id: 'q-phys-4',
        prompt:
          'Total internal reflection can occur only when light travels from:',
        options: [
          'Air into water at any angle',
          'A rarer medium to a denser medium',
          'A denser medium to a rarer medium at an angle greater than the critical angle',
          'Vacuum into glass at 45°',
        ],
        correctIndex: 2,
        explanation:
          'Two conditions are required: denser-to-rarer propagation and angle of incidence exceeding the critical angle θc.',
      },
      {
        id: 'q-phys-5',
        prompt:
          'Which color of visible light experiences the greatest angle of deviation when passing through a glass prism?',
        options: ['Red', 'Yellow', 'Green', 'Violet'],
        correctIndex: 3,
        explanation:
          'Violet light has the shortest wavelength in the visible spectrum, giving it the highest refractive index in glass and largest deviation.',
      },
    ],
  },
  {
    id: 'uni-applied-calculus',
    title: 'Applied Calculus & Linear Algebra for University STEM',
    subtitle:
      'Build rigorous intuition for derivatives, definite integrals, vector spaces, and eigenvalues.',
    subject: 'Mathematics',
    level: 'University',
    curriculumLabel: 'BS Engineering & CS · Semester 1–2',
    instructor: 'Prof. Ayesha Siddiqui',
    instructorRole: 'Associate Professor of Mathematics',
    city: 'Islamabad',
    totalDuration: '8h 15m',
    enrolledCount: '14,250 learners',
    thumbnail: '/src/assets/images/course_math_calculus_1795793858562.jpg',
    description:
      'Designed for undergraduate students in Pakistani engineering and computing programs. Moves seamlessly from geometric intuition to formal proofs and exam-ready calculations.',
    lessons: [
      {
        id: 'calc-1',
        moduleTitle: 'Module 01: Differential & Integral Calculus',
        title: 'Limits, Tangent Slopes & The Fundamental Theorem',
        duration: '17:40',
        durationSeconds: 180,
        summary:
          'Connect instantaneous rates of change with accumulated area under curves using clean graphical intuition.',
        keyTakeaways: [
          'Interpret derivative f′(x) as the limiting secant slope.',
          'Compute definite integrals via antiderivatives F(b) - F(a).',
          'Apply u-substitution and integration by parts efficiently.',
        ],
        visualTheme: 'calculus',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Secant Line Approaching Tangent',
            boardFormula: 'f′(x) = lim(h→0) [f(x+h) - f(x)] / h',
            caption:
              'As Δx shrinks toward zero, the average rate of change converges to the instantaneous tangent slope.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Riemann Sums & Accumulated Area',
            boardFormula: '∫ₐᵇ f(x) dx = lim(n→∞) Σ f(xᵢ) Δx',
            caption:
              'Summing narrower rectangles turns discrete approximations into exact signed area beneath f(x).',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Fundamental Theorem of Calculus',
            boardFormula: '∫ₐᵇ f(x) dx = F(b) - F(a)',
            caption:
              'Differentiation and integration act as inverse operations across continuous intervals.',
          },
        ],
      },
      {
        id: 'calc-2',
        moduleTitle: 'Module 02: Matrices & Eigenvalues',
        title: 'Linear Transformations, Determinants & Eigenpairs',
        duration: '19:15',
        durationSeconds: 180,
        summary:
          'See matrices not as grids of numbers, but as geometric transformations scaling and rotating space.',
        keyTakeaways: [
          'Interpret determinant as the signed area scaling factor.',
          'Solve characteristic equation det(A - λI) = 0.',
          'Find eigenvectors used in PCA and differential systems.',
        ],
        visualTheme: 'calculus',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Basis Vectors Under Transformation',
            boardFormula: 'T(v) = A·v',
            caption:
              'Columns of matrix A reveal where the unit basis vectors î and ĵ land after transformation.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Characteristic Equation',
            boardFormula: 'det(A - λI) = 0',
            caption:
              'Eigenvalues λ represent scale factors along directions that remain invariant under matrix A.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Computing Eigenvectors',
            boardFormula: '(A - λI)v = 0',
            caption:
              'Solving the null space for each λ yields the invariant vector directions.',
          },
        ],
      },
    ],
    materials: [
      {
        id: 'mat-calc-1',
        title: 'University Calculus & Matrix Identities Compendium',
        format: 'Lecture Notes',
        pagesOrSize: '6 Pages · Structured Notes',
        category: 'Lecture Notes',
        summary:
          'Essential derivative rules, integration by parts table, Taylor expansions, and matrix determinant properties.',
        content: `STUDYHUB UNIVERSITY LECTURE NOTES — APPLIED CALCULUS

1. CORE DERIVATIVES & INTEGRALS
   - d/dx [e^(kx)] = k e^(kx)
   - d/dx [ln(x)] = 1/x
   - Integration by Parts: ∫ u dv = u·v - ∫ v du

2. LINEAR ALGEBRA CHECKLIST
   - Matrix A is invertible iff det(A) ≠ 0.
   - Eigenvalue condition: A v = λ v  =>  det(A - λI) = 0.
   - Trace(A) = Σ λᵢ   |   det(A) = Π λᵢ.`,
      },
    ],
    quiz: [
      {
        id: 'q-calc-1',
        prompt: 'What is the value of the definite integral ∫₀² 3x² dx?',
        options: ['4', '6', '8', '12'],
        correctIndex: 2,
        explanation:
          'The antiderivative of 3x² is x³. Evaluating from 0 to 2 gives 2³ - 0³ = 8.',
      },
      {
        id: 'q-calc-2',
        prompt:
          'If a 2×2 matrix A has determinant equal to 0, what does this imply about the matrix?',
        options: [
          'It is an identity matrix',
          'It is singular and has no inverse',
          'All eigenvalues are positive',
          'Its columns are orthogonal unit vectors',
        ],
        correctIndex: 1,
        explanation:
          'A zero determinant means linear dependence among columns, collapsing area to zero and making A non-invertible.',
      },
      {
        id: 'q-calc-3',
        prompt: 'The sum of the eigenvalues of any square matrix equals its:',
        options: ['Determinant', 'Rank', 'Trace', 'Norm'],
        correctIndex: 2,
        explanation:
          'By Vieta’s formulas on the characteristic polynomial, the sum of eigenvalues equals the matrix trace (sum of main diagonal entries).',
      },
      {
        id: 'q-calc-4',
        prompt: 'Which technique best evaluates ∫ x · eˣ dx?',
        options: [
          'Partial fractions',
          'Integration by parts',
          'Trigonometric substitution',
          'L’Hôpital’s rule',
        ],
        correctIndex: 1,
        explanation:
          'With a polynomial times an exponential, choosing u = x and dv = eˣ dx simplifies the integral immediately.',
      },
    ],
  },
  {
    id: 'python-data-analytics',
    title: 'Python Programming & Data Analytics Foundations',
    subtitle:
      'Learn Python from clean syntax to data cleaning, exploratory charts, and practical automation.',
    subject: 'Computing',
    level: 'Professional Skills',
    curriculumLabel: 'Career Track · Beginner Friendly',
    instructor: 'Bilal Ahmed',
    instructorRole: 'Lead Data Engineer',
    city: 'Karachi',
    totalDuration: '9h 10m',
    enrolledCount: '24,600 learners',
    thumbnail: '/src/assets/images/course_computing_code_1795793858410.jpg',
    description:
      'A hands-on skill-development course tailored for university students and career switchers across Pakistan looking to enter software engineering, analytics, or remote freelance data roles.',
    lessons: [
      {
        id: 'py-1',
        moduleTitle: 'Module 01: Python Core Logic',
        title: 'Data Structures: Lists, Dictionaries & Comprehensions',
        duration: '15:30',
        durationSeconds: 180,
        summary:
          'Write idiomatic Python by choosing the right collection for fast lookups, clean transformations, and readable pipelines.',
        keyTakeaways: [
          'Differentiate O(1) dictionary lookups from O(n) list scans.',
          'Transform datasets concisely with list and dict comprehensions.',
          'Avoid common mutable default argument pitfalls.',
        ],
        visualTheme: 'python',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Sequences vs Hash Maps',
            boardFormula: 'scores = {"Lahore": 92, "Karachi": 88}',
            caption:
              'Dictionaries map unique keys to values in constant average lookup time.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Pythonic List Comprehensions',
            boardFormula: 'passed = [s for s in marks if s >= 50]',
            caption:
              'Comprehensions combine filtering and mapping into one declarative expression.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Safe Dictionary Access',
            boardFormula: 'city_avg = scores.get("Multan", 0)',
            caption:
              'Using .get() prevents KeyError exceptions when inspecting incomplete real-world datasets.',
          },
        ],
      },
      {
        id: 'py-2',
        moduleTitle: 'Module 02: Data Analysis Workflow',
        title: 'Cleaning Messy CSVs & GroupBy Aggregations',
        duration: '18:00',
        durationSeconds: 180,
        summary:
          'Handle missing values, normalize string columns, and compute summary metrics using clean tabular thinking.',
        keyTakeaways: [
          'Detect and impute missing numeric vs categorical fields.',
          'Group records by city or category to uncover trends.',
          'Export reproducible summary tables for client reporting.',
        ],
        visualTheme: 'python',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Inspecting Schema & Null Values',
            boardFormula: 'df.isna().sum()',
            caption:
              'Always audit null counts and column data types before calculating averages.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Standardizing Text & Dates',
            boardFormula: 'df["city"] = df["city"].str.strip().str.title()',
            caption:
              'Trimming whitespace prevents "lahore " and "Lahore" from splitting into separate groups.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Split-Apply-Combine Aggregations',
            boardFormula: 'df.groupby("subject")["score"].mean()',
            caption:
              'GroupBy summarizes thousands of student rows into clear cohort metrics.',
          },
        ],
      },
    ],
    materials: [
      {
        id: 'mat-py-1',
        title: 'Python & Data Wrangling Cheat Sheet',
        format: 'Reference Guide',
        pagesOrSize: '5 Sections · Annotated Code',
        category: 'Reference Guide',
        summary:
          'Clean syntax patterns for dictionaries, functions, file handling, and Pandas DataFrame operations.',
        content: `STUDYHUB PYTHON & ANALYTICS REFERENCE

1. CORE COLLECTIONS
   - List (ordered, mutable): items = [10, 20, 30]
   - Dict (key-value map): user = {"name": "Amina", "city": "Lahore"}
   - Set (unique values): unique_tags = set(tags)

2. DATA CLEANING WORKFLOW
   - Check missing values: df.isna().sum()
   - Drop incomplete rows: df.dropna(subset=["email"])
   - Fill numeric nulls: df["marks"].fillna(df["marks"].median())
   - Aggregate: df.groupby("province")["students"].sum()`,
      },
    ],
    quiz: [
      {
        id: 'q-py-1',
        prompt:
          'Which Python method safely retrieves a dictionary value without raising a KeyError if the key is missing?',
        options: ['dict.find()', 'dict.get()', 'dict.fetch()', 'dict.lookup()'],
        correctIndex: 1,
        explanation:
          'dict.get(key, default) returns None or the specified default value if the key does not exist.',
      },
      {
        id: 'q-py-2',
        prompt:
          'What is the output of [x * 2 for x in [1, 2, 3, 4] if x % 2 == 0]?',
        options: ['[2, 4]', '[4, 8]', '[2, 4, 6, 8]', '[1, 4, 9, 16]'],
        correctIndex: 1,
        explanation:
          'Only even values (2 and 4) satisfy x % 2 == 0, and doubling them yields [4, 8].',
      },
      {
        id: 'q-py-3',
        prompt:
          'Why is df["city"].str.strip() recommended before running a groupby operation?',
        options: [
          'It sorts strings alphabetically',
          'It converts strings into integers',
          'It removes leading/trailing spaces that would create duplicate group labels',
          'It deletes empty rows automatically',
        ],
        correctIndex: 2,
        explanation:
          'Hidden spaces cause identical categories like "Karachi" and "Karachi " to be grouped separately.',
      },
      {
        id: 'q-py-4',
        prompt:
          'Which built-in Python structure automatically eliminates duplicate elements?',
        options: ['list', 'tuple', 'set', 'deque'],
        correctIndex: 2,
        explanation: 'Sets store only unique hashable items.',
      },
    ],
  },
  {
    id: 'matric-olevel-math',
    title: 'Matric & O-Level Mathematics: Algebra to Geometry',
    subtitle:
      'Step-by-step mastery of quadratic equations, simultaneous systems, and circle theorems.',
    subject: 'Mathematics',
    level: 'School',
    curriculumLabel: 'Grade 9–10 · Matric & O-Level',
    instructor: 'Sadaf Raza',
    instructorRole: 'Secondary Mathematics Educator',
    city: 'Rawalpindi',
    totalDuration: '5h 30m',
    enrolledCount: '21,100 learners',
    thumbnail: '/src/assets/images/course_math_calculus_1795793858562.jpg',
    description:
      'Built for Class 9, Class 10, and O-Level learners across Pakistan. Focuses on clear conceptual explanations, board marking-scheme steps, and error-free algebra.',
    lessons: [
      {
        id: 'mat9-1',
        moduleTitle: 'Module 01: Quadratic Algebra',
        title: 'Factorization, Completing the Square & Discriminant',
        duration: '13:45',
        durationSeconds: 180,
        summary:
          'Solve every quadratic equation confidently and predict root types instantly using b² - 4ac.',
        keyTakeaways: [
          'Split the middle term systematically without guessing.',
          'Use the quadratic formula x = (-b ± √(b² - 4ac)) / 2a.',
          'Classify roots as real, equal, or complex via the discriminant.',
        ],
        visualTheme: 'algebra',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Standard Quadratic Form',
            boardFormula: 'ax² + bx + c = 0   (a ≠ 0)',
            caption:
              'A quadratic graph forms a symmetric parabola whose x-intercepts represent real roots.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'The Quadratic Formula',
            boardFormula: 'x = (-b ± √(b² - 4ac)) / 2a',
            caption:
              'Derived directly by completing the square on the general quadratic equation.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Nature of Roots via Discriminant',
            boardFormula: 'Δ = b² - 4ac',
            caption:
              'Δ > 0 yields two distinct real roots; Δ = 0 gives one repeated root tangent to the x-axis.',
          },
        ],
      },
      {
        id: 'mat9-2',
        moduleTitle: 'Module 02: Euclidean Circle Theorems',
        title: 'Central Angles, Cyclic Quadrilaterals & Tangents',
        duration: '14:50',
        durationSeconds: 180,
        summary:
          'Visualize angle relationships inside circles so geometry proofs become straightforward and memorable.',
        keyTakeaways: [
          'Angle at the center equals twice the angle at the circumference.',
          'Opposite angles of a cyclic quadrilateral sum to 180°.',
          'A tangent meets the radius at exactly 90°.',
        ],
        visualTheme: 'algebra',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Center vs Circumference Angle',
            boardFormula: '∠AOB = 2 × ∠ACB',
            caption:
              'When subtended by the same arc AB, the central angle is always double the inscribed angle.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Angle in a Semicircle',
            boardFormula: '∠ACB = 90°  (when AB is diameter)',
            caption:
              'Because the straight diameter creates a 180° central angle, the inscribed angle is 90°.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Tangent-Radius Perpendicularity',
            boardFormula: 'OT ⟂ Tangent',
            caption:
              'Every tangent line touches the circle perpendicularly to the radius at the point of contact.',
          },
        ],
      },
    ],
    materials: [
      {
        id: 'mat-school-1',
        title: 'Matric & O-Level Algebra & Theorems Summary',
        format: 'Formula Sheet',
        pagesOrSize: '3 Pages · Exam Ready',
        category: 'Formula Sheet',
        summary:
          'All high-frequency algebraic identities, quadratic rules, and 6 core circle theorems in one clean sheet.',
        content: `STUDYHUB SCHOOL REVISION SHEET — MATRIC & O-LEVEL MATH

1. ALGEBRAIC IDENTITIES
   - (a + b)² = a² + 2ab + b²
   - a² - b² = (a - b)(a + b)
   - a³ + b³ = (a + b)(a² - ab + b²)

2. QUADRATIC ROOTS (ax² + bx + c = 0)
   - Sum of roots: α + β = -b / a
   - Product of roots: αβ = c / a
   - Discriminant Δ = b² - 4ac

3. CIRCLE THEOREMS
   - Angle at center = 2 × angle at circumference.
   - Angle in a semicircle = 90°.
   - Opposite angles in a cyclic quadrilateral sum to 180°.`,
      },
    ],
    quiz: [
      {
        id: 'q-mat9-1',
        prompt:
          'If the discriminant (b² - 4ac) of a quadratic equation is equal to zero, the roots are:',
        options: [
          'Imaginary and unequal',
          'Real and equal',
          'Real and irrational',
          'Always zero',
        ],
        correctIndex: 1,
        explanation:
          'When Δ = 0, the ±√Δ term vanishes, leaving a single repeated real root x = -b / (2a).',
      },
      {
        id: 'q-mat9-2',
        prompt:
          'What is the sum of opposite interior angles in a cyclic quadrilateral?',
        options: ['90°', '180°', '270°', '360°'],
        correctIndex: 1,
        explanation:
          'All four vertices lie on a circle, forcing each opposite pair of angles to be supplementary (180°).',
      },
      {
        id: 'q-mat9-3',
        prompt: 'Find the sum of roots for 2x² - 6x + 5 = 0.',
        options: ['-3', '3', '5/2', '-6'],
        correctIndex: 1,
        explanation: 'Sum of roots = -b / a = -(-6) / 2 = 3.',
      },
    ],
  },
  {
    id: 'career-communication-freelancing',
    title: 'Business Communication, Freelancing & Portfolio Design',
    subtitle:
      'Communicate clearly with global clients, structure winning project proposals, and present your work professionally.',
    subject: 'Career Skills',
    level: 'Professional Skills',
    curriculumLabel: 'Freelancing & Workplace Readiness',
    instructor: 'Zainab Qureshi',
    instructorRole: 'Product & Communications Strategist',
    city: 'Lahore',
    totalDuration: '4h 50m',
    enrolledCount: '16,900 learners',
    thumbnail:
      '/src/assets/images/course_skills_communication_1795793859171.jpg',
    description:
      'Practical workplace and remote-career training for Pakistani graduates and independent professionals. Learn how to write concise proposals, run discovery calls, and build high-trust case studies.',
    lessons: [
      {
        id: 'comm-1',
        moduleTitle: 'Module 01: Clear Written Communication',
        title: 'Writing High-Trust Client Proposals & Project Scopes',
        duration: '12:40',
        durationSeconds: 180,
        summary:
          'Replace generic copy-paste pitches with structured 3-part proposals focused on client outcomes and clear deliverables.',
        keyTakeaways: [
          'Open by restating the client’s core problem accurately.',
          'Break deliverables into dated milestones with acceptance criteria.',
          'Eliminate vague promises in favor of concrete proof.',
        ],
        visualTheme: 'communication',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'The 3-Part Proposal Framework',
            boardFormula: 'Diagnosis  →  Plan  →  Relevant Proof',
            caption:
              'Clients respond when you show you understood their problem within the first two sentences.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Defining Crisp Milestones',
            boardFormula: 'Milestone = Deliverable + Review Window',
            caption:
              'Explicit milestone scope prevents misunderstandings and protects both client and freelancer.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Portfolio Case Study Structure',
            boardFormula: 'Context  →  Action  →  Measured Result',
            caption:
              'Show the before-and-after outcome rather than listing tools alone.',
          },
        ],
      },
    ],
    materials: [
      {
        id: 'mat-comm-1',
        title: 'Client Proposal & Portfolio Case Study Template',
        format: 'Reference Guide',
        pagesOrSize: '2 Templates · Ready to Customize',
        category: 'Reference Guide',
        summary:
          'Reusable proposal outline and case-study writing checklist for remote software, design, and writing roles.',
        content: `STUDYHUB CAREER GUIDE — PROPOSAL & CASE STUDY TEMPLATE

PART 1: CONCISE CLIENT PROPOSAL
1. Context Hook: Reference one specific detail from the client's brief.
2. Proposed Approach: Outline 2–3 concrete steps and timeline.
3. Proof Link: Share 1 directly relevant project outcome.
4. Next Step: Offer a short 15-minute clarifying call or starter milestone.

PART 2: CASE STUDY CHECKLIST
- State the initial bottleneck or requirement.
- Explain your design or engineering decision.
- Report a concrete result (speed, clarity, completion rate, or revenue impact).`,
      },
    ],
    quiz: [
      {
        id: 'q-comm-1',
        prompt:
          'What should the opening lines of an effective client proposal focus on?',
        options: [
          'Your full life biography and list of every tool you know',
          'Demonstrating clear understanding of the client’s specific problem',
          'Asking for payment before reviewing requirements',
          'Generic praise about their company',
        ],
        correctIndex: 1,
        explanation:
          'Leading with an accurate diagnosis of the client’s problem immediately differentiates your proposal from generic templates.',
      },
      {
        id: 'q-comm-2',
        prompt:
          'In a portfolio case study, what makes an outcome statement credible?',
        options: [
          'Using buzzwords like "world-class synergy"',
          'Listing only the color palette',
          'Pairing the change you made with a concrete, verifiable result',
          'Hiding the project constraints',
        ],
        correctIndex: 2,
        explanation:
          'Concrete before/after context and measurable results show real problem-solving skill.',
      },
    ],
  },
  {
    id: 'fsc-mdcat-chemistry',
    title: 'FSc Chemistry & MDCAT Organic Foundations',
    subtitle:
      'Master hybridization, functional groups, reaction mechanisms, and high-yield MDCAT concepts.',
    subject: 'Chemistry',
    level: 'College',
    curriculumLabel: 'FSc Part II · MDCAT Prep',
    instructor: 'Dr. Kamran Haider',
    instructorRole: 'Chemistry Faculty & Entry Test Mentor',
    city: 'Peshawar',
    totalDuration: '6h 05m',
    enrolledCount: '15,800 learners',
    thumbnail: '/src/assets/images/course_physics_lab_1795793858819.jpg',
    description:
      'Structured specifically around Pakistan’s FSc Part II and PMC/MDCAT organic chemistry syllabus, emphasizing electron flow rather than rote memorization.',
    lessons: [
      {
        id: 'chem-1',
        moduleTitle: 'Module 01: Organic Structure & Reactivity',
        title: 'Carbon Hybridization, Inductive Effect & Electrophiles',
        duration: '16:00',
        durationSeconds: 180,
        summary:
          'Predict bond angles, acidity trends, and nucleophilic attack sites from orbital hybridization alone.',
        keyTakeaways: [
          'Compare sp³, sp², and sp bond angles and s-character.',
          'Identify nucleophiles vs electrophiles in organic mechanisms.',
          'Rank carboxylic acid and alcohol acidity cleanly.',
        ],
        visualTheme: 'chemistry',
        chapters: [
          {
            timeLabel: '00:00',
            seconds: 0,
            topic: 'Orbital Hybridization Geometry',
            boardFormula: 'sp³ (109.5°)  |  sp² (120°)  |  sp (180°)',
            caption:
              'Higher s-character pulls bonding electrons closer to the nucleus, increasing electronegativity.',
          },
          {
            timeLabel: '01:00',
            seconds: 60,
            topic: 'Nucleophiles & Electrophiles',
            boardFormula: 'Nu:⁻  →  E⁺',
            caption:
              'Curved arrows always start at an electron-rich site and point toward an electron-deficient atom.',
          },
          {
            timeLabel: '02:00',
            seconds: 120,
            topic: 'Carbocation Stability Order',
            boardFormula: '3° > 2° > 1° > CH₃⁺',
            caption:
              'Hyperconjugation and alkyl inductive donation stabilize tertiary carbocations most effectively.',
          },
        ],
      },
    ],
    materials: [
      {
        id: 'mat-chem-1',
        title: 'MDCAT Organic Reactivity & Functional Group Map',
        format: 'Study Sheet',
        pagesOrSize: '3 Pages · High-Yield Summary',
        category: 'Lecture Notes',
        summary:
          'Quick comparisons of SN1 vs SN2, Markovnikov addition, and aldehyde/ketone identification tests.',
        content: `STUDYHUB MDCAT CHEMISTRY SUMMARY

1. HYBRIDIZATION & GEOMETRY
   - Alkane (sp³): Tetrahedral, 109.5°, 25% s-character
   - Alkene (sp²): Trigonal planar, 120°, 33.3% s-character
   - Alkyne (sp): Linear, 180°, 50% s-character

2. MECHANISM ESSENTIALS
   - SN1: Two steps, carbocation intermediate, favored by 3° substrates & polar protic solvents.
   - SN2: Single concerted backside attack, inversion of configuration, favored by 1° substrates.

3. CLASSIC DISTINCTION TESTS
   - Tollens' Reagent (Ag⁺): Positive silver mirror for Aldehydes; negative for Ketones.
   - Lucas Test: 3° alcohols react immediately; 2° in 5 min; 1° only on heating.`,
      },
    ],
    quiz: [
      {
        id: 'q-chem-1',
        prompt:
          'What is the hybridization state and bond angle of carbon atoms in ethene (C₂H₄)?',
        options: [
          'sp³, 109.5°',
          'sp², 120°',
          'sp, 180°',
          'sp³d, 90°',
        ],
        correctIndex: 1,
        explanation:
          'Each carbon in ethene forms three sigma bonds and one pi bond, corresponding to sp² hybridization and 120° trigonal planar geometry.',
      },
      {
        id: 'q-chem-2',
        prompt: 'Which reagent distinguishes aldehydes from ketones via a silver mirror?',
        options: [
          'Lucas reagent',
          'Tollens’ reagent',
          'Grignard reagent',
          'Baeyer’s reagent',
        ],
        correctIndex: 1,
        explanation:
          'Tollens’ reagent (ammoniacal silver nitrate) oxidizes aldehydes to carboxylate ions while reducing Ag⁺ to metallic silver.',
      },
      {
        id: 'q-chem-3',
        prompt: 'Which carbocation is the most stable?',
        options: ['Methyl (CH₃⁺)', 'Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'],
        correctIndex: 3,
        explanation:
          'Three alkyl groups stabilize the positive charge through inductive electron donation and hyperconjugation.',
      },
    ],
  },
];

export const SKILL_PROGRAMS: SkillProgram[] = [
  {
    id: 'track-ecat-nust',
    title: 'Engineering Entry Test Readiness (ECAT / NUST NET)',
    audience: 'College & FSc Students',
    duration: '10 Weeks · Self-Paced',
    pace: '4–5 hours / week',
    summary:
      'Structured quantitative and conceptual physics preparation pairing visual derivations with timed MCQ practice.',
    outcomes: [
      'Master optics, projectile kinematics, and high-frequency numerical shortcuts.',
      'Build speed on university-grade calculus and linear algebra readiness.',
      'Benchmark readiness across timed practice tests.',
    ],
    featuredCourseIds: ['fsc-physics-optics', 'uni-applied-calculus'],
  },
  {
    id: 'track-python-career',
    title: 'Python Analytics & Remote Freelancing Pathway',
    audience: 'University Learners & Graduates',
    duration: '8 Weeks · Self-Paced',
    pace: '5 hours / week',
    summary:
      'Combine practical Python data wrangling with client communication and portfolio case-study writing for local and global remote work.',
    outcomes: [
      'Clean and analyze real CSV datasets with reproducible Python scripts.',
      'Write structured project proposals and milestone scopes.',
      'Publish outcome-driven portfolio case studies.',
    ],
    featuredCourseIds: ['python-data-analytics', 'career-communication-freelancing'],
  },
  {
    id: 'track-board-excellence',
    title: 'Matric & O-Level Board Distinction Mastery',
    audience: 'School Students (Grade 9–10)',
    duration: '12 Weeks · Self-Paced',
    pace: '3 hours / week',
    summary:
      'Strengthen core algebra, quadratic analysis, and Euclidean geometry theorems with structured revision sheets.',
    outcomes: [
      'Solve board-format algebra proofs cleanly without skipped steps.',
      'Apply circle theorems rapidly in multi-step geometry problems.',
      'Track weekly study goals ahead of annual board exams.',
    ],
    featuredCourseIds: ['matric-olevel-math'],
  },
  {
    id: 'track-mdcat-prep',
    title: 'Pre-Medical & MDCAT Science Foundations',
    audience: 'FSc Pre-Medical & Entry Aspirants',
    duration: '8 Weeks · Self-Paced',
    pace: '4–6 hours / week',
    summary:
      'Deep conceptual grounding in organic mechanisms, hybridization, and physics wave optics aligned with national entry-test syllabi.',
    outcomes: [
      'Predict organic reaction mechanisms instead of memorizing isolated reactions.',
      'Reinforce high-yield FSc concepts with downloadable revision summaries.',
      'Practice timed concept checks with detailed answer explanations.',
    ],
    featuredCourseIds: ['fsc-mdcat-chemistry', 'fsc-physics-optics'],
  },
];

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    id: 'test-1',
    name: 'Hamza Tariq',
    role: 'BS Computer Science Student',
    institution: 'FAST-NUCES',
    city: 'Lahore',
    quote:
      'Before StudyHub, I struggled to connect linear algebra matrices to actual transformations. Watching the visual chapter lectures before midterms turned abstract formulas into clear geometry.',
    outcome: 'Raised Calculus & Linear Algebra grade from C+ to A-',
  },
  {
    id: 'test-2',
    name: 'Maham Fatima',
    role: 'FSc Pre-Medical Learner',
    institution: 'Islamabad Model College for Girls',
    city: 'Islamabad',
    quote:
      'Having organized revision sheets right next to the organic chemistry lectures saved hours before MDCAT practice mocks. I could set weekly goals and revise at my own pace after college.',
    outcome: 'Scored 94% on Organic Chemistry mock assessments',
  },
  {
    id: 'test-3',
    name: 'Usman Raza',
    role: 'Junior Data Analyst & Freelancer',
    institution: 'University of Karachi Alumni',
    city: 'Karachi',
    quote:
      'Pairing the Python data cleaning lessons with the proposal-writing track helped me turn class scripts into real portfolio case studies and land my first remote analytics project.',
    outcome: 'Completed 2 skill tracks in 6 weeks self-paced',
  },
];
