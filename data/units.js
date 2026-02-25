/**
 * FE聖魔の光石 味方ユニットデータ
 * ユニット名と上級クラス、成長率の紐付け
 * 参考: serenesforest.net, pegasusknight.com
 */

const UNITS = [
    // ===== 主人公 =====
    {
        id: "eirika", name: "エイリーク", classId: "great_lord_eirika", className: "グレートロード", defaultWeapon: "sieglinde",
        gender: "female", advancedClassName: "グレートロード(エイリーク)",
        baseLevel: 1, baseClass: "ロード(エイリーク)",
        baseStats: { hp: 16, str: 4, skl: 8, spd: 9, lck: 5, def: 3, res: 1, con: 5 },
        growthRates: { hp: 0.70, str: 0.40, skl: 0.60, spd: 0.60, lck: 0.60, def: 0.30, res: 0.30 },
        ccBonus: { hp: 3, str: 2, skl: 2, spd: 2, lck: 0, def: 3, res: 5, con: 1 },
        ccFlag: 1
    },
    {
        id: "ephraim", name: "エフラム", classId: "great_lord_ephraim", className: "グレートロード", defaultWeapon: "siegmund",
        gender: "male", advancedClassName: "グレートロード(エフラム)",
        baseLevel: 4, baseClass: "ロード(エフラム)",
        baseStats: { hp: 23, str: 8, skl: 9, spd: 11, lck: 8, def: 7, res: 2, con: 8 },
        growthRates: { hp: 0.80, str: 0.55, skl: 0.55, spd: 0.45, lck: 0.50, def: 0.35, res: 0.25 },
        ccBonus: { hp: 4, str: 1, skl: 1, spd: 1, lck: 0, def: 3, res: 3, con: 2 },
        ccFlag: 1
    },

    // ===== 騎兵系 =====
    {
        id: "seth", name: "ゼト", classId: "paladin", className: "パラディン", defaultWeapon: "silver_lance",
        gender: "male", advancedClassName: "パラディン(男)",
        baseLevel: 1, baseClass: "パラディン(男)",
        baseStats: { hp: 30, str: 14, skl: 13, spd: 12, lck: 12, def: 11, res: 8, con: 11 },
        growthRates: { hp: 0.90, str: 0.50, skl: 0.45, spd: 0.45, lck: 0.25, def: 0.40, res: 0.30 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },
    {
        id: "franz", name: "フランツ", classId: "paladin", className: "パラディン", defaultWeapon: "silver_lance",
        gender: "male", advancedClassName: "パラディン(男)",
        baseLevel: 1, baseClass: "ソシアルナイト",
        baseStats: { hp: 20, str: 7, skl: 5, spd: 8, lck: 3, def: 6, res: 1, con: 9 },
        growthRates: { hp: 0.80, str: 0.40, skl: 0.40, spd: 0.50, lck: 0.45, def: 0.25, res: 0.20 },
        ccBonus: { hp: 2, str: 1, skl: 1, spd: 1, lck: 0, def: 2, res: 1, con: 2 },
        ccFlag: 1
    },
    {
        id: "forde", name: "フォルデ", classId: "paladin", className: "パラディン", defaultWeapon: "silver_sword",
        gender: "male", advancedClassName: "パラディン(男)",
        baseLevel: 6, baseClass: "ソシアルナイト",
        baseStats: { hp: 25, str: 9, skl: 7, spd: 9, lck: 5, def: 7, res: 2, con: 9 },
        growthRates: { hp: 0.85, str: 0.45, skl: 0.40, spd: 0.45, lck: 0.30, def: 0.25, res: 0.20 },
        ccBonus: { hp: 2, str: 1, skl: 1, spd: 1, lck: 0, def: 2, res: 1, con: 2 },
        ccFlag: 1
    },
    {
        id: "kyle", name: "カイル", classId: "paladin", className: "パラディン", defaultWeapon: "silver_lance",
        gender: "male", advancedClassName: "パラディン(男)",
        baseLevel: 5, baseClass: "ソシアルナイト",
        baseStats: { hp: 24, str: 8, skl: 7, spd: 7, lck: 4, def: 8, res: 1, con: 10 },
        growthRates: { hp: 0.90, str: 0.50, skl: 0.40, spd: 0.40, lck: 0.20, def: 0.30, res: 0.15 },
        ccBonus: { hp: 2, str: 1, skl: 1, spd: 1, lck: 0, def: 2, res: 1, con: 2 },
        ccFlag: 1
    },
    {
        id: "duessel", name: "デュッセル", classId: "great_knight", className: "グレートナイト", defaultWeapon: "silver_axe",
        gender: "male", advancedClassName: "グレートナイト",
        baseLevel: 10, baseClass: "グレートナイト",
        baseStats: { hp: 43, str: 19, skl: 14, spd: 11, lck: 10, def: 18, res: 9, con: 14 },
        growthRates: { hp: 0.75, str: 0.45, skl: 0.30, spd: 0.25, lck: 0.20, def: 0.35, res: 0.15 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },

    // ===== 重装系 =====
    {
        id: "gilliam", name: "ギリアム", classId: "general", className: "ジェネラル", defaultWeapon: "silver_lance",
        gender: "male", advancedClassName: "ジェネラル",
        baseLevel: 4, baseClass: "アーマーナイト",
        baseStats: { hp: 25, str: 9, skl: 6, spd: 3, lck: 3, def: 9, res: 3, con: 14 },
        growthRates: { hp: 0.85, str: 0.45, skl: 0.35, spd: 0.20, lck: 0.30, def: 0.55, res: 0.25 },
        ccBonus: { hp: 4, str: 2, skl: 2, spd: 3, lck: 0, def: 2, res: 3, con: 2 },
        ccFlag: 1
    },
    // アメリア（見習い→下級→上級の2段階CC）
    {
        id: "amelia_general", name: "アメリア(ジェネラル)", classId: "general", className: "ジェネラル", defaultWeapon: "silver_lance",
        gender: "female", advancedClassName: "ジェネラル",
        baseLevel: 1, baseClass: "見習い兵士",
        baseStats: { hp: 16, str: 3, skl: 3, spd: 4, lck: 6, def: 3, res: 1, con: 4 },
        growthRates: { hp: 0.60, str: 0.35, skl: 0.40, spd: 0.45, lck: 0.50, def: 0.30, res: 0.15 },
        isTrainee: true,
        ccBonus1: { hp: 2, str: 1, skl: 1, spd: 1, lck: 0, def: 2, res: 0, con: 4 },
        ccBonus2: { hp: 3, str: 2, skl: 3, spd: 2, lck: 0, def: 3, res: 3, con: 1 },
        ccFlag: 1
    },
    {
        id: "amelia_paladin", name: "アメリア(パラディン)", classId: "paladin", className: "パラディン", defaultWeapon: "silver_lance",
        gender: "female", advancedClassName: "パラディン(女)",
        baseLevel: 1, baseClass: "見習い兵士",
        baseStats: { hp: 16, str: 3, skl: 3, spd: 4, lck: 6, def: 3, res: 1, con: 4 },
        growthRates: { hp: 0.60, str: 0.35, skl: 0.40, spd: 0.45, lck: 0.50, def: 0.30, res: 0.15 },
        isTrainee: true,
        ccBonus1: { hp: 1, str: 2, skl: 2, spd: 2, lck: 0, def: 0, res: 0, con: 3 },
        ccBonus2: { hp: 1, str: 1, skl: 1, spd: 2, lck: 0, def: 1, res: 2, con: 0 },
        ccFlag: 1
    },
    {
        id: "amelia_great_knight", name: "アメリア(グレートナイト)", classId: "great_knight", className: "グレートナイト", defaultWeapon: "silver_lance",
        gender: "female", advancedClassName: "グレートナイト",
        baseLevel: 1, baseClass: "見習い兵士",
        baseStats: { hp: 16, str: 3, skl: 3, spd: 4, lck: 6, def: 3, res: 1, con: 4 },
        growthRates: { hp: 0.60, str: 0.35, skl: 0.40, spd: 0.45, lck: 0.50, def: 0.30, res: 0.15 },
        isTrainee: true,
        ccBonus1: { hp: 1, str: 2, skl: 2, spd: 2, lck: 0, def: 0, res: 0, con: 3 },
        ccBonus2: { hp: 3, str: 1, skl: 1, spd: 2, lck: 0, def: 2, res: 2, con: 1 },
        ccFlag: 1
    },
    {
        id: "amelia_super", name: "アメリア(新人兵士)", classId: "super_recruit", className: "新人兵士", defaultWeapon: "silver_lance",
        gender: "female", advancedClassName: "新人兵士",
        baseLevel: 1, baseClass: "見習い兵士",
        baseStats: { hp: 16, str: 3, skl: 3, spd: 4, lck: 6, def: 3, res: 1, con: 4 },
        growthRates: { hp: 0.60, str: 0.35, skl: 0.40, spd: 0.45, lck: 0.50, def: 0.30, res: 0.15 },
        isSuperTrainee: true,
        ccBonus1: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccBonus2: { hp: 3, str: 2, skl: 2, spd: 2, lck: 0, def: 2, res: 2, con: 0 },
        ccFlag: 1
    },

    // ===== 剣士系 =====
    {
        id: "joshua", name: "ヨシュア", classId: "swordmaster", className: "ソードマスター", defaultWeapon: "killing_edge",
        gender: "male", advancedClassName: "ソードマスター(男)",
        baseLevel: 5, baseClass: "剣士",
        baseStats: { hp: 24, str: 8, skl: 13, spd: 12, lck: 7, def: 5, res: 2, con: 8 },
        growthRates: { hp: 0.80, str: 0.35, skl: 0.55, spd: 0.55, lck: 0.30, def: 0.20, res: 0.20 },
        ccBonus: { hp: 5, str: 2, skl: 0, spd: 0, lck: 0, def: 2, res: 1, con: 1 },
        ccFlag: 1
    },
    {
        id: "marisa", name: "マリカ", classId: "swordmaster", className: "ソードマスター", defaultWeapon: "shamshir",
        gender: "female", advancedClassName: "ソードマスター(女)",
        baseLevel: 5, baseClass: "剣士",
        baseStats: { hp: 23, str: 7, skl: 12, spd: 13, lck: 9, def: 4, res: 4, con: 5 },
        growthRates: { hp: 0.75, str: 0.30, skl: 0.55, spd: 0.60, lck: 0.45, def: 0.15, res: 0.25 },
        ccBonus: { hp: 5, str: 2, skl: 0, spd: 0, lck: 0, def: 2, res: 1, con: 1 },
        ccFlag: 1
    },

    // ===== 傭兵系 =====
    {
        id: "gerik", name: "ジスト", classId: "hero", className: "勇者", defaultWeapon: "brave_sword",
        gender: "male", advancedClassName: "勇者",
        baseLevel: 10, baseClass: "傭兵",
        baseStats: { hp: 32, str: 14, skl: 16, spd: 13, lck: 8, def: 9, res: 3, con: 11 },
        growthRates: { hp: 0.90, str: 0.50, skl: 0.35, spd: 0.30, lck: 0.25, def: 0.25, res: 0.15 },
        ccBonus: { hp: 4, str: 0, skl: 2, spd: 2, lck: 0, def: 2, res: 2, con: 1 },
        ccFlag: 1
    },

    // ===== 斧系 =====
    // ロス（見習い→下級→上級の2段階CC）
    {
        id: "ross_hero", name: "ロス(勇者)", classId: "hero", className: "勇者", defaultWeapon: "brave_sword",
        gender: "male", advancedClassName: "勇者",
        baseLevel: 1, baseClass: "見習い戦士",
        baseStats: { hp: 15, str: 5, skl: 2, spd: 3, lck: 7, def: 2, res: 0, con: 8 },
        growthRates: { hp: 0.70, str: 0.50, skl: 0.35, spd: 0.30, lck: 0.40, def: 0.25, res: 0.20 },
        isTrainee: true,
        ccBonus1: { hp: 2, str: 2, skl: 1, spd: 1, lck: 0, def: 0, res: 0, con: 3 },
        ccBonus2: { hp: 4, str: 1, skl: 2, spd: 2, lck: 0, def: 2, res: 2, con: 2 },
        ccFlag: 1
    },
    {
        id: "ross_warrior", name: "ロス(ウォーリア)", classId: "warrior", className: "ウォーリア", defaultWeapon: "silver_axe",
        gender: "male", advancedClassName: "ウォーリア",
        baseLevel: 1, baseClass: "見習い戦士",
        baseStats: { hp: 15, str: 5, skl: 2, spd: 3, lck: 7, def: 2, res: 0, con: 8 },
        growthRates: { hp: 0.70, str: 0.50, skl: 0.35, spd: 0.30, lck: 0.40, def: 0.25, res: 0.20 },
        isTrainee: true,
        ccBonus1: { hp: 2, str: 2, skl: 1, spd: 1, lck: 0, def: 0, res: 0, con: 3 },
        ccBonus2: { hp: 3, str: 1, skl: 2, spd: 0, lck: 0, def: 3, res: 3, con: 2 },
        ccFlag: 1
    },
    {
        id: "ross_berserker", name: "ロス(狂戦士)", classId: "berserker", className: "狂戦士", defaultWeapon: "killer_axe",
        gender: "male", advancedClassName: "狂戦士",
        baseLevel: 1, baseClass: "見習い戦士",
        baseStats: { hp: 15, str: 5, skl: 2, spd: 3, lck: 7, def: 2, res: 0, con: 8 },
        growthRates: { hp: 0.70, str: 0.50, skl: 0.35, spd: 0.30, lck: 0.40, def: 0.25, res: 0.20 },
        isTrainee: true,
        ccBonus1: { hp: 2, str: 2, skl: 1, spd: 1, lck: 0, def: 0, res: 0, con: 2 },
        ccBonus2: { hp: 3, str: 2, skl: 2, spd: 3, lck: 0, def: 1, res: 0, con: 2 },
        ccFlag: 1
    },
    {
        id: "ross_super", name: "ロス(かけだし戦士)", classId: "super_journeyman", className: "かけだし戦士", defaultWeapon: "silver_axe",
        gender: "male", advancedClassName: "かけだし戦士",
        baseLevel: 1, baseClass: "見習い戦士",
        baseStats: { hp: 15, str: 5, skl: 2, spd: 3, lck: 7, def: 2, res: 0, con: 8 },
        growthRates: { hp: 0.70, str: 0.50, skl: 0.35, spd: 0.30, lck: 0.40, def: 0.25, res: 0.20 },
        isSuperTrainee: true,
        ccBonus1: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccBonus2: { hp: 3, str: 2, skl: 2, spd: 2, lck: 0, def: 2, res: 2, con: 0 },
        ccFlag: 1
    },
    {
        id: "garcia", name: "ガルシア", classId: "warrior", className: "ウォーリア", defaultWeapon: "silver_axe",
        gender: "male", advancedClassName: "ウォーリア",
        baseLevel: 4, baseClass: "戦士",
        baseStats: { hp: 28, str: 9, skl: 6, spd: 5, lck: 4, def: 4, res: 0, con: 13 },
        growthRates: { hp: 0.85, str: 0.55, skl: 0.35, spd: 0.25, lck: 0.30, def: 0.25, res: 0.15 },
        ccBonus: { hp: 3, str: 1, skl: 2, spd: 0, lck: 0, def: 3, res: 3, con: 2 },
        ccFlag: 1
    },
    {
        id: "dozla", name: "ドズラ", classId: "berserker", className: "狂戦士", defaultWeapon: "killer_axe",
        gender: "male", advancedClassName: "狂戦士",
        baseLevel: 1, baseClass: "狂戦士",
        baseStats: { hp: 43, str: 16, skl: 11, spd: 9, lck: 4, def: 11, res: 6, con: 16 },
        growthRates: { hp: 0.75, str: 0.50, skl: 0.25, spd: 0.25, lck: 0.20, def: 0.25, res: 0.15 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },

    // ===== 弓系 =====
    {
        id: "neimi", name: "ネイミー", classId: "sniper", className: "スナイパー", defaultWeapon: "silver_bow",
        gender: "female", advancedClassName: "スナイパー",
        baseLevel: 1, baseClass: "アーチャー(女)",
        baseStats: { hp: 17, str: 4, skl: 5, spd: 6, lck: 4, def: 3, res: 1, con: 5 },
        growthRates: { hp: 0.55, str: 0.45, skl: 0.50, spd: 0.60, lck: 0.50, def: 0.15, res: 0.25 },
        ccBonus: { hp: 3, str: 1, skl: 2, spd: 2, lck: 0, def: 2, res: 3, con: 1 },
        ccFlag: 1
    },
    {
        id: "innes", name: "ヒーニアス", classId: "sniper", className: "スナイパー", defaultWeapon: "nidhogg",
        gender: "male", advancedClassName: "スナイパー",
        baseLevel: 1, baseClass: "スナイパー",
        baseStats: { hp: 31, str: 14, skl: 17, spd: 15, lck: 14, def: 10, res: 10, con: 8 },
        growthRates: { hp: 0.70, str: 0.35, skl: 0.40, spd: 0.45, lck: 0.40, def: 0.20, res: 0.25 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },

    // ===== 飛行系 =====
    {
        id: "vanessa", name: "ヴァネッサ", classId: "falcon", className: "ファルコンナイト", defaultWeapon: "silver_lance",
        gender: "female", advancedClassName: "ファルコンナイト",
        baseLevel: 1, baseClass: "ペガサスナイト",
        baseStats: { hp: 17, str: 5, skl: 7, spd: 9, lck: 5, def: 5, res: 4, con: 5 },
        growthRates: { hp: 0.60, str: 0.35, skl: 0.55, spd: 0.50, lck: 0.40, def: 0.20, res: 0.35 },
        ccBonus: { hp: 5, str: 2, skl: 0, spd: 0, lck: 0, def: 2, res: 2, con: 1 },
        ccFlag: 1
    },
    {
        id: "tana", name: "ターナ", classId: "falcon", className: "ファルコンナイト", defaultWeapon: "silver_lance",
        gender: "female", advancedClassName: "ファルコンナイト",
        baseLevel: 4, baseClass: "ペガサスナイト",
        baseStats: { hp: 20, str: 7, skl: 9, spd: 13, lck: 8, def: 5, res: 6, con: 5 },
        growthRates: { hp: 0.55, str: 0.40, skl: 0.50, spd: 0.60, lck: 0.50, def: 0.15, res: 0.30 },
        ccBonus: { hp: 5, str: 2, skl: 0, spd: 0, lck: 0, def: 2, res: 2, con: 1 },
        ccFlag: 1
    },
    {
        id: "cormag", name: "クーガー", classId: "wyvernlord", className: "ドラゴンマスター", defaultWeapon: "silver_lance",
        gender: "male", advancedClassName: "ドラゴンマスター(男)",
        baseLevel: 10, baseClass: "ドラゴンナイト",
        baseStats: { hp: 31, str: 14, skl: 10, spd: 9, lck: 6, def: 12, res: 2, con: 11 },
        growthRates: { hp: 0.85, str: 0.55, skl: 0.40, spd: 0.40, lck: 0.20, def: 0.30, res: 0.15 },
        ccBonus: { hp: 4, str: 0, skl: 2, spd: 2, lck: 0, def: 0, res: 2, con: 1 },
        ccFlag: 1
    },
    {
        id: "syrene", name: "シレーネ", classId: "falcon", className: "ファルコンナイト", defaultWeapon: "silver_lance",
        gender: "female", advancedClassName: "ファルコンナイト",
        baseLevel: 1, baseClass: "ファルコンナイト",
        baseStats: { hp: 30, str: 13, skl: 14, spd: 15, lck: 12, def: 11, res: 10, con: 6 },
        growthRates: { hp: 0.70, str: 0.35, skl: 0.35, spd: 0.40, lck: 0.35, def: 0.20, res: 0.30 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },

    // ===== 魔道士系 =====
    {
        id: "lute", name: "ルーテ", classId: "sage", className: "賢者", defaultWeapon: "elfire",
        gender: "female", advancedClassName: "賢者(女)",
        baseLevel: 1, baseClass: "魔道士(女)",
        baseStats: { hp: 17, str: 6, skl: 6, spd: 7, lck: 8, def: 3, res: 5, con: 3 },
        growthRates: { hp: 0.55, str: 0.50, skl: 0.45, spd: 0.40, lck: 0.45, def: 0.15, res: 0.45 },
        ccBonus: { hp: 4, str: 1, skl: 0, spd: 0, lck: 0, def: 3, res: 3, con: 1 },
        ccFlag: 1
    },
    {
        id: "artur", name: "アスレイ", classId: "bishop", className: "司祭", defaultWeapon: "divine",
        gender: "male", advancedClassName: "司祭(男)",
        baseLevel: 3, baseClass: "修道士",
        baseStats: { hp: 20, str: 6, skl: 6, spd: 8, lck: 2, def: 1, res: 6, con: 6 },
        growthRates: { hp: 0.60, str: 0.50, skl: 0.55, spd: 0.40, lck: 0.20, def: 0.15, res: 0.55 },
        ccBonus: { hp: 3, str: 2, skl: 1, spd: 0, lck: 0, def: 3, res: 2, con: 1 },
        ccFlag: 1
    },
    {
        id: "natasha", name: "ナターシャ", classId: "bishop", className: "司祭", defaultWeapon: "shine",
        gender: "female", advancedClassName: "司祭(女)",
        baseLevel: 1, baseClass: "シスター",
        baseStats: { hp: 18, str: 3, skl: 5, spd: 8, lck: 7, def: 2, res: 6, con: 4 },
        growthRates: { hp: 0.45, str: 0.40, skl: 0.40, spd: 0.35, lck: 0.55, def: 0.10, res: 0.55 },
        ccBonus: { hp: 3, str: 2, skl: 1, spd: 0, lck: 0, def: 3, res: 2, con: 1 },
        ccFlag: 1
    },
    {
        id: "saleh", name: "サレフ", classId: "sage", className: "賢者", defaultWeapon: "elfire",
        gender: "male", advancedClassName: "賢者(男)",
        baseLevel: 1, baseClass: "賢者(男)",
        baseStats: { hp: 33, str: 16, skl: 17, spd: 15, lck: 10, def: 10, res: 14, con: 8 },
        growthRates: { hp: 0.65, str: 0.40, skl: 0.35, spd: 0.35, lck: 0.15, def: 0.15, res: 0.35 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },
    // ユアン（見習い→下級→上級の2段階CC）
    {
        id: "ewan_sage", name: "ユアン(賢者)", classId: "sage", className: "賢者", defaultWeapon: "elfire",
        gender: "male", advancedClassName: "賢者(男)",
        baseLevel: 1, baseClass: "見習い魔道士",
        baseStats: { hp: 15, str: 2, skl: 2, spd: 6, lck: 8, def: 2, res: 4, con: 4 },
        growthRates: { hp: 0.65, str: 0.45, skl: 0.40, spd: 0.45, lck: 0.45, def: 0.15, res: 0.40 },
        isTrainee: true,
        ccBonus1: { hp: 1, str: 1, skl: 2, spd: 1, lck: 0, def: 0, res: 2, con: 1 },
        ccBonus2: { hp: 4, str: 1, skl: 0, spd: 0, lck: 0, def: 3, res: 3, con: 1 },
        ccFlag: 1
    },
    {
        id: "ewan_mage_knight", name: "ユアン(マージナイト)", classId: "mage_knight", className: "マージナイト", defaultWeapon: "elfire",
        gender: "male", advancedClassName: "マージナイト",
        baseLevel: 1, baseClass: "見習い魔道士",
        baseStats: { hp: 15, str: 2, skl: 2, spd: 6, lck: 8, def: 2, res: 4, con: 4 },
        growthRates: { hp: 0.65, str: 0.45, skl: 0.40, spd: 0.45, lck: 0.45, def: 0.15, res: 0.40 },
        isTrainee: true,
        ccBonus1: { hp: 1, str: 1, skl: 2, spd: 1, lck: 0, def: 0, res: 2, con: 1 },
        ccBonus2: { hp: 3, str: 2, skl: 1, spd: 2, lck: 0, def: 2, res: 1, con: 1 },
        ccFlag: 1
    },
    {
        id: "ewan_druid", name: "ユアン(ドルイド)", classId: "druid", className: "ドルイド", defaultWeapon: "flux",
        gender: "male", advancedClassName: "ドルイド",
        baseLevel: 1, baseClass: "見習い魔道士",
        baseStats: { hp: 15, str: 2, skl: 2, spd: 6, lck: 8, def: 2, res: 4, con: 4 },
        growthRates: { hp: 0.65, str: 0.45, skl: 0.40, spd: 0.45, lck: 0.45, def: 0.15, res: 0.40 },
        isTrainee: true,
        ccBonus1: { hp: 1, str: 2, skl: 1, spd: 1, lck: 0, def: 0, res: 2, con: 2 },
        ccBonus2: { hp: 4, str: 3, skl: 2, spd: 2, lck: 0, def: 1, res: 0, con: 1 },
        ccFlag: 1
    },
    {
        id: "ewan_summoner", name: "ユアン(サマナー)", classId: "summoner", className: "サマナー", defaultWeapon: "flux",
        gender: "male", advancedClassName: "サマナー",
        baseLevel: 1, baseClass: "見習い魔道士",
        baseStats: { hp: 15, str: 2, skl: 2, spd: 6, lck: 8, def: 2, res: 4, con: 4 },
        growthRates: { hp: 0.65, str: 0.45, skl: 0.40, spd: 0.45, lck: 0.45, def: 0.15, res: 0.40 },
        isTrainee: true,
        ccBonus1: { hp: 1, str: 2, skl: 1, spd: 1, lck: 0, def: 0, res: 2, con: 2 },
        ccBonus2: { hp: 3, str: 1, skl: 3, spd: 1, lck: 0, def: 3, res: 1, con: 1 },
        ccFlag: 1
    },
    {
        id: "ewan_super", name: "ユアン(魔道士見習い)", classId: "super_pupil", className: "魔道士見習い", defaultWeapon: "elfire",
        gender: "male", advancedClassName: "魔道士見習い",
        baseLevel: 1, baseClass: "見習い魔道士",
        baseStats: { hp: 15, str: 2, skl: 2, spd: 6, lck: 8, def: 2, res: 4, con: 4 },
        growthRates: { hp: 0.65, str: 0.45, skl: 0.40, spd: 0.45, lck: 0.45, def: 0.15, res: 0.40 },
        isSuperTrainee: true,
        ccBonus1: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccBonus2: { hp: 3, str: 2, skl: 2, spd: 2, lck: 0, def: 2, res: 2, con: 0 },
        ccFlag: 1
    },
    {
        id: "knoll", name: "ノール", classId: "druid", className: "ドルイド", defaultWeapon: "flux",
        gender: "male", advancedClassName: "ドルイド",
        baseLevel: 10, baseClass: "シャーマン",
        baseStats: { hp: 22, str: 12, skl: 8, spd: 8, lck: 0, def: 2, res: 9, con: 6 },
        growthRates: { hp: 0.55, str: 0.45, skl: 0.40, spd: 0.30, lck: 0.10, def: 0.10, res: 0.40 },
        ccBonus: { hp: 4, str: 0, skl: 0, spd: 3, lck: 0, def: 2, res: 2, con: 1 },
        ccFlag: 1
    },
    {
        id: "larachel", name: "ラーチェル", classId: "valkyrie", className: "ヴァルキュリア", defaultWeapon: "shine",
        gender: "female", advancedClassName: "ヴァルキュリア",
        baseLevel: 3, baseClass: "トルバドール",
        baseStats: { hp: 18, str: 5, skl: 6, spd: 10, lck: 10, def: 4, res: 8, con: 4 },
        growthRates: { hp: 0.50, str: 0.45, skl: 0.35, spd: 0.50, lck: 0.65, def: 0.15, res: 0.50 },
        ccBonus: { hp: 3, str: 2, skl: 1, spd: 0, lck: 0, def: 2, res: 3, con: 1 },
        ccFlag: 1
    },

    // ===== 盗賊系 =====
    {
        id: "colm", name: "コーマ", classId: "assassin", className: "アサシン", defaultWeapon: "killing_edge",
        gender: "male", advancedClassName: "アサシン",
        baseLevel: 2, baseClass: "盗賊",
        baseStats: { hp: 18, str: 4, skl: 4, spd: 10, lck: 8, def: 3, res: 1, con: 6 },
        growthRates: { hp: 0.65, str: 0.30, skl: 0.40, spd: 0.65, lck: 0.45, def: 0.20, res: 0.15 },
        ccBonus: { hp: 3, str: 1, skl: 0, spd: 0, lck: 0, def: 2, res: 2, con: 0 },
        ccFlag: 1
    },
    {
        id: "rennac", name: "レナック", classId: "rogue", className: "ローグ", defaultWeapon: "killing_edge",
        gender: "male", advancedClassName: "ローグ",
        baseLevel: 1, baseClass: "ローグ",
        baseStats: { hp: 28, str: 10, skl: 13, spd: 17, lck: 12, def: 7, res: 4, con: 7 },
        growthRates: { hp: 0.60, str: 0.25, skl: 0.45, spd: 0.55, lck: 0.45, def: 0.25, res: 0.20 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },

    // ===== クリーチャー =====
    {
        id: "myrrh", name: "ミルラ", classId: "manakete", className: "マムクート", defaultWeapon: "dragonstone",
        gender: "female", advancedClassName: "マムクート",
        baseLevel: 1, baseClass: "マムクート",
        baseStats: { hp: 15, str: 2, skl: 4, spd: 3, lck: 5, def: 2, res: 6, con: 4 },
        growthRates: { hp: 0.90, str: 0.80, skl: 0.55, spd: 0.45, lck: 0.20, def: 0.50, res: 0.35 },
        ccBonus: { hp: 0, str: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0, con: 0 },
        ccFlag: 0
    },

    // ===== その他 =====
    {
        id: "moulder", name: "モルダ", classId: "bishop", className: "司祭", defaultWeapon: "shine",
        gender: "male", advancedClassName: "司祭(男)",
        baseLevel: 3, baseClass: "神官",
        baseStats: { hp: 20, str: 3, skl: 6, spd: 6, lck: 3, def: 2, res: 5, con: 8 },
        growthRates: { hp: 0.65, str: 0.40, skl: 0.40, spd: 0.35, lck: 0.30, def: 0.20, res: 0.50 },
        ccBonus: { hp: 3, str: 2, skl: 1, spd: 0, lck: 0, def: 3, res: 2, con: 1 },
        ccFlag: 1
    },
];

// ユニットIDでユニットを取得
function getUnitById(id) {
    return UNITS.find(unit => unit.id === id);
}

/**
 * レベルからステータス期待値を計算
 * 
 * @param {Object} unit - ユニットデータ
 * @param {number} level - 現在のレベル
 * @param {boolean} isClassChanged - クラスチェンジ済みかどうか
 * @returns {Object} 計算されたステータス
 */
function calculateExpectedStats(unit, level, isClassChanged) {
    if (!unit || unit.id === 'custom') {
        return null;
    }
    
    const base = unit.baseStats;
    const growth = unit.growthRates;
    
    // レベルアップ回数を計算
    let levelUpCount;
    if (unit.isSuperTrainee && isClassChanged) {
        // 見習い→見習い2段目→スーパー見習いの3段階CC
        // 見習いLv.1→10 (10 - baseLevel回) + 見習い2段目Lv.1→20 (19回) + スーパー見習いLv.1→level (level-1回)
        levelUpCount = (10 - unit.baseLevel) + 19 + (level - 1);
    } else if (unit.isTrainee && isClassChanged) {
        // 見習い→下級→上級の3段階CC
        // 見習いLv.1→10 (10 - baseLevel回) + 下級Lv.1→20 (19回) + 上級Lv.1→level (level-1回)
        levelUpCount = (10 - unit.baseLevel) + 19 + (level - 1);
    } else if (unit.ccFlag === 0 || !isClassChanged) {
        // 初期上級職 or クラスチェンジしていない場合
        levelUpCount = level - unit.baseLevel;
    } else {
        // クラスチェンジ済みの場合（下級職レベル20でCC想定）
        levelUpCount = (level + 20) - unit.baseLevel;
    }
    
    // レベルアップ回数が負になる場合は0に
    levelUpCount = Math.max(0, levelUpCount);
    
    // ステータス計算（期待値）
    const stats = {
        hp: Math.floor(base.hp + growth.hp * levelUpCount),
        str: Math.floor(base.str + growth.str * levelUpCount),
        skl: Math.floor(base.skl + growth.skl * levelUpCount),
        spd: Math.floor(base.spd + growth.spd * levelUpCount),
        lck: Math.floor(base.lck + growth.lck * levelUpCount),
        def: Math.floor(base.def + growth.def * levelUpCount),
        res: Math.floor(base.res + growth.res * levelUpCount),
        con: base.con
    };
    
    // クラスチェンジボーナスを加算
    if (isClassChanged && (unit.isTrainee || unit.isSuperTrainee)) {
        // 見習い系の2段階CC: ccBonus1 + ccBonus2
        const cc1 = unit.ccBonus1;
        const cc2 = unit.ccBonus2;
        stats.hp += cc1.hp + cc2.hp;
        stats.str += cc1.str + cc2.str;
        stats.skl += cc1.skl + cc2.skl;
        stats.spd += cc1.spd + cc2.spd;
        stats.lck += cc1.lck + cc2.lck;
        stats.def += cc1.def + cc2.def;
        stats.res += cc1.res + cc2.res;
        stats.con += cc1.con + cc2.con;
    } else if (isClassChanged && unit.ccFlag === 1) {
        const ccBonus = unit.ccBonus;
        stats.hp += ccBonus.hp;
        stats.str += ccBonus.str;
        stats.skl += ccBonus.skl;
        stats.spd += ccBonus.spd;
        stats.lck += ccBonus.lck;
        stats.def += ccBonus.def;
        stats.res += ccBonus.res;
        stats.con += ccBonus.con;
    }
    
    // クラス上限値を適用
    const caps = getStatCaps(unit, isClassChanged);
    if (caps) {
        stats.hp = Math.min(stats.hp, caps.hp);
        stats.str = Math.min(stats.str, caps.str);
        stats.skl = Math.min(stats.skl, caps.skl);
        stats.spd = Math.min(stats.spd, caps.spd);
        stats.lck = Math.min(stats.lck, caps.lck);
        stats.def = Math.min(stats.def, caps.def);
        stats.res = Math.min(stats.res, caps.res);
    }
    
    return stats;
}

/**
 * クラス上限値データ
 * 聖魔の光石のクラス上限値
 */
const CLASS_CAPS = {
    // === 下級職（共通：HP60, 他20, 幸運30） ===
    "ロード(エイリーク)": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "ロード(エフラム)": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "剣士": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "傭兵": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "ソシアルナイト": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "ペガサスナイト": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "ドラゴンナイト": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "海賊": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "戦士": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "アーマーナイト": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "盗賊": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "アーチャー(男)": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "アーチャー(女)": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "シスター": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "神官": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "トルバドール": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "魔道士(男)": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "魔道士(女)": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "修道士": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "シャーマン": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "見習い戦士": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "見習い兵士": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },
    "見習い魔道士": { hp: 60, str: 20, skl: 20, spd: 20, lck: 30, def: 20, res: 20 },

    // === 上級職 ===
    "グレートロード(エイリーク)": { hp: 60, str: 24, skl: 29, spd: 28, lck: 30, def: 22, res: 25 },
    "グレートロード(エフラム)": { hp: 60, str: 27, skl: 27, spd: 24, lck: 30, def: 25, res: 22 },
    "ソードマスター(男)": { hp: 60, str: 24, skl: 29, spd: 30, lck: 30, def: 22, res: 23 },
    "ソードマスター(女)": { hp: 60, str: 22, skl: 29, spd: 30, lck: 30, def: 22, res: 25 },
    "勇者": { hp: 60, str: 25, skl: 30, spd: 26, lck: 30, def: 25, res: 22 },
    "レンジャー": { hp: 60, str: 25, skl: 28, spd: 26, lck: 30, def: 22, res: 22 },
    "パラディン(男)": { hp: 60, str: 25, skl: 26, spd: 24, lck: 30, def: 25, res: 25 },
    "パラディン(女)": { hp: 60, str: 23, skl: 27, spd: 25, lck: 30, def: 24, res: 26 },
    "グレートナイト": { hp: 60, str: 27, skl: 24, spd: 22, lck: 30, def: 28, res: 23 },
    "ファルコンナイト": { hp: 60, str: 23, skl: 25, spd: 28, lck: 30, def: 23, res: 26 },
    "ドラゴンマスター(男)": { hp: 60, str: 27, skl: 25, spd: 23, lck: 30, def: 28, res: 22 },
    "ドラゴンマスター(女)": { hp: 60, str: 25, skl: 26, spd: 24, lck: 30, def: 27, res: 23 },
    "ワイバーンナイト": { hp: 60, str: 25, skl: 27, spd: 25, lck: 30, def: 26, res: 22 },
    "狂戦士": { hp: 60, str: 30, skl: 29, spd: 28, lck: 30, def: 23, res: 21 },
    "ウォーリア": { hp: 60, str: 30, skl: 28, spd: 26, lck: 30, def: 26, res: 22 },
    "ジェネラル": { hp: 60, str: 29, skl: 27, spd: 24, lck: 30, def: 30, res: 25 },
    "アサシン": { hp: 60, str: 20, skl: 30, spd: 30, lck: 30, def: 20, res: 20 },
    "ローグ": { hp: 60, str: 22, skl: 28, spd: 30, lck: 30, def: 22, res: 22 },
    "スナイパー": { hp: 60, str: 25, skl: 30, spd: 28, lck: 30, def: 25, res: 23 },
    "司祭(男)": { hp: 60, str: 25, skl: 26, spd: 24, lck: 30, def: 22, res: 30 },
    "司祭(女)": { hp: 60, str: 25, skl: 25, spd: 26, lck: 30, def: 21, res: 30 },
    "ヴァルキュリア": { hp: 60, str: 25, skl: 24, spd: 25, lck: 30, def: 24, res: 28 },
    "マージナイト": { hp: 60, str: 25, skl: 24, spd: 25, lck: 30, def: 24, res: 28 },
    "賢者(男)": { hp: 60, str: 28, skl: 30, spd: 26, lck: 30, def: 21, res: 25 },
    "賢者(女)": { hp: 60, str: 30, skl: 28, spd: 26, lck: 30, def: 21, res: 25 },
    "ドルイド": { hp: 60, str: 29, skl: 26, spd: 26, lck: 30, def: 21, res: 28 },
    "サマナー": { hp: 60, str: 25, skl: 26, spd: 26, lck: 30, def: 21, res: 28 },
    "マムクート": { hp: 60, str: 30, skl: 30, spd: 27, lck: 30, def: 30, res: 30 },
    // === スーパー見習い（全ステ30のロマン枠） ===
    "かけだし戦士": { hp: 60, str: 30, skl: 30, spd: 30, lck: 30, def: 30, res: 30 },
    "新人兵士": { hp: 60, str: 30, skl: 30, spd: 30, lck: 30, def: 30, res: 30 },
    "魔道士見習い": { hp: 60, str: 30, skl: 30, spd: 30, lck: 30, def: 30, res: 30 },
};

/**
 * ユニットのクラス上限値を取得
 */
function getStatCaps(unit, isClassChanged) {
    if (!unit || unit.id === 'custom') {
        return null;
    }
    
    let className;
    if (isClassChanged || unit.ccFlag === 0) {
        className = unit.advancedClassName || unit.className;
    } else {
        className = unit.baseClass;
    }
    
    let caps = CLASS_CAPS[className];
    
    if (!caps) {
        const genericName = className.replace(/\(男\)|\(女\)/g, '').trim();
        caps = CLASS_CAPS[genericName];
    }
    
    return caps || null;
}
