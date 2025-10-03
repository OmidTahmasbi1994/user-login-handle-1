import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { User } from "../App";
import { useContext, useState } from "react";

export const LoginForm = (props) => {
  const schema = yup.object().shape({
    email: yup.string().email().required(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const { setUser } = useContext(User);
  const [logError, setLogError] = useState("");

  
  const onFormSubmit = (data) => {
    console.log(data);
    props.users.forEach((item) => {
      if (item.email === data.email) {
        setUser(item);
      } 
      else setLogError("user is not found");
    });
  };

  return (
    <div className="loginFormContainar">
      <form className="loginForm" onSubmit={handleSubmit(onFormSubmit)}>
        <input type="text" placeholder="email" {...register("email")} />
        {errors.email && <p>{errors.email.message}</p>}
        <input type="submit" value="login" />
      </form>
      <p>{logError}</p>
    </div>
  );
};
