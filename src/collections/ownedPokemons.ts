import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import { COLECCION_POKEMONS_CAPTURADOS, COLECCION_ENTRENADORES } from "../utils";


export const getOwnedPokemonById = async (id: string) => {
    const db = getDB();
    return await db.collection(COLECCION_POKEMONS_CAPTURADOS).findOne({_id: new ObjectId(id)});
}


export const catchPokemon = async (pokemonId: string, nickname: string | null, trainerId: string) => {
    const db = getDB();
    const result = await db.collection(COLECCION_POKEMONS_CAPTURADOS).insertOne({
        pokemon: pokemonId,
        nickname,
        attack: Math.floor(Math.random() * 100) + 1,
        defense: Math.floor(Math.random() * 100) + 1,
        speed: Math.floor(Math.random() * 100) + 1,
        special: Math.floor(Math.random() * 100) + 1,
        level: Math.floor(Math.random() * 100) + 1
    });
    const insertedOwnedPokemonId = result.insertedId.toString();

    await db.collection(COLECCION_ENTRENADORES).updateOne(
        { _id: new ObjectId(trainerId) },
        { $addToSet: { pokemons: insertedOwnedPokemonId } }
    );

    const newOwnedPokemon = await getOwnedPokemonById(insertedOwnedPokemonId.toString());
    return newOwnedPokemon;
};

export const freePokemon = async (ownedPokemonId: string, trainerId: string) => {
    const db = getDB();
    await db.collection(COLECCION_POKEMONS_CAPTURADOS).deleteOne({_id: new ObjectId(ownedPokemonId)});

    const trainer = await db.collection(COLECCION_ENTRENADORES).findOne({_id: new ObjectId(trainerId)});

    const pokemons = trainer?.pokemons || [];

    const newPokemons = pokemons.filter((p: string) => p !== ownedPokemonId);
    
    await db.collection(COLECCION_ENTRENADORES).updateOne(
        { _id: new ObjectId(trainerId) },
        { $set: { pokemons: newPokemons } }
    );
    const updatedTrainer = await db.collection(COLECCION_ENTRENADORES).findOne({_id: new ObjectId(trainerId)});
    return updatedTrainer;
};