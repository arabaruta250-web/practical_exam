import mongoose from "mongoose";

const ServiceSchema=  new mongoose.Schema({
    serviceCode:{
        type:String,
        default:""
    },
    serviceName:String,
    servicePrice:String,


},
{
    timestamps:true
}

)

const Service = mongoose.model("Service",ServiceSchema);
export default Service;