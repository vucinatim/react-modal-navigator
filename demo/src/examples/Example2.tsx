import React, { Children } from "react";
import { useModal } from "react-modal-navigator";
import NavButton from "../utils/NavButton";

export default function Example2() {
  const { push, replace, clear } = useModal({
    first_page: () => (
      <MyModalPage number={1} message="This is the first page">
        <NavButton className="text-red-500" onClick={clear}>
          Clear
        </NavButton>
        <NavButton
          className="text-blue-500"
          onClick={() => push({ id: "second_page" })}
        >
          Page 2
        </NavButton>
        <NavButton
          className="text-blue-500"
          onClick={() => push({ id: "third_page" })}
        >
          Page 3
        </NavButton>
        <p className="text-xl fomt-semibold text-gray-300">Replace with: </p>
        <NavButton
          className="text-green-500"
          onClick={() => replace({ id: "second_page" })}
        >
          Page 2
        </NavButton>
        <NavButton
          className="text-green-500"
          onClick={() => push({ id: "third_page" })}
        >
          Page 3
        </NavButton>
      </MyModalPage>
    ),
    second_page: () => (
      <MyModalPage number={2} message="This is the second page">
        <NavButton className="text-red-500" onClick={clear}>
          Clear
        </NavButton>
        <NavButton
          className="text-blue-500"
          onClick={() => push({ id: "first_page" })}
        >
          Page 1
        </NavButton>
        <NavButton
          className="text-blue-500"
          onClick={() => push({ id: "third_page" })}
        >
          Page 3
        </NavButton>
        <p className="text-xl fomt-semibold text-gray-300">Replace with: </p>
        <NavButton
          className="text-green-500"
          onClick={() => replace({ id: "first_page" })}
        >
          Page 1
        </NavButton>
        <NavButton
          className="text-green-500"
          onClick={() => replace({ id: "third_page" })}
        >
          Page 3
        </NavButton>
      </MyModalPage>
    ),
    third_page: () => (
      <MyModalPage number={3} message="This is the third page">
        <NavButton className="text-red-500" onClick={clear}>
          Clear
        </NavButton>
        <NavButton
          className="text-blue-500"
          onClick={() => push({ id: "first_page" })}
        >
          Page 1
        </NavButton>
        <NavButton
          className="text-blue-500"
          onClick={() => push({ id: "second_page" })}
        >
          Page 2
        </NavButton>
        <p className="text-xl fomt-semibold text-gray-300">Replace with: </p>
        <NavButton
          className="text-green-500"
          onClick={() => replace({ id: "first_page" })}
        >
          Page 1
        </NavButton>
        <NavButton
          className="text-green-500"
          onClick={() => replace({ id: "second_page" })}
        >
          Page 2
        </NavButton>
      </MyModalPage>
    ),
  });

  return (
    <div className="flex flex-col h-screen items-center justify-center">
      {/* Your component */}
      <p className="text-2xl -translate-y-40 font-semibold text-gray-400 opacity-30">
        Example2
      </p>
      <button
        className="rounded-xl shadow-lg p-4 text-blue-500"
        onClick={() => push({ id: "first_page" })}
      >
        {`Open Me :)`}
      </button>
    </div>
  );
}

interface MyModalPageProps extends React.PropsWithChildren {
  number: number;
  message: string;
}

function MyModalPage({ number, message, children }: MyModalPageProps) {
  return (
    <div className="flex flex-col">
      <div className="flex h-60 flex-col justify-center items-center gap-8">
        <p className="text-4xl font-extrabold opacity-20">{number}</p>
        <p className="text-lg text-center font-semibold">{message}</p>
      </div>
      <div className="grid grid-cols-3 gap-4 place-items-center">
        {children}
      </div>
    </div>
  );
}
