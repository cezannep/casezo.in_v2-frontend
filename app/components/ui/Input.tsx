import { Eye, EyeOff } from "lucide-react";
import { forwardRef, useState } from "react";

interface InputProp extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProp>(
  ({ className, type, error, ...props }, ref) => {
    const [visible, setVisible] = useState(false);
    const isPassword = type === "password"
    return (
      <div>


        <div className="relative">

          <input
            ref={ref}
            {...props}
            type={isPassword && visible ? "text" : type}
            className={` w-full h-12 bg-[#2a2a2a] rounded-lg px-4 text-white placeholder:text-gray-400 outline-none focus:border-white ${error ? "focus:border-red-500" : "border-gray-400"
              } ${className ?? ""}`}
            required={false}
          />
          {isPassword && <button type="button" onClick={() => setVisible((prev) => !prev)} >
            { visible ?  <Eye className=" absolute right-3 top-3" />: <EyeOff className="absolute right-3 top-3" /> }
          </button>}



        </div>


        <p className="mt-1 text-sm text-red-500">{error}</p>
      </div>
    );
  },
);

Input.displayName = "Input";
export default Input;
