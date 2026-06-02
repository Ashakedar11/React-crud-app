import mongoose from 'mongoose'

const AllDataSchema = new mongoose.Schema({
    bookName:{
        type:String,
        required:true
    },
    bookTitle:{
        type:String,
        required:true
    },
    bookAuther:{
        type:String,
        required:true
    },
    bookPrice:{
        type:String,
        required:true
    },
    publishDate:{
        type:String,
        required:true
    },
},{timestamps:true})

const BookData = mongoose.model('BookDataCollection',AllDataSchema);

export default BookData;




// import mongoose from 'mongoose'

// const  databaseSchema=new mongoose.Schema({
//     Bookname:{
//         type:String,
//         required:true

//     },
//    BookTitle:{
//         type:String,
//         required:true,
//     },
//     bookAuther:{
//         type:String,
//         required:true,
//     },
//     sellingPrice:{
//         type:String,
//         required:true,
//     },
//     publishDate:{
//         type:String,
//         required:true,
//     }

// },{timestamps:true});

// const dataModels=mongoose.model('dataexample',databaseSchema)

// export default dataModels;





