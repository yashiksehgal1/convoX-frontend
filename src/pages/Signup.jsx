import React, { useRef, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast';

const Signup = () => {
   const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    profilePic: null,
  });

  const fileRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, type, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("username", form.username);
    formData.append("email", form.email);
    formData.append("password", form.password);
    formData.append("profilePic", form.profilePic); // ✅ CORRECT

    try {
      const response = await axios.post(
        "http://localhost:8008/api/v1/signup",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);
      toast.success('Email Sent Successfully.')
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error(error.message)
    }

    setForm({
      name: "",
      username: "",
      email: "",
      password: "",
      profilePic: null,
    });

    fileRef.current.value = null;
  };

  return (
    <form encType="multipart/form-data" onSubmit={handleFormSubmit}>
      <input type="text" placeholder="name" name="name" value={form.name} onChange={handleInputChange} />

      <input type="text" placeholder="username" name="username" value={form.username} onChange={handleInputChange} />

      <input type="text" placeholder="email" name="email" value={form.email} onChange={handleInputChange} />

      <input type="password" placeholder="password" name="password" value={form.password} onChange={handleInputChange} />

      <input type="file" name="profilePic" ref={fileRef} onChange={handleInputChange} />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Signup
