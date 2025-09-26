import React, { useState } from "react";
import "./Add.css";
import { assets } from "../../assets/assets.js";
import axios from "axios";
import { toast } from "react-toastify";

const Add = ({ url }) => {
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    spare: "",
    code: "",
    price: "",
    mode: "Sale",
    speed: "",
    copies: "",
    type: "Machine",
    category: "Kyocera",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("price", Number(data.price));
    formData.append("code", data.code);
    formData.append("spare", data.spare);
    formData.append("mode", data.mode);
    formData.append("speed", Number(data.speed));
    formData.append("copies", Number(data.copies));
    formData.append("type", data.type);
    formData.append("category", data.category);
    formData.append("image", image);

    const response = await axios.post(`${url}/api/stock/add`, formData);
    if (response.data.success) {
      setData({
        name: "",
        spare: "",
        price: "",
        mode: "Sale",
        speed: "",
        copies: "",
        type: "Machine",
        category: "Kyocera",
      });
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <div className="add text-lg p-10">
      <form
        className="flex flex-col gap-5 items-start"
        onSubmit={onSubmitHandler}
      >
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt=""
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </div>
        <div className="add-product-name flex gap-5">
          <p>Product name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type here"
          />
        </div>

        <div className="add-product-name flex gap-5">
          <p>Spare part name</p>
          <input
            onChange={onChangeHandler}
            value={data.spare}
            type="text"
            name="spare"
            placeholder="If only a spare part"
          />
        </div>

        <div className="add-product-code flex gap-5">
          <p>Product code</p>
          <input
            onChange={onChangeHandler}
            value={data.code}
            type="text"
            name="code"
            placeholder="Type here (This is unique)"
          />
        </div>

        <div className="add-product-price flex gap-5">
          <p>Product Price</p>
          <input
            onChange={onChangeHandler}
            value={data.price}
            type="text"
            name="price"
            placeholder="Type here (For sale)"
          />
        </div>

        <div className="product-mode flex gap-5">
          <p>Product Mode</p>
          <select name="mode" onChange={onChangeHandler} value={data.mode}>
            <option value="Display">Display</option>
            <option value="Sale">Sale</option>
          </select>
        </div>

        <div className="add-product-speed flex gap-5">
          <p>Product speed</p>
          <input
            type="text"
            name="speed"
            placeholder="Type here (For display)"
            onChange={onChangeHandler}
            value={data.speed}
          />
        </div>

        <div className="add-product-copies flex gap-5">
          <p>Product copies</p>
          <input
            type="text"
            name="copies"
            placeholder="Type here"
            onChange={onChangeHandler}
            value={data.copies}
          />
        </div>

        <div className="product-type flex gap-5">
          <p>Product Type</p>
          <select name="type" onChange={onChangeHandler} value={data.type}>
            <option value="Machine">Machine</option>
            <option value="Spare part">Spare part</option>
          </select>
        </div>

        <div className="add-category flex gap-5">
          <p>Product category</p>
          <select
            name="category"
            onChange={onChangeHandler}
            value={data.category}
          >
            <option value="Kyocera">Kyocera</option>
            <option value="Canon">Canon</option>
            <option value="Konica">Konica</option>
            <option value="Toshiba">Toshiba</option>
            <option value="Xerox">Xerox</option>
            <option value="Spare Parts">Spare parts</option>
          </select>
        </div>

        <button type="submit" className="add-button">
          Add
        </button>
      </form>
    </div>
  );
};

export default Add;
