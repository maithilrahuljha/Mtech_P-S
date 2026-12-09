"""Shared theory-section metadata and question constructors."""

THEORY_SECTIONS = [
    {
        "id": "t1",
        "number": 1,
        "title": "Probability foundations",
        "short": "Experiments, events, axioms and counting",
        "sources": ["F-1.pdf", "Probability Theory Notes.pdf", "Probability_Statistics_Quiz_Questions_1.pdf · Quiz 1"],
    },
    {
        "id": "t2",
        "number": 2,
        "title": "Conditional probability and Bayes",
        "short": "Conditioning, total probability, Bayes and independence",
        "sources": ["F-1.pdf", "Probability Theory Notes.pdf", "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 2 and 5"],
    },
    {
        "id": "t3",
        "number": 3,
        "title": "Random variables and distribution functions",
        "short": "PMF, PDF, CDF, transformations and inverse-CDF sampling",
        "sources": ["F-2.pdf", "Random Variable  Distribution Function.pdf", "Random_sample.pdf", "Random_sample (1).pdf", "EMC5103_Lab_10.ipynb"],
    },
    {
        "id": "t4",
        "number": 4,
        "title": "Continuous distributions and lab plots",
        "short": "Uniform, exponential, normal and empirical CDF ideas",
        "sources": ["Continuous_distribution.pdf", "Plotting_2.pdf", "EMC5103_Lab5.ipynb", "EMC5103_Lab8.ipynb", "EMC5103_Lab9.ipynb"],
    },
    {
        "id": "t5",
        "number": 5,
        "title": "Descriptive statistics and visual summaries",
        "short": "Mean, median, mode, partitions, box plots and scatter plots",
        "sources": ["Mean_Median_Mode_Partition.pdf", "Plotting_1.pdf", "EMC5103_Lab2.ipynb", "EMC5103_Lab3.ipynb", "EMC5103_Lab4.ipynb"],
    },
    {
        "id": "t6",
        "number": 6,
        "title": "Multiple random variables",
        "short": "Joint, marginal, conditional distributions and independence",
        "sources": ["F-3.pdf", "Multiple Random Variables.pdf", "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 3 and 5"],
    },
    {
        "id": "t7",
        "number": 7,
        "title": "Expectation, moments and limit laws",
        "short": "Variance, covariance, MGF, inequalities, WLLN and CLT",
        "sources": ["Updated F-4.pdf", "Expectation, Variance and Covariance.pdf", "Probability Theory Notes.pdf", "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 3 and 5"],
    },
    {
        "id": "t8",
        "number": 8,
        "title": "Point estimation and estimator quality",
        "short": "Unbiasedness, MVUE, Cramer-Rao, MLE, efficiency and MSE",
        "sources": ["Updated F5.pdf", "Probability Theory Notes.pdf · syllabus", "Probability_Statistics_Quiz_Questions_1.pdf · Quiz 5", "Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf"],
    },
    {
        "id": "t9",
        "number": 9,
        "title": "Interval estimation",
        "short": "Confidence intervals, coverage and sample size",
        "sources": ["Interval_Estimation.pdf", "EMC5103_Lab12.ipynb", "Probability Theory Notes.pdf · syllabus", "Probability_Statistics_Quiz_Questions_1.pdf · Quiz 5"],
    },
    {
        "id": "t10",
        "number": 10,
        "title": "Hypothesis testing",
        "short": "Errors, critical regions, p-values, power and Neyman-Pearson",
        "sources": ["Testing of Hypothesis.pdf", "Probability_Statistics_Quiz_Questions_1.pdf · Quizzes 4 and 5", "Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf"],
    },
]

SOURCE_FILES = [
    "F-1.pdf", "F-2.pdf", "F-3.pdf", "Updated F-4.pdf", "Updated F5.pdf",
    "Probability Theory Notes.pdf", "Random Variable  Distribution Function.pdf",
    "Multiple Random Variables.pdf", "Expectation, Variance and Covariance.pdf",
    "Testing of Hypothesis.pdf", "Continuous_distribution.pdf", "Interval_Estimation.pdf",
    "Mean_Median_Mode_Partition.pdf", "Plotting_1.pdf", "Plotting_2.pdf",
    "Random_sample.pdf", "Random_sample (1).pdf",
    "Probability_Statistics_Quiz_Questions_1.pdf",
    "Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf",
    "EMC5103_Lab1.ipynb", "EMC5103_Lab2.ipynb", "EMC5103_Lab3.ipynb",
    "EMC5103_Lab4.ipynb", "EMC5103_Lab5.ipynb", "EMC5103_Lab6.ipynb",
    "EMC5103_Lab7.ipynb", "EMC5103_Lab8.ipynb", "EMC5103_Lab9.ipynb",
    "EMC5103_Lab_10.ipynb", "EMC5103_Lab12.ipynb",
]


def mcq(qid, section, source, prompt, options, answer, explain, tip):
    sec = THEORY_SECTIONS[section - 1]
    if not 0 <= answer < len(options):
        raise ValueError(f"Bad answer index for question {qid}")
    return {
        "id": qid,
        "type": "mcq",
        "section": section,
        "source": source,
        "prompt": prompt,
        "options": options,
        "answer": answer,
        "explain": explain,
        "tip": tip,
        "rationale": tip,
        "reinforce": f"Theory §{section} · {sec['title']}: {tip}",
    }


def tf(qid, section, source, prompt, truth, explain, tip):
    question = mcq(
        qid,
        section,
        source,
        prompt,
        ["True", "False"],
        0 if truth else 1,
        explain,
        tip,
    )
    question["type"] = "tf"
    return question
