import mongoose from 'mongoose';

const bookdataConnection=async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/bookListDemo");
        console.log("database connected successfully");
    } catch (error) {
       console.log('database connection error',error) 
    }
}
export default bookdataConnection;






















// import mongoose from "mongoose";

// const dataBaseCon = async()=>{
//     try {
//         await mongoose.connect('mongodb://localhost:27017/bookdemolist')
//         console.log("database connected successfully")
//     } catch (error) {
//         console.log('database connection error',error)
        
//     }

// }
// export default dataBaseCon;











