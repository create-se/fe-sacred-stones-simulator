/**
 * FE聖魔の光石 ボスデータ
 * 章順に並べています
 * 
 * difficulty: 'eirika_normal' = エイリーク編ノーマル
 *             'ephraim_normal' = エフラム編ノーマル
 * 
 * 参考: pegasusknight.com, serenesforest.net
 */

const BOSSES = [
    // ========================================
    // 共通章（序章～8章）
    // ========================================
    {
        id: "oneill",
        name: "オニール",
        chapter: "序章",
        classId: "fighter",
        className: "戦士",
        difficulty: "eirika_normal",
        stats: { hp: 20, str: 5, skl: 2, spd: 3, lck: 0, def: 3, res: 0, con: 10 },
        weapon: { id: "iron_axe", name: "てつの斧", type: "axe", might: 8, weight: 10, hit: 75, crit: 0 },
        description: "ガド軍の兵士。ルネス城に侵攻する。"
    },
    {
        id: "breguet",
        name: "ブレゲ",
        chapter: "1章",
        classId: "knight",
        className: "アーマーナイト",
        difficulty: "eirika_normal",
        stats: { hp: 20, str: 6, skl: 2, spd: 0, lck: 0, def: 9, res: 0, con: 13 },
        weapon: { id: "iron_lance", name: "てつの槍", type: "lance", might: 7, weight: 8, hit: 80, crit: 0 },
        description: "ガド軍のアーマーナイト。エイリークの逃亡を阻む。"
    },
    {
        id: "bone",
        name: "ボーン",
        chapter: "2章",
        classId: "fighter",
        className: "戦士",
        difficulty: "eirika_normal",
        stats: { hp: 23, str: 6, skl: 3, spd: 4, lck: 2, def: 4, res: 0, con: 11 },
        weapon: { id: "steel_axe", name: "はがねの斧", type: "axe", might: 11, weight: 15, hit: 65, crit: 0 },
        description: "山賊の一員。エイリークたちを狙う。"
    },
    {
        id: "bazba",
        name: "バズバ",
        chapter: "3章",
        classId: "brigand",
        className: "山賊",
        difficulty: "eirika_normal",
        stats: { hp: 27, str: 8, skl: 4, spd: 5, lck: 2, def: 5, res: 0, con: 12 },
        weapon: { id: "steel_axe", name: "はがねの斧", type: "axe", might: 11, weight: 15, hit: 65, crit: 0 },
        description: "バズバ山賊団の頭領。"
    },
    {
        id: "entombed_ch4",
        name: "エントゥーム",
        chapter: "4章",
        classId: "entombed",
        className: "エントゥーム",
        difficulty: "eirika_normal",
        stats: { hp: 33, str: 9, skl: 0, spd: 1, lck: 0, def: 1, res: 6, con: 14 },
        weapon: { id: "poison_claw", name: "毒の爪", type: "monster", might: 5, weight: 10, hit: 70, crit: 0 },
        description: "古代の遺跡に現れた上位アンデッド。"
    },
    {
        id: "saar",
        name: "サール",
        chapter: "5章",
        classId: "knight",
        className: "アーマーナイト",
        difficulty: "eirika_normal",
        stats: { hp: 27, str: 10, skl: 6, spd: 2, lck: 3, def: 12, res: 2, con: 14 },
        weapon: { id: "steel_lance", name: "はがねの槍", type: "lance", might: 10, weight: 13, hit: 70, crit: 0 },
        description: "ガド軍の守備隊長。"
    },
    {
        id: "zonta",
        name: "ゾンタ",
        chapter: "5x章",
        classId: "fighter",
        className: "戦士",
        difficulty: "eirika_normal",
        stats: { hp: 30, str: 10, skl: 5, spd: 5, lck: 3, def: 5, res: 0, con: 12 },
        weapon: { id: "steel_axe", name: "はがねの斧", type: "axe", might: 11, weight: 15, hit: 65, crit: 0 },
        description: "エフラム側の外伝のボス。"
    },
    {
        id: "novala",
        name: "ノヴァラ",
        chapter: "6章",
        classId: "shaman",
        className: "シャーマン",
        difficulty: "eirika_normal",
        stats: { hp: 22, str: 8, skl: 7, spd: 6, lck: 3, def: 3, res: 7, con: 7 },
        weapon: { id: "flux", name: "ミィル", type: "dark", might: 7, weight: 8, hit: 80, crit: 0 },
        description: "闇魔道士。グラド帝国に協力する。"
    },
    {
        id: "murray",
        name: "マレー",
        chapter: "7章",
        classId: "cavalier",
        className: "ソシアルナイト",
        difficulty: "eirika_normal",
        stats: { hp: 28, str: 10, skl: 8, spd: 8, lck: 4, def: 8, res: 3, con: 10 },
        weapon: { id: "steel_lance", name: "はがねの槍", type: "lance", might: 10, weight: 13, hit: 70, crit: 0 },
        description: "グラド帝国軍の指揮官。"
    },
    {
        id: "tirado",
        name: "ティラド",
        chapter: "8章",
        classId: "general",
        className: "ジェネラル",
        difficulty: "eirika_normal",
        stats: { hp: 34, str: 13, skl: 9, spd: 5, lck: 4, def: 15, res: 8, con: 15 },
        weapon: { id: "silver_lance", name: "ぎんの槍", type: "lance", might: 14, weight: 10, hit: 75, crit: 0 },
        description: "レンヴァル城を守るジェネラル。罠を仕掛ける。"
    },

    // ========================================
    // エイリーク編 ノーマル（9章E～15章E）
    // ========================================
    {
        id: "binks_e",
        name: "ビンクス",
        chapter: "9章",
        classId: "fighter",
        className: "戦士",
        difficulty: "eirika_normal",
        stats: { hp: 32, str: 12, skl: 6, spd: 7, lck: 3, def: 6, res: 2, con: 13 },
        weapon: { id: "steel_axe", name: "はがねの斧", type: "axe", might: 11, weight: 15, hit: 65, crit: 0 },
        description: "海岸に現れる盗賊団の頭。"
    },
    {
        id: "pablo_e",
        name: "パブロ",
        chapter: "10章",
        classId: "sage",
        className: "賢者",
        difficulty: "eirika_normal",
        stats: { hp: 28, str: 10, skl: 9, spd: 8, lck: 5, def: 5, res: 10, con: 8 },
        weapon: { id: "elfire", name: "エルファイアー", type: "anima", might: 10, weight: 10, hit: 85, crit: 0 },
        description: "カルシノのパブロ。裏切り者。"
    },
    {
        id: "phantom_ship_e",
        name: "デスガーゴイル",
        chapter: "11章",
        classId: "deathgoyle",
        className: "デスガーゴイル",
        difficulty: "eirika_normal",
        stats: { hp: 37, str: 14, skl: 12, spd: 11, lck: 0, def: 10, res: 5, con: 11 },
        weapon: { id: "killer_lance", name: "キラーランス", type: "lance", might: 10, weight: 9, hit: 70, crit: 30 },
        description: "幽霊船に棲むモンスター。"
    },
    {
        id: "aias_e",
        name: "アイアス",
        chapter: "13章",
        classId: "great_knight",
        className: "グレートナイト",
        difficulty: "eirika_normal",
        stats: { hp: 42, str: 16, skl: 14, spd: 10, lck: 7, def: 16, res: 8, con: 14 },
        weapon: { id: "silver_lance", name: "ぎんの槍", type: "lance", might: 14, weight: 10, hit: 75, crit: 0 },
        description: "帝国六将のひとり。グレートナイト。"
    },
    {
        id: "carlyle_e",
        name: "カーライル",
        chapter: "14章",
        classId: "swordmaster",
        className: "ソードマスター",
        difficulty: "eirika_normal",
        stats: { hp: 41, str: 17, skl: 21, spd: 20, lck: 10, def: 12, res: 8, con: 9 },
        weapon: { id: "wind_sword", name: "ウインドソード", type: "sword", might: 9, weight: 9, hit: 70, crit: 0 },
        description: "ジャハナの剣士。イスメアに想いを寄せる。"
    },
    {
        id: "caellach_e",
        name: "ケセルダ",
        chapter: "15章",
        classId: "hero",
        className: "勇者",
        difficulty: "eirika_normal",
        stats: { hp: 48, str: 20, skl: 16, spd: 14, lck: 5, def: 15, res: 10, con: 14 },
        weapon: { id: "tomahawk", name: "トマホーク", type: "axe", might: 13, weight: 14, hit: 65, crit: 0 },
        description: "帝国六将のひとり。「虎目」の異名を持つ。"
    },
    {
        id: "valter_e",
        name: "ヴァルター",
        chapter: "15章",
        classId: "wyvernlord",
        className: "ドラゴンマスター",
        difficulty: "eirika_normal",
        stats: { hp: 49, str: 19, skl: 16, spd: 18, lck: 5, def: 16, res: 12, con: 12 },
        weapon: { id: "spear", name: "スレンドスピア", type: "lance", might: 10, weight: 10, hit: 70, crit: 0 },
        description: "帝国六将のひとり。「月長石」の異名を持つ狂戦士。"
    },

    // ========================================
    // エフラム編 ノーマル（9章P～15章P）
    // ========================================
    {
        id: "gheb_p",
        name: "ゲブ",
        chapter: "9章",
        classId: "warrior",
        className: "ウォーリア",
        difficulty: "ephraim_normal",
        stats: { hp: 40, str: 14, skl: 6, spd: 4, lck: 2, def: 10, res: 2, con: 15 },
        weapon: { id: "killer_axe", name: "キラーアクス", type: "axe", might: 11, weight: 11, hit: 65, crit: 30 },
        description: "帝国の将軍。残虐で卑劣な男。"
    },
    {
        id: "beran_p",
        name: "ベラン",
        chapter: "10章",
        classId: "wyvernlord",
        className: "ドラゴンマスター",
        difficulty: "ephraim_normal",
        stats: { hp: 38, str: 15, skl: 12, spd: 12, lck: 5, def: 14, res: 5, con: 12 },
        weapon: { id: "killer_lance", name: "キラーランス", type: "lance", might: 10, weight: 9, hit: 70, crit: 30 },
        description: "帝国の竜騎士。"
    },
    {
        id: "draco_zombie_p",
        name: "ドラゴンゾンビ",
        chapter: "11章",
        classId: "draco_zombie",
        className: "ドラゴンゾンビ",
        difficulty: "ephraim_normal",
        stats: { hp: 55, str: 20, skl: 4, spd: 3, lck: 0, def: 20, res: 12, con: 25 },
        weapon: { id: "wretched_air", name: "邪竜のブレス", type: "dragon", might: 16, weight: 0, hit: 80, crit: 0, fixedDamage: false },
        description: "幽霊船のドラゴンゾンビ。"
    },
    {
        id: "aias_p",
        name: "アイアス",
        chapter: "13章",
        classId: "great_knight",
        className: "グレートナイト",
        difficulty: "ephraim_normal",
        stats: { hp: 42, str: 16, skl: 14, spd: 10, lck: 7, def: 16, res: 8, con: 14 },
        weapon: { id: "silver_lance", name: "ぎんの槍", type: "lance", might: 14, weight: 10, hit: 75, crit: 0 },
        description: "帝国六将のひとり。グレートナイト。"
    },
    {
        id: "selena_p",
        name: "セライナ",
        chapter: "13章",
        classId: "mage_knight",
        className: "マージナイト",
        difficulty: "ephraim_normal",
        stats: { hp: 32, str: 14, skl: 15, spd: 16, lck: 12, def: 7, res: 16, con: 6 },
        weapon: { id: "bolting", name: "ボルティング", type: "anima", might: 12, weight: 20, hit: 60, crit: 0 },
        description: "帝国六将のひとり。「蛍石」の異名を持つ忠臣。"
    },
    {
        id: "vigarde_p",
        name: "ヴィガルド",
        chapter: "14章",
        classId: "general",
        className: "ジェネラル",
        difficulty: "ephraim_normal",
        stats: { hp: 53, str: 20, skl: 14, spd: 8, lck: 0, def: 23, res: 10, con: 16 },
        weapon: { id: "silver_lance", name: "ぎんの槍", type: "lance", might: 14, weight: 10, hit: 75, crit: 0 },
        description: "グラド帝国皇帝。既に魔物に操られている。"
    },
    {
        id: "caellach_p",
        name: "ケセルダ",
        chapter: "15章",
        classId: "hero",
        className: "勇者",
        difficulty: "ephraim_normal",
        stats: { hp: 48, str: 20, skl: 16, spd: 14, lck: 5, def: 15, res: 10, con: 14 },
        weapon: { id: "tomahawk", name: "トマホーク", type: "axe", might: 13, weight: 14, hit: 65, crit: 0 },
        description: "帝国六将のひとり。「虎目」の異名を持つ。"
    },
    {
        id: "valter_p",
        name: "ヴァルター",
        chapter: "15章",
        classId: "wyvernlord",
        className: "ドラゴンマスター",
        difficulty: "ephraim_normal",
        stats: { hp: 49, str: 19, skl: 16, spd: 18, lck: 5, def: 16, res: 12, con: 12 },
        weapon: { id: "spear", name: "スレンドスピア", type: "lance", might: 10, weight: 10, hit: 70, crit: 0 },
        description: "帝国六将のひとり。「月長石」の異名を持つ狂戦士。"
    },

    // ========================================
    // 合流後（16章～終章）両ルート共通
    // ========================================
    {
        id: "orson",
        name: "オルソン",
        chapter: "16章",
        classId: "paladin",
        className: "パラディン",
        difficulty: "eirika_normal",
        stats: { hp: 43, str: 17, skl: 14, spd: 12, lck: 10, def: 15, res: 12, con: 12 },
        weapon: { id: "silver_sword", name: "ぎんの剣", type: "sword", might: 13, weight: 8, hit: 80, crit: 0 },
        description: "ルネス騎士団の元騎士。祖国を裏切った男。"
    },
    {
        id: "lyon_ch17",
        name: "リオン",
        chapter: "17章",
        classId: "necromancer",
        className: "ネクロマンサー",
        difficulty: "eirika_normal",
        stats: { hp: 50, str: 20, skl: 18, spd: 14, lck: 10, def: 15, res: 22, con: 9 },
        weapon: { id: "nosferatu", name: "リザイア", type: "dark", might: 10, weight: 14, hit: 70, crit: 0, drain: true },
        description: "グラド帝国の皇子。エイリークとエフラムの幼馴染。"
    },
    {
        id: "riev",
        name: "リヴ",
        chapter: "18章",
        classId: "bishop",
        className: "司祭",
        difficulty: "eirika_normal",
        stats: { hp: 44, str: 18, skl: 20, spd: 12, lck: 8, def: 10, res: 26, con: 10 },
        weapon: { id: "aura", name: "アルジローレ", type: "light", might: 12, weight: 15, hit: 90, crit: 15 },
        description: "帝国六将のひとり。「血の司祭」の異名を持つ。"
    },
    {
        id: "morva",
        name: "モルヴァ",
        chapter: "19章",
        classId: "draco_zombie",
        className: "ドラゴンゾンビ",
        difficulty: "eirika_normal",
        stats: { hp: 73, str: 22, skl: 10, spd: 5, lck: 0, def: 25, res: 18, con: 25 },
        weapon: { id: "wretched_air", name: "邪竜のブレス", type: "dragon", might: 18, weight: 0, hit: 85, crit: 0, fixedDamage: false },
        description: "マナケットの長老。ミルラの父。魔物に操られている。"
    },
    {
        id: "lyon_ch20",
        name: "リオン",
        chapter: "20章",
        classId: "necromancer",
        className: "ネクロマンサー",
        difficulty: "eirika_normal",
        stats: { hp: 60, str: 25, skl: 20, spd: 18, lck: 12, def: 20, res: 28, con: 10 },
        weapon: { id: "naglfar", name: "ナグルファル", type: "dark", might: 20, weight: 18, hit: 85, crit: 0 },
        description: "魔王の力に飲み込まれたリオン。"
    },
    {
        id: "demon_king",
        name: "魔王フォデス",
        chapter: "終章",
        classId: "demon_king",
        className: "魔王",
        difficulty: "eirika_normal",
        stats: { hp: 120, str: 30, skl: 25, spd: 18, lck: 30, def: 35, res: 40, con: 25 },
        weapon: { id: "demon_light", name: "魔王の闇", type: "dark", might: 30, weight: 0, hit: 150, crit: 0, fixedDamage: true, range: [1, 2, 3] },
        description: "かつて聖石に封じられた魔王。最後の敵。"
    },

    // ========================================
    // エフラム編 合流後（同じボスを複製）
    // ========================================
    {
        id: "orson_p",
        name: "オルソン",
        chapter: "16章",
        classId: "paladin",
        className: "パラディン",
        difficulty: "ephraim_normal",
        stats: { hp: 43, str: 17, skl: 14, spd: 12, lck: 10, def: 15, res: 12, con: 12 },
        weapon: { id: "silver_sword", name: "ぎんの剣", type: "sword", might: 13, weight: 8, hit: 80, crit: 0 },
        description: "ルネス騎士団の元騎士。祖国を裏切った男。"
    },
    {
        id: "lyon_ch17_p",
        name: "リオン",
        chapter: "17章",
        classId: "necromancer",
        className: "ネクロマンサー",
        difficulty: "ephraim_normal",
        stats: { hp: 50, str: 20, skl: 18, spd: 14, lck: 10, def: 15, res: 22, con: 9 },
        weapon: { id: "nosferatu", name: "リザイア", type: "dark", might: 10, weight: 14, hit: 70, crit: 0, drain: true },
        description: "グラド帝国の皇子。エイリークとエフラムの幼馴染。"
    },
    {
        id: "riev_p",
        name: "リヴ",
        chapter: "18章",
        classId: "bishop",
        className: "司祭",
        difficulty: "ephraim_normal",
        stats: { hp: 44, str: 18, skl: 20, spd: 12, lck: 8, def: 10, res: 26, con: 10 },
        weapon: { id: "aura", name: "アルジローレ", type: "light", might: 12, weight: 15, hit: 90, crit: 15 },
        description: "帝国六将のひとり。「血の司祭」の異名を持つ。"
    },
    {
        id: "morva_p",
        name: "モルヴァ",
        chapter: "19章",
        classId: "draco_zombie",
        className: "ドラゴンゾンビ",
        difficulty: "ephraim_normal",
        stats: { hp: 73, str: 22, skl: 10, spd: 5, lck: 0, def: 25, res: 18, con: 25 },
        weapon: { id: "wretched_air", name: "邪竜のブレス", type: "dragon", might: 18, weight: 0, hit: 85, crit: 0, fixedDamage: false },
        description: "マナケットの長老。ミルラの父。魔物に操られている。"
    },
    {
        id: "lyon_ch20_p",
        name: "リオン",
        chapter: "20章",
        classId: "necromancer",
        className: "ネクロマンサー",
        difficulty: "ephraim_normal",
        stats: { hp: 60, str: 25, skl: 20, spd: 18, lck: 12, def: 20, res: 28, con: 10 },
        weapon: { id: "naglfar", name: "ナグルファル", type: "dark", might: 20, weight: 18, hit: 85, crit: 0 },
        description: "魔王の力に飲み込まれたリオン。"
    },
    {
        id: "demon_king_p",
        name: "魔王フォデス",
        chapter: "終章",
        classId: "demon_king",
        className: "魔王",
        difficulty: "ephraim_normal",
        stats: { hp: 120, str: 30, skl: 25, spd: 18, lck: 30, def: 35, res: 40, con: 25 },
        weapon: { id: "demon_light", name: "魔王の闇", type: "dark", might: 30, weight: 0, hit: 150, crit: 0, fixedDamage: true, range: [1, 2, 3] },
        description: "かつて聖石に封じられた魔王。最後の敵。"
    },
];

// ボスの総数
const TOTAL_BOSSES = BOSSES.length;

// 章でボスを検索
function getBossesByChapter(chapter) {
    return BOSSES.filter(boss => boss.chapter === chapter);
}

// IDでボスを検索
function getBossById(id) {
    return BOSSES.find(boss => boss.id === id);
}

// 難易度でボスを検索
function getBossesByDifficulty(difficulty) {
    return BOSSES.filter(boss => boss.difficulty === difficulty);
}
