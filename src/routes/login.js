import { LoginForm } from "../components/loginCompo";
import { useQuery } from "@tanstack/react-query";
import Axios from "axios";

export const Login = () => {
  
    const { data, isLoading, isError } = useQuery({
    queryKey: ["user"],
    queryFn: () => {
      return Axios.get(`https://jsonplaceholder.typicode.com/users`)
        .then((res) => res.data)
        .catch((error) => console.log(error));
    },
  });

  console.log(data);

  if (isError)
    return (
      <div className="userContainer">
        <h2>Login Page</h2>
        <h2>Error: Somthing Is Wrong !</h2>
      </div>
    );

  else
    return (
      <div className="userContainer">
        <h2>Login Page</h2>
        {isLoading ? <h2>Loading...</h2> : <LoginForm users={data} />}
      </div>
    );
};
