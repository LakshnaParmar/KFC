import { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import popup from '../assets/popup.jpg'

const  Popup=()=> {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <div className="relative rounded max-w-lg w-full overflow-hidden">
        <button
          className="absolute top-3 right-5 bg-red-600 py-1 px-2 rounded hover:bg-red-700"
          onClick={() => setIsOpen(false)}><RxCross1 className="w-7 h-7" />
        </button>
            <img src={popup} alt="KFC meal" className="rounded"/>
      </div>
    </div>
  );
}
export default Popup