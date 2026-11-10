import type { Creature, Family } from "./types";

export const FAMILY_ORDER: Family[] = [
  "env",
  "null",
  "syntax",
  "async",
  "network",
  "memory",
];

export const FAMILY_META: Record<
  Family,
  { label: string; latin: string; color: string; soft: string; note: string }
> = {
  env: {
    label: "环境科",
    latin: "ENVIDAE",
    color: "#5F7A5B",
    soft: "#DFE6D6",
    note: "它们不住在代码里，住在你的终端里。",
  },
  null: {
    label: "空值科",
    latin: "NULLIDAE",
    color: "#5D5A52",
    soft: "#E3DFD5",
    note: "看起来什么都没有，偏偏最伤人。",
  },
  syntax: {
    label: "语法科",
    latin: "SYNTAXIDAE",
    color: "#A9712A",
    soft: "#F1DFC2",
    note: "差一个冒号，它就换一副面孔。",
  },
  async: {
    label: "异步科",
    latin: "ASYNCHRONIDAE",
    color: "#4F6572",
    soft: "#D9E1E5",
    note: "你等它的时候，它也在等你。",
  },
  network: {
    label: "网络科",
    latin: "NETWORKIDAE",
    color: "#9A5B47",
    soft: "#ECD9D0",
    note: "线另一头，总有人没接电话。",
  },
  memory: {
    label: "内存科",
    latin: "MEMORIDAE",
    color: "#78618F",
    soft: "#E5DBED",
    note: "它不咬人，只把屋子撑破。",
  },
};

const NAMES: Record<Family, string[]> = {
  env: ["迷路寄居蟹", "换壳寄居蟹", "提灯寄居蟹", "守门寄居蟹", "缺壳寄居蟹"],
  null: ["空壳蜗牛", "缺角蜗牛", "空屋蜗牛", "无槽蜗牛", "无足蜗牛"],
  syntax: ["缺环毛毛虫", "歪节毛毛虫", "错节毛毛虫", "断丝毛毛虫", "断尾毛毛虫"],
  async: ["漏网水母", "搁浅水母", "超时水母", "断须水母", "沉睡水母"],
  network: ["空网蜘蛛", "隔墙蜘蛛", "无证蜘蛛", "迷网蜘蛛", "缠网蜘蛛"],
  memory: ["撑肚蟾蜍", "鼓腹蟾蜍", "叠石蟾蜍", "满腹蟾蜍", "超长蟾蜍"],
};

// 每个图鉴位对应一张固定插画，名字必须和插画里的动物一致。
export const SPECIMEN_NAMES: Record<string, string> = {
  "env-01": "缺壳寄居蟹",
  "env-02": "迷路寄居蟹",
  "env-03": "占壳寄居蟹",
  "env-04": "守门寄居蟹",
  "env-05": "断径寄居蟹",
  "null-01": "空壳蜗牛",
  "null-02": "缺角蜗牛",
  "null-03": "空屋蜗牛",
  "null-04": "无槽蜗牛",
  "null-05": "无足蜗牛",
  "syntax-01": "缺环毛毛虫",
  "syntax-02": "歪节毛毛虫",
  "syntax-03": "错节毛毛虫",
  "syntax-04": "断丝毛毛虫",
  "syntax-05": "断尾毛毛虫",
  "async-01": "漏网水母",
  "async-02": "搁浅水母",
  "async-03": "超时水母",
  "async-04": "断须水母",
  "async-05": "沉睡水母",
  "network-01": "空网蜘蛛",
  "network-02": "隔墙蜘蛛",
  "network-03": "无证蜘蛛",
  "network-04": "迷网蜘蛛",
  "network-05": "缠网蜘蛛",
  "memory-01": "撑肚蟾蜍",
  "memory-02": "鼓腹蟾蜍",
  "memory-03": "叠石蟾蜍",
  "memory-04": "满腹蟾蜍",
  "memory-05": "超长蟾蜍",
};

export function specimenName(entryId?: string): string | undefined {
  return entryId ? SPECIMEN_NAMES[entryId] : undefined;
}

const GENERA: Record<Family, string> = {
  env: "ENVILLA",
  null: "NULLIA",
  syntax: "SYNTAXIA",
  async: "ASYNCHA",
  network: "RETIA",
  memory: "MEMORIA",
};

const EPITHETS = [
  "ERRANS",
  "VULGARIS",
  "NOCTURNUS",
  "FRAGILIS",
  "OBSCURA",
  "MINIMUS",
];

const TRAITS: Record<Family, string[]> = {
  env: ["畏光", "对 PATH 敏感", "喜欢潮湿的终端", "换环境就蜕壳"],
  null: ["半透明", "夜行", "遇空则缩", "触摸后消失"],
  syntax: ["怕空格", "左眼缺失", "以冒号为食", "受惊时变红"],
  async: ["不落地", "延迟产卵", "会短暂消失", "靠 Promise 呼吸"],
  network: ["八条腿都是网线", "夜里敲端口", "对 429 过敏", "闻得到 DNS"],
  memory: ["贪吃", "会撑大自己", "怕上限", "断尾释放空间"],
};

const QUOTES: Record<Family, string[]> = {
  env: ["我不在你的 venv 里。", "先把解释器对齐。", "换台机器，我就变个样。"],
  null: ["那里本来什么都没有。", "先判空，再爱我。", "你找的属性，从来不存在。"],
  syntax: ["少了一个冒号。", "上一行才是凶手。", "我看不懂这行括号。"],
  async: ["你还没等我。", "catch 我一下。", "我拒绝得静悄悄。"],
  network: ["端口那边没人。", "先看看我连的是谁。", "跨域这道墙，我过不去。"],
  memory: ["屋子太小了。", "别再一次性读完。", "递归没有尽头。"],
};

const EPITAPHS: Record<Family, string[]> = {
  env: ["它教会你检查虚拟环境。", "它提醒你先对齐解释器。", "它死于一次 pip install。"],
  null: ["它教会你判空。", "它提醒你看真实结构。", "它死于一个可选链。"],
  syntax: ["它教会你看上一行。", "它提醒你括号要闭合。", "它死于一次格式化。"],
  async: ["它教会你补 catch。", "它提醒你 await 一切。", "它死于一个 finally。"],
  network: ["它教会你先 curl。", "它提醒你确认端口。", "它死于一次重启。"],
  memory: ["它教会你分批处理。", "它提醒你别留引用。", "它死于一次流式读取。"],
};

export function fnv1a(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(list: T[], random: () => number): T {
  return list[Math.floor(random() * list.length)] ?? list[0];
}

export function creatureSeed(family: Family, errorType: string): number {
  return fnv1a(`${family}:${errorType}`);
}

export function makeCreature(
  family: Family,
  errorType: string,
  entryId?: string,
): Creature {
  const seed = creatureSeed(family, errorType);
  const random = mulberry32(seed);
  const traits = [...TRAITS[family]];
  const chosen: string[] = [];
  while (chosen.length < 3 && traits.length > 0) {
    const index = Math.floor(random() * traits.length);
    chosen.push(traits.splice(index, 1)[0]);
  }

  return {
    family,
    name: specimenName(entryId) ?? pick(NAMES[family], random),
    species: `${GENERA[family]} ${pick(EPITHETS, random)}`,
    traits: chosen,
    quote: pick(QUOTES[family], random),
    epitaph: pick(EPITAPHS[family], random),
    seed,
  };
}
