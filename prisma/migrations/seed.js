import {prisma} from '@prisma/client';

const prisma = new PrismaClient();

const creatorID = process.env.CREATOR_ID;

const movies = [
    {
        title: "The Godfather",
        overview: "The aging patriarch of an organized crime dynasty transfers control to his son.",
        releaseYear: 1972,
        genres: ["Crime", "Drama"],
        runtime: 175,
        posterUrl: "https://example.com/godfather.jpg",
        createdBy: creatorID,
    },
    {
        title: "The Godfather",
        overview: "The aging patriarch of an organized crime dynasty transfers control to his son.",
        releaseYear: 1972,
        genres: ["Crime", "Drama"],
        runtime: 175,
        posterUrl: "https://example.com/godfather.jpg",
        createdBy: creatorID,
    },
    {
        title: "The Godfather",
        overview: "The aging patriarch of an organized crime dynasty transfers control to his son.",
        releaseYear: 1972,
        genres: ["Crime", "Drama"],
        runtime: 175,
        posterUrl: "https://example.com/godfather.jpg",
        createdBy: creatorID,
    },
];

const main = async() => {
// Starting to add the data
    console.log("Seeding movies...")

// Adding the data one by one
    for(const movie of movies){
        await prisma.movie.create({
            data: movie,
        });
        
    console.log(`Creating movie: ${movie.title}`);
    };

   console.log("Seeding completed");
};

main()
    .catch((err) => {
    console.error(err);
    process.exit(1);
    })
    .finally(async() => {
        await prisma.$disconnet();
    });