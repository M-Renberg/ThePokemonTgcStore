
export interface PokemonAbility {
    name: string;
    text: string;
    type: string;
}

export interface PokemonAttack {
    name: string;
    cost: string[];
    convertedEnergyCost: number;
    damage: string;
    text: string;
}

export interface PokemonWeakness {
    type: string;
    value: string;
}

export interface PokemonLegalities {
    unlimited: string;
    expanded?: string;
    standard?: string;
}

export interface PokemonImages {
    small: string;
    large: string;
}


export interface PokemonData {
    id: string;
    price: number;
    stock: number;

    name: string;
    supertype: string;
    subtypes: string[];
    level?: string;
    hp: string;
    types: string[];

    evolvesFrom?: string;

    abilities?: PokemonAbility[];
    attacks?: PokemonAttack[];

    weaknesses?: PokemonWeakness[];
    retreatCost?: string[];
    convertedRetreatCost?: number;

    number: string;
    artist?: string;
    rarity?: string;
    flavorText?: string;

    nationalPokedexNumbers?: number[];
    legalities: PokemonLegalities;
    images: PokemonImages;
}