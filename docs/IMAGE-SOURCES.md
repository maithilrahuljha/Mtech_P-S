# Verified external images

Eight concept illustrations are embedded in `index.html` using working external URLs. Each was fetched from the internet on **2026-12-09** with the image-search tool, saved locally, and checked with ImageMagick `identify` for a valid non-zero image. Each `<img>` has descriptive `alt` text, a caption with a source link, `loading="lazy"`, `referrerpolicy="no-referrer"`, and a `data-fallback` pointing to the committed local copy. If an external host ever fails, `assets/js/app.js` swaps in the local fallback.

The images illustrate concepts already present in the supplied notes; they are not used as sources for new theory or questions.

## 1 · Events inside a sample space — Theory §1

- External URL: `https://imgs.search.brave.com/yHBORpjE2EBVs_YS7Xy_rxfxm5PwsuxReO5USgnAs4s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0cy5saWJyZXRleHRzLm9yZy9AYXBpL2Rla2kvZmlsZXMvODIzNi9kNDRhODBiM2ZhZjYwZWZlMzY4NjY4MDI0ZWQ3N2Y5OGFiMzJiMzhiP3JldmlzaW9uPTE`
- Source page: <https://stats.libretexts.org/Bookshelves/Applied_Statistics/Business_Statistics_(OpenStax)/03:_Probability_Topics/3.05:_Venn_Diagrams>
- Local fallback: `assets/images/fallback/venn-events.jpg` — 488×330 JPEG
- Alt text: “Venn diagram showing a sample space S and two overlapping events A and B”
- Caption: “Events are subsets of a sample space; overlap means A ∩ B is non-empty.”

## 2 · Bayes / probability tree — Theory §2

- External URL: `https://imgs.search.brave.com/_dtiEjCs9x6PHpnPgilf4C9V2EJbgWTqdqnryX7XFCk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wcm9iYWJpbGl0eWFuZHN0YXRzLndvcmRwcmVzcy5jb20vd3AtY29udGVudC91cGxvYWRzLzIwMTcvMDkvYmF5ZXMtdHJlZS1tZWRpY2FsLXRlc3QtdmVyc2lvbi0yYS5qcGc_/dz01ODQmaD0zODg`
- Source page: <https://probabilityandstats.wordpress.com/2017/09/04/bayes-formula-gives-better-perspective-on-medical-testing/>
- Local fallback: `assets/images/fallback/bayes-tree.jpg` — 584×387 JPEG
- Alt text: “Probability tree for a medical test showing disease status and positive or negative test branches”
- Caption: “A tree organises prior and conditional branches; Bayes' theorem reverses the direction to find the posterior.”

## 3 · PMF and CDF — Theory §3

- External URL: `https://imgs.search.brave.com/0bRRZztDxcKYW34573fRQPgHDnktjEqLrtqDtnTXZxg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dXN1LmVkdS9tYXRoL3NjaG5laXQvU3RhdHNTdHVmZi9Qcm9iYWNpbGl0eS9waWN0dXJlcy9jb2xvcmRpc3RyaWJ1dGlvbmdyYXBocy5wbmc`
- Source page: <https://usu.edu/math/schneit/StatsStuff/Probability/probModels4>
- Local fallback: `assets/images/fallback/pmf-cdf.png` — 978×490 PNG
- Alt text: “Side-by-side bar chart of a discrete probability mass function and step graph of its cumulative distribution function”
- Caption: “A PMF gives point probabilities; a CDF accumulates them into a step function.”

## 4 · Normal density — Theory §4

- External URL: `https://imgs.search.brave.com/5xodcQLngF3v6ik1jwAgx40rRuZH6iD0pF9s9Y0dWOw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cuaXRsLm5pc3QuZ292L2Rpdjg5OC9oYW5kYm9vay9lZGEvc2VjdGlvbjMvZ2lmL25vcm1wZGYuZ2lm.jpeg`
- Source page: <https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm>
- Local fallback: `assets/images/fallback/normal-pdf.gif` — 380×280 GIF
- Alt text: “Bell-shaped standard normal probability density curve”
- Caption: “The normal density is one of the continuous models used in Lab 9; its mean and variance are confirmed by numerical integration.”

## 5 · Box plot and IQR — Theory §5

