const express = require('express');
const cors = require('cors');

const authRoutes = require('./routesAndControllers/evaluateAuth/authRoutes');
const studentRoute = require('./routesAndControllers/evaluateAuth/studentRoute');
const genQuizRouter = require('./routesAndControllers/generateQuiz/genQuiz.router');
const evaluateQuizRouter = require('./routesAndControllers/evaluateQuiz/evaluateQuiz.router');
const learnRouter = require('./routesAndControllers/learn/learn.router');
const viewResultsRouter = require('./routesAndControllers/viewResults/viewResults.route');
const studentProfileRouter = require('./routesAndControllers/profile/studentProfile.route');
const recommendationRouter = require('./routesAndControllers/recommendations/courseRecommendation.router')
const studentNumberRouter = require('./routesAndControllers/countStudents/studentNumber.route');
const lecturerProfileRouter = require('./routesAndControllers/profile/lecRoute');
const lecturerPasswordRouter = require('./routesAndControllers/profile/lecPassword.route');
const allStudentResultsRouter = require('./routesAndControllers/viewResults/lecViewResultsRoute');
const { forgotPasswordRouter, resetPasswordRouter } = require('./routesAndControllers/forgotPassword/forgotPassword');
const setQuestionRouter = require('./routesAndControllers/generateQuiz/questionsRouter');
const lecturerRecommendationRouter = require('./routesAndControllers/recommendations/lecRecommendation.route');
const adminRouter = require('./routesAndControllers/evaluateAuth/adminRoute');
const adminDeleteUserRouter = require('./routesAndControllers/deleteAndAddUsers/adminDelete.route');
const adminGetUsersRouter = require('./routesAndControllers/deleteAndAddUsers/adminGetUsers.route');
const registerLecRouter = require('./routesAndControllers/registerLecturers/adminRegLec.router');
const adminAddAdminRouter = require('./routesAndControllers/registerLecturers/adminRegisterAdmin');


const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use('/auth', authRoutes);
app.use(adminRouter);
app.use(adminGetUsersRouter);
app.use(adminDeleteUserRouter);
app.use(adminAddAdminRouter)
app.use(registerLecRouter);
app.use(studentRoute);
app.use(genQuizRouter);
app.use(evaluateQuizRouter);
app.use(learnRouter);
app.use(viewResultsRouter);
app.use(studentProfileRouter);
app.use(recommendationRouter);
app.use(lecturerRecommendationRouter);
app.use(studentNumberRouter);
app.use(lecturerProfileRouter);
app.use(lecturerPasswordRouter);
app.use(allStudentResultsRouter);
app.use(forgotPasswordRouter);
app.use(resetPasswordRouter)
app.use("/api/questions", setQuestionRouter);

module.exports = app;

