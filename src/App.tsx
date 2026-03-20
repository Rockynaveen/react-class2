import { useState } from "react";

import CounterLimits from "./components/CounterLimits";
import LiveCharacterCount from "./components/LiveCharacterCount";
import TogglePassword from "./components/TogglePassword";
import DynamicList from "./components/ListItems";
import ShowMore from "./components/MoreLess";
import StepperForm from "./components/MultiStepForm";
import TodoApp from "./components/ToDoApp";
import DependentDropdown from "./components/Dropdown";
import ShoppingCart from "./components/ProductsData";
import Modal from "./components/modal";

const App = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [modalData, setModalData] = useState<{
    title: string;
    description: string;
  }>({
    title: "",
    description: "",
  });

  const openModal = (title: string, description: string) => {
    setModalData({ title, description });
    setIsOpen(true);
  };

  return (
    <>
      <CounterLimits />
      <LiveCharacterCount />
      <TogglePassword />
      <DynamicList />
      <ShowMore />
      <StepperForm />
      <TodoApp />
      <DependentDropdown />
      <ShoppingCart />

      <div style={{ padding: "20px" }}>
        <h2>Modal Manager</h2>

        <button
          onClick={() =>
            openModal("Welcome", "This is a dynamic modal!")
          }
        >
          Open Modal 1
        </button>

        <button
          onClick={() =>
            openModal("Delete", "Are you sure you want to delete?")
          }
        >
          Open Modal 2
        </button>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={modalData.title}
          description={modalData.description}
        />
      </div>
    </>
  );
};

export default App;