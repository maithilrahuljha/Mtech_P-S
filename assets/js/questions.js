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
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q9 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Sample point is correct?",
      "options": [
        "An event is always the whole sample space.",
        "A sample point is one possible outcome of a random experiment.",
        "Classical probability is based on long-run observed frequencies.",
        "Empirical probability requires all outcomes to be equally likely."
      ],
      "answer": 1,
      "explain": "A sample point is one possible outcome of a random experiment. Each toss has 2 outcomes, so 2×2 = 4 ordered pairs.",
      "tip": "A sample point is one outcome; S is the set of all outcomes.",
      "rationale": "A sample point is one outcome; S is the set of all outcomes.",
      "reinforce": "Theory §1 · Probability foundations: A sample point is one outcome; S is the set of all outcomes."
    },
    {
      "id": 7,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q9 · bank B",
      "prompt": "Theory §1: A sample point is one possible outcome of a random experiment.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A sample point is one possible outcome of a random experiment. Each toss has 2 outcomes, so 2×2 = 4 ordered pairs.",
      "tip": "A sample point is one outcome; S is the set of all outcomes.",
      "rationale": "A sample point is one outcome; S is the set of all outcomes.",
      "reinforce": "Theory §1 · Probability foundations: A sample point is one outcome; S is the set of all outcomes."
    },
    {
      "id": 8,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q9 · bank C",
      "prompt": "Theory §1: A sample point is a collection of several outcomes.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A sample point is a collection of several outcomes. is false; A sample point is one possible outcome of a random experiment. Each toss has 2 outcomes, so 2×2 = 4 ordered pairs.",
      "tip": "A sample point is one outcome; S is the set of all outcomes.",
      "rationale": "A sample point is one outcome; S is the set of all outcomes.",
      "reinforce": "Theory §1 · Probability foundations: A sample point is one outcome; S is the set of all outcomes."
    },
    {
      "id": 9,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q9 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Sample point?",
      "options": [
        "A ⊆ S",
        "P(A)=n(A)/n(S)",
        "sample point ∈ S",
        "P(A)≈m/n"
      ],
      "answer": 2,
      "explain": "sample point ∈ S — Each toss has 2 outcomes, so 2×2 = 4 ordered pairs.",
      "tip": "A sample point is one outcome; S is the set of all outcomes.",
      "rationale": "A sample point is one outcome; S is the set of all outcomes.",
      "reinforce": "Theory §1 · Probability foundations: A sample point is one outcome; S is the set of all outcomes."
    },
    {
      "id": 10,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q9 · bank E",
      "prompt": "Theory §1 application: A coin is tossed twice. How many sample points are in S?",
      "options": [
        "2",
        "4",
        "6",
        "8"
      ],
      "answer": 1,
      "explain": "Each toss has 2 outcomes, so 2×2 = 4 ordered pairs.",
      "tip": "A sample point is one outcome; S is the set of all outcomes.",
      "rationale": "A sample point is one outcome; S is the set of all outcomes.",
      "reinforce": "Theory §1 · Probability foundations: A sample point is one outcome; S is the set of all outcomes."
    },
    {
      "id": 11,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q4 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Event is correct?",
      "options": [
        "A sample point is a collection of several outcomes.",
        "Classical probability is based on long-run observed frequencies.",
        "An event is a subset of the sample space.",
        "Empirical probability requires all outcomes to be equally likely."
      ],
      "answer": 2,
      "explain": "An event is a subset of the sample space. An event may be any subset, including the even outcomes.",
      "tip": "Events are subsets of S; S itself is also an event.",
      "rationale": "Events are subsets of S; S itself is also an event.",
      "reinforce": "Theory §1 · Probability foundations: Events are subsets of S; S itself is also an event."
    },
    {
      "id": 12,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q4 · bank B",
      "prompt": "Theory §1: An event is a subset of the sample space.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "An event is a subset of the sample space. An event may be any subset, including the even outcomes.",
      "tip": "Events are subsets of S; S itself is also an event.",
      "rationale": "Events are subsets of S; S itself is also an event.",
      "reinforce": "Theory §1 · Probability foundations: Events are subsets of S; S itself is also an event."
    },
    {
      "id": 13,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q4 · bank C",
      "prompt": "Theory §1: An event is always the whole sample space.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "An event is always the whole sample space. is false; An event is a subset of the sample space. An event may be any subset, including the even outcomes.",
      "tip": "Events are subsets of S; S itself is also an event.",
      "rationale": "Events are subsets of S; S itself is also an event.",
      "reinforce": "Theory §1 · Probability foundations: Events are subsets of S; S itself is also an event."
    },
    {
      "id": 14,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q4 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Event?",
      "options": [
        "sample point ∈ S",
        "P(A)=n(A)/n(S)",
        "P(A)≈m/n",
        "A ⊆ S"
      ],
      "answer": 3,
      "explain": "A ⊆ S — An event may be any subset, including the even outcomes.",
      "tip": "Events are subsets of S; S itself is also an event.",
      "rationale": "Events are subsets of S; S itself is also an event.",
      "reinforce": "Theory §1 · Probability foundations: Events are subsets of S; S itself is also an event."
    },
    {
      "id": 15,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · F-1 · Quiz 1 Q4 · bank E",
      "prompt": "Theory §1 application: For one die roll, which option is an event?",
      "options": [
        "{2,4,6}",
        "The die",
        "Rolling once",
        "{1,…,6} only"
      ],
      "answer": 0,
      "explain": "An event may be any subset, including the even outcomes.",
      "tip": "Events are subsets of S; S itself is also an event.",
      "rationale": "Events are subsets of S; S itself is also an event.",
      "reinforce": "Theory §1 · Probability foundations: Events are subsets of S; S itself is also an event."
    },
    {
      "id": 16,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q8 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Classical probability is correct?",
      "options": [
        "A sample point is a collection of several outcomes.",
        "An event is always the whole sample space.",
        "Empirical probability requires all outcomes to be equally likely.",
        "Classical probability divides favourable equally likely outcomes by total equally likely outcomes."
      ],
      "answer": 3,
      "explain": "Classical probability divides favourable equally likely outcomes by total equally likely outcomes. Three of six equally likely outcomes are even.",
      "tip": "Classical probability needs equally likely outcomes.",
      "rationale": "Classical probability needs equally likely outcomes.",
      "reinforce": "Theory §1 · Probability foundations: Classical probability needs equally likely outcomes."
    },
    {
      "id": 17,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q8 · bank B",
      "prompt": "Theory §1: Classical probability divides favourable equally likely outcomes by total equally likely outcomes.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Classical probability divides favourable equally likely outcomes by total equally likely outcomes. Three of six equally likely outcomes are even.",
      "tip": "Classical probability needs equally likely outcomes.",
      "rationale": "Classical probability needs equally likely outcomes.",
      "reinforce": "Theory §1 · Probability foundations: Classical probability needs equally likely outcomes."
    },
    {
      "id": 18,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q8 · bank C",
      "prompt": "Theory §1: Classical probability is based on long-run observed frequencies.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Classical probability is based on long-run observed frequencies. is false; Classical probability divides favourable equally likely outcomes by total equally likely outcomes. Three of six equally likely outcomes are even.",
      "tip": "Classical probability needs equally likely outcomes.",
      "rationale": "Classical probability needs equally likely outcomes.",
      "reinforce": "Theory §1 · Probability foundations: Classical probability needs equally likely outcomes."
    },
    {
      "id": 19,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q8 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Classical probability?",
      "options": [
        "P(A)=n(A)/n(S)",
        "sample point ∈ S",
        "A ⊆ S",
        "P(A)≈m/n"
      ],
      "answer": 0,
      "explain": "P(A)=n(A)/n(S) — Three of six equally likely outcomes are even.",
      "tip": "Classical probability needs equally likely outcomes.",
      "rationale": "Classical probability needs equally likely outcomes.",
      "reinforce": "Theory §1 · Probability foundations: Classical probability needs equally likely outcomes."
    },
    {
      "id": 20,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q8 · bank E",
      "prompt": "Theory §1 application: A fair die is rolled. What is P(even number)?",
      "options": [
        "1/6",
        "1/3",
        "1/2",
        "2/3"
      ],
      "answer": 2,
      "explain": "Three of six equally likely outcomes are even.",
      "tip": "Classical probability needs equally likely outcomes.",
      "rationale": "Classical probability needs equally likely outcomes.",
      "reinforce": "Theory §1 · Probability foundations: Classical probability needs equally likely outcomes."
    },
    {
      "id": 21,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q7 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Empirical probability is correct?",
      "options": [
        "Empirical probability is observed relative frequency from repeated trials.",
        "A sample point is a collection of several outcomes.",
        "An event is always the whole sample space.",
        "Classical probability is based on long-run observed frequencies."
      ],
      "answer": 0,
      "explain": "Empirical probability is observed relative frequency from repeated trials. 18/60 = 0.30.",
      "tip": "Empirical probability = observed frequency / number of trials.",
      "rationale": "Empirical probability = observed frequency / number of trials.",
      "reinforce": "Theory §1 · Probability foundations: Empirical probability = observed frequency / number of trials."
    },
    {
      "id": 22,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q7 · bank B",
      "prompt": "Theory §1: Empirical probability is observed relative frequency from repeated trials.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Empirical probability is observed relative frequency from repeated trials. 18/60 = 0.30.",
      "tip": "Empirical probability = observed frequency / number of trials.",
      "rationale": "Empirical probability = observed frequency / number of trials.",
      "reinforce": "Theory §1 · Probability foundations: Empirical probability = observed frequency / number of trials."
    },
    {
      "id": 23,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q7 · bank C",
      "prompt": "Theory §1: Empirical probability requires all outcomes to be equally likely.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Empirical probability requires all outcomes to be equally likely. is false; Empirical probability is observed relative frequency from repeated trials. 18/60 = 0.30.",
      "tip": "Empirical probability = observed frequency / number of trials.",
      "rationale": "Empirical probability = observed frequency / number of trials.",
      "reinforce": "Theory §1 · Probability foundations: Empirical probability = observed frequency / number of trials."
    },
    {
      "id": 24,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q7 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Empirical probability?",
      "options": [
        "sample point ∈ S",
        "P(A)≈m/n",
        "A ⊆ S",
        "P(A)=n(A)/n(S)"
      ],
      "answer": 1,
      "explain": "P(A)≈m/n — 18/60 = 0.30.",
      "tip": "Empirical probability = observed frequency / number of trials.",
      "rationale": "Empirical probability = observed frequency / number of trials.",
      "reinforce": "Theory §1 · Probability foundations: Empirical probability = observed frequency / number of trials."
    },
    {
      "id": 25,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q7 · bank E",
      "prompt": "Theory §1 application: An event occurs 18 times in 60 trials. What is the empirical probability?",
      "options": [
        "0.18",
        "0.30",
        "0.36",
        "0.60"
      ],
      "answer": 1,
      "explain": "18/60 = 0.30.",
      "tip": "Empirical probability = observed frequency / number of trials.",
      "rationale": "Empirical probability = observed frequency / number of trials.",
      "reinforce": "Theory §1 · Probability foundations: Empirical probability = observed frequency / number of trials."
    },
    {
      "id": 26,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q1 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Kolmogorov axioms is correct?",
      "options": [
        "A sample point is a collection of several outcomes.",
        "The axioms include non-negativity, P(S)=1, and additivity for mutually exclusive events.",
        "An event is always the whole sample space.",
        "Classical probability is based on long-run observed frequencies."
      ],
      "answer": 1,
      "explain": "The axioms include non-negativity, P(S)=1, and additivity for mutually exclusive events. Complement probabilities sum to 1.",
      "tip": "P(A)+P(A^c)=1 follows from the axioms.",
      "rationale": "P(A)+P(A^c)=1 follows from the axioms.",
      "reinforce": "Theory §1 · Probability foundations: P(A)+P(A^c)=1 follows from the axioms."
    },
    {
      "id": 27,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q1 · bank B",
      "prompt": "Theory §1: The axioms include non-negativity, P(S)=1, and additivity for mutually exclusive events.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The axioms include non-negativity, P(S)=1, and additivity for mutually exclusive events. Complement probabilities sum to 1.",
      "tip": "P(A)+P(A^c)=1 follows from the axioms.",
      "rationale": "P(A)+P(A^c)=1 follows from the axioms.",
      "reinforce": "Theory §1 · Probability foundations: P(A)+P(A^c)=1 follows from the axioms."
    },
    {
      "id": 28,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q1 · bank C",
      "prompt": "Theory §1: The axioms require every event to have probability 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The axioms require every event to have probability 1. is false; The axioms include non-negativity, P(S)=1, and additivity for mutually exclusive events. Complement probabilities sum to 1.",
      "tip": "P(A)+P(A^c)=1 follows from the axioms.",
      "rationale": "P(A)+P(A^c)=1 follows from the axioms.",
      "reinforce": "Theory §1 · Probability foundations: P(A)+P(A^c)=1 follows from the axioms."
    },
    {
      "id": 29,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q1 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Kolmogorov axioms?",
      "options": [
        "sample point ∈ S",
        "A ⊆ S",
        "P(S)=1",
        "P(A)=n(A)/n(S)"
      ],
      "answer": 2,
      "explain": "P(S)=1 — Complement probabilities sum to 1.",
      "tip": "P(A)+P(A^c)=1 follows from the axioms.",
      "rationale": "P(A)+P(A^c)=1 follows from the axioms.",
      "reinforce": "Theory §1 · Probability foundations: P(A)+P(A^c)=1 follows from the axioms."
    },
    {
      "id": 30,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q1 · bank E",
      "prompt": "Theory §1 application: If P(A)=0.35, what is P(A^c)?",
      "options": [
        "0.35",
        "0.50",
        "0.65",
        "1.35"
      ],
      "answer": 2,
      "explain": "Complement probabilities sum to 1.",
      "tip": "P(A)+P(A^c)=1 follows from the axioms.",
      "rationale": "P(A)+P(A^c)=1 follows from the axioms.",
      "reinforce": "Theory §1 · Probability foundations: P(A)+P(A^c)=1 follows from the axioms."
    },
    {
      "id": 31,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 2 Q1 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Union of events is correct?",
      "options": [
        "A sample point is a collection of several outcomes.",
        "An event is always the whole sample space.",
        "For arbitrary events, P(A∪B)=P(A)+P(B)−P(A∩B).",
        "Classical probability is based on long-run observed frequencies."
      ],
      "answer": 2,
      "explain": "For arbitrary events, P(A∪B)=P(A)+P(B)−P(A∩B). 0.5 + 0.4 − 0.2 = 0.7.",
      "tip": "Subtract the intersection for non-disjoint events.",
      "rationale": "Subtract the intersection for non-disjoint events.",
      "reinforce": "Theory §1 · Probability foundations: Subtract the intersection for non-disjoint events."
    },
    {
      "id": 32,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 2 Q1 · bank B",
      "prompt": "Theory §1: For arbitrary events, P(A∪B)=P(A)+P(B)−P(A∩B).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For arbitrary events, P(A∪B)=P(A)+P(B)−P(A∩B). 0.5 + 0.4 − 0.2 = 0.7.",
      "tip": "Subtract the intersection for non-disjoint events.",
      "rationale": "Subtract the intersection for non-disjoint events.",
      "reinforce": "Theory §1 · Probability foundations: Subtract the intersection for non-disjoint events."
    },
    {
      "id": 33,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 2 Q1 · bank C",
      "prompt": "Theory §1: For arbitrary events, P(A∪B)=P(A)+P(B) always.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For arbitrary events, P(A∪B)=P(A)+P(B) always. is false; For arbitrary events, P(A∪B)=P(A)+P(B)−P(A∩B). 0.5 + 0.4 − 0.2 = 0.7.",
      "tip": "Subtract the intersection for non-disjoint events.",
      "rationale": "Subtract the intersection for non-disjoint events.",
      "reinforce": "Theory §1 · Probability foundations: Subtract the intersection for non-disjoint events."
    },
    {
      "id": 34,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 2 Q1 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Union of events?",
      "options": [
        "sample point ∈ S",
        "A ⊆ S",
        "P(A)=n(A)/n(S)",
        "P(A∪B)=P(A)+P(B)−P(A∩B)"
      ],
      "answer": 3,
      "explain": "P(A∪B)=P(A)+P(B)−P(A∩B) — 0.5 + 0.4 − 0.2 = 0.7.",
      "tip": "Subtract the intersection for non-disjoint events.",
      "rationale": "Subtract the intersection for non-disjoint events.",
      "reinforce": "Theory §1 · Probability foundations: Subtract the intersection for non-disjoint events."
    },
    {
      "id": 35,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 2 Q1 · bank E",
      "prompt": "Theory §1 application: P(A)=0.5, P(B)=0.4 and P(A∩B)=0.2. Find P(A∪B).",
      "options": [
        "0.3",
        "0.7",
        "0.9",
        "1.1"
      ],
      "answer": 1,
      "explain": "0.5 + 0.4 − 0.2 = 0.7.",
      "tip": "Subtract the intersection for non-disjoint events.",
      "rationale": "Subtract the intersection for non-disjoint events.",
      "reinforce": "Theory §1 · Probability foundations: Subtract the intersection for non-disjoint events."
    },
    {
      "id": 36,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Complement is correct?",
      "options": [
        "A sample point is a collection of several outcomes.",
        "An event is always the whole sample space.",
        "Classical probability is based on long-run observed frequencies.",
        "A and A^c are mutually exclusive and exhaustive."
      ],
      "answer": 3,
      "explain": "A and A^c are mutually exclusive and exhaustive. 1 − 0.72 = 0.28.",
      "tip": "Complement probability is 1 − P(A).",
      "rationale": "Complement probability is 1 − P(A).",
      "reinforce": "Theory §1 · Probability foundations: Complement probability is 1 − P(A)."
    },
    {
      "id": 37,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank B",
      "prompt": "Theory §1: A and A^c are mutually exclusive and exhaustive.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A and A^c are mutually exclusive and exhaustive. 1 − 0.72 = 0.28.",
      "tip": "Complement probability is 1 − P(A).",
      "rationale": "Complement probability is 1 − P(A).",
      "reinforce": "Theory §1 · Probability foundations: Complement probability is 1 − P(A)."
    },
    {
      "id": 38,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank C",
      "prompt": "Theory §1: A and A^c can occur together when P(A)=0.5.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A and A^c can occur together when P(A)=0.5. is false; A and A^c are mutually exclusive and exhaustive. 1 − 0.72 = 0.28.",
      "tip": "Complement probability is 1 − P(A).",
      "rationale": "Complement probability is 1 − P(A).",
      "reinforce": "Theory §1 · Probability foundations: Complement probability is 1 − P(A)."
    },
    {
      "id": 39,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Complement?",
      "options": [
        "A∪A^c=S",
        "sample point ∈ S",
        "A ⊆ S",
        "P(A)=n(A)/n(S)"
      ],
      "answer": 0,
      "explain": "A∪A^c=S — 1 − 0.72 = 0.28.",
      "tip": "Complement probability is 1 − P(A).",
      "rationale": "Complement probability is 1 − P(A).",
      "reinforce": "Theory §1 · Probability foundations: Complement probability is 1 − P(A)."
    },
    {
      "id": 40,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank E",
      "prompt": "Theory §1 application: If P(A)=0.72, what is P(A^c)?",
      "options": [
        "0.18",
        "0.28",
        "0.38",
        "0.72"
      ],
      "answer": 1,
      "explain": "1 − 0.72 = 0.28.",
      "tip": "Complement probability is 1 − P(A).",
      "rationale": "Complement probability is 1 − P(A).",
      "reinforce": "Theory §1 · Probability foundations: Complement probability is 1 − P(A)."
    },
    {
      "id": 41,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q5 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Counting hands is correct?",
      "options": [
        "A 13-card hand probability counts favourable combinations divided by C(52,13).",
        "A sample point is a collection of several outcomes.",
        "An event is always the whole sample space.",
        "Classical probability is based on long-run observed frequencies."
      ],
      "answer": 0,
      "explain": "A 13-card hand probability counts favourable combinations divided by C(52,13). Combinations ignore order.",
      "tip": "Use combinations when order does not matter.",
      "rationale": "Use combinations when order does not matter.",
      "reinforce": "Theory §1 · Probability foundations: Use combinations when order does not matter."
    },
    {
      "id": 42,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q5 · bank B",
      "prompt": "Theory §1: A 13-card hand probability counts favourable combinations divided by C(52,13).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A 13-card hand probability counts favourable combinations divided by C(52,13). Combinations ignore order.",
      "tip": "Use combinations when order does not matter.",
      "rationale": "Use combinations when order does not matter.",
      "reinforce": "Theory §1 · Probability foundations: Use combinations when order does not matter."
    },
    {
      "id": 43,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q5 · bank C",
      "prompt": "Theory §1: A 13-card hand probability uses permutations because order matters.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A 13-card hand probability uses permutations because order matters. is false; A 13-card hand probability counts favourable combinations divided by C(52,13). Combinations ignore order.",
      "tip": "Use combinations when order does not matter.",
      "rationale": "Use combinations when order does not matter.",
      "reinforce": "Theory §1 · Probability foundations: Use combinations when order does not matter."
    },
    {
      "id": 44,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q5 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Counting hands?",
      "options": [
        "sample point ∈ S",
        "C(13,9)C(39,4)/C(52,13)",
        "A ⊆ S",
        "P(A)=n(A)/n(S)"
      ],
      "answer": 1,
      "explain": "C(13,9)C(39,4)/C(52,13) — Combinations ignore order.",
      "tip": "Use combinations when order does not matter.",
      "rationale": "Use combinations when order does not matter.",
      "reinforce": "Theory §1 · Probability foundations: Use combinations when order does not matter."
    },
    {
      "id": 45,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q5 · bank E",
      "prompt": "Theory §1 application: How many ways are there to choose 9 cards from 13?",
      "options": [
        "C(13,4)",
        "C(13,9)",
        "13!/9!",
        "9^13"
      ],
      "answer": 1,
      "explain": "Combinations ignore order.",
      "tip": "Use combinations when order does not matter.",
      "rationale": "Use combinations when order does not matter.",
      "reinforce": "Theory §1 · Probability foundations: Use combinations when order does not matter."
    },
    {
      "id": 46,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank A",
      "prompt": "In Theory §1 (Probability foundations), which statement about Mutually exclusive events is correct?",
      "options": [
        "A sample point is a collection of several outcomes.",
        "Mutually exclusive events have empty intersection, so their probabilities add.",
        "An event is always the whole sample space.",
        "Classical probability is based on long-run observed frequencies."
      ],
      "answer": 1,
      "explain": "Mutually exclusive events have empty intersection, so their probabilities add. Four favourable outcomes out of six give 2/3.",
      "tip": "Disjoint events add; positive-probability disjoint events are dependent.",
      "rationale": "Disjoint events add; positive-probability disjoint events are dependent.",
      "reinforce": "Theory §1 · Probability foundations: Disjoint events add; positive-probability disjoint events are dependent."
    },
    {
      "id": 47,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank B",
      "prompt": "Theory §1: Mutually exclusive events have empty intersection, so their probabilities add.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Mutually exclusive events have empty intersection, so their probabilities add. Four favourable outcomes out of six give 2/3.",
      "tip": "Disjoint events add; positive-probability disjoint events are dependent.",
      "rationale": "Disjoint events add; positive-probability disjoint events are dependent.",
      "reinforce": "Theory §1 · Probability foundations: Disjoint events add; positive-probability disjoint events are dependent."
    },
    {
      "id": 48,
      "type": "tf",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank C",
      "prompt": "Theory §1: Mutually exclusive events must also be independent.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Mutually exclusive events must also be independent. is false; Mutually exclusive events have empty intersection, so their probabilities add. Four favourable outcomes out of six give 2/3.",
      "tip": "Disjoint events add; positive-probability disjoint events are dependent.",
      "rationale": "Disjoint events add; positive-probability disjoint events are dependent.",
      "reinforce": "Theory §1 · Probability foundations: Disjoint events add; positive-probability disjoint events are dependent."
    },
    {
      "id": 49,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank D",
      "prompt": "In Theory §1 (Probability foundations), which expression matches Mutually exclusive events?",
      "options": [
        "sample point ∈ S",
        "A ⊆ S",
        "A∩B=∅",
        "P(A)=n(A)/n(S)"
      ],
      "answer": 2,
      "explain": "A∩B=∅ — Four favourable outcomes out of six give 2/3.",
      "tip": "Disjoint events add; positive-probability disjoint events are dependent.",
      "rationale": "Disjoint events add; positive-probability disjoint events are dependent.",
      "reinforce": "Theory §1 · Probability foundations: Disjoint events add; positive-probability disjoint events are dependent."
    },
    {
      "id": 50,
      "type": "mcq",
      "section": 1,
      "source": "Theory §1 · Probability foundations · Probability Theory Notes · Quiz 1 Q3 · bank E",
      "prompt": "Theory §1 application: One die roll: A={1,2}, B={5,6}. Find P(A∪B).",
      "options": [
        "1/6",
        "1/3",
        "2/3",
        "1"
      ],
      "answer": 2,
      "explain": "Four favourable outcomes out of six give 2/3.",
      "tip": "Disjoint events add; positive-probability disjoint events are dependent.",
      "rationale": "Disjoint events add; positive-probability disjoint events are dependent.",
      "reinforce": "Theory §1 · Probability foundations: Disjoint events add; positive-probability disjoint events are dependent."
    },
    {
      "id": 51,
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
      "id": 52,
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
      "id": 53,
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
      "id": 54,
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
      "id": 55,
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
      "id": 56,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q11 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Conditional probability is correct?",
      "options": [
        "P(A∩B)=P(A|B)+P(B).",
        "For a partition, P(A)=ΠP(A|Bi).",
        "P(A|B)=P(A∩B)/P(B) for P(B)>0.",
        "Bayes' theorem only computes variances."
      ],
      "answer": 2,
      "explain": "P(A|B)=P(A∩B)/P(B) for P(B)>0. 0.12/0.3 = 0.4.",
      "tip": "Divide the intersection by the conditioning event.",
      "rationale": "Divide the intersection by the conditioning event.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Divide the intersection by the conditioning event."
    },
    {
      "id": 57,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q11 · bank B",
      "prompt": "Theory §2: P(A|B)=P(A∩B)/P(B) for P(B)>0.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(A|B)=P(A∩B)/P(B) for P(B)>0. 0.12/0.3 = 0.4.",
      "tip": "Divide the intersection by the conditioning event.",
      "rationale": "Divide the intersection by the conditioning event.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Divide the intersection by the conditioning event."
    },
    {
      "id": 58,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q11 · bank C",
      "prompt": "Theory §2: P(A|B)=P(A∩B)×P(B).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "P(A|B)=P(A∩B)×P(B). is false; P(A|B)=P(A∩B)/P(B) for P(B)>0. 0.12/0.3 = 0.4.",
      "tip": "Divide the intersection by the conditioning event.",
      "rationale": "Divide the intersection by the conditioning event.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Divide the intersection by the conditioning event."
    },
    {
      "id": 59,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q11 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Conditional probability?",
      "options": [
        "P(A∩B)=P(A|B)P(B)",
        "P(A)=ΣP(A|Bi)P(Bi)",
        "P(B|A)=P(A|B)P(B)/P(A)",
        "P(A|B)=P(A∩B)/P(B)"
      ],
      "answer": 3,
      "explain": "P(A|B)=P(A∩B)/P(B) — 0.12/0.3 = 0.4.",
      "tip": "Divide the intersection by the conditioning event.",
      "rationale": "Divide the intersection by the conditioning event.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Divide the intersection by the conditioning event."
    },
    {
      "id": 60,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q11 · bank E",
      "prompt": "Theory §2 application: P(A∩B)=0.12 and P(B)=0.3. Find P(A|B).",
      "options": [
        "0.036",
        "0.12",
        "0.40",
        "0.42"
      ],
      "answer": 2,
      "explain": "0.12/0.3 = 0.4.",
      "tip": "Divide the intersection by the conditioning event.",
      "rationale": "Divide the intersection by the conditioning event.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Divide the intersection by the conditioning event."
    },
    {
      "id": 61,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q1 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Product rule is correct?",
      "options": [
        "P(A|B)=P(A∩B)×P(B).",
        "For a partition, P(A)=ΠP(A|Bi).",
        "Bayes' theorem only computes variances.",
        "P(A∩B)=P(A|B)P(B)."
      ],
      "answer": 3,
      "explain": "P(A∩B)=P(A|B)P(B). 0.25 × 0.8 = 0.20.",
      "tip": "Conditional probability times marginal gives the intersection.",
      "rationale": "Conditional probability times marginal gives the intersection.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Conditional probability times marginal gives the intersection."
    },
    {
      "id": 62,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q1 · bank B",
      "prompt": "Theory §2: P(A∩B)=P(A|B)P(B).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(A∩B)=P(A|B)P(B). 0.25 × 0.8 = 0.20.",
      "tip": "Conditional probability times marginal gives the intersection.",
      "rationale": "Conditional probability times marginal gives the intersection.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Conditional probability times marginal gives the intersection."
    },
    {
      "id": 63,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q1 · bank C",
      "prompt": "Theory §2: P(A∩B)=P(A|B)+P(B).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "P(A∩B)=P(A|B)+P(B). is false; P(A∩B)=P(A|B)P(B). 0.25 × 0.8 = 0.20.",
      "tip": "Conditional probability times marginal gives the intersection.",
      "rationale": "Conditional probability times marginal gives the intersection.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Conditional probability times marginal gives the intersection."
    },
    {
      "id": 64,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q1 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Product rule?",
      "options": [
        "P(A∩B)=P(A|B)P(B)",
        "P(A|B)=P(A∩B)/P(B)",
        "P(A)=ΣP(A|Bi)P(Bi)",
        "P(B|A)=P(A|B)P(B)/P(A)"
      ],
      "answer": 0,
      "explain": "P(A∩B)=P(A|B)P(B) — 0.25 × 0.8 = 0.20.",
      "tip": "Conditional probability times marginal gives the intersection.",
      "rationale": "Conditional probability times marginal gives the intersection.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Conditional probability times marginal gives the intersection."
    },
    {
      "id": 65,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q1 · bank E",
      "prompt": "Theory §2 application: P(A|B)=0.25 and P(B)=0.8. Find P(A∩B).",
      "options": [
        "0.20",
        "0.25",
        "0.55",
        "1.05"
      ],
      "answer": 0,
      "explain": "0.25 × 0.8 = 0.20.",
      "tip": "Conditional probability times marginal gives the intersection.",
      "rationale": "Conditional probability times marginal gives the intersection.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Conditional probability times marginal gives the intersection."
    },
    {
      "id": 66,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Total probability is correct?",
      "options": [
        "For a partition, P(A)=ΣP(A|Bi)P(Bi).",
        "P(A|B)=P(A∩B)×P(B).",
        "P(A∩B)=P(A|B)+P(B).",
        "Bayes' theorem only computes variances."
      ],
      "answer": 0,
      "explain": "For a partition, P(A)=ΣP(A|Bi)P(Bi). 0.6×0.1 + 0.4×0.3 = 0.18.",
      "tip": "Weight conditional probabilities by partition probabilities.",
      "rationale": "Weight conditional probabilities by partition probabilities.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Weight conditional probabilities by partition probabilities."
    },
    {
      "id": 67,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank B",
      "prompt": "Theory §2: For a partition, P(A)=ΣP(A|Bi)P(Bi).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For a partition, P(A)=ΣP(A|Bi)P(Bi). 0.6×0.1 + 0.4×0.3 = 0.18.",
      "tip": "Weight conditional probabilities by partition probabilities.",
      "rationale": "Weight conditional probabilities by partition probabilities.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Weight conditional probabilities by partition probabilities."
    },
    {
      "id": 68,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank C",
      "prompt": "Theory §2: For a partition, P(A)=ΠP(A|Bi).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For a partition, P(A)=ΠP(A|Bi). is false; For a partition, P(A)=ΣP(A|Bi)P(Bi). 0.6×0.1 + 0.4×0.3 = 0.18.",
      "tip": "Weight conditional probabilities by partition probabilities.",
      "rationale": "Weight conditional probabilities by partition probabilities.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Weight conditional probabilities by partition probabilities."
    },
    {
      "id": 69,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Total probability?",
      "options": [
        "P(A|B)=P(A∩B)/P(B)",
        "P(A)=ΣP(A|Bi)P(Bi)",
        "P(A∩B)=P(A|B)P(B)",
        "P(B|A)=P(A|B)P(B)/P(A)"
      ],
      "answer": 1,
      "explain": "P(A)=ΣP(A|Bi)P(Bi) — 0.6×0.1 + 0.4×0.3 = 0.18.",
      "tip": "Weight conditional probabilities by partition probabilities.",
      "rationale": "Weight conditional probabilities by partition probabilities.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Weight conditional probabilities by partition probabilities."
    },
    {
      "id": 70,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank E",
      "prompt": "Theory §2 application: B1,B2 partition S with P(B1)=0.6, P(B2)=0.4, P(A|B1)=0.1, P(A|B2)=0.3. Find P(A).",
      "options": [
        "0.18",
        "0.24",
        "0.40",
        "0.70"
      ],
      "answer": 0,
      "explain": "0.6×0.1 + 0.4×0.3 = 0.18.",
      "tip": "Weight conditional probabilities by partition probabilities.",
      "rationale": "Weight conditional probabilities by partition probabilities.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Weight conditional probabilities by partition probabilities."
    },
    {
      "id": 71,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Bayes' theorem is correct?",
      "options": [
        "P(A|B)=P(A∩B)×P(B).",
        "Bayes' theorem reverses conditioning using prior, likelihood and total probability.",
        "P(A∩B)=P(A|B)+P(B).",
        "For a partition, P(A)=ΠP(A|Bi)."
      ],
      "answer": 1,
      "explain": "Bayes' theorem reverses conditioning using prior, likelihood and total probability. 0.02×0.9/0.06 = 0.30.",
      "tip": "Posterior is proportional to likelihood × prior.",
      "rationale": "Posterior is proportional to likelihood × prior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Posterior is proportional to likelihood × prior."
    },
    {
      "id": 72,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank B",
      "prompt": "Theory §2: Bayes' theorem reverses conditioning using prior, likelihood and total probability.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Bayes' theorem reverses conditioning using prior, likelihood and total probability. 0.02×0.9/0.06 = 0.30.",
      "tip": "Posterior is proportional to likelihood × prior.",
      "rationale": "Posterior is proportional to likelihood × prior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Posterior is proportional to likelihood × prior."
    },
    {
      "id": 73,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank C",
      "prompt": "Theory §2: Bayes' theorem only computes variances.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Bayes' theorem only computes variances. is false; Bayes' theorem reverses conditioning using prior, likelihood and total probability. 0.02×0.9/0.06 = 0.30.",
      "tip": "Posterior is proportional to likelihood × prior.",
      "rationale": "Posterior is proportional to likelihood × prior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Posterior is proportional to likelihood × prior."
    },
    {
      "id": 74,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Bayes' theorem?",
      "options": [
        "P(A|B)=P(A∩B)/P(B)",
        "P(A∩B)=P(A|B)P(B)",
        "P(B|A)=P(A|B)P(B)/P(A)",
        "P(A)=ΣP(A|Bi)P(Bi)"
      ],
      "answer": 2,
      "explain": "P(B|A)=P(A|B)P(B)/P(A) — 0.02×0.9/0.06 = 0.30.",
      "tip": "Posterior is proportional to likelihood × prior.",
      "rationale": "Posterior is proportional to likelihood × prior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Posterior is proportional to likelihood × prior."
    },
    {
      "id": 75,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank E",
      "prompt": "Theory §2 application: Prior 0.02, likelihood 0.9, evidence 0.06. Find the posterior.",
      "options": [
        "0.03",
        "0.18",
        "0.30",
        "0.90"
      ],
      "answer": 2,
      "explain": "0.02×0.9/0.06 = 0.30.",
      "tip": "Posterior is proportional to likelihood × prior.",
      "rationale": "Posterior is proportional to likelihood × prior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Posterior is proportional to likelihood × prior."
    },
    {
      "id": 76,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q5 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Equal priors is correct?",
      "options": [
        "P(A|B)=P(A∩B)×P(B).",
        "P(A∩B)=P(A|B)+P(B).",
        "With equal priors, the posterior is proportional to the likelihood.",
        "For a partition, P(A)=ΠP(A|Bi)."
      ],
      "answer": 2,
      "explain": "With equal priors, the posterior is proportional to the likelihood. 0.2/(0.2+0.6) = 0.25.",
      "tip": "Equal priors cancel; normalise the likelihoods.",
      "rationale": "Equal priors cancel; normalise the likelihoods.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Equal priors cancel; normalise the likelihoods."
    },
    {
      "id": 77,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q5 · bank B",
      "prompt": "Theory §2: With equal priors, the posterior is proportional to the likelihood.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "With equal priors, the posterior is proportional to the likelihood. 0.2/(0.2+0.6) = 0.25.",
      "tip": "Equal priors cancel; normalise the likelihoods.",
      "rationale": "Equal priors cancel; normalise the likelihoods.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Equal priors cancel; normalise the likelihoods."
    },
    {
      "id": 78,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q5 · bank C",
      "prompt": "Theory §2: With equal priors, every posterior equals 1/n regardless of evidence.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "With equal priors, every posterior equals 1/n regardless of evidence. is false; With equal priors, the posterior is proportional to the likelihood. 0.2/(0.2+0.6) = 0.25.",
      "tip": "Equal priors cancel; normalise the likelihoods.",
      "rationale": "Equal priors cancel; normalise the likelihoods.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Equal priors cancel; normalise the likelihoods."
    },
    {
      "id": 79,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q5 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Equal priors?",
      "options": [
        "P(A|B)=P(A∩B)/P(B)",
        "P(A∩B)=P(A|B)P(B)",
        "P(A)=ΣP(A|Bi)P(Bi)",
        "P(Ei|A) ∝ P(A|Ei)"
      ],
      "answer": 3,
      "explain": "P(Ei|A) ∝ P(A|Ei) — 0.2/(0.2+0.6) = 0.25.",
      "tip": "Equal priors cancel; normalise the likelihoods.",
      "rationale": "Equal priors cancel; normalise the likelihoods.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Equal priors cancel; normalise the likelihoods."
    },
    {
      "id": 80,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q5 · bank E",
      "prompt": "Theory §2 application: Two equally likely causes have likelihoods 0.2 and 0.6. What is the normalised posterior of the first?",
      "options": [
        "0.20",
        "0.25",
        "0.40",
        "0.60"
      ],
      "answer": 1,
      "explain": "0.2/(0.2+0.6) = 0.25.",
      "tip": "Equal priors cancel; normalise the likelihoods.",
      "rationale": "Equal priors cancel; normalise the likelihoods.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Equal priors cancel; normalise the likelihoods."
    },
    {
      "id": 81,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 3 Q13 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Independent events is correct?",
      "options": [
        "P(A|B)=P(A∩B)×P(B).",
        "P(A∩B)=P(A|B)+P(B).",
        "For a partition, P(A)=ΠP(A|Bi).",
        "Independent events satisfy P(A∩B)=P(A)P(B)."
      ],
      "answer": 3,
      "explain": "Independent events satisfy P(A∩B)=P(A)P(B). 0.5 × 0.4 = 0.20.",
      "tip": "Independence multiplies the marginals.",
      "rationale": "Independence multiplies the marginals.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Independence multiplies the marginals."
    },
    {
      "id": 82,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 3 Q13 · bank B",
      "prompt": "Theory §2: Independent events satisfy P(A∩B)=P(A)P(B).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Independent events satisfy P(A∩B)=P(A)P(B). 0.5 × 0.4 = 0.20.",
      "tip": "Independence multiplies the marginals.",
      "rationale": "Independence multiplies the marginals.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Independence multiplies the marginals."
    },
    {
      "id": 83,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 3 Q13 · bank C",
      "prompt": "Theory §2: Independent events must be mutually exclusive.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Independent events must be mutually exclusive. is false; Independent events satisfy P(A∩B)=P(A)P(B). 0.5 × 0.4 = 0.20.",
      "tip": "Independence multiplies the marginals.",
      "rationale": "Independence multiplies the marginals.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Independence multiplies the marginals."
    },
    {
      "id": 84,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 3 Q13 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Independent events?",
      "options": [
        "P(A∩B)=P(A)P(B)",
        "P(A|B)=P(A∩B)/P(B)",
        "P(A∩B)=P(A|B)P(B)",
        "P(A)=ΣP(A|Bi)P(Bi)"
      ],
      "answer": 0,
      "explain": "P(A∩B)=P(A)P(B) — 0.5 × 0.4 = 0.20.",
      "tip": "Independence multiplies the marginals.",
      "rationale": "Independence multiplies the marginals.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Independence multiplies the marginals."
    },
    {
      "id": 85,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 3 Q13 · bank E",
      "prompt": "Theory §2 application: P(A)=0.5 and P(B)=0.4 are independent. Find P(A∩B).",
      "options": [
        "0.1",
        "0.2",
        "0.5",
        "0.9"
      ],
      "answer": 1,
      "explain": "0.5 × 0.4 = 0.20.",
      "tip": "Independence multiplies the marginals.",
      "rationale": "Independence multiplies the marginals.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Independence multiplies the marginals."
    },
    {
      "id": 86,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q4 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Conditional comparison is correct?",
      "options": [
        "If P(A)>P(B)>0 and P(A∩B)>0, then P(A|B)>P(B|A).",
        "P(A|B)=P(A∩B)×P(B).",
        "P(A∩B)=P(A|B)+P(B).",
        "For a partition, P(A)=ΠP(A|Bi)."
      ],
      "answer": 0,
      "explain": "If P(A)>P(B)>0 and P(A∩B)>0, then P(A|B)>P(B|A). 0.1/0.2 − 0.1/0.5 = 0.5 − 0.2 = 0.3.",
      "tip": "Same numerator; the smaller denominator gives the larger conditional.",
      "rationale": "Same numerator; the smaller denominator gives the larger conditional.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Same numerator; the smaller denominator gives the larger conditional."
    },
    {
      "id": 87,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q4 · bank B",
      "prompt": "Theory §2: If P(A)>P(B)>0 and P(A∩B)>0, then P(A|B)>P(B|A).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "If P(A)>P(B)>0 and P(A∩B)>0, then P(A|B)>P(B|A). 0.1/0.2 − 0.1/0.5 = 0.5 − 0.2 = 0.3.",
      "tip": "Same numerator; the smaller denominator gives the larger conditional.",
      "rationale": "Same numerator; the smaller denominator gives the larger conditional.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Same numerator; the smaller denominator gives the larger conditional."
    },
    {
      "id": 88,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q4 · bank C",
      "prompt": "Theory §2: P(A|B) and P(B|A) are always equal.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "P(A|B) and P(B|A) are always equal. is false; If P(A)>P(B)>0 and P(A∩B)>0, then P(A|B)>P(B|A). 0.1/0.2 − 0.1/0.5 = 0.5 − 0.2 = 0.3.",
      "tip": "Same numerator; the smaller denominator gives the larger conditional.",
      "rationale": "Same numerator; the smaller denominator gives the larger conditional.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Same numerator; the smaller denominator gives the larger conditional."
    },
    {
      "id": 89,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q4 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Conditional comparison?",
      "options": [
        "P(A∩B)=P(A|B)P(B)",
        "P(A|B)=P(A∩B)/P(B)",
        "P(A)=ΣP(A|Bi)P(Bi)",
        "P(B|A)=P(A|B)P(B)/P(A)"
      ],
      "answer": 1,
      "explain": "P(A|B)=P(A∩B)/P(B) — 0.1/0.2 − 0.1/0.5 = 0.5 − 0.2 = 0.3.",
      "tip": "Same numerator; the smaller denominator gives the larger conditional.",
      "rationale": "Same numerator; the smaller denominator gives the larger conditional.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Same numerator; the smaller denominator gives the larger conditional."
    },
    {
      "id": 90,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 2 Q4 · bank E",
      "prompt": "Theory §2 application: P(A∩B)=0.1, P(A)=0.5, P(B)=0.2. Find P(A|B)−P(B|A).",
      "options": [
        "0.1",
        "0.2",
        "0.3",
        "0.5"
      ],
      "answer": 2,
      "explain": "0.1/0.2 − 0.1/0.5 = 0.5 − 0.2 = 0.3.",
      "tip": "Same numerator; the smaller denominator gives the larger conditional.",
      "rationale": "Same numerator; the smaller denominator gives the larger conditional.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Same numerator; the smaller denominator gives the larger conditional."
    },
    {
      "id": 91,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Medical testing is correct?",
      "options": [
        "P(A|B)=P(A∩B)×P(B).",
        "A positive test with low prevalence can still have a small posterior probability of disease.",
        "P(A∩B)=P(A|B)+P(B).",
        "For a partition, P(A)=ΠP(A|Bi)."
      ],
      "answer": 1,
      "explain": "A positive test with low prevalence can still have a small posterior probability of disease. 0.0099/0.0594 ≈ 0.167.",
      "tip": "Low prevalence strongly affects the posterior.",
      "rationale": "Low prevalence strongly affects the posterior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Low prevalence strongly affects the posterior."
    },
    {
      "id": 92,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank B",
      "prompt": "Theory §2: A positive test with low prevalence can still have a small posterior probability of disease.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A positive test with low prevalence can still have a small posterior probability of disease. 0.0099/0.0594 ≈ 0.167.",
      "tip": "Low prevalence strongly affects the posterior.",
      "rationale": "Low prevalence strongly affects the posterior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Low prevalence strongly affects the posterior."
    },
    {
      "id": 93,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank C",
      "prompt": "Theory §2: A 99% sensitive test always gives a 99% posterior probability of disease.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A 99% sensitive test always gives a 99% posterior probability of disease. is false; A positive test with low prevalence can still have a small posterior probability of disease. 0.0099/0.0594 ≈ 0.167.",
      "tip": "Low prevalence strongly affects the posterior.",
      "rationale": "Low prevalence strongly affects the posterior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Low prevalence strongly affects the posterior."
    },
    {
      "id": 94,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Medical testing?",
      "options": [
        "P(A|B)=P(A∩B)/P(B)",
        "P(A∩B)=P(A|B)P(B)",
        "P(D|+)=P(+|D)P(D)/P(+)",
        "P(A)=ΣP(A|Bi)P(Bi)"
      ],
      "answer": 2,
      "explain": "P(D|+)=P(+|D)P(D)/P(+) — 0.0099/0.0594 ≈ 0.167.",
      "tip": "Low prevalence strongly affects the posterior.",
      "rationale": "Low prevalence strongly affects the posterior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Low prevalence strongly affects the posterior."
    },
    {
      "id": 95,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q4 · bank E",
      "prompt": "Theory §2 application: Prevalence 0.01, sensitivity 0.99, false positive 0.05. Approximately what is P(D|+)?",
      "options": [
        "0.01",
        "0.167",
        "0.50",
        "0.99"
      ],
      "answer": 1,
      "explain": "0.0099/0.0594 ≈ 0.167.",
      "tip": "Low prevalence strongly affects the posterior.",
      "rationale": "Low prevalence strongly affects the posterior.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Low prevalence strongly affects the posterior."
    },
    {
      "id": 96,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank A",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which statement about Partition is correct?",
      "options": [
        "P(A|B)=P(A∩B)×P(B).",
        "P(A∩B)=P(A|B)+P(B).",
        "A partition divides S into mutually exclusive and exhaustive events.",
        "For a partition, P(A)=ΠP(A|Bi)."
      ],
      "answer": 2,
      "explain": "A partition divides S into mutually exclusive and exhaustive events. The two cells are disjoint and cover the whole set.",
      "tip": "Partition cells are disjoint and exhaustive.",
      "rationale": "Partition cells are disjoint and exhaustive.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Partition cells are disjoint and exhaustive."
    },
    {
      "id": 97,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank B",
      "prompt": "Theory §2: A partition divides S into mutually exclusive and exhaustive events.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A partition divides S into mutually exclusive and exhaustive events. The two cells are disjoint and cover the whole set.",
      "tip": "Partition cells are disjoint and exhaustive.",
      "rationale": "Partition cells are disjoint and exhaustive.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Partition cells are disjoint and exhaustive."
    },
    {
      "id": 98,
      "type": "tf",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank C",
      "prompt": "Theory §2: A partition may contain overlapping events.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A partition may contain overlapping events. is false; A partition divides S into mutually exclusive and exhaustive events. The two cells are disjoint and cover the whole set.",
      "tip": "Partition cells are disjoint and exhaustive.",
      "rationale": "Partition cells are disjoint and exhaustive.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Partition cells are disjoint and exhaustive."
    },
    {
      "id": 99,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank D",
      "prompt": "In Theory §2 (Conditional probability and Bayes), which expression matches Partition?",
      "options": [
        "P(A|B)=P(A∩B)/P(B)",
        "P(A∩B)=P(A|B)P(B)",
        "P(A)=ΣP(A|Bi)P(Bi)",
        "∪Bi=S, Bi∩Bj=∅"
      ],
      "answer": 3,
      "explain": "∪Bi=S, Bi∩Bj=∅ — The two cells are disjoint and cover the whole set.",
      "tip": "Partition cells are disjoint and exhaustive.",
      "rationale": "Partition cells are disjoint and exhaustive.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Partition cells are disjoint and exhaustive."
    },
    {
      "id": 100,
      "type": "mcq",
      "section": 2,
      "source": "Theory §2 · Conditional probability and Bayes · Probability Theory Notes · Quiz 5 Q3 · bank E",
      "prompt": "Theory §2 application: Which set is a partition of {1,2,3,4}?",
      "options": [
        "{1,2},{2,3}",
        "{1,2},{3,4}",
        "{1},{2}",
        "{1,2,3},{4},{4}"
      ],
      "answer": 1,
      "explain": "The two cells are disjoint and cover the whole set.",
      "tip": "Partition cells are disjoint and exhaustive.",
      "rationale": "Partition cells are disjoint and exhaustive.",
      "reinforce": "Theory §2 · Conditional probability and Bayes: Partition cells are disjoint and exhaustive."
    },
    {
      "id": 101,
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
      "id": 102,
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
      "id": 103,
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
      "id": 104,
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
      "id": 105,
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
      "id": 106,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q7 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about Random variable is correct?",
      "options": [
        "A discrete random variable has a probability density function.",
        "A PMF gives P(X=x) for a continuous random variable.",
        "A valid CDF must be strictly increasing.",
        "A random variable maps each outcome to a real number."
      ],
      "answer": 3,
      "explain": "A random variable maps each outcome to a real number. It assigns a number to each outcome.",
      "tip": "A random variable is a numerical function on outcomes.",
      "rationale": "A random variable is a numerical function on outcomes.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A random variable is a numerical function on outcomes."
    },
    {
      "id": 107,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q7 · bank B",
      "prompt": "Theory §3: A random variable maps each outcome to a real number.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A random variable maps each outcome to a real number. It assigns a number to each outcome.",
      "tip": "A random variable is a numerical function on outcomes.",
      "rationale": "A random variable is a numerical function on outcomes.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A random variable is a numerical function on outcomes."
    },
    {
      "id": 108,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q7 · bank C",
      "prompt": "Theory §3: A random variable is always continuous.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A random variable is always continuous. is false; A random variable maps each outcome to a real number. It assigns a number to each outcome.",
      "tip": "A random variable is a numerical function on outcomes.",
      "rationale": "A random variable is a numerical function on outcomes.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A random variable is a numerical function on outcomes."
    },
    {
      "id": 109,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q7 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches Random variable?",
      "options": [
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)",
        "F(x)=P(X≤x)"
      ],
      "answer": 0,
      "explain": "X:Ω→ℝ — It assigns a number to each outcome.",
      "tip": "A random variable is a numerical function on outcomes.",
      "rationale": "A random variable is a numerical function on outcomes.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A random variable is a numerical function on outcomes."
    },
    {
      "id": 110,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q7 · bank E",
      "prompt": "Theory §3 application: Coin toss: X(H)=1 and X(T)=0. What is X?",
      "options": [
        "An experiment",
        "A random variable",
        "A sample space",
        "A CDF"
      ],
      "answer": 1,
      "explain": "It assigns a number to each outcome.",
      "tip": "A random variable is a numerical function on outcomes.",
      "rationale": "A random variable is a numerical function on outcomes.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A random variable is a numerical function on outcomes."
    },
    {
      "id": 111,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q8 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about Discrete random variable is correct?",
      "options": [
        "A discrete random variable takes finite or countably many values.",
        "A random variable is always continuous.",
        "A PMF gives P(X=x) for a continuous random variable.",
        "A valid CDF must be strictly increasing."
      ],
      "answer": 0,
      "explain": "A discrete random variable takes finite or countably many values. It takes only 0, 1, 2 or 3.",
      "tip": "Discrete variables use PMFs; continuous variables use PDFs.",
      "rationale": "Discrete variables use PMFs; continuous variables use PDFs.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Discrete variables use PMFs; continuous variables use PDFs."
    },
    {
      "id": 112,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q8 · bank B",
      "prompt": "Theory §3: A discrete random variable takes finite or countably many values.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A discrete random variable takes finite or countably many values. It takes only 0, 1, 2 or 3.",
      "tip": "Discrete variables use PMFs; continuous variables use PDFs.",
      "rationale": "Discrete variables use PMFs; continuous variables use PDFs.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Discrete variables use PMFs; continuous variables use PDFs."
    },
    {
      "id": 113,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q8 · bank C",
      "prompt": "Theory §3: A discrete random variable has a probability density function.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A discrete random variable has a probability density function. is false; A discrete random variable takes finite or countably many values. It takes only 0, 1, 2 or 3.",
      "tip": "Discrete variables use PMFs; continuous variables use PDFs.",
      "rationale": "Discrete variables use PMFs; continuous variables use PDFs.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Discrete variables use PMFs; continuous variables use PDFs."
    },
    {
      "id": 114,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q8 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches Discrete random variable?",
      "options": [
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)",
        "F(x)=P(X≤x)"
      ],
      "answer": 1,
      "explain": "X∈{x1,x2,…} — It takes only 0, 1, 2 or 3.",
      "tip": "Discrete variables use PMFs; continuous variables use PDFs.",
      "rationale": "Discrete variables use PMFs; continuous variables use PDFs.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Discrete variables use PMFs; continuous variables use PDFs."
    },
    {
      "id": 115,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q8 · bank E",
      "prompt": "Theory §3 application: Which quantity is discrete?",
      "options": [
        "Height",
        "Rainfall",
        "Number of heads in 3 tosses",
        "Lifetime"
      ],
      "answer": 2,
      "explain": "It takes only 0, 1, 2 or 3.",
      "tip": "Discrete variables use PMFs; continuous variables use PDFs.",
      "rationale": "Discrete variables use PMFs; continuous variables use PDFs.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Discrete variables use PMFs; continuous variables use PDFs."
    },
    {
      "id": 116,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q1 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about PMF is correct?",
      "options": [
        "A random variable is always continuous.",
        "A PMF gives P(X=x) for a discrete random variable.",
        "A discrete random variable has a probability density function.",
        "A valid CDF must be strictly increasing."
      ],
      "answer": 1,
      "explain": "A PMF gives P(X=x) for a discrete random variable. Read the PMF value directly.",
      "tip": "PMF values are point probabilities and sum to 1.",
      "rationale": "PMF values are point probabilities and sum to 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: PMF values are point probabilities and sum to 1."
    },
    {
      "id": 117,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q1 · bank B",
      "prompt": "Theory §3: A PMF gives P(X=x) for a discrete random variable.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A PMF gives P(X=x) for a discrete random variable. Read the PMF value directly.",
      "tip": "PMF values are point probabilities and sum to 1.",
      "rationale": "PMF values are point probabilities and sum to 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: PMF values are point probabilities and sum to 1."
    },
    {
      "id": 118,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q1 · bank C",
      "prompt": "Theory §3: A PMF gives P(X=x) for a continuous random variable.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A PMF gives P(X=x) for a continuous random variable. is false; A PMF gives P(X=x) for a discrete random variable. Read the PMF value directly.",
      "tip": "PMF values are point probabilities and sum to 1.",
      "rationale": "PMF values are point probabilities and sum to 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: PMF values are point probabilities and sum to 1."
    },
    {
      "id": 119,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q1 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches PMF?",
      "options": [
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)",
        "F(x)=P(X≤x)"
      ],
      "answer": 2,
      "explain": "p(x)=P(X=x) — Read the PMF value directly.",
      "tip": "PMF values are point probabilities and sum to 1.",
      "rationale": "PMF values are point probabilities and sum to 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: PMF values are point probabilities and sum to 1."
    },
    {
      "id": 120,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q1 · bank E",
      "prompt": "Theory §3 application: p(0)=0.2, p(1)=0.5, p(2)=0.3. What is p(1)?",
      "options": [
        "0.2",
        "0.3",
        "0.5",
        "1.0"
      ],
      "answer": 2,
      "explain": "Read the PMF value directly.",
      "tip": "PMF values are point probabilities and sum to 1.",
      "rationale": "PMF values are point probabilities and sum to 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: PMF values are point probabilities and sum to 1."
    },
    {
      "id": 121,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q14 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about CDF is correct?",
      "options": [
        "A random variable is always continuous.",
        "A discrete random variable has a probability density function.",
        "F(x)=P(X≤x) is non-decreasing, right-continuous, with limits 0 and 1.",
        "A PMF gives P(X=x) for a continuous random variable."
      ],
      "answer": 2,
      "explain": "F(x)=P(X≤x) is non-decreasing, right-continuous, with limits 0 and 1. F(1)=p(0)+p(1)=0.7.",
      "tip": "A CDF accumulates probability up to x.",
      "rationale": "A CDF accumulates probability up to x.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A CDF accumulates probability up to x."
    },
    {
      "id": 122,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q14 · bank B",
      "prompt": "Theory §3: F(x)=P(X≤x) is non-decreasing, right-continuous, with limits 0 and 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "F(x)=P(X≤x) is non-decreasing, right-continuous, with limits 0 and 1. F(1)=p(0)+p(1)=0.7.",
      "tip": "A CDF accumulates probability up to x.",
      "rationale": "A CDF accumulates probability up to x.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A CDF accumulates probability up to x."
    },
    {
      "id": 123,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q14 · bank C",
      "prompt": "Theory §3: A valid CDF must be strictly increasing.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A valid CDF must be strictly increasing. is false; F(x)=P(X≤x) is non-decreasing, right-continuous, with limits 0 and 1. F(1)=p(0)+p(1)=0.7.",
      "tip": "A CDF accumulates probability up to x.",
      "rationale": "A CDF accumulates probability up to x.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A CDF accumulates probability up to x."
    },
    {
      "id": 124,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q14 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches CDF?",
      "options": [
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)",
        "F(x)=P(X≤x)"
      ],
      "answer": 3,
      "explain": "F(x)=P(X≤x) — F(1)=p(0)+p(1)=0.7.",
      "tip": "A CDF accumulates probability up to x.",
      "rationale": "A CDF accumulates probability up to x.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A CDF accumulates probability up to x."
    },
    {
      "id": 125,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q14 · bank E",
      "prompt": "Theory §3 application: For p(0)=0.2, p(1)=0.5, p(2)=0.3, what is F(1)?",
      "options": [
        "0.2",
        "0.5",
        "0.7",
        "1.0"
      ],
      "answer": 2,
      "explain": "F(1)=p(0)+p(1)=0.7.",
      "tip": "A CDF accumulates probability up to x.",
      "rationale": "A CDF accumulates probability up to x.",
      "reinforce": "Theory §3 · Random variables and distribution functions: A CDF accumulates probability up to x."
    },
    {
      "id": 126,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q8 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about Continuous point probability is correct?",
      "options": [
        "A random variable is always continuous.",
        "A discrete random variable has a probability density function.",
        "A PMF gives P(X=x) for a continuous random variable.",
        "For a continuous random variable, P(X=x)=0 for every x."
      ],
      "answer": 3,
      "explain": "For a continuous random variable, P(X=x)=0 for every x. A single point has zero interval width.",
      "tip": "Continuous probabilities come from intervals, not points.",
      "rationale": "Continuous probabilities come from intervals, not points.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Continuous probabilities come from intervals, not points."
    },
    {
      "id": 127,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q8 · bank B",
      "prompt": "Theory §3: For a continuous random variable, P(X=x)=0 for every x.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For a continuous random variable, P(X=x)=0 for every x. A single point has zero interval width.",
      "tip": "Continuous probabilities come from intervals, not points.",
      "rationale": "Continuous probabilities come from intervals, not points.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Continuous probabilities come from intervals, not points."
    },
    {
      "id": 128,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q8 · bank C",
      "prompt": "Theory §3: For a continuous random variable, P(X=x)=f(x).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For a continuous random variable, P(X=x)=f(x). is false; For a continuous random variable, P(X=x)=0 for every x. A single point has zero interval width.",
      "tip": "Continuous probabilities come from intervals, not points.",
      "rationale": "Continuous probabilities come from intervals, not points.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Continuous probabilities come from intervals, not points."
    },
    {
      "id": 129,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q8 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches Continuous point probability?",
      "options": [
        "P(X=x)=0",
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)"
      ],
      "answer": 0,
      "explain": "P(X=x)=0 — A single point has zero interval width.",
      "tip": "Continuous probabilities come from intervals, not points.",
      "rationale": "Continuous probabilities come from intervals, not points.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Continuous probabilities come from intervals, not points."
    },
    {
      "id": 130,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 3 Q8 · bank E",
      "prompt": "Theory §3 application: X~Uniform(0,1). What is P(X=0.5)?",
      "options": [
        "0",
        "0.5",
        "1",
        "Undefined"
      ],
      "answer": 0,
      "explain": "A single point has zero interval width.",
      "tip": "Continuous probabilities come from intervals, not points.",
      "rationale": "Continuous probabilities come from intervals, not points.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Continuous probabilities come from intervals, not points."
    },
    {
      "id": 131,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q9 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about PDF normalisation is correct?",
      "options": [
        "A probability density integrates to 1 over its support.",
        "A random variable is always continuous.",
        "A discrete random variable has a probability density function.",
        "A PMF gives P(X=x) for a continuous random variable."
      ],
      "answer": 0,
      "explain": "A probability density integrates to 1 over its support. 1/(0.5−0) = 2.",
      "tip": "Density height can exceed 1; total area equals 1.",
      "rationale": "Density height can exceed 1; total area equals 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Density height can exceed 1; total area equals 1."
    },
    {
      "id": 132,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q9 · bank B",
      "prompt": "Theory §3: A probability density integrates to 1 over its support.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A probability density integrates to 1 over its support. 1/(0.5−0) = 2.",
      "tip": "Density height can exceed 1; total area equals 1.",
      "rationale": "Density height can exceed 1; total area equals 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Density height can exceed 1; total area equals 1."
    },
    {
      "id": 133,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q9 · bank C",
      "prompt": "Theory §3: A probability density must never exceed 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A probability density must never exceed 1. is false; A probability density integrates to 1 over its support. 1/(0.5−0) = 2.",
      "tip": "Density height can exceed 1; total area equals 1.",
      "rationale": "Density height can exceed 1; total area equals 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Density height can exceed 1; total area equals 1."
    },
    {
      "id": 134,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q9 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches PDF normalisation?",
      "options": [
        "X:Ω→ℝ",
        "∫f(x)dx=1",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)"
      ],
      "answer": 1,
      "explain": "∫f(x)dx=1 — 1/(0.5−0) = 2.",
      "tip": "Density height can exceed 1; total area equals 1.",
      "rationale": "Density height can exceed 1; total area equals 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Density height can exceed 1; total area equals 1."
    },
    {
      "id": 135,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 2 Q9 · bank E",
      "prompt": "Theory §3 application: What is the density height for Uniform(0,0.5)?",
      "options": [
        "0.5",
        "1",
        "2",
        "4"
      ],
      "answer": 2,
      "explain": "1/(0.5−0) = 2.",
      "tip": "Density height can exceed 1; total area equals 1.",
      "rationale": "Density height can exceed 1; total area equals 1.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Density height can exceed 1; total area equals 1."
    },
    {
      "id": 136,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 5 Q13 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about Interval probability is correct?",
      "options": [
        "A random variable is always continuous.",
        "P(a<X≤b)=F(b)−F(a).",
        "A discrete random variable has a probability density function.",
        "A PMF gives P(X=x) for a continuous random variable."
      ],
      "answer": 1,
      "explain": "P(a<X≤b)=F(b)−F(a). 0.8 − 0.3 = 0.5.",
      "tip": "Subtract CDF values to get an interval probability.",
      "rationale": "Subtract CDF values to get an interval probability.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Subtract CDF values to get an interval probability."
    },
    {
      "id": 137,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 5 Q13 · bank B",
      "prompt": "Theory §3: P(a<X≤b)=F(b)−F(a).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(a<X≤b)=F(b)−F(a). 0.8 − 0.3 = 0.5.",
      "tip": "Subtract CDF values to get an interval probability.",
      "rationale": "Subtract CDF values to get an interval probability.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Subtract CDF values to get an interval probability."
    },
    {
      "id": 138,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 5 Q13 · bank C",
      "prompt": "Theory §3: P(a<X≤b)=F(b)+F(a).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "P(a<X≤b)=F(b)+F(a). is false; P(a<X≤b)=F(b)−F(a). 0.8 − 0.3 = 0.5.",
      "tip": "Subtract CDF values to get an interval probability.",
      "rationale": "Subtract CDF values to get an interval probability.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Subtract CDF values to get an interval probability."
    },
    {
      "id": 139,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 5 Q13 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches Interval probability?",
      "options": [
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "P(a<X≤b)=F(b)−F(a)",
        "p(x)=P(X=x)"
      ],
      "answer": 2,
      "explain": "P(a<X≤b)=F(b)−F(a) — 0.8 − 0.3 = 0.5.",
      "tip": "Subtract CDF values to get an interval probability.",
      "rationale": "Subtract CDF values to get an interval probability.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Subtract CDF values to get an interval probability."
    },
    {
      "id": 140,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random Variable notes · Quiz 5 Q13 · bank E",
      "prompt": "Theory §3 application: F(4)=0.8 and F(2)=0.3. Find P(2<X≤4).",
      "options": [
        "0.3",
        "0.5",
        "0.8",
        "1.1"
      ],
      "answer": 1,
      "explain": "0.8 − 0.3 = 0.5.",
      "tip": "Subtract CDF values to get an interval probability.",
      "rationale": "Subtract CDF values to get an interval probability.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Subtract CDF values to get an interval probability."
    },
    {
      "id": 141,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample.pdf · Lab 9 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about Inverse-CDF sampling is correct?",
      "options": [
        "A random variable is always continuous.",
        "A discrete random variable has a probability density function.",
        "Draw U~Uniform(0,1) and solve U=F(X) for X.",
        "A PMF gives P(X=x) for a continuous random variable."
      ],
      "answer": 2,
      "explain": "Draw U~Uniform(0,1) and solve U=F(X) for X. Invert U=1−e^(−2X).",
      "tip": "Inverse transformation solves U=F(X).",
      "rationale": "Inverse transformation solves U=F(X).",
      "reinforce": "Theory §3 · Random variables and distribution functions: Inverse transformation solves U=F(X)."
    },
    {
      "id": 142,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample.pdf · Lab 9 · bank B",
      "prompt": "Theory §3: Draw U~Uniform(0,1) and solve U=F(X) for X.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Draw U~Uniform(0,1) and solve U=F(X) for X. Invert U=1−e^(−2X).",
      "tip": "Inverse transformation solves U=F(X).",
      "rationale": "Inverse transformation solves U=F(X).",
      "reinforce": "Theory §3 · Random variables and distribution functions: Inverse transformation solves U=F(X)."
    },
    {
      "id": 143,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample.pdf · Lab 9 · bank C",
      "prompt": "Theory §3: Draw U~Uniform(0,1) and set X=U without using F.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Draw U~Uniform(0,1) and set X=U without using F. is false; Draw U~Uniform(0,1) and solve U=F(X) for X. Invert U=1−e^(−2X).",
      "tip": "Inverse transformation solves U=F(X).",
      "rationale": "Inverse transformation solves U=F(X).",
      "reinforce": "Theory §3 · Random variables and distribution functions: Inverse transformation solves U=F(X)."
    },
    {
      "id": 144,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample.pdf · Lab 9 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches Inverse-CDF sampling?",
      "options": [
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)",
        "X=F⁻¹(U)"
      ],
      "answer": 3,
      "explain": "X=F⁻¹(U) — Invert U=1−e^(−2X).",
      "tip": "Inverse transformation solves U=F(X).",
      "rationale": "Inverse transformation solves U=F(X).",
      "reinforce": "Theory §3 · Random variables and distribution functions: Inverse transformation solves U=F(X)."
    },
    {
      "id": 145,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample.pdf · Lab 9 · bank E",
      "prompt": "Theory §3 application: For F(x)=1−e^(−2x), which expression gives the generated X?",
      "options": [
        "−ln(1−U)/2",
        "−2ln(1−U)",
        "1−e^(−2U)",
        "e^(−2U)"
      ],
      "answer": 0,
      "explain": "Invert U=1−e^(−2X).",
      "tip": "Inverse transformation solves U=F(X).",
      "rationale": "Inverse transformation solves U=F(X).",
      "reinforce": "Theory §3 · Random variables and distribution functions: Inverse transformation solves U=F(X)."
    },
    {
      "id": 146,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample (1).pdf · Lab 10 · bank A",
      "prompt": "In Theory §3 (Random variables and distribution functions), which statement about Discrete inverse CDF is correct?",
      "options": [
        "A random variable is always continuous.",
        "A discrete random variable has a probability density function.",
        "A PMF gives P(X=x) for a continuous random variable.",
        "Compare U with cumulative probability cut-points to choose a support value."
      ],
      "answer": 3,
      "explain": "Compare U with cumulative probability cut-points to choose a support value. 0.2 < 0.65 ≤ 0.7, so X=2.",
      "tip": "Use cumulative cut-points for discrete sampling.",
      "rationale": "Use cumulative cut-points for discrete sampling.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Use cumulative cut-points for discrete sampling."
    },
    {
      "id": 147,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample (1).pdf · Lab 10 · bank B",
      "prompt": "Theory §3: Compare U with cumulative probability cut-points to choose a support value.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Compare U with cumulative probability cut-points to choose a support value. 0.2 < 0.65 ≤ 0.7, so X=2.",
      "tip": "Use cumulative cut-points for discrete sampling.",
      "rationale": "Use cumulative cut-points for discrete sampling.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Use cumulative cut-points for discrete sampling."
    },
    {
      "id": 148,
      "type": "tf",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample (1).pdf · Lab 10 · bank C",
      "prompt": "Theory §3: For a discrete distribution, always choose the largest support value.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For a discrete distribution, always choose the largest support value. is false; Compare U with cumulative probability cut-points to choose a support value. 0.2 < 0.65 ≤ 0.7, so X=2.",
      "tip": "Use cumulative cut-points for discrete sampling.",
      "rationale": "Use cumulative cut-points for discrete sampling.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Use cumulative cut-points for discrete sampling."
    },
    {
      "id": 149,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample (1).pdf · Lab 10 · bank D",
      "prompt": "In Theory §3 (Random variables and distribution functions), which expression matches Discrete inverse CDF?",
      "options": [
        "choose xi where F(x{i−1})<U≤F(xi)",
        "X:Ω→ℝ",
        "X∈{x1,x2,…}",
        "p(x)=P(X=x)"
      ],
      "answer": 0,
      "explain": "choose xi where F(x{i−1})<U≤F(xi) — 0.2 < 0.65 ≤ 0.7, so X=2.",
      "tip": "Use cumulative cut-points for discrete sampling.",
      "rationale": "Use cumulative cut-points for discrete sampling.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Use cumulative cut-points for discrete sampling."
    },
    {
      "id": 150,
      "type": "mcq",
      "section": 3,
      "source": "Theory §3 · Random variables and distribution functions · Random_sample (1).pdf · Lab 10 · bank E",
      "prompt": "Theory §3 application: X={1,2,3}, CDF={0.2,0.7,1.0}, U=0.65. Which X is generated?",
      "options": [
        "1",
        "2",
        "3",
        "Cannot determine"
      ],
      "answer": 1,
      "explain": "0.2 < 0.65 ≤ 0.7, so X=2.",
      "tip": "Use cumulative cut-points for discrete sampling.",
      "rationale": "Use cumulative cut-points for discrete sampling.",
      "reinforce": "Theory §3 · Random variables and distribution functions: Use cumulative cut-points for discrete sampling."
    },
    {
      "id": 151,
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
      "id": 152,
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
      "id": 153,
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
      "id": 154,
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
      "id": 155,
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
      "id": 156,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Continuous_distribution.pdf · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Uniform density is correct?",
      "options": [
        "On [a,b], the uniform density is 1/(b−a).",
        "Inside [a,b], F(x)=1/(b−a).",
        "E[X]=b−a for Uniform(a,b).",
        "Var(X)=(b−a)/12 for Uniform(a,b)."
      ],
      "answer": 0,
      "explain": "On [a,b], the uniform density is 1/(b−a). 1/(8−2) = 1/6.",
      "tip": "Rectangle area = height × width = 1.",
      "rationale": "Rectangle area = height × width = 1.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Rectangle area = height × width = 1."
    },
    {
      "id": 157,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Continuous_distribution.pdf · bank B",
      "prompt": "Theory §4: On [a,b], the uniform density is 1/(b−a).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "On [a,b], the uniform density is 1/(b−a). 1/(8−2) = 1/6.",
      "tip": "Rectangle area = height × width = 1.",
      "rationale": "Rectangle area = height × width = 1.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Rectangle area = height × width = 1."
    },
    {
      "id": 158,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Continuous_distribution.pdf · bank C",
      "prompt": "Theory §4: On [a,b], the uniform density is b−a.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "On [a,b], the uniform density is b−a. is false; On [a,b], the uniform density is 1/(b−a). 1/(8−2) = 1/6.",
      "tip": "Rectangle area = height × width = 1.",
      "rationale": "Rectangle area = height × width = 1.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Rectangle area = height × width = 1."
    },
    {
      "id": 159,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Continuous_distribution.pdf · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Uniform density?",
      "options": [
        "F(x)=(x−a)/(b−a)",
        "f(x)=1/(b−a)",
        "E[X]=(a+b)/2",
        "Var(X)=(b−a)²/12"
      ],
      "answer": 1,
      "explain": "f(x)=1/(b−a) — 1/(8−2) = 1/6.",
      "tip": "Rectangle area = height × width = 1.",
      "rationale": "Rectangle area = height × width = 1.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Rectangle area = height × width = 1."
    },
    {
      "id": 160,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Continuous_distribution.pdf · bank E",
      "prompt": "Theory §4 application: What is the density height for Uniform(2,8)?",
      "options": [
        "1/8",
        "1/6",
        "1/4",
        "6"
      ],
      "answer": 1,
      "explain": "1/(8−2) = 1/6.",
      "tip": "Rectangle area = height × width = 1.",
      "rationale": "Rectangle area = height × width = 1.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Rectangle area = height × width = 1."
    },
    {
      "id": 161,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Uniform CDF is correct?",
      "options": [
        "On [a,b], the uniform density is b−a.",
        "Inside [a,b], F(x)=(x−a)/(b−a).",
        "E[X]=b−a for Uniform(a,b).",
        "Var(X)=(b−a)/12 for Uniform(a,b)."
      ],
      "answer": 1,
      "explain": "Inside [a,b], F(x)=(x−a)/(b−a). 7/10 = 0.7.",
      "tip": "The uniform CDF is linear on the support.",
      "rationale": "The uniform CDF is linear on the support.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform CDF is linear on the support."
    },
    {
      "id": 162,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank B",
      "prompt": "Theory §4: Inside [a,b], F(x)=(x−a)/(b−a).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Inside [a,b], F(x)=(x−a)/(b−a). 7/10 = 0.7.",
      "tip": "The uniform CDF is linear on the support.",
      "rationale": "The uniform CDF is linear on the support.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform CDF is linear on the support."
    },
    {
      "id": 163,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank C",
      "prompt": "Theory §4: Inside [a,b], F(x)=1/(b−a).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Inside [a,b], F(x)=1/(b−a). is false; Inside [a,b], F(x)=(x−a)/(b−a). 7/10 = 0.7.",
      "tip": "The uniform CDF is linear on the support.",
      "rationale": "The uniform CDF is linear on the support.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform CDF is linear on the support."
    },
    {
      "id": 164,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Uniform CDF?",
      "options": [
        "f(x)=1/(b−a)",
        "E[X]=(a+b)/2",
        "F(x)=(x−a)/(b−a)",
        "Var(X)=(b−a)²/12"
      ],
      "answer": 2,
      "explain": "F(x)=(x−a)/(b−a) — 7/10 = 0.7.",
      "tip": "The uniform CDF is linear on the support.",
      "rationale": "The uniform CDF is linear on the support.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform CDF is linear on the support."
    },
    {
      "id": 165,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank E",
      "prompt": "Theory §4 application: For Uniform(0,10), what is F(7)?",
      "options": [
        "0.07",
        "0.30",
        "0.70",
        "1.00"
      ],
      "answer": 2,
      "explain": "7/10 = 0.7.",
      "tip": "The uniform CDF is linear on the support.",
      "rationale": "The uniform CDF is linear on the support.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform CDF is linear on the support."
    },
    {
      "id": 166,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Uniform mean is correct?",
      "options": [
        "On [a,b], the uniform density is b−a.",
        "Inside [a,b], F(x)=1/(b−a).",
        "E[X]=(a+b)/2 for Uniform(a,b).",
        "Var(X)=(b−a)/12 for Uniform(a,b)."
      ],
      "answer": 2,
      "explain": "E[X]=(a+b)/2 for Uniform(a,b). (2+10)/2 = 6.",
      "tip": "The uniform mean is the midpoint.",
      "rationale": "The uniform mean is the midpoint.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform mean is the midpoint."
    },
    {
      "id": 167,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank B",
      "prompt": "Theory §4: E[X]=(a+b)/2 for Uniform(a,b).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "E[X]=(a+b)/2 for Uniform(a,b). (2+10)/2 = 6.",
      "tip": "The uniform mean is the midpoint.",
      "rationale": "The uniform mean is the midpoint.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform mean is the midpoint."
    },
    {
      "id": 168,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank C",
      "prompt": "Theory §4: E[X]=b−a for Uniform(a,b).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "E[X]=b−a for Uniform(a,b). is false; E[X]=(a+b)/2 for Uniform(a,b). (2+10)/2 = 6.",
      "tip": "The uniform mean is the midpoint.",
      "rationale": "The uniform mean is the midpoint.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform mean is the midpoint."
    },
    {
      "id": 169,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Uniform mean?",
      "options": [
        "f(x)=1/(b−a)",
        "F(x)=(x−a)/(b−a)",
        "Var(X)=(b−a)²/12",
        "E[X]=(a+b)/2"
      ],
      "answer": 3,
      "explain": "E[X]=(a+b)/2 — (2+10)/2 = 6.",
      "tip": "The uniform mean is the midpoint.",
      "rationale": "The uniform mean is the midpoint.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform mean is the midpoint."
    },
    {
      "id": 170,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank E",
      "prompt": "Theory §4 application: For Uniform(2,10), what is E[X]?",
      "options": [
        "4",
        "5",
        "6",
        "8"
      ],
      "answer": 2,
      "explain": "(2+10)/2 = 6.",
      "tip": "The uniform mean is the midpoint.",
      "rationale": "The uniform mean is the midpoint.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: The uniform mean is the midpoint."
    },
    {
      "id": 171,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Uniform variance is correct?",
      "options": [
        "On [a,b], the uniform density is b−a.",
        "Inside [a,b], F(x)=1/(b−a).",
        "E[X]=b−a for Uniform(a,b).",
        "Var(X)=(b−a)²/12 for Uniform(a,b)."
      ],
      "answer": 3,
      "explain": "Var(X)=(b−a)²/12 for Uniform(a,b). 36/12 = 3.",
      "tip": "Uniform variance is squared width divided by 12.",
      "rationale": "Uniform variance is squared width divided by 12.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Uniform variance is squared width divided by 12."
    },
    {
      "id": 172,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank B",
      "prompt": "Theory §4: Var(X)=(b−a)²/12 for Uniform(a,b).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Var(X)=(b−a)²/12 for Uniform(a,b). 36/12 = 3.",
      "tip": "Uniform variance is squared width divided by 12.",
      "rationale": "Uniform variance is squared width divided by 12.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Uniform variance is squared width divided by 12."
    },
    {
      "id": 173,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank C",
      "prompt": "Theory §4: Var(X)=(b−a)/12 for Uniform(a,b).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Var(X)=(b−a)/12 for Uniform(a,b). is false; Var(X)=(b−a)²/12 for Uniform(a,b). 36/12 = 3.",
      "tip": "Uniform variance is squared width divided by 12.",
      "rationale": "Uniform variance is squared width divided by 12.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Uniform variance is squared width divided by 12."
    },
    {
      "id": 174,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Uniform variance?",
      "options": [
        "Var(X)=(b−a)²/12",
        "f(x)=1/(b−a)",
        "F(x)=(x−a)/(b−a)",
        "E[X]=(a+b)/2"
      ],
      "answer": 0,
      "explain": "Var(X)=(b−a)²/12 — 36/12 = 3.",
      "tip": "Uniform variance is squared width divided by 12.",
      "rationale": "Uniform variance is squared width divided by 12.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Uniform variance is squared width divided by 12."
    },
    {
      "id": 175,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank E",
      "prompt": "Theory §4 application: For Uniform(0,6), what is Var(X)?",
      "options": [
        "1",
        "2",
        "3",
        "6"
      ],
      "answer": 2,
      "explain": "36/12 = 3.",
      "tip": "Uniform variance is squared width divided by 12.",
      "rationale": "Uniform variance is squared width divided by 12.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Uniform variance is squared width divided by 12."
    },
    {
      "id": 176,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Exponential CDF is correct?",
      "options": [
        "For rate λ, F(x)=1−e^(−λx) for x≥0.",
        "On [a,b], the uniform density is b−a.",
        "Inside [a,b], F(x)=1/(b−a).",
        "E[X]=b−a for Uniform(a,b)."
      ],
      "answer": 0,
      "explain": "For rate λ, F(x)=1−e^(−λx) for x≥0. 1−e^(−1) ≈ 0.632.",
      "tip": "Exponential CDF is 1 minus the survival function.",
      "rationale": "Exponential CDF is 1 minus the survival function.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Exponential CDF is 1 minus the survival function."
    },
    {
      "id": 177,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank B",
      "prompt": "Theory §4: For rate λ, F(x)=1−e^(−λx) for x≥0.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For rate λ, F(x)=1−e^(−λx) for x≥0. 1−e^(−1) ≈ 0.632.",
      "tip": "Exponential CDF is 1 minus the survival function.",
      "rationale": "Exponential CDF is 1 minus the survival function.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Exponential CDF is 1 minus the survival function."
    },
    {
      "id": 178,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank C",
      "prompt": "Theory §4: For rate λ, F(x)=e^(−λx) for x≥0.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For rate λ, F(x)=e^(−λx) for x≥0. is false; For rate λ, F(x)=1−e^(−λx) for x≥0. 1−e^(−1) ≈ 0.632.",
      "tip": "Exponential CDF is 1 minus the survival function.",
      "rationale": "Exponential CDF is 1 minus the survival function.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Exponential CDF is 1 minus the survival function."
    },
    {
      "id": 179,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Exponential CDF?",
      "options": [
        "f(x)=1/(b−a)",
        "F(x)=1−e^(−λx)",
        "F(x)=(x−a)/(b−a)",
        "E[X]=(a+b)/2"
      ],
      "answer": 1,
      "explain": "F(x)=1−e^(−λx) — 1−e^(−1) ≈ 0.632.",
      "tip": "Exponential CDF is 1 minus the survival function.",
      "rationale": "Exponential CDF is 1 minus the survival function.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Exponential CDF is 1 minus the survival function."
    },
    {
      "id": 180,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank E",
      "prompt": "Theory §4 application: For λ=0.5, what is F(2)?",
      "options": [
        "0.368",
        "0.500",
        "0.632",
        "0.865"
      ],
      "answer": 2,
      "explain": "1−e^(−1) ≈ 0.632.",
      "tip": "Exponential CDF is 1 minus the survival function.",
      "rationale": "Exponential CDF is 1 minus the survival function.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Exponential CDF is 1 minus the survival function."
    },
    {
      "id": 181,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Exponential survival is correct?",
      "options": [
        "On [a,b], the uniform density is b−a.",
        "P(X>x)=e^(−λx) for an exponential variable.",
        "Inside [a,b], F(x)=1/(b−a).",
        "E[X]=b−a for Uniform(a,b)."
      ],
      "answer": 1,
      "explain": "P(X>x)=e^(−λx) for an exponential variable. e^(−1) ≈ 0.368.",
      "tip": "Survival is the complement of the CDF.",
      "rationale": "Survival is the complement of the CDF.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Survival is the complement of the CDF."
    },
    {
      "id": 182,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank B",
      "prompt": "Theory §4: P(X>x)=e^(−λx) for an exponential variable.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(X>x)=e^(−λx) for an exponential variable. e^(−1) ≈ 0.368.",
      "tip": "Survival is the complement of the CDF.",
      "rationale": "Survival is the complement of the CDF.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Survival is the complement of the CDF."
    },
    {
      "id": 183,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank C",
      "prompt": "Theory §4: P(X>x)=1−e^(−λx) for an exponential variable.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "P(X>x)=1−e^(−λx) for an exponential variable. is false; P(X>x)=e^(−λx) for an exponential variable. e^(−1) ≈ 0.368.",
      "tip": "Survival is the complement of the CDF.",
      "rationale": "Survival is the complement of the CDF.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Survival is the complement of the CDF."
    },
    {
      "id": 184,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Exponential survival?",
      "options": [
        "f(x)=1/(b−a)",
        "F(x)=(x−a)/(b−a)",
        "P(X>x)=e^(−λx)",
        "E[X]=(a+b)/2"
      ],
      "answer": 2,
      "explain": "P(X>x)=e^(−λx) — e^(−1) ≈ 0.368.",
      "tip": "Survival is the complement of the CDF.",
      "rationale": "Survival is the complement of the CDF.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Survival is the complement of the CDF."
    },
    {
      "id": 185,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab8.ipynb · bank E",
      "prompt": "Theory §4 application: For λ=1, what is P(X>1)?",
      "options": [
        "0",
        "0.368",
        "0.632",
        "1"
      ],
      "answer": 1,
      "explain": "e^(−1) ≈ 0.368.",
      "tip": "Survival is the complement of the CDF.",
      "rationale": "Survival is the complement of the CDF.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Survival is the complement of the CDF."
    },
    {
      "id": 186,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Normal mean is correct?",
      "options": [
        "On [a,b], the uniform density is b−a.",
        "Inside [a,b], F(x)=1/(b−a).",
        "For N(μ,σ²), E[X]=μ.",
        "E[X]=b−a for Uniform(a,b)."
      ],
      "answer": 2,
      "explain": "For N(μ,σ²), E[X]=μ. μ=10.",
      "tip": "Normal mean is μ; variance is σ².",
      "rationale": "Normal mean is μ; variance is σ².",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Normal mean is μ; variance is σ²."
    },
    {
      "id": 187,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank B",
      "prompt": "Theory §4: For N(μ,σ²), E[X]=μ.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For N(μ,σ²), E[X]=μ. μ=10.",
      "tip": "Normal mean is μ; variance is σ².",
      "rationale": "Normal mean is μ; variance is σ².",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Normal mean is μ; variance is σ²."
    },
    {
      "id": 188,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank C",
      "prompt": "Theory §4: For N(μ,σ²), E[X]=σ².",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For N(μ,σ²), E[X]=σ². is false; For N(μ,σ²), E[X]=μ. μ=10.",
      "tip": "Normal mean is μ; variance is σ².",
      "rationale": "Normal mean is μ; variance is σ².",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Normal mean is μ; variance is σ²."
    },
    {
      "id": 189,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Normal mean?",
      "options": [
        "f(x)=1/(b−a)",
        "F(x)=(x−a)/(b−a)",
        "E[X]=(a+b)/2",
        "E[X]=μ"
      ],
      "answer": 3,
      "explain": "E[X]=μ — μ=10.",
      "tip": "Normal mean is μ; variance is σ².",
      "rationale": "Normal mean is μ; variance is σ².",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Normal mean is μ; variance is σ²."
    },
    {
      "id": 190,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank E",
      "prompt": "Theory §4 application: For N(10,400), what is E[X]?",
      "options": [
        "10",
        "20",
        "200",
        "400"
      ],
      "answer": 0,
      "explain": "μ=10.",
      "tip": "Normal mean is μ; variance is σ².",
      "rationale": "Normal mean is μ; variance is σ².",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Normal mean is μ; variance is σ²."
    },
    {
      "id": 191,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Variance identity is correct?",
      "options": [
        "On [a,b], the uniform density is b−a.",
        "Inside [a,b], F(x)=1/(b−a).",
        "E[X]=b−a for Uniform(a,b).",
        "Var(X)=E[X²]−E[X]²."
      ],
      "answer": 3,
      "explain": "Var(X)=E[X²]−E[X]². 20−16 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Variance is mean square minus square of mean."
    },
    {
      "id": 192,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank B",
      "prompt": "Theory §4: Var(X)=E[X²]−E[X]².",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Var(X)=E[X²]−E[X]². 20−16 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Variance is mean square minus square of mean."
    },
    {
      "id": 193,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank C",
      "prompt": "Theory §4: Var(X)=E[X²]+E[X]².",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Var(X)=E[X²]+E[X]². is false; Var(X)=E[X²]−E[X]². 20−16 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Variance is mean square minus square of mean."
    },
    {
      "id": 194,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Variance identity?",
      "options": [
        "Var(X)=E[X²]−E[X]²",
        "f(x)=1/(b−a)",
        "F(x)=(x−a)/(b−a)",
        "E[X]=(a+b)/2"
      ],
      "answer": 0,
      "explain": "Var(X)=E[X²]−E[X]² — 20−16 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Variance is mean square minus square of mean."
    },
    {
      "id": 195,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · EMC5103_Lab9.ipynb · bank E",
      "prompt": "Theory §4 application: E[X]=4 and E[X²]=20. What is Var(X)?",
      "options": [
        "4",
        "12",
        "16",
        "24"
      ],
      "answer": 0,
      "explain": "20−16 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: Variance is mean square minus square of mean."
    },
    {
      "id": 196,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Plotting_2.pdf · Lab 5 · bank A",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which statement about Empirical CDF is correct?",
      "options": [
        "An empirical CDF is a step function built from sorted sample cumulative probabilities.",
        "On [a,b], the uniform density is b−a.",
        "Inside [a,b], F(x)=1/(b−a).",
        "E[X]=b−a for Uniform(a,b)."
      ],
      "answer": 0,
      "explain": "An empirical CDF is a step function built from sorted sample cumulative probabilities. Three of four values are ≤2.",
      "tip": "An empirical CDF jumps at observed values.",
      "rationale": "An empirical CDF jumps at observed values.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: An empirical CDF jumps at observed values."
    },
    {
      "id": 197,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Plotting_2.pdf · Lab 5 · bank B",
      "prompt": "Theory §4: An empirical CDF is a step function built from sorted sample cumulative probabilities.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "An empirical CDF is a step function built from sorted sample cumulative probabilities. Three of four values are ≤2.",
      "tip": "An empirical CDF jumps at observed values.",
      "rationale": "An empirical CDF jumps at observed values.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: An empirical CDF jumps at observed values."
    },
    {
      "id": 198,
      "type": "tf",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Plotting_2.pdf · Lab 5 · bank C",
      "prompt": "Theory §4: An empirical CDF is always a smooth bell curve.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "An empirical CDF is always a smooth bell curve. is false; An empirical CDF is a step function built from sorted sample cumulative probabilities. Three of four values are ≤2.",
      "tip": "An empirical CDF jumps at observed values.",
      "rationale": "An empirical CDF jumps at observed values.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: An empirical CDF jumps at observed values."
    },
    {
      "id": 199,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Plotting_2.pdf · Lab 5 · bank D",
      "prompt": "In Theory §4 (Continuous distributions and lab plots), which expression matches Empirical CDF?",
      "options": [
        "f(x)=1/(b−a)",
        "Fn(x)=#{Xi≤x}/n",
        "F(x)=(x−a)/(b−a)",
        "E[X]=(a+b)/2"
      ],
      "answer": 1,
      "explain": "Fn(x)=#{Xi≤x}/n — Three of four values are ≤2.",
      "tip": "An empirical CDF jumps at observed values.",
      "rationale": "An empirical CDF jumps at observed values.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: An empirical CDF jumps at observed values."
    },
    {
      "id": 200,
      "type": "mcq",
      "section": 4,
      "source": "Theory §4 · Continuous distributions and lab plots · Plotting_2.pdf · Lab 5 · bank E",
      "prompt": "Theory §4 application: For sample {1,1,2,4}, what is Fn(2)?",
      "options": [
        "0.25",
        "0.50",
        "0.75",
        "1.00"
      ],
      "answer": 2,
      "explain": "Three of four values are ≤2.",
      "tip": "An empirical CDF jumps at observed values.",
      "rationale": "An empirical CDF jumps at observed values.",
      "reinforce": "Theory §4 · Continuous distributions and lab plots: An empirical CDF jumps at observed values."
    },
    {
      "id": 201,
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
      "id": 202,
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
      "id": 203,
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
      "id": 204,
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
      "id": 205,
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
      "id": 206,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 2 · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Grouped mean is correct?",
      "options": [
        "The median is the arithmetic average of all squared values.",
        "Grouped mean = Σ(midpoint × frequency)/Σfrequency.",
        "The modal class has the smallest cumulative frequency.",
        "For grouped data, Q1 uses position N/2."
      ],
      "answer": 1,
      "explain": "Grouped mean = Σ(midpoint × frequency)/Σfrequency. (5×10 + 15×30)/40 = 500/40 = 12.5.",
      "tip": "Weight midpoints by their frequencies.",
      "rationale": "Weight midpoints by their frequencies.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Weight midpoints by their frequencies."
    },
    {
      "id": 207,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 2 · bank B",
      "prompt": "Theory §5: Grouped mean = Σ(midpoint × frequency)/Σfrequency.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Grouped mean = Σ(midpoint × frequency)/Σfrequency. (5×10 + 15×30)/40 = 500/40 = 12.5.",
      "tip": "Weight midpoints by their frequencies.",
      "rationale": "Weight midpoints by their frequencies.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Weight midpoints by their frequencies."
    },
    {
      "id": 208,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 2 · bank C",
      "prompt": "Theory §5: Grouped mean = Σfrequency/Σ(midpoint × frequency).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Grouped mean = Σfrequency/Σ(midpoint × frequency). is false; Grouped mean = Σ(midpoint × frequency)/Σfrequency. (5×10 + 15×30)/40 = 500/40 = 12.5.",
      "tip": "Weight midpoints by their frequencies.",
      "rationale": "Weight midpoints by their frequencies.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Weight midpoints by their frequencies."
    },
    {
      "id": 209,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 2 · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Grouped mean?",
      "options": [
        "middle ordered value",
        "argmax f_i",
        "xbar=Σfx/Σf",
        "N_Q1=N/4"
      ],
      "answer": 2,
      "explain": "xbar=Σfx/Σf — (5×10 + 15×30)/40 = 500/40 = 12.5.",
      "tip": "Weight midpoints by their frequencies.",
      "rationale": "Weight midpoints by their frequencies.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Weight midpoints by their frequencies."
    },
    {
      "id": 210,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 2 · bank E",
      "prompt": "Theory §5 application: Midpoints 5 and 15 have frequencies 10 and 30. What is the mean?",
      "options": [
        "10.0",
        "12.5",
        "15.0",
        "20.0"
      ],
      "answer": 1,
      "explain": "(5×10 + 15×30)/40 = 500/40 = 12.5.",
      "tip": "Weight midpoints by their frequencies.",
      "rationale": "Weight midpoints by their frequencies.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Weight midpoints by their frequencies."
    },
    {
      "id": 211,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab2.ipynb · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Median is correct?",
      "options": [
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "The modal class has the smallest cumulative frequency.",
        "The median is the middle value after sorting.",
        "For grouped data, Q1 uses position N/2."
      ],
      "answer": 2,
      "explain": "The median is the middle value after sorting. Sorted data are [1,2,3,4,5].",
      "tip": "Sort before finding the median.",
      "rationale": "Sort before finding the median.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Sort before finding the median."
    },
    {
      "id": 212,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab2.ipynb · bank B",
      "prompt": "Theory §5: The median is the middle value after sorting.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The median is the middle value after sorting. Sorted data are [1,2,3,4,5].",
      "tip": "Sort before finding the median.",
      "rationale": "Sort before finding the median.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Sort before finding the median."
    },
    {
      "id": 213,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab2.ipynb · bank C",
      "prompt": "Theory §5: The median is the arithmetic average of all squared values.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The median is the arithmetic average of all squared values. is false; The median is the middle value after sorting. Sorted data are [1,2,3,4,5].",
      "tip": "Sort before finding the median.",
      "rationale": "Sort before finding the median.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Sort before finding the median."
    },
    {
      "id": 214,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab2.ipynb · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Median?",
      "options": [
        "xbar=Σfx/Σf",
        "argmax f_i",
        "N_Q1=N/4",
        "middle ordered value"
      ],
      "answer": 3,
      "explain": "middle ordered value — Sorted data are [1,2,3,4,5].",
      "tip": "Sort before finding the median.",
      "rationale": "Sort before finding the median.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Sort before finding the median."
    },
    {
      "id": 215,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab2.ipynb · bank E",
      "prompt": "Theory §5 application: For data [3,1,4,2,5], what is the median?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 2,
      "explain": "Sorted data are [1,2,3,4,5].",
      "tip": "Sort before finding the median.",
      "rationale": "Sort before finding the median.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Sort before finding the median."
    },
    {
      "id": 216,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Mode is correct?",
      "options": [
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "The median is the arithmetic average of all squared values.",
        "For grouped data, Q1 uses position N/2.",
        "The modal class has the largest frequency."
      ],
      "answer": 3,
      "explain": "The modal class has the largest frequency. 12 is largest at index 3.",
      "tip": "Mode uses the largest frequency.",
      "rationale": "Mode uses the largest frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Mode uses the largest frequency."
    },
    {
      "id": 217,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank B",
      "prompt": "Theory §5: The modal class has the largest frequency.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The modal class has the largest frequency. 12 is largest at index 3.",
      "tip": "Mode uses the largest frequency.",
      "rationale": "Mode uses the largest frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Mode uses the largest frequency."
    },
    {
      "id": 218,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank C",
      "prompt": "Theory §5: The modal class has the smallest cumulative frequency.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The modal class has the smallest cumulative frequency. is false; The modal class has the largest frequency. 12 is largest at index 3.",
      "tip": "Mode uses the largest frequency.",
      "rationale": "Mode uses the largest frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Mode uses the largest frequency."
    },
    {
      "id": 219,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Mode?",
      "options": [
        "argmax f_i",
        "xbar=Σfx/Σf",
        "middle ordered value",
        "N_Q1=N/4"
      ],
      "answer": 0,
      "explain": "argmax f_i — 12 is largest at index 3.",
      "tip": "Mode uses the largest frequency.",
      "rationale": "Mode uses the largest frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Mode uses the largest frequency."
    },
    {
      "id": 220,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank E",
      "prompt": "Theory §5 application: Frequencies are [5,8,12,7,3]. What is the 1-based modal class index?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 2,
      "explain": "12 is largest at index 3.",
      "tip": "Mode uses the largest frequency.",
      "rationale": "Mode uses the largest frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Mode uses the largest frequency."
    },
    {
      "id": 221,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Q1 position is correct?",
      "options": [
        "For grouped data, Q1 uses position N/4 in the cumulative-frequency table.",
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "The median is the arithmetic average of all squared values.",
        "The modal class has the smallest cumulative frequency."
      ],
      "answer": 0,
      "explain": "For grouped data, Q1 uses position N/4 in the cumulative-frequency table. 200/4 = 50.",
      "tip": "Q1 is at N/4; Q3 is at 3N/4.",
      "rationale": "Q1 is at N/4; Q3 is at 3N/4.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Q1 is at N/4; Q3 is at 3N/4."
    },
    {
      "id": 222,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank B",
      "prompt": "Theory §5: For grouped data, Q1 uses position N/4 in the cumulative-frequency table.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For grouped data, Q1 uses position N/4 in the cumulative-frequency table. 200/4 = 50.",
      "tip": "Q1 is at N/4; Q3 is at 3N/4.",
      "rationale": "Q1 is at N/4; Q3 is at 3N/4.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Q1 is at N/4; Q3 is at 3N/4."
    },
    {
      "id": 223,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank C",
      "prompt": "Theory §5: For grouped data, Q1 uses position N/2.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For grouped data, Q1 uses position N/2. is false; For grouped data, Q1 uses position N/4 in the cumulative-frequency table. 200/4 = 50.",
      "tip": "Q1 is at N/4; Q3 is at 3N/4.",
      "rationale": "Q1 is at N/4; Q3 is at 3N/4.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Q1 is at N/4; Q3 is at 3N/4."
    },
    {
      "id": 224,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Q1 position?",
      "options": [
        "xbar=Σfx/Σf",
        "N_Q1=N/4",
        "middle ordered value",
        "argmax f_i"
      ],
      "answer": 1,
      "explain": "N_Q1=N/4 — 200/4 = 50.",
      "tip": "Q1 is at N/4; Q3 is at 3N/4.",
      "rationale": "Q1 is at N/4; Q3 is at 3N/4.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Q1 is at N/4; Q3 is at 3N/4."
    },
    {
      "id": 225,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank E",
      "prompt": "Theory §5 application: If N=200, what is the Q1 position?",
      "options": [
        "25",
        "50",
        "100",
        "150"
      ],
      "answer": 1,
      "explain": "200/4 = 50.",
      "tip": "Q1 is at N/4; Q3 is at 3N/4.",
      "rationale": "Q1 is at N/4; Q3 is at 3N/4.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Q1 is at N/4; Q3 is at 3N/4."
    },
    {
      "id": 226,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Grouped quartile is correct?",
      "options": [
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "Q1 = l + h(N/4 − cf_before)/f_class.",
        "The median is the arithmetic average of all squared values.",
        "The modal class has the smallest cumulative frequency."
      ],
      "answer": 1,
      "explain": "Q1 = l + h(N/4 − cf_before)/f_class. 20 + 10×25/200 = 21.25.",
      "tip": "Use the previous cumulative frequency and class frequency.",
      "rationale": "Use the previous cumulative frequency and class frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Use the previous cumulative frequency and class frequency."
    },
    {
      "id": 227,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank B",
      "prompt": "Theory §5: Q1 = l + h(N/4 − cf_before)/f_class.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Q1 = l + h(N/4 − cf_before)/f_class. 20 + 10×25/200 = 21.25.",
      "tip": "Use the previous cumulative frequency and class frequency.",
      "rationale": "Use the previous cumulative frequency and class frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Use the previous cumulative frequency and class frequency."
    },
    {
      "id": 228,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank C",
      "prompt": "Theory §5: Q1 = l + h(N/2 − cf_before)/f_class.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Q1 = l + h(N/2 − cf_before)/f_class. is false; Q1 = l + h(N/4 − cf_before)/f_class. 20 + 10×25/200 = 21.25.",
      "tip": "Use the previous cumulative frequency and class frequency.",
      "rationale": "Use the previous cumulative frequency and class frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Use the previous cumulative frequency and class frequency."
    },
    {
      "id": 229,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Grouped quartile?",
      "options": [
        "xbar=Σfx/Σf",
        "middle ordered value",
        "Q1=l+h(N/4−c)/f",
        "argmax f_i"
      ],
      "answer": 2,
      "explain": "Q1=l+h(N/4−c)/f — 20 + 10×25/200 = 21.25.",
      "tip": "Use the previous cumulative frequency and class frequency.",
      "rationale": "Use the previous cumulative frequency and class frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Use the previous cumulative frequency and class frequency."
    },
    {
      "id": 230,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Mean_Median_Mode_Partition.pdf · Lab 3 · bank E",
      "prompt": "Theory §5 application: l=20, h=10, N/4=125, cf_before=100, f=200. Find Q1.",
      "options": [
        "20.625",
        "21.25",
        "22.50",
        "25.00"
      ],
      "answer": 1,
      "explain": "20 + 10×25/200 = 21.25.",
      "tip": "Use the previous cumulative frequency and class frequency.",
      "rationale": "Use the previous cumulative frequency and class frequency.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Use the previous cumulative frequency and class frequency."
    },
    {
      "id": 231,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about IQR is correct?",
      "options": [
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "The median is the arithmetic average of all squared values.",
        "IQR = Q3 − Q1.",
        "The modal class has the smallest cumulative frequency."
      ],
      "answer": 2,
      "explain": "IQR = Q3 − Q1. 22−10 = 12.",
      "tip": "IQR is the box width.",
      "rationale": "IQR is the box width.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: IQR is the box width."
    },
    {
      "id": 232,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank B",
      "prompt": "Theory §5: IQR = Q3 − Q1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "IQR = Q3 − Q1. 22−10 = 12.",
      "tip": "IQR is the box width.",
      "rationale": "IQR is the box width.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: IQR is the box width."
    },
    {
      "id": 233,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank C",
      "prompt": "Theory §5: IQR = Q3 + Q1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "IQR = Q3 + Q1. is false; IQR = Q3 − Q1. 22−10 = 12.",
      "tip": "IQR is the box width.",
      "rationale": "IQR is the box width.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: IQR is the box width."
    },
    {
      "id": 234,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches IQR?",
      "options": [
        "xbar=Σfx/Σf",
        "middle ordered value",
        "argmax f_i",
        "IQR=Q3−Q1"
      ],
      "answer": 3,
      "explain": "IQR=Q3−Q1 — 22−10 = 12.",
      "tip": "IQR is the box width.",
      "rationale": "IQR is the box width.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: IQR is the box width."
    },
    {
      "id": 235,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank E",
      "prompt": "Theory §5 application: Q1=10 and Q3=22. What is IQR?",
      "options": [
        "10",
        "12",
        "16",
        "32"
      ],
      "answer": 1,
      "explain": "22−10 = 12.",
      "tip": "IQR is the box width.",
      "rationale": "IQR is the box width.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: IQR is the box width."
    },
    {
      "id": 236,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Tukey fence is correct?",
      "options": [
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "The median is the arithmetic average of all squared values.",
        "The modal class has the smallest cumulative frequency.",
        "Usual outlier fences are Q1−1.5×IQR and Q3+1.5×IQR."
      ],
      "answer": 3,
      "explain": "Usual outlier fences are Q1−1.5×IQR and Q3+1.5×IQR. IQR=12, so 22+1.5×12 = 40.",
      "tip": "Multiply IQR by 1.5, then add to Q3.",
      "rationale": "Multiply IQR by 1.5, then add to Q3.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Multiply IQR by 1.5, then add to Q3."
    },
    {
      "id": 237,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank B",
      "prompt": "Theory §5: Usual outlier fences are Q1−1.5×IQR and Q3+1.5×IQR.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Usual outlier fences are Q1−1.5×IQR and Q3+1.5×IQR. IQR=12, so 22+1.5×12 = 40.",
      "tip": "Multiply IQR by 1.5, then add to Q3.",
      "rationale": "Multiply IQR by 1.5, then add to Q3.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Multiply IQR by 1.5, then add to Q3."
    },
    {
      "id": 238,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank C",
      "prompt": "Theory §5: Usual outlier fences are Q1−IQR and Q3+IQR.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Usual outlier fences are Q1−IQR and Q3+IQR. is false; Usual outlier fences are Q1−1.5×IQR and Q3+1.5×IQR. IQR=12, so 22+1.5×12 = 40.",
      "tip": "Multiply IQR by 1.5, then add to Q3.",
      "rationale": "Multiply IQR by 1.5, then add to Q3.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Multiply IQR by 1.5, then add to Q3."
    },
    {
      "id": 239,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Tukey fence?",
      "options": [
        "Q1−1.5·IQR, Q3+1.5·IQR",
        "xbar=Σfx/Σf",
        "middle ordered value",
        "argmax f_i"
      ],
      "answer": 0,
      "explain": "Q1−1.5·IQR, Q3+1.5·IQR — IQR=12, so 22+1.5×12 = 40.",
      "tip": "Multiply IQR by 1.5, then add to Q3.",
      "rationale": "Multiply IQR by 1.5, then add to Q3.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Multiply IQR by 1.5, then add to Q3."
    },
    {
      "id": 240,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank E",
      "prompt": "Theory §5 application: Q1=10 and Q3=22. What is the upper Tukey fence?",
      "options": [
        "28",
        "34",
        "40",
        "44"
      ],
      "answer": 2,
      "explain": "IQR=12, so 22+1.5×12 = 40.",
      "tip": "Multiply IQR by 1.5, then add to Q3.",
      "rationale": "Multiply IQR by 1.5, then add to Q3.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Multiply IQR by 1.5, then add to Q3."
    },
    {
      "id": 241,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Scatter association is correct?",
      "options": [
        "An upward scatter pattern suggests positive association.",
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "The median is the arithmetic average of all squared values.",
        "The modal class has the smallest cumulative frequency."
      ],
      "answer": 0,
      "explain": "An upward scatter pattern suggests positive association. Both variables increase together.",
      "tip": "Association is not causation.",
      "rationale": "Association is not causation.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Association is not causation."
    },
    {
      "id": 242,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank B",
      "prompt": "Theory §5: An upward scatter pattern suggests positive association.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "An upward scatter pattern suggests positive association. Both variables increase together.",
      "tip": "Association is not causation.",
      "rationale": "Association is not causation.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Association is not causation."
    },
    {
      "id": 243,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank C",
      "prompt": "Theory §5: An upward scatter pattern always proves causation.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "An upward scatter pattern always proves causation. is false; An upward scatter pattern suggests positive association. Both variables increase together.",
      "tip": "Association is not causation.",
      "rationale": "Association is not causation.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Association is not causation."
    },
    {
      "id": 244,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Scatter association?",
      "options": [
        "xbar=Σfx/Σf",
        "upward trend ⇒ positive association",
        "middle ordered value",
        "argmax f_i"
      ],
      "answer": 1,
      "explain": "upward trend ⇒ positive association — Both variables increase together.",
      "tip": "Association is not causation.",
      "rationale": "Association is not causation.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Association is not causation."
    },
    {
      "id": 245,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · Plotting_1.pdf · Lab 4 · bank E",
      "prompt": "Theory §5 application: Points rise from left to right. What association is suggested?",
      "options": [
        "Positive",
        "Negative",
        "Zero",
        "Undefined"
      ],
      "answer": 0,
      "explain": "Both variables increase together.",
      "tip": "Association is not causation.",
      "rationale": "Association is not causation.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Association is not causation."
    },
    {
      "id": 246,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab4.ipynb · bank A",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which statement about Histogram is correct?",
      "options": [
        "Grouped mean = Σfrequency/Σ(midpoint × frequency).",
        "A histogram is a graphical representation of a frequency distribution.",
        "The median is the arithmetic average of all squared values.",
        "The modal class has the smallest cumulative frequency."
      ],
      "answer": 1,
      "explain": "A histogram is a graphical representation of a frequency distribution. Histograms use bars for class frequencies.",
      "tip": "Histograms summarise frequencies; box plots summarise quartiles.",
      "rationale": "Histograms summarise frequencies; box plots summarise quartiles.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Histograms summarise frequencies; box plots summarise quartiles."
    },
    {
      "id": 247,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab4.ipynb · bank B",
      "prompt": "Theory §5: A histogram is a graphical representation of a frequency distribution.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A histogram is a graphical representation of a frequency distribution. Histograms use bars for class frequencies.",
      "tip": "Histograms summarise frequencies; box plots summarise quartiles.",
      "rationale": "Histograms summarise frequencies; box plots summarise quartiles.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Histograms summarise frequencies; box plots summarise quartiles."
    },
    {
      "id": 248,
      "type": "tf",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab4.ipynb · bank C",
      "prompt": "Theory §5: A histogram displays only the sample median.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A histogram displays only the sample median. is false; A histogram is a graphical representation of a frequency distribution. Histograms use bars for class frequencies.",
      "tip": "Histograms summarise frequencies; box plots summarise quartiles.",
      "rationale": "Histograms summarise frequencies; box plots summarise quartiles.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Histograms summarise frequencies; box plots summarise quartiles."
    },
    {
      "id": 249,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab4.ipynb · bank D",
      "prompt": "In Theory §5 (Descriptive statistics and visual summaries), which expression matches Histogram?",
      "options": [
        "xbar=Σfx/Σf",
        "middle ordered value",
        "bars = class frequencies",
        "argmax f_i"
      ],
      "answer": 2,
      "explain": "bars = class frequencies — Histograms use bars for class frequencies.",
      "tip": "Histograms summarise frequencies; box plots summarise quartiles.",
      "rationale": "Histograms summarise frequencies; box plots summarise quartiles.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Histograms summarise frequencies; box plots summarise quartiles."
    },
    {
      "id": 250,
      "type": "mcq",
      "section": 5,
      "source": "Theory §5 · Descriptive statistics and visual summaries · EMC5103_Lab4.ipynb · bank E",
      "prompt": "Theory §5 application: Which plot shows a frequency distribution with bars?",
      "options": [
        "Box plot",
        "Scatter plot",
        "Histogram",
        "P-P plot"
      ],
      "answer": 2,
      "explain": "Histograms use bars for class frequencies.",
      "tip": "Histograms summarise frequencies; box plots summarise quartiles.",
      "rationale": "Histograms summarise frequencies; box plots summarise quartiles.",
      "reinforce": "Theory §5 · Descriptive statistics and visual summaries: Histograms summarise frequencies; box plots summarise quartiles."
    },
    {
      "id": 251,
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
      "id": 252,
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
      "id": 253,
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
      "id": 254,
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
      "id": 255,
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
      "id": 256,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q5 · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Joint PMF is correct?",
      "options": [
        "p_X(x)=Π_y p(x,y).",
        "f_X(x)=∂f(x,y)/∂x.",
        "A joint PMF gives P(X=x, Y=y) for simultaneous values.",
        "A joint density integrates to E[X]."
      ],
      "answer": 2,
      "explain": "A joint PMF gives P(X=x, Y=y) for simultaneous values. Joint means the variables take values simultaneously.",
      "tip": "A joint distribution describes variables together.",
      "rationale": "A joint distribution describes variables together.",
      "reinforce": "Theory §6 · Multiple random variables: A joint distribution describes variables together."
    },
    {
      "id": 257,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q5 · bank B",
      "prompt": "Theory §6: A joint PMF gives P(X=x, Y=y) for simultaneous values.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A joint PMF gives P(X=x, Y=y) for simultaneous values. Joint means the variables take values simultaneously.",
      "tip": "A joint distribution describes variables together.",
      "rationale": "A joint distribution describes variables together.",
      "reinforce": "Theory §6 · Multiple random variables: A joint distribution describes variables together."
    },
    {
      "id": 258,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q5 · bank C",
      "prompt": "Theory §6: A joint PMF gives only P(X=x).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A joint PMF gives only P(X=x). is false; A joint PMF gives P(X=x, Y=y) for simultaneous values. Joint means the variables take values simultaneously.",
      "tip": "A joint distribution describes variables together.",
      "rationale": "A joint distribution describes variables together.",
      "reinforce": "Theory §6 · Multiple random variables: A joint distribution describes variables together."
    },
    {
      "id": 259,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q5 · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Joint PMF?",
      "options": [
        "p_X(x)=Σ_y p(x,y)",
        "f_X(x)=∫f(x,y)dy",
        "∫∫f(x,y)dxdy=1",
        "p(x,y)=P(X=x,Y=y)"
      ],
      "answer": 3,
      "explain": "p(x,y)=P(X=x,Y=y) — Joint means the variables take values simultaneously.",
      "tip": "A joint distribution describes variables together.",
      "rationale": "A joint distribution describes variables together.",
      "reinforce": "Theory §6 · Multiple random variables: A joint distribution describes variables together."
    },
    {
      "id": 260,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q5 · bank E",
      "prompt": "Theory §6 application: Which option describes a joint PMF?",
      "options": [
        "One variable alone",
        "Two variables together",
        "A CDF derivative",
        "A variance"
      ],
      "answer": 1,
      "explain": "Joint means the variables take values simultaneously.",
      "tip": "A joint distribution describes variables together.",
      "rationale": "A joint distribution describes variables together.",
      "reinforce": "Theory §6 · Multiple random variables: A joint distribution describes variables together."
    },
    {
      "id": 261,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q17 · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Discrete marginal is correct?",
      "options": [
        "A joint PMF gives only P(X=x).",
        "f_X(x)=∂f(x,y)/∂x.",
        "A joint density integrates to E[X].",
        "p_X(x)=Σ_y p(x,y)."
      ],
      "answer": 3,
      "explain": "p_X(x)=Σ_y p(x,y). 0.1+0.2 = 0.3.",
      "tip": "Sum out the other variable for a discrete marginal.",
      "rationale": "Sum out the other variable for a discrete marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Sum out the other variable for a discrete marginal."
    },
    {
      "id": 262,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q17 · bank B",
      "prompt": "Theory §6: p_X(x)=Σ_y p(x,y).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "p_X(x)=Σ_y p(x,y). 0.1+0.2 = 0.3.",
      "tip": "Sum out the other variable for a discrete marginal.",
      "rationale": "Sum out the other variable for a discrete marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Sum out the other variable for a discrete marginal."
    },
    {
      "id": 263,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q17 · bank C",
      "prompt": "Theory §6: p_X(x)=Π_y p(x,y).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "p_X(x)=Π_y p(x,y). is false; p_X(x)=Σ_y p(x,y). 0.1+0.2 = 0.3.",
      "tip": "Sum out the other variable for a discrete marginal.",
      "rationale": "Sum out the other variable for a discrete marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Sum out the other variable for a discrete marginal."
    },
    {
      "id": 264,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q17 · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Discrete marginal?",
      "options": [
        "p_X(x)=Σ_y p(x,y)",
        "p(x,y)=P(X=x,Y=y)",
        "f_X(x)=∫f(x,y)dy",
        "∫∫f(x,y)dxdy=1"
      ],
      "answer": 0,
      "explain": "p_X(x)=Σ_y p(x,y) — 0.1+0.2 = 0.3.",
      "tip": "Sum out the other variable for a discrete marginal.",
      "rationale": "Sum out the other variable for a discrete marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Sum out the other variable for a discrete marginal."
    },
    {
      "id": 265,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 3 Q17 · bank E",
      "prompt": "Theory §6 application: p(0,0)=0.1 and p(0,1)=0.2. What is p_X(0)?",
      "options": [
        "0.1",
        "0.2",
        "0.3",
        "0.4"
      ],
      "answer": 2,
      "explain": "0.1+0.2 = 0.3.",
      "tip": "Sum out the other variable for a discrete marginal.",
      "rationale": "Sum out the other variable for a discrete marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Sum out the other variable for a discrete marginal."
    },
    {
      "id": 266,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q1 · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Continuous marginal is correct?",
      "options": [
        "f_X(x)=∫f(x,y)dy.",
        "A joint PMF gives only P(X=x).",
        "p_X(x)=Π_y p(x,y).",
        "A joint density integrates to E[X]."
      ],
      "answer": 0,
      "explain": "f_X(x)=∫f(x,y)dy. Integrate out y.",
      "tip": "Continuous marginalisation uses integration.",
      "rationale": "Continuous marginalisation uses integration.",
      "reinforce": "Theory §6 · Multiple random variables: Continuous marginalisation uses integration."
    },
    {
      "id": 267,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q1 · bank B",
      "prompt": "Theory §6: f_X(x)=∫f(x,y)dy.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "f_X(x)=∫f(x,y)dy. Integrate out y.",
      "tip": "Continuous marginalisation uses integration.",
      "rationale": "Continuous marginalisation uses integration.",
      "reinforce": "Theory §6 · Multiple random variables: Continuous marginalisation uses integration."
    },
    {
      "id": 268,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q1 · bank C",
      "prompt": "Theory §6: f_X(x)=∂f(x,y)/∂x.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "f_X(x)=∂f(x,y)/∂x. is false; f_X(x)=∫f(x,y)dy. Integrate out y.",
      "tip": "Continuous marginalisation uses integration.",
      "rationale": "Continuous marginalisation uses integration.",
      "reinforce": "Theory §6 · Multiple random variables: Continuous marginalisation uses integration."
    },
    {
      "id": 269,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q1 · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Continuous marginal?",
      "options": [
        "p(x,y)=P(X=x,Y=y)",
        "f_X(x)=∫f(x,y)dy",
        "p_X(x)=Σ_y p(x,y)",
        "∫∫f(x,y)dxdy=1"
      ],
      "answer": 1,
      "explain": "f_X(x)=∫f(x,y)dy — Integrate out y.",
      "tip": "Continuous marginalisation uses integration.",
      "rationale": "Continuous marginalisation uses integration.",
      "reinforce": "Theory §6 · Multiple random variables: Continuous marginalisation uses integration."
    },
    {
      "id": 270,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q1 · bank E",
      "prompt": "Theory §6 application: How is f_X(x) obtained from a joint density?",
      "options": [
        "Differentiate in x",
        "Integrate over y",
        "Multiply by f_Y",
        "Sum over x"
      ],
      "answer": 1,
      "explain": "Integrate out y.",
      "tip": "Continuous marginalisation uses integration.",
      "rationale": "Continuous marginalisation uses integration.",
      "reinforce": "Theory §6 · Multiple random variables: Continuous marginalisation uses integration."
    },
    {
      "id": 271,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q10 · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Joint density normalisation is correct?",
      "options": [
        "A joint PMF gives only P(X=x).",
        "A joint density integrates to 1 over its domain.",
        "p_X(x)=Π_y p(x,y).",
        "f_X(x)=∂f(x,y)/∂x."
      ],
      "answer": 1,
      "explain": "A joint density integrates to 1 over its domain. The integral of x+y over the square is 1.",
      "tip": "Total joint probability is 1.",
      "rationale": "Total joint probability is 1.",
      "reinforce": "Theory §6 · Multiple random variables: Total joint probability is 1."
    },
    {
      "id": 272,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q10 · bank B",
      "prompt": "Theory §6: A joint density integrates to 1 over its domain.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A joint density integrates to 1 over its domain. The integral of x+y over the square is 1.",
      "tip": "Total joint probability is 1.",
      "rationale": "Total joint probability is 1.",
      "reinforce": "Theory §6 · Multiple random variables: Total joint probability is 1."
    },
    {
      "id": 273,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q10 · bank C",
      "prompt": "Theory §6: A joint density integrates to E[X].",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A joint density integrates to E[X]. is false; A joint density integrates to 1 over its domain. The integral of x+y over the square is 1.",
      "tip": "Total joint probability is 1.",
      "rationale": "Total joint probability is 1.",
      "reinforce": "Theory §6 · Multiple random variables: Total joint probability is 1."
    },
    {
      "id": 274,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q10 · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Joint density normalisation?",
      "options": [
        "p(x,y)=P(X=x,Y=y)",
        "p_X(x)=Σ_y p(x,y)",
        "∫∫f(x,y)dxdy=1",
        "f_X(x)=∫f(x,y)dy"
      ],
      "answer": 2,
      "explain": "∫∫f(x,y)dxdy=1 — The integral of x+y over the square is 1.",
      "tip": "Total joint probability is 1.",
      "rationale": "Total joint probability is 1.",
      "reinforce": "Theory §6 · Multiple random variables: Total joint probability is 1."
    },
    {
      "id": 275,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q10 · bank E",
      "prompt": "Theory §6 application: f(x,y)=c(x+y) on the unit square. What is c?",
      "options": [
        "0.5",
        "1",
        "2",
        "4"
      ],
      "answer": 1,
      "explain": "The integral of x+y over the square is 1.",
      "tip": "Total joint probability is 1.",
      "rationale": "Total joint probability is 1.",
      "reinforce": "Theory §6 · Multiple random variables: Total joint probability is 1."
    },
    {
      "id": 276,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q23 · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Independence is correct?",
      "options": [
        "A joint PMF gives only P(X=x).",
        "p_X(x)=Π_y p(x,y).",
        "Independent variables have a joint distribution that factorises into marginals.",
        "f_X(x)=∂f(x,y)/∂x."
      ],
      "answer": 2,
      "explain": "Independent variables have a joint distribution that factorises into marginals. 0.3×0.4 = 0.12.",
      "tip": "Multiply marginals to test independence.",
      "rationale": "Multiply marginals to test independence.",
      "reinforce": "Theory §6 · Multiple random variables: Multiply marginals to test independence."
    },
    {
      "id": 277,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q23 · bank B",
      "prompt": "Theory §6: Independent variables have a joint distribution that factorises into marginals.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Independent variables have a joint distribution that factorises into marginals. 0.3×0.4 = 0.12.",
      "tip": "Multiply marginals to test independence.",
      "rationale": "Multiply marginals to test independence.",
      "reinforce": "Theory §6 · Multiple random variables: Multiply marginals to test independence."
    },
    {
      "id": 278,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q23 · bank C",
      "prompt": "Theory §6: Independent variables always have zero marginals.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Independent variables always have zero marginals. is false; Independent variables have a joint distribution that factorises into marginals. 0.3×0.4 = 0.12.",
      "tip": "Multiply marginals to test independence.",
      "rationale": "Multiply marginals to test independence.",
      "reinforce": "Theory §6 · Multiple random variables: Multiply marginals to test independence."
    },
    {
      "id": 279,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q23 · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Independence?",
      "options": [
        "p(x,y)=P(X=x,Y=y)",
        "p_X(x)=Σ_y p(x,y)",
        "f_X(x)=∫f(x,y)dy",
        "p(x,y)=p_X(x)p_Y(y)"
      ],
      "answer": 3,
      "explain": "p(x,y)=p_X(x)p_Y(y) — 0.3×0.4 = 0.12.",
      "tip": "Multiply marginals to test independence.",
      "rationale": "Multiply marginals to test independence.",
      "reinforce": "Theory §6 · Multiple random variables: Multiply marginals to test independence."
    },
    {
      "id": 280,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · Quiz 5 Q23 · bank E",
      "prompt": "Theory §6 application: p_X(0)=0.3 and p_Y(0)=0.4. If independent, what is p(0,0)?",
      "options": [
        "0.07",
        "0.12",
        "0.30",
        "0.70"
      ],
      "answer": 1,
      "explain": "0.3×0.4 = 0.12.",
      "tip": "Multiply marginals to test independence.",
      "rationale": "Multiply marginals to test independence.",
      "reinforce": "Theory §6 · Multiple random variables: Multiply marginals to test independence."
    },
    {
      "id": 281,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Conditional distribution is correct?",
      "options": [
        "A joint PMF gives only P(X=x).",
        "p_X(x)=Π_y p(x,y).",
        "f_X(x)=∂f(x,y)/∂x.",
        "p_{Y|X}(y|x)=p(x,y)/p_X(x)."
      ],
      "answer": 3,
      "explain": "p_{Y|X}(y|x)=p(x,y)/p_X(x). 0.2/0.5 = 0.4.",
      "tip": "Divide the joint by the conditioning marginal.",
      "rationale": "Divide the joint by the conditioning marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Divide the joint by the conditioning marginal."
    },
    {
      "id": 282,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank B",
      "prompt": "Theory §6: p_{Y|X}(y|x)=p(x,y)/p_X(x).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "p_{Y|X}(y|x)=p(x,y)/p_X(x). 0.2/0.5 = 0.4.",
      "tip": "Divide the joint by the conditioning marginal.",
      "rationale": "Divide the joint by the conditioning marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Divide the joint by the conditioning marginal."
    },
    {
      "id": 283,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank C",
      "prompt": "Theory §6: p_{Y|X}(y|x)=p(x,y)×p_X(x).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "p_{Y|X}(y|x)=p(x,y)×p_X(x). is false; p_{Y|X}(y|x)=p(x,y)/p_X(x). 0.2/0.5 = 0.4.",
      "tip": "Divide the joint by the conditioning marginal.",
      "rationale": "Divide the joint by the conditioning marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Divide the joint by the conditioning marginal."
    },
    {
      "id": 284,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Conditional distribution?",
      "options": [
        "p(y|x)=p(x,y)/p_X(x)",
        "p(x,y)=P(X=x,Y=y)",
        "p_X(x)=Σ_y p(x,y)",
        "f_X(x)=∫f(x,y)dy"
      ],
      "answer": 0,
      "explain": "p(y|x)=p(x,y)/p_X(x) — 0.2/0.5 = 0.4.",
      "tip": "Divide the joint by the conditioning marginal.",
      "rationale": "Divide the joint by the conditioning marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Divide the joint by the conditioning marginal."
    },
    {
      "id": 285,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank E",
      "prompt": "Theory §6 application: p(1,0)=0.2 and p_X(1)=0.5. Find p(0|1).",
      "options": [
        "0.1",
        "0.2",
        "0.4",
        "0.5"
      ],
      "answer": 2,
      "explain": "0.2/0.5 = 0.4.",
      "tip": "Divide the joint by the conditioning marginal.",
      "rationale": "Divide the joint by the conditioning marginal.",
      "reinforce": "Theory §6 · Multiple random variables: Divide the joint by the conditioning marginal."
    },
    {
      "id": 286,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 3 Q9 · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Covariance scaling is correct?",
      "options": [
        "Cov(aX+b,cY+d)=ac·Cov(X,Y).",
        "A joint PMF gives only P(X=x).",
        "p_X(x)=Π_y p(x,y).",
        "f_X(x)=∂f(x,y)/∂x."
      ],
      "answer": 0,
      "explain": "Cov(aX+b,cY+d)=ac·Cov(X,Y). 2×5×3 = 30.",
      "tip": "Shifts vanish; scale factors multiply.",
      "rationale": "Shifts vanish; scale factors multiply.",
      "reinforce": "Theory §6 · Multiple random variables: Shifts vanish; scale factors multiply."
    },
    {
      "id": 287,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 3 Q9 · bank B",
      "prompt": "Theory §6: Cov(aX+b,cY+d)=ac·Cov(X,Y).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Cov(aX+b,cY+d)=ac·Cov(X,Y). 2×5×3 = 30.",
      "tip": "Shifts vanish; scale factors multiply.",
      "rationale": "Shifts vanish; scale factors multiply.",
      "reinforce": "Theory §6 · Multiple random variables: Shifts vanish; scale factors multiply."
    },
    {
      "id": 288,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 3 Q9 · bank C",
      "prompt": "Theory §6: Cov(aX+b,cY+d)=abcd·Cov(X,Y).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Cov(aX+b,cY+d)=abcd·Cov(X,Y). is false; Cov(aX+b,cY+d)=ac·Cov(X,Y). 2×5×3 = 30.",
      "tip": "Shifts vanish; scale factors multiply.",
      "rationale": "Shifts vanish; scale factors multiply.",
      "reinforce": "Theory §6 · Multiple random variables: Shifts vanish; scale factors multiply."
    },
    {
      "id": 289,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 3 Q9 · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Covariance scaling?",
      "options": [
        "p(x,y)=P(X=x,Y=y)",
        "Cov(aX+b,cY+d)=ac·Cov(X,Y)",
        "p_X(x)=Σ_y p(x,y)",
        "f_X(x)=∫f(x,y)dy"
      ],
      "answer": 1,
      "explain": "Cov(aX+b,cY+d)=ac·Cov(X,Y) — 2×5×3 = 30.",
      "tip": "Shifts vanish; scale factors multiply.",
      "rationale": "Shifts vanish; scale factors multiply.",
      "reinforce": "Theory §6 · Multiple random variables: Shifts vanish; scale factors multiply."
    },
    {
      "id": 290,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 3 Q9 · bank E",
      "prompt": "Theory §6 application: Cov(X,Y)=3. Find Cov(2X+1,5Y−4).",
      "options": [
        "3",
        "10",
        "30",
        "34"
      ],
      "answer": 2,
      "explain": "2×5×3 = 30.",
      "tip": "Shifts vanish; scale factors multiply.",
      "rationale": "Shifts vanish; scale factors multiply.",
      "reinforce": "Theory §6 · Multiple random variables: Shifts vanish; scale factors multiply."
    },
    {
      "id": 291,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 5 Q21 · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Independence and covariance is correct?",
      "options": [
        "A joint PMF gives only P(X=x).",
        "Independence implies Cov(X,Y)=0.",
        "p_X(x)=Π_y p(x,y).",
        "f_X(x)=∂f(x,y)/∂x."
      ],
      "answer": 1,
      "explain": "Independence implies Cov(X,Y)=0. E[XY]=E[X]E[Y], so the covariance is 0.",
      "tip": "Zero covariance is necessary, not sufficient, for independence.",
      "rationale": "Zero covariance is necessary, not sufficient, for independence.",
      "reinforce": "Theory §6 · Multiple random variables: Zero covariance is necessary, not sufficient, for independence."
    },
    {
      "id": 292,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 5 Q21 · bank B",
      "prompt": "Theory §6: Independence implies Cov(X,Y)=0.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Independence implies Cov(X,Y)=0. E[XY]=E[X]E[Y], so the covariance is 0.",
      "tip": "Zero covariance is necessary, not sufficient, for independence.",
      "rationale": "Zero covariance is necessary, not sufficient, for independence.",
      "reinforce": "Theory §6 · Multiple random variables: Zero covariance is necessary, not sufficient, for independence."
    },
    {
      "id": 293,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 5 Q21 · bank C",
      "prompt": "Theory §6: Cov(X,Y)=0 always implies independence.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Cov(X,Y)=0 always implies independence. is false; Independence implies Cov(X,Y)=0. E[XY]=E[X]E[Y], so the covariance is 0.",
      "tip": "Zero covariance is necessary, not sufficient, for independence.",
      "rationale": "Zero covariance is necessary, not sufficient, for independence.",
      "reinforce": "Theory §6 · Multiple random variables: Zero covariance is necessary, not sufficient, for independence."
    },
    {
      "id": 294,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 5 Q21 · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Independence and covariance?",
      "options": [
        "p(x,y)=P(X=x,Y=y)",
        "p_X(x)=Σ_y p(x,y)",
        "independent ⇒ Cov=0",
        "f_X(x)=∫f(x,y)dy"
      ],
      "answer": 2,
      "explain": "independent ⇒ Cov=0 — E[XY]=E[X]E[Y], so the covariance is 0.",
      "tip": "Zero covariance is necessary, not sufficient, for independence.",
      "rationale": "Zero covariance is necessary, not sufficient, for independence.",
      "reinforce": "Theory §6 · Multiple random variables: Zero covariance is necessary, not sufficient, for independence."
    },
    {
      "id": 295,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Expectation, Variance and Covariance.pdf · Quiz 5 Q21 · bank E",
      "prompt": "Theory §6 application: X and Y are independent. What is Cov(X,Y)?",
      "options": [
        "−1",
        "0",
        "1",
        "Undefined"
      ],
      "answer": 1,
      "explain": "E[XY]=E[X]E[Y], so the covariance is 0.",
      "tip": "Zero covariance is necessary, not sufficient, for independence.",
      "rationale": "Zero covariance is necessary, not sufficient, for independence.",
      "reinforce": "Theory §6 · Multiple random variables: Zero covariance is necessary, not sufficient, for independence."
    },
    {
      "id": 296,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank A",
      "prompt": "In Theory §6 (Multiple random variables), which statement about Two-dimensional RV is correct?",
      "options": [
        "A joint PMF gives only P(X=x).",
        "p_X(x)=Π_y p(x,y).",
        "(X,Y) assigns a pair of real numbers to each outcome.",
        "f_X(x)=∂f(x,y)/∂x."
      ],
      "answer": 2,
      "explain": "(X,Y) assigns a pair of real numbers to each outcome. It maps each outcome to a pair of reals.",
      "tip": "A two-dimensional RV maps into R².",
      "rationale": "A two-dimensional RV maps into R².",
      "reinforce": "Theory §6 · Multiple random variables: A two-dimensional RV maps into R²."
    },
    {
      "id": 297,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank B",
      "prompt": "Theory §6: (X,Y) assigns a pair of real numbers to each outcome.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "(X,Y) assigns a pair of real numbers to each outcome. It maps each outcome to a pair of reals.",
      "tip": "A two-dimensional RV maps into R².",
      "rationale": "A two-dimensional RV maps into R².",
      "reinforce": "Theory §6 · Multiple random variables: A two-dimensional RV maps into R²."
    },
    {
      "id": 298,
      "type": "tf",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank C",
      "prompt": "Theory §6: (X,Y) assigns one real number to each outcome.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "(X,Y) assigns one real number to each outcome. is false; (X,Y) assigns a pair of real numbers to each outcome. It maps each outcome to a pair of reals.",
      "tip": "A two-dimensional RV maps into R².",
      "rationale": "A two-dimensional RV maps into R².",
      "reinforce": "Theory §6 · Multiple random variables: A two-dimensional RV maps into R²."
    },
    {
      "id": 299,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank D",
      "prompt": "In Theory §6 (Multiple random variables), which expression matches Two-dimensional RV?",
      "options": [
        "p(x,y)=P(X=x,Y=y)",
        "p_X(x)=Σ_y p(x,y)",
        "f_X(x)=∫f(x,y)dy",
        "(X,Y):Ω→ℝ²"
      ],
      "answer": 3,
      "explain": "(X,Y):Ω→ℝ² — It maps each outcome to a pair of reals.",
      "tip": "A two-dimensional RV maps into R².",
      "rationale": "A two-dimensional RV maps into R².",
      "reinforce": "Theory §6 · Multiple random variables: A two-dimensional RV maps into R²."
    },
    {
      "id": 300,
      "type": "mcq",
      "section": 6,
      "source": "Theory §6 · Multiple random variables · Multiple Random Variables.pdf · bank E",
      "prompt": "Theory §6 application: What is the range of a two-dimensional random variable (X,Y)?",
      "options": [
        "ℝ",
        "ℝ²",
        "S",
        "[0,1]"
      ],
      "answer": 1,
      "explain": "It maps each outcome to a pair of reals.",
      "tip": "A two-dimensional RV maps into R².",
      "rationale": "A two-dimensional RV maps into R².",
      "reinforce": "Theory §6 · Multiple random variables: A two-dimensional RV maps into R²."
    },
    {
      "id": 301,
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
      "id": 302,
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
      "id": 303,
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
      "id": 304,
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
      "id": 305,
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
      "id": 306,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q11 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about Linearity is correct?",
      "options": [
        "Var(X)=E[X²]+E[X]².",
        "Var(aX+b)=aVar(X)+b.",
        "M(t)=E[s^X] is the moment generating function.",
        "E[aX+b]=aE[X]+b."
      ],
      "answer": 3,
      "explain": "E[aX+b]=aE[X]+b. 2×4+3 = 11.",
      "tip": "Constants survive expectation.",
      "rationale": "Constants survive expectation.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Constants survive expectation."
    },
    {
      "id": 307,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q11 · bank B",
      "prompt": "Theory §7: E[aX+b]=aE[X]+b.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "E[aX+b]=aE[X]+b. 2×4+3 = 11.",
      "tip": "Constants survive expectation.",
      "rationale": "Constants survive expectation.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Constants survive expectation."
    },
    {
      "id": 308,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q11 · bank C",
      "prompt": "Theory §7: E[aX+b]=aE[X].",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "E[aX+b]=aE[X]. is false; E[aX+b]=aE[X]+b. 2×4+3 = 11.",
      "tip": "Constants survive expectation.",
      "rationale": "Constants survive expectation.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Constants survive expectation."
    },
    {
      "id": 309,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q11 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches Linearity?",
      "options": [
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)",
        "M(t)=E[e^(tX)]"
      ],
      "answer": 0,
      "explain": "E[aX+b]=aE[X]+b — 2×4+3 = 11.",
      "tip": "Constants survive expectation.",
      "rationale": "Constants survive expectation.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Constants survive expectation."
    },
    {
      "id": 310,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q11 · bank E",
      "prompt": "Theory §7 application: E[X]=4. Find E[2X+3].",
      "options": [
        "8",
        "10",
        "11",
        "14"
      ],
      "answer": 2,
      "explain": "2×4+3 = 11.",
      "tip": "Constants survive expectation.",
      "rationale": "Constants survive expectation.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Constants survive expectation."
    },
    {
      "id": 311,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 5 Q18 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about Variance is correct?",
      "options": [
        "Var(X)=E[X²]−E[X]².",
        "E[aX+b]=aE[X].",
        "Var(aX+b)=aVar(X)+b.",
        "M(t)=E[s^X] is the moment generating function."
      ],
      "answer": 0,
      "explain": "Var(X)=E[X²]−E[X]². 13−9 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Variance is mean square minus square of mean."
    },
    {
      "id": 312,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 5 Q18 · bank B",
      "prompt": "Theory §7: Var(X)=E[X²]−E[X]².",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Var(X)=E[X²]−E[X]². 13−9 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Variance is mean square minus square of mean."
    },
    {
      "id": 313,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 5 Q18 · bank C",
      "prompt": "Theory §7: Var(X)=E[X²]+E[X]².",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Var(X)=E[X²]+E[X]². is false; Var(X)=E[X²]−E[X]². 13−9 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Variance is mean square minus square of mean."
    },
    {
      "id": 314,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 5 Q18 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches Variance?",
      "options": [
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)",
        "M(t)=E[e^(tX)]"
      ],
      "answer": 1,
      "explain": "Var(X)=E[X²]−E[X]² — 13−9 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Variance is mean square minus square of mean."
    },
    {
      "id": 315,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 5 Q18 · bank E",
      "prompt": "Theory §7 application: E[X]=3 and E[X²]=13. Find Var(X).",
      "options": [
        "3",
        "4",
        "9",
        "16"
      ],
      "answer": 1,
      "explain": "13−9 = 4.",
      "tip": "Variance is mean square minus square of mean.",
      "rationale": "Variance is mean square minus square of mean.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Variance is mean square minus square of mean."
    },
    {
      "id": 316,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about Variance scaling is correct?",
      "options": [
        "E[aX+b]=aE[X].",
        "Var(aX+b)=a²Var(X).",
        "Var(X)=E[X²]+E[X]².",
        "M(t)=E[s^X] is the moment generating function."
      ],
      "answer": 1,
      "explain": "Var(aX+b)=a²Var(X). 9×5 = 45.",
      "tip": "Scale variance by a²; shifts vanish.",
      "rationale": "Scale variance by a²; shifts vanish.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Scale variance by a²; shifts vanish."
    },
    {
      "id": 317,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · bank B",
      "prompt": "Theory §7: Var(aX+b)=a²Var(X).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Var(aX+b)=a²Var(X). 9×5 = 45.",
      "tip": "Scale variance by a²; shifts vanish.",
      "rationale": "Scale variance by a²; shifts vanish.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Scale variance by a²; shifts vanish."
    },
    {
      "id": 318,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · bank C",
      "prompt": "Theory §7: Var(aX+b)=aVar(X)+b.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Var(aX+b)=aVar(X)+b. is false; Var(aX+b)=a²Var(X). 9×5 = 45.",
      "tip": "Scale variance by a²; shifts vanish.",
      "rationale": "Scale variance by a²; shifts vanish.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Scale variance by a²; shifts vanish."
    },
    {
      "id": 319,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches Variance scaling?",
      "options": [
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)",
        "M(t)=E[e^(tX)]"
      ],
      "answer": 2,
      "explain": "Var(aX+b)=a²Var(X) — 9×5 = 45.",
      "tip": "Scale variance by a²; shifts vanish.",
      "rationale": "Scale variance by a²; shifts vanish.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Scale variance by a²; shifts vanish."
    },
    {
      "id": 320,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · bank E",
      "prompt": "Theory §7 application: Var(X)=5. Find Var(3X−2).",
      "options": [
        "5",
        "15",
        "30",
        "45"
      ],
      "answer": 3,
      "explain": "9×5 = 45.",
      "tip": "Scale variance by a²; shifts vanish.",
      "rationale": "Scale variance by a²; shifts vanish.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Scale variance by a²; shifts vanish."
    },
    {
      "id": 321,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q2 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about MGF is correct?",
      "options": [
        "E[aX+b]=aE[X].",
        "Var(X)=E[X²]+E[X]².",
        "M(t)=E[e^(tX)] and M⁽ⁿ⁾(0)=E[Xⁿ].",
        "Var(aX+b)=aVar(X)+b."
      ],
      "answer": 2,
      "explain": "M(t)=E[e^(tX)] and M⁽ⁿ⁾(0)=E[Xⁿ]. This is the definition of the MGF.",
      "tip": "MGF derivatives at 0 give moments.",
      "rationale": "MGF derivatives at 0 give moments.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: MGF derivatives at 0 give moments."
    },
    {
      "id": 322,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q2 · bank B",
      "prompt": "Theory §7: M(t)=E[e^(tX)] and M⁽ⁿ⁾(0)=E[Xⁿ].",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "M(t)=E[e^(tX)] and M⁽ⁿ⁾(0)=E[Xⁿ]. This is the definition of the MGF.",
      "tip": "MGF derivatives at 0 give moments.",
      "rationale": "MGF derivatives at 0 give moments.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: MGF derivatives at 0 give moments."
    },
    {
      "id": 323,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q2 · bank C",
      "prompt": "Theory §7: M(t)=E[s^X] is the moment generating function.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "M(t)=E[s^X] is the moment generating function. is false; M(t)=E[e^(tX)] and M⁽ⁿ⁾(0)=E[Xⁿ]. This is the definition of the MGF.",
      "tip": "MGF derivatives at 0 give moments.",
      "rationale": "MGF derivatives at 0 give moments.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: MGF derivatives at 0 give moments."
    },
    {
      "id": 324,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q2 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches MGF?",
      "options": [
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)",
        "M(t)=E[e^(tX)]"
      ],
      "answer": 3,
      "explain": "M(t)=E[e^(tX)] — This is the definition of the MGF.",
      "tip": "MGF derivatives at 0 give moments.",
      "rationale": "MGF derivatives at 0 give moments.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: MGF derivatives at 0 give moments."
    },
    {
      "id": 325,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Expectation, Variance and Covariance.pdf · Quiz 3 Q2 · bank E",
      "prompt": "Theory §7 application: Which function is E[e^(tX)]?",
      "options": [
        "PGF",
        "MGF",
        "Characteristic function",
        "CDF"
      ],
      "answer": 1,
      "explain": "This is the definition of the MGF.",
      "tip": "MGF derivatives at 0 give moments.",
      "rationale": "MGF derivatives at 0 give moments.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: MGF derivatives at 0 give moments."
    },
    {
      "id": 326,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 3 Q23 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about Central moment is correct?",
      "options": [
        "E[aX+b]=aE[X].",
        "Var(X)=E[X²]+E[X]².",
        "Var(aX+b)=aVar(X)+b.",
        "E[(X−μ)ʳ] is the r-th central moment."
      ],
      "answer": 3,
      "explain": "E[(X−μ)ʳ] is the r-th central moment. Variance is the second moment about the mean.",
      "tip": "Central moments are centred at μ.",
      "rationale": "Central moments are centred at μ.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Central moments are centred at μ."
    },
    {
      "id": 327,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 3 Q23 · bank B",
      "prompt": "Theory §7: E[(X−μ)ʳ] is the r-th central moment.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "E[(X−μ)ʳ] is the r-th central moment. Variance is the second moment about the mean.",
      "tip": "Central moments are centred at μ.",
      "rationale": "Central moments are centred at μ.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Central moments are centred at μ."
    },
    {
      "id": 328,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 3 Q23 · bank C",
      "prompt": "Theory §7: E[Xʳ] is the r-th central moment.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "E[Xʳ] is the r-th central moment. is false; E[(X−μ)ʳ] is the r-th central moment. Variance is the second moment about the mean.",
      "tip": "Central moments are centred at μ.",
      "rationale": "Central moments are centred at μ.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Central moments are centred at μ."
    },
    {
      "id": 329,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 3 Q23 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches Central moment?",
      "options": [
        "E[(X−μ)ʳ]",
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)"
      ],
      "answer": 0,
      "explain": "E[(X−μ)ʳ] — Variance is the second moment about the mean.",
      "tip": "Central moments are centred at μ.",
      "rationale": "Central moments are centred at μ.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Central moments are centred at μ."
    },
    {
      "id": 330,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 3 Q23 · bank E",
      "prompt": "Theory §7 application: Which is the 2nd central moment?",
      "options": [
        "E[X]",
        "E[X²]",
        "Var(X)",
        "M(0)"
      ],
      "answer": 2,
      "explain": "Variance is the second moment about the mean.",
      "tip": "Central moments are centred at μ.",
      "rationale": "Central moments are centred at μ.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Central moments are centred at μ."
    },
    {
      "id": 331,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q22 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about Markov inequality is correct?",
      "options": [
        "For X≥0, P(X≥a)≤E[X]/a.",
        "E[aX+b]=aE[X].",
        "Var(X)=E[X²]+E[X]².",
        "Var(aX+b)=aVar(X)+b."
      ],
      "answer": 0,
      "explain": "For X≥0, P(X≥a)≤E[X]/a. 6/24 = 0.25.",
      "tip": "Markov needs a non-negative random variable.",
      "rationale": "Markov needs a non-negative random variable.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Markov needs a non-negative random variable."
    },
    {
      "id": 332,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q22 · bank B",
      "prompt": "Theory §7: For X≥0, P(X≥a)≤E[X]/a.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For X≥0, P(X≥a)≤E[X]/a. 6/24 = 0.25.",
      "tip": "Markov needs a non-negative random variable.",
      "rationale": "Markov needs a non-negative random variable.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Markov needs a non-negative random variable."
    },
    {
      "id": 333,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q22 · bank C",
      "prompt": "Theory §7: For X≥0, P(X≥a)≥E[X]/a.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For X≥0, P(X≥a)≥E[X]/a. is false; For X≥0, P(X≥a)≤E[X]/a. 6/24 = 0.25.",
      "tip": "Markov needs a non-negative random variable.",
      "rationale": "Markov needs a non-negative random variable.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Markov needs a non-negative random variable."
    },
    {
      "id": 334,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q22 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches Markov inequality?",
      "options": [
        "E[aX+b]=aE[X]+b",
        "P(X≥a)≤E[X]/a",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)"
      ],
      "answer": 1,
      "explain": "P(X≥a)≤E[X]/a — 6/24 = 0.25.",
      "tip": "Markov needs a non-negative random variable.",
      "rationale": "Markov needs a non-negative random variable.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Markov needs a non-negative random variable."
    },
    {
      "id": 335,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q22 · bank E",
      "prompt": "Theory §7 application: E[X]=6 and a=24. What bound does Markov give?",
      "options": [
        "0.20",
        "0.25",
        "0.50",
        "1.00"
      ],
      "answer": 1,
      "explain": "6/24 = 0.25.",
      "tip": "Markov needs a non-negative random variable.",
      "rationale": "Markov needs a non-negative random variable.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Markov needs a non-negative random variable."
    },
    {
      "id": 336,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q15 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about Chebyshev inequality is correct?",
      "options": [
        "E[aX+b]=aE[X].",
        "P(|X−μ|≥kσ)≤1/k².",
        "Var(X)=E[X²]+E[X]².",
        "Var(aX+b)=aVar(X)+b."
      ],
      "answer": 1,
      "explain": "P(|X−μ|≥kσ)≤1/k². 1/4² = 1/16.",
      "tip": "Chebyshev bounds tail distance in standard-deviation units.",
      "rationale": "Chebyshev bounds tail distance in standard-deviation units.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Chebyshev bounds tail distance in standard-deviation units."
    },
    {
      "id": 337,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q15 · bank B",
      "prompt": "Theory §7: P(|X−μ|≥kσ)≤1/k².",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "P(|X−μ|≥kσ)≤1/k². 1/4² = 1/16.",
      "tip": "Chebyshev bounds tail distance in standard-deviation units.",
      "rationale": "Chebyshev bounds tail distance in standard-deviation units.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Chebyshev bounds tail distance in standard-deviation units."
    },
    {
      "id": 338,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q15 · bank C",
      "prompt": "Theory §7: P(|X−μ|≥kσ)≥1/k².",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "P(|X−μ|≥kσ)≥1/k². is false; P(|X−μ|≥kσ)≤1/k². 1/4² = 1/16.",
      "tip": "Chebyshev bounds tail distance in standard-deviation units.",
      "rationale": "Chebyshev bounds tail distance in standard-deviation units.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Chebyshev bounds tail distance in standard-deviation units."
    },
    {
      "id": 339,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q15 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches Chebyshev inequality?",
      "options": [
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "P(|X−μ|≥kσ)≤1/k²",
        "Var(aX+b)=a²Var(X)"
      ],
      "answer": 2,
      "explain": "P(|X−μ|≥kσ)≤1/k² — 1/4² = 1/16.",
      "tip": "Chebyshev bounds tail distance in standard-deviation units.",
      "rationale": "Chebyshev bounds tail distance in standard-deviation units.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Chebyshev bounds tail distance in standard-deviation units."
    },
    {
      "id": 340,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q15 · bank E",
      "prompt": "Theory §7 application: For k=4, what upper bound does Chebyshev give?",
      "options": [
        "1/16",
        "1/4",
        "3/4",
        "15/16"
      ],
      "answer": 0,
      "explain": "1/4² = 1/16.",
      "tip": "Chebyshev bounds tail distance in standard-deviation units.",
      "rationale": "Chebyshev bounds tail distance in standard-deviation units.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: Chebyshev bounds tail distance in standard-deviation units."
    },
    {
      "id": 341,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q25 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about WLLN is correct?",
      "options": [
        "E[aX+b]=aE[X].",
        "Var(X)=E[X²]+E[X]².",
        "The weak law says Xbar converges to μ in probability.",
        "Var(aX+b)=aVar(X)+b."
      ],
      "answer": 2,
      "explain": "The weak law says Xbar converges to μ in probability. Weak law = convergence in probability.",
      "tip": "The strong law is almost-sure convergence.",
      "rationale": "The strong law is almost-sure convergence.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: The strong law is almost-sure convergence."
    },
    {
      "id": 342,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q25 · bank B",
      "prompt": "Theory §7: The weak law says Xbar converges to μ in probability.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The weak law says Xbar converges to μ in probability. Weak law = convergence in probability.",
      "tip": "The strong law is almost-sure convergence.",
      "rationale": "The strong law is almost-sure convergence.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: The strong law is almost-sure convergence."
    },
    {
      "id": 343,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q25 · bank C",
      "prompt": "Theory §7: The weak law says Xbar converges to μ almost surely.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The weak law says Xbar converges to μ almost surely. is false; The weak law says Xbar converges to μ in probability. Weak law = convergence in probability.",
      "tip": "The strong law is almost-sure convergence.",
      "rationale": "The strong law is almost-sure convergence.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: The strong law is almost-sure convergence."
    },
    {
      "id": 344,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q25 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches WLLN?",
      "options": [
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)",
        "Xbar → μ in probability"
      ],
      "answer": 3,
      "explain": "Xbar → μ in probability — Weak law = convergence in probability.",
      "tip": "The strong law is almost-sure convergence.",
      "rationale": "The strong law is almost-sure convergence.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: The strong law is almost-sure convergence."
    },
    {
      "id": 345,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q25 · bank E",
      "prompt": "Theory §7 application: Which convergence does the weak law give?",
      "options": [
        "Almost sure",
        "In probability",
        "In distribution only",
        "No convergence"
      ],
      "answer": 1,
      "explain": "Weak law = convergence in probability.",
      "tip": "The strong law is almost-sure convergence.",
      "rationale": "The strong law is almost-sure convergence.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: The strong law is almost-sure convergence."
    },
    {
      "id": 346,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q14 · bank A",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which statement about CLT is correct?",
      "options": [
        "E[aX+b]=aE[X].",
        "Var(X)=E[X²]+E[X]².",
        "Var(aX+b)=aVar(X)+b.",
        "For large n, Xbar is approximately N(μ,σ²/n) for i.i.d. finite-variance variables."
      ],
      "answer": 3,
      "explain": "For large n, Xbar is approximately N(μ,σ²/n) for i.i.d. finite-variance variables. 16/64 = 0.25.",
      "tip": "CLT uses variance σ²/n.",
      "rationale": "CLT uses variance σ²/n.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: CLT uses variance σ²/n."
    },
    {
      "id": 347,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q14 · bank B",
      "prompt": "Theory §7: For large n, Xbar is approximately N(μ,σ²/n) for i.i.d. finite-variance variables.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For large n, Xbar is approximately N(μ,σ²/n) for i.i.d. finite-variance variables. 16/64 = 0.25.",
      "tip": "CLT uses variance σ²/n.",
      "rationale": "CLT uses variance σ²/n.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: CLT uses variance σ²/n."
    },
    {
      "id": 348,
      "type": "tf",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q14 · bank C",
      "prompt": "Theory §7: CLT says every small sample is exactly normal.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "CLT says every small sample is exactly normal. is false; For large n, Xbar is approximately N(μ,σ²/n) for i.i.d. finite-variance variables. 16/64 = 0.25.",
      "tip": "CLT uses variance σ²/n.",
      "rationale": "CLT uses variance σ²/n.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: CLT uses variance σ²/n."
    },
    {
      "id": 349,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q14 · bank D",
      "prompt": "In Theory §7 (Expectation, moments and limit laws), which expression matches CLT?",
      "options": [
        "Xbar ≈ N(μ,σ²/n)",
        "E[aX+b]=aE[X]+b",
        "Var(X)=E[X²]−E[X]²",
        "Var(aX+b)=a²Var(X)"
      ],
      "answer": 0,
      "explain": "Xbar ≈ N(μ,σ²/n) — 16/64 = 0.25.",
      "tip": "CLT uses variance σ²/n.",
      "rationale": "CLT uses variance σ²/n.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: CLT uses variance σ²/n."
    },
    {
      "id": 350,
      "type": "mcq",
      "section": 7,
      "source": "Theory §7 · Expectation, moments and limit laws · Probability Theory Notes · Quiz 5 Q14 · bank E",
      "prompt": "Theory §7 application: Var(X)=16 and n=64. What is Var(Xbar)?",
      "options": [
        "0.25",
        "0.50",
        "2",
        "4"
      ],
      "answer": 0,
      "explain": "16/64 = 0.25.",
      "tip": "CLT uses variance σ²/n.",
      "rationale": "CLT uses variance σ²/n.",
      "reinforce": "Theory §7 · Expectation, moments and limit laws: CLT uses variance σ²/n."
    },
    {
      "id": 351,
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
      "id": 352,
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
      "id": 353,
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
      "id": 354,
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
      "id": 355,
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
      "id": 356,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about Unbiased estimator is correct?",
      "options": [
        "E[θhat]=θ.",
        "Bias(θhat)=Var(θhat).",
        "MSE=Var−Bias².",
        "For an unbiased estimator, MSE is always zero."
      ],
      "answer": 0,
      "explain": "E[θhat]=θ. The bias is 1/n, not 0.",
      "tip": "Unbiasedness is about expectation.",
      "rationale": "Unbiasedness is about expectation.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Unbiasedness is about expectation."
    },
    {
      "id": 357,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank B",
      "prompt": "Theory §8: E[θhat]=θ.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "E[θhat]=θ. The bias is 1/n, not 0.",
      "tip": "Unbiasedness is about expectation.",
      "rationale": "Unbiasedness is about expectation.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Unbiasedness is about expectation."
    },
    {
      "id": 358,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank C",
      "prompt": "Theory §8: θhat=θ for every sample.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "θhat=θ for every sample. is false; E[θhat]=θ. The bias is 1/n, not 0.",
      "tip": "Unbiasedness is about expectation.",
      "rationale": "Unbiasedness is about expectation.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Unbiasedness is about expectation."
    },
    {
      "id": 359,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches Unbiased estimator?",
      "options": [
        "Bias=E[θhat]−θ",
        "E[θhat]=θ",
        "MSE=Var+Bias²",
        "MSE=Var when Bias=0"
      ],
      "answer": 1,
      "explain": "E[θhat]=θ — The bias is 1/n, not 0.",
      "tip": "Unbiasedness is about expectation.",
      "rationale": "Unbiasedness is about expectation.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Unbiasedness is about expectation."
    },
    {
      "id": 360,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank E",
      "prompt": "Theory §8 application: If E[θhat]=θ+1/n, is the estimator unbiased?",
      "options": [
        "Yes",
        "No",
        "Only for n=1",
        "Cannot tell"
      ],
      "answer": 1,
      "explain": "The bias is 1/n, not 0.",
      "tip": "Unbiasedness is about expectation.",
      "rationale": "Unbiasedness is about expectation.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Unbiasedness is about expectation."
    },
    {
      "id": 361,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about Bias is correct?",
      "options": [
        "θhat=θ for every sample.",
        "Bias(θhat)=E[θhat]−θ.",
        "MSE=Var−Bias².",
        "For an unbiased estimator, MSE is always zero."
      ],
      "answer": 1,
      "explain": "Bias(θhat)=E[θhat]−θ. 5.2−5 = 0.2.",
      "tip": "Bias is expected estimate minus target.",
      "rationale": "Bias is expected estimate minus target.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Bias is expected estimate minus target."
    },
    {
      "id": 362,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · bank B",
      "prompt": "Theory §8: Bias(θhat)=E[θhat]−θ.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Bias(θhat)=E[θhat]−θ. 5.2−5 = 0.2.",
      "tip": "Bias is expected estimate minus target.",
      "rationale": "Bias is expected estimate minus target.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Bias is expected estimate minus target."
    },
    {
      "id": 363,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · bank C",
      "prompt": "Theory §8: Bias(θhat)=Var(θhat).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Bias(θhat)=Var(θhat). is false; Bias(θhat)=E[θhat]−θ. 5.2−5 = 0.2.",
      "tip": "Bias is expected estimate minus target.",
      "rationale": "Bias is expected estimate minus target.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Bias is expected estimate minus target."
    },
    {
      "id": 364,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches Bias?",
      "options": [
        "E[θhat]=θ",
        "MSE=Var+Bias²",
        "Bias=E[θhat]−θ",
        "MSE=Var when Bias=0"
      ],
      "answer": 2,
      "explain": "Bias=E[θhat]−θ — 5.2−5 = 0.2.",
      "tip": "Bias is expected estimate minus target.",
      "rationale": "Bias is expected estimate minus target.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Bias is expected estimate minus target."
    },
    {
      "id": 365,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · bank E",
      "prompt": "Theory §8 application: E[θhat]=5.2 and θ=5. What is the bias?",
      "options": [
        "−0.2",
        "0",
        "0.2",
        "5.2"
      ],
      "answer": 2,
      "explain": "5.2−5 = 0.2.",
      "tip": "Bias is expected estimate minus target.",
      "rationale": "Bias is expected estimate minus target.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Bias is expected estimate minus target."
    },
    {
      "id": 366,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about MSE is correct?",
      "options": [
        "θhat=θ for every sample.",
        "Bias(θhat)=Var(θhat).",
        "MSE=Var+Bias².",
        "For an unbiased estimator, MSE is always zero."
      ],
      "answer": 2,
      "explain": "MSE=Var+Bias². 4+9 = 13.",
      "tip": "MSE adds variance and squared bias.",
      "rationale": "MSE adds variance and squared bias.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE adds variance and squared bias."
    },
    {
      "id": 367,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank B",
      "prompt": "Theory §8: MSE=Var+Bias².",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "MSE=Var+Bias². 4+9 = 13.",
      "tip": "MSE adds variance and squared bias.",
      "rationale": "MSE adds variance and squared bias.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE adds variance and squared bias."
    },
    {
      "id": 368,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank C",
      "prompt": "Theory §8: MSE=Var−Bias².",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "MSE=Var−Bias². is false; MSE=Var+Bias². 4+9 = 13.",
      "tip": "MSE adds variance and squared bias.",
      "rationale": "MSE adds variance and squared bias.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE adds variance and squared bias."
    },
    {
      "id": 369,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches MSE?",
      "options": [
        "E[θhat]=θ",
        "Bias=E[θhat]−θ",
        "MSE=Var when Bias=0",
        "MSE=Var+Bias²"
      ],
      "answer": 3,
      "explain": "MSE=Var+Bias² — 4+9 = 13.",
      "tip": "MSE adds variance and squared bias.",
      "rationale": "MSE adds variance and squared bias.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE adds variance and squared bias."
    },
    {
      "id": 370,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank E",
      "prompt": "Theory §8 application: Var=4 and Bias=3. What is MSE?",
      "options": [
        "1",
        "7",
        "12",
        "13"
      ],
      "answer": 3,
      "explain": "4+9 = 13.",
      "tip": "MSE adds variance and squared bias.",
      "rationale": "MSE adds variance and squared bias.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MSE adds variance and squared bias."
    },
    {
      "id": 371,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about Unbiased MSE is correct?",
      "options": [
        "θhat=θ for every sample.",
        "Bias(θhat)=Var(θhat).",
        "MSE=Var−Bias².",
        "For an unbiased estimator, MSE equals variance."
      ],
      "answer": 3,
      "explain": "For an unbiased estimator, MSE equals variance. Bias=0, so MSE=Var.",
      "tip": "Zero bias leaves only variance.",
      "rationale": "Zero bias leaves only variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Zero bias leaves only variance."
    },
    {
      "id": 372,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank B",
      "prompt": "Theory §8: For an unbiased estimator, MSE equals variance.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For an unbiased estimator, MSE equals variance. Bias=0, so MSE=Var.",
      "tip": "Zero bias leaves only variance.",
      "rationale": "Zero bias leaves only variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Zero bias leaves only variance."
    },
    {
      "id": 373,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank C",
      "prompt": "Theory §8: For an unbiased estimator, MSE is always zero.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For an unbiased estimator, MSE is always zero. is false; For an unbiased estimator, MSE equals variance. Bias=0, so MSE=Var.",
      "tip": "Zero bias leaves only variance.",
      "rationale": "Zero bias leaves only variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Zero bias leaves only variance."
    },
    {
      "id": 374,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches Unbiased MSE?",
      "options": [
        "MSE=Var when Bias=0",
        "E[θhat]=θ",
        "Bias=E[θhat]−θ",
        "MSE=Var+Bias²"
      ],
      "answer": 0,
      "explain": "MSE=Var when Bias=0 — Bias=0, so MSE=Var.",
      "tip": "Zero bias leaves only variance.",
      "rationale": "Zero bias leaves only variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Zero bias leaves only variance."
    },
    {
      "id": 375,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q19 · bank E",
      "prompt": "Theory §8 application: An unbiased estimator has Var=9. What is MSE?",
      "options": [
        "0",
        "3",
        "9",
        "81"
      ],
      "answer": 2,
      "explain": "Bias=0, so MSE=Var.",
      "tip": "Zero bias leaves only variance.",
      "rationale": "Zero bias leaves only variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Zero bias leaves only variance."
    },
    {
      "id": 376,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q8 · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about Cramer-Rao bound is correct?",
      "options": [
        "For unbiased θhat, Var(θhat)≥1/(nI(θ)).",
        "θhat=θ for every sample.",
        "Bias(θhat)=Var(θhat).",
        "MSE=Var−Bias²."
      ],
      "answer": 0,
      "explain": "For unbiased θhat, Var(θhat)≥1/(nI(θ)). 1/(25×4) = 0.01.",
      "tip": "Cramer-Rao gives a lower bound on variance.",
      "rationale": "Cramer-Rao gives a lower bound on variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Cramer-Rao gives a lower bound on variance."
    },
    {
      "id": 377,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q8 · bank B",
      "prompt": "Theory §8: For unbiased θhat, Var(θhat)≥1/(nI(θ)).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For unbiased θhat, Var(θhat)≥1/(nI(θ)). 1/(25×4) = 0.01.",
      "tip": "Cramer-Rao gives a lower bound on variance.",
      "rationale": "Cramer-Rao gives a lower bound on variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Cramer-Rao gives a lower bound on variance."
    },
    {
      "id": 378,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q8 · bank C",
      "prompt": "Theory §8: For unbiased θhat, Var(θhat)≤1/(nI(θ)).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "For unbiased θhat, Var(θhat)≤1/(nI(θ)). is false; For unbiased θhat, Var(θhat)≥1/(nI(θ)). 1/(25×4) = 0.01.",
      "tip": "Cramer-Rao gives a lower bound on variance.",
      "rationale": "Cramer-Rao gives a lower bound on variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Cramer-Rao gives a lower bound on variance."
    },
    {
      "id": 379,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q8 · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches Cramer-Rao bound?",
      "options": [
        "E[θhat]=θ",
        "Var≥1/(nI(θ))",
        "Bias=E[θhat]−θ",
        "MSE=Var+Bias²"
      ],
      "answer": 1,
      "explain": "Var≥1/(nI(θ)) — 1/(25×4) = 0.01.",
      "tip": "Cramer-Rao gives a lower bound on variance.",
      "rationale": "Cramer-Rao gives a lower bound on variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Cramer-Rao gives a lower bound on variance."
    },
    {
      "id": 380,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q8 · bank E",
      "prompt": "Theory §8 application: n=25 and I(θ)=4. What is the lower bound?",
      "options": [
        "0.01",
        "0.04",
        "0.10",
        "1.00"
      ],
      "answer": 0,
      "explain": "1/(25×4) = 0.01.",
      "tip": "Cramer-Rao gives a lower bound on variance.",
      "rationale": "Cramer-Rao gives a lower bound on variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Cramer-Rao gives a lower bound on variance."
    },
    {
      "id": 381,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about Efficiency is correct?",
      "options": [
        "θhat=θ for every sample.",
        "An efficient unbiased estimator attains the Cramer-Rao bound.",
        "Bias(θhat)=Var(θhat).",
        "MSE=Var−Bias²."
      ],
      "answer": 1,
      "explain": "An efficient unbiased estimator attains the Cramer-Rao bound. It attains the bound.",
      "tip": "Efficiency means equality in the CRLB.",
      "rationale": "Efficiency means equality in the CRLB.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Efficiency means equality in the CRLB."
    },
    {
      "id": 382,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank B",
      "prompt": "Theory §8: An efficient unbiased estimator attains the Cramer-Rao bound.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "An efficient unbiased estimator attains the Cramer-Rao bound. It attains the bound.",
      "tip": "Efficiency means equality in the CRLB.",
      "rationale": "Efficiency means equality in the CRLB.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Efficiency means equality in the CRLB."
    },
    {
      "id": 383,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank C",
      "prompt": "Theory §8: Every unbiased estimator is efficient.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Every unbiased estimator is efficient. is false; An efficient unbiased estimator attains the Cramer-Rao bound. It attains the bound.",
      "tip": "Efficiency means equality in the CRLB.",
      "rationale": "Efficiency means equality in the CRLB.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Efficiency means equality in the CRLB."
    },
    {
      "id": 384,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches Efficiency?",
      "options": [
        "E[θhat]=θ",
        "Bias=E[θhat]−θ",
        "Var=1/(nI(θ))",
        "MSE=Var+Bias²"
      ],
      "answer": 2,
      "explain": "Var=1/(nI(θ)) — It attains the bound.",
      "tip": "Efficiency means equality in the CRLB.",
      "rationale": "Efficiency means equality in the CRLB.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Efficiency means equality in the CRLB."
    },
    {
      "id": 385,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank E",
      "prompt": "Theory §8 application: An estimator's variance equals the CRLB. It is:",
      "options": [
        "Biased",
        "Efficient",
        "Inconsistent",
        "Undefined"
      ],
      "answer": 1,
      "explain": "It attains the bound.",
      "tip": "Efficiency means equality in the CRLB.",
      "rationale": "Efficiency means equality in the CRLB.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Efficiency means equality in the CRLB."
    },
    {
      "id": 386,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q9 · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about MVUE is correct?",
      "options": [
        "θhat=θ for every sample.",
        "Bias(θhat)=Var(θhat).",
        "An MVUE has minimum variance among unbiased estimators.",
        "MSE=Var−Bias²."
      ],
      "answer": 2,
      "explain": "An MVUE has minimum variance among unbiased estimators. Definition of MVUE.",
      "tip": "MVUE is restricted to the unbiased class.",
      "rationale": "MVUE is restricted to the unbiased class.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MVUE is restricted to the unbiased class."
    },
    {
      "id": 387,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q9 · bank B",
      "prompt": "Theory §8: An MVUE has minimum variance among unbiased estimators.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "An MVUE has minimum variance among unbiased estimators. Definition of MVUE.",
      "tip": "MVUE is restricted to the unbiased class.",
      "rationale": "MVUE is restricted to the unbiased class.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MVUE is restricted to the unbiased class."
    },
    {
      "id": 388,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q9 · bank C",
      "prompt": "Theory §8: An MVUE has minimum variance among all estimators.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "An MVUE has minimum variance among all estimators. is false; An MVUE has minimum variance among unbiased estimators. Definition of MVUE.",
      "tip": "MVUE is restricted to the unbiased class.",
      "rationale": "MVUE is restricted to the unbiased class.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MVUE is restricted to the unbiased class."
    },
    {
      "id": 389,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q9 · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches MVUE?",
      "options": [
        "E[θhat]=θ",
        "Bias=E[θhat]−θ",
        "MSE=Var+Bias²",
        "min Var within unbiased class"
      ],
      "answer": 3,
      "explain": "min Var within unbiased class — Definition of MVUE.",
      "tip": "MVUE is restricted to the unbiased class.",
      "rationale": "MVUE is restricted to the unbiased class.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MVUE is restricted to the unbiased class."
    },
    {
      "id": 390,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · Quiz 5 Q9 · bank E",
      "prompt": "Theory §8 application: An MVUE minimises variance among which estimators?",
      "options": [
        "All estimators",
        "Unbiased estimators",
        "Biased estimators",
        "MLEs only"
      ],
      "answer": 1,
      "explain": "Definition of MVUE.",
      "tip": "MVUE is restricted to the unbiased class.",
      "rationale": "MVUE is restricted to the unbiased class.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: MVUE is restricted to the unbiased class."
    },
    {
      "id": 391,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about MLE invariance is correct?",
      "options": [
        "θhat=θ for every sample.",
        "Bias(θhat)=Var(θhat).",
        "MSE=Var−Bias².",
        "For a one-to-one g, g(θhat_MLE) maximises the induced likelihood for g(θ)."
      ],
      "answer": 3,
      "explain": "For a one-to-one g, g(θhat_MLE) maximises the induced likelihood for g(θ). 2×4 = 8.",
      "tip": "Transform the maximiser along with the parameter.",
      "rationale": "Transform the maximiser along with the parameter.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Transform the maximiser along with the parameter."
    },
    {
      "id": 392,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank B",
      "prompt": "Theory §8: For a one-to-one g, g(θhat_MLE) maximises the induced likelihood for g(θ).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For a one-to-one g, g(θhat_MLE) maximises the induced likelihood for g(θ). 2×4 = 8.",
      "tip": "Transform the maximiser along with the parameter.",
      "rationale": "Transform the maximiser along with the parameter.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Transform the maximiser along with the parameter."
    },
    {
      "id": 393,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank C",
      "prompt": "Theory §8: MLE invariance says the MLE is always unbiased.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "MLE invariance says the MLE is always unbiased. is false; For a one-to-one g, g(θhat_MLE) maximises the induced likelihood for g(θ). 2×4 = 8.",
      "tip": "Transform the maximiser along with the parameter.",
      "rationale": "Transform the maximiser along with the parameter.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Transform the maximiser along with the parameter."
    },
    {
      "id": 394,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches MLE invariance?",
      "options": [
        "MLE(g(θ))=g(MLE(θ))",
        "E[θhat]=θ",
        "Bias=E[θhat]−θ",
        "MSE=Var+Bias²"
      ],
      "answer": 0,
      "explain": "MLE(g(θ))=g(MLE(θ)) — 2×4 = 8.",
      "tip": "Transform the maximiser along with the parameter.",
      "rationale": "Transform the maximiser along with the parameter.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Transform the maximiser along with the parameter."
    },
    {
      "id": 395,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Probability Theory Notes · syllabus · bank E",
      "prompt": "Theory §8 application: The MLE of θ is 4. For the one-to-one transform 2θ, what is the MLE?",
      "options": [
        "2",
        "4",
        "8",
        "Cannot determine"
      ],
      "answer": 2,
      "explain": "2×4 = 8.",
      "tip": "Transform the maximiser along with the parameter.",
      "rationale": "Transform the maximiser along with the parameter.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Transform the maximiser along with the parameter."
    },
    {
      "id": 396,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank A",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which statement about Sample variance is correct?",
      "options": [
        "s² with denominator n−1 is unbiased for σ².",
        "θhat=θ for every sample.",
        "Bias(θhat)=Var(θhat).",
        "MSE=Var−Bias²."
      ],
      "answer": 0,
      "explain": "s² with denominator n−1 is unbiased for σ². n−1 corrects the bias.",
      "tip": "Use n−1 for unbiased sample variance.",
      "rationale": "Use n−1 for unbiased sample variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Use n−1 for unbiased sample variance."
    },
    {
      "id": 397,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank B",
      "prompt": "Theory §8: s² with denominator n−1 is unbiased for σ².",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "s² with denominator n−1 is unbiased for σ². n−1 corrects the bias.",
      "tip": "Use n−1 for unbiased sample variance.",
      "rationale": "Use n−1 for unbiased sample variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Use n−1 for unbiased sample variance."
    },
    {
      "id": 398,
      "type": "tf",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank C",
      "prompt": "Theory §8: The MLE with denominator n is unbiased for σ².",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The MLE with denominator n is unbiased for σ². is false; s² with denominator n−1 is unbiased for σ². n−1 corrects the bias.",
      "tip": "Use n−1 for unbiased sample variance.",
      "rationale": "Use n−1 for unbiased sample variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Use n−1 for unbiased sample variance."
    },
    {
      "id": 399,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank D",
      "prompt": "In Theory §8 (Point estimation and estimator quality), which expression matches Sample variance?",
      "options": [
        "E[θhat]=θ",
        "s²=Σ(Xi−Xbar)²/(n−1)",
        "Bias=E[θhat]−θ",
        "MSE=Var+Bias²"
      ],
      "answer": 1,
      "explain": "s²=Σ(Xi−Xbar)²/(n−1) — n−1 corrects the bias.",
      "tip": "Use n−1 for unbiased sample variance.",
      "rationale": "Use n−1 for unbiased sample variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Use n−1 for unbiased sample variance."
    },
    {
      "id": 400,
      "type": "mcq",
      "section": 8,
      "source": "Theory §8 · Point estimation and estimator quality · Updated F5.pdf · Quiz 5 Q17 · bank E",
      "prompt": "Theory §8 application: Which denominator gives unbiased s² for σ²?",
      "options": [
        "n",
        "n−1",
        "n+1",
        "2n"
      ],
      "answer": 1,
      "explain": "n−1 corrects the bias.",
      "tip": "Use n−1 for unbiased sample variance.",
      "rationale": "Use n−1 for unbiased sample variance.",
      "reinforce": "Theory §8 · Point estimation and estimator quality: Use n−1 for unbiased sample variance."
    },
    {
      "id": 401,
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
      "id": 402,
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
      "id": 403,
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
      "id": 404,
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
      "id": 405,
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
      "id": 406,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Lab 12 · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Confidence interval is correct?",
      "options": [
        "Coverage is the probability a fixed computed interval contains θ.",
        "Known-σ mean CI is xbar ± z_(α/2)σ/√n.",
        "ME=z_(α/2)σ√n.",
        "Halving CI width requires about 2× the sample size."
      ],
      "answer": 1,
      "explain": "Known-σ mean CI is xbar ± z_(α/2)σ/√n. 2×4/4 = 2.",
      "tip": "Standard error is σ/√n.",
      "rationale": "Standard error is σ/√n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error is σ/√n."
    },
    {
      "id": 407,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Lab 12 · bank B",
      "prompt": "Theory §9: Known-σ mean CI is xbar ± z_(α/2)σ/√n.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Known-σ mean CI is xbar ± z_(α/2)σ/√n. 2×4/4 = 2.",
      "tip": "Standard error is σ/√n.",
      "rationale": "Standard error is σ/√n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error is σ/√n."
    },
    {
      "id": 408,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Lab 12 · bank C",
      "prompt": "Theory §9: Known-σ mean CI is xbar ± z_(α/2)σ.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Known-σ mean CI is xbar ± z_(α/2)σ. is false; Known-σ mean CI is xbar ± z_(α/2)σ/√n. 2×4/4 = 2.",
      "tip": "Standard error is σ/√n.",
      "rationale": "Standard error is σ/√n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error is σ/√n."
    },
    {
      "id": 409,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Lab 12 · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Confidence interval?",
      "options": [
        "P(L(X)≤θ≤U(X))=1−α",
        "ME=zσ/√n",
        "xbar ± z_(α/2)σ/√n",
        "width ∝ 1/√n"
      ],
      "answer": 2,
      "explain": "xbar ± z_(α/2)σ/√n — 2×4/4 = 2.",
      "tip": "Standard error is σ/√n.",
      "rationale": "Standard error is σ/√n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error is σ/√n."
    },
    {
      "id": 410,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Lab 12 · bank E",
      "prompt": "Theory §9 application: σ=4, n=16 and z=2. What is the margin of error?",
      "options": [
        "1",
        "2",
        "4",
        "8"
      ],
      "answer": 1,
      "explain": "2×4/4 = 2.",
      "tip": "Standard error is σ/√n.",
      "rationale": "Standard error is σ/√n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error is σ/√n."
    },
    {
      "id": 411,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q12 · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Coverage probability is correct?",
      "options": [
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "ME=z_(α/2)σ√n.",
        "Coverage is the long-run probability the random interval contains θ.",
        "Halving CI width requires about 2× the sample size."
      ],
      "answer": 2,
      "explain": "Coverage is the long-run probability the random interval contains θ. It is a long-run property of the procedure.",
      "tip": "Coverage belongs to the interval-producing procedure.",
      "rationale": "Coverage belongs to the interval-producing procedure.",
      "reinforce": "Theory §9 · Interval estimation: Coverage belongs to the interval-producing procedure."
    },
    {
      "id": 412,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q12 · bank B",
      "prompt": "Theory §9: Coverage is the long-run probability the random interval contains θ.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Coverage is the long-run probability the random interval contains θ. It is a long-run property of the procedure.",
      "tip": "Coverage belongs to the interval-producing procedure.",
      "rationale": "Coverage belongs to the interval-producing procedure.",
      "reinforce": "Theory §9 · Interval estimation: Coverage belongs to the interval-producing procedure."
    },
    {
      "id": 413,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q12 · bank C",
      "prompt": "Theory §9: Coverage is the probability a fixed computed interval contains θ.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Coverage is the probability a fixed computed interval contains θ. is false; Coverage is the long-run probability the random interval contains θ. It is a long-run property of the procedure.",
      "tip": "Coverage belongs to the interval-producing procedure.",
      "rationale": "Coverage belongs to the interval-producing procedure.",
      "reinforce": "Theory §9 · Interval estimation: Coverage belongs to the interval-producing procedure."
    },
    {
      "id": 414,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q12 · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Coverage probability?",
      "options": [
        "xbar ± z_(α/2)σ/√n",
        "ME=zσ/√n",
        "width ∝ 1/√n",
        "P(L(X)≤θ≤U(X))=1−α"
      ],
      "answer": 3,
      "explain": "P(L(X)≤θ≤U(X))=1−α — It is a long-run property of the procedure.",
      "tip": "Coverage belongs to the interval-producing procedure.",
      "rationale": "Coverage belongs to the interval-producing procedure.",
      "reinforce": "Theory §9 · Interval estimation: Coverage belongs to the interval-producing procedure."
    },
    {
      "id": 415,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q12 · bank E",
      "prompt": "Theory §9 application: A 95% confidence level refers to:",
      "options": [
        "95% of data",
        "Fixed interval probability",
        "Procedure coverage",
        "Estimator bias"
      ],
      "answer": 2,
      "explain": "It is a long-run property of the procedure.",
      "tip": "Coverage belongs to the interval-producing procedure.",
      "rationale": "Coverage belongs to the interval-producing procedure.",
      "reinforce": "Theory §9 · Interval estimation: Coverage belongs to the interval-producing procedure."
    },
    {
      "id": 416,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Margin of error is correct?",
      "options": [
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "Coverage is the probability a fixed computed interval contains θ.",
        "Halving CI width requires about 2× the sample size.",
        "ME=z_(α/2)σ/√n."
      ],
      "answer": 3,
      "explain": "ME=z_(α/2)σ/√n. 1.96×0.3/6 = 0.098.",
      "tip": "Divide σ by √n before multiplying by z.",
      "rationale": "Divide σ by √n before multiplying by z.",
      "reinforce": "Theory §9 · Interval estimation: Divide σ by √n before multiplying by z."
    },
    {
      "id": 417,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank B",
      "prompt": "Theory §9: ME=z_(α/2)σ/√n.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "ME=z_(α/2)σ/√n. 1.96×0.3/6 = 0.098.",
      "tip": "Divide σ by √n before multiplying by z.",
      "rationale": "Divide σ by √n before multiplying by z.",
      "reinforce": "Theory §9 · Interval estimation: Divide σ by √n before multiplying by z."
    },
    {
      "id": 418,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank C",
      "prompt": "Theory §9: ME=z_(α/2)σ√n.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "ME=z_(α/2)σ√n. is false; ME=z_(α/2)σ/√n. 1.96×0.3/6 = 0.098.",
      "tip": "Divide σ by √n before multiplying by z.",
      "rationale": "Divide σ by √n before multiplying by z.",
      "reinforce": "Theory §9 · Interval estimation: Divide σ by √n before multiplying by z."
    },
    {
      "id": 419,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Margin of error?",
      "options": [
        "ME=zσ/√n",
        "xbar ± z_(α/2)σ/√n",
        "P(L(X)≤θ≤U(X))=1−α",
        "width ∝ 1/√n"
      ],
      "answer": 0,
      "explain": "ME=zσ/√n — 1.96×0.3/6 = 0.098.",
      "tip": "Divide σ by √n before multiplying by z.",
      "rationale": "Divide σ by √n before multiplying by z.",
      "reinforce": "Theory §9 · Interval estimation: Divide σ by √n before multiplying by z."
    },
    {
      "id": 420,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank E",
      "prompt": "Theory §9 application: z=1.96, σ=0.3, n=36. What is ME?",
      "options": [
        "0.049",
        "0.098",
        "0.196",
        "0.588"
      ],
      "answer": 1,
      "explain": "1.96×0.3/6 = 0.098.",
      "tip": "Divide σ by √n before multiplying by z.",
      "rationale": "Divide σ by √n before multiplying by z.",
      "reinforce": "Theory §9 · Interval estimation: Divide σ by √n before multiplying by z."
    },
    {
      "id": 421,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q2 · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Sample size is correct?",
      "options": [
        "Halving CI width requires about 4× the sample size.",
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "Coverage is the probability a fixed computed interval contains θ.",
        "ME=z_(α/2)σ√n."
      ],
      "answer": 0,
      "explain": "Halving CI width requires about 4× the sample size. 2² = 4.",
      "tip": "Width scales inversely with √n.",
      "rationale": "Width scales inversely with √n.",
      "reinforce": "Theory §9 · Interval estimation: Width scales inversely with √n."
    },
    {
      "id": 422,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q2 · bank B",
      "prompt": "Theory §9: Halving CI width requires about 4× the sample size.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Halving CI width requires about 4× the sample size. 2² = 4.",
      "tip": "Width scales inversely with √n.",
      "rationale": "Width scales inversely with √n.",
      "reinforce": "Theory §9 · Interval estimation: Width scales inversely with √n."
    },
    {
      "id": 423,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q2 · bank C",
      "prompt": "Theory §9: Halving CI width requires about 2× the sample size.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Halving CI width requires about 2× the sample size. is false; Halving CI width requires about 4× the sample size. 2² = 4.",
      "tip": "Width scales inversely with √n.",
      "rationale": "Width scales inversely with √n.",
      "reinforce": "Theory §9 · Interval estimation: Width scales inversely with √n."
    },
    {
      "id": 424,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q2 · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Sample size?",
      "options": [
        "xbar ± z_(α/2)σ/√n",
        "width ∝ 1/√n",
        "P(L(X)≤θ≤U(X))=1−α",
        "ME=zσ/√n"
      ],
      "answer": 1,
      "explain": "width ∝ 1/√n — 2² = 4.",
      "tip": "Width scales inversely with √n.",
      "rationale": "Width scales inversely with √n.",
      "reinforce": "Theory §9 · Interval estimation: Width scales inversely with √n."
    },
    {
      "id": 425,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · Quiz 5 Q2 · bank E",
      "prompt": "Theory §9 application: To halve width, multiply n by:",
      "options": [
        "2",
        "4",
        "8",
        "16"
      ],
      "answer": 1,
      "explain": "2² = 4.",
      "tip": "Width scales inversely with √n.",
      "rationale": "Width scales inversely with √n.",
      "reinforce": "Theory §9 · Interval estimation: Width scales inversely with √n."
    },
    {
      "id": 426,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Unknown σ is correct?",
      "options": [
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "With unknown σ and small n, use t with n−1 df.",
        "Coverage is the probability a fixed computed interval contains θ.",
        "ME=z_(α/2)σ√n."
      ],
      "answer": 1,
      "explain": "With unknown σ and small n, use t with n−1 df. n−1 = 11 degrees of freedom.",
      "tip": "Use t when σ is estimated.",
      "rationale": "Use t when σ is estimated.",
      "reinforce": "Theory §9 · Interval estimation: Use t when σ is estimated."
    },
    {
      "id": 427,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank B",
      "prompt": "Theory §9: With unknown σ and small n, use t with n−1 df.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "With unknown σ and small n, use t with n−1 df. n−1 = 11 degrees of freedom.",
      "tip": "Use t when σ is estimated.",
      "rationale": "Use t when σ is estimated.",
      "reinforce": "Theory §9 · Interval estimation: Use t when σ is estimated."
    },
    {
      "id": 428,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank C",
      "prompt": "Theory §9: With unknown σ and small n, always use z.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "With unknown σ and small n, always use z. is false; With unknown σ and small n, use t with n−1 df. n−1 = 11 degrees of freedom.",
      "tip": "Use t when σ is estimated.",
      "rationale": "Use t when σ is estimated.",
      "reinforce": "Theory §9 · Interval estimation: Use t when σ is estimated."
    },
    {
      "id": 429,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Unknown σ?",
      "options": [
        "xbar ± z_(α/2)σ/√n",
        "P(L(X)≤θ≤U(X))=1−α",
        "t_(α/2,n−1)",
        "ME=zσ/√n"
      ],
      "answer": 2,
      "explain": "t_(α/2,n−1) — n−1 = 11 degrees of freedom.",
      "tip": "Use t when σ is estimated.",
      "rationale": "Use t when σ is estimated.",
      "reinforce": "Theory §9 · Interval estimation: Use t when σ is estimated."
    },
    {
      "id": 430,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank E",
      "prompt": "Theory §9 application: Unknown σ and n=12. Which critical value applies?",
      "options": [
        "z",
        "t with 11 df",
        "χ² with 12 df",
        "F"
      ],
      "answer": 1,
      "explain": "n−1 = 11 degrees of freedom.",
      "tip": "Use t when σ is estimated.",
      "rationale": "Use t when σ is estimated.",
      "reinforce": "Theory §9 · Interval estimation: Use t when σ is estimated."
    },
    {
      "id": 431,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Probability Theory Notes · syllabus · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Confidence level is correct?",
      "options": [
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "Coverage is the probability a fixed computed interval contains θ.",
        "1−α is the confidence level.",
        "ME=z_(α/2)σ√n."
      ],
      "answer": 2,
      "explain": "1−α is the confidence level. 1−0.01 = 0.99.",
      "tip": "Confidence complements significance.",
      "rationale": "Confidence complements significance.",
      "reinforce": "Theory §9 · Interval estimation: Confidence complements significance."
    },
    {
      "id": 432,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Probability Theory Notes · syllabus · bank B",
      "prompt": "Theory §9: 1−α is the confidence level.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "1−α is the confidence level. 1−0.01 = 0.99.",
      "tip": "Confidence complements significance.",
      "rationale": "Confidence complements significance.",
      "reinforce": "Theory §9 · Interval estimation: Confidence complements significance."
    },
    {
      "id": 433,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Probability Theory Notes · syllabus · bank C",
      "prompt": "Theory §9: α is the confidence level.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "α is the confidence level. is false; 1−α is the confidence level. 1−0.01 = 0.99.",
      "tip": "Confidence complements significance.",
      "rationale": "Confidence complements significance.",
      "reinforce": "Theory §9 · Interval estimation: Confidence complements significance."
    },
    {
      "id": 434,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Probability Theory Notes · syllabus · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Confidence level?",
      "options": [
        "xbar ± z_(α/2)σ/√n",
        "P(L(X)≤θ≤U(X))=1−α",
        "ME=zσ/√n",
        "confidence=1−α"
      ],
      "answer": 3,
      "explain": "confidence=1−α — 1−0.01 = 0.99.",
      "tip": "Confidence complements significance.",
      "rationale": "Confidence complements significance.",
      "reinforce": "Theory §9 · Interval estimation: Confidence complements significance."
    },
    {
      "id": 435,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Probability Theory Notes · syllabus · bank E",
      "prompt": "Theory §9 application: If α=0.01, what is the confidence level?",
      "options": [
        "0.01",
        "0.10",
        "0.90",
        "0.99"
      ],
      "answer": 3,
      "explain": "1−0.01 = 0.99.",
      "tip": "Confidence complements significance.",
      "rationale": "Confidence complements significance.",
      "reinforce": "Theory §9 · Interval estimation: Confidence complements significance."
    },
    {
      "id": 436,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Interval width is correct?",
      "options": [
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "Coverage is the probability a fixed computed interval contains θ.",
        "ME=z_(α/2)σ√n.",
        "Increasing confidence widens the interval."
      ],
      "answer": 3,
      "explain": "Increasing confidence widens the interval. The largest critical value gives the widest interval.",
      "tip": "More confidence needs a wider interval.",
      "rationale": "More confidence needs a wider interval.",
      "reinforce": "Theory §9 · Interval estimation: More confidence needs a wider interval."
    },
    {
      "id": 437,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank B",
      "prompt": "Theory §9: Increasing confidence widens the interval.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Increasing confidence widens the interval. The largest critical value gives the widest interval.",
      "tip": "More confidence needs a wider interval.",
      "rationale": "More confidence needs a wider interval.",
      "reinforce": "Theory §9 · Interval estimation: More confidence needs a wider interval."
    },
    {
      "id": 438,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank C",
      "prompt": "Theory §9: Increasing confidence narrows the interval.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Increasing confidence narrows the interval. is false; Increasing confidence widens the interval. The largest critical value gives the widest interval.",
      "tip": "More confidence needs a wider interval.",
      "rationale": "More confidence needs a wider interval.",
      "reinforce": "Theory §9 · Interval estimation: More confidence needs a wider interval."
    },
    {
      "id": 439,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Interval width?",
      "options": [
        "higher 1−α ⇒ larger z",
        "xbar ± z_(α/2)σ/√n",
        "P(L(X)≤θ≤U(X))=1−α",
        "ME=zσ/√n"
      ],
      "answer": 0,
      "explain": "higher 1−α ⇒ larger z — The largest critical value gives the widest interval.",
      "tip": "More confidence needs a wider interval.",
      "rationale": "More confidence needs a wider interval.",
      "reinforce": "Theory §9 · Interval estimation: More confidence needs a wider interval."
    },
    {
      "id": 440,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank E",
      "prompt": "Theory §9 application: At fixed σ and n, which level gives the widest CI?",
      "options": [
        "90%",
        "95%",
        "98%",
        "99%"
      ],
      "answer": 3,
      "explain": "The largest critical value gives the widest interval.",
      "tip": "More confidence needs a wider interval.",
      "rationale": "More confidence needs a wider interval.",
      "reinforce": "Theory §9 · Interval estimation: More confidence needs a wider interval."
    },
    {
      "id": 441,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Lab 12 interval is correct?",
      "options": [
        "xbar=2.6 and ME=0.098 give (2.502, 2.698).",
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "Coverage is the probability a fixed computed interval contains θ.",
        "ME=z_(α/2)σ√n."
      ],
      "answer": 0,
      "explain": "xbar=2.6 and ME=0.098 give (2.502, 2.698). 2.6−0.098 = 2.502.",
      "tip": "Subtract the margin from xbar for the lower bound.",
      "rationale": "Subtract the margin from xbar for the lower bound.",
      "reinforce": "Theory §9 · Interval estimation: Subtract the margin from xbar for the lower bound."
    },
    {
      "id": 442,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank B",
      "prompt": "Theory §9: xbar=2.6 and ME=0.098 give (2.502, 2.698).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "xbar=2.6 and ME=0.098 give (2.502, 2.698). 2.6−0.098 = 2.502.",
      "tip": "Subtract the margin from xbar for the lower bound.",
      "rationale": "Subtract the margin from xbar for the lower bound.",
      "reinforce": "Theory §9 · Interval estimation: Subtract the margin from xbar for the lower bound."
    },
    {
      "id": 443,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank C",
      "prompt": "Theory §9: xbar=2.6 and ME=0.098 give (2.404, 2.796).",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "xbar=2.6 and ME=0.098 give (2.404, 2.796). is false; xbar=2.6 and ME=0.098 give (2.502, 2.698). 2.6−0.098 = 2.502.",
      "tip": "Subtract the margin from xbar for the lower bound.",
      "rationale": "Subtract the margin from xbar for the lower bound.",
      "reinforce": "Theory §9 · Interval estimation: Subtract the margin from xbar for the lower bound."
    },
    {
      "id": 444,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Lab 12 interval?",
      "options": [
        "xbar ± z_(α/2)σ/√n",
        "2.6±0.098",
        "P(L(X)≤θ≤U(X))=1−α",
        "ME=zσ/√n"
      ],
      "answer": 1,
      "explain": "2.6±0.098 — 2.6−0.098 = 2.502.",
      "tip": "Subtract the margin from xbar for the lower bound.",
      "rationale": "Subtract the margin from xbar for the lower bound.",
      "reinforce": "Theory §9 · Interval estimation: Subtract the margin from xbar for the lower bound."
    },
    {
      "id": 445,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · EMC5103_Lab12.ipynb · bank E",
      "prompt": "Theory §9 application: What is the lower bound of the Lab 12 interval?",
      "options": [
        "2.404",
        "2.502",
        "2.600",
        "2.698"
      ],
      "answer": 1,
      "explain": "2.6−0.098 = 2.502.",
      "tip": "Subtract the margin from xbar for the lower bound.",
      "rationale": "Subtract the margin from xbar for the lower bound.",
      "reinforce": "Theory §9 · Interval estimation: Subtract the margin from xbar for the lower bound."
    },
    {
      "id": 446,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank A",
      "prompt": "In Theory §9 (Interval estimation), which statement about Standard error is correct?",
      "options": [
        "Known-σ mean CI is xbar ± z_(α/2)σ.",
        "SE=σ/√n.",
        "Coverage is the probability a fixed computed interval contains θ.",
        "ME=z_(α/2)σ√n."
      ],
      "answer": 1,
      "explain": "SE=σ/√n. 10/5 = 2.",
      "tip": "Standard error shrinks with √n.",
      "rationale": "Standard error shrinks with √n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error shrinks with √n."
    },
    {
      "id": 447,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank B",
      "prompt": "Theory §9: SE=σ/√n.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "SE=σ/√n. 10/5 = 2.",
      "tip": "Standard error shrinks with √n.",
      "rationale": "Standard error shrinks with √n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error shrinks with √n."
    },
    {
      "id": 448,
      "type": "tf",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank C",
      "prompt": "Theory §9: SE=σ√n.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "SE=σ√n. is false; SE=σ/√n. 10/5 = 2.",
      "tip": "Standard error shrinks with √n.",
      "rationale": "Standard error shrinks with √n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error shrinks with √n."
    },
    {
      "id": 449,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank D",
      "prompt": "In Theory §9 (Interval estimation), which expression matches Standard error?",
      "options": [
        "xbar ± z_(α/2)σ/√n",
        "P(L(X)≤θ≤U(X))=1−α",
        "SE=σ/√n",
        "ME=zσ/√n"
      ],
      "answer": 2,
      "explain": "SE=σ/√n — 10/5 = 2.",
      "tip": "Standard error shrinks with √n.",
      "rationale": "Standard error shrinks with √n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error shrinks with √n."
    },
    {
      "id": 450,
      "type": "mcq",
      "section": 9,
      "source": "Theory §9 · Interval estimation · Interval_Estimation.pdf · bank E",
      "prompt": "Theory §9 application: σ=10 and n=25. What is SE?",
      "options": [
        "0.4",
        "2",
        "10",
        "50"
      ],
      "answer": 1,
      "explain": "10/5 = 2.",
      "tip": "Standard error shrinks with √n.",
      "rationale": "Standard error shrinks with √n.",
      "reinforce": "Theory §9 · Interval estimation: Standard error shrinks with √n."
    },
    {
      "id": 451,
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
      "id": 452,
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
      "id": 453,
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
      "id": 454,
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
      "id": 455,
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
    },
    {
      "id": 456,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q24 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Type I error is correct?",
      "options": [
        "Rejecting a true H0 is a Type II error.",
        "Power=α.",
        "Rejecting a true H0 is a Type I error.",
        "Its area under H0 equals β."
      ],
      "answer": 2,
      "explain": "Rejecting a true H0 is a Type I error. A Type I error is a false rejection.",
      "tip": "Type I = false rejection of H0.",
      "rationale": "Type I = false rejection of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type I = false rejection of H0."
    },
    {
      "id": 457,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q24 · bank B",
      "prompt": "Theory §10: Rejecting a true H0 is a Type I error.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Rejecting a true H0 is a Type I error. A Type I error is a false rejection.",
      "tip": "Type I = false rejection of H0.",
      "rationale": "Type I = false rejection of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type I = false rejection of H0."
    },
    {
      "id": 458,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q24 · bank C",
      "prompt": "Theory §10: Failing to reject a false H0 is a Type I error.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Failing to reject a false H0 is a Type I error. is false; Rejecting a true H0 is a Type I error. A Type I error is a false rejection.",
      "tip": "Type I = false rejection of H0.",
      "rationale": "Type I = false rejection of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type I = false rejection of H0."
    },
    {
      "id": 459,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q24 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Type I error?",
      "options": [
        "β=P(fail to reject H0|H0 false)",
        "power=1−β",
        "P(statistic in C|H0)=α",
        "α=P(reject H0|H0 true)"
      ],
      "answer": 3,
      "explain": "α=P(reject H0|H0 true) — A Type I error is a false rejection.",
      "tip": "Type I = false rejection of H0.",
      "rationale": "Type I = false rejection of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type I = false rejection of H0."
    },
    {
      "id": 460,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q24 · bank E",
      "prompt": "Theory §10 application: Which is a Type I error?",
      "options": [
        "Reject true H0",
        "Fail to reject false H0",
        "Reject false H0",
        "Accept true H0"
      ],
      "answer": 0,
      "explain": "A Type I error is a false rejection.",
      "tip": "Type I = false rejection of H0.",
      "rationale": "Type I = false rejection of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type I = false rejection of H0."
    },
    {
      "id": 461,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Type II error is correct?",
      "options": [
        "Failing to reject a false H0 is a Type I error.",
        "Power=α.",
        "Its area under H0 equals β.",
        "Failing to reject a false H0 is a Type II error."
      ],
      "answer": 3,
      "explain": "Failing to reject a false H0 is a Type II error. A Type II error is a missed rejection.",
      "tip": "Type II = failing to reject a false H0.",
      "rationale": "Type II = failing to reject a false H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type II = failing to reject a false H0."
    },
    {
      "id": 462,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · bank B",
      "prompt": "Theory §10: Failing to reject a false H0 is a Type II error.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Failing to reject a false H0 is a Type II error. A Type II error is a missed rejection.",
      "tip": "Type II = failing to reject a false H0.",
      "rationale": "Type II = failing to reject a false H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type II = failing to reject a false H0."
    },
    {
      "id": 463,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · bank C",
      "prompt": "Theory §10: Rejecting a true H0 is a Type II error.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Rejecting a true H0 is a Type II error. is false; Failing to reject a false H0 is a Type II error. A Type II error is a missed rejection.",
      "tip": "Type II = failing to reject a false H0.",
      "rationale": "Type II = failing to reject a false H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type II = failing to reject a false H0."
    },
    {
      "id": 464,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Type II error?",
      "options": [
        "β=P(fail to reject H0|H0 false)",
        "α=P(reject H0|H0 true)",
        "power=1−β",
        "P(statistic in C|H0)=α"
      ],
      "answer": 0,
      "explain": "β=P(fail to reject H0|H0 false) — A Type II error is a missed rejection.",
      "tip": "Type II = failing to reject a false H0.",
      "rationale": "Type II = failing to reject a false H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type II = failing to reject a false H0."
    },
    {
      "id": 465,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · bank E",
      "prompt": "Theory §10 application: Which is a Type II error?",
      "options": [
        "Reject true H0",
        "Fail to reject false H0",
        "Reject false H0",
        "Accept false H1"
      ],
      "answer": 1,
      "explain": "A Type II error is a missed rejection.",
      "tip": "Type II = failing to reject a false H0.",
      "rationale": "Type II = failing to reject a false H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Type II = failing to reject a false H0."
    },
    {
      "id": 466,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q5 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Power is correct?",
      "options": [
        "Power=1−β.",
        "Failing to reject a false H0 is a Type I error.",
        "Rejecting a true H0 is a Type II error.",
        "Its area under H0 equals β."
      ],
      "answer": 0,
      "explain": "Power=1−β. 1−0.15 = 0.85.",
      "tip": "Power complements the Type II error probability.",
      "rationale": "Power complements the Type II error probability.",
      "reinforce": "Theory §10 · Hypothesis testing: Power complements the Type II error probability."
    },
    {
      "id": 467,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q5 · bank B",
      "prompt": "Theory §10: Power=1−β.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Power=1−β. 1−0.15 = 0.85.",
      "tip": "Power complements the Type II error probability.",
      "rationale": "Power complements the Type II error probability.",
      "reinforce": "Theory §10 · Hypothesis testing: Power complements the Type II error probability."
    },
    {
      "id": 468,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q5 · bank C",
      "prompt": "Theory §10: Power=α.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Power=α. is false; Power=1−β. 1−0.15 = 0.85.",
      "tip": "Power complements the Type II error probability.",
      "rationale": "Power complements the Type II error probability.",
      "reinforce": "Theory §10 · Hypothesis testing: Power complements the Type II error probability."
    },
    {
      "id": 469,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q5 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Power?",
      "options": [
        "α=P(reject H0|H0 true)",
        "power=1−β",
        "β=P(fail to reject H0|H0 false)",
        "P(statistic in C|H0)=α"
      ],
      "answer": 1,
      "explain": "power=1−β — 1−0.15 = 0.85.",
      "tip": "Power complements the Type II error probability.",
      "rationale": "Power complements the Type II error probability.",
      "reinforce": "Theory §10 · Hypothesis testing: Power complements the Type II error probability."
    },
    {
      "id": 470,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 5 Q5 · bank E",
      "prompt": "Theory §10 application: If β=0.15, what is the power?",
      "options": [
        "0.15",
        "0.50",
        "0.85",
        "1.15"
      ],
      "answer": 2,
      "explain": "1−0.15 = 0.85.",
      "tip": "Power complements the Type II error probability.",
      "rationale": "Power complements the Type II error probability.",
      "reinforce": "Theory §10 · Hypothesis testing: Power complements the Type II error probability."
    },
    {
      "id": 471,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q1 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Critical region is correct?",
      "options": [
        "Failing to reject a false H0 is a Type I error.",
        "Its area under H0 equals α.",
        "Rejecting a true H0 is a Type II error.",
        "Power=α."
      ],
      "answer": 1,
      "explain": "Its area under H0 equals α. By definition of the level of the test.",
      "tip": "Critical-region size is α.",
      "rationale": "Critical-region size is α.",
      "reinforce": "Theory §10 · Hypothesis testing: Critical-region size is α."
    },
    {
      "id": 472,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q1 · bank B",
      "prompt": "Theory §10: Its area under H0 equals α.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Its area under H0 equals α. By definition of the level of the test.",
      "tip": "Critical-region size is α.",
      "rationale": "Critical-region size is α.",
      "reinforce": "Theory §10 · Hypothesis testing: Critical-region size is α."
    },
    {
      "id": 473,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q1 · bank C",
      "prompt": "Theory §10: Its area under H0 equals β.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Its area under H0 equals β. is false; Its area under H0 equals α. By definition of the level of the test.",
      "tip": "Critical-region size is α.",
      "rationale": "Critical-region size is α.",
      "reinforce": "Theory §10 · Hypothesis testing: Critical-region size is α."
    },
    {
      "id": 474,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q1 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Critical region?",
      "options": [
        "α=P(reject H0|H0 true)",
        "β=P(fail to reject H0|H0 false)",
        "P(statistic in C|H0)=α",
        "power=1−β"
      ],
      "answer": 2,
      "explain": "P(statistic in C|H0)=α — By definition of the level of the test.",
      "tip": "Critical-region size is α.",
      "rationale": "Critical-region size is α.",
      "reinforce": "Theory §10 · Hypothesis testing: Critical-region size is α."
    },
    {
      "id": 475,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q1 · bank E",
      "prompt": "Theory §10 application: If α=0.05, what is the critical-region area under H0?",
      "options": [
        "0.01",
        "0.05",
        "0.95",
        "1.00"
      ],
      "answer": 1,
      "explain": "By definition of the level of the test.",
      "tip": "Critical-region size is α.",
      "rationale": "Critical-region size is α.",
      "reinforce": "Theory §10 · Hypothesis testing: Critical-region size is α."
    },
    {
      "id": 476,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q2 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Two-tailed test is correct?",
      "options": [
        "Failing to reject a false H0 is a Type I error.",
        "Rejecting a true H0 is a Type II error.",
        "At α=0.05, a two-tailed test puts 0.025 in each tail.",
        "Power=α."
      ],
      "answer": 2,
      "explain": "At α=0.05, a two-tailed test puts 0.025 in each tail. 0.10/2 = 0.05.",
      "tip": "Split α equally across two tails.",
      "rationale": "Split α equally across two tails.",
      "reinforce": "Theory §10 · Hypothesis testing: Split α equally across two tails."
    },
    {
      "id": 477,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q2 · bank B",
      "prompt": "Theory §10: At α=0.05, a two-tailed test puts 0.025 in each tail.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "At α=0.05, a two-tailed test puts 0.025 in each tail. 0.10/2 = 0.05.",
      "tip": "Split α equally across two tails.",
      "rationale": "Split α equally across two tails.",
      "reinforce": "Theory §10 · Hypothesis testing: Split α equally across two tails."
    },
    {
      "id": 478,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q2 · bank C",
      "prompt": "Theory §10: At α=0.05, a two-tailed test puts 0.05 in each tail.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "At α=0.05, a two-tailed test puts 0.05 in each tail. is false; At α=0.05, a two-tailed test puts 0.025 in each tail. 0.10/2 = 0.05.",
      "tip": "Split α equally across two tails.",
      "rationale": "Split α equally across two tails.",
      "reinforce": "Theory §10 · Hypothesis testing: Split α equally across two tails."
    },
    {
      "id": 479,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q2 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Two-tailed test?",
      "options": [
        "α=P(reject H0|H0 true)",
        "β=P(fail to reject H0|H0 false)",
        "power=1−β",
        "α/2 per tail"
      ],
      "answer": 3,
      "explain": "α/2 per tail — 0.10/2 = 0.05.",
      "tip": "Split α equally across two tails.",
      "rationale": "Split α equally across two tails.",
      "reinforce": "Theory §10 · Hypothesis testing: Split α equally across two tails."
    },
    {
      "id": 480,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q2 · bank E",
      "prompt": "Theory §10 application: For a two-tailed test with α=0.10, what is each tail?",
      "options": [
        "0.01",
        "0.05",
        "0.10",
        "0.20"
      ],
      "answer": 1,
      "explain": "0.10/2 = 0.05.",
      "tip": "Split α equally across two tails.",
      "rationale": "Split α equally across two tails.",
      "reinforce": "Theory §10 · Hypothesis testing: Split α equally across two tails."
    },
    {
      "id": 481,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4, Q7 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Test statistic is correct?",
      "options": [
        "Failing to reject a false H0 is a Type I error.",
        "Rejecting a true H0 is a Type II error.",
        "Power=α.",
        "A test statistic is computed from sample data."
      ],
      "answer": 3,
      "explain": "A test statistic is computed from sample data. It is a function of the sample.",
      "tip": "The statistic depends on data; α is fixed in advance.",
      "rationale": "The statistic depends on data; α is fixed in advance.",
      "reinforce": "Theory §10 · Hypothesis testing: The statistic depends on data; α is fixed in advance."
    },
    {
      "id": 482,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4, Q7 · bank B",
      "prompt": "Theory §10: A test statistic is computed from sample data.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "A test statistic is computed from sample data. It is a function of the sample.",
      "tip": "The statistic depends on data; α is fixed in advance.",
      "rationale": "The statistic depends on data; α is fixed in advance.",
      "reinforce": "Theory §10 · Hypothesis testing: The statistic depends on data; α is fixed in advance."
    },
    {
      "id": 483,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4, Q7 · bank C",
      "prompt": "Theory §10: A test statistic is chosen after seeing the p-value.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "A test statistic is chosen after seeing the p-value. is false; A test statistic is computed from sample data. It is a function of the sample.",
      "tip": "The statistic depends on data; α is fixed in advance.",
      "rationale": "The statistic depends on data; α is fixed in advance.",
      "reinforce": "Theory §10 · Hypothesis testing: The statistic depends on data; α is fixed in advance."
    },
    {
      "id": 484,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4, Q7 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Test statistic?",
      "options": [
        "T=T(X1,…,Xn)",
        "α=P(reject H0|H0 true)",
        "β=P(fail to reject H0|H0 false)",
        "power=1−β"
      ],
      "answer": 0,
      "explain": "T=T(X1,…,Xn) — It is a function of the sample.",
      "tip": "The statistic depends on data; α is fixed in advance.",
      "rationale": "The statistic depends on data; α is fixed in advance.",
      "reinforce": "Theory §10 · Hypothesis testing: The statistic depends on data; α is fixed in advance."
    },
    {
      "id": 485,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4, Q7 · bank E",
      "prompt": "Theory §10 application: Which option is a test statistic?",
      "options": [
        "α",
        "z=(xbar−μ0)/(σ/√n)",
        "Power",
        "H0"
      ],
      "answer": 1,
      "explain": "It is a function of the sample.",
      "tip": "The statistic depends on data; α is fixed in advance.",
      "rationale": "The statistic depends on data; α is fixed in advance.",
      "reinforce": "Theory §10 · Hypothesis testing: The statistic depends on data; α is fixed in advance."
    },
    {
      "id": 486,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about p-value is correct?",
      "options": [
        "The p-value is a probability computed from the observed statistic.",
        "Failing to reject a false H0 is a Type I error.",
        "Rejecting a true H0 is a Type II error.",
        "Power=α."
      ],
      "answer": 0,
      "explain": "The p-value is a probability computed from the observed statistic. It is a tail probability under H0.",
      "tip": "A p-value is not P(H0 true).",
      "rationale": "A p-value is not P(H0 true).",
      "reinforce": "Theory §10 · Hypothesis testing: A p-value is not P(H0 true)."
    },
    {
      "id": 487,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4 · bank B",
      "prompt": "Theory §10: The p-value is a probability computed from the observed statistic.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "The p-value is a probability computed from the observed statistic. It is a tail probability under H0.",
      "tip": "A p-value is not P(H0 true).",
      "rationale": "A p-value is not P(H0 true).",
      "reinforce": "Theory §10 · Hypothesis testing: A p-value is not P(H0 true)."
    },
    {
      "id": 488,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4 · bank C",
      "prompt": "Theory §10: The p-value is the probability that H0 is true.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "The p-value is the probability that H0 is true. is false; The p-value is a probability computed from the observed statistic. It is a tail probability under H0.",
      "tip": "A p-value is not P(H0 true).",
      "rationale": "A p-value is not P(H0 true).",
      "reinforce": "Theory §10 · Hypothesis testing: A p-value is not P(H0 true)."
    },
    {
      "id": 489,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches p-value?",
      "options": [
        "α=P(reject H0|H0 true)",
        "p=P(as or more extreme | H0)",
        "β=P(fail to reject H0|H0 false)",
        "power=1−β"
      ],
      "answer": 1,
      "explain": "p=P(as or more extreme | H0) — It is a tail probability under H0.",
      "tip": "A p-value is not P(H0 true).",
      "rationale": "A p-value is not P(H0 true).",
      "reinforce": "Theory §10 · Hypothesis testing: A p-value is not P(H0 true)."
    },
    {
      "id": 490,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q4 · bank E",
      "prompt": "Theory §10 application: What is a p-value?",
      "options": [
        "P(H0 true)",
        "α",
        "Probability from observed statistic under H0",
        "Power"
      ],
      "answer": 2,
      "explain": "It is a tail probability under H0.",
      "tip": "A p-value is not P(H0 true).",
      "rationale": "A p-value is not P(H0 true).",
      "reinforce": "Theory §10 · Hypothesis testing: A p-value is not P(H0 true)."
    },
    {
      "id": 491,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q9 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Fail to reject is correct?",
      "options": [
        "Failing to reject a false H0 is a Type I error.",
        "Outside the critical region, say 'fail to reject H0'.",
        "Rejecting a true H0 is a Type II error.",
        "Power=α."
      ],
      "answer": 1,
      "explain": "Outside the critical region, say 'fail to reject H0'. This is the correct decision wording.",
      "tip": "Never claim proof of H0.",
      "rationale": "Never claim proof of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Never claim proof of H0."
    },
    {
      "id": 492,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q9 · bank B",
      "prompt": "Theory §10: Outside the critical region, say 'fail to reject H0'.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "Outside the critical region, say 'fail to reject H0'. This is the correct decision wording.",
      "tip": "Never claim proof of H0.",
      "rationale": "Never claim proof of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Never claim proof of H0."
    },
    {
      "id": 493,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q9 · bank C",
      "prompt": "Theory §10: Outside the critical region, H0 is proved true.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Outside the critical region, H0 is proved true. is false; Outside the critical region, say 'fail to reject H0'. This is the correct decision wording.",
      "tip": "Never claim proof of H0.",
      "rationale": "Never claim proof of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Never claim proof of H0."
    },
    {
      "id": 494,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q9 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Fail to reject?",
      "options": [
        "α=P(reject H0|H0 true)",
        "β=P(fail to reject H0|H0 false)",
        "statistic ∉ C ⇒ fail to reject H0",
        "power=1−β"
      ],
      "answer": 2,
      "explain": "statistic ∉ C ⇒ fail to reject H0 — This is the correct decision wording.",
      "tip": "Never claim proof of H0.",
      "rationale": "Never claim proof of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Never claim proof of H0."
    },
    {
      "id": 495,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q9 · bank E",
      "prompt": "Theory §10 application: The statistic is not in C. What is the conclusion?",
      "options": [
        "Accept H0 as proven",
        "Fail to reject H0",
        "Reject H0",
        "Test invalid"
      ],
      "answer": 1,
      "explain": "This is the correct decision wording.",
      "tip": "Never claim proof of H0.",
      "rationale": "Never claim proof of H0.",
      "reinforce": "Theory §10 · Hypothesis testing: Never claim proof of H0."
    },
    {
      "id": 496,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q3 · bank A",
      "prompt": "In Theory §10 (Hypothesis testing), which statement about Neyman-Pearson lemma is correct?",
      "options": [
        "Failing to reject a false H0 is a Type I error.",
        "Rejecting a true H0 is a Type II error.",
        "For simple H0 vs simple H1, the likelihood-ratio test is most powerful at level α.",
        "Power=α."
      ],
      "answer": 2,
      "explain": "For simple H0 vs simple H1, the likelihood-ratio test is most powerful at level α. The likelihood-ratio critical region is most powerful.",
      "tip": "NP = most powerful simple-vs-simple test.",
      "rationale": "NP = most powerful simple-vs-simple test.",
      "reinforce": "Theory §10 · Hypothesis testing: NP = most powerful simple-vs-simple test."
    },
    {
      "id": 497,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q3 · bank B",
      "prompt": "Theory §10: For simple H0 vs simple H1, the likelihood-ratio test is most powerful at level α.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "explain": "For simple H0 vs simple H1, the likelihood-ratio test is most powerful at level α. The likelihood-ratio critical region is most powerful.",
      "tip": "NP = most powerful simple-vs-simple test.",
      "rationale": "NP = most powerful simple-vs-simple test.",
      "reinforce": "Theory §10 · Hypothesis testing: NP = most powerful simple-vs-simple test."
    },
    {
      "id": 498,
      "type": "tf",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q3 · bank C",
      "prompt": "Theory §10: Neyman-Pearson gives an unbiased estimator.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "explain": "Neyman-Pearson gives an unbiased estimator. is false; For simple H0 vs simple H1, the likelihood-ratio test is most powerful at level α. The likelihood-ratio critical region is most powerful.",
      "tip": "NP = most powerful simple-vs-simple test.",
      "rationale": "NP = most powerful simple-vs-simple test.",
      "reinforce": "Theory §10 · Hypothesis testing: NP = most powerful simple-vs-simple test."
    },
    {
      "id": 499,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q3 · bank D",
      "prompt": "In Theory §10 (Hypothesis testing), which expression matches Neyman-Pearson lemma?",
      "options": [
        "α=P(reject H0|H0 true)",
        "β=P(fail to reject H0|H0 false)",
        "power=1−β",
        "reject when L1/L0>k"
      ],
      "answer": 3,
      "explain": "reject when L1/L0>k — The likelihood-ratio critical region is most powerful.",
      "tip": "NP = most powerful simple-vs-simple test.",
      "rationale": "NP = most powerful simple-vs-simple test.",
      "reinforce": "Theory §10 · Hypothesis testing: NP = most powerful simple-vs-simple test."
    },
    {
      "id": 500,
      "type": "mcq",
      "section": 10,
      "source": "Theory §10 · Hypothesis testing · Testing of Hypothesis.pdf · Quiz 4 Q3 · bank E",
      "prompt": "Theory §10 application: What does the Neyman-Pearson lemma provide?",
      "options": [
        "MVUE",
        "Most powerful test",
        "Confidence interval",
        "MSE bound"
      ],
      "answer": 1,
      "explain": "The likelihood-ratio critical region is most powerful.",
      "tip": "NP = most powerful simple-vs-simple test.",
      "rationale": "NP = most powerful simple-vs-simple test.",
      "reinforce": "Theory §10 · Hypothesis testing: NP = most powerful simple-vs-simple test."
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
