import { type ReactNode } from "react"

type Props = {
  children: ReactNode,
  isOpen: boolean,
  onClose: () => void,
};

const AppModal = ({ children, isOpen, onClose }: Props) => {

  if (!isOpen) {
    return;
  }

  return <div className="fixed top-0 left-0 bg-black/20 w-full h-full z-10 flex justify-center" onClick={onClose}>
    <div className="w-fit h-full content-center">
      <div className="border-blue-100 rounded-2xl border-2 w-md h-fit bg-white" onClick={(e) => {
        e.stopPropagation()
      }}>
        <div className="flex justify-end px-2">
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="px-2 pb-2">
          {children}
        </div>
      </div>
    </div>
  </div >
}

export default AppModal;