import {z} from "zod"

const addToWatchlistSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum(["PLANNED", "WATCHED", "COMPLETED", "DROPPED"], {error: () => ({
        message: "Status must be one of these: PLANNED, WATCHED, COMPLETED, DROPPED",
        })
    }).optional(),
    rating: z.coerce
        .number()
        .int("Rating must be in integer")
        .min(1, "Rating must be between 1 and 10")
        .max(1, "Rating must be between 1 and 10"),
    notes: z.string().optional()
});

export {addToWatchlistSchema};