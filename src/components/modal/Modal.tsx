interface ModalProps {
  rating: number;
  closeHandler: () => void;
}

function Modal({ rating, closeHandler }: ModalProps) {
  return (
    <div className="absolute bg-white text-black w-96 p-8 flex flex-col gap-4 items-center">
      <h3 className="text-2xl font-bold">Thank you</h3>
      <p className="text-xl">You rated us {rating} stars.</p>
      <button
        onClick={closeHandler}
        className="bg-red-600 text-white px-6 py-2 rounded-xl font-semibold hover:scale-110 hover:text-white hover:shadow-md hover:shadow-black-200"
      >
        Close
      </button>
    </div>
  );
}

export default Modal;
