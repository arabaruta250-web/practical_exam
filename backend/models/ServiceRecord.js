import mongoose from 'mongoose';

const srcSchema= new mongoose.Schema({

    recordNumber:String,
    carId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car'
    },
    serviceId: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'Service'
    },
serviceDate: {
    type: Date,
    default: new Date()
}

})

const srcModel= mongoose.model('ServiceRecord', srcSchema);
export default srcModel;    