const DeleteAlert = ({
  content,
  onDelete,
  onClose,
}) => {
  return (
    <div className="space-y-4">
      <p className="text-gray-600">
        {content}
      </p>

      <div className="flex justify-end gap-3">
        <button
          className="px-4 py-2 border rounded-lg cursor-pointer"
          onClick={onClose}
        >
          Cancel
        </button>

        <button
          className="px-4 py-2 bg-red-500 text-white rounded-lg cursor-pointer  hover:bg-red-600"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;