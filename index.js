const express = require("express");
const Eventemit = require("events");
const app = express();
const event = new Eventemit();

const  rateLimit = require("express-rate-limit");


// const limiter = rateLimit({
//   windowMs: 15 * 1000,

//   limit: 10,
//   handler: (req, res) => {
//      res.status(429).send("you cross your limit")
//   }
// });

// app.use("/",limiter)


let totalApiHits = 0;

// Create a rate limiter middleware
const limiter2 = rateLimit({
  windowMs: 10 * 1000, // 10 seconds
  max: 10, // limit total requests to 100 per windowMs
  handler: (req, res) => {
    res.status(429).send("Too many requests, please try again later.");
  },
});

// Apply the rate limiter to all API endpoints
 app.use(limiter2);

// Middleware to track total API hits
app.use((req, res, next) => {
  totalApiHits++;
  console.log("Total API hits:", totalApiHits);
  next();
});



let count = 0
event.on("clicked", (data)=> {
    count++
    console.log(
      `${data.message} count the number of click ${count}`,
      
    );
})



app.get("/", (req, res) => {
    event.emit("clicked", {message: " hello world"});

    // if (count > 10) {
    //     res.redirect("/hiren");
    // }
  res.send("hpme page")

  
});


const y = 34;



app.get("/hiren", (req, res) => {
    
    const x = "hiren"
  res.send(`${x} ka page ${y}`);
});

function sren (req, res) {
  res.send("hello soren")
}

const signout =(req, res) => {
  req.destroy();
   res.redirect("/")
} 

app.get("/signout", (req, res) => {
    signout(req,res)
    // res.redirect("/")
})

app.get("/sren", sren);

// API endpoints
app.get('/api1', (req, res) => {
    res.send('API 1 response');
});

app.get('/api2', (req, res) => {
    res.send('API 2 response');
});

function soo () {
    console.log("post is runnig on 8001")
}

app.listen(8001,soo)

