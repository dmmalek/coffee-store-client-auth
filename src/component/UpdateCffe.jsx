import { Link, useLoaderData } from "react-router-dom";
import swal from "sweetalert";

const UpdateCffe = () => {
  const coffe = useLoaderData();
  const { name, quantity, supplier, price, category, details, photo, _id } =
    coffe;

  const handleUpdate = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.Name.value;
    const quantity = form.Quantity.value;
    const supplier = form.Supplier.value;
    const price = form.Price.value;
    const category = form.Category.value;
    const details = form.Details.value;
    const photo = form.Photo.value;
    const updateCoffe = {
      name,
      quantity,
      supplier,
      price,
      category,
      details,
      photo,
    };

    fetch(`http://localhost:5000/coffe/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updateCoffe),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount > 0) {
          swal({
            title: "Success!",
            text: "Data Update Added Successfull",
            icon: "success",
            dangerMode: true,
          });
          form.reset();
        }
      });
  };

  return (
    <div className="w-10/12 mx-auto ">
      <div className="mb-10 mt-4">
        <Link
          to="/"
          className="btn btn-ghost bg-[#6d423a] text-white text-2xl font-bold"
        >
          Back To Home
        </Link>
      </div>
      <div className="mb-10 mt-4"></div>
      <div className="bg-[#F4F3F0] p-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold mb-2">Add New Coffe</h2>
          <p className="w-3/4 mx-auto">
            It is a long established fact that a reader will be distraceted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using Content here.
          </p>
        </div>
        <form onSubmit={handleUpdate}>
          <div>
            <div className="form-control grid grid-cols-2 gap-5 mb-4">
              <label className="input-group">
                <span>Name</span>
                <input
                  type="text"
                  name="Name"
                  defaultValue={name}
                  placeholder="Enter coffee name"
                  className="input input-bordered w-full"
                />
              </label>
              <label className="input-group">
                <span>Availaible Quantity</span>
                <input
                  type="text"
                  name="Quantity"
                  defaultValue={quantity}
                  placeholder="Enter Quantity"
                  className="input input-bordered w-full"
                />
              </label>
              <label className="input-group">
                <span>Price</span>
                <input
                  type="text"
                  name="Price"
                  defaultValue={price}
                  placeholder="Enter price"
                  className="input input-bordered w-full"
                />
              </label>
              <label className="input-group">
                <span>Supplier</span>
                <input
                  type="text"
                  name="Supplier"
                  defaultValue={supplier}
                  placeholder="Enter coffee supplier"
                  className="input input-bordered w-full"
                />
              </label>
              <label className="input-group">
                <span>Category</span>
                <input
                  type="text"
                  name="Category"
                  defaultValue={category}
                  placeholder="Enter coffee category"
                  className="input input-bordered w-full"
                />
              </label>
              <label className="input-group">
                <span>Details</span>
                <input
                  type="text"
                  name="Details"
                  defaultValue={details}
                  placeholder="Enter coffee details"
                  className="input input-bordered w-full"
                />
              </label>
              <label className="input-group">
                <span>Photo</span>
                <input
                  type="text"
                  name="Photo"
                  defaultValue={photo}
                  placeholder="Enter photo URL"
                  className="input input-bordered col-span-2 w-full"
                />
              </label>
            </div>
            <input
              className="btn bg-[#331A15] text-white w-full"
              type="submit"
              value="Add Coffe"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateCffe;
