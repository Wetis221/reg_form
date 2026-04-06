import React from "react";
import { useForm } from "react-hook-form";
import "./RegistrationForm.css"; 

export default function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      <div className="field">
        <label>Name:</label>
        <input
          {...register("name", { required: "Name is required" })}
          className="input"
        />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>
      <div className="field">
        <label>Email:</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          className="input"
        />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>


      <div className="field">
        <label>Password:</label>
        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
          className="input"
        />
        {errors.password && <p className="error">{errors.password.message}</p>}
      </div>

      <button type="submit" className="button">Register</button>
    </form>
  );
}
