"""Five hundred interactive website questions: fifty per theory section."""
from content_meta import mcq, tf
from topic_fact_bank import build_expanded_questions

BASE_SITE_QUESTIONS = [
    mcq(1, 1, "F-1 · Probability Theory Notes · Quiz 1",
        "A packet is recorded as late (L) or on time (O) on three consecutive days. Which statement correctly identifies a sample point, an event and the sample space?",
        ["A sample point is “exactly two late days”; an event is LLO; the sample space is {L, O}.",
         "A sample point is LLO; an event is {LLO, LOL, OLL}; the sample space is all 8 ordered triples.",
         "A sample point is all 8 triples; an event is LLO; the sample space is {L, O}.",
         "A sample point is the experiment; an event is “late on day 1”; the sample space is the three days."],
        1,
        "One performance gives one ordered triple (a sample point). An event is a set of sample points, and the sample space is the set of all 8 triples.",
        "A sample point is one outcome; an event is a subset of the sample space."),

    tf(2, 1, "Probability Theory Notes · Quiz 1 Q2, Q7, Q8",
       "The classical approach can be used directly to predict tomorrow's rainfall from historical rainfall frequencies because rain and no-rain are equally likely.",
       False,
       "Historical frequencies call for the empirical/relative-frequency approach. Classical probability needs equally likely outcomes.",
       "Classical probability needs equally likely outcomes; observed frequencies need the empirical approach."),

    mcq(3, 1, "Probability Theory Notes · Quiz 1 Q1",
        "Which set of statements matches Kolmogorov's axioms?",
        ["P(A) ≥ 0, P(S) = 1, and P(A ∪ B) = P(A) + P(B) for every pair A, B.",
         "P(A) > 0, P(S) ≤ 1, and additivity for disjoint events only.",
         "P(A) ≥ 0, P(S) = 1, and countable additivity for mutually exclusive events.",
         "P(A) ≤ 1, P(∅) = 1, and additivity for independent events."],
        2,
        "Non-negativity, unit probability for the sample space, and additivity over mutually exclusive events are the axioms; the union rule for arbitrary events also subtracts the intersection.",
        "The axioms are non-negativity, P(S)=1, and additivity for mutually exclusive events."),

    mcq(4, 1, "Probability Theory Notes · Quiz 1 Q5",
        "In a 13-card bridge hand, what is the probability of exactly 9 cards from one specified suit, say hearts?",
        ["C(13,9) × C(39,4) / C(52,13)",
         "4 × C(13,9) × C(39,4) / C(52,13)",
         "C(39,9) × C(13,4) / C(52,13)",
         "C(13,9) / C(52,13)"],
        0,
        "Choose 9 of the 13 hearts and 4 of the other 39 cards; divide by all C(52,13) hands. The factor 4 would count any of the four suits.",
        "Counting uses favourable equally likely hands divided by all equally likely hands."),

    tf(5, 1, "Probability Theory Notes · Quiz 1 Q3",
       "For any event A, the events A and A^c are mutually exclusive and exhaustive, so P(A) + P(A^c) = 1.",
       True,
       "A and its complement have empty intersection and their union is S; by additivity and P(S)=1 their probabilities sum to 1.",
       "Complementary events are disjoint and together make the whole sample space."),

    mcq(6, 2, "Probability Theory Notes · Quiz 2 Q1",
        "P(A) = 1/2, P(A ∪ B) = 3/5 and P(A | B) = 2/5. Find P(B).",
        ["1/6", "1/5", "1/4", "1/3"],
        0,
        "P(A∩B) = (2/5)P(B). Then 3/5 = 1/2 + P(B) − (2/5)P(B), so 1/10 = (3/5)P(B) and P(B) = 1/6.",
        "Use P(A∪B)=P(A)+P(B)−P(A∩B) and P(A∩B)=P(A|B)P(B)."),

    mcq(7, 2, "Probability Theory Notes · Quiz 5 Q4",
        "A disease has 1% prevalence. A test is 99% sensitive and has a 5% false-positive rate. Approximately what is P(disease | positive test)?",
        ["0.99", "0.167", "0.050", "0.010"],
        1,
        "Numerator = 0.01 × 0.99 = 0.0099; denominator = 0.0099 + 0.99 × 0.05 = 0.0594; posterior ≈ 0.167.",
        "Bayes' theorem combines prior, likelihood and total probability of the evidence."),

    tf(8, 2, "Probability Theory Notes · Quiz 2 Q4",
       "If P(A) > P(B) > 0 and P(A∩B) > 0, then P(A | B) > P(B | A).",
       True,
       "Both conditional probabilities have numerator P(A∩B); dividing by the smaller P(B) gives the larger value.",
       "P(A|B)=P(A∩B)/P(B) and P(B|A)=P(A∩B)/P(A); compare the denominators."),

    mcq(9, 2, "Probability Theory Notes · Quiz 5 Q3",
        "For a partition B1, …, Bk of S, which expression is the law of total probability?",
        ["P(A) = Σ_i P(A | Bi) P(Bi)",
         "P(A) = Σ_i P(Bi | A) P(A)",
         "P(A) = Π_i P(A | Bi)",
         "P(A) = Σ_i P(A ∩ Bi) / P(A)"],
        0,
        "Partition A into A∩Bi and sum: P(A)=Σ P(A∩Bi)=Σ P(A|Bi)P(Bi).",
        "Total probability averages conditional probabilities over a partition."),

    tf(10, 2, "Probability Theory Notes · Quiz 3 Q7, Q13",
        "If P(A | B) = P(A), then A and B must be mutually exclusive.",
        False,
        "P(A|B)=P(A) is the definition of independence (for P(B)>0). Mutually exclusive events with positive probability are dependent.",
        "Unchanged conditional probability means independence, not mutual exclusivity."),

    mcq(11, 3, "Random Variable notes · Quiz 2 Q8",
        "Which quantity is necessarily a discrete random variable?",
        ["Lifetime of a light bulb", "Number of defective items in a sample of 20", "Amount of rainfall in a day", "Height of a randomly chosen person"],
        1,
        "It can take only the finite set {0, 1, …, 20}; the other three are measurements on intervals.",
        "Discrete variables take finite or countably many values; continuous variables fill intervals."),

    mcq(12, 3, "Random Variable notes · Quiz 2 Q10",
        "Which property is NOT required for a valid CDF F(x)?",
        ["Non-decreasing", "Right-continuous", "Limits 0 at −∞ and 1 at +∞", "Strictly increasing"],
        3,
        "A CDF may be flat (discrete distributions give step functions), so strict increase is not required.",
        "A CDF is non-decreasing and right-continuous, but it may have flat parts."),

    tf(13, 3, "Random Variable notes · Quiz 2 Q9",
        "For a continuous random variable, a density can exceed 1 even though P(X = x) = 0 for every x.",
        True,
        "A density is probability per unit length, not a point probability; a single point has zero interval width.",
        "A PDF may exceed 1; point probabilities for continuous variables are always 0."),

    mcq(14, 3, "Random_sample.pdf · EMC5103_Lab9",
        "Using inverse transformation with U ~ Uniform(0,1) and exponential CDF F(x)=1−e^(−λx), which generated value X is correct?",
        ["−ln(1−U)/λ", "−λ ln(1−U)", "1−e^(−λU)", "e^(−λU)"],
        0,
        "Set U = 1−e^(−λX), so e^(−λX)=1−U and X = −ln(1−U)/λ.",
        "Inverse-CDF sampling solves U=F(X) for X."),

    tf(15, 3, "Random Variable notes · Quiz 3 Q1, Q6",
        "A PMF gives P(X=x) for a discrete variable, while a PDF value f(x) is itself P(X=x) for a continuous variable.",
        False,
        "A PMF gives point probabilities; a PDF is a density whose integral over an interval gives probability.",
        "PMF → point probability; PDF → density, and probabilities come from integrals."),

    mcq(16, 4, "Continuous_distribution.pdf · EMC5103_Lab8",
        "If X ~ Uniform(a,b) has constant density c on [a,b], what is c?",
        ["b−a", "1/(b−a)", "(a+b)/2", "(b−a)^2/12"],
        1,
        "Total area must be 1: c × (b−a) = 1, hence c = 1/(b−a).",
        "Normalisation means the area under a density over its support equals 1."),

    mcq(17, 4, "Continuous_distribution.pdf · EMC5103_Lab8",
        "In Lab 8 the exponential rate is λ = 0.5. What is F(2) = P(X ≤ 2)?",
        ["0.368", "0.632", "0.500", "0.865"],
        1,
        "F(2)=1−e^(−0.5×2)=1−e^(−1)≈0.632; the survival probability is 0.368.",
        "For Exponential(λ), F(x)=1−e^(−λx) and P(X>x)=e^(−λx)."),

    tf(18, 4, "Random Variable notes · Quiz 5 Q13",
        "For a continuous distribution, P(a < X ≤ b) = F(b) − F(a).",
        True,
        "The CDF accumulates probability up to a point, so subtracting gives the interval probability.",
        "Interval probabilities come from differences of the CDF."),

    mcq(19, 4, "EMC5103_Lab9.ipynb",
        "Lab 9 numerically integrates x·normal_dist(x) with μ = 10 and σ = 20. What value should the integral return?",
        ["0", "10", "20", "400"],
        1,
        "E[X] for a normal distribution is μ, so the weighted integral returns 10; E[X^2]−E[X]^2 would return σ^2 = 400.",
        "The mean of a distribution is E[X], while variance is E[X^2]−E[X]^2."),

    tf(20, 4, "Plotting_2.pdf · EMC5103_Lab5",
        "A P-P/empirical-CDF check compares cumulative probabilities; for a discrete sample the CDF is a step function.",
        True,
        "The plotting handout builds cumulative probabilities from sorted sample values, and discrete CDFs jump at support points.",
        "An empirical CDF is a step function; a P-P plot compares cumulative probabilities."),

    mcq(21, 5, "Mean_Median_Mode_Partition.pdf · EMC5103_Lab2",
        "Lab 2 uses class intervals (0,10), …, (50,60) with frequencies [12,18,27,20,17,6]. What is the grouped-data mean?",
        ["24.5", "28.0", "30.5", "35.0"],
        1,
        "Weighted midpoints sum to 2800 and total frequency is 100, so the mean is 28.0.",
        "Grouped mean = Σ(midpoint × frequency) / Σfrequency."),

    mcq(22, 5, "Mean_Median_Mode_Partition.pdf · EMC5103_Lab3",
        "For Lab 3's quartile data, N = 500, Q1 lies in (20,30), cumulative frequency before the class is 100, class frequency is 200 and h = 10. What is Q1?",
        ["18.75", "21.25", "25.00", "30.00"],
        1,
        "Q1 = 20 + 10 × (125−100)/200 = 21.25.",
        "Grouped quartiles use l + h × (position − previous cumulative frequency)/class frequency."),

    tf(23, 5, "Plotting_1.pdf · EMC5103_Lab4",
        "With Tukey's rule, box-plot whiskers reach the most extreme data values within 1.5 × IQR of the quartiles; more extreme points are flagged as outliers.",
        True,
        "The plotting handout defines IQR and the 1.5×IQR fences for outliers.",
        "Box-plot fences are Q1−1.5×IQR and Q3+1.5×IQR."),

    mcq(24, 5, "Plotting_1.pdf · EMC5103_Lab4",
        "A scatter plot rises from left to right. What sign of covariance/association does this suggest?",
        ["Positive", "Negative", "Zero", "Undefined"],
        0,
        "Increasing together indicates positive association; a downward pattern would indicate negative association.",
        "Upward scatter indicates positive association; downward scatter indicates negative association."),

    tf(25, 5, "Mean_Median_Mode_Partition.pdf · EMC5103_Lab3",
        "The modal class has the largest frequency, and the grouped mode formula also uses the frequencies of the neighbouring classes.",
        True,
        "Lab 3 uses f1 (modal frequency), f0 (preceding) and f2 (succeeding) in the interpolation formula.",
        "Grouped mode uses the modal class and its two neighbouring frequencies."),

    mcq(26, 6, "Multiple Random Variables.pdf · Quiz 3 Q17",
        "How is the marginal distribution of X obtained from a joint distribution?",
        ["Differentiate the joint CDF", "Sum or integrate the joint distribution over Y", "Multiply the two marginal CDFs", "Apply Bayes' theorem"],
        1,
        "p_X(x)=Σ_y p(x,y) for discrete variables and f_X(x)=∫ f(x,y)dy for continuous variables.",
        "Marginalisation removes the other variable by summing or integrating."),

    mcq(27, 6, "Multiple Random Variables.pdf · Quiz 5 Q10",
        "A joint density is f(x,y)=c(x+y) on the unit square 0≤x,y≤1. What is c?",
        ["0.5", "1", "2", "4"],
        1,
        "∫∫(x+y)dxdy = 1/2 + 1/2 = 1, so c = 1.",
        "A joint density must integrate to 1 over its whole domain."),

    tf(28, 6, "Expectation, Variance and Covariance.pdf · Quiz 5 Q21",
        "Independence implies zero covariance, and zero covariance always implies independence.",
        False,
        "The first implication is true, but the converse fails in general (for example X symmetric on (−1,1) and Y=X^2).",
        "Independence ⇒ Cov = 0, but Cov = 0 does not generally imply independence."),

    mcq(29, 6, "Multiple Random Variables.pdf · Quiz 3 Q9",
        "What is Cov(aX + b, cY + d) in terms of Cov(X,Y)?",
        ["ac·Cov(X,Y)", "abcd·Cov(X,Y)", "ac·Cov(X,Y) + bd", "Cov(X,Y)"],
        0,
        "Shifts b and d drop out of centred products; scale factors a and c multiply.",
        "Adding constants does not change covariance; multiplying scales it by the product of the multipliers."),

    tf(30, 6, "Multiple Random Variables.pdf · Quiz 5 Q23",
        "If X and Y are independent, their joint PMF factorises as p(x,y)=p_X(x)p_Y(y).",
        True,
        "Factorisation of the joint distribution is the defining product rule for independence.",
        "Independence means the joint distribution is the product of the marginals."),

    mcq(31, 7, "Expectation, Variance and Covariance.pdf · Quiz 3 Q2, Q21",
        "Which function yields E[X^n] from its nth derivative evaluated at zero?",
        ["Probability generating function", "Characteristic function", "Moment generating function", "Cumulative distribution function"],
        2,
        "M(t)=E[e^(tX)] and M^(n)(0)=E[X^n]; the PGF is E[s^X] and the characteristic function is E[e^(itX)].",
        "The MGF generates moments by differentiation at t=0."),

    mcq(32, 7, "Expectation, Variance and Covariance.pdf · Quiz 5 Q18",
        "Which identity gives Var(X)?",
        ["√E[X^2]", "E[X]^2", "E[X^2] + E[X]^2", "E[X^2] − E[X]^2"],
        3,
        "Variance is the mean of the square minus the square of the mean.",
        "Var(X)=E[X^2]−E[X]^2."),

    tf(33, 7, "Probability Theory Notes · Quiz 5 Q15, Q22, Q25",
        "Markov's inequality applies to non-negative random variables, while Chebyshev's inequality gives an upper bound on tail distance from the mean.",
        True,
        "P(X≥a)≤E[X]/a for X≥0; Chebyshev applies Markov to (X−μ)^2 and gives P(|X−μ|≥kσ)≤1/k².",
        "Markov needs X≥0; Chebyshev bounds deviations in standard-deviation units."),

    mcq(34, 7, "Probability Theory Notes · Quiz 5 Q25",
        "The weak law of large numbers says the sample mean converges to μ in probability. Which inequality gives the usual proof?",
        ["Markov's inequality alone", "Chebyshev's inequality", "Jensen's inequality", "Bayes' theorem"],
        1,
        "P(|Xbar−μ|≥ε) ≤ σ²/(nε²) → 0 is a Chebyshev bound.",
        "WLLN follows from Chebyshev: Var(Xbar)=σ²/n tends to 0."),

    tf(35, 7, "Probability Theory Notes · Quiz 5 Q14",
        "For large n, the CLT says the sample mean of i.i.d. finite-variance variables is approximately normal, even when the original distribution is not normal.",
        True,
        "Xbar is approximately N(μ, σ²/n) for large n; finite variance is required.",
        "CLT gives an approximate normal sampling distribution for large i.i.d. samples."),

    mcq(36, 8, "Updated F5.pdf · Quiz 5 Q17",
        "Which condition defines an unbiased estimator θhat of θ?",
        ["θhat always equals θ", "E[θhat] = θ", "Var(θhat) = 0", "MSE(θhat) is minimised over all estimators"],
        1,
        "Unbiasedness is about expectation: E[θhat]=θ for every θ.",
        "Unbiased means the estimator's expectation equals the target parameter."),

    mcq(37, 8, "Probability Theory Notes · Quiz 5 Q8",
        "What does the Cramer-Rao inequality provide for an unbiased estimator?",
        ["An upper bound on bias", "A confidence interval", "A lower bound on variance", "A significance test"],
        2,
        "Var(θhat) ≥ 1/(n I(θ)); an estimator attaining it is efficient.",
        "Cramer-Rao gives a lower bound on the variance of unbiased estimators."),

    tf(38, 8, "Updated F5.pdf · Quiz 5 Q19",
        "MSE(θhat) = Var(θhat) + Bias(θhat)^2; therefore MSE equals variance for an unbiased estimator.",
        True,
        "The bias term is zero for an unbiased estimator, leaving only variance.",
        "MSE decomposes into variance plus squared bias."),

    mcq(39, 8, "Probability Theory Notes · Quiz 5 Q9",
        "What is an MVUE?",
        ["The estimator with the smallest bias", "Among unbiased estimators, the one with smallest variance", "The estimator with smallest variance among all estimators", "An estimator that always reaches the Cramer-Rao bound"],
        1,
        "MVUE means minimum-variance unbiased estimator; it need not attain the CRLB.",
        "MVUE minimises variance within the unbiased class."),

    tf(40, 8, "Probability Theory Notes · syllabus · Book-1",
        "For a one-to-one transformation g, if θhat maximises the likelihood for θ, then g(θhat) maximises the induced likelihood for g(θ).",
        True,
        "This is the invariance property of maximum likelihood estimation listed in the course outline.",
        "MLE invariance lets a maximiser be transformed along with the parameter."),

    mcq(41, 9, "Interval_Estimation.pdf · Quiz 5 Q2, Q12",
        "Which statement gives the correct long-run interpretation of a 95% confidence interval?",
        ["95% of the observed data lie inside the interval.", "For a fixed computed interval, there is a 95% probability that the fixed parameter lies inside it.", "95% of intervals constructed by this procedure contain the true parameter.", "The estimator is unbiased with probability 0.95."],
        2,
        "The confidence level is a coverage probability of the interval-producing procedure before the sample is observed.",
        "Confidence level describes long-run coverage of the procedure, not a probability for a fixed interval."),

    mcq(42, 9, "Interval_Estimation.pdf · EMC5103_Lab12",
        "In Lab 12, xbar = 2.6, σ = 0.3, n = 36 and z_(α/2) = 1.96. What is the margin of error?",
        ["0.049", "0.098", "0.196", "0.588"],
        1,
        "ME = 1.96 × 0.3 / √36 = 1.96 × 0.05 = 0.098.",
        "Known-σ margin of error = z_(α/2) × σ / √n."),

    tf(43, 9, "Interval_Estimation.pdf · Quiz 5 Q2",
        "With confidence and σ fixed, halving the width of a confidence interval requires about four times the sample size.",
        True,
        "Width is proportional to 1/√n, so n must be multiplied by 2² = 4.",
        "CI width scales with 1/√n; halving width needs 4n observations."),

    mcq(44, 9, "Interval_Estimation.pdf · Book-1",
        "When σ is unknown and the sample is small, which critical value replaces z in a mean confidence interval?",
        ["z with known σ", "t with n−1 degrees of freedom", "χ² with n degrees of freedom", "F with n−1 and n−1 degrees of freedom"],
        1,
        "Estimating σ by s introduces t variability with n−1 degrees of freedom.",
        "Unknown σ and small n lead to the t distribution with n−1 df."),

    tf(45, 9, "Probability Theory Notes · syllabus",
        "Coverage probability is the probability, before observing the sample, that the random interval contains the true parameter.",
        True,
        "The interval endpoints are random before sampling; coverage is their long-run success rate.",
        "Coverage probability is a property of the random interval procedure."),

    mcq(46, 10, "Testing of Hypothesis.pdf · Quiz 4 Q1, Q10",
        "The size (area) of a critical region equals which quantity?",
        ["α = P(reject H0 | H0 true)", "β = P(fail to reject H0 | H0 false)", "1 − β", "The sample size"],
        0,
        "The level α is chosen before the test and equals the probability of a Type I error.",
        "The critical-region area under H0 is the significance level α."),

    mcq(47, 10, "Testing of Hypothesis.pdf · Quiz 4 Q3, Q5",
        "For a simple H0 against a simple H1, what does the Neyman-Pearson lemma provide?",
        ["A most powerful test at level α", "An unbiased estimator", "A confidence interval", "A minimum-variance unbiased estimator"],
        0,
        "The likelihood-ratio test is most powerful at the chosen level for simple versus simple hypotheses.",
        "Neyman-Pearson gives the most powerful simple-vs-simple test at fixed α."),

    tf(48, 10, "Testing of Hypothesis.pdf · Quiz 4 Q9",
        "If the test statistic does not fall in the critical region, H0 has been proved true and should be accepted.",
        False,
        "The correct conclusion is 'fail to reject H0'; absence of evidence against H0 is not proof of H0.",
        "Say 'fail to reject H0', not 'accept H0 as proven'."),

    mcq(49, 10, "Testing of Hypothesis.pdf · Quiz 5 Q5",
        "If the probability of a Type II error is β, what is the power of the test?",
        ["α", "β", "1 − β", "1 − α"],
        2,
        "Power = P(reject H0 | H0 false) = 1 − β.",
        "Power is the complement of the Type II error probability."),

    tf(50, 10, "Testing of Hypothesis.pdf · Quiz 4 Q2",
        "At α = 0.05, a two-tailed test splits the rejection probability as α/2 in each tail.",
        True,
        "For a two-sided alternative the critical region lies in both tails, e.g. |z| > 1.96 for a standard normal test.",
        "Two-tailed tests put α/2 in each tail."),
]


EXPANDED_SITE_QUESTIONS = build_expanded_questions()
_COMBINED = []
for _q in BASE_SITE_QUESTIONS:
    _q["_base"] = True
    _COMBINED.append(_q)
for _q in EXPANDED_SITE_QUESTIONS:
    _q["_base"] = False
    _COMBINED.append(_q)

# Keep the original five hand-written questions first inside each topic, then append
# the 45 generated questions for that same topic. Re-number the final bank 1–500.
_COMBINED.sort(key=lambda q: (q["section"], not q["_base"], q["id"]))
SITE_QUESTIONS = []
for _new_id, _q in enumerate(_COMBINED, 1):
    _q["id"] = _new_id
    _q.pop("_base", None)
    SITE_QUESTIONS.append(_q)

if len(SITE_QUESTIONS) != 500:
    raise RuntimeError("Website question bank must contain 500 questions")
for _section in range(1, 11):
    _count = sum(q["section"] == _section for q in SITE_QUESTIONS)
    if _count != 50:
        raise RuntimeError(f"Section {_section} must contain 50 questions, found {_count}")
