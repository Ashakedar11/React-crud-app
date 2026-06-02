import BookData from "../models/User.js";

const adddataHandler = async (req, res) => {
  try {
    const body = req.body;

    if (
      !body.bookName ||
      !body.bookTitle ||
      !body.bookAuther ||
      !body.bookPrice
    ) {
      return res
        .status(400)
        .json({ Message: "All field are required", success: false });
    }

    const dataAddedd = await BookData.insertOne(body);
    if (dataAddedd) {
      return res
        .status(201)
        .json({ Message: "All data added Successfully!!", success: true });
    }
  } catch (error) {
    return res.status(500).json({ Message: "Message.error", success: false });
  }
};

const getdataHandler = async (req, res) => {
  try {
    const getList = await BookData.find({});
    return res
      .status(200)
      .json({
        Message: "fetch alldata successfully",
        success: true,
        TotalCount: getList.length,
        getList: getList,
      });
  } catch (error) {
    return res.status(200).json({ Message: message.error, success: false });
  }
};

const deleteHandler = async (req, res) => {
  const body = req.body;
  try {
    const deletedList = await BookData.deleteOne({ _id: body.ID });

    if (deletedList.acknowledged) {
      return res
        .status(200)
        .json({ Message: "delete data successfully", success: true });
    }
  } catch (error) {
    return res.status(200).json({ Message: message.error, success: false });
  }
};
const updateHandler = async (req, res) => {
  try {
    const { _id, ...data } = req.body;

    const updateList = await BookData.updateOne({ _id }, { $set: data });
    if (updateList.acknowledged) {
      return res
        .status(201)
        .json({ Message: "All data updated Successfully!!", success: true });
    }
  } catch (error) {
    return res.status(200).json({ Message: message.error, success: false });
  }
};
export { adddataHandler, getdataHandler, deleteHandler, updateHandler };

// import dataModels from "../models/User.js";

//  const handlebookController=async(req,res)=>{
// try {
//     const body=req.body

//     if(!body.Bookname ||
//         !body.BookTitle||
//         !body.bookAuther||
//         !body.sellingPrice)
//         {
// return res.status(400).json({Messsage:"All field are required",Success:false})
//     }
//     const addData=await dataModels.insertOne(body);
//     console.log(addData,"addData")
//     if(addData){
//        return res.status(201).json({Messsage:"Data successfully added",Success:true})
//     }

// } catch (error) {
//     return res.status(500).json({Messsage:error.message,success:false})

// }
// }

// export{handlebookController}
