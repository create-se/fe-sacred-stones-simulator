/**
 * FE聖魔の光石 クラスデータ
 * 必殺補正・武器種・移動タイプなどを管理
 */

const CLASSES = {
    // ===== ロード =====
    lord_eirika: { name: "ロード(エイリーク)", critBonus: 0, weapons: ["sword"], movement: "foot" },
    lord_ephraim: { name: "ロード(エフラム)", critBonus: 0, weapons: ["lance"], movement: "foot" },
    great_lord_eirika: { name: "グレートロード(エイリーク)", critBonus: 0, weapons: ["sword", "lance"], movement: "foot" },
    great_lord_ephraim: { name: "グレートロード(エフラム)", critBonus: 0, weapons: ["lance", "sword"], movement: "foot" },

    // ===== 歩兵・剣 =====
    mercenary: { name: "傭兵", critBonus: 0, weapons: ["sword"], movement: "foot" },
    hero: { name: "勇者", critBonus: 0, weapons: ["sword", "axe"], movement: "foot" },
    myrmidon: { name: "剣士", critBonus: 0, weapons: ["sword"], movement: "foot" },
    swordmaster: { name: "ソードマスター", critBonus: 15, weapons: ["sword"], movement: "foot" },
    thief: { name: "盗賊", critBonus: 0, weapons: ["sword"], movement: "foot" },
    assassin: { name: "アサシン", critBonus: 0, weapons: ["sword"], movement: "foot", lethality: true },
    rogue: { name: "ローグ", critBonus: 0, weapons: ["sword"], movement: "foot" },
    ranger: { name: "レンジャー", critBonus: 0, weapons: ["sword", "bow"], movement: "foot" },

    // ===== 騎兵 =====
    cavalier: { name: "ソシアルナイト", critBonus: 0, weapons: ["sword", "lance"], movement: "cavalry" },
    paladin: { name: "パラディン", critBonus: 0, weapons: ["sword", "lance", "axe"], movement: "cavalry" },
    great_knight: { name: "グレートナイト", critBonus: 0, weapons: ["sword", "lance", "axe"], movement: "cavalry" },
    troubadour: { name: "トルバドール", critBonus: 0, weapons: ["staff"], movement: "cavalry" },
    valkyrie: { name: "ヴァルキュリア", critBonus: 0, weapons: ["light", "staff"], movement: "cavalry" },
    mage_knight: { name: "マージナイト", critBonus: 0, weapons: ["anima", "staff"], movement: "cavalry" },

    // ===== 重装 =====
    knight: { name: "アーマーナイト", critBonus: 0, weapons: ["lance"], movement: "armor" },
    general: { name: "ジェネラル", critBonus: 0, weapons: ["lance", "axe"], movement: "armor" },

    // ===== 斧 =====
    fighter: { name: "戦士", critBonus: 0, weapons: ["axe"], movement: "foot" },
    warrior: { name: "ウォーリア", critBonus: 0, weapons: ["axe", "bow"], movement: "foot" },
    brigand: { name: "山賊", critBonus: 0, weapons: ["axe"], movement: "foot" },
    pirate: { name: "海賊", critBonus: 0, weapons: ["axe"], movement: "foot" },
    berserker: { name: "狂戦士", critBonus: 15, weapons: ["axe"], movement: "foot" },

    // ===== 弓 =====
    archer: { name: "アーチャー", critBonus: 0, weapons: ["bow"], movement: "foot" },
    sniper: { name: "スナイパー", critBonus: 0, weapons: ["bow"], movement: "foot" },

    // ===== 魔道士 =====
    mage: { name: "魔道士", critBonus: 0, weapons: ["anima"], movement: "foot" },
    sage: { name: "賢者", critBonus: 0, weapons: ["anima", "light", "staff"], movement: "foot" },
    monk: { name: "修道士", critBonus: 0, weapons: ["light"], movement: "foot" },
    bishop: { name: "司祭", critBonus: 0, weapons: ["light", "staff"], movement: "foot", slayer: true },
    shaman: { name: "シャーマン", critBonus: 0, weapons: ["dark"], movement: "foot" },
    druid: { name: "ドルイド", critBonus: 0, weapons: ["dark", "anima", "staff"], movement: "foot" },
    summoner: { name: "サマナー", critBonus: 0, weapons: ["dark", "staff"], movement: "foot" },
    cleric: { name: "シスター", critBonus: 0, weapons: ["staff"], movement: "foot" },
    priest: { name: "神官", critBonus: 0, weapons: ["staff"], movement: "foot" },

    // ===== 飛行 =====
    pegasus: { name: "ペガサスナイト", critBonus: 0, weapons: ["lance"], movement: "flying" },
    falcon: { name: "ファルコンナイト", critBonus: 0, weapons: ["lance", "sword"], movement: "flying" },
    wyvern: { name: "ドラゴンナイト", critBonus: 0, weapons: ["lance"], movement: "flying" },
    wyvernlord: { name: "ドラゴンマスター", critBonus: 0, weapons: ["lance", "sword"], movement: "flying" },
    wyvern_knight: { name: "ワイバーンナイト", critBonus: 0, weapons: ["lance"], movement: "flying" },

    // ===== 見習い =====
    journeyman: { name: "見習い戦士", critBonus: 0, weapons: ["axe"], movement: "foot" },
    recruit: { name: "見習い兵士", critBonus: 0, weapons: ["lance"], movement: "foot" },
    pupil: { name: "見習い魔道士", critBonus: 0, weapons: ["anima"], movement: "foot" },
    super_journeyman: { name: "かけだし戦士", critBonus: 0, weapons: ["axe", "bow"], movement: "foot" },
    super_recruit: { name: "新人兵士", critBonus: 0, weapons: ["lance", "sword"], movement: "foot" },
    super_pupil: { name: "魔道士見習い", critBonus: 0, weapons: ["anima", "light", "dark"], movement: "foot" },

    // ===== その他 =====
    dancer: { name: "踊り子", critBonus: 0, weapons: ["sword"], movement: "foot" },
    manakete: { name: "マムクート", critBonus: 0, weapons: ["dragon"], movement: "foot" },
    necromancer: { name: "ネクロマンサー", critBonus: 0, weapons: ["dark"], movement: "foot" },

    // ===== モンスター =====
    revenant: { name: "リビングデッド", critBonus: 0, weapons: ["monster"], movement: "foot", isMonster: true },
    entombed: { name: "エントゥーム", critBonus: 0, weapons: ["monster"], movement: "foot", isMonster: true },
    skeleton: { name: "スケルトン", critBonus: 0, weapons: ["sword", "lance"], movement: "foot", isMonster: true },
    bonewalker: { name: "ボーンウォーカー", critBonus: 0, weapons: ["sword", "lance", "bow"], movement: "foot", isMonster: true },
    wight: { name: "ワイト", critBonus: 0, weapons: ["sword", "lance"], movement: "foot", isMonster: true },
    mogall: { name: "モーグリ", critBonus: 0, weapons: ["dark"], movement: "flying", isMonster: true },
    arch_mogall: { name: "アークモーグリ", critBonus: 0, weapons: ["dark"], movement: "flying", isMonster: true },
    gargoyle: { name: "ガーゴイル", critBonus: 0, weapons: ["lance"], movement: "flying", isMonster: true },
    deathgoyle: { name: "デスガーゴイル", critBonus: 0, weapons: ["lance"], movement: "flying", isMonster: true },
    bael: { name: "バエル", critBonus: 0, weapons: ["monster"], movement: "foot", isMonster: true },
    elder_bael: { name: "エルダバエル", critBonus: 0, weapons: ["monster"], movement: "foot", isMonster: true },
    cyclops: { name: "サイクロプス", critBonus: 0, weapons: ["axe"], movement: "foot", isMonster: true },
    tarvos: { name: "ターヴォス", critBonus: 0, weapons: ["axe"], movement: "cavalry", isMonster: true },
    maelduin: { name: "マルドゥーン", critBonus: 0, weapons: ["axe", "bow"], movement: "cavalry", isMonster: true },
    gorgon: { name: "ゴーゴン", critBonus: 0, weapons: ["dark"], movement: "foot", isMonster: true },
    gorgon_egg: { name: "ゴーゴンの卵", critBonus: 0, weapons: [], movement: "foot", isMonster: true },
    draco_zombie: { name: "ドラゴンゾンビ", critBonus: 0, weapons: ["dragon"], movement: "flying", isMonster: true },
    demon_king: { name: "魔王", critBonus: 0, weapons: ["dark"], movement: "foot", isMonster: true },
};

// クラスIDでクラス情報を取得
function getClassById(id) {
    return CLASSES[id] || null;
}

// 必殺補正を取得
function getCritBonus(classId) {
    const classInfo = CLASSES[classId];
    return classInfo ? classInfo.critBonus : 0;
}

// 移動タイプを取得
function getMovementType(classId) {
    const classInfo = CLASSES[classId];
    return classInfo ? classInfo.movement : "foot";
}

// 飛行ユニットかどうか
function isFlying(classId) {
    return getMovementType(classId) === "flying";
}

// 騎馬ユニットかどうか
function isCavalry(classId) {
    return getMovementType(classId) === "cavalry";
}

// 重装ユニットかどうか
function isArmored(classId) {
    return getMovementType(classId) === "armor";
}

// モンスターかどうか
function isMonster(classId) {
    const classInfo = CLASSES[classId];
    return classInfo ? !!classInfo.isMonster : false;
}

// 司祭のスレイヤースキル判定
function hasSlayer(classId) {
    const classInfo = CLASSES[classId];
    return classInfo ? !!classInfo.slayer : false;
}
