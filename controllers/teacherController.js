const Result = require("../models/Result");


class TeacherController {
    static async addResult(req, res) {
        try{
            if(req.user.role !== "teacher"){
                return res.status(403).json({message:"Acccess denied"});
            }

            const {student,subject, marks } = req.body;
            if (!student || !subject || marks == null) {
                return res.status(400).json({ message: "All fields are required" });
            }
            let grade;
            if (marks>=75) grade ="A";
            else if (marks >= 50) grade = "B";
            else grade = "C";

            const result = await Result.create({
                student,
                subject,
                marks,
                grade
            });

            res.status(201).json({
                message:"Result Added Successfully",
                result
            });
        } catch (error) {
            console.log(error)
            res.status(500).json({message :"server error",error});
        }
    }
    static async allResults(req, res) {
        try{
            if(req.user.role !== "teacher") {
                return res.status(403).json({message:"Acccess denied"});
            }

            const results = await Result.find()
                .populate("student","name email");
        
            res.json(results);
        }catch (error) {
            res.status(500).json({ message: "Server error", error });
        }
}
}
module.exports = TeacherController;