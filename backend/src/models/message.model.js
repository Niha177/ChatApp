import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId, //use instead of just string
        ref:"User", //reference to the user
        required: true,
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId, //use instead of just string
        ref:"User", //reference to the user
        required: true,
    },
    text: {
        type: String //will get img from imagekit
    },
    image: {
        type: String
    },
    video: {
        type: String
    },


}, {timestamps:true})

const Message = mongoose.model("Message", messageSchema)

export default Message