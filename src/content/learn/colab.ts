const COLAB_BASE = 'https://colab.research.google.com/github/NeuroTechX/neurotechx-website/blob/main/public';

/** Colab link for a notebook served from /public, e.g. colabUrl('/learn/notebooks/x.ipynb'). */
export const colabUrl = (publicPath: string) => `${COLAB_BASE}${publicPath}`;
