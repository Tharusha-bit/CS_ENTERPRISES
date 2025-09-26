import React, { useEffect, useState } from "react";
import "./List.css";
import { toast } from "react-toastify";
import axios from "axios";

const List = ({ url }) => {
  const [list, setList] = useState([]);
  //fetch list function

  const fetchList = async (req, res) => {
    const response = await axios.get(`${url}/api/stock/list`);

    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error(response.data.message);
    }
  };

  const removeStock = async (stockId) => {
    const response = await axios.post(`${url}/api/stock/remove`, {
      id: stockId,
    });
    await fetchList();
    if (response.data.success) {
      toast.success("Successfully Deleted! ");
    } else {
      toast.error("Error !");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="content  mx-auto">
      <div className="list add flex-col p-10">
        <p>All Stock Items</p>
        <div className="list-table">
          <div className="list-table-format title">
            <b>Image</b>
            <b>Name</b>
            <b>Price</b>
            <b>Category</b>
            <b>Mode</b>
            <b>Speed</b>
            <b>Copies</b>
            <b>Type</b>
            <b>Action</b>
          </div>
          {list.map((item, index) => {
            return (
              <div key={index} className="list-table-format">
                <img src={`${url}/images/` + item.image} alt="" />
                <p>{item.name}</p>
                <p>{item.price}</p>
                <p>{item.category}</p>
                <p>{item.mode}</p>
                <p>{item.speed}</p>
                <p>{item.copies}</p>
                <p>{item.type}</p>
                <p
                  onClick={() => {
                    removeStock(item._id);
                  }}
                  className="cursor"
                >
                  x
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default List;
