// Local media paths are relative to public/. Leave unavailable URLs empty.
export const project = {
  name: 'SpeedWAM',
  title: 'Motion-Aware Adaptive Speed Control for Robot Manipulation',
  description: 'A world–action model that learns multiple execution speeds and evaluates the motions they propose.',
  paper: 'https://arxiv.org/abs/2612.02078', arxiv: 'https://arxiv.org/abs/2612.02078', code: 'https://github.com/unicat2/SpeedWAM', year: '2026',
  codeLabel: 'GitHub',
  comparisonVideo: 'media/videos/comparison-20261124-edited.mp4',
  comparisonPoster: 'media/videos/comparison-20261124-edited.jpg',
  comparisonTitle: 'Real-world comparison',
  comparisonCaption: 'Fixed 1×, 2×, 3× and adaptive execution across three real-world tasks.',
  adaptiveVideo: 'media/videos/demo-20261124-edited.mp4',
  adaptivePoster: 'media/videos/demo-20261124-edited.jpg',
};
export const authors = [
  { name: 'Zihan Guan', affiliations: '1,2' }, { name: 'Chaojun Ni', affiliations: '2,3' },
  { name: 'Zhekai Wang', affiliations: '2,4' }, { name: 'Xinyu Zhou', affiliations: '2,5' },
  { name: 'Xiaofeng Wang', affiliations: '6' }, { name: 'Zhenliang He', affiliations: '1' },
  { name: 'Shiji Zhou', affiliations: '4' }, { name: 'Zheng Zhu', affiliations: '2,†' },
  { name: 'Shiguang Shan', affiliations: '1,†' },
];
export const affiliations = [
  'Institute of Computing Technology, Chinese Academy of Sciences', 'GigaAI',
  'Peking University', 'Beihang University', 'Soochow University', 'Tsinghua University',
];
export const citation = `@misc{guan2026speedwam,
  title  = {{SpeedWAM}: Motion-Aware Adaptive Speed Control
            for Robot Manipulation},
  author = {Zihan Guan and Chaojun Ni and Zhekai Wang and
            Xinyu Zhou and Xiaofeng Wang and Zhenliang He and
            Shiji Zhou and Zheng Zhu and Shiguang Shan},
  year   = {2026},
  eprint = {2612.02078},
  archivePrefix = {arXiv},
  primaryClass = {cs.RO},
  url    = {https://arxiv.org/abs/2612.02078}
}`;
export const asset = (path: string) => /^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
