/* 有机人名反应可视化 - 反应数据与交互逻辑 */

const ATOM_COLORS = {
  C: '#1f2937',
  O: '#dc2626',
  N: '#2563eb',
  P: '#d97706',
  Mg: '#16a34a',
  Br: '#9a3412',
  Cl: '#65a30d',
  H: '#94a3b8',
  S: '#ca8a04'
};

function atom(label, x, y, color) {
  return { label, x, y, color: color || ATOM_COLORS[label] || ATOM_COLORS.C };
}

function renderMolecule(def, opts) {
  const o = opts || {};
  const active = o.active || [];
  const w = o.w || 150;
  const h = o.h || 100;
  const scale = o.scale || 13;
  const cx = w / 2;
  const cy = h / 2;
  const px = (x) => cx + x * scale;
  const py = (y) => cy - y * scale;

  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${o.label || '分子结构'}">`;

  def.bonds.forEach((bond) => {
    const [a, b, type] = bond;
    const A = def.atoms[a];
    const B = def.atoms[b];
    const x1 = px(A.x), y1 = py(A.y), x2 = px(B.x), y2 = py(B.y);
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / len * 3.5;
    const ny = dx / len * 3.5;
    const activeBond = o.activeBonds && o.activeBonds.includes(bond[0] + '-' + bond[1]);
    const stroke = activeBond ? '#b45309' : '#475467';
    const sw = activeBond ? 2.6 : 2;

    if (type === 2) {
      s += `<line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x2 - nx}" y2="${y2 - ny}" stroke="${stroke}" stroke-width="${sw}"/>`;
      s += `<line x1="${x1 + nx}" y1="${y1 + ny}" x2="${x2 + nx}" y2="${y2 + ny}" stroke="${stroke}" stroke-width="${sw}"/>`;
    } else if (type === 3) {
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`;
      s += `<line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x2 - nx}" y2="${y2 - ny}" stroke="${stroke}" stroke-width="${sw}"/>`;
      s += `<line x1="${x1 + nx}" y1="${y1 + ny}" x2="${x2 + nx}" y2="${y2 + ny}" stroke="${stroke}" stroke-width="${sw}"/>`;
    } else {
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
  });

  Object.entries(def.atoms).forEach(([id, a]) => {
    const x = px(a.x), y = py(a.y);
    const isActive = active.includes(id);
    const fill = a.color === ATOM_COLORS.C ? '#ffffff' : a.color;
    s += `<circle cx="${x}" cy="${y}" r="${isActive ? 8.5 : 7}" fill="${fill}" stroke="${isActive ? '#b45309' : a.color}" stroke-width="${isActive ? 2.4 : 1.8}"/>`;
    const txt = a.label.length > 2 ? a.label.slice(0, 2) : a.label;
    s += `<text x="${x}" y="${y + 3.2}" text-anchor="middle" font-size="10" font-weight="700" fill="${a.color === ATOM_COLORS.C ? '#1f2937' : '#ffffff'}">${txt}</text>`;
  });

  s += '</svg>';
  return s;
}

