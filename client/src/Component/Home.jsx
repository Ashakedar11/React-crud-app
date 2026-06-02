import React, { useEffect, useState } from "react";
import { bookBaseUrl } from "../../axiosInstance";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

const Home = () => {
  const [bookFrom, setbookFrom] = useState({
    bookName: "",
    bookTitle: "",
    bookAuther: "",
    bookPrice: "",
    publishDate: "",
  });
  const [getList, setgetList] = useState([]);
  const[isUpdating,setISUpdating]=useState(false);

  const GetBookData = async () => {
    try {
      const { data } = await bookBaseUrl.get("/getData");
      console.log(data, "getData");
      setgetList(data?.getList);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    GetBookData();
  }, []);

  const handleBookchange = (e) => {
    const { name, value } = e.target;
    setbookFrom((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(bookFrom, "bookFrom");
  };

  // const handleFromsubmit = async () => {
  //   try {
  //   if (
  //       !bookFrom.bookName ||
  //       !bookFrom.bookTitle ||
  //       !bookFrom.bookAuther ||
  //       !bookFrom.bookPrice ||
  //       !bookFrom.publishDate
  //     ) {
  //       alert("All fields are required");
  //     }
  //     const data = await bookBaseUrl.post("/adddata", bookFrom);

  //     if (data.data?.success) {
  //       alert(data.data?.Messsage);
  //       setbookFrom({
  //         bookName: "",
  //         bookTitle: "",
  //         bookAuther: "",
  //         bookPrice: "",
  //         publishDate: "",
  //       });
  //     }
  //     }else{
  //     if (
  //       !bookFrom.bookName ||
  //       !bookFrom.bookTitle ||
  //       !bookFrom.bookAuther ||
  //       !bookFrom.bookPrice ||
  //       !bookFrom.publishDate
  //     ) {
  //       alert("All fields are required");
  //     }
  //   }
    
     
  //   const data = await bookBaseUrl.post("/adddata", bookFrom);

  //     if (data.data?.success) {
  //       alert(data.data?.Messsage);
  //       setbookFrom({
  //         bookName: "",
  //         bookTitle: "",
  //         bookAuther: "",
  //         bookPrice: "",
  //         publishDate: "",
  //       });
  //     }
  //   }
      
    
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  const handleFromsubmit = async () => {
  try {
    if (
      !bookFrom.bookName ||
      !bookFrom.bookTitle ||
      !bookFrom.bookAuther ||
      !bookFrom.bookPrice ||
      !bookFrom.publishDate
    ) {
      alert("All fields are required");
      return;
    }

    let response;

    if (isUpdating) {
      // UPDATE API
      response = await bookBaseUrl.put("/editdata", bookFrom);
    } else {
      // ADD API
      response = await bookBaseUrl.post("/adddata", bookFrom);
    }

    if (response.data?.success) {
      alert(response.data?.Message);

     

      setbookFrom({
        bookName: "",
        bookTitle: "",
        bookAuther: "",
        bookPrice: "",
        publishDate: "",
      });

      setISUpdating(false);
      GetBookData();
    }
  } catch (error) {
    console.log(error);
  }
};
  const handleDelete=async(id)=>{
    try {
      const { data } = await bookBaseUrl.delete("/deletedata", {
      data: { ID: id },  
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log(data);
      
      if(data?.success)
        alert(data?.Message);
      GetBookData();

    } catch (error) {
      
    }
  }
//   const handleUpdate= (data)=>{
//     setbookFrom(
//       {
//     bookName: data.bookName,
//     bookTitle:data.bookTitle,
//     bookAuther: data.bookAuther,
//     bookPrice: data.bookPrice,
//     publishDate: data.publishDate,
      
//       }
//     )
// setISUpdating(true);
//   }
const handleUpdate = (data) => {
  setbookFrom({
    _id: data._id,   
    bookName: data.bookName,
    bookTitle: data.bookTitle,
    bookAuther: data.bookAuther,
    bookPrice: data.bookPrice,
    publishDate: data.publishDate,
  });

  setISUpdating(true);
};
  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)]">
      <div className="w-full grid grid-cols-5 gap-5 my-4">
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Name</label>
          <input
            type="text"
            placeholder="enter your book"
            className="w-full border-2 text-gray-800 border-gray-100 rounded-sm outline-none h-8 px-2"
            name="bookName"
            value={bookFrom.bookName}
            onChange={handleBookchange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">bookTitle</label>
          <input
            type="text"
            placeholder="enter your book"
            className="w-full border-2 text-gray-800 border-gray-100 rounded-sm outline-none h-8 px-2"
            name="bookTitle"
            value={bookFrom.bookTitle}
            onChange={handleBookchange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">bookAuther</label>
          <input
            type="text"
            placeholder="enter your book"
            className="w-full border-2 text-gray-800 border-gray-100 rounded-sm outline-none h-8 px-2"
            name="bookAuther"
            value={bookFrom.bookAuther}
            onChange={handleBookchange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">bookPrice</label>
          <input
            type="text"
            placeholder="enter your book"
            className="w-full border-2 text-gray-800 border-gray-100 rounded-sm outline-none h-8 px-2"
            name="bookPrice"
            value={bookFrom.bookPrice}
            onChange={handleBookchange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Publish Date</label>
          <input
            type="date"
            placeholder="enter your book"
            className="w-full border-2 text-gray-800 border-gray-100  text-gray-8000 rounded-sm outline-none h-8 px-2"
            name="publishDate"
            value={bookFrom.publishDate}
            onChange={handleBookchange}
          />
        </div>
      </div>
      <div className="w-full flex justify-end">
        <button
          className="bg-gray-700 text-white h-9 w-22 rounded-md curser-pointer "
          onClick={handleFromsubmit}
        >
          Submit
        </button>
      </div>
      <div className="w-full mt-10">
        <div className="w-full">
          <table className="w-full bg-white diide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  BOOK NAME
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  BOOK ITTLE
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  BOOK AUTHER
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  SELLING PRICE
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  publishDate
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white-divide-y divide-gray-200">
              {getList.map((book, index) => {
                return (
                  <tr className="hover:bg-gray-200" key={index}>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book.bookName}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book.bookTitle}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book.bookAuther}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book.bookPrice}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book.publishDate}
                    </td>
                    {/* <td className="px-6 py-3 whitespace-nowrap">
                      <span>
                        <></>
                      </span>
                    </td> */}
                    <td className="px-6 py-3 whitespace-npwrap">
                      <div className="flex gap-3">
                        <span className="w-10 flex justify-center flex gap-4 items-center bg-red-100 text-red-600 cursor-pointer"onClick={()=>handleDelete(book._id)}><MdDelete/></span>
                     
                        <span className="w-10 flex justify-center flex gap-4 items-center bg-white-100 text-green-600 cursor-pointer"onClick={()=>handleUpdate(book)}><FaPen/></span>
                      </div>
                    </td>
                    {/* <td className="px-6 py-3 whitespace-nowrap">
                      <div className="flex gap-4">
                        <span className="bg-red-100 text-red-600 p-2 rounded cursor-pointer">
                          <MdDelete size={18} />
                        </span>

                        <span className="bg-green-100 text-green-600 p-2 rounded cursor-pointer">
                          <FaPen size={18} />
                        </span>
                      </div>
                    </td> */}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