- External URL: `https://imgs.search.brave.com/swRiJq_Rkv3TdW-eVrce7l1x0zzIcg72RFgN4IIWnhI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ncmFkY29hY2guY29tL29wZW4tZWR1Y2F0aW9uYWwtcmVzb3VyY2VzL2RpYWdyYW1zL2JveC1wbG90LXdpdGgtaW50ZXJxdWFydGlsZS1yYW5nZS1hbmQtb3V0bGllcnMucG5n`
- Source page: <https://gradcoach.com/open-educational-resources/box-plot-example/>
- Local fallback: `assets/images/fallback/box-plot.png` — 2132×2400 PNG
- Alt text: “Box plot annotated with quartiles, interquartile range, whiskers and an outlier”
- Caption: “Box plots encode median, quartiles, IQR fences and possible outliers.”

## 6 · Scatter-plot association — Theory §6

- External URL: `https://imgs.search.brave.com/fb6MJaiw7kO-GGCKWK4eKAEN1-Dxl5qMEuUJFxZ-KxE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jaGVz/c211c2V1bS5vcmcv/d3AtY29udGVudC91/cGxvYWRzLzIwMTkv/MTAvc2NhdHRlci1w/bG90LWNvcnJlbGF0/aW9uLXdvcmtzaGVl/dC1sdXh1cnktaW5m/ZXJlbnRpYWwtc3Rh/dGlzdGljcy1vZi1z/Y2F0dGVyLXBsb3Qt/Y29ycmVsYXRpb24t/d29ya3NoZWV0Lmpw/Zw`
- Source page: <https://vereforlife.weebly.com/blog/positive-and-negative-correlation-scatter-plots>
- Local fallback: `assets/images/fallback/scatter-correlation.jpg` — 554×864 JPEG
- Alt text: “Scatter plots illustrating positive and negative correlation between two variables”
- Caption: “Scatter patterns visualise association between two variables; covariance measures only linear co-movement.”

## 7 · Confidence-interval coverage — Theory §9

- External URL: `https://imgs.search.brave.com/-rroKh9GUARHqoOhPmOJv0ONNYIpPAQY389GrevH7uE/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9zdGF0cy5saWJyZXRleHRzLm9yZy9AYXBpL2Rla2kvZmlsZXMvNDU2OTkvY2xpcGJvYXJkX2U2Nzk0NDQ2YTRiMzQyOGVjZTI1NDVmZWQwN2RhYjdiMC5wbmc_cmV2aXNpb249MQ`
- Source page: <https://stats.libretexts.org/Courses/Las_Positas_College/Math_40:_Statistics_and_Probability/07:_Confidence_Intervals_and_Sample_Size/7.02:_Confidence_Intervals_for_the_Mean_with_Known_Population_Standard_Deviation>
- Local fallback: `assets/images/fallback/confidence-interval.png` — 1004×332 PNG
- Alt text: “Normal curve with a central 95 percent confidence region shaded between two limits”
- Caption: “A confidence level is the central coverage area under the sampling distribution.”

## 8 · Critical region and p-value — Theory §10

- External URL: `https://imgs.search.brave.com/ioAY-AZvBqqDwnRcI9cPikHiM1HiG8_UcmZt4VwX9Ds/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aW1nYW5tYXRoLmItY2RuLm5ldC9pbWFnZXMvYmxvZy9oMi1tYXRoLWh5cG90aGVzaXMtdGVzdGluZy1jcml0aWNhbC1yZWdpb24tcC12YWx1ZS9jcml0aWNhbC1yZWdpb24tcC12YWx1ZS5zdmc`
- Source page: <https://timganmath.edu.sg/blog/h2-math-hypothesis-testing-critical-region-p-value>
- Local fallback: `assets/images/fallback/p-value-region.png` — 500×263 PNG
- Alt text: “Normal curves comparing a fixed critical region with an observed p-value tail area”
- Caption: “The critical region is fixed by α; the p-value tail area is computed from the observed statistic.”

## Verification method

1. `image_search` retrieved each URL and saved a local file, confirming the remote image loaded.
2. `identify -format '%f %wx%h %m'` confirmed each saved file is a valid image with non-zero dimensions.
3. The saved copies were committed under `assets/images/fallback/`.
4. `index.html` uses the external URL as `src`, with the committed copy as `data-fallback`; `app.js` performs the swap on `error`.
