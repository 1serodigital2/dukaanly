import { useState } from "react";
import { Input } from "../form/Input";
import { CategoryFormModalProps } from "@/src/features/categories/types";
import { useCreateCategory } from "@/src/features/categories/queres";
import useShop from "@/src/app/hooks/useStore";

const initialValues = {
  shopId: "",
  categoryName: "",
  status: true,
};
const CategoryFormModal = ({ setShowModal }: CategoryFormModalProps) => {
  const [inputValues, setInputValues] = useState(initialValues);

  const handleInputChange = (name: string, value: string | boolean) => {
    setInputValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const { mutate, isPending, isError, error, isSuccess } = useCreateCategory();



  const {getActiveStoreId} = useShop();
  const activeStoreId = getActiveStoreId();

  const handleFormSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    inputValues.shopId = activeStoreId
    console.log("[CategoryModal] handleFormSubmit inputValues", inputValues);
    mutate(inputValues);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-gray-800`">
      <div className="border rounded-2xl w-[500px] bg-white max-w-[90%] p-5  max-h-[90vh] h-max">
        <div className="flex justify-between mb-5">
          <h4>Create Category</h4>
          <div
            onClick={() => setShowModal((prevState: boolean) => !prevState)}
            className="cursor-pointer"
          >
            Close
          </div>
        </div>

        <form action="" onSubmit={handleFormSubmit}>
          <div className="flex justify-between gap-4">
            <Input
              type="text"
              placeholder="Enter category name"
              name="categoryName"
              onChange={handleInputChange}
              value={inputValues.categoryName}
            />
            <select
              name="status"
              id="status"
              className="border rounded p-2"
              onChange={(e) => handleInputChange("status", e.target.value)}
              value={inputValues.status}
            >
              <option value="" disabled>
                -Select Option--
              </option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
          <button className="border w-full text-center py-2 rounded mt-4 cursor-pointer">
            {isPending ? "Submitting..." : "Submit"}
          </button>
          {isError && <p>{error.message}</p>}
          {isSuccess && <p>category successfully created</p>}
        </form>
      </div>
    </div>
  );
};

export default CategoryFormModal;
