/**
 * Prayer Service - AI Prayer Generation
 * Template-based with contextual selection
 */

export type RelationshipWithGod = 'very_close' | 'okay' | 'distant' | 'struggling';
export type CurrentFeeling = 'peaceful' | 'anxious' | 'distracted' | 'sad' | 'angry' | 'grateful' | 'tired';
export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface PrayerInput {
    relationshipWithGod: RelationshipWithGod;
    currentFeeling: CurrentFeeling;
    timeOfDay?: TimeOfDay;
}

export interface GeneratedPrayer {
    text: string;
    reflection?: string;
}

const getTimeOfDay = (): TimeOfDay => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
};

// Prayer templates organized by relationship and feeling
const PRAYER_TEMPLATES: Record<RelationshipWithGod, Record<CurrentFeeling, string[]>> = {
    very_close: {
        peaceful: [
            `Lord, I thank You for this moment of peace.\nHelp me carry this stillness into the rest of my day.\nLet my actions reflect Your love,\nand may I be a vessel of Your peace to others.\nI surrender this moment to You. Amen.`,
            `Father, my heart feels full in Your presence.\nThank You for walking beside me today.\nHelp me stay rooted in this closeness,\neven when distractions call.\nI choose You. Amen.`,
        ],
        anxious: [
            `Lord, even in my anxiety, I know You are near.\nCalm the storms within me.\nRemind me that You hold all things together,\nand that I can rest in Your capable hands.\nI trust You with my worries. Amen.`,
            `Father, my heart races but my faith remains.\nHelp me breathe in Your peace\nand release the tension I'm carrying.\nYou are my safe place. Amen.`,
        ],
        distracted: [
            `Lord, my mind wanders but my heart seeks You.\nPull me back to what matters most.\nHelp me honor this pause\nand use my time with intention.\nRefocus my thoughts on You. Amen.`,
            `Father, I feel the pull of many things.\nGrant me clarity and purpose.\nLet this moment redirect my attention\ntoward what truly feeds my soul. Amen.`,
        ],
        sad: [
            `Lord, I bring my sadness to You.\nYou know the weight I carry today.\nComfort me with Your presence\nand remind me that joy comes in the morning.\nI rest in Your love. Amen.`,
            `Father, my heart is heavy,\nbut I know You are close to the brokenhearted.\nWrap me in Your comfort\nand give me strength for this moment. Amen.`,
        ],
        angry: [
            `Lord, I feel frustration rising within me.\nHelp me process these feelings with grace.\nTransform my anger into something constructive\nand guard my heart from bitterness. Amen.`,
            `Father, I come to You with raw emotions.\nYou can handle my anger.\nHelp me find healthy release\nand respond to life with Your wisdom. Amen.`,
        ],
        grateful: [
            `Lord, my heart overflows with gratitude.\nThank You for Your countless blessings,\nfor every breath and every moment.\nHelp me carry this thankfulness into all I do. Amen.`,
            `Father, I pause to thank You.\nFor life, for love, for Your constant presence.\nMay gratitude be my constant companion\nas I walk through this day. Amen.`,
        ],
        tired: [
            `Lord, I am weary but You are my rest.\nRenew my strength in this quiet moment.\nHelp me find energy in Your presence\nand wisdom to pace myself today. Amen.`,
            `Father, my body and mind need rest.\nEven now, let me draw from Your strength.\nCarry me through what lies ahead\nwith grace and endurance. Amen.`,
        ],
    },
    okay: {
        peaceful: [
            `Lord, I feel balanced today.\nThank You for this steadiness.\nHelp me grow closer to You\neven in ordinary moments like this. Amen.`,
            `Father, I come to You in a quiet place.\nDeepen my awareness of Your presence.\nMay this day bring unexpected blessings\nand opportunities to know You more. Amen.`,
        ],
        anxious: [
            `Lord, I feel tension creeping in.\nMeet me here before it takes hold.\nCover me with Your peace\nand remind me that I am not alone. Amen.`,
            `Father, anxiety whispers lies,\nbut Your truth speaks louder.\nHelp me choose faith over fear\nin this moment and beyond. Amen.`,
        ],
        distracted: [
            `Lord, I recognize how scattered I feel.\nThis pause is exactly what I needed.\nReorder my priorities\nand help me focus on what matters. Amen.`,
            `Father, the world pulls me in many directions.\nAnchor me in Your purpose.\nLet this moment recalibrate my heart\ntoward You. Amen.`,
        ],
        sad: [
            `Lord, there's a heaviness I can't quite name.\nBut You understand what I cannot express.\nSit with me in this sadness\nand be my comfort. Amen.`,
            `Father, I bring You a weary heart.\nI don't have the words, but You know.\nMeet me in this moment\nwith Your gentle presence. Amen.`,
        ],
        angry: [
            `Lord, something is stirring within me.\nHelp me understand these feelings.\nGuide my response\nand keep my heart soft. Amen.`,
            `Father, I feel friction in my spirit.\nBefore I react, help me pause.\nGive me wisdom and patience\nfor whatever comes next. Amen.`,
        ],
        grateful: [
            `Lord, I notice the good around me.\nThank You for opening my eyes.\nHelp me cultivate a thankful heart\nin all circumstances. Amen.`,
            `Father, gratitude fills this moment.\nFor simple blessings often overlooked,\nI pause to say thank You.\nGrow this awareness in me. Amen.`,
        ],
        tired: [
            `Lord, I'm running low.\nBut You are an endless source of strength.\nFill me with what I need\nfor the hours ahead. Amen.`,
            `Father, weariness has found me.\nBe my energy and my rest.\nHelp me take one step at a time\nwith Your strength. Amen.`,
        ],
    },
    distant: {
        peaceful: [
            `Lord, I feel far from You,\nyet there's an unexpected peace here.\nDraw me closer as I seek You.\nI want to bridge this distance. Amen.`,
            `Father, though I've wandered,\nI sense You haven't left.\nHelp me find my way back\nto the closeness I once knew. Amen.`,
        ],
        anxious: [
            `Lord, I'm anxious and feel disconnected.\nThis isn't where I want to be.\nHelp me take the first step back to You.\nMeet me in my weakness. Amen.`,
            `Father, anxiety compounds my distance.\nI know You're reaching out.\nGive me courage to reach back\nand find peace in Your presence. Amen.`,
        ],
        distracted: [
            `Lord, I'm distracted and drifting.\nThis moment reveals my need for You.\nRecapture my attention\nand renew my devotion. Amen.`,
            `Father, I've let other things fill the space\nwhere You should be.\nCall me back to what matters.\nI'm listening now. Amen.`,
        ],
        sad: [
            `Lord, I'm sad and feel alone.\nI know distance from You makes it worse.\nI'm taking this step toward You.\nMeet me here with Your comfort. Amen.`,
            `Father, in my sadness I've pulled away.\nBut You pursue me still.\nThank You for not giving up on me.\nDraw me close again. Amen.`,
        ],
        angry: [
            `Lord, I've been angry,\nmaybe even at You.\nI don't want this wall between us.\nHelp me work through these feelings. Amen.`,
            `Father, my anger has created distance.\nBut I know Your arms are still open.\nSoften my heart\nand restore what's been broken. Amen.`,
        ],
        grateful: [
            `Lord, even in the distance,\nI see Your blessings.\nThank You for pursuing me still.\nUse this gratitude to draw me near. Amen.`,
            `Father, I'm far but not forgotten.\nThank You for Your patient love.\nLet thankfulness be the bridge\nthat brings me home. Amen.`,
        ],
        tired: [
            `Lord, I'm tired and far from You.\nI don't have energy for the distance.\nCarry me back into Your presence.\nI need You more than ever. Amen.`,
            `Father, weariness and distance\nhave left me empty.\nRefill me with Your nearness.\nI'm reaching out. Amen.`,
        ],
    },
    struggling: {
        peaceful: [
            `Lord, I'm struggling but there's peace here.\nI don't understand it, but I receive it.\nStay close as I navigate this season.\nYou are my anchor. Amen.`,
            `Father, in the midst of my struggle,\nYou bring unexpected calm.\nThank You for not abandoning me.\nHelp me hold onto this peace. Amen.`,
        ],
        anxious: [
            `Lord, everything feels overwhelming.\nI'm struggling and anxiety is heavy.\nBe my rock when I cannot stand.\nI need You desperately. Amen.`,
            `Father, I'm barely holding on.\nAnxiety and doubt are closing in.\nBut You are greater than all of this.\nBe my strength right now. Amen.`,
        ],
        distracted: [
            `Lord, I can't focus and I'm struggling.\nMy mind races with worries and escapes.\nGround me in this moment.\nHelp me find You here. Amen.`,
            `Father, distraction feels safer than facing this.\nBut I know You're the answer.\nGive me courage to be present\nand find healing in You. Amen.`,
        ],
        sad: [
            `Lord, sadness and struggle are my companions.\nI feel like I'm walking through shadow.\nBut You promise to walk with me.\nDon't let me lose sight of Your light. Amen.`,
            `Father, I'm in a dark place.\nBut even here, You find me.\nBe my hope when I have none.\nCarry me through this valley. Amen.`,
        ],
        angry: [
            `Lord, I'm angry at everything,\nmaybe even at myself.\nI don't know how to fix this.\nMeet me in my brokenness. Amen.`,
            `Father, my struggle has turned to anger.\nI'm exhausted and frustrated.\nBut I bring it all to You.\nTransform what I cannot change. Amen.`,
        ],
        grateful: [
            `Lord, even in my struggle,\nI choose gratitude.\nThank You for small mercies\nand for never leaving my side. Amen.`,
            `Father, gratitude feels hard right now.\nBut I see Your faithfulness.\nHelp me build on this foundation\neven as I struggle. Amen.`,
        ],
        tired: [
            `Lord, I'm exhausted in every way.\nStruggling has drained me completely.\nBe my rest and my restoration.\nI have nothing left but You. Amen.`,
            `Father, I can't do this on my own.\nI'm tired of fighting.\nFight for me today.\nRenew me with Your strength. Amen.`,
        ],
    },
};

