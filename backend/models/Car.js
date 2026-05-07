import mongoose from "mongoose";
 const CarSchema= new mongoose.Schema({

    plateNumber:String,
    type:String,
    model:String,
    manufacturingYear:String,
    driverPhone:String,
    mechanicName:String,
 },
)
{
    timestamps:true
}
const CarModel= mongoose.model('Car', CarSchema);
export default CarModel;