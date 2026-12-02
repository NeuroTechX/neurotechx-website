---
title: "Electrophysiological Brain Age and Population Biomarkers"
description: "How resting-state M/EEG predicts chronological age at population scale, what our ongoing foundation-model benchmark extension on TDBRAIN and HBN shows, lessons from Inria and Roche, and statistical pitfalls learned from MRI."
module: bci
sourceUrl: ""
---
*Written November 2026 for NeuroTechX. Pairs with [Modern EEG Decoding](/learn/modern-decoding), the open [M/EEG Brain-Age Benchmark](https://meeg-ml-benchmarks.github.io/brain-age-benchmark-paper/), and [`coffeine`](https://coffeine-labs.github.io/coffeine/).*

## Why electrophysiological brain age matters

Most "brain age" research started with T1-weighted structural MRI: a regression model learns to predict chronological age (`ŷ`) from cortical thickness or grey-matter volume in healthy volunteers, and researchers test whether the residual `Δ = ŷ - y` ("brain-age delta" or "brain-age gap") differs in neurological or psychiatric cohorts. [(1, 2)](#references)

Moving that paradigm to **resting-state electroencephalography (EEG) and magnetoencephalography (MEG)** serves two distinct roles that structural MRI cannot easily fill:

1.  **Clinical and trial utility in electrophysiology.** MRI measures macroscopic anatomy; M/EEG measures millisecond synaptic and oscillatory physiology directly (individual alpha peak frequency slowing, `1/f` aperiodic slope flattening, beta and theta power shifts, and inter-regional phase or envelope coupling). Because scalp EEG is non-invasive, portable, and orders of magnitude cheaper than an MRI scan, it can be recorded at the bedside, in outpatient clinics, in low-resource settings, or repeatedly across visits in pharmacological trials to monitor central nervous system (CNS) target engagement and disease progression. [(3, 4, 5)](#references)
2.  **Population-level normative measures.** Large multi-country resting-state EEG initiatives (such as the 9-country, 1,965-participant HarMNqEEG norming effort and multi-cohort benchmarks spanning Cam-CAN, LEMON, TUAB, TDBRAIN, and HBN) treat oscillatory and spatial-covariance spectra much like paediatric growth charts: characterizing typical maturation and ageing curves across the human lifespan so clinicians and epidemiologists can quantify where a recording sits relative to age- and site-matched peers. [(3, 6, 7)](#references)

## The Gramfort and Engemann M/EEG Brain-Age Benchmark

A major practical barrier in M/EEG biomarker work used to be anatomical source reconstruction: computing cortical source power ordinarily requires an individual structural MRI and forward head model, which clinical EEG cohorts almost never have.

In two foundational studies from Inria Saclay, **David Sabbagh, Denis Engemann, Alexandre Gramfort, Hubert Banville**, and colleagues showed how statistical geometry bypasses that bottleneck:

-   **Filter-bank Riemannian covariance regression ([`coffeine`](https://coffeine-labs.github.io/coffeine/)).** Instead of solving an ill-posed inverse problem on an MRI mesh, raw sensor signals are filtered into canonical frequency bands (delta, theta, alpha, beta, gamma), regularized spatial covariance matrices are estimated in each band, projected onto the **Riemannian tangent space** (which log-linearizes multiplicative electromagnetic leadfield mixing), and fed into ridge regression. Sabbagh et al. (2020) proved mathematically and empirically that this sensor-space Riemannian model is statistically consistent under biophysical generative models of M/EEG and approaches the accuracy of individual-MRI source imaging without needing an MRI. [(8)](#references)
-   **The reusable M/EEG Brain-Age Benchmark ([meeg-ml-benchmarks.github.io/brain-age-benchmark-paper](https://meeg-ml-benchmarks.github.io/brain-age-benchmark-paper/)).** Engemann et al. (2022) standardized BIDS-compatible evaluation (`MNE-BIDS-Pipeline`, `0.1-49 Hz` bandpass, `200 Hz` resampling, `10 s` `AutoReject` epochs, 10-fold cross-validation) across more than 2,500 resting-state recordings, comparing hand-crafted `mne-features`, filter-bank Riemannian regression (`coffeine`), and end-to-end deep convolutional networks (`ShallowFBCSPNet` and `Deep4Net` in [Braindecode](https://braindecode.org/)). [(3)](#references)

Reference 10-fold cross-validation results reported by **Engemann et al. (2022)** [(3)](#references):

| Cohort (modality) | Filter-bank Riemann (`coffeine`) | `Deep4Net` (supervised CNN) |
| :--- | :--- | :--- |
| **Cam-CAN** (MEG) | `R² = 0.745` (`MAE = 7.30 yr`) | `R² = 0.631` (`MAE = 8.74 yr`) |
| **TUAB** (clinical EEG) | `R² = 0.564` (`MAE = 8.25 yr`) | `R² = 0.604` (`MAE = 7.75 yr`) |
| **LEMON** (`n = 227`, research EEG) | `R² = 0.536` (`MAE = 10.78 yr`) | `R² = 0.685` (`MAE = 7.75 yr`) |

Filter-bank Riemannian regression matched or outperformed supervised deep networks at a fraction of the compute cost while providing a transparent, BIDS-reproducible baseline.

## Extending the benchmark to foundation models and large EEG cohorts (work in progress)

> **Work-in-progress note (November 2026):** The findings in this section come from ongoing, unpublished NeuroTechX contributor research extending the [Engemann et al. (2022)](https://doi.org/10.1016/j.neuroimage.2022.119521) codebase rather than a re-execution of its four original cohorts (Cam-CAN, CHBP, and TUAB were not re-run locally; LEMON was preprocessed locally for a 120-subject unified-harness subset). New evaluations run on our hardware cover **TDBRAIN-V3.1** (`n = 1,285`, resting-state chronological-age regression across ages `5` to `83`, distinct from any blinded diagnostic challenge) and **Healthy Brain Network / HBN** (`n = 2,537`, ages `5.0` to `21.9`), using the same `MNE-BIDS-Pipeline` (`0.1-49 Hz`, `200 Hz`, `10 s` `AutoReject` epochs) and `RidgeCV` 10-fold cross-validation (`seed = 42`) protocol. [(3, 15, 16)](#references)

### 1. Classical covariance baseline on two new cohorts (and the age-range MAE trap)

Running `coffeine` filter-bank Riemannian regression (7 frequency bands, regularized covariances, `RidgeCV`) on the two added cohorts confirms strong out-of-fold scaling:

-   **Adult-lifespan cohort (`TDBRAIN-V3.1`, `n = 1,285`, ages `5` to `83`):** **`R² = 0.737`**, `MAE = 7.56 yr` across a ~78-year age span.
-   **Paediatric developmental cohort (`HBN`, `n = 2,537`, ages `5.0` to `21.9`):** **`R² = 0.61 ± 0.03`**, `MAE = 1.69 ± 0.08 yr` across a ~17-year age span. Within NeuroTechX, the Child Mind Institute's Healthy Brain Network EEG dataset also powered the **October 2022 NeuroTechX Global Hackathon [Brain-Age Prediction Challenge](https://tailor-network.eu/brain-age-prediction-challenge/)** ([see our hackathon history](/about#hackathons)), co-organized with Sylvain Chevallier, Université Paris-Saclay, Inria, and TAILOR on CodaLab, where top entries already combined filter-bank Riemannian features, spectral features, and `Deep4Net`; here we scale HBN up to `n = 2,537` inside the unified BIDS and foundation-model harness. [(18)](#references)

Notice why those two MAEs (`1.69 yr` vs. `7.56 yr`) should **never** be placed side by side as if the paediatric model were four times more accurate: HBN spans ~17 years whereas TDBRAIN spans ~78 years. Comparing raw MAE across cohorts with different age variance is one of the most common reporting errors in the brain-age literature; `R²` (or MAE normalized by cohort age dispersion) tells the honest story (`0.61` vs. `0.737`).

### 2. Classical covariance geometry beats every frozen foundation model tested

Plugging frozen embeddings from both **EEG-specific foundation models** (`LaBraM`, `BIOT`, `LuMamba`, `REVE`, `ZUNA`) and **generic time-series foundation models** (`Mantis`, `MOMENT`, `Chronos-Bolt`) into a `RidgeCV` head on the **exact same 10 cross-validation folds** of `TDBRAIN-V3.1` (`n = 1,285`, `seed = 42`) yields a striking apples-to-apples ordering *(one additional generic time-series model from our internal suite is withheld here pending licence-attribution clearance)*:

| Rank | Model | Family | 10-fold `R²` (`TDBRAIN-V3.1`, `n = 1,285`) |
| :--- | :--- | :--- | :--- |
| 1 | **`coffeine` filter-bank Riemann** | **Classical SPD covariance** | **`0.737`** |
| 2 | `Mantis` | Generic time-series FM | `0.691` |
| 3 | `LaBraM` | EEG foundation model | `0.665` |
| 4 | `MOMENT` | Generic time-series FM | `0.648` |
| 5 | `BIOT` | EEG foundation model | `0.640` |
| 6 | `LuMamba` | EEG foundation model | `0.633` |
| 7 | `Chronos-Bolt` | Generic time-series FM | `0.597` |
| 8 | `REVE` | EEG foundation model | `0.591` |
| 9 | `ZUNA` | EEG foundation model | `0.574` |

Three practical lessons stand out:

-   **The classical Riemannian baseline (`R² = 0.737`) outperforms every frozen foundation model tested.**
-   **EEG-specific and generic time-series foundation models interleave.** The strongest frozen backbone (`Mantis`, `R² = 0.691`) was never pretrained on EEG at all, outranking `LaBraM` (`0.665`) and every other EEG-specific model. This independently reproduces the finding from **NeuroAtlas** (`arXiv:2605.14698`, 42 datasets / 260,000 hours) on *awake resting-state* EEG, extending a result that NeuroAtlas had tested only on sleep EEG for brain age. [(16)](#references)
-   **Single-model comparisons and data-free spectral scores do not substitute for full-roster empirical checks.** Within-family spread (`0.574` to `0.691`) is wider than the gap between EEG and generic time-series families (evaluating `REVE` in isolation would severely understate frozen FM probes). Matched random-initialization controls in our ongoing audit also indicate that pretraining benefit is **model-specific** rather than automatic, and **WeightWatcher spectral health does not predict downstream transfer**: `LuMamba` had `0%` of layers with power-law exponent `α < 2` yet ranked near the bottom (`R² = 0.633`).

### 3. Classical oscillatory features and foundation-model embeddings are complementary

When interpretable oscillatory features (**`NEOBA`**: periodic and aperiodic parameters, band ratios, relative power, and sparse-group-lasso inter-oscillatory dependencies after Hu, Xiang, Yao & Valdés-Sosa, 2025) are concatenated with frozen `REVE` embeddings under a single `RidgeCV` head on identical folds, **fusion beats every standalone family** [(15)](#references):

| Feature family (`RidgeCV`, identical folds) | `LEMON` subset (`n = 120`)* | `HBN` (`n = 2,537`) |
| :--- | :--- | :--- |
| `coffeine` filter-bank Riemann | `R² = 0.320` | `R² = 0.607` |
| `NEOBA` interpretable oscillatory features | `R² = 0.536` | `R² = 0.589` |
| `REVE` (frozen EEG foundation model) | `R² = 0.260` (`SD = 0.51`) | `R² = 0.607` (`SD = 0.038`) |
| **`NEOBA + REVE` fusion** | **`R² = 0.548`** | **`R² = 0.635`** |

*\*Note: the `LEMON` (`n = 120`) column uses its own unified-harness subset splits and is not directly comparable to the full `n = 227` LEMON benchmark in Engemann et al. (2022).*

Frozen foundation-model embeddings scale sharply with sample size (`REVE` moves from fold-unstable `SD = 0.51` at `n = 120` to `SD = 0.038` at `n = 2,537`), and fusing `NEOBA + REVE` roughly halves fold-to-fold variance (`R² SD` `0.18 -> 0.13`), contributing complementary and stabilizing signal that the frozen backbone cannot express alone.

## Statistical modeling and clinical lessons from Engemann's work at Roche

Translating M/EEG biomarkers from single academic cohorts into multi-site clinical trials and real hospital populations exposed four deeper statistical and physiological challenges, investigated in subsequent work by **Denis Engemann, Jörg Hipp, Apolline Mellot, Joseph Paillard, Philipp Bomatter, Lukas Gemein**, and collaborators across Inria, Freiburg, and Roche Pharma Research and Early Development:

### 1. Multi-site hardware shift and Riemannian harmonization

When a regression model trained on one cohort (for example, research caps in Germany or Cuba) is applied directly to another clinic's amplifier, reference scheme, and impedance distribution, out-of-sample `R²` drops sharply. Mellot, Collas, Rodrigues, Engemann, and Gramfort (2023) showed that **covariance-based domain alignment** on the symmetric positive definite (SPD) manifold, decomposing site shifts into **re-centering** (whitening each site's geometric mean covariance to the identity), **re-scaling** (matching dispersion around the mean), and **Riemannian Procrustes rotation**, removes hardware and site offsets across Cam-CAN, LEMON, and TUAB while preserving continuous biological age variance when age distributions are properly accounted for (alongside linear concept-erasure approaches such as `LEACE` for site deconfounding). [(9)](#references)

### 2. Brain-specific signal versus peripheral physiological artifacts

Clinical and consumer EEG does not record the cortex in isolation: eye blinks and saccades (EOG), jaw and cranial muscle tension (EMG), and cardiac or pulse artifacts (ECG) also change systematically with age, vigilance, and pathology. In a systematic study across TUAB and TDBRAIN (more than 3,000 recordings), Bomatter, Paillard, Garcés, Hipp, and Engemann (2024) separated ICA-reconstructed brain subspaces from artifact subspaces. They showed that while peripheral artifacts carry non-trivial demographic signal that naive end-to-end models will happily exploit, **cortical oscillatory activity remains the primary driver of age and pathology predictions**, and explicit subspace auditing is essential before claiming a model measures a CNS biomarker rather than muscle or eye tone. [(4)](#references)

### 3. Lightweight, interpretable wavelet-covariance networks (`GREEN`)

Rather than jumping to opaque hundred-million-parameter foundation models, Paillard, Hipp, and Engemann (2025) introduced **GREEN** ([github.com/Roche/neuro-green](https://github.com/Roche/neuro-green), *Gabor Riemann EEGNet*), replacing fixed filter banks with learnable complex Gabor wavelets followed by shrinkage covariance pooling, bi-map layers, and Riemannian log-eigenvalue projection. GREEN matched or exceeded large deep architectures on brain-age regression, sex classification, and dementia screening while keeping parameter counts tiny and letting clinicians inspect the exact centre frequencies and spatial patterns driving a biomarker. [(5)](#references)

### 4. Clinically altered brain activity may not look like aged brain activity

In structural MRI, neurodegeneration (cortical thinning and hippocampal atrophy) broadly points in the same anatomical direction as normal ageing, yielding positive brain-age gaps (`Δ > 0`). In functional electrophysiology, **Gemein, Paillard, Hipp, Engemann, and colleagues (2026)** demonstrated that **neurological pathology often moves spectral dynamics in a direction orthogonal or opposite to healthy ageing**: for example, normal adult maturation and ageing flatten `1/f` slopes and reduce slow-wave power from youth onward, whereas dementia and encephalopathy increase pathological delta and theta slowing, causing age-regression models trained on healthy cohorts to predict neurological patients as **paradoxically younger (`Δ < 0`)**. Disease-specific biomarkers and normative multi-band centiles should therefore not blindly rely on the sign of a scalar EEG brain-age gap. [(17)](#references)

## What electrophysiology learned from MRI brain-age pitfalls

Because structural MRI brain-age research had a ten-year head start on large biobanks (such as UK Biobank and Lifebrain), statisticians and neuroimagers uncovered fundamental traps in how "brain-age delta" (`Δ = ŷ - y`) behaves. **Every single one of these pitfalls applies identically to EEG and MEG brain age:**

### Pitfall 1: Regression to the mean (age-dependence of `Δ`)

Any imperfect predictor (`R² < 1`) shrinks predictions toward the mean age (`ȳ`) of the training sample:

```text
ŷ ≈ ȳ + r * (y - ȳ)    ==>    Δ = ŷ - y ≈ (r - 1) * (y - ȳ)
```

Because `r < 1`, raw `Δ` is **always negatively correlated with chronological age `y`**: younger participants systematically appear "older than their age" (`Δ > 0`) and older participants systematically appear "younger than their age" (`Δ < 0`). [(10, 11)](#references)

-   **Why this breaks clinical associations:** If a patient group happens to be slightly older or younger than the control group, or if you correlate raw `Δ` with a cognitive test score that itself varies with age, you will detect spurious "accelerated brain ageing" driven purely by chronological age.
-   **How Smith et al. (2019) and Butler et al. (2021) solved it:** Never correlate uncorrected `Δ` with clinical variables in isolation. Include chronological age (`y`, and nonlinear terms such as `y²` and age-by-sex interactions) directly as covariates in the downstream statistical model, or estimate bias correction strictly inside cross-validation using the correct linear-regression formulation rather than subtracting `y` from noisy predictions out of fold. Butler et al. (2021) proved that certain popular "age-bias correction" formulas artificially inflate out-of-sample `R²` from `0` to `> 0.50` on pure random noise. [(10, 11)](#references)

### Pitfall 2: Cross-sectional brain-age gap is not longitudinal ageing speed

For years, papers interpreted a single cross-sectional `Δ = +5 years` as evidence that an individual's brain was *currently degenerating faster*. Testing this directly on longitudinal MRI cohorts in UK Biobank and Lifebrain, **Vidal-Piñeiro, Smith, Walhovd, Fjell, and colleagues (2021)** found that **cross-sectional brain-age delta showed little to no association with an individual's actual longitudinal rate of brain change** measured across repeated scans years apart. Instead, cross-sectional `Δ` strongly reflected **early-life and congenital baseline factors** (such as birth weight and polygenic traits present decades earlier). [(12)](#references)

Subsequent theoretical work (Grødem, Smith, Vidal-Piñeiro et al., 2026) explained why this happens mathematically: training a supervised model to predict chronological age across people rewards features with large *cross-person* age slopes relative to inter-individual variance, which actively downweights the features that capture *within-person* differences in longitudinal ageing trajectories. [(13)](#references)

### Pitfall 3: Site confounding when age distributions differ across clinics

If Clinic A records mostly healthy 25-year-old university students on Headset A and Clinic B records 70-year-old memory-clinic patients on Amplifier B, naive site alignment (blindly centering both sites to the same mean covariance) erases true biological age differences, whereas doing no alignment makes the model learn the amplifier instead of the brain. Harmonization must account for covariate overlap (for example, ComBat-GAM or stratified Riemannian alignment; see Mellot et al., 2023, and Pomponio et al., 2020). [(9, 14)](#references)

### Pitfall 4: From scalar "brain age" to normative centile charts and within-person tracking

Following **Bethlehem, Seidlitz et al. (2022)** on 123,984 MRI scans ([brainchart.io](https://www.brainchart.io/)) and **Li et al. (2022)** on multinational resting-state qEEG (`HarMNqEEG`), modern population neurophysiology increasingly replaces a single opaque "brain age" number with **frequency- and region-specific normative centiles (`z`-scores)** plus **longitudinal within-subject designs**. Where EEG shines brightest over MRI is precisely here: recording a 5-minute resting EEG at baseline, week 2, week 4, and week 12 in the *same* person measures true within-person physiological change rather than cross-sectional trait variance. [(6, 7, 12)](#references)

## Short Python example: Riemannian regression and the `Δ` bias trap

This self-contained script (`numpy`, `pyriemann`, `scikit-learn`) illustrates both halves of the story on synthetic sensor covariances: (1) tangent-space ridge regression (`coffeine` / Sabbagh et al. style) and (2) why raw `Δ = ŷ - y` exhibits strong negative correlation with chronological age `y` even when no disease effect exists, and how including `y` as a covariate prevents a false biomarker discovery. [(8, 10, 11)](#references)

```bash
pip install numpy pyriemann scikit-learn
```

```python
import numpy as np
from pyriemann.tangentspace import TangentSpace
from sklearn.linear_model import LinearRegression, RidgeCV
from sklearn.model_selection import KFold, cross_val_predict
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(42)
n_subjects, n_ch = 240, 8
age = rng.uniform(20.0, 80.0, size=n_subjects)  # true chronological age (years)

# Simulate resting-state alpha-band SPD covariances whose log-power declines with age + individual baseline trait
A = rng.normal(size=(n_ch, n_ch))
Q, _ = np.linalg.qr(A)
covs = np.empty((n_subjects, n_ch, n_ch))
for i, y_i in enumerate(age):
    log_eigs = -0.025 * (y_i - 50.0) + rng.normal(0.0, 0.45, size=n_ch)
    covs[i] = Q @ np.diag(np.exp(log_eigs)) @ Q.T

# 1. Cross-validated Riemannian Tangent-Space Ridge Regression (Sabbagh et al., 2020)
model = make_pipeline(
    TangentSpace(metric="riemann"),
    StandardScaler(),
    RidgeCV(alphas=np.logspace(-1, 3, 15)),
)
age_pred = cross_val_predict(model, covs, age, cv=KFold(5, shuffle=True, random_state=0))
delta_raw = age_pred - age
print(f"Out-of-fold MAE: {np.mean(np.abs(delta_raw)):.2f} yrs | Corr(delta_raw, age): {np.corrcoef(delta_raw, age)[0, 1]:.2f}")

# 2. Null clinical score that depends ONLY on chronological age (zero true brain-pathology effect!)
clinical_score = 0.15 * age + rng.normal(0.0, 2.0, size=n_subjects)
naive_r = np.corrcoef(delta_raw, clinical_score)[0, 1]

# Proper Smith et al. (2019) check: partial out chronological age from both variables
delta_adj = delta_raw - LinearRegression().fit(age[:, None], delta_raw).predict(age[:, None])
score_adj = clinical_score - LinearRegression().fit(age[:, None], clinical_score).predict(age[:, None])
adjusted_r = np.corrcoef(delta_adj, score_adj)[0, 1]
print(f"Spurious naive Corr(delta_raw, clinical): {naive_r:+.2f}  -->  Age-adjusted partial r: {adjusted_r:+.2f}")
```

Our output:

```text
Out-of-fold MAE: 5.10 yrs | Corr(delta_raw, age): -0.37
Spurious naive Corr(delta_raw, clinical): -0.32  -->  Age-adjusted partial r: -0.05
```

Notice how an honest out-of-fold MAE of 5.10 years still produces `Corr(delta_raw, age) = -0.37`, creating a spurious correlation of `-0.32` with an age-related clinical variable where the true brain-specific effect is zero (`-0.05` once chronological age is controlled for).

## Open web resources, benchmarks, and normative portals

-   **M/EEG Benchmark & Code Portals:**
    -   [M/EEG Brain-Age Benchmark (`meeg-ml-benchmarks.github.io`)](https://meeg-ml-benchmarks.github.io/brain-age-benchmark-paper/): BIDS configs, cross-cohort results, and reproducible scripts from Engemann & Gramfort et al. (2022).
    -   [`coffeine` Documentation (`coffeine-labs.github.io/coffeine`)](https://coffeine-labs.github.io/coffeine/): filter-bank Riemannian covariance data-frame pipelines for `MNE-Python` and `scikit-learn`.
    -   [`GREEN` (`github.com/Roche/neuro-green`)](https://github.com/Roche/neuro-green): learnable Gabor wavelets + SPD covariance pooling from Roche (Paillard, Hipp & Engemann, 2025).
-   **Interactive Browser Calculators & Normative Portals (MRI & Sleep EEG):**
    -   [BrainChart (`brainchart.io`)](https://www.brainchart.io/): interactive lifespan growth curves across 123,984 MRI scans with out-of-sample FreeSurfer centile scoring (Bethlehem, Seidlitz et al., 2022).
    -   [CentileBrain (`centilebrain.org`)](https://centilebrain.org/): ENIGMA Lifespan portal providing pre-trained global/network Brain-AGE and regional morphometric centile calculators (`N > 37,000`).
    -   [PCNportal (`pcnportal.dccn.nl`)](https://pcnportal.dccn.nl/) and [ENIGMA Brain Age (`photon-ai.com/enigma_brainage`)](https://www.photon-ai.com/enigma_brainage): web interfaces for `PCNtoolkit` normative `z`-scores and tabular structural MRI `Brain-PAD` estimation.
    -   [Moonlight / BDSP (`remnrem.net/app/moonlight`)](https://remnrem.net/app/moonlight): browser EDF viewer from Mass General Brigham / Harvard (`bdsp.io`) computing the sleep-EEG Brain Age Index (`BAI`).

## Practical checklist for M/EEG brain-age and biomarker studies

-   **Start with filter-bank Riemannian and oscillatory baselines.** Benchmark [`coffeine`](https://coffeine-labs.github.io/coffeine/), `NEOBA`, or [`GREEN`](https://github.com/Roche/neuro-green) on identical cross-validation splits before deploying frozen or fine-tuned foundation models, and test fusion (`NEOBA + FM`) when cohort sizes justify it. [(3, 5, 8, 15)](#references)
-   **Never compare raw MAE across cohorts with different age spans.** Always report `R²` alongside cohort age range and dispersion. [(3)](#references)
-   **Harmonize multi-site covariances explicitly.** Check site and amplifier shifts and align covariance distributions without erasing true demographic differences across clinics. [(9, 14)](#references)
-   **Audit CNS versus artifact subspaces and check pathological sign inversions.** Test whether eye, muscle, or cardiac components drive predictions, and remember that neurological EEG slowing can produce negative rather than positive brain-age gaps. [(4, 17)](#references)
-   **Control for chronological age (`y`, `y²`) in every `Δ` analysis, and use longitudinal designs to claim "accelerated ageing".** Never report unadjusted correlations with raw `Δ = ŷ - y`; measure repeated sessions within the same participant to track true physiological change or treatment response. [(10, 11, 12, 13)](#references)

## References

1.  Franke K, Ziegler G, Klöppel S, Gaser C. Estimating the age of healthy subjects from T1-weighted MRI scans using kernel methods: exploring the influence of various parameters. *NeuroImage* 50, 883-892 (2010). [doi:10.1016/j.neuroimage.2010.01.005](https://doi.org/10.1016/j.neuroimage.2010.01.005)
2.  Cole JH, Franke K. Predicting age using neuroimaging: innovative brain ageing biomarkers. *Trends in Neurosciences* 40, 681-690 (2017). [doi:10.1016/j.tins.2017.10.001](https://doi.org/10.1016/j.tins.2017.10.001)
3.  Engemann DA, Mellot A, Höchenberger R, Banville H, Sabbagh D, Gemein L, Ball T, Gramfort A. A reusable benchmark of brain-age prediction from M/EEG resting-state signals. *NeuroImage* 262, 119521 (2022). [doi:10.1016/j.neuroimage.2022.119521](https://doi.org/10.1016/j.neuroimage.2022.119521). Benchmark site: [meeg-ml-benchmarks.github.io/brain-age-benchmark-paper](https://meeg-ml-benchmarks.github.io/brain-age-benchmark-paper/)
4.  Bomatter P, Paillard J, Garcés P, Hipp JF, Engemann DA. Machine learning of brain-specific biomarkers from EEG. *EBioMedicine* 106, 105259 (2024). [doi:10.1016/j.ebiom.2024.105259](https://doi.org/10.1016/j.ebiom.2024.105259)
5.  Paillard J, Hipp JF, Engemann DA. GREEN: a lightweight architecture using learnable wavelets and Riemannian geometry for biomarker exploration with EEG signals. *Patterns* 6, 101182 (2025). [doi:10.1016/j.patter.2025.101182](https://doi.org/10.1016/j.patter.2025.101182). Code: [github.com/Roche/neuro-green](https://github.com/Roche/neuro-green)
6.  Li M et al. Harmonized-Multinational qEEG norms (HarMNqEEG). *NeuroImage* 256, 119190 (2022). [doi:10.1016/j.neuroimage.2022.119190](https://doi.org/10.1016/j.neuroimage.2022.119190)
7.  Bethlehem RAI, Seidlitz J et al. Brain charts for the human lifespan. *Nature* 604, 525-533 (2022). [doi:10.1038/s41586-022-04554-y](https://doi.org/10.1038/s41586-022-04554-y). Web resource: [brainchart.io](https://www.brainchart.io/)
8.  Sabbagh D, Ablin P, Varoquaux G, Gramfort A, Engemann DA. Predictive regression modeling with MEG/EEG: from source power to signals and cognitive states. *NeuroImage* 222, 116893 (2020). [doi:10.1016/j.neuroimage.2020.116893](https://doi.org/10.1016/j.neuroimage.2020.116893). Docs: [coffeine-labs.github.io/coffeine](https://coffeine-labs.github.io/coffeine/)
9.  Mellot A, Collas A, Rodrigues PLC, Engemann DA, Gramfort A. Harmonizing and aligning M/EEG datasets with covariance-based techniques to enhance predictive regression modeling. *Imaging Neuroscience* 1, 1-23 (2023). [doi:10.1162/imag_a_00040](https://doi.org/10.1162/imag_a_00040)
10. Smith SM, Vidaurre D, Alfaro-Almagro F, Nichols TE, Miller KL. Estimation of brain age delta from brain imaging. *NeuroImage* 200, 528-539 (2019). [doi:10.1016/j.neuroimage.2019.06.017](https://doi.org/10.1016/j.neuroimage.2019.06.017)
11. Butler ER et al. Pitfalls in brain age analyses. *Biological Psychiatry: Cognitive Neuroscience and Neuroimaging* 6, 1181-1189 (2021). [doi:10.1016/j.bpsc.2021.03.005](https://doi.org/10.1016/j.bpsc.2021.03.005)
12. Vidal-Piñeiro D et al. Individual variations in 'brain age' relate to early-life factors more than to longitudinal brain change. *eLife* 10, e69995 (2021). [doi:10.7554/eLife.69995](https://doi.org/10.7554/eLife.69995)
13. Grødem E, Smith SM, Vidal-Piñeiro D et al. Why age-prediction models fail to measure aging. Methodological synthesis (2026).
14. Pomponio R et al. Harmonization of large MRI datasets for the analysis of brain imaging patterns throughout the lifespan. *NeuroImage* 208, 116450 (2020). [doi:10.1016/j.neuroimage.2019.116450](https://doi.org/10.1016/j.neuroimage.2019.116450)
15. Hu S, Xiang X, Huang X, Lu Y, Zhang X, Yao D, Valdés-Sosa PA. Lifespan brain age prediction based on multiple EEG oscillatory features and sparse group lasso (NEOBA). *Frontiers in Aging Neuroscience* 17, 1559067 (2025). [doi:10.3389/fnagi.2025.1559067](https://doi.org/10.3389/fnagi.2025.1559067)
16. NeuroAtlas Collaboration. NeuroAtlas: Benchmarking Foundation Models for Clinical EEG and Brain-Computer Interfaces. *arXiv* (2026). [arXiv:2605.14698](https://arxiv.org/abs/2605.14698)
17. Gemein LAW, Gaubert S, Paquet C, Paillard J, Holst SC, Tveitstøl T, Haraldsen IRJH, Kam-Thong T, Hawellek DJ, Hipp JF, Engemann DA. Clinically altered brain activity may not look like aged brain activity: Implications for brain-age modeling and biomarker strategies. *Alzheimer's & Dementia: Translational Research & Clinical Interventions* 12, e70302 (2026). [doi:10.1002/trc2.70302](https://doi.org/10.1002/trc2.70302)
18. Alexander LM et al. An open resource for transdiagnostic research in pediatric mental health and learning disorders (Healthy Brain Network). *Scientific Data* 4, 170181 (2017). [doi:10.1038/sdata.2017.181](https://doi.org/10.1038/sdata.2017.181)