// Reflections based on time of day
const TIME_REFLECTIONS: Record<TimeOfDay, string[]> = {
    morning: [
        "May this day unfold with purpose and grace.",
        "Start this day rooted in peace.",
        "Morning mercies are new. Receive them.",
    ],
    afternoon: [
        "Pause, breathe, and recenter.",
        "The day is half done. Refocus what remains.",
        "Let this moment refresh your spirit.",
    ],
    evening: [
        "Wind down with gratitude for today.",
        "Evening rest begins with a peaceful heart.",
        "Let go of what the day held.",
    ],
    night: [
        "Rest well, knowing you are held.",
        "Release today. Tomorrow is in good hands.",
        "Sleep in peace. You are loved.",
    ],
};

const selectRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const PrayerService = {
    /**
     * Generate a personalized prayer based on user's emotional and spiritual state
     */
    generatePrayer(input: PrayerInput): GeneratedPrayer {
        const timeOfDay = input.timeOfDay || getTimeOfDay();

        const templates = PRAYER_TEMPLATES[input.relationshipWithGod][input.currentFeeling];
        const prayerText = selectRandom(templates);

        const reflections = TIME_REFLECTIONS[timeOfDay];
        const reflection = selectRandom(reflections);

        return {
            text: prayerText,
            reflection,
        };
    },

    /**
     * Get display labels for relationship options
     */
    getRelationshipOptions(): { value: RelationshipWithGod; label: string; emoji: string }[] {
        return [
            { value: 'very_close', label: 'Very Close', emoji: '🙏' },
            { value: 'okay', label: 'Okay', emoji: '😊' },
            { value: 'distant', label: 'Distant', emoji: '🤔' },
            { value: 'struggling', label: 'Struggling', emoji: '💫' },
        ];
    },

    /**
     * Get display labels for feeling options
     */
    getFeelingOptions(): { value: CurrentFeeling; label: string; emoji: string }[] {
        return [
            { value: 'peaceful', label: 'Peaceful', emoji: '😌' },
            { value: 'anxious', label: 'Anxious', emoji: '😰' },
            { value: 'distracted', label: 'Distracted', emoji: '🤯' },
            { value: 'sad', label: 'Sad', emoji: '😢' },
            { value: 'angry', label: 'Angry', emoji: '😤' },
            { value: 'grateful', label: 'Grateful', emoji: '🥰' },
            { value: 'tired', label: 'Tired', emoji: '😴' },
        ];
    },

    /**
     * Get unlock duration options
     */
    getUnlockDurationOptions(): { value: number; label: string }[] {
        return [
            { value: 10, label: '10 minutes' },
            { value: 30, label: '30 minutes' },
            { value: 60, label: '1 hour' },
            { value: -1, label: 'Until next lock cycle' },
        ];
    },
};
