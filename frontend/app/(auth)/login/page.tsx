"use client";
import { useDispatch, useSelector } from "react-redux";
import { loginUser,clearError } from "../../../redux/login";

const Page = () => {
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.auth);
  

  const handleSubmit = (e) => {
    e.preventDefault();
   
    const email = e.target.email.value;
    const password = e.target.password.value;
    dispatch(loginUser({ email, password }));
     dispatch(clearError())
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className=" w-20 h-14 border-2 p-2.5 border-amber-50 "
        name="email"
        type="email"
      />
      <input
        name="password"
        className="w-20 h-14 border-2 p-2.5 border-amber-50"
        type="password"
      />
      <input
        name="name"
        className="w-20 h-14 border-2 p-2.5 border-amber-50"
        type="name"
      />
      <button  disabled={isLoading}>
        {isLoading ? "Logging in..." : "Login"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};

export default Page;
