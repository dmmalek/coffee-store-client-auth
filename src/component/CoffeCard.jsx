import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const CoffeCard = ({ coffe, cofees, setCoffes }) => {
  const { name, price, category, photo, _id } = coffe;
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/coffe/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data?.deletedCount > 0) {
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });
              const remaining = cofees.filter((cof) => cof._id !== id);
              setCoffes(remaining);
            }
          });
      }
    });
  };
  return (
    <div>
      <div className="card card-side bg-base-100 shadow-sm">
        <figure>
          <img src={photo} alt={name} />
        </figure>
        <div className="flex justify-around items-center w-full">
          <div>
            <p>Name : {name}</p>
            <p>price : {price}</p>
            <p>Category : {category}</p>
          </div>
          <div className="flex flex-col gap-1">
            <button className="btn text-white bg-[#D2B48C]">View</button>
            <Link
              to={`/updateCoffe/${_id}`}
              className="btn text-white bg-[#3C393B]"
            >
              Edit
            </Link>
            <button
              onClick={() => handleDelete(_id)}
              className="btn text-white bg-[#EA4744]"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoffeCard;