/* 通用分子定义 */
const M = {
  butadiene: {
    atoms: {
      c1: atom('C', -3, 0), c2: atom('C', -1, 0),
      c3: atom('C', 1, 0), c4: atom('C', 3, 0)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2]]
  },
  ethene: {
    atoms: { c1: atom('C', -1, 0), c2: atom('C', 1, 0) },
    bonds: [['c1', 'c2', 2]]
  },
  cyclohexene: {
    atoms: {
      c1: atom('C', 0, -2), c2: atom('C', 1.73, -1), c3: atom('C', 1.73, 1),
      c4: atom('C', 0, 2), c5: atom('C', -1.73, 1), c6: atom('C', -1.73, -1)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 1], ['c4', 'c5', 1], ['c5', 'c6', 1], ['c6', 'c1', 1]]
  },
  ch3mgbr: {
    atoms: { c: atom('C', -2.2, 0), mg: atom('Mg', 0, 0), br: atom('Br', 2.2, 0) },
    bonds: [['c', 'mg', 1], ['mg', 'br', 1]]
  },
  formaldehyde: {
    atoms: { c: atom('C', -1.2, 0), o: atom('O', 1.2, 0) },
    bonds: [['c', 'o', 2]]
  },
  ethanol: {
    atoms: { c1: atom('C', -2, 0), c2: atom('C', 0, 0), o: atom('O', 2, 0), h: atom('H', 3.6, 0) },
    bonds: [['c1', 'c2', 1], ['c2', 'o', 1], ['o', 'h', 1]]
  },
  ylide: {
    atoms: { p: atom('P', -2.6, 0), c: atom('C', 0, 0) },
    bonds: [['p', 'c', 2]]
  },
  aldehyde: {
    atoms: { c: atom('C', -1.2, 0), o: atom('O', 1.2, 0) },
    bonds: [['c', 'o', 2]]
  },
  alkene: {
    atoms: { c1: atom('C', -1.2, 0), c2: atom('C', 1.2, 0) },
    bonds: [['c1', 'c2', 2]]
  },
  ph3po: {
    atoms: { p: atom('P', -1.2, 0), o: atom('O', 1.2, 0) },
    bonds: [['p', 'o', 2]]
  },
  acetaldehyde: {
    atoms: { c1: atom('C', -2, 0), c2: atom('C', 0, 0), o: atom('O', 2, 0) },
    bonds: [['c1', 'c2', 1], ['c2', 'o', 2]]
  },
  crotonaldehyde: {
    atoms: {
      c1: atom('C', -3, 0), c2: atom('C', -1, 0), c3: atom('C', 1, 0),
      c4: atom('C', 3, 0), o: atom('O', 4.8, 0)
    },
    bonds: [['c1', 'c2', 1], ['c2', 'c3', 2], ['c3', 'c4', 1], ['c4', 'o', 2]]
  },
  benzene: {
    atoms: {
      c1: atom('C', 0, -1.8), c2: atom('C', 1.56, -0.9), c3: atom('C', 1.56, 0.9),
      c4: atom('C', 0, 1.8), c5: atom('C', -1.56, 0.9), c6: atom('C', -1.56, -0.9)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2], ['c4', 'c5', 1], ['c5', 'c6', 2], ['c6', 'c1', 1]]
  },
  acylchloride: {
    atoms: { c1: atom('C', -1.6, 0), c2: atom('C', 0.4, 0), o: atom('O', 1.7, 1.2), cl: atom('Cl', 1.7, -1.2) },
    bonds: [['c1', 'c2', 1], ['c2', 'o', 2], ['c2', 'cl', 1]]
  },
  acetophenone: {
    atoms: {
      c1: atom('C', 0, -1.5), c2: atom('C', 1.3, -0.75), c3: atom('C', 1.3, 0.75),
      c4: atom('C', 0, 1.5), c5: atom('C', -1.3, 0.75), c6: atom('C', -1.3, -0.75),
      c7: atom('C', 0, -2.8), o: atom('O', 1.0, -3.2), c8: atom('C', -1.3, -3.1)
    },
    bonds: [
      ['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2], ['c4', 'c5', 1],
      ['c5', 'c6', 2], ['c6', 'c1', 1], ['c1', 'c7', 1], ['c7', 'o', 2], ['c7', 'c8', 1]
    ]
  },
  allylVinylEther: {
    atoms: {
      c1: atom('C', -2.8, 0), c2: atom('C', -1, 0), c3: atom('C', 0.6, 0),
      o: atom('O', 1.9, 0), c4: atom('C', 3.2, 0), c5: atom('C', 4.4, 0)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'o', 1], ['o', 'c4', 1], ['c4', 'c5', 2]]
  },
  pentenal: {
    atoms: {
      c1: atom('C', -2.8, 0), c2: atom('C', -1, 0), c3: atom('C', 0.6, 0),
      c4: atom('C', 2.2, 0), c5: atom('C', 3.7, 0), o: atom('O', 4.8, 0)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 1], ['c4', 'c5', 1], ['c5', 'o', 2]]
  },
  benzaldehyde: {
    atoms: {
      c1: atom('C', 0, -1.8), c2: atom('C', 1.56, -0.9), c3: atom('C', 1.56, 0.9),
      c4: atom('C', 0, 1.8), c5: atom('C', -1.56, 0.9), c6: atom('C', -1.56, -0.9),
      c7: atom('C', 0, -3.7), o: atom('O', 1.3, -4.5)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2], ['c4', 'c5', 1], ['c5', 'c6', 2], ['c6', 'c1', 1], ['c1', 'c7', 1], ['c7', 'o', 2]]
  },
  malononitrile: {
    atoms: { c1: atom('C', -1.4, 0), c2: atom('C', 0.6, 0), c3: atom('C', 2.6, 0), n1: atom('N', 3.9, 1.1), n2: atom('N', 3.9, -1.1) },
    bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c3', 'n1', 3], ['c3', 'n2', 3]]
  },
  benzylideneMalononitrile: {
    atoms: {
      c1: atom('C', -2.4, 0), c2: atom('C', -0.4, 0), c3: atom('C', 1.6, 0),
      n1: atom('N', 2.9, 1.2), n2: atom('N', 2.9, -1.2)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'n1', 3], ['c3', 'n2', 3]]
  },
  cyclohexanoneOxime: {
    atoms: {
      c1: atom('C', 0, -1.6), c2: atom('C', 1.4, -0.8), c3: atom('C', 1.4, 0.8),
      c4: atom('C', 0, 1.6), c5: atom('C', -1.4, 0.8), c6: atom('C', -1.4, -0.8),
      n: atom('N', 0, -2.8), o: atom('O', 1.1, -3.1)
    },
    bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c3', 'c4', 1], ['c4', 'c5', 1], ['c5', 'c6', 1], ['c6', 'c1', 1], ['c1', 'n', 2], ['n', 'o', 1]]
  },
  caprolactam: {
    atoms: {
      c1: atom('C', 0, -1.6), c2: atom('C', 1.4, -0.8), c3: atom('C', 1.4, 0.8),
      c4: atom('C', 0, 1.6), c5: atom('C', -1.4, 0.8), c6: atom('C', -1.4, -0.8),
      n: atom('N', 0, -2.8), o: atom('O', 1.1, -3.15)
    },
    bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c3', 'c4', 1], ['c4', 'c5', 1], ['c5', 'c6', 1], ['c6', 'c1', 1], ['c1', 'n', 1], ['c1', 'o', 2]]
  },
  ammonium: {
    atoms: { c1: atom('C', -2, 0), c2: atom('C', 0, 0), n: atom('N', 2, 0) },
    bonds: [['c1', 'c2', 1], ['c2', 'n', 1]]
  },
  alkeneAmine: {
    atoms: { c1: atom('C', -1.3, 0), c2: atom('C', 0.7, 0), n: atom('N', 2.7, 0) },
    bonds: [['c1', 'c2', 2], ['c2', 'n', 1]]
  },
  mannichBase: {
    atoms: {
      c1: atom('C', -2.8, 0), c2: atom('C', -0.9, 0), o: atom('O', -0.9, 1.5),
      c3: atom('C', 1, 0), c4: atom('C', 2.8, 0), n: atom('N', 4.3, 0),
      c5: atom('C', 5.4, 1.2), c6: atom('C', 5.4, -1.2)
    },
    bonds: [['c1', 'c2', 1], ['c2', 'o', 2], ['c2', 'c3', 1], ['c3', 'c4', 1], ['c4', 'n', 1], ['n', 'c5', 1], ['n', 'c6', 1]]
  },
  enone: {
    atoms: {
      c1: atom('C', -3, 0), c2: atom('C', -1, 0), c3: atom('C', 1, 0),
      c4: atom('C', 3, 0), o: atom('O', 3, 1.6)
    },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 1], ['c4', 'o', 2]]
  },
  michaelAdduct: {
    atoms: {
      nu: atom('Nu', -3, 0), c1: atom('C', -1, 0), c2: atom('C', 1, 0),
      c3: atom('C', 3, 0), o: atom('O', 3, 1.6)
    },
    bonds: [['nu', 'c1', 1], ['c1', 'c2', 1], ['c2', 'c3', 1], ['c3', 'o', 2]]
  },
  dimethylamine: {
    atoms: { n: atom('N', -1, 0), c1: atom('C', 1, 1.3), c2: atom('C', 1, -1.3) },
    bonds: [['n', 'c1', 1], ['n', 'c2', 1]]
  },
  allylicAlcohol: {
    atoms: { c1: atom('C', -2.5, 0), c2: atom('C', -0.7, 0), c3: atom('C', 1.1, 0), o: atom('O', 2.9, 0) },
    bonds: [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'o', 1]]
  },
  epoxyAlcohol: {
    atoms: { c1: atom('C', -1, 0), c2: atom('C', 1, 0), o: atom('O', 0, -1.4) },
    bonds: [['c1', 'c2', 1], ['c1', 'o', 1], ['c2', 'o', 1]]
  },
  boronicAcid: {
    atoms: {
      c1: atom('C', -1.5, -1.2), c2: atom('C', -0.4, -0.6), c3: atom('C', -0.4, 0.6),
      c4: atom('C', -1.5, 1.2), c5: atom('C', -2.6, 0.6), c6: atom('C', -2.6, -0.6),
      b: atom('B', 0.8, 0), o1: atom('O', 2.1, 1.2), o2: atom('O', 2.1, -1.2)
    },
    bonds: [
      ['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2], ['c4', 'c5', 1],
      ['c5', 'c6', 2], ['c6', 'c1', 1], ['c1', 'b', 1], ['b', 'o1', 1], ['b', 'o2', 1]
    ]
  },
  biphenyl: {
    atoms: {
      a1: atom('C', -2.5, -1.2), a2: atom('C', -1.4, -0.6), a3: atom('C', -1.4, 0.6),
      a4: atom('C', -2.5, 1.2), a5: atom('C', -3.6, 0.6), a6: atom('C', -3.6, -0.6),
      b1: atom('C', 2.5, -1.2), b2: atom('C', 3.6, -0.6), b3: atom('C', 3.6, 0.6),
      b4: atom('C', 2.5, 1.2), b5: atom('C', 1.4, 0.6), b6: atom('C', 1.4, -0.6)
    },
    bonds: [
      ['a1', 'a2', 2], ['a2', 'a3', 1], ['a3', 'a4', 2], ['a4', 'a5', 1], ['a5', 'a6', 2], ['a6', 'a1', 1],
      ['b1', 'b2', 2], ['b2', 'b3', 1], ['b3', 'b4', 2], ['b4', 'b5', 1], ['b5', 'b6', 2], ['b6', 'b1', 1],
      ['a2', 'b6', 1]
    ]
  },
  styrene: {
    atoms: {
      c1: atom('C', -1.6, -1.2), c2: atom('C', -0.5, -0.6), c3: atom('C', -0.5, 0.6),
      c4: atom('C', -1.6, 1.2), c5: atom('C', -2.7, 0.6), c6: atom('C', -2.7, -0.6),
      c7: atom('C', 0.5, 1.2), c8: atom('C', 1.9, 1.2)
    },
    bonds: [
      ['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2], ['c4', 'c5', 1],
      ['c5', 'c6', 2], ['c6', 'c1', 1], ['c4', 'c7', 2], ['c7', 'c8', 1]
    ]
  },
  acetone: {
    atoms: { c1: atom('C', -2, 0), c2: atom('C', 0, 0), c3: atom('C', 2, 0), o: atom('O', 0, 1.7) },
    bonds: [['c1', 'c2', 1], ['c2', 'c3', 1], ['c2', 'o', 2]]
  },
  methylAcetate: {
    atoms: { c1: atom('C', -2.5, 0), c2: atom('C', -0.8, 0), o1: atom('O', -0.8, 1.5), o2: atom('O', 0.8, 0), c3: atom('C', 2.5, 0) },
    bonds: [['c1', 'c2', 1], ['c2', 'o1', 2], ['c2', 'o2', 1], ['o2', 'c3', 1]]
  },
  acylAzide: {
    atoms: {
      c1: atom('C', -3, 0), c2: atom('C', -1, 0), o: atom('O', -1, 1.5),
      n1: atom('N', 1, 0), n2: atom('N', 2.6, 0), n3: atom('N', 4, 0)
    },
    bonds: [['c1', 'c2', 1], ['c2', 'o', 2], ['c2', 'n1', 1], ['n1', 'n2', 2], ['n2', 'n3', 1]]
  },
  isocyanate: {
    atoms: { c1: atom('C', -2.5, 0), n: atom('N', -1, 0), c: atom('C', 1, 0), o: atom('O', 2.8, 0) },
    bonds: [['c1', 'n', 1], ['n', 'c', 2], ['c', 'o', 2]]
  }
};

/* 反应数据 */
const REACTIONS = [
  {
    id: 'diels-alder',
    en: 'Diels-Alder',
    zh: '狄尔斯–阿尔德反应',
    category: '周环反应',
    desc: '共轭二烯与亲双烯体在加热下发生 [4+2] 环加成，一步形成六元环。该反应协同进行，具有明显的立体专一性。',
    conditions: '加热，常需回流',
    reagents: '无需强酸或强碱',
    fg: ['共轭二烯 C=C-C=C', '亲双烯体 C=C', '生成两个 C-C σ 键'],
    a: 'butadiene',
    b: 'ethene',
    p: 'cyclohexene',
    aLabel: '共轭二烯',
    bLabel: '亲双烯体',
    pLabel: '环己烯',
    steps: [
      { text: '共轭二烯的 4 个 π 电子与亲双烯体的 2 个 π 电子在加热条件下协同重排。', active: ['c1', 'c4'], ab: ['c1-c2', 'c3-c4'] },
      { text: '两端同时形成新的 C-C σ 键，原来的三根 π 键只剩一根。', active: ['c1', 'c2', 'c3', 'c4'], ab: ['c2-c3'] },
      { text: '产物是六元环烯烃，官能团由二烯与烯烃转化为环内 C=C。', active: ['c1', 'c2'] }
    ]
  },
  {
    id: 'grignard',
    en: 'Grignard Reaction',
    zh: '格氏反应',
    category: '金属有机',
    desc: '格氏试剂 RMgX 中碳-镁键高度极化，使碳带负电荷。碳负离子进攻羰基碳，经水解得到醇。',
    conditions: '无水乙醚或 THF；反应后加水或稀酸水解',
    reagents: 'RMgX，常用 Mg + RX 制备',
    fg: ['C-Mg 键', 'C=O 羰基', '生成 C-C 键与 C-OH'],
    a: 'ch3mgbr',
    b: 'formaldehyde',
    p: 'ethanol',
    aLabel: '格氏试剂',
    bLabel: '甲醛',
    pLabel: '醇',
    steps: [
      { text: '碳-镁键极化，甲基带碳负离子性质，是强亲核体。', active: ['c', 'mg'], ab: ['c-mg'] },
      { text: '碳负离子进攻羰基碳，π 电子向氧移动，形成 C-C 键。', active: ['c', 'o'], ab: ['c-o'] },
      { text: '水解后得到醇，氧与氢结合形成羟基。', active: ['o', 'h'] }
    ]
  },
  {
    id: 'wittig',
    en: 'Wittig Reaction',
    zh: '维蒂希反应',
    category: '碳碳双键',
    desc: '磷叶立德与醛或酮的羰基反应，经由四元环状中间体生成烯烃和氧化三苯基膦，是构建 C=C 的经典方法。',
    conditions: 'THF 或 DMSO；磷盐需先用碱脱质子',
    reagents: '磷叶立德 Ph3P=CHR',
    fg: ['P=C 叶立德', 'C=O 羰基', '生成 C=C 与 P=O'],
    a: 'ylide',
    b: 'aldehyde',
    p: 'alkene',
    aLabel: '磷叶立德',
    bLabel: '醛/酮',
    pLabel: '烯烃',
    steps: [
      { text: '叶立德碳带负电荷，作为亲核体靠近羰基碳。', active: ['p', 'c'], ab: ['p-c'] },
      { text: '形成含 P 与 O 的四元环中间体，随后 P=O 键驱动裂解。', active: ['p', 'c', 'o'] },
      { text: '生成 C=C 双键与氧化三苯基膦，二者分离。', active: ['c1', 'c2'], ab: ['c1-c2'] }
    ]
  },
  {
    id: 'aldol',
    en: 'Aldol Condensation',
    zh: '羟醛缩合反应',
    category: '羰基化学',
    desc: '醛或酮的 α-氢被碱夺取形成烯醇负离子，进攻另一分子羰基生成 β-羟基醛；加热脱水得到 α,β-不饱和羰基化合物。',
    conditions: '稀碱催化，或低温强碱 LDA 控制烯醇负离子',
    reagents: 'NaOH / LDA',
    fg: ['α-H', 'C=O 羰基', '烯醇负离子', 'β-OH', 'C=C'],
    a: 'acetaldehyde',
    b: 'acetaldehyde',
    p: 'crotonaldehyde',
    aLabel: '乙醛',
    bLabel: '乙醛',
    pLabel: '巴豆醛',
    steps: [
      { text: '碱夺取 α-氢，生成烯醇负离子。', active: ['c1', 'c2'], ab: ['c1-c2'] },
      { text: '烯醇负离子进攻另一分子羰基碳，生成 β-羟基醛。', active: ['c2', 'o'] },
      { text: '加热脱水，形成共轭的 α,β-不饱和醛。', active: ['c2', 'c3'], ab: ['c2-c3'] }
    ]
  },
  {
    id: 'friedel-crafts',
    en: 'Friedel-Crafts Acylation',
    zh: '傅-克酰化反应',
    category: '芳环化学',
    desc: '酰氯在三氯化铝催化下生成酰基正离子，对苯环发生亲电取代，得到芳酮。该反应不发生重排，常用来引入酰基。',
    conditions: 'AlCl3 催化，无水条件，CH2Cl2 等溶剂',
    reagents: '酰氯 RCOCl + AlCl3',
    fg: ['苯环 π 体系', 'C=O', 'C-Cl'],
    a: 'benzene',
    b: 'acylchloride',
    p: 'acetophenone',
    aLabel: '苯',
    bLabel: '乙酰氯',
    pLabel: '苯乙酮',
    steps: [
      { text: 'AlCl3 与酰氯配位，使羰基碳更具亲电性。', active: ['c2', 'cl'], ab: ['c2-cl'] },
      { text: '苯环 π 电子进攻酰基碳，形成 σ 配合物。', active: ['c1', 'c2'] },
      { text: '失去质子后恢复芳香性，得到芳酮。', active: ['c7', 'o'], ab: ['c7-o'] }
    ]
  },
  {
    id: 'claisen',
    en: 'Claisen Rearrangement',
    zh: '克莱森重排',
    category: '重排反应',
    desc: '烯丙基乙烯基醚在加热下经 [3,3]-σ 迁移重排为 γ,δ-不饱和羰基化合物。整个过程协同，不产生离子中间体。',
    conditions: '通常加热至 200°C 以上',
    reagents: '热重排，可配合 Lewis 酸',
    fg: ['烯丙基 C=C', '乙烯基醚 C=C-O', '产物 C=O'],
    a: 'allylVinylEther',
    b: null,
    p: 'pentenal',
    aLabel: '烯丙基乙烯基醚',
    bLabel: null,
    pLabel: '戊-4-烯醛',
    steps: [
      { text: '六个原子形成环状过渡态，σ 键与 π 键协同迁移。', active: ['c1', 'c5'], ab: ['c1-c2', 'c4-c5'] },
      { text: 'C-O 键断裂，C-C 键形成，氧最终以羰基形式存在。', active: ['c3', 'o'], ab: ['c3-o'] },
      { text: '产物为 γ,δ-不饱和醛。', active: ['c5', 'o'], ab: ['c5-o'] }
    ]
  },
  {
    id: 'knoevenagel',
    en: 'Knoevenagel Condensation',
    zh: '克脑文盖尔缩合',
    category: '羰基化学',
    desc: '活泼亚甲基化合物在弱碱催化下与醛酮缩合，脱水生成 α,β-不饱和化合物。',
    conditions: '弱碱如哌啶或吡啶，可加微量乙酸',
    reagents: '活泼亚甲基 + 醛/酮',
    fg: ['活泼亚甲基 -CH2(EWG)2', 'C=O', 'C=C'],
    a: 'benzaldehyde',
    b: 'malononitrile',
    p: 'benzylideneMalononitrile',
    aLabel: '苯甲醛',
    bLabel: '丙二腈',
    pLabel: '亚苄基丙二腈',
    steps: [
      { text: '弱碱夺取活泼亚甲基的氢，形成稳定碳负离子。', active: ['c2'], ab: ['c2-c3'] },
      { text: '碳负离子进攻醛基碳，形成加成中间体。', active: ['c7', 'c2'] },
      { text: '脱水消除，形成 α,β-不饱和双键。', active: ['c1', 'c2'], ab: ['c1-c2'] }
    ]
  },
  {
    id: 'beckmann',
    en: 'Beckmann Rearrangement',
    zh: '贝克曼重排',
    category: '重排反应',
    desc: '酮肟在酸催化下发生重排得到酰胺。环己酮肟重排生成己内酰胺，是尼龙-6 原料的重要合成步骤。',
    conditions: '浓硫酸、多聚磷酸或 PCl5',
    reagents: '酸催化',
    fg: ['C=N-OH', 'N-O 离去', 'C(=O)-NH 酰胺'],
    a: 'cyclohexanoneOxime',
    b: null,
    p: 'caprolactam',
    aLabel: '环己酮肟',
    bLabel: null,
    pLabel: '己内酰胺',
    steps: [
      { text: '酸质子化羟基后脱水，生成活泼的氮鎓中间体。', active: ['n', 'o'], ab: ['n-o'] },
      { text: '烷基从碳迁移到氮，碳上留下正电荷。', active: ['c1', 'n'], ab: ['c1-n'] },
      { text: '水捕获碳正离子并失去质子，生成酰胺。', active: ['c1', 'o'], ab: ['c1-o'] }
    ]
  },
  {
    id: 'hofmann',
    en: 'Hofmann Elimination',
    zh: '霍夫曼消除',
    category: '消除反应',
    desc: '季铵盐在加热下发生 β-氢消除，生成烯烃、胺和水。该反应遵循霍夫曼规则，主要得到取代较少的烯烃。',
    conditions: '季铵盐加热，常用氧化银先转为季铵碱',
    reagents: '季铵碱',
    fg: ['β-H', 'C-N+ 离去基', 'C=C'],
    a: 'ammonium',
    b: null,
    p: 'alkeneAmine',
    aLabel: '季铵盐',
    bLabel: null,
    pLabel: '烯烃 + 胺',
    steps: [
      { text: '季铵阳离子是良好的离去基，β-氢被碱夺取。', active: ['n'], ab: ['c2-n'] },
      { text: '电子形成 C=C，氮以胺的形式离去。', active: ['c1', 'c2'], ab: ['c1-c2'] },
      { text: '产物是烯烃与胺。', active: ['c1', 'c2', 'n'], ab: ['c1-c2'] }
    ]
  },
  {
    id: 'mannich',
    en: 'Mannich Reaction',
    zh: '曼尼希反应',
    category: '羰基化学',
    desc: '甲醛与仲胺生成亚胺正离子，烯醇式羰基化合物进攻亚胺，得到 β-氨基羰基化合物（Mannich 碱）。',
    conditions: '弱酸催化，水或醇作溶剂',
    reagents: '醛 + 仲胺 + 含 α-H 的羰基化合物',
    fg: ['C=O', '胺 N-H', '亚胺正离子', 'α-H', 'β-氨基羰基'],
    a: 'formaldehyde',
    b: 'dimethylamine',
    p: 'mannichBase',
    aLabel: '甲醛',
    bLabel: '二甲胺',
    pLabel: 'Mannich 碱',
    steps: [
      { text: '胺与醛缩合脱水，生成亚胺正离子。', active: ['c', 'o'], ab: ['c-o'] },
      { text: '羰基化合物的烯醇式进攻亚胺碳。', active: ['c1', 'c2'], ab: ['c1-c2'] },
      { text: '得到 β-氨基羰基化合物，氮与碳之间形成新键。', active: ['c4', 'n'], ab: ['c4-n'] }
    ]
  },
  {
    id: 'michael',
    en: 'Michael Addition',
    zh: '迈克尔加成',
    category: '羰基化学',
    desc: '亲核试剂对 α,β-不饱和羰基化合物的 β 碳发生共轭加成，生成稳定的碳负离子后质子化，得到 1,4-加成产物。',
    conditions: '碱催化，或使用有机铜锂试剂',
    reagents: '亲核体 + α,β-不饱和羰基化合物',
    fg: ['α,β-不饱和 C=O', 'β 碳', '亲核体', '烯醇负离子'],
    a: 'enone',
    b: 'acetaldehyde',
    p: 'michaelAdduct',
    aLabel: '烯酮',
    bLabel: '亲核体来源',
    pLabel: '1,4-加成产物',
    steps: [
      { text: '亲核体进攻 β 碳，双键电子转移到羰基氧形成烯醇负离子。', active: ['c1', 'c2'], ab: ['c1-c2'] },
      { text: '烯醇负离子质子化，恢复羰基。', active: ['c3', 'o'], ab: ['c3-o'] },
      { text: '产物在 β 位引入新基团，双键消失。', active: ['nu', 'c1'], ab: ['nu-c1'] }
    ]
  },
  {
    id: 'sharpless',
    en: 'Sharpless Epoxidation',
    zh: 'Sharpless 环氧化',
    category: '氧化反应',
    desc: '钛酸四异丙酯、酒石酸二乙酯与叔丁基过氧化氢共同作用，把烯丙醇选择性氧化成手性环氧醇，是经典不对称合成反应。',
    conditions: 'Ti(OiPr)4 + 酒石酸二乙酯 + TBHP，低温',
    reagents: 'TBHP，钛/酒石酸手性催化剂',
    fg: ['烯丙醇 C=C', 'C=C-O', 'O 转移', '环氧环'],
    a: 'allylicAlcohol',
    b: null,
    p: 'epoxyAlcohol',
    aLabel: '烯丙醇',
    bLabel: null,
    pLabel: '环氧醇',
    steps: [
      { text: '钛与酒石酸形成手性配位环境，固定烯丙醇取向。', active: ['c2', 'o'], ab: ['c2-c3'] },
      { text: '过氧化物把氧转移到 C=C 双键。', active: ['c1', 'c2'], ab: ['c1-c2'] },
      { text: '生成三元环氧环，羟基仍保持定位。', active: ['c1', 'c2', 'o'], ab: ['c1-o', 'c2-o'] }
    ]
  },
  {
    id: 'suzuki',
    en: 'Suzuki Coupling',
    zh: 'Suzuki 偶联反应',
    category: '过渡金属催化',
    desc: '钯催化芳基或烯基硼酸与卤代芳烃交叉偶联，生成联芳烃，是构建 C-C 键的常用方法。',
    conditions: 'Pd(0) 催化剂、碱、加热',
    reagents: 'ArB(OH)2 + ArX + Pd(PPh3)4',
    fg: ['C-B(OH)2', 'C-X 芳卤', 'Pd 氧化加成', 'C-C 偶联'],
    a: 'benzene',
    b: 'boronicAcid',
    p: 'biphenyl',
    aLabel: '芳基卤化物',
    bLabel: '芳基硼酸',
    pLabel: '联芳烃',
    steps: [
      { text: 'Pd(0) 对芳卤发生氧化加成，形成 Ar-Pd-X。', active: ['c1'], ab: ['c6-c1'] },
      { text: '碱活化硼酸后与钯发生转金属化。', active: ['b', 'o1'], ab: ['b-o1'] },
      { text: '还原消除形成 C-C 键，Pd(0) 再生。', active: ['a2', 'b6'], ab: ['a2-b6'] }
    ]
  },
  {
    id: 'heck',
    en: 'Heck Reaction',
    zh: 'Heck 反应',
    category: '过渡金属催化',
    desc: '钯催化芳基卤化物与烯烃偶联，芳基取代在烯烃末端，是合成取代烯烃的重要反应。',
    conditions: 'Pd 催化剂、碱、高温',
    reagents: 'ArX + 烯烃 + Pd',
    fg: ['C-X', 'C=C', 'β-氢消除', 'C-C 偶联'],
    a: 'benzene',
    b: 'alkene',
    p: 'styrene',
    aLabel: '芳基卤化物',
    bLabel: '烯烃',
    pLabel: '苯乙烯',
    steps: [
      { text: 'Pd 氧化加成到芳卤，形成芳基钯物种。', active: ['c1'], ab: ['c6-c1'] },
      { text: '烯烃插入钯碳键，形成新的 C-C 键。', active: ['c7', 'c8'], ab: ['c7-c8'] },
      { text: 'β-氢消除生成取代烯烃，钯催化剂再生。', active: ['c7', 'c8'], ab: ['c7-c8'] }
    ]
  },
  {
    id: 'baeyer-villiger',
    en: 'Baeyer-Villiger Oxidation',
    zh: '拜耳-维立格氧化',
    category: '氧化反应',
    desc: '过氧酸把酮氧化成酯或内酰胺的前体酯，反应经过 Criegee 中间体，富电子基团优先迁移。',
    conditions: 'mCPBA 或过氧酸，室温或加热',
    reagents: 'mCPBA / 过氧酸',
    fg: ['C=O 酮', '过氧酸 O-O', 'Criegee 中间体', '酯 C(=O)-O'],
    a: 'acetone',
    b: null,
    p: 'methylAcetate',
    aLabel: '丙酮',
    bLabel: null,
    pLabel: '乙酸甲酯',
    steps: [
      { text: '过氧酸对羰基发生亲核加成，形成 Criegee 中间体。', active: ['c2', 'o'], ab: ['c2-o'] },
      { text: '烷基从碳迁移到氧上，O-O 键断裂。', active: ['c1', 'c2'], ab: ['c1-c2'] },
      { text: '质子转移后得到酯。', active: ['o2', 'c3'], ab: ['o2-c3'] }
    ]
  },
  {
    id: 'curtius',
    en: 'Curtius Rearrangement',
    zh: 'Curtius 重排',
    category: '重排反应',
    desc: '酰基叠氮受热失去氮气，烷基迁移生成异氰酸酯；水解后得到少一个碳的伯胺，是碳链缩短与胺合成的经典方法。',
    conditions: '加热，或经氯甲酸酯/叠氮钠原位生成酰基叠氮',
    reagents: '酰基叠氮 RC(O)N3',
    fg: ['C=O', '叠氮 N3', 'N2 离去', '异氰酸酯 N=C=O'],
    a: 'acylAzide',
    b: null,
    p: 'isocyanate',
    aLabel: '酰基叠氮',
    bLabel: null,
    pLabel: '异氰酸酯',
    steps: [
      { text: '加热使叠氮失去 N2，生成酰基氮宾/氮烯中间体。', active: ['n1', 'n2'], ab: ['n1-n2'] },
      { text: '烷基从羰基迁移到氮，形成异氰酸酯。', active: ['c1', 'n'], ab: ['c1-n'] },
      { text: '异氰酸酯水解后得到伯胺。', active: ['n', 'c'], ab: ['n-c'] }
    ]
  }
];

const CATEGORIES = ['全部', ...new Set(REACTIONS.map((r) => r.category))];

let currentCategory = '全部';
let currentSearch = '';
let currentReactionId = null;
let stepIndex = 0;

/* 视图切换 */
function showLibrary() {
  document.getElementById('libraryView').classList.remove('hidden');
  document.getElementById('quizView').classList.add('hidden');
}

function showQuiz() {
  document.getElementById('libraryView').classList.add('hidden');
  document.getElementById('quizView').classList.remove('hidden');
  startQuiz();
}

/* 渲染分子 */
function moleculeFrom(id, opts) {
  return M[id] ? renderMolecule(M[id], opts) : '';
}

function equationSVG(r, step) {
  const active = step ? step.active || [] : [];
  const activeBonds = step ? step.ab || [] : [];
  const a = r.a ? moleculeFrom(r.a, { active, activeBonds, label: r.aLabel }) : '';
  const b = r.b ? moleculeFrom(r.b, { active, activeBonds, label: r.bLabel }) : '';
  const p = r.p ? moleculeFrom(r.p, { active, activeBonds, label: r.pLabel }) : '';

  return `
    <div class="molecule-block">${a}<strong>${r.aLabel || ''}</strong></div>
    ${b ? `<span class="equation-symbol">+</span><div class="molecule-block">${b}<strong>${r.bLabel}</strong></div>` : ''}
    <span class="equation-symbol">→</span>
    <div class="molecule-block">${p}<strong>${r.pLabel}</strong></div>
  `;
}

function renderLibrary() {
  const grid = document.getElementById('reactionGrid');
  const filtered = REACTIONS.filter((r) => {
    const catOk = currentCategory === '全部' || r.category === currentCategory;
    const q = currentSearch.trim().toLowerCase();
    const searchOk = !q || [r.en, r.zh, r.category, ...r.fg].join(' ').toLowerCase().includes(q);
    return catOk && searchOk;
  });

  document.getElementById('reactionCount').textContent = `共 ${filtered.length} 个反应`;
  grid.innerHTML = filtered.map((r) => `
    <button class="reaction-card" data-id="${r.id}">
      <div class="card-top">
        <span class="card-category cat-${r.category}">${r.category}</span>
        <span class="tag">${r.fg.length} 个关键点</span>
      </div>
      <div class="card-preview">${moleculeFrom(r.p, { label: r.pLabel })}</div>
      <h2 class="card-title">${r.en}</h2>
      <p class="card-zh">${r.zh}</p>
      <div class="card-tags">${r.fg.map((f) => `<span class="tag">${f}</span>`).join('')}</div>
    </button>
  `).join('');
}

function renderChips() {
  const wrap = document.getElementById('categoryChips');
  wrap.innerHTML = CATEGORIES.map((c) => `
    <button class="chip ${c === currentCategory ? 'active' : ''}" data-category="${c}">${c}</button>
  `).join('');
}

function renderDetail(r) {
  const content = document.getElementById('detailContent');
  const step = r.steps[stepIndex];
  content.innerHTML = `
    <div class="detail-header">
      <div class="detail-title-row">
        <h2>${r.en}</h2>
        <span>${r.zh}</span>
      </div>
      <p class="detail-desc">${r.desc}</p>
    </div>
    <div class="equation-box">${equationSVG(r, step)}</div>
    <div class="detail-grid">
      <div class="info-card">
        <h3>反应条件</h3>
        <ul class="info-list">
          <li><strong>条件</strong><span>${r.conditions}</span></li>
          <li><strong>试剂</strong><span>${r.reagents}</span></li>
        </ul>
      </div>
      <div class="info-card">
        <h3>关键官能团</h3>
        <div class="fg-chips">${r.fg.map((f) => `<span class="tag">${f}</span>`).join('')}</div>
      </div>
    </div>
    <div class="step-card">
      <h3>机理步骤</h3>
      <div class="steps">
        ${r.steps.map((s, i) => `
          <div class="step-item ${i === stepIndex ? 'active' : ''}" data-step="${i}">
            <span class="step-num">${i + 1}</span>
            <p>${s.text}</p>
          </div>
        `).join('')}
      </div>
      <div class="flow-panel">
        <svg viewBox="0 0 640 110" aria-label="电子流动示意">
          <line x1="70" y1="80" x2="200" y2="80" stroke="#475467" stroke-width="2" stroke-dasharray="5 4"/>
          <polygon points="206,80 192,74 192,86" fill="#b45309"/>
          <text x="135" y="58" text-anchor="middle" fill="#b45309" font-size="14" font-weight="700">电子流</text>
          <text x="135" y="96" text-anchor="middle" fill="#667085" font-size="12">第 ${stepIndex + 1} 步</text>
          <circle cx="380" cy="60" r="30" fill="#e6f4f2" stroke="#0f766e" stroke-width="2"/>
          <text x="380" y="56" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="700">π/σ 电子</text>
          <text x="380" y="76" text-anchor="middle" fill="#0f766e" font-size="12">协同迁移</text>
          <line x1="430" y1="80" x2="540" y2="80" stroke="#475467" stroke-width="2"/>
          <polygon points="546,80 532,74 532,86" fill="#475467"/>
          <text x="490" y="58" text-anchor="middle" fill="#667085" font-size="12">形成新键</text>
        </svg>
      </div>
    </div>
  `;

  content.querySelectorAll('.step-item').forEach((item) => {
    item.addEventListener('click', () => {
      stepIndex = parseInt(item.dataset.step, 10);
      renderDetail(r);
    });
  });
}

function openDetail(id) {
  const r = REACTIONS.find((x) => x.id === id);
  if (!r) return;
  currentReactionId = id;
  stepIndex = 0;
  renderDetail(r);
  document.getElementById('detailModal').classList.remove('hidden');
}

function closeDetail() {
  document.getElementById('detailModal').classList.add('hidden');
  currentReactionId = null;
}

/* 自测练习 */
const QUIZ = [
  {
    q: '狄尔斯–阿尔德反应属于哪种电子重排？',
    options: ['[4+2] 环加成', '[2+2] 环加成', '自由基取代', '亲核加成'],
    answer: 0,
    explain: '共轭二烯提供 4 个 π 电子，亲双烯体提供 2 个 π 电子，形成 [4+2] 环加成。'
  },
  {
    q: '格氏试剂 RMgX 中碳的主要性质是什么？',
    options: ['亲电体', '亲核体', '自由基', '路易斯酸'],
    answer: 1,
    explain: '碳-镁键极化使碳带负电荷，因此格氏试剂是强亲核体。'
  },
  {
    q: '维蒂希反应生成的主要碳碳官能团是什么？',
    options: ['C≡C', 'C=C', 'C=O', 'C-N'],
    answer: 1,
    explain: '磷叶立德与羰基反应生成烯烃 C=C。'
  },
  {
    q: '羟醛缩合脱水后的最终产物通常是？',
    options: ['β-羟基醛', 'α,β-不饱和羰基化合物', '羧酸', '醚'],
    answer: 1,
    explain: 'β-羟基醛加热脱水后生成 α,β-不饱和羰基化合物。'
  },
  {
    q: '傅-克酰化反应常用的催化剂是？',
    options: ['NaOH', 'AlCl3', 'Pd/C', 'H2SO4'],
    answer: 1,
    explain: '三氯化铝与酰氯配位，增强酰基碳的亲电性。'
  },
  {
    q: '贝克曼重排中环己酮肟主要生成什么？',
    options: ['己内酰胺', '环己醇', '苯酚', '己二酸'],
    answer: 0,
    explain: '环己酮肟重排得到己内酰胺，是尼龙-6 的单体。'
  },
  {
    q: 'Sharpless 环氧化以烯丙醇为底物，主要生成什么官能团？',
    options: ['环氧环', '羟基酮', '内酯', '烯醚'],
    answer: 0,
    explain: 'Sharpless 环氧化把烯丙醇中的 C=C 转化为手性环氧环。'
  },
  {
    q: 'Suzuki 偶联反应中，两个偶联底物通常是？',
    options: ['芳基硼酸与芳基卤化物', '两个格氏试剂', '烯烃与氢气', '醇与酸'],
    answer: 0,
    explain: 'Suzuki 反应是钯催化的有机硼化合物与卤代芳烃/烯烃偶联。'
  },
  {
    q: 'Baeyer-Villiger 氧化把酮转化为？',
    options: ['酯或内酯', '醛', '烯烃', '酰胺'],
    answer: 0,
    explain: '过氧酸把酮氧化成酯；环酮则生成内酯。'
  },
  {
    q: 'Michael 加成中亲核试剂主要进攻哪个位置？',
    options: ['β 碳', '羰基氧', 'α 碳', '溶剂分子'],
    answer: 0,
    explain: '亲核试剂对 α,β-不饱和羰基化合物的 β 碳发生共轭加成。'
  },
  {
    q: 'Curtius 重排中酰基叠氮失去什么后生成异氰酸酯？',
    options: ['氮气', '二氧化碳', '氢气', '氨'],
    answer: 0,
    explain: '酰基叠氮受热脱去 N2，经迁移重排生成异氰酸酯。'
  }
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function renderQuiz() {
  const card = document.getElementById('quizCard');
  const result = document.getElementById('quizResult');
  const progress = document.getElementById('quizProgress');

  if (quizIndex >= QUIZ.length) {
    card.classList.add('hidden');
    result.classList.remove('hidden');
    result.innerHTML = `
      <h2>练习完成</h2>
      <p>得分：${quizScore} / ${QUIZ.length}</p>
      <div class="fg-chips" style="justify-content:center;margin-top:12px">
        <button class="text-btn" id="restartQuiz">再测一次</button>
        <button class="text-btn" id="backAfterQuiz">返回反应库</button>
      </div>
    `;
    document.getElementById('restartQuiz').addEventListener('click', startQuiz);
    document.getElementById('backAfterQuiz').addEventListener('click', () => {
      showLibrary();
      document.getElementById('homeBtn').classList.add('active');
    });
    return;
  }

  card.classList.remove('hidden');
  result.classList.add('hidden');
  const item = QUIZ[quizIndex];
  progress.textContent = `第 ${quizIndex + 1} / ${QUIZ.length} 题`;

  card.innerHTML = `
    <p class="quiz-question">${item.q}</p>
    <div class="quiz-options">
      ${item.options.map((opt, i) => `
        <button class="quiz-option" data-opt="${i}" ${quizAnswered ? 'disabled' : ''}>${opt}</button>
      `).join('')}
    </div>
    <div class="quiz-feedback hidden" id="quizFeedback"></div>
  `;

  card.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (quizAnswered) return;
      const chosen = parseInt(btn.dataset.opt, 10);
      quizAnswered = true;
      const opts = card.querySelectorAll('.quiz-option');
      opts.forEach((b) => {
        const idx = parseInt(b.dataset.opt, 10);
        if (idx === item.answer) b.classList.add('correct');
        if (idx === chosen && idx !== item.answer) b.classList.add('wrong');
      });
      if (chosen === item.answer) quizScore += 1;
      const fb = document.getElementById('quizFeedback');
      fb.classList.remove('hidden');
      fb.innerHTML = `<strong>${chosen === item.answer ? '回答正确' : '回答错误'}</strong>　${item.explain}
        <div class="fg-chips" style="margin-top:10px"><button class="text-btn" id="nextQuiz">下一题</button></div>`;
      document.getElementById('nextQuiz').addEventListener('click', () => {
        quizIndex += 1;
        quizAnswered = false;
        renderQuiz();
      });
    });
  });
}

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  renderQuiz();
}

/* 事件绑定 */
document.getElementById('homeBtn').addEventListener('click', showLibrary);
document.getElementById('quizBtn').addEventListener('click', showQuiz);
document.getElementById('quizBackBtn').addEventListener('click', showLibrary);
document.getElementById('closeDetail').addEventListener('click', closeDetail);
document.getElementById('detailModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('detailModal')) closeDetail();
});
document.getElementById('searchInput').addEventListener('input', (e) => {
  currentSearch = e.target.value;
  renderLibrary();
});

document.getElementById('categoryChips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  currentCategory = chip.dataset.category;
  renderChips();
  renderLibrary();
});

document.getElementById('reactionGrid').addEventListener('click', (e) => {
  const card = e.target.closest('.reaction-card');
  if (card) openDetail(card.dataset.id);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !document.getElementById('detailModal').classList.contains('hidden')) {
    closeDetail();
  }
});

/* 初始化 */
renderChips();
renderLibrary();
if (window.lucide) lucide.createIcons();
