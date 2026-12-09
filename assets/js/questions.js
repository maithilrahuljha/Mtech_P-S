window.LEARNING_DATA = {
  "theorySections": [
    {
      "id": "t1",
      "number": 1,
      "title": "Probability foundations",
      "short": "Experiments, events, axioms and counting",
      "sources": [
        "F-1.pdf",
        "Probability Theory Notes.pdf",
        "Probability_Statistics_Quiz_Questions_1.pdf · Quiz 1"
      ]
    },
    {
      "id": "t2",
      "number": 2,
      "title": "Conditional probability and Bayes",
      "short": "Conditioning, total probability, Bayes and independence",
      "sources": [
        "F-1.pdf",
        "Probability Theory Notes.pdf",
        "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 2 and 5"
      ]
    },
    {
      "id": "t3",
      "number": 3,
      "title": "Random variables and distribution functions",
      "short": "PMF, PDF, CDF, transformations and inverse-CDF sampling",
      "sources": [
        "F-2.pdf",
        "Random Variable  Distribution Function.pdf",
        "Random_sample.pdf",
        "Random_sample (1).pdf",
        "EMC5103_Lab_10.ipynb"
      ]
    },
    {
      "id": "t4",
      "number": 4,
      "title": "Continuous distributions and lab plots",
      "short": "Uniform, exponential, normal and empirical CDF ideas",
      "sources": [
        "Continuous_distribution.pdf",
        "Plotting_2.pdf",
        "EMC5103_Lab5.ipynb",
        "EMC5103_Lab8.ipynb",
        "EMC5103_Lab9.ipynb"
      ]
    },
    {
      "id": "t5",
      "number": 5,
      "title": "Descriptive statistics and visual summaries",
      "short": "Mean, median, mode, partitions, box plots and scatter plots",
      "sources": [
        "Mean_Median_Mode_Partition.pdf",
        "Plotting_1.pdf",
        "EMC5103_Lab2.ipynb",
        "EMC5103_Lab3.ipynb",
        "EMC5103_Lab4.ipynb"
      ]
    },
    {
      "id": "t6",
      "number": 6,
      "title": "Multiple random variables",
      "short": "Joint, marginal, conditional distributions and independence",
      "sources": [
        "F-3.pdf",
        "Multiple Random Variables.pdf",
        "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 3 and 5"
      ]
    },
    {
      "id": "t7",
      "number": 7,
      "title": "Expectation, moments and limit laws",
      "short": "Variance, covariance, MGF, inequalities, WLLN and CLT",
      "sources": [
        "Updated F-4.pdf",
        "Expectation, Variance and Covariance.pdf",
        "Probability Theory Notes.pdf",
        "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 3 and 5"
      ]
    },
    {
      "id": "t8",
      "number": 8,
      "title": "Point estimation and estimator quality",
      "short": "Unbiasedness, MVUE, Cramer-Rao, MLE, efficiency and MSE",
      "sources": [
        "Updated F5.pdf",
        "Probability Theory Notes.pdf · syllabus",
        "Probability_Statistics_Quiz_Questions_1.pdf · Quiz 5",
        "Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf"
      ]
    },
    {
      "id": "t9",
      "number": 9,
      "title": "Interval estimation",
      "short": "Confidence intervals, coverage and sample size",
      "sources": [
        "Interval_Estimation.pdf",
        "EMC5103_Lab12.ipynb",
        "Probability Theory Notes.pdf · syllabus",
        "Probability_Statistics_Quiz_Questions_1.pdf · Quiz 5"
      ]
    },
    {
      "id": "t10",
      "number": 10,
      "title": "Hypothesis testing",
      "short": "Errors, critical regions, p-values, power and Neyman-Pearson",
      "sources": [
        "Testing of Hypothesis.pdf",
        "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 4 and 5",
        "Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf"
      ]
    }
  ],
  "sourceFiles": [
    "F-1.pdf",
    "F-2.pdf",
    "F-3.pdf",
    "Updated F-4.pdf",
    "Updated F5.pdf",
    "Probability Theory Notes.pdf",
    "Random Variable  Distribution Function.pdf",
    "Multiple Random Variables.pdf",
    "Expectation, Variance and Covariance.pdf",
    "Testing of Hypothesis.pdf",
    "Continuous_distribution.pdf",
    "Interval_Estimation.pdf",
    "Mean_Median_Mode_Partition.pdf",
    "Plotting_1.pdf",
    "Plotting_2.pdf",
    "Random_sample.pdf",
    "Random_sample (1).pdf",
    "Probability_Statistics_Quiz_Questions_1.pdf",
    "Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf",
    "EMC5103_Lab1.ipynb",
    "EMC5103_Lab2.ipynb",
    "EMC5103_Lab3.ipynb",
    "EMC5103_Lab4.ipynb",
    "EMC5103_Lab5.ipynb",
    "EMC5103_Lab6.ipynb",
    "EMC5103_Lab7.ipynb",
    "EMC5103_Lab8.ipynb",
    "EMC5103_Lab9.ipynb",
    "EMC5103_Lab_10.ipynb",
    "EMC5103_Lab12.ipynb"
  ],
  "site": [
    {
      "id": 1,
      "type": "mcq",
      "section": 1,
      "source": "F-1 · Probability Theory Notes · Quiz 1",
      "prompt": "A packet is recorded as late (L) or on time (O) on three consecutive days. Which statement correctly identifies a sample point, an event and the sample space?",
      "options": [
        "A sample point is “exactly two late days”; an event is LLO; the sample space is {L, O}.",
        "A sample point is LLO; an event is {LLO, LOL, OLL}; the sample space is all 8 ordered triples.",
        "A sample point is all 8 triples; an event is LLO; the sample space is {L, O}.",
        "A sample point is the experiment; an event is “late on day 1”; the sample space is the three days."
      ],
      "answer": 1,
      "explain": "One performance gives one ordered triple (a sample point). An event is a set of sample points, and the sample space is the set of all 8 triples.",
      "tip": "A sample point is one outcome; an event is a subset of the sample space.",
      "rationale": "A sample point is one outcome; an event is a subset of the sample space.",
      "reinforce": "Theory §1 · Probability foundations: A sample point is one outcome; an event is a subset of the sample space."
    },
    {
      "id": 2,
      "type": "tf",
      "section": 1,
      "source": "Probability Theory Notes · Quiz 1 Q2, Q7, Q8",
      "prompt": "The classical approach can be used directly to predict tomorrow's rainfall from historical rainfall frequencies because rain and no-rain are equally likely.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Historical frequencies call for the empirical/relative-frequency approach. Classical probability needs equally likely outcomes.",
      "tip": "Classical probability needs equally likely outcomes; observed frequencies need the empirical approach.",
      "rationale": "Classical probability needs equally likely outcomes; observed frequencies need the empirical approach.",
      "reinforce": "Theory §1 · Probability foundations: Classical probability needs equally likely outcomes; observed frequencies need the empirical approach."
    },
    {
      "id": 3,
      "type": "mcq",
      "section": 1,
      "source": "Probability Theory Notes · Quiz 1 Q1",
      "prompt": "Which set of statements matches Kolmogorov's axioms?",
      "options": [
        "P(A) ≥ 0, P(S) = 1, and P(A ∪ B) = P(A) + P(B) for every pair A, B.",
        "P(A) > 0, P(S) ≤ 1, and additivity for disjoint events only.",
        "P(A) ≥ 0, P(S) = 1, and countable additivity for mutually exclusive events.",
        "P(A) ≤ 1, P(∅) = 1, and additivity for independent events."
      ],
      "answer": 2,
      "explain": "Non-negativity, unit probability for the sample space, and additivity over mutually exclusive events are the axioms; the union rule for arbitrary events also subtracts the intersection.",
      "tip": "The axioms are non-negativity, P(S)=1, and additivity for mutually exclusive events.",
      "rationale": "The axioms are non-negativity, P(S)=1, and additivity for mutually exclusive events.",
      "reinforce": "Theory §1 · Probability foundations: The axioms are non-negativity, P(S)=1, and additivity for mutually exclusive events."
    },
    {
      "id": 4,
      "type": "mcq",
      "section": 1,
      "source": "Probability Theory Notes · Quiz 1 Q5",
      "prompt": "In a 13-card bridge hand, what is the probability of exactly 9 cards from one specified suit, say hearts?",
      "options": [
        "C(13,9) × C(39,4) / C(52,13)",
        "4 × C(13,9) × C(39,4) / C(52,13)",
        "C(39,9) × C(13,4) / C(52,13)",
        "C(13,9) / C(52,13)"
      ],
      "answer": 0,
      "explain": "Choose 9 of the 13 hearts and 4 of the other 39 cards; divide by all C(52,13) hands. The factor 4 would count any of the four suits.",
      "tip": "Counting uses favourable equally likely hands divided by all equally likely hands.",
      "rationale": "Counting uses favourable equally likely hands divided by all equally likely hands.",
      "reinforce": "Theory §1 · Probability foundations: Counting uses favourable equally likely hands divided by all equally likely hands."
    },
    {
      "id": 5,
      "type": "tf",
      "section": 1,
      "source": "Probability Theory Notes · Quiz 1 Q3",
      "prompt": "For any event A, the events A and A^c are mutually exclusive and exhaustive, so P(A) + P(A^c) = 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A and its complement have empty intersection and their union is S; by additivity and P(S)=1 their probabilities sum to 1.",
      "tip": "Complementary events are disjoint and together make the whole sample space.",
      "rationale": "Complementary events are disjoint and together make the whole sample space.",
      "reinforce": "Theory §1 · Probability foundations: Complementary events are disjoint and together make the whole sample space."
    },
    {
      "id": 6,
      "type": "mcq",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 2 Q1",
      "prompt": "P(A) = 1/2, P(A ∪ B) = 3/5 and P(A | B) = 2/5. Find P(B).",
      "options": [
        "1/6",
        "1/5",
        "1/4",
        "1/3"
      ],
      "answer": 0,
      "explain": "P(A∩B) = (2/5)P(B). Then 3/5 = 1/2 + P(B) − (2/5)P(B), so 1/10 = (3/5)P(B) and P(B) = 1/6.",
      "tip": "Use P(A∪B)=P(A)+P(B)−P(A∩B) and P(A∩B)=P(A|B)P(B).",
      "rationale": "Use P(A∪B)=P(A)+P(B)−P(A∩B) and P(A∩B)=P(A|B)P(B).",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Use P(A∪B)=P(A)+P(B)−P(A∩B) and P(A∩B)=P(A|B)P(B)."
    },
    {
      "id": 7,
      "type": "mcq",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 5 Q4",
      "prompt": "A disease has 1% prevalence. A test is 99% sensitive and has a 5% false-positive rate. Approximately what is P(disease | positive test)?",
      "options": [
        "0.99",
        "0.167",
        "0.050",
        "0.010"
      ],
      "answer": 1,
      "explain": "Numerator = 0.01 × 0.99 = 0.0099; denominator = 0.0099 + 0.99 × 0.05 = 0.0594; posterior ≈ 0.167.",
      "tip": "Bayes' theorem combines prior, likelihood and total probability of the evidence.",
      "rationale": "Bayes' theorem combines prior, likelihood and total probability of the evidence.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Bayes' theorem combines prior, likelihood and total probability of the evidence."
    },
    {
      "id": 8,
      "type": "tf",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 2 Q4",
      "prompt": "If P(A) > P(B) > 0 and P(A∩B) > 0, then P(A | B) > P(B | A).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Both conditional probabilities have numerator P(A∩B); dividing by the smaller P(B) gives the larger value.",
      "tip": "P(A|B)=P(A∩B)/P(B) and P(B|A)=P(A∩B)/P(A); compare the denominators.",
      "rationale": "P(A|B)=P(A∩B)/P(B) and P(B|A)=P(A∩B)/P(A); compare the denominators.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: P(A|B)=P(A∩B)/P(B) and P(B|A)=P(A∩B)/P(A); compare the denominators."
    },
    {
      "id": 9,
      "type": "mcq",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 5 Q3",
      "prompt": "For a partition B1, …, Bk of S, which expression is the law of total probability?",
      "options": [
        "P(A) = Σ_i P(A | Bi) P(Bi)",
        "P(A) = Σ_i P(Bi | A) P(A)",
        "P(A) = Π_i P(A | Bi)",
        "P(A) = Σ_i P(A ∩ Bi) / P(A)"
      ],
      "answer": 0,
      "explain": "Partition A into A∩Bi and sum: P(A)=Σ P(A∩Bi)=Σ P(A|Bi)P(Bi).",
      "tip": "Total probability averages conditional probabilities over a partition.",
      "rationale": "Total probability averages conditional probabilities over a partition.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Total probability averages conditional probabilities over a partition."
    },
    {
      "id": 10,
      "type": "tf",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 3 Q7, Q13",
      "prompt": "If P(A | B) = P(A), then A and B must be mutually exclusive.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "P(A|B)=P(A) is the definition of independence (for P(B)>0). Mutually exclusive events with positive probability are dependent.",
      "tip": "Unchanged conditional probability means independence, not mutual exclusivity.",
      "rationale": "Unchanged conditional probability means independence, not mutual exclusivity.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Unchanged conditional probability means independence, not mutual exclusivity."
    },
    {
      "id": 11,
      "type": "mcq",
      "section": 3,
      "source": "Random Variable notes · Quiz 2 Q8",
      "prompt": "Which quantity is necessarily a discrete random variable?",
      "options": [
        "Lifetime of a light bulb",
        "Number of defective items in a sample of 20",
        "Amount of rainfall in a day",
        "Height of a randomly chosen person"
      ],
      "answer": 1,
      "explain": "It can take only the finite set {0, 1, …, 20}; the other three are measurements on intervals.",
      "tip": "Discrete variables take finite or countably many values; continuous variables fill intervals.",
      "rationale": "Discrete variables take finite or countably many values; continuous variables fill intervals.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Discrete variables take finite or countably many values; continuous variables fill intervals."
    },
    {
      "id": 12,
      "type": "mcq",
      "section": 3,
      "source": "Random Variable notes · Quiz 2 Q10",
      "prompt": "Which property is NOT required for a valid CDF F(x)?",
      "options": [
        "Non-decreasing",
        "Right-continuous",
        "Limits 0 at −∞ and 1 at +∞",
        "Strictly increasing"
      ],
      "answer": 3,
      "explain": "A CDF may be flat (discrete distributions give step functions), so strict increase is not required.",
      "tip": "A CDF is non-decreasing and right-continuous, but it may have flat parts.",
      "rationale": "A CDF is non-decreasing and right-continuous, but it may have flat parts.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A CDF is non-decreasing and right-continuous, but it may have flat parts."
    },
    {
      "id": 13,
      "type": "tf",
      "section": 3,
      "source": "Random Variable notes · Quiz 2 Q9",
      "prompt": "For a continuous random variable, a density can exceed 1 even though P(X = x) = 0 for every x.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A density is probability per unit length, not a point probability; a single point has zero interval width.",
      "tip": "A PDF may exceed 1; point probabilities for continuous variables are always 0.",
      "rationale": "A PDF may exceed 1; point probabilities for continuous variables are always 0.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A PDF may exceed 1; point probabilities for continuous variables are always 0."
    },
    {
      "id": 14,
      "type": "mcq",
      "section": 3,
      "source": "Random_sample.pdf · EMC5103_Lab9",
      "prompt": "Using inverse transformation with U ~ Uniform(0,1) and exponential CDF F(x)=1−e^(−λx), which generated value X is correct?",
      "options": [
        "−ln(1−U)/λ",
        "−λ ln(1−U)",
        "1−e^(−λU)",
        "e^(−λU)"
      ],
      "answer": 0,
      "explain": "Set U = 1−e^(−λX), so e^(−λX)=1−U and X = −ln(1−U)/λ.",
      "tip": "Inverse-CDF sampling solves U=F(X) for X.",
      "rationale": "Inverse-CDF sampling solves U=F(X) for X.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Inverse-CDF sampling solves U=F(X) for X."
    },
    {
      "id": 15,
      "type": "tf",
      "section": 3,
      "source": "Random Variable notes · Quiz 3 Q1, Q6",
      "prompt": "A PMF gives P(X=x) for a discrete variable, while a PDF value f(x) is itself P(X=x) for a continuous variable.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A PMF gives point probabilities; a PDF is a density whose integral over an interval gives probability.",
      "tip": "PMF → point probability; PDF → density, and probabilities come from integrals.",
      "rationale": "PMF → point probability; PDF → density, and probabilities come from integrals.",
      "reinforce": "Theory §3 · Random variables and distribution functions: PMF → point probability; PDF → density, and probabilities come from integrals."
    },
    {
      "id": 16,
      "type": "mcq",
      "section": 4,
      "source": "Continuous_distribution.pdf · EMC5103_Lab8",
      "prompt": "If X ~ Uniform(a,b) has constant density c on [a,b], what is c?",
      "options": [
        "b−a",
        "1/(b−a)",
        "(a+b)/2",
        "(b−a)^2/12"
      ],
      "answer": 1,
      "explain": "Total area must be 1: c × (b−a) = 1, hence c = 1/(b−a).",
      "tip": "Normalisation means the area under a density over its support equals 1.",
      "rationale": "Normalisation means the area under a density over its support equals 1.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Normalisation means the area under a density over its support equals 1."
    },
    {
      "id": 17,
      "type": "mcq",
      "section": 4,
      "source": "Continuous_distribution.pdf · EMC5103_Lab8",
      "prompt": "In Lab 8 the exponential rate is λ = 0.5. What is F(2) = P(X ≤ 2)?",
      "options": [
        "0.368",
        "0.632",
        "0.500",
        "0.865"
      ],
      "answer": 1,
      "explain": "F(2)=1−e^(−0.5×2)=1−e^(−1)≈0.632; the survival probability is 0.368.",
      "tip": "For Exponential(λ), F(x)=1−e^(−λx) and P(X>x)=e^(−λx).",
      "rationale": "For Exponential(λ), F(x)=1−e^(−λx) and P(X>x)=e^(−λx).",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: For Exponential(λ), F(x)=1−e^(−λx) and P(X>x)=e^(−λx)."
    },
    {
      "id": 18,
      "type": "tf",
      "section": 4,
      "source": "Random Variable notes · Quiz 5 Q13",
      "prompt": "For a continuous distribution, P(a < X ≤ b) = F(b) − F(a).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The CDF accumulates probability up to a point, so subtracting gives the interval probability.",
      "tip": "Interval probabilities come from differences of the CDF.",
      "rationale": "Interval probabilities come from differences of the CDF.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Interval probabilities come from differences of the CDF."
    },
    {
      "id": 19,
      "type": "mcq",
      "section": 4,
      "source": "EMC5103_Lab9.ipynb",
      "prompt": "Lab 9 numerically integrates x·normal_dist(x) with μ = 10 and σ = 20. What value should the integral return?",
      "options": [
        "0",
        "10",
        "20",
        "400"
      ],
      "answer": 1,
      "explain": "E[X] for a normal distribution is μ, so the weighted integral returns 10; E[X^2]−E[X]^2 would return σ^2 = 400.",
      "tip": "The mean of a distribution is E[X], while variance is E[X^2]−E[X]^2.",
      "rationale": "The mean of a distribution is E[X], while variance is E[X^2]−E[X]^2.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The mean of a distribution is E[X], while variance is E[X^2]−E[X]^2."
    },
    {
      "id": 20,
      "type": "tf",
      "section": 4,
      "source": "Plotting_2.pdf · EMC5103_Lab5",
      "prompt": "A P-P/empirical-CDF check compares cumulative probabilities; for a discrete sample the CDF is a step function.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The plotting handout builds cumulative probabilities from sorted sample values, and discrete CDFs jump at support points.",
      "tip": "An empirical CDF is a step function; a P-P plot compares cumulative probabilities.",
      "rationale": "An empirical CDF is a step function; a P-P plot compares cumulative probabilities.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: An empirical CDF is a step function; a P-P plot compares cumulative probabilities."
    },
    {
      "id": 21,
      "type": "mcq",
      "section": 5,
      "source": "Mean_Median_Mode_Partition.pdf · EMC5103_Lab2",
      "prompt": "Lab 2 uses class intervals (0,10), …, (50,60) with frequencies [12,18,27,20,17,6]. What is the grouped-data mean?",
      "options": [
        "24.5",
        "28.0",
        "30.5",
        "35.0"
      ],
      "answer": 1,
      "explain": "Weighted midpoints sum to 2800 and total frequency is 100, so the mean is 28.0.",
      "tip": "Grouped mean = Σ(midpoint × frequency) / Σfrequency.",
      "rationale": "Grouped mean = Σ(midpoint × frequency) / Σfrequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Grouped mean = Σ(midpoint × frequency) / Σfrequency."
    },
    {
      "id": 22,
      "type": "mcq",
      "section": 5,
      "source": "Mean_Median_Mode_Partition.pdf · EMC5103_Lab3",
      "prompt": "For Lab 3's quartile data, N = 500, Q1 lies in (20,30), cumulative frequency before the class is 100, class frequency is 200 and h = 10. What is Q1?",
      "options": [
        "18.75",
        "21.25",
        "25.00",
        "30.00"
      ],
      "answer": 1,
      "explain": "Q1 = 20 + 10 × (125−100)/200 = 21.25.",
      "tip": "Grouped quartiles use l + h × (position − previous cumulative frequency)/class frequency.",
      "rationale": "Grouped quartiles use l + h × (position − previous cumulative frequency)/class frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Grouped quartiles use l + h × (position − previous cumulative frequency)/class frequency."
    },
    {
      "id": 23,
      "type": "tf",
      "section": 5,
      "source": "Plotting_1.pdf · EMC5103_Lab4",
      "prompt": "With Tukey's rule, box-plot whiskers reach the most extreme data values within 1.5 × IQR of the quartiles; more extreme points are flagged as outliers.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The plotting handout defines IQR and the 1.5×IQR fences for outliers.",
      "tip": "Box-plot fences are Q1−1.5×IQR and Q3+1.5×IQR.",
      "rationale": "Box-plot fences are Q1−1.5×IQR and Q3+1.5×IQR.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Box-plot fences are Q1−1.5×IQR and Q3+1.5×IQR."
    },
    {
      "id": 24,
      "type": "mcq",
      "section": 5,
      "source": "Plotting_1.pdf · EMC5103_Lab4",
      "prompt": "A scatter plot rises from left to right. What sign of covariance/association does this suggest?",
      "options": [
        "Positive",
        "Negative",
        "Zero",
        "Undefined"
      ],
      "answer": 0,
      "explain": "Increasing together indicates positive association; a downward pattern would indicate negative association.",
      "tip": "Upward scatter indicates positive association; downward scatter indicates negative association.",
      "rationale": "Upward scatter indicates positive association; downward scatter indicates negative association.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Upward scatter indicates positive association; downward scatter indicates negative association."
    },
    {
      "id": 25,
      "type": "tf",
      "section": 5,
      "source": "Mean_Median_Mode_Partition.pdf · EMC5103_Lab3",
      "prompt": "The modal class has the largest frequency, and the grouped mode formula also uses the frequencies of the neighbouring classes.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Lab 3 uses f1 (modal frequency), f0 (preceding) and f2 (succeeding) in the interpolation formula.",
      "tip": "Grouped mode uses the modal class and its two neighbouring frequencies.",
      "rationale": "Grouped mode uses the modal class and its two neighbouring frequencies.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Grouped mode uses the modal class and its two neighbouring frequencies."
    },
    {
      "id": 26,
      "type": "mcq",
      "section": 6,
      "source": "Multiple Random Variables.pdf · Quiz 3 Q17",
      "prompt": "How is the marginal distribution of X obtained from a joint distribution?",
      "options": [
        "Differentiate the joint CDF",
        "Sum or integrate the joint distribution over Y",
        "Multiply the two marginal CDFs",
        "Apply Bayes' theorem"
      ],
      "answer": 1,
      "explain": "p_X(x)=Σ_y p(x,y) for discrete variables and f_X(x)=∫ f(x,y)dy for continuous variables.",
      "tip": "Marginalisation removes the other variable by summing or integrating.",
      "rationale": "Marginalisation removes the other variable by summing or integrating.",
      "reinforce": "Theory §6 · Multiple random variables: Marginalisation removes the other variable by summing or integrating."
    },
    {
      "id": 27,
      "type": "mcq",
      "section": 6,
      "source": "Multiple Random Variables.pdf · Quiz 5 Q10",
      "prompt": "A joint density is f(x,y)=c(x+y) on the unit square 0≤x,y≤1. What is c?",
      "options": [
        "0.5",
        "1",
        "2",
        "4"
      ],
      "answer": 1,
      "explain": "∫∫(x+y)dxdy = 1/2 + 1/2 = 1, so c = 1.",
      "tip": "A joint density must integrate to 1 over its whole domain.",
      "rationale": "A joint density must integrate to 1 over its whole domain.",
      "reinforce": "Theory §6 · Multiple random variables: A joint density must integrate to 1 over its whole domain."
    },
    {
      "id": 28,
      "type": "tf",
      "section": 6,
      "source": "Expectation, Variance and Covariance.pdf · Quiz 5 Q21",
      "prompt": "Independence implies zero covariance, and zero covariance always implies independence.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The first implication is true, but the converse fails in general (for example X symmetric on (−1,1) and Y=X^2).",
      "tip": "Independence ⇒ Cov = 0, but Cov = 0 does not generally imply independence.",
      "rationale": "Independence ⇒ Cov = 0, but Cov = 0 does not generally imply independence.",
      "reinforce": "Theory §6 · Multiple random variables: Independence ⇒ Cov = 0, but Cov = 0 does not generally imply independence."
    },
    {
      "id": 29,
      "type": "mcq",
      "section": 6,
      "source": "Multiple Random Variables.pdf · Quiz 3 Q9",
      "prompt": "What is Cov(aX + b, cY + d) in terms of Cov(X,Y)?",
      "options": [
        "ac·Cov(X,Y)",
        "abcd·Cov(X,Y)",
        "ac·Cov(X,Y) + bd",
        "Cov(X,Y)"
      ],
      "answer": 0,
      "explain": "Shifts b and d drop out of centred products; scale factors a and c multiply.",
      "tip": "Adding constants does not change covariance; multiplying scales it by the product of the multipliers.",
      "rationale": "Adding constants does not change covariance; multiplying scales it by the product of the multipliers.",
      "reinforce": "Theory §6 · Multiple random variables: Adding constants does not change covariance; multiplying scales it by the product of the multipliers."
    },
    {
      "id": 30,
      "type": "tf",
      "section": 6,
      "source": "Multiple Random Variables.pdf · Quiz 5 Q23",
      "prompt": "If X and Y are independent, their joint PMF factorises as p(x,y)=p_X(x)p_Y(y).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Factorisation of the joint distribution is the defining product rule for independence.",
      "tip": "Independence means the joint distribution is the product of the marginals.",
      "rationale": "Independence means the joint distribution is the product of the marginals.",
      "reinforce": "Theory §6 · Multiple random variables: Independence means the joint distribution is the product of the marginals."
    },
    {
      "id": 31,
      "type": "mcq",
      "section": 7,
      "source": "Expectation, Variance and Covariance.pdf · Quiz 3 Q2, Q21",
      "prompt": "Which function yields E[X^n] from its nth derivative evaluated at zero?",
      "options": [
        "Probability generating function",
        "Characteristic function",
        "Moment generating function",
        "Cumulative distribution function"
      ],
      "answer": 2,
      "explain": "M(t)=E[e^(tX)] and M^(n)(0)=E[X^n]; the PGF is E[s^X] and the characteristic function is E[e^(itX)].",
      "tip": "The MGF generates moments by differentiation at t=0.",
      "rationale": "The MGF generates moments by differentiation at t=0.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: The MGF generates moments by differentiation at t=0."
    },
    {
      "id": 32,
      "type": "mcq",
      "section": 7,
      "source": "Expectation, Variance and Covariance.pdf · Quiz 5 Q18",
      "prompt": "Which identity gives Var(X)?",
      "options": [
        "√E[X^2]",
        "E[X]^2",
        "E[X^2] + E[X]^2",
        "E[X^2] − E[X]^2"
      ],
      "answer": 3,
      "explain": "Variance is the mean of the square minus the square of the mean.",
      "tip": "Var(X)=E[X^2]−E[X]^2.",
      "rationale": "Var(X)=E[X^2]−E[X]^2.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Var(X)=E[X^2]−E[X]^2."
    },
    {
      "id": 33,
      "type": "tf",
      "section": 7,
      "source": "Probability Theory Notes · Quiz 5 Q15, Q22, Q25",
      "prompt": "Markov's inequality applies to non-negative random variables, while Chebyshev's inequality gives an upper bound on tail distance from the mean.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(X≥a)≤E[X]/a for X≥0; Chebyshev applies Markov to (X−μ)^2 and gives P(|X−μ|≥kσ)≤1/k².",
      "tip": "Markov needs X≥0; Chebyshev bounds deviations in standard-deviation units.",
      "rationale": "Markov needs X≥0; Chebyshev bounds deviations in standard-deviation units.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Markov needs X≥0; Chebyshev bounds deviations in standard-deviation units."
    },
    {
      "id": 34,
      "type": "mcq",
      "section": 7,
      "source": "Probability Theory Notes · Quiz 5 Q25",
      "prompt": "The weak law of large numbers says the sample mean converges to μ in probability. Which inequality gives the usual proof?",
      "options": [
        "Markov's inequality alone",
        "Chebyshev's inequality",
        "Jensen's inequality",
        "Bayes' theorem"
      ],
      "answer": 1,
      "explain": "P(|Xbar−μ|≥ε) ≤ σ²/(nε²) → 0 is a Chebyshev bound.",
      "tip": "WLLN follows from Chebyshev: Var(Xbar)=σ²/n tends to 0.",
      "rationale": "WLLN follows from Chebyshev: Var(Xbar)=σ²/n tends to 0.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: WLLN follows from Chebyshev: Var(Xbar)=σ²/n tends to 0."
    },
    {
      "id": 35,
      "type": "tf",
      "section": 7,
      "source": "Probability Theory Notes · Quiz 5 Q14",
      "prompt": "For large n, the CLT says the sample mean of i.i.d. finite-variance variables is approximately normal, even when the original distribution is not normal.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Xbar is approximately N(μ, σ²/n) for large n; finite variance is required.",
      "tip": "CLT gives an approximate normal sampling distribution for large i.i.d. samples.",
      "rationale": "CLT gives an approximate normal sampling distribution for large i.i.d. samples.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: CLT gives an approximate normal sampling distribution for large i.i.d. samples."
    },
    {
      "id": 36,
      "type": "mcq",
      "section": 8,
      "source": "Updated F5.pdf · Quiz 5 Q17",
      "prompt": "Which condition defines an unbiased estimator θhat of θ?",
      "options": [
        "θhat always equals θ",
        "E[θhat] = θ",
        "Var(θhat) = 0",
        "MSE(θhat) is minimised over all estimators"
      ],
      "answer": 1,
      "explain": "Unbiasedness is about expectation: E[θhat]=θ for every θ.",
      "tip": "Unbiased means the estimator's expectation equals the target parameter.",
      "rationale": "Unbiased means the estimator's expectation equals the target parameter.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Unbiased means the estimator's expectation equals the target parameter."
    },
    {
      "id": 37,
      "type": "mcq",
      "section": 8,
      "source": "Probability Theory Notes · Quiz 5 Q8",
      "prompt": "What does the Cramer-Rao inequality provide for an unbiased estimator?",
      "options": [
        "An upper bound on bias",
        "A confidence interval",
        "A lower bound on variance",
        "A significance test"
      ],
      "answer": 2,
      "explain": "Var(θhat) ≥ 1/(n I(θ)); an estimator attaining it is efficient.",
      "tip": "Cramer-Rao gives a lower bound on the variance of unbiased estimators.",
      "rationale": "Cramer-Rao gives a lower bound on the variance of unbiased estimators.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Cramer-Rao gives a lower bound on the variance of unbiased estimators."
    },
    {
      "id": 38,
      "type": "tf",
      "section": 8,
      "source": "Updated F5.pdf · Quiz 5 Q19",
      "prompt": "MSE(θhat) = Var(θhat) + Bias(θhat)^2; therefore MSE equals variance for an unbiased estimator.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The bias term is zero for an unbiased estimator, leaving only variance.",
      "tip": "MSE decomposes into variance plus squared bias.",
      "rationale": "MSE decomposes into variance plus squared bias.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE decomposes into variance plus squared bias."
    },
    {
      "id": 39,
      "type": "mcq",
      "section": 8,
      "source": "Probability Theory Notes · Quiz 5 Q9",
      "prompt": "What is an MVUE?",
      "options": [
        "The estimator with the smallest bias",
        "Among unbiased estimators, the one with smallest variance",
        "The estimator with smallest variance among all estimators",
        "An estimator that always reaches the Cramer-Rao bound"
      ],
      "answer": 1,
      "explain": "MVUE means minimum-variance unbiased estimator; it need not attain the CRLB.",
      "tip": "MVUE minimises variance within the unbiased class.",
      "rationale": "MVUE minimises variance within the unbiased class.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MVUE minimises variance within the unbiased class."
    },
    {
      "id": 40,
      "type": "tf",
      "section": 8,
      "source": "Probability Theory Notes · syllabus · Book-1",
      "prompt": "For a one-to-one transformation g, if θhat maximises the likelihood for θ, then g(θhat) maximises the induced likelihood for g(θ).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "This is the invariance property of maximum likelihood estimation listed in the course outline.",
      "tip": "MLE invariance lets a maximiser be transformed along with the parameter.",
      "rationale": "MLE invariance lets a maximiser be transformed along with the parameter.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MLE invariance lets a maximiser be transformed along with the parameter."
    },
    {
      "id": 41,
      "type": "mcq",
      "section": 9,
      "source": "Interval_Estimation.pdf · Quiz 5 Q2, Q12",
      "prompt": "Which statement gives the correct long-run interpretation of a 95% confidence interval?",
      "options": [
        "95% of the observed data lie inside the interval.",
        "For a fixed computed interval, there is a 95% probability that the fixed parameter lies inside it.",
        "95% of intervals constructed by this procedure contain the true parameter.",
        "The estimator is unbiased with probability 0.95."
      ],
      "answer": 2,
      "explain": "The confidence level is a coverage probability of the interval-producing procedure before the sample is observed.",
      "tip": "Confidence level describes long-run coverage of the procedure, not a probability for a fixed interval.",
      "rationale": "Confidence level describes long-run coverage of the procedure, not a probability for a fixed interval.",
      "reinforce": "Theory §9 · Interval estimation: Confidence level describes long-run coverage of the procedure, not a probability for a fixed interval."
    },
    {
      "id": 42,
      "type": "mcq",
      "section": 9,
      "source": "Interval_Estimation.pdf · EMC5103_Lab12",
      "prompt": "In Lab 12, xbar = 2.6, σ = 0.3, n = 36 and z_(α/2) = 1.96. What is the margin of error?",
      "options": [
        "0.049",
        "0.098",
        "0.196",
        "0.588"
      ],
      "answer": 1,
      "explain": "ME = 1.96 × 0.3 / √36 = 1.96 × 0.05 = 0.098.",
      "tip": "Known-σ margin of error = z_(α/2) × σ / √n.",
      "rationale": "Known-σ margin of error = z_(α/2) × σ / √n.",
      "reinforce": "Theory §9 · Interval estimation: Known-σ margin of error = z_(α/2) × σ / √n."
    },
    {
      "id": 43,
      "type": "tf",
      "section": 9,
      "source": "Interval_Estimation.pdf · Quiz 5 Q2",
      "prompt": "With confidence and σ fixed, halving the width of a confidence interval requires about four times the sample size.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Width is proportional to 1/√n, so n must be multiplied by 2² = 4.",
      "tip": "CI width scales with 1/√n; halving width needs 4n observations.",
      "rationale": "CI width scales with 1/√n; halving width needs 4n observations.",
      "reinforce": "Theory §9 · Interval estimation: CI width scales with 1/√n; halving width needs 4n observations."
    },
    {
      "id": 44,
      "type": "mcq",
      "section": 9,
      "source": "Interval_Estimation.pdf · Book-1",
      "prompt": "When σ is unknown and the sample is small, which critical value replaces z in a mean confidence interval?",
      "options": [
        "z with known σ",
        "t with n−1 degrees of freedom",
        "χ² with n degrees of freedom",
        "F with n−1 and n−1 degrees of freedom"
      ],
      "answer": 1,
      "explain": "Estimating σ by s introduces t variability with n−1 degrees of freedom.",
      "tip": "Unknown σ and small n lead to the t distribution with n−1 df.",
      "rationale": "Unknown σ and small n lead to the t distribution with n−1 df.",
      "reinforce": "Theory §9 · Interval estimation: Unknown σ and small n lead to the t distribution with n−1 df."
    },
    {
      "id": 45,
      "type": "tf",
      "section": 9,
      "source": "Probability Theory Notes · syllabus",
      "prompt": "Coverage probability is the probability, before observing the sample, that the random interval contains the true parameter.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The interval endpoints are random before sampling; coverage is their long-run success rate.",
      "tip": "Coverage probability is a property of the random interval procedure.",
      "rationale": "Coverage probability is a property of the random interval procedure.",
      "reinforce": "Theory §9 · Interval estimation: Coverage probability is a property of the random interval procedure."
    },
    {
      "id": 46,
      "type": "mcq",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 4 Q1, Q10",
      "prompt": "The size (area) of a critical region equals which quantity?",
      "options": [
        "α = P(reject H0 | H0 true)",
        "β = P(fail to reject H0 | H0 false)",
        "1 − β",
        "The sample size"
      ],
      "answer": 0,
      "explain": "The level α is chosen before the test and equals the probability of a Type I error.",
      "tip": "The critical-region area under H0 is the significance level α.",
      "rationale": "The critical-region area under H0 is the significance level α.",
      "reinforce": "Theory §10 · Hypothesis testing: The critical-region area under H0 is the significance level α."
    },
    {
      "id": 47,
      "type": "mcq",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 4 Q3, Q5",
      "prompt": "For a simple H0 against a simple H1, what does the Neyman-Pearson lemma provide?",
      "options": [
        "A most powerful test at level α",
        "An unbiased estimator",
        "A confidence interval",
        "A minimum-variance unbiased estimator"
      ],
      "answer": 0,
      "explain": "The likelihood-ratio test is most powerful at the chosen level for simple versus simple hypotheses.",
      "tip": "Neyman-Pearson gives the most powerful simple-vs-simple test at fixed α.",
      "rationale": "Neyman-Pearson gives the most powerful simple-vs-simple test at fixed α.",
      "reinforce": "Theory §10 · Hypothesis testing: Neyman-Pearson gives the most powerful simple-vs-simple test at fixed α."
    },
    {
      "id": 48,
      "type": "tf",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 4 Q9",
      "prompt": "If the test statistic does not fall in the critical region, H0 has been proved true and should be accepted.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The correct conclusion is 'fail to reject H0'; absence of evidence against H0 is not proof of H0.",
      "tip": "Say 'fail to reject H0', not 'accept H0 as proven'.",
      "rationale": "Say 'fail to reject H0', not 'accept H0 as proven'.",
      "reinforce": "Theory §10 · Hypothesis testing: Say 'fail to reject H0', not 'accept H0 as proven'."
    },
    {
      "id": 49,
      "type": "mcq",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 5 Q5",
      "prompt": "If the probability of a Type II error is β, what is the power of the test?",
      "options": [
        "α",
        "β",
        "1 − β",
        "1 − α"
      ],
      "answer": 2,
      "explain": "Power = P(reject H0 | H0 false) = 1 − β.",
      "tip": "Power is the complement of the Type II error probability.",
      "rationale": "Power is the complement of the Type II error probability.",
      "reinforce": "Theory §10 · Hypothesis testing: Power is the complement of the Type II error probability."
    },
    {
      "id": 50,
      "type": "tf",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 4 Q2",
      "prompt": "At α = 0.05, a two-tailed test splits the rejection probability as α/2 in each tail.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For a two-sided alternative the critical region lies in both tails, e.g. |z| > 1.96 for a standard normal test.",
      "tip": "Two-tailed tests put α/2 in each tail.",
      "rationale": "Two-tailed tests put α/2 in each tail.",
      "reinforce": "Theory §10 · Hypothesis testing: Two-tailed tests put α/2 in each tail."
    }
  ],
  "assignment": [
    {
      "id": 1,
      "type": "mcq",
      "section": 1,
      "source": "F-1 · Quiz 1 · assignment extension",
      "prompt": "A fair die is rolled twice. Let A = {first roll is even} and B = {sum ≥ 10}. Which conclusion follows?",
      "options": [
        "A and B are independent because P(A∩B)=P(A)P(B).",
        "A and B are not independent because P(A∩B)=1/9 but P(A)P(B)=1/12.",
        "A and B are mutually exclusive.",
        "A and B are complementary."
      ],
      "answer": 1,
      "explain": "There are 4 favourable pairs in A∩B out of 36, so P(A∩B)=1/9; P(A)=1/2 and P(B)=6/36=1/6, giving product 1/12.",
      "tip": "Check independence by comparing P(A∩B) with P(A)P(B).",
      "rationale": "Check independence by comparing P(A∩B) with P(A)P(B).",
      "reinforce": "Theory §1 · Probability foundations: Check independence by comparing P(A∩B) with P(A)P(B)."
    },
    {
      "id": 2,
      "type": "mcq",
      "section": 1,
      "source": "F-1 · Quiz 1 Q6",
      "prompt": "The letters of COMMERCE are arranged at random. What is the probability that all vowels come together?",
      "options": [
        "1/28",
        "3/28",
        "1/7",
        "3/14"
      ],
      "answer": 1,
      "explain": "Total arrangements = 8!/(2!2!2!) = 5040; favourable = (3!/2!) × 6!/(2!2!) = 540; ratio = 3/28.",
      "tip": "Treat the vowel block as one object, then divide by repeated-letter factorials.",
      "rationale": "Treat the vowel block as one object, then divide by repeated-letter factorials.",
      "reinforce": "Theory §1 · Probability foundations: Treat the vowel block as one object, then divide by repeated-letter factorials."
    },
    {
      "id": 3,
      "type": "tf",
      "section": 1,
      "source": "Probability Theory Notes · Quiz 1 Q7, Q8",
      "prompt": "The empirical approach defines probability as a limiting relative frequency, whereas the classical approach needs equally likely outcomes.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "These are the two distinct approaches contrasted in Quiz 1.",
      "tip": "Empirical = long-run frequency; classical = favourable/total equally likely outcomes.",
      "rationale": "Empirical = long-run frequency; classical = favourable/total equally likely outcomes.",
      "reinforce": "Theory §1 · Probability foundations: Empirical = long-run frequency; classical = favourable/total equally likely outcomes."
    },
    {
      "id": 4,
      "type": "mcq",
      "section": 2,
      "source": "F-1 · Quiz 2 Q1 · assignment extension",
      "prompt": "P(A)=0.4, P(A∪B)=0.7 and P(A|B)=0.25. Find P(B).",
      "options": [
        "0.25",
        "0.30",
        "0.40",
        "0.50"
      ],
      "answer": 2,
      "explain": "0.7 = 0.4 + p − 0.25p = 0.4 + 0.75p, so p = 0.4.",
      "tip": "Substitute P(A∩B)=P(A|B)P(B) into the union formula.",
      "rationale": "Substitute P(A∩B)=P(A|B)P(B) into the union formula.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Substitute P(A∩B)=P(A|B)P(B) into the union formula."
    },
    {
      "id": 5,
      "type": "mcq",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 5 Q4 · assignment extension",
      "prompt": "Machines M1, M2, M3 produce 50%, 30%, 20% of items with defect rates 2%, 5%, 3%. Given a defective item, which machine is most likely to have made it?",
      "options": [
        "M1",
        "M2",
        "M3",
        "All three are equally likely"
      ],
      "answer": 1,
      "explain": "Unnormalised posteriors are 0.010, 0.015 and 0.006; M2 has the largest posterior probability.",
      "tip": "Bayes weights each prior by its likelihood, then normalises.",
      "rationale": "Bayes weights each prior by its likelihood, then normalises.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Bayes weights each prior by its likelihood, then normalises."
    },
    {
      "id": 6,
      "type": "tf",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 2 Q5",
      "prompt": "With equal prior probabilities, Bayes' posterior is proportional to the likelihood because the common prior cancels.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(Ei|A)=P(A|Ei)P(Ei)/ΣP(A|Ej)P(Ej); equal P(Ei) cancel from numerator and denominator.",
      "tip": "Equal priors cancel, leaving posterior proportional to likelihood.",
      "rationale": "Equal priors cancel, leaving posterior proportional to likelihood.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Equal priors cancel, leaving posterior proportional to likelihood."
    },
    {
      "id": 7,
      "type": "mcq",
      "section": 3,
      "source": "Random Variable notes · assignment extension",
      "prompt": "A discrete X has p(1)=0.2, p(2)=0.5, p(3)=0.3. What is F(2.5)?",
      "options": [
        "0.2",
        "0.5",
        "0.7",
        "1.0"
      ],
      "answer": 2,
      "explain": "F(2.5)=P(X≤2.5)=p(1)+p(2)=0.7.",
      "tip": "A CDF accumulates all probability at support points ≤ x.",
      "rationale": "A CDF accumulates all probability at support points ≤ x.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A CDF accumulates all probability at support points ≤ x."
    },
    {
      "id": 8,
      "type": "mcq",
      "section": 3,
      "source": "Random_sample (1).pdf · EMC5103_Lab_10",
      "prompt": "X={1,2,3} has P={0.2,0.5,0.3}, so CDF={0.2,0.7,1.0}. If U=0.62, what value does inverse-CDF sampling generate?",
      "options": [
        "1",
        "2",
        "3",
        "Cannot be determined from U alone"
      ],
      "answer": 1,
      "explain": "0.2 < 0.62 ≤ 0.7, so the generated value is X=2.",
      "tip": "Compare U with cumulative probability cut-points.",
      "rationale": "Compare U with cumulative probability cut-points.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Compare U with cumulative probability cut-points."
    },
    {
      "id": 9,
      "type": "tf",
      "section": 3,
      "source": "Random Variable notes · Quiz 2 Q10",
      "prompt": "A CDF for a discrete random variable can be flat between consecutive jump points.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Between support values no new probability is accumulated, so the step function stays flat.",
      "tip": "Discrete CDFs are step functions with flat stretches.",
      "rationale": "Discrete CDFs are step functions with flat stretches.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Discrete CDFs are step functions with flat stretches."
    },
    {
      "id": 10,
      "type": "mcq",
      "section": 4,
      "source": "Continuous_distribution.pdf · EMC5103_Lab9",
      "prompt": "For X ~ Uniform(2,10), as used in Lab 9, what are E[X] and Var(X)?",
      "options": [
        "E[X]=6, Var(X)=16/3",
        "E[X]=6, Var(X)=64/3",
        "E[X]=5, Var(X)=16/3",
        "E[X]=8, Var(X)=16/3"
      ],
      "answer": 0,
      "explain": "Mean = (a+b)/2 = 6; variance = (b−a)^2/12 = 64/12 = 16/3.",
      "tip": "Uniform(a,b): mean (a+b)/2, variance (b−a)^2/12.",
      "rationale": "Uniform(a,b): mean (a+b)/2, variance (b−a)^2/12.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Uniform(a,b): mean (a+b)/2, variance (b−a)^2/12."
    },
    {
      "id": 11,
      "type": "mcq",
      "section": 4,
      "source": "Continuous_distribution.pdf · EMC5103_Lab8",
      "prompt": "For Exponential(λ=0.5), what is P(X > 2)?",
      "options": [
        "0.368",
        "0.632",
        "0.250",
        "0.500"
      ],
      "answer": 0,
      "explain": "P(X>2)=e^(−0.5×2)=e^(−1)≈0.368; F(2)=0.632.",
      "tip": "Exponential survival is e^(−λx), while the CDF is 1−e^(−λx).",
      "rationale": "Exponential survival is e^(−λx), while the CDF is 1−e^(−λx).",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Exponential survival is e^(−λx), while the CDF is 1−e^(−λx)."
    },
    {
      "id": 12,
      "type": "tf",
      "section": 4,
      "source": "Continuous_distribution.pdf · EMC5103_Lab9",
      "prompt": "A probability density integrates to 1 over its support, but its height can be greater than 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Normalisation constrains total area, not pointwise height.",
      "tip": "Density area = 1; density height is not a probability.",
      "rationale": "Density area = 1; density height is not a probability.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Density area = 1; density height is not a probability."
    },
    {
      "id": 13,
      "type": "mcq",
      "section": 5,
      "source": "Mean_Median_Mode_Partition.pdf · EMC5103_Lab2",
      "prompt": "Lab 2's grouped-data mean is 28.0. If every class frequency is doubled, what happens to the mean?",
      "options": [
        "It becomes 14.0",
        "It stays 28.0",
        "It becomes 56.0",
        "It cannot be determined"
      ],
      "answer": 1,
      "explain": "Both Σfx and Σf double, so their ratio is unchanged.",
      "tip": "Multiplying all frequencies by the same constant leaves the weighted mean unchanged.",
      "rationale": "Multiplying all frequencies by the same constant leaves the weighted mean unchanged.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Multiplying all frequencies by the same constant leaves the weighted mean unchanged."
    },
    {
      "id": 14,
      "type": "mcq",
      "section": 5,
      "source": "Mean_Median_Mode_Partition.pdf · EMC5103_Lab3",
      "prompt": "For grouped quartiles, N=500, Q1 lies in (20,30), previous cumulative frequency is 100, class frequency is 200 and h=10. Find Q1.",
      "options": [
        "20.625",
        "21.25",
        "22.50",
        "25.00"
      ],
      "answer": 1,
      "explain": "Q1 = 20 + 10 × (125−100)/200 = 21.25.",
      "tip": "Use l + h(position − cf_before)/f_class for grouped quartiles.",
      "rationale": "Use l + h(position − cf_before)/f_class for grouped quartiles.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Use l + h(position − cf_before)/f_class for grouped quartiles."
    },
    {
      "id": 15,
      "type": "tf",
      "section": 5,
      "source": "Plotting_1.pdf · EMC5103_Lab4",
      "prompt": "IQR = Q3 − Q1, and Tukey's rule flags values more than 1.5 × IQR beyond a quartile as outliers.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "These are exactly the box-plot definitions in the plotting handout.",
      "tip": "IQR is the box width; 1.5×IQR fences define usual outliers.",
      "rationale": "IQR is the box width; 1.5×IQR fences define usual outliers.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: IQR is the box width; 1.5×IQR fences define usual outliers."
    },
    {
      "id": 16,
      "type": "mcq",
      "section": 6,
      "source": "Multiple Random Variables.pdf · assignment extension",
      "prompt": "Joint PMF: p(0,0)=0.1, p(0,1)=0.2, p(1,0)=0.3, p(1,1)=0.4. What is p_X(1)?",
      "options": [
        "0.3",
        "0.4",
        "0.6",
        "0.7"
      ],
      "answer": 3,
      "explain": "Sum over Y: p_X(1)=0.3+0.4=0.7.",
      "tip": "Marginal PMF sums the joint PMF over the other variable.",
      "rationale": "Marginal PMF sums the joint PMF over the other variable.",
      "reinforce": "Theory §6 · Multiple random variables: Marginal PMF sums the joint PMF over the other variable."
    },
    {
      "id": 17,
      "type": "mcq",
      "section": 6,
      "source": "Multiple Random Variables.pdf · assignment extension",
      "prompt": "Using the same joint PMF, are X and Y independent?",
      "options": [
        "Yes, because p(0,0)=0.1.",
        "No, because p(0,0)=0.1 ≠ p_X(0)p_Y(0)=0.12.",
        "Yes, because all four cells are positive.",
        "No, because p_X(1) ≠ p_Y(1)."
      ],
      "answer": 1,
      "explain": "p_X(0)=0.3 and p_Y(0)=0.4, so their product is 0.12, not 0.1.",
      "tip": "Test factorisation cell by cell against the product of marginals.",
      "rationale": "Test factorisation cell by cell against the product of marginals.",
      "reinforce": "Theory §6 · Multiple random variables: Test factorisation cell by cell against the product of marginals."
    },
    {
      "id": 18,
      "type": "tf",
      "section": 6,
      "source": "Expectation, Variance and Covariance.pdf · Quiz 5 Q21",
      "prompt": "Zero covariance implies independence for every joint distribution.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Zero covariance only rules out linear association; nonlinear dependence can remain.",
      "tip": "Cov = 0 does not generally imply independence.",
      "rationale": "Cov = 0 does not generally imply independence.",
      "reinforce": "Theory §6 · Multiple random variables: Cov = 0 does not generally imply independence."
    },
    {
      "id": 19,
      "type": "mcq",
      "section": 7,
      "source": "Expectation, Variance and Covariance.pdf · Quiz 3 Q11",
      "prompt": "E[X]=4 and E[X^2]=20. What is Var(3X − 2)?",
      "options": [
        "4",
        "12",
        "36",
        "38"
      ],
      "answer": 2,
      "explain": "Var(X)=20−16=4; Var(3X−2)=3²×4=36.",
      "tip": "Var(aX+b)=a²Var(X); constants do not affect variance.",
      "rationale": "Var(aX+b)=a²Var(X); constants do not affect variance.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Var(aX+b)=a²Var(X); constants do not affect variance."
    },
    {
      "id": 20,
      "type": "mcq",
      "section": 7,
      "source": "Probability Theory Notes · Quiz 5 Q22",
      "prompt": "For a non-negative X with E[X]=5, what bound does Markov's inequality give for P(X ≥ 20)?",
      "options": [
        "0.20",
        "0.25",
        "0.50",
        "1.00"
      ],
      "answer": 1,
      "explain": "P(X≥a) ≤ E[X]/a = 5/20 = 0.25.",
      "tip": "Markov: P(X≥a) ≤ E[X]/a for X≥0.",
      "rationale": "Markov: P(X≥a) ≤ E[X]/a for X≥0.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Markov: P(X≥a) ≤ E[X]/a for X≥0."
    },
    {
      "id": 21,
      "type": "tf",
      "section": 7,
      "source": "Probability Theory Notes · Quiz 5 Q15, Q25",
      "prompt": "Chebyshev gives P(|X−μ| ≥ 2σ) ≤ 1/4, so at least 75% of the probability lies within 2σ of the mean.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Take k=2 in P(|X−μ|≥kσ)≤1/k² and use the complement.",
      "tip": "Chebyshev with k=2 gives a 25% upper tail bound and 75% inner guarantee.",
      "rationale": "Chebyshev with k=2 gives a 25% upper tail bound and 75% inner guarantee.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Chebyshev with k=2 gives a 25% upper tail bound and 75% inner guarantee."
    },
    {
      "id": 22,
      "type": "mcq",
      "section": 8,
      "source": "Updated F5.pdf · Quiz 5 Q19",
      "prompt": "An estimator has E[θhat] = θ + 2/n and Var(θhat)=9/n. What is its MSE?",
      "options": [
        "9/n",
        "9/n + 4/n²",
        "9/n + 2/n",
        "(3/n)²"
      ],
      "answer": 1,
      "explain": "Bias = 2/n, so MSE = Var + Bias² = 9/n + 4/n².",
      "tip": "MSE = variance + squared bias.",
      "rationale": "MSE = variance + squared bias.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE = variance + squared bias."
    },
    {
      "id": 23,
      "type": "mcq",
      "section": 8,
      "source": "Probability Theory Notes · Quiz 5 Q8",
      "prompt": "For an unbiased estimator, the Cramer-Rao bound is 1/(n I(θ)). If Fisher information I(θ) doubles, what happens to the bound?",
      "options": [
        "It doubles",
        "It halves",
        "It is unchanged",
        "It becomes zero"
      ],
      "answer": 1,
      "explain": "The bound is inversely proportional to I(θ).",
      "tip": "More Fisher information lowers the variance lower bound.",
      "rationale": "More Fisher information lowers the variance lower bound.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: More Fisher information lowers the variance lower bound."
    },
    {
      "id": 24,
      "type": "tf",
      "section": 8,
      "source": "Probability Theory Notes · Quiz 5 Q9",
      "prompt": "An efficient unbiased estimator attains the Cramer-Rao bound, and every MVUE must also attain it.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Efficiency means attaining the bound, but an MVUE can have minimum variance among unbiased estimators without reaching CRLB.",
      "tip": "Efficient ⇒ MVUE, but MVUE ⇏ efficient.",
      "rationale": "Efficient ⇒ MVUE, but MVUE ⇏ efficient.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Efficient ⇒ MVUE, but MVUE ⇏ efficient."
    },
    {
      "id": 25,
      "type": "mcq",
      "section": 9,
      "source": "Interval_Estimation.pdf · EMC5103_Lab12",
      "prompt": "With xbar=2.6, σ=0.3, n=36 and z=1.96, what is the 95% confidence interval for μ?",
      "options": [
        "(2.502, 2.698)",
        "(2.404, 2.796)",
        "(2.510, 2.690)",
        "(2.300, 2.900)"
      ],
      "answer": 0,
      "explain": "Margin = 1.96×0.3/6 = 0.098, so the interval is 2.6 ± 0.098.",
      "tip": "CI = xbar ± z_(α/2) σ/√n.",
      "rationale": "CI = xbar ± z_(α/2) σ/√n.",
      "reinforce": "Theory §9 · Interval estimation: CI = xbar ± z_(α/2) σ/√n."
    },
    {
      "id": 26,
      "type": "mcq",
      "section": 9,
      "source": "Interval_Estimation.pdf · Quiz 5 Q2",
      "prompt": "At fixed confidence and σ, to halve a confidence interval's width the sample size should be about:",
      "options": [
        "2n",
        "4n",
        "n/2",
        "√n"
      ],
      "answer": 1,
      "explain": "Width ∝ 1/√n, so n must be multiplied by 4.",
      "tip": "Width scales as 1/√n.",
      "rationale": "Width scales as 1/√n.",
      "reinforce": "Theory §9 · Interval estimation: Width scales as 1/√n."
    },
    {
      "id": 27,
      "type": "tf",
      "section": 9,
      "source": "Probability Theory Notes · syllabus",
      "prompt": "A 95% confidence level is the long-run coverage probability of the interval-producing procedure.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Repeated samples would produce intervals that cover the fixed parameter about 95% of the time.",
      "tip": "Confidence level is long-run coverage of the procedure.",
      "rationale": "Confidence level is long-run coverage of the procedure.",
      "reinforce": "Theory §9 · Interval estimation: Confidence level is long-run coverage of the procedure."
    },
    {
      "id": 28,
      "type": "mcq",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 4 Q2",
      "prompt": "At α=0.05, what are the critical values for a two-tailed standard-normal test?",
      "options": [
        "±1.645",
        "±1.96",
        "±2.33",
        "±2.576"
      ],
      "answer": 1,
      "explain": "Each tail has 0.025, giving z_(0.025)=1.96.",
      "tip": "Two-tailed α=0.05 puts 0.025 in each tail.",
      "rationale": "Two-tailed α=0.05 puts 0.025 in each tail.",
      "reinforce": "Theory §10 · Hypothesis testing: Two-tailed α=0.05 puts 0.025 in each tail."
    },
    {
      "id": 29,
      "type": "mcq",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 5 Q5",
      "prompt": "If β = 0.20, what is the power of the test?",
      "options": [
        "0.05",
        "0.20",
        "0.80",
        "0.95"
      ],
      "answer": 2,
      "explain": "Power = 1 − β = 0.80.",
      "tip": "Power is the complement of Type II error probability.",
      "rationale": "Power is the complement of Type II error probability.",
      "reinforce": "Theory §10 · Hypothesis testing: Power is the complement of Type II error probability."
    },
    {
      "id": 30,
      "type": "tf",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 4 Q3, Quiz 5 Q16",
      "prompt": "For simple H0 versus simple H1, the Neyman-Pearson lemma gives a most powerful test at the chosen level α.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The likelihood-ratio critical region maximises power among level-α tests.",
      "tip": "Neyman-Pearson: likelihood-ratio test is most powerful for simple vs simple.",
      "rationale": "Neyman-Pearson: likelihood-ratio test is most powerful for simple vs simple.",
      "reinforce": "Theory §10 · Hypothesis testing: Neyman-Pearson: likelihood-ratio test is most powerful for simple vs simple."
    }
  ],
  "quizPdf": [
    {
      "id": 1,
      "type": "mcq",
      "section": 1,
      "source": "F-1 · Quiz 1 Q4, Q9",
      "prompt": "When a coin is tossed three times, which option is an event rather than a sample point or the whole sample space?",
      "options": [
        "HHH",
        "{HHT, HTH, THH} = exactly two heads",
        "All 8 ordered triples",
        "One performance of the three tosses"
      ],
      "answer": 1,
      "explain": "An event is a subset of the sample space containing several sample points.",
      "tip": "An event is a set of sample points.",
      "rationale": "An event is a set of sample points.",
      "reinforce": "Theory §1 · Probability foundations: An event is a set of sample points."
    },
    {
      "id": 2,
      "type": "tf",
      "section": 1,
      "source": "Probability Theory Notes · Quiz 1 Q1",
      "prompt": "Kolmogorov's axioms imply P(S)=1 and P(∅)=0.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Unit measure for S and additivity over disjoint events give P(∅)=0.",
      "tip": "P(S)=1 and P(∅)=0 follow from the axioms.",
      "rationale": "P(S)=1 and P(∅)=0 follow from the axioms.",
      "reinforce": "Theory §1 · Probability foundations: P(S)=1 and P(∅)=0 follow from the axioms."
    },
    {
      "id": 3,
      "type": "mcq",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 5 Q11",
      "prompt": "If P(A∩B)=0.2 and P(B)=0.5, what is P(A|B)?",
      "options": [
        "0.1",
        "0.2",
        "0.4",
        "0.6"
      ],
      "answer": 2,
      "explain": "P(A|B)=P(A∩B)/P(B)=0.2/0.5=0.4.",
      "tip": "Conditional probability divides the intersection by the conditioning event.",
      "rationale": "Conditional probability divides the intersection by the conditioning event.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Conditional probability divides the intersection by the conditioning event."
    },
    {
      "id": 4,
      "type": "tf",
      "section": 2,
      "source": "Probability Theory Notes · Quiz 5 Q3",
      "prompt": "The law of total probability decomposes P(A) over a partition of the sample space.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(A)=ΣP(A|Bi)P(Bi) for a partition {Bi}.",
      "tip": "Total probability sums over partition cells.",
      "rationale": "Total probability sums over partition cells.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Total probability sums over partition cells."
    },
    {
      "id": 5,
      "type": "mcq",
      "section": 3,
      "source": "Random Variable notes · Quiz 2 Q2, Q10",
      "prompt": "Which function could be a valid CDF on the real line?",
      "options": [
        "F(0)=0.5 and F(1)=0.3",
        "F(x)=0 for x<0, F(x)=x for 0≤x≤1, F(x)=1 for x>1",
        "F(x)=0.5 for every x",
        "F(x)=1−x for all x"
      ],
      "answer": 1,
      "explain": "It is non-decreasing, right-continuous, and has limits 0 and 1.",
      "tip": "Valid CDFs are non-decreasing with limits 0 and 1.",
      "rationale": "Valid CDFs are non-decreasing with limits 0 and 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Valid CDFs are non-decreasing with limits 0 and 1."
    },
    {
      "id": 6,
      "type": "tf",
      "section": 3,
      "source": "Random Variable notes · Quiz 3 Q8",
      "prompt": "For a continuous random variable, P(X=x)=0 for every real x.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A single point has zero width under a density.",
      "tip": "Continuous point probabilities are zero.",
      "rationale": "Continuous point probabilities are zero.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Continuous point probabilities are zero."
    },
    {
      "id": 7,
      "type": "mcq",
      "section": 4,
      "source": "Continuous_distribution.pdf · EMC5103_Lab8",
      "prompt": "For X ~ Uniform(0,10), what is F(4)?",
      "options": [
        "0.04",
        "0.40",
        "0.50",
        "1.00"
      ],
      "answer": 1,
      "explain": "F(x)=(x−0)/(10−0)=0.4 at x=4.",
      "tip": "Uniform(a,b) CDF is (x−a)/(b−a) inside the support.",
      "rationale": "Uniform(a,b) CDF is (x−a)/(b−a) inside the support.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Uniform(a,b) CDF is (x−a)/(b−a) inside the support."
    },
    {
      "id": 8,
      "type": "tf",
      "section": 4,
      "source": "Continuous_distribution.pdf · EMC5103_Lab8",
      "prompt": "For F(x)=1−e^(−λx) with λ>0, the CDF rises from 0 to 1 as x goes from 0 to ∞.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "At x=0, F=0; as x→∞, e^(−λx)→0 so F→1.",
      "tip": "Exponential CDF increases from 0 to 1.",
      "rationale": "Exponential CDF increases from 0 to 1.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Exponential CDF increases from 0 to 1."
    },
    {
      "id": 9,
      "type": "mcq",
      "section": 5,
      "source": "EMC5103_Lab2.ipynb",
      "prompt": "For the Lab 2 array [2,1,3,6,0], what is the median?",
      "options": [
        "1",
        "2",
        "3",
        "2.4"
      ],
      "answer": 1,
      "explain": "Sorted data are [0,1,2,3,6]; the middle value is 2.",
      "tip": "Median is the middle observation after sorting.",
      "rationale": "Median is the middle observation after sorting.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Median is the middle observation after sorting."
    },
    {
      "id": 10,
      "type": "tf",
      "section": 5,
      "source": "Plotting_1.pdf · EMC5103_Lab4",
      "prompt": "Scatter plots can show positive or negative association, while box plots summarise median, quartiles and possible outliers.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "These are the two plot families used in the plotting handout and Lab 4.",
      "tip": "Scatter plots show association; box plots show partitions and outliers.",
      "rationale": "Scatter plots show association; box plots show partitions and outliers.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Scatter plots show association; box plots show partitions and outliers."
    },
    {
      "id": 11,
      "type": "mcq",
      "section": 6,
      "source": "Multiple Random Variables.pdf · Quiz 3 Q17",
      "prompt": "For a continuous joint density f(x,y), how is f_X(x) obtained?",
      "options": [
        "Differentiate f(x,y) with respect to x",
        "Multiply f(x,y) by f_Y(y)",
        "Integrate f(x,y) over y",
        "Sum f(x,y) over x"
      ],
      "answer": 2,
      "explain": "Marginalisation integrates out the other variable.",
      "tip": "Continuous marginals come from integrating the joint density.",
      "rationale": "Continuous marginals come from integrating the joint density.",
      "reinforce": "Theory §6 · Multiple random variables: Continuous marginals come from integrating the joint density."
    },
    {
      "id": 12,
      "type": "tf",
      "section": 6,
      "source": "Multiple Random Variables.pdf · Quiz 5 Q23",
      "prompt": "If X and Y are independent, the joint PMF is the product of the two marginal PMFs.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Factorisation is equivalent to independence.",
      "tip": "Independence factorises the joint distribution.",
      "rationale": "Independence factorises the joint distribution.",
      "reinforce": "Theory §6 · Multiple random variables: Independence factorises the joint distribution."
    },
    {
      "id": 13,
      "type": "mcq",
      "section": 7,
      "source": "Expectation, Variance and Covariance.pdf · Quiz 3 Q11",
      "prompt": "If E[X]=4, what is E[3X+2]?",
      "options": [
        "10",
        "12",
        "14",
        "18"
      ],
      "answer": 2,
      "explain": "Linearity gives 3×4+2=14.",
      "tip": "Expectation is linear: E[aX+b]=aE[X]+b.",
      "rationale": "Expectation is linear: E[aX+b]=aE[X]+b.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Expectation is linear: E[aX+b]=aE[X]+b."
    },
    {
      "id": 14,
      "type": "tf",
      "section": 7,
      "source": "Probability Theory Notes · Quiz 5 Q25",
      "prompt": "The weak law of large numbers says the sample mean converges to μ in probability.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "WLLN is convergence in probability; the strong law is almost-sure convergence.",
      "tip": "WLLN = convergence in probability of Xbar to μ.",
      "rationale": "WLLN = convergence in probability of Xbar to μ.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: WLLN = convergence in probability of Xbar to μ."
    },
    {
      "id": 15,
      "type": "mcq",
      "section": 8,
      "source": "Updated F5.pdf · Quiz 5 Q17",
      "prompt": "Which condition makes an estimator unbiased?",
      "options": [
        "It always equals θ",
        "E[θhat] = θ",
        "Var(θhat)=0",
        "It minimises MSE among all estimators"
      ],
      "answer": 1,
      "explain": "Unbiasedness is an expectation condition.",
      "tip": "Unbiased means E[θhat]=θ.",
      "rationale": "Unbiased means E[θhat]=θ.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Unbiased means E[θhat]=θ."
    },
    {
      "id": 16,
      "type": "tf",
      "section": 8,
      "source": "Probability Theory Notes · Quiz 5 Q19",
      "prompt": "MSE equals variance plus squared bias.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "MSE(θhat)=Var(θhat)+Bias(θhat)^2.",
      "tip": "MSE = Var + Bias².",
      "rationale": "MSE = Var + Bias².",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE = Var + Bias²."
    },
    {
      "id": 17,
      "type": "mcq",
      "section": 9,
      "source": "Interval_Estimation.pdf · Quiz 5 Q2",
      "prompt": "For a known-σ mean CI, which change reduces the interval width?",
      "options": [
        "Increase the confidence level",
        "Increase σ",
        "Increase n",
        "Decrease n"
      ],
      "answer": 2,
      "explain": "Width is proportional to σ/√n, so a larger n shrinks it.",
      "tip": "Increasing n reduces σ/√n and narrows the interval.",
      "rationale": "Increasing n reduces σ/√n and narrows the interval.",
      "reinforce": "Theory §9 · Interval estimation: Increasing n reduces σ/√n and narrows the interval."
    },
    {
      "id": 18,
      "type": "tf",
      "section": 9,
      "source": "Probability Theory Notes · syllabus",
      "prompt": "Coverage probability describes the interval-producing procedure, not a probability attached to one fixed realised interval.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Before sampling the endpoints are random; after sampling the interval either covers or does not.",
      "tip": "Coverage is a long-run property of the procedure.",
      "rationale": "Coverage is a long-run property of the procedure.",
      "reinforce": "Theory §9 · Interval estimation: Coverage is a long-run property of the procedure."
    },
    {
      "id": 19,
      "type": "mcq",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 5 Q24",
      "prompt": "What is a Type I error?",
      "options": [
        "Rejecting H0 when H0 is true",
        "Failing to reject H0 when H0 is false",
        "Rejecting H0 when H0 is false",
        "Accepting H1 when H1 is true"
      ],
      "answer": 0,
      "explain": "A Type I error is a false rejection of a true null hypothesis, with probability α.",
      "tip": "Type I error = reject true H0.",
      "rationale": "Type I error = reject true H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type I error = reject true H0."
    },
    {
      "id": 20,
      "type": "tf",
      "section": 10,
      "source": "Testing of Hypothesis.pdf · Quiz 4 Q9",
      "prompt": "Failing to reject H0 proves that H0 is true.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The data simply did not fall in the rejection region; that is not proof of H0.",
      "tip": "Use 'fail to reject H0', never 'prove H0'.",
      "rationale": "Use 'fail to reject H0', never 'prove H0'.",
      "reinforce": "Theory §10 · Hypothesis testing: Use 'fail to reject H0', never 'prove H0'."
    }
  ]
};
