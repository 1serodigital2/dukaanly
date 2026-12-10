"use client";

import CategoryFormModal from "@/src/components/categories/CategoryModal";
import { useState } from "react";

const ProductCategories = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div>
        <div className="flex justify-between">
          <h1>Product categories</h1>
          <button
            className="cursor-pointer border rounded-xl px-3 py-2"
            onClick={() => setShowModal((prevState) => !prevState)}
          >
            Create Category
          </button>
        </div>
      </div>
      {showModal && <CategoryFormModal setShowModal={setShowModal} />}
    </>
  );
};

export default ProductCategories;
