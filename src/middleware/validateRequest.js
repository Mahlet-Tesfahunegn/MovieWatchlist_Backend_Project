const validateRequest = (schema) => {
    return(req, res, next) => {
    // Verfiy whether the request body satisfies the schema requirements
        const result = schema.safeParse(req.body);

    // Formatting and returning the error message if it doesn't match the schema requirements
        if(!result){
            const formatted = result.error.format();

            const flatErrors = Object.values(formatted)
                .flat()
                .filter(Boolean)
                .map((err) => err._errors)
                .flat();

            return res.status(400).json({message: flatErrors.join(", ")});
        }

        next();
    }
};

export {validateRequest};