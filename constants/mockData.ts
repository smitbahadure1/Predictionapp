import { ImageSourcePropType } from "react-native";

export type Option = {
    id: string;
    name: string;
    percent: number;
};

export type Prediction = {
    id: string;
    category: string;
    subCategory?: string;
    question: string;
    image: string;
    volume: string;
    type: 'poll' | 'binary';
    yesPercent?: number;
    noPercent?: number;
    options?: Option[];
    hasVoted?: string | null;
};

export const MASTER_PREDICTIONS: Prediction[] = [
    // =========================================================================
    // TECH (2026 Era)
    // Sub-cats: Design, Software, Artificial Intelligence, Hardware
    // =========================================================================

    // -- AI --
    {
        id: 't_ai_1',
        category: 'Tech',
        subCategory: 'Artificial Intelligence',
        question: 'Will OpenAI release GPT-6 before July 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/1024px-OpenAI_Logo.svg.png',
        volume: '$45m Vol.',
        type: 'binary',
        yesPercent: 65,
        noPercent: 35,
    },
    {
        id: 't_ai_2',
        category: 'Tech',
        subCategory: 'Artificial Intelligence',
        question: 'Will Google Gemini 3 surpass GPT-6 in benchmarks?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png',
        volume: '$12m Vol.',
        type: 'binary',
        yesPercent: 40,
        noPercent: 60,
    },
    {
        id: 't_ai_3',
        category: 'Tech',
        subCategory: 'Artificial Intelligence',
        question: 'Most popular AI coding agent in 2026?',
        image: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
        volume: '$25m Vol.',
        type: 'poll',
        options: [
            { id: 'copilot', name: 'Copilot X', percent: 45 },
            { id: 'devin', name: 'Devin 2.0', percent: 35 },
            { id: 'opensource', name: 'Open Source', percent: 20 },
        ],
    },
    {
        id: 't_ai_4',
        category: 'Tech',
        subCategory: 'Artificial Intelligence',
        question: 'Will AGI be officially declared by 2027?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/1024px-ChatGPT_logo.svg.png',
        volume: '$150m Vol.',
        type: 'binary',
        yesPercent: 25,
        noPercent: 75,
    },

    // -- Software --
    {
        id: 't_sw_1',
        category: 'Tech',
        subCategory: 'Software',
        question: 'Will the US repeal the TikTok ban in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/TikTok_logo.svg/1200px-TikTok_logo.svg.png',
        volume: '$80m Vol.',
        type: 'binary',
        yesPercent: 30,
        noPercent: 70,
    },
    {
        id: 't_sw_2',
        category: 'Tech',
        subCategory: 'Software',
        question: 'Will X (Twitter) introduce crypto payments this year?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/X_logo_2023.svg/1200px-X_logo_2023.svg.png',
        volume: '$10m Vol.',
        type: 'binary',
        yesPercent: 60,
        noPercent: 40,
    },

    // -- Hardware --
    {
        id: 't_hw_1',
        category: 'Tech',
        subCategory: 'Hardware',
        question: 'Will Apple launch the foldable iPhone Flip in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
        volume: '$35m Vol.',
        type: 'binary',
        yesPercent: 55,
        noPercent: 45,
    },
    {
        id: 't_hw_2',
        category: 'Tech',
        subCategory: 'Hardware',
        question: 'Will NVIDIA reach $5 Trillion market cap by EOY?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/1200px-Nvidia_logo.svg.png',
        volume: '$60m Vol.',
        type: 'binary',
        yesPercent: 70,
        noPercent: 30,
    },
    {
        id: 't_hw_3',
        category: 'Tech',
        subCategory: 'Hardware',
        question: 'Will Vision Pro 2 be announced this year?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/800px-Apple_logo_black.svg.png',
        volume: '$8m Vol.',
        type: 'binary',
        yesPercent: 40,
        noPercent: 60,
    },

    // -- Design --
    {
        id: 't_ds_1',
        category: 'Tech',
        subCategory: 'Design',
        question: 'Will Figma\'s AI replace junior designers by EOY 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Figma-logo.svg/1200px-Figma-logo.svg.png',
        volume: '$5m Vol.',
        type: 'binary',
        yesPercent: 15,
        noPercent: 85,
    },

    // =========================================================================
    // SPORTS (2026 Seasons)
    // Sub-cats: NBA, Football, F1, Tennis, UFC
    // =========================================================================

    // -- NBA --
    {
        id: 's_nba_1',
        category: 'Sports',
        subCategory: 'NBA',
        question: 'Will Lakers win the 2026 NBA Finals?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Los_Angeles_Lakers_logo.svg/1200px-Los_Angeles_Lakers_logo.svg.png',
        volume: '$12m Vol.',
        type: 'binary',
        yesPercent: 10,
        noPercent: 90,
    },
    {
        id: 's_nba_2',
        category: 'Sports',
        subCategory: 'NBA',
        question: 'Who will be the 2026 NBA MVP?',
        image: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/03/National_Basketball_Association_logo.svg/1200px-National_Basketball_Association_logo.svg.png',
        volume: '$20m Vol.',
        type: 'poll',
        options: [
            { id: 'wemby', name: 'Wembanyama', percent: 45 },
            { id: 'luka', name: 'Luka', percent: 35 },
            { id: 'ant', name: 'Edwards', percent: 20 },
        ],
    },

    // -- Football (Soccer) -- 
    {
        id: 's_fb_1',
        category: 'Sports',
        subCategory: 'Football',
        question: 'Real Madrid to win 2026 Champions League?',
        image: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/1200px-Real_Madrid_CF.svg.png',
        volume: '$30m Vol.',
        type: 'binary',
        yesPercent: 55,
        noPercent: 45,
    },
    {
        id: 's_fb_3',
        category: 'Sports',
        subCategory: 'Football',
        question: 'Who wins the 2025/26 Premier League?',
        image: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/Premier_League_Logo.svg/1200px-Premier_League_Logo.svg.png',
        volume: '$45m Vol.',
        type: 'poll',
        options: [
            { id: 'city', name: 'Man City', percent: 40 },
            { id: 'arsenal', name: 'Arsenal', percent: 40 },
            { id: 'liverpool', name: 'Liverpool', percent: 20 },
        ],
    },

    // -- F1 --
    {
        id: 's_f1_1',
        category: 'Sports',
        subCategory: 'F1',
        question: 'Will Verstappen win his 5th title in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Max_Verstappen_2017_Malaysia_2.jpg/1200px-Max_Verstappen_2017_Malaysia_2.jpg',
        volume: '$15m Vol.',
        type: 'binary',
        yesPercent: 60,
        noPercent: 40,
    },
    {
        id: 's_f1_2',
        category: 'Sports',
        subCategory: 'F1',
        question: 'Will Hamilton win a race with Ferrari in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Lewis_Hamilton_2016_Malaysia_2.jpg/1200px-Lewis_Hamilton_2016_Malaysia_2.jpg',
        volume: '$25m Vol.',
        type: 'binary',
        yesPercent: 75,
        noPercent: 25,
    },

    // -- UFC --
    {
        id: 's_ufc_1',
        category: 'Sports',
        subCategory: 'UFC',
        question: 'Will McGregor finally fight in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/UFC_logo.svg/1200px-UFC_logo.svg.png',
        volume: '$10m Vol.',
        type: 'binary',
        yesPercent: 25,
        noPercent: 75,
    },

    // =========================================================================
    // POLITICS (2026 Landscape)
    // Sub-cats: US Election, Global, Policy, Crypto Regulation
    // =========================================================================

    // -- US Election --
    {
        id: 'p_us_1',
        category: 'Politics',
        subCategory: 'US Election',
        question: 'Will the 2026 Midterms flip the Senate?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/1200px-Flag_of_the_United_States.svg.png',
        volume: '$80m Vol.',
        type: 'binary',
        yesPercent: 55,
        noPercent: 45,
    },
    {
        id: 'p_us_2',
        category: 'Politics',
        subCategory: 'US Election',
        question: 'Will Trump announce 2028 run this year?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Donald_Trump_official_portrait.jpg/800px-Donald_Trump_official_portrait.jpg',
        volume: '$40m Vol.',
        type: 'binary',
        yesPercent: 60,
        noPercent: 40,
    },

    // -- Global --
    {
        id: 'p_gl_1',
        category: 'Politics',
        subCategory: 'Global',
        question: 'Will UK rejoin the EU Single Market in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg/1200px-Flag_of_the_United_Kingdom_%281-2%29.svg.png',
        volume: '$25m Vol.',
        type: 'binary',
        yesPercent: 15,
        noPercent: 85,
    },
    {
        id: 'p_gl_2',
        category: 'Politics',
        subCategory: 'Global',
        question: 'Will India secure a permanent UNSC seat in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png',
        volume: '$5m Vol.',
        type: 'binary',
        yesPercent: 35,
        noPercent: 65,
    },

    // -- Policy --
    {
        id: 'p_pol_1',
        category: 'Politics',
        subCategory: 'Policy',
        question: 'Will US debt ceiling crisis return in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Infobox_info_icon.svg/480px-Infobox_info_icon.svg.png',
        volume: '$18m Vol.',
        type: 'binary',
        yesPercent: 85,
        noPercent: 15,
    },

    // -- Crypto Regulation --
    {
        id: 'p_cr_1',
        category: 'Politics',
        subCategory: 'Crypto Regulation',
        question: 'Will the US pass the 2026 Stablecoin Act?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/1200px-Bitcoin.svg.png',
        volume: '$22m Vol.',
        type: 'binary',
        yesPercent: 60,
        noPercent: 40,
    },
    {
        id: 'p_cr_2',
        category: 'Politics',
        subCategory: 'Crypto Regulation',
        question: 'Will SEC approve Solana ETF in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Ethereum_logo_2014.svg/1200px-Ethereum_logo_2014.svg.png',
        volume: '$50m Vol.',
        type: 'binary',
        yesPercent: 45,
        noPercent: 55,
    },

    // =========================================================================
    // CULTURE (2026 Trends)
    // Sub-cats: Movies, Celebrities, Internet Trends, Fashion
    // =========================================================================

    // -- Internet Trends --
    {
        id: 'c_it_1',
        category: 'Culture',
        subCategory: 'Internet Trends',
        question: 'Will GTA VI break all sales records week 1?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Rockstar_Games_Logo.svg/1200px-Rockstar_Games_Logo.svg.png',
        volume: '$200m Vol.',
        type: 'binary',
        yesPercent: 95,
        noPercent: 5,
    },
    {
        id: 'c_it_2',
        category: 'Culture',
        subCategory: 'Internet Trends',
        question: 'Will MrBeast hit 500M subscribers in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Infobox_info_icon.svg/480px-Infobox_info_icon.svg.png',
        volume: '$15m Vol.',
        type: 'binary',
        yesPercent: 80,
        noPercent: 20,
    },

    // -- Movies --
    {
        id: 'c_mv_1',
        category: 'Culture',
        subCategory: 'Movies',
        question: 'Highest grossing movie of 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/en/b/b0/Oppenheimer_poster.jpg',
        volume: '$40m Vol.',
        type: 'poll',
        options: [
            { id: 'avengers', name: 'Avengers: Secret Wars', percent: 60 },
            { id: 'avatar', name: 'Avatar 3', percent: 30 },
            { id: 'other', name: 'Other', percent: 10 },
        ],
    },

    // -- Celebrities --
    {
        id: 'c_ce_1',
        category: 'Culture',
        subCategory: 'Celebrities',
        question: 'Will Taylor Swift tour again in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/191125_Taylor_Swift_at_the_2019_American_Music_Awards_%28cropped%29.png/1200px-191125_Taylor_Swift_at_the_2019_American_Music_Awards_%28cropped%29.png',
        volume: '$30m Vol.',
        type: 'binary',
        yesPercent: 20,
        noPercent: 80,
    },

    // =========================================================================
    // MUSIC
    // Sub-cats: Hip Hop, Pop, Charts, Albums
    // =========================================================================

    // -- Hip Hop --
    {
        id: 'm_hh_1',
        category: 'Music',
        subCategory: 'Hip Hop',
        question: 'Will Ye go #1 in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Kanye_West_at_the_2009_Tribeca_Film_Festival.jpg/800px-Kanye_West_at_the_2009_Tribeca_Film_Festival.jpg',
        volume: '$3.5m Vol.',
        type: 'binary',
        yesPercent: 45,
        noPercent: 55,
    },
    {
        id: 'm_hh_2',
        category: 'Music',
        subCategory: 'Hip Hop',
        question: 'Will Kendrick drop another classic in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/28/Drake_July_2016.jpg',
        volume: '$15m Vol.',
        type: 'binary',
        yesPercent: 70,
        noPercent: 30,
    },

    // -- Pop --
    {
        id: 'm_pop_1',
        category: 'Music',
        subCategory: 'Pop',
        question: 'Spotify Top Artist 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/1024px-Spotify_logo_without_text.svg.png',
        volume: '$8m Vol.',
        type: 'poll',
        options: [
            { id: 'taylor', name: 'Taylor Swift', percent: 40 },
            { id: 'billie', name: 'Billie Eilish', percent: 35 },
            { id: 'weeknd', name: 'The Weeknd', percent: 25 },
        ],
    },

    // -- Albums --
    {
        id: 'm_al_1',
        category: 'Music',
        subCategory: 'Albums',
        question: 'Will Frank Ocean drop in 2026? (Real this time)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Infobox_info_icon.svg/480px-Infobox_info_icon.svg.png',
        volume: '$5m Vol.',
        type: 'binary',
        yesPercent: 2,
        noPercent: 98,
    },
    {
        id: 'm_al_2',
        category: 'Music',
        subCategory: 'Albums',
        question: 'Will Rihanna release R9 in 2026?',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Rihanna_Fenty_2019_by_Glenn_Francis.jpg/800px-Rihanna_Fenty_2019_by_Glenn_Francis.jpg',
        volume: '$15m Vol.',
        type: 'binary',
        yesPercent: 10,
        noPercent: 90,
    }
];
