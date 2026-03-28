import { Form, Input, Button, Checkbox } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import axiosInstance from "../../utils/axiosinstance";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartProvide } from "../Context/Cartprovide";
import { useGoogleLogin } from "@react-oauth/google";
function LoginForm() {
  const navigate = useNavigate()
  // //oauth
  // const googlelogin=useGoogleLogin({
  //   onSuccess:(tokenResponse)=>{
  //     console.log(tokenResponse)

  //   },
  //   onError:()=>{}
  // })
  const googlelogin = useGoogleLogin({
    auth:"flow-code",
  onSuccess: async (tokenResponse) => {
    try {
      const res = await axiosInstance.post("/adhaar/google", {
        access_token: tokenResponse.access_token
      });

      console.log("Backend Response:", res.data);

      sessionStorage.setItem("jwtToken", res.data.token);
      setState(res.data.token);
      navigate("/home");

    } catch (error) {
      console.log("Google login error:", error);
    }
  },
  onError: () => {
    console.log("Google Login Failed");
  }
});

  
 const {setState} = useContext(CartProvide)
  const onFinish = async (values) => {
  console.log("Login Data:", values);
  try {
    const apires = await axiosInstance.post(
      "/adhaarApi/login",
      values
    );
    console.log("frontend api res", apires?.data);
    console.log(apires?.data?.jwtToken)
    if(apires?.data){
    sessionStorage.setItem("jwtToken", apires?.data?.jwtToken)
    setState(apires?.data?.jwtToken)
    navigate("/home")
    }


  } catch (err) {
    console.log("error is in frontend", err.response?.data || err?.message);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          layout="vertical"
        >
          {/* Email / Username */}
          <Form.Item
            label="Email"
            name="email"
          
          >
            <Input
              prefix={<UserOutlined />}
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
              placeholder="Enter your password"
            />
          </Form.Item>

          {/* Remember me */}
          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          {/* Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full"
            >
              Log in
            </Button>
          </Form.Item>
   </Form>
      {/* <Form.Item>
  <div
  
    onClick={googlelogin}
    className="text-blue-600 text-center cursor-pointer font-medium"
  >
    Continue with Google
  </div>

</Form.Item> */}
{/* 
<button onClick={() => googlelogin()}>
  Continue with Google
</button> */}
<button type="button" onClick={googlelogin}>
  Continue with Google
</button>
   
      </div>
    </div>
  );
}
export default LoginForm;





