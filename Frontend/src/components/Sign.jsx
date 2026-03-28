import { Form, Input, Button } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import axiosInstance from "../../utils/axiosinstance";
 import { Upload } from 'antd';
import axios from "axios";
import { useState } from "react";
function SignupForm() {

  const [imageData,setImageData] = useState()
const props = {
  name: 'file',
  action: 'http://localhost:5000/api/adhaarApi/upload',
  headers: {
    authorization: 'authorization-text',
  },
  onChange(info) {
    if (info.file.status !== 'uploading') {
      console.log("info file",info.file, info.fileList);
      setImageData(info?.file?.originFileObj)
    }
    if (info.file.status === 'done') {
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  }}



  const onFinish = async (values) => {
    console.log("Signup Data:", values);
    try{
       const apires = await axiosInstance.post("/adhaar/user",values)
    // console.log("frontend api res",apires)
    console.log("SignUp successfully")
    console.log("Signup Successful",apires)
    }
    catch(err){
      console.log("error is in frontend",err)
    }

  };

  const handleUpload =async ()=>{

    try{
      const UploadData = new FormData()
      UploadData.append("file",imageData)
       await axios.post("http://localhost:5000/api/adhaarApi/upload",UploadData,{
        headers:
        {
          authorization:'multipart/form-data'}
      })
    }catch{
      (error)=>{
console.log(error)
      }
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <Form
          name="signup"
          layout="vertical"
          onFinish={onFinish}
        >
          {/* Full Name */}
          <Form.Item
            label="Full Name"
            name="username"
          
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Enter your full name"
            />
          </Form.Item>

          {/* Email */}
          <Form.Item
            label="Email"
            name="email"
          
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Enter your email"
            />
          </Form.Item>

          {/* Password */}
          <Form.Item
            label="Password"
            name="password"
         
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Create a password"
            />
          </Form.Item>

          {/* Confirm Password */}
          <Form.Item
            label="Confirm Password"
            name="confirmpassword"
            dependencies={["password"]}
       
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Confirm your password"
            />
          </Form.Item>

{/* Upload File */}
<Form.Item
  label="Upload File"
  name="file"
  valuePropName="fileList"
>
  <Upload {...props}>
    <Button onClick={handleUpload}>Click to Upload</Button>
  </Upload>
</Form.Item>



          {/* Submit Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full"
            >
              Sign Up
            </Button>
          </Form.Item>
        </Form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <span className="text-blue-600 cursor-pointer">
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default SignupForm;

