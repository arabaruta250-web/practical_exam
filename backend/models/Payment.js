import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({

    paymentNumber:Number,
    amount:String,
    recordId: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'ServiceRecord'
    },
    paymentDate:{
        type:Date,
        default:new Date()
    },


    
},
{
    timestamps:true
}
)
const payment = mongoose.model('payment', paymentSchema);
export default payment;