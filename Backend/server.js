import express from 'express';
import cors from 'cors';
import adminRouter from './routers/admin.route.js';
import errorHandlingMiddleware from './Middleware/errorHandling.middleware.js';
const app = express();

// Middleware - Functions that run before the route handler
//types - application level middleware, route level middleware, error handling middleware, builtin middleware, third party middleware, custom middleware
app.use(cors());
app.use(express.json());
// app.use(express.static("Public"))
app.use('/admin', adminRouter);
app.use('/users', (req, res, next) => {
  console.log('I am a middleware');
  next();
});

// app.get("/",(req,res,next)=>{
//   const error = new Error("Something went wrong");
//   error.status = 500;
//   next(error);
// });

app.get(
  '/',
  (req, res, next) => {
    console.log('First middleware');
    next();
  },
  (req, res) => {
    res.send('Home page');
  }
);

app.use(errorHandlingMiddleware);

app.listen(3000, () => {
  console.log('Server started at port 3000');
});
