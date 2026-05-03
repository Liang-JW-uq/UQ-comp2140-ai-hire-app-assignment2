import { db } from "./../services/fire.service.js";
import generatorHelper from "../helpers/generator.helper.js";

const generatorRepo = {
    generateQuestions: async (req, res, next) => {
        try {
            const interview = req.body;
            const result = await generatorHelper.generateQuestions(interview)

            res.json(result);
        }
        catch (err) {
            next(err);
        }
    }
};

export default generatorRepo;
