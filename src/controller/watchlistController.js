import { Stats } from "node:fs";
import {prisma} from "../config/db.js"

// Adding to watchlist item
const addToWatchlist = async (req, res) => {

    const {movieId, status, rating, notes} = req.body;

// Check whether the movie exists in the database
    const movie = await prisma.movie.findUnique({
        where:{id: movieId},
    });

    if(!movie){
        res.status(404).json({
            message: "Movie not found"
        });
    };

// Check wether the movies is already added in the watch list
    const existsInWatchlist = await prisma.watchlistItem.findUnique({
        where: {
            userId_movieID:{
                userId : req.user.id,
                movieId: movieId,
            },
        },
    });

    if(existsInWatchlist){
        res.status(400).json({
            error: "Movie already exists in the watchlist"
        });
    };

// Create the list
    const watchlistItem = await prisma.watchListItem.create({
        data:{
            userId: req.user.id,
            movieId,
            status: status || "PLANNED",
            rating,
            notes,
        },
    });

// Returning the response
    res.status(201).json({
        status:"success",
        data:{
            watchlistItem,
        }
    });

};

// Deleting wathclist item
const removeFromWatchlist = async(req, res) =>{

// Check whether the movie exists in the watchlist
    const watchlistItem = await prisma.watchListItem.findUnique({
        where: {id: req.params.id},
    });

    if(!watchlistItem){
        res.status(404).json({
            error: "Watchlist item not found"
        });
    };

// Ensure only the owner of the watch list can delete
    if(watchlistItem.userId !== req.user.id){
        res.status(403).json({
            error: "Not allowed to update this watchlist item"
        })
    };

// Allow deleting the item from the list
     await prisma.watchListItem.delete({
        where:{
            id: req.params.id
        },
     });

// Return a response
     res.status(200).json({
        status:"Success",
        message: "Watchlist item removed"
        }
    );
};

// Updating watchlist
const updateWatchlistItem = async(req, res) =>{

// Destruct the data 
    const {status, rating, notes} = req.body;

// Checking whether the data exists in the wathchlist
    const watchlistItem = await prisma.watchListItem.findUnique({
        where: {id: req.params.id},
    });

    if(!watchlistItem){
        res.status(404).json({
            error: "Watchlist item not found"
        });
    };

// Ensuring only the owner can update
    if(watchlistItem.userId !== req.user.id){
        res.status(403).json({
            error: "Not allowed to update this watchlist item"
        });
    };

// Allowing the process
    const updateData = {};
    if (status !== undefined) updateData.status = status.toUpperCase();
    if (rating !== undefined) updateData.rating = rating;
    if (notes !== undefined) updateData.notes = notes;

// Updating watchlist item
    const updatedItem = await prisma.watchListItem.update({
        where:{id : req.params.id},
        data:updateData,
    });

// Return the resonse
    res.status(200).json({
        status: "success",
        data: {
            watchlistItem: updatedItem, 
        },
    });

};



export  {addToWatchlist, removeFromWatchlist, updateWatchlistItem};