import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Inserts seed entries
    await knex("courses").insert([
        { name: "curso de aprender" },
        { name: "como vender sem enganar" },
        { name: "marketing digital" },
        { name: "css" },
        { name: "javascript" },
        { name: "Node" },
        { name: "fullstack" },
    ]);
};
