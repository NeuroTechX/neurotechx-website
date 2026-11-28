---
title: "Âge cérébral électrophysiologique et biomarqueurs populationnels"
description: "Comment la M/EEG au repos prédit l'âge chronologique à l'échelle d'une population, ce qu'ont révélé l'harmonisation par covariance et les travaux cliniques d'Inria et de Roche, et les pièges statistiques mis en évidence par l'IRM."
module: bci
sourceUrl: ""
---
*Rédigé en novembre 2026 pour NeuroTechX. Fait suite à [Le décodage EEG moderne](/learn/modern-decoding), au [banc d'essai ouvert M/EEG sur l'âge cérébral](https://meeg-ml-benchmarks.github.io/brain-age-benchmark-paper/) et à la bibliothèque [`coffeine`](https://github.com/coffeine-labs/coffeine).*

## Pourquoi l'âge cérébral électrophysiologique compte

La plupart des recherches sur l'« âge cérébral » (*brain age*) ont commencé avec l'IRM anatomique pondérée en T1 : un modèle de régression apprend à prédire l'âge chronologique (`ŷ`) à partir de l'épaisseur corticale ou du volume de matière grise chez des volontaires en bonne santé, puis les chercheurs testent si l'écart résiduel `Δ = ŷ - y` (*brain-age delta* ou *brain-age gap*) diffère dans des cohortes neurologiques ou psychiatriques. [(1, 2)](#références)

Transposer cette approche à l'**électroencéphalographie (EEG) et à la magnétoencéphalographie (MEG) au repos** répond à deux besoins que l'IRM structurelle remplit difficilement :

1.  **Utilité clinique et suivi dans les essais thérapeutiques.** L'IRM mesure l'anatomie macroscopique; la M/EEG mesure directement la physiologie synaptique et oscillatoire à l'échelle de la milliseconde (ralentissement de la fréquence du pic alpha individuel, aplatissement de la pente apériodique en `1/f`, redistribution des puissances thêta et bêta, couplage entre régions). Comme l'EEG de surface est non invasif, portable et beaucoup moins coûteux qu'une IRM, on peut l'enregistrer au chevet du patient, en clinique externe, dans des milieux à ressources limitées ou de façon répétée lors d'essais pharmacologiques pour suivre l'effet d'une molécule sur le système nerveux central (SNC). [(3, 4, 5)](#références)
2.  **Mesures normatives à l'échelle populationnelle.** De grandes initiatives internationales d'EEG au repos (comme les normes multinationales HarMNqEEG réunissant 1 965 participants dans 9 pays, ainsi que les bancs d'essai regroupant Cam-CAN, LEMON, TUAB et le Cuban Human Brain Mapping Project) utilisent les spectres et les covariances spatiales à la manière des courbes de croissance en pédiatrie : décrire les trajectoires typiques de maturation et de vieillissement tout au long de la vie afin de situer un enregistrement par rapport à des pairs de même âge et de même centre. [(3, 6, 7)](#références)

## Le banc d'essai M/EEG de Gramfort et Engemann

Pendant longtemps, un obstacle pratique freinait les biomarqueurs M/EEG : reconstruire l'activité des sources corticales exige normalement une IRM anatomique individuelle et un modèle de tête, dont les cohortes d'EEG clinique ne disposent presque jamais.

Dans deux travaux fondateurs menés à Inria Saclay, **David Sabbagh, Denis Engemann, Alexandre Gramfort, Hubert Banville** et leurs collègues ont montré comment la géométrie statistique contourne ce goulot d'étranglement :

-   **Régression riemannienne sur covariances par bancs de filtres ([`coffeine`](https://github.com/coffeine-labs/coffeine)).** Plutôt que de résoudre un problème inverse mal posé sur un maillage IRM, on filtre les signaux capteurs dans les bandes canoniques (delta, thêta, alpha, bêta, gamma), on estime une matrice de covariance spatiale régularisée par bande, on la projette dans l'**espace tangent riemannien** (dont le logarithme matriciel linéarise le mélange multiplicatif des champs de dérivation électromagnétiques), puis on applique une régression ridge. Sabbagh et coll. (2020) ont démontré mathématiquement et empiriquement que ce modèle capteur est statistiquement convergent sous les modèles biophysiques génératifs de la M/EEG et approche la précision de l'imagerie de sources avec IRM individuelle, sans aucune IRM. [(8)](#références)
-   **Le banc d'essai reproductible sur l'âge cérébral M/EEG ([meeg-ml-benchmarks.github.io/brain-age-benchmark-paper](https://meeg-ml-benchmarks.github.io/brain-age-benchmark-paper/)).** Engemann et coll. (2022) ont normalisé l'évaluation au format BIDS sur quatre cohortes internationales (plus de 2 500 enregistrements : MEG Cam-CAN, EEG LEMON, EEG CHBMP et EEG clinique hospitalier TUAB), en comparant des caractéristiques explicites (`mne-features`), la régression riemannienne par bancs de filtres (`coffeine`) et des réseaux convolutifs profonds (`ShallowFBCSPNet` et `Deep4Net` dans [Braindecode](https://braindecode.org/)). La régression riemannienne a égalé les réseaux profonds (`R²` d'environ 0,60 à 0,74, erreur absolue moyenne d'environ 6 à 8 ans sur les cohortes de recherche) pour une fraction du coût de calcul. [(3)](#références)

## Modélisation statistique et enseignements cliniques chez Roche

Le passage de cohortes académiques uniques à des essais cliniques multicentriques et à des populations hospitalières réelles a mis au jour trois défis statistiques et physiologiques majeurs, étudiés par **Denis Engemann, Jörg Hipp, Apolline Mellot, Joseph Paillard, Philipp Bomatter** et leurs collaborateurs entre Inria et Roche Pharma Research and Early Development :

### 1. Décalage inter-centres et harmonisation riemannienne

Lorsqu'un modèle entraîné sur un centre (par exemple des casques de recherche en Allemagne ou à Cuba) est appliqué directement à l'amplificateur, au montage de référence et aux impédances d'un autre hôpital, le `R²` hors échantillon chute fortement. Mellot, Collas, Rodrigues, Engemann et Gramfort (2023) ont montré que l'**alignement de domaine par covariance** sur la variété des matrices symétriques définies positives (SPD), combinant **recentrage** (blanchiment de la moyenne géométrique de chaque site vers l'identité), **mise à l'échelle** (harmonisation de la dispersion) et **rotation de Procrustes riemannienne**, corrige les effets d'appareil entre Cam-CAN, LEMON et TUAB tout en préservant la variance biologique liée à l'âge lorsque les distributions d'âge sont prises en compte. [(9)](#références)

### 2. Signal cérébral spécifique contre artéfacts physiologiques périphériques

L'EEG clinique et grand public n'enregistre pas uniquement le cortex : clignements et saccades oculaires (EOG), tension musculaire de la mâchoire et du front (EMG), et activité cardiaque (ECG) évoluent eux aussi avec l'âge, la vigilance et la maladie. Sur plus de 3 000 enregistrements (TUAB et TDBRAIN), Bomatter, Paillard, Garcés, Hipp et Engemann (2024) ont séparé par ACI (ICA) les sous-espaces corticaux des sous-espaces d'artéfacts. Ils ont montré que si les artéfacts périphériques contiennent une information démographique non négligeable qu'un modèle de bout en bout exploite volontiers, **l'activité oscillatoire corticale demeure le moteur principal des prédictions d'âge et de pathologie**, mais qu'un audit explicite des sous-espaces est indispensable avant d'affirmer qu'un modèle mesure un biomarqueur du SNC plutôt que le tonus musculaire ou oculaire. [(4)](#références)

### 3. Architectures légères et interprétables ondelettes-covariance (`GREEN`)

Plutôt que de recourir à des modèles de fondation opaques à cent millions de paramètres, Paillard, Hipp et Engemann (2025) ont proposé **GREEN** (*Gabor Riemann EEGNet*), qui remplace les bancs de filtres fixes par des ondelettes de Gabor complexes apprenables suivies de matrices de covariance régularisées et de projections logarithmiques riemanniennes. GREEN égale ou surpasse les grands réseaux profonds pour la prédiction de l'âge cérébral, la classification du sexe et le dépistage de la démence, avec très peu de paramètres et des fréquences centrales directement interprétables par les cliniciens. [(5)](#références)

## Ce que l'électrophysiologie a appris des pièges de l'IRM sur l'âge cérébral

Parce que les travaux sur l'âge cérébral en IRM structurelle disposaient de dix ans d'avance sur de grandes biobanques (UK Biobank, Lifebrain), les statisticiens ont mis en évidence des pièges fondamentaux dans l'interprétation du résidu `Δ = ŷ - y`. **Chacun de ces pièges s'applique exactement de la même manière à l'EEG et à la MEG :**

### Piège 1 : la régression vers la moyenne (dépendance de `Δ` à l'âge)

Tout prédicteur imparfait (`R² < 1`) ramène ses prédictions vers l'âge moyen (`ȳ`) de l'échantillon d'entraînement :

```text
ŷ ≈ ȳ + r * (y - ȳ)    ==>    Δ = ŷ - y ≈ (r - 1) * (y - ȳ)
```

Comme `r < 1`, le résidu brut `Δ` est **toujours corrélé négativement avec l'âge chronologique `y`** : les jeunes adultes paraissent systématiquement « plus vieux que leur âge » (`Δ > 0`) et les personnes âgées paraissent systématiquement « plus jeunes » (`Δ < 0`). [(10, 11)](#références)

-   **Pourquoi cela fausse les études cliniques :** si un groupe de patients est légèrement plus jeune ou plus âgé que le groupe témoin, ou si l'on corrèle `Δ` brut avec un score cognitif qui dépend lui-même de l'âge, on observe un faux « vieillissement cérébral accéléré » entièrement dû à l'âge chronologique.
-   **La solution (Smith et coll., 2019; Butler et coll., 2021) :** ne jamais analyser `Δ` brut sans inclure l'âge chronologique (`y`, `y²` et les interactions âge-sexe) comme covariables dans le modèle statistique aval, et ne jamais appliquer hors validation croisée des formules de « correction de biais » qui soustraient `y` aux prédictions; Butler et coll. (2021) ont démontré que certaines corrections courantes font grimper artificiellement le `R²` de `0` à plus de `0,50` sur du pur bruit aléatoire. [(10, 11)](#références)

### Piège 2 : un écart transversal n'est pas une vitesse de vieillissement longitudinal

Pendant des années, un écart transversal `Δ = +5 ans` à un instant donné a été interprété comme le signe d'une dégénérescence *en cours* plus rapide. En vérifiant cette hypothèse sur les cohortes longitudinales d'UK Biobank et de Lifebrain, **Vidal-Piñeiro, Smith, Walhovd, Fjell et leurs collègues (2021)** ont constaté que **l'écart d'âge cérébral transversal ne corrélait pratiquement pas avec le rythme réel de changement cérébral mesuré sur plusieurs années chez la même personne**. Il reflétait surtout des **facteurs précoces et congénitaux stables** (comme le poids à la naissance et des traits génétiques présents dès le début de la vie). [(12)](#références)

Des travaux théoriques récents (Grødem, Smith, Vidal-Piñeiro et coll., 2026) en donnent la raison mathématique : entraîner un modèle supervisé à prédire l'âge chronologique d'une personne à l'autre privilégie les caractéristiques variant fortement *entre* individus d'âges différents et réduit le poids des caractéristiques qui captent les différences individuelles de trajectoire longitudinale. [(13)](#références)

### Piège 3 : confusion entre effet de site et distribution d'âge

Si la clinique A enregistre surtout des étudiants de 25 ans sur un casque A et la clinique B des patients de 70 ans en consultation mémoire sur un amplificateur B, un alignement aveugle efface la vraie différence biologique d'âge, tandis que l'absence d'alignement fait apprendre l'amplificateur au lieu du cerveau. L'harmonisation doit tenir compte du chevauchement des covariables démographiques (ComBat-GAM ou alignement riemannien stratifié; voir Mellot et coll., 2023, et Pomponio et coll., 2020). [(9, 14)](#références)

### Piège 4 : des percentiles normatifs et du suivi intra-individuel plutôt qu'un chiffre unique

À l'image des courbes centiles cérébrales établies sur 123 984 IRM par **Bethlehem, Seidlitz et coll. (2022)** et des normes multinationales qEEG de **Li et coll. (2022)** (`HarMNqEEG`), la neurophysiologie populationnelle moderne remplace de plus en plus un chiffre unique d'« âge cérébral » par **des centiles normatifs par bande et par région (`z`-scores)** associés à **des protocoles longitudinaux intra-sujets**. C'est précisément là que l'EEG surpasse l'IRM : enregistrer 5 minutes d'EEG au repos à l'inclusion, puis aux semaines 2, 4 et 12 chez la *même* personne permet de mesurer un véritable changement physiologique individuel plutôt qu'une différence anatomique préexistante. [(6, 7, 12)](#références)

## Court exemple Python : régression riemannienne et piège du biais sur `Δ`

Ce script autonome (`numpy`, `pyriemann`, `scikit-learn`) illustre les deux volets sur des covariances synthétiques : (1) la régression ridge dans l'espace tangent riemannien (style `coffeine` / Sabbagh et coll.) et (2) pourquoi le résidu brut `Δ = ŷ - y` est fortement corrélé négativement à l'âge `y` en l'absence de toute pathologie, et comment l'ajustement sur l'âge évite une fausse découverte clinique. [(8, 10, 11)](#références)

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
age = rng.uniform(20.0, 80.0, size=n_subjects)  # âge chronologique réel (années)

# Simulation de covariances SPD dont la log-puissance diminue avec l'âge + trait individuel stable
A = rng.normal(size=(n_ch, n_ch))
Q, _ = np.linalg.qr(A)
covs = np.empty((n_subjects, n_ch, n_ch))
for i, y_i in enumerate(age):
    log_eigs = -0.025 * (y_i - 50.0) + rng.normal(0.0, 0.45, size=n_ch)
    covs[i] = Q @ np.diag(np.exp(log_eigs)) @ Q.T

# 1. Régression ridge dans l'espace tangent riemannien en validation croisée (Sabbagh et coll., 2020)
model = make_pipeline(
    TangentSpace(metric="riemann"),
    StandardScaler(),
    RidgeCV(alphas=np.logspace(-1, 3, 15)),
)
age_pred = cross_val_predict(model, covs, age, cv=KFold(5, shuffle=True, random_state=0))
delta_raw = age_pred - age
print(f"EAM hors pli : {np.mean(np.abs(delta_raw)):.2f} ans | Corr(delta_brut, âge) : {np.corrcoef(delta_raw, age)[0, 1]:.2f}")

# 2. Score clinique nul qui ne dépend QUE de l'âge chronologique (aucun effet cérébral réel)
clinical_score = 0.15 * age + rng.normal(0.0, 2.0, size=n_subjects)
naive_r = np.corrcoef(delta_raw, clinical_score)[0, 1]

# Vérification selon Smith et coll. (2019) : contrôler l'âge chronologique sur les deux variables
delta_adj = delta_raw - LinearRegression().fit(age[:, None], delta_raw).predict(age[:, None])
score_adj = clinical_score - LinearRegression().fit(age[:, None], clinical_score).predict(age[:, None])
adjusted_r = np.corrcoef(delta_adj, score_adj)[0, 1]
print(f"Corrélation naïve trompeuse : {naive_r:+.2f}  -->  Corrélation partielle ajustée pour l'âge : {adjusted_r:+.2f}")
```

Notre sortie :

```text
EAM hors pli : 5.10 ans | Corr(delta_brut, âge) : -0.37
Corrélation naïve trompeuse : -0.32  -->  Corrélation partielle ajustée pour l'âge : -0.05
```

Même avec une erreur absolue moyenne hors pli honnête de 5,10 ans, `Corr(delta_brut, âge) = -0.37` crée une corrélation trompeuse de `-0.32` avec une variable clinique liée à l'âge alors que l'effet cérébral réel est nul (`-0.05` une fois l'âge chronologique contrôlé).

## Liste de contrôle pour les études de biomarqueurs M/EEG

-   **Commencez par des bases riemanniennes par bancs de filtres.** Comparez [`coffeine`](https://github.com/coffeine-labs/coffeine) ou [`GREEN`](https://doi.org/10.1016/j.patter.2025.101182) avant d'utiliser de grands réseaux opaques. [(3, 5, 8)](#références)
-   **Harmonisez explicitement les covariances multicentriques.** Vérifiez les décalages d'amplificateurs et alignez les distributions de covariance sans effacer les vraies différences démographiques entre cliniques. [(9, 14)](#références)
-   **Auditez les sous-espaces corticaux face aux artéfacts.** Vérifiez si les composantes oculaires, musculaires ou cardiaques expliquent la prédiction avant de parler de biomarqueur cortical. [(4)](#références)
-   **Contrôlez l'âge chronologique (`y`, `y²`) dans toute analyse de `Δ`.** Ne rapportez jamais de corrélations non ajustées avec `Δ = ŷ - y` brut, et n'appliquez jamais hors pli des corrections qui font fuir `y` dans `ŷ`. [(10, 11)](#références)
-   **Exigez un suivi longitudinal pour parler de « vieillissement accéléré ».** Un `Δ` transversal capte surtout des différences initiales stables; répétez les séances chez la même personne pour mesurer un vrai changement ou l'effet d'un traitement. [(12, 13)](#références)

## Références

1.  Franke K, Ziegler G, Klöppel S, Gaser C. Estimating the age of healthy subjects from T1-weighted MRI scans using kernel methods: exploring the influence of various parameters. *NeuroImage* 50, 883–892 (2010). [doi:10.1016/j.neuroimage.2010.01.005](https://doi.org/10.1016/j.neuroimage.2010.01.005)
2.  Cole JH, Franke K. Predicting age using neuroimaging: innovative brain ageing biomarkers. *Trends in Neurosciences* 40, 681–690 (2017). [doi:10.1016/j.tins.2017.10.001](https://doi.org/10.1016/j.tins.2017.10.001)
3.  Engemann DA, Mellot A, Höchenberger R, Banville H, Sabbagh D, Gemein L, Ball T, Gramfort A. A reusable benchmark of brain-age prediction from M/EEG resting-state signals. *NeuroImage* 262, 119521 (2022). [doi:10.1016/j.neuroimage.2022.119521](https://doi.org/10.1016/j.neuroimage.2022.119521). Site du banc d'essai : [meeg-ml-benchmarks.github.io/brain-age-benchmark-paper](https://meeg-ml-benchmarks.github.io/brain-age-benchmark-paper/)
4.  Bomatter P, Paillard J, Garcés P, Hipp JF, Engemann DA. Machine learning of brain-specific biomarkers from EEG. *EBioMedicine* 106, 105259 (2024). [doi:10.1016/j.ebiom.2024.105259](https://doi.org/10.1016/j.ebiom.2024.105259)
5.  Paillard J, Hipp JF, Engemann DA. GREEN: a lightweight architecture using learnable wavelets and Riemannian geometry for biomarker exploration with EEG signals. *Patterns* 6, 101182 (2025). [doi:10.1016/j.patter.2025.101182](https://doi.org/10.1016/j.patter.2025.101182)
6.  Li M et al. Harmonized-Multinational qEEG norms (HarMNqEEG). *NeuroImage* 256, 119190 (2022). [doi:10.1016/j.neuroimage.2022.119190](https://doi.org/10.1016/j.neuroimage.2022.119190)
7.  Bethlehem RAI, Seidlitz J et al. Brain charts for the human lifespan. *Nature* 604, 525–533 (2022). [doi:10.1038/s41586-022-04554-y](https://doi.org/10.1038/s41586-022-04554-y)
8.  Sabbagh D, Ablin P, Varoquaux G, Gramfort A, Engemann DA. Predictive regression modeling with MEG/EEG: from source power to signals and cognitive states. *NeuroImage* 222, 116893 (2020). [doi:10.1016/j.neuroimage.2020.116893](https://doi.org/10.1016/j.neuroimage.2020.116893). Code : [github.com/coffeine-labs/coffeine](https://github.com/coffeine-labs/coffeine)
9.  Mellot A, Collas A, Rodrigues PLC, Engemann DA, Gramfort A. Harmonizing and aligning M/EEG datasets with covariance-based techniques to enhance predictive regression modeling. *Imaging Neuroscience* 1, 1–23 (2023). [doi:10.1162/imag_a_00040](https://doi.org/10.1162/imag_a_00040)
10. Smith SM, Vidaurre D, Alfaro-Almagro F, Nichols TE, Miller KL. Estimation of brain age delta from brain imaging. *NeuroImage* 200, 528–539 (2019). [doi:10.1016/j.neuroimage.2019.06.017](https://doi.org/10.1016/j.neuroimage.2019.06.017)
11. Butler ER et al. Pitfalls in brain age analyses. *Biological Psychiatry: Cognitive Neuroscience and Neuroimaging* 6, 1181–1189 (2021). [doi:10.1016/j.bpsc.2021.03.005](https://doi.org/10.1016/j.bpsc.2021.03.005)
12. Vidal-Piñeiro D et al. Individual variations in 'brain age' relate to early-life factors more than to longitudinal brain change. *eLife* 10, e69995 (2021). [doi:10.7554/eLife.69995](https://doi.org/10.7554/eLife.69995)
13. Grødem E, Smith SM, Vidal-Piñeiro D et al. Why age-prediction models fail to measure aging. Synthèse méthodologique (2026).
14. Pomponio R et al. Harmonization of large MRI datasets for the analysis of brain imaging patterns throughout the lifespan. *NeuroImage* 208, 116450 (2020). [doi:10.1016/j.neuroimage.2019.116450](https://doi.org/10.1016/j.neuroimage.2019.116450)
