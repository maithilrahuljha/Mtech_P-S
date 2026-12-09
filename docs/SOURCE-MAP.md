# Source map

All theory, the 500 website questions (50 per topic), the 30 assignment-PDF questions, the 20 quiz-PDF questions and the 500-question topic-bank PDF trace to the supplied Google Drive folder: <https://drive.google.com/drive/folders/1J6QkoBNov8Ks0VbEpSLTwpQHQ4aNyoW2?usp=drive_link>.

The site follows the note order **F-1 → F-2 → F-3 → Updated F-4 → Updated F5**, with the named topic handouts and Lab notebooks inserted where they supply examples, plots and computations. No concept from outside these files is used. External images are illustrative only.

| Theory § | Title | Primary supplied sources |
|---|---|---|
| 1 | Probability foundations | `F-1.pdf`; `Probability Theory Notes.pdf` (course outline); `Probability_Statistics_Quiz_Questions_1.pdf` Quiz 1 |
| 2 | Conditional probability and Bayes | `F-1.pdf`; `Probability Theory Notes.pdf`; Quiz pack Quizzes 2 and 5 |
| 3 | Random variables and distribution functions | `F-2.pdf`; `Random Variable  Distribution Function.pdf`; `Random_sample.pdf`; `Random_sample (1).pdf`; `EMC5103_Lab_10.ipynb` |
| 4 | Continuous distributions and lab plots | `Continuous_distribution.pdf`; `Plotting_2.pdf`; `EMC5103_Lab5.ipynb`; `EMC5103_Lab8.ipynb`; `EMC5103_Lab9.ipynb` |
| 5 | Descriptive statistics and visual summaries | `Mean_Median_Mode_Partition.pdf`; `Plotting_1.pdf`; `EMC5103_Lab2.ipynb`; `EMC5103_Lab3.ipynb`; `EMC5103_Lab4.ipynb` |
| 6 | Multiple random variables | `F-3.pdf`; `Multiple Random Variables.pdf`; Quiz pack Quizzes 3 and 5 |
| 7 | Expectation, moments and limit laws | `Updated F-4.pdf`; `Expectation, Variance and Covariance.pdf`; `Probability Theory Notes.pdf` syllabus; Quiz pack Quizzes 3 and 5 |
| 8 | Point estimation and estimator quality | `Updated F5.pdf`; `Probability Theory Notes.pdf` syllabus; Quiz pack Quiz 5; `Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf` |
| 9 | Interval estimation | `Interval_Estimation.pdf`; `EMC5103_Lab12.ipynb`; `Probability Theory Notes.pdf` syllabus; Quiz pack Quiz 5 |
| 10 | Hypothesis testing | `Testing of Hypothesis.pdf`; Quiz pack Quizzes 4 and 5; `Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf` |

## Complete supplied-file inventory used

**Lecture bundles:** `F-1.pdf`, `F-2.pdf`, `F-3.pdf`, `Updated F-4.pdf`, `Updated F5.pdf`.

**Named lecture/topic handouts:** `Probability Theory Notes.pdf`, `Random Variable  Distribution Function.pdf`, `Multiple Random Variables.pdf`, `Expectation, Variance and Covariance.pdf`, `Testing of Hypothesis.pdf`, `Continuous_distribution.pdf`, `Interval_Estimation.pdf`, `Mean_Median_Mode_Partition.pdf`, `Plotting_1.pdf`, `Plotting_2.pdf`, `Random_sample.pdf`, `Random_sample (1).pdf`.

**Question bank / reference:** `Probability_Statistics_Quiz_Questions_1.pdf`, `Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf`.

**Lab notebooks:** `EMC5103_Lab1.ipynb`, `EMC5103_Lab2.ipynb`, `EMC5103_Lab3.ipynb`, `EMC5103_Lab4.ipynb`, `EMC5103_Lab5.ipynb`, `EMC5103_Lab6.ipynb`, `EMC5103_Lab7.ipynb`, `EMC5103_Lab8.ipynb`, `EMC5103_Lab9.ipynb`, `EMC5103_Lab_10.ipynb`, `EMC5103_Lab12.ipynb`.

## How the source files were read

- The 80-question revision PDF has a text layer and was parsed directly.
- The Lab notebooks were read as JSON cells; outputs were ignored, leaving markdown and code.
- Most lecture PDFs are image-only. They were rendered locally and OCR'd to recover headings, formulas and topic order; typed passages such as the EMC5103 syllabus and `Multiple Random Variables.pdf` were especially clear.
- The supplied textbook was used only to confirm definitions already listed in the course outline and quiz pack.

## Question distribution

| Set | Count | Per section | Types | Difficulty |
|---|---:|---:|---|---|
| Website interactive quiz | 500 | 50 | MCQ + True/False | Exam level, modelled on lab and assignment questions |
| Assignment PDF | 30 | 3 | MCQ + True/False | One level up: multi-step and interpretation items |
| Quick-check quiz PDF | 20 | 2 | MCQ + True/False | One level up: short concept checks with answer key |
| Topic-bank PDF | 500 | 50 | MCQ + True/False | Offline copy of the full website quiz with answer key |

Every question object in `assets/js/questions.js` contains `section`, `source`, `explain`, `rationale` and `reinforce`. The website shows the full answer key after submission and displays `reinforce` for every wrong answer with a link to `t1`–`t10`. The additional 450 website questions are generated from `tools/topic_fact_bank.py`: nine source-linked fact cards per topic, each expanded into three MCQ and two True/False items.
