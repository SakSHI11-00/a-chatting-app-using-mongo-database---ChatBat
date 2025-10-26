const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then(() => {
    console.log("connection successful");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/chatbat");
}

let allChats=[
  {
    from: "rahul",
    to: "sakshi",
    msg: "Hey, did you complete the assignment?",
    created_at: new Date()
  },
  {
    from: "sakshi",
    to: "rahul",
    msg: "Yes, I’ll send it to you in the evening.",
    created_at: new Date()
  },
  {
    from: "amit",
    to: "neha",
    msg: "Good luck for your exams!",
    created_at: new Date()
  },
  {
    from: "neha",
    to: "amit",
    msg: "Thanks! You too 🙂",
    created_at: new Date()
  }
]

Chat.insertMany(allChats);
