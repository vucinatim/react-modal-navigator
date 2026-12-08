import Divider from "./utils/Divider";
import React from "react";
import "./styles.css";

export enum AnimationState {
  OPENING,
  CLOSING,
}

export type ModalOptions = Omit<
  ModalProps,
  "modalContainerRef" & "animationState"
>;

export type ModalStyleType = React.CSSProperties | string;

export interface ModalProps extends React.PropsWithChildren {
  title?: string;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  disablePadding?: boolean;
  disableScroll?: boolean;
  modalContainerRef?: React.RefObject<HTMLDivElement>;
  animationState?: AnimationState;
  style?: {
    container?: ModalStyleType;
    content?: ModalStyleType;
    header?: ModalStyleType;
    leading?: ModalStyleType;
    trailing?: ModalStyleType;
    title?: ModalStyleType;
    divider?: ModalStyleType;
    body?: ModalStyleType;
    openAnimation?: ModalStyleType;
    closeAnimation?: ModalStyleType;
  };
}

const Modal: React.FC<ModalProps> = ({
  leading,
  trailing,
  children,
  title,
  disablePadding,
  disableScroll,
  modalContainerRef,
  animationState,
  style,
}) => {
  const animationOpen: React.CSSProperties = animationState ===
    AnimationState.OPENING && {
    animation: `modalOpen 0.3s forwards`,
  };

  const animationClose: React.CSSProperties = animationState ===
    AnimationState.CLOSING && {
    animation: `modalClose 0.3s forwards`,
  };

  const containerStyle: React.CSSProperties = {
    zIndex: 9999,
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    ...animationOpen,
    ...animationClose,
  };

  const contentStyle: React.CSSProperties = {
    maxWidth: "1000px",
    display: "flex",
    flexDirection: "column",
    borderRadius: "20px",
    backgroundColor: "white",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.25)",
    transition: "all 0.3s ease-out",
    ...animationOpen,
    ...animationClose,
  };

  const headerStyle: React.CSSProperties = {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "20px",
  };

  const titleStyle: React.CSSProperties = {
    flexGrow: 1,
    textAlign: "center",
    fontWeight: "bold",
  };

  const leadingStyle: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    left: "20px",
    transform: "translateY(-50%)",
  };

  const trailingStyle: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    right: "20px",
    transform: "translateY(-50%)",
  };

  const dividerStyle: React.CSSProperties = {
    opacity: 0.1,
  };

  const bodyStyle: React.CSSProperties = {
    maxHeight: "80vh",
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    overflow: disableScroll ? "overflow-hidden" : "auto",
    padding: disablePadding ? "0px" : "40px",
    borderRadius: "0 0 20px 20px",
    backgroundColor: "#f7f7f7",
  };

  const combineStyles = (
    styleObject: ModalStyleType,
    defaultStyle: React.CSSProperties
  ) => {
    let className = "";
    let style: React.CSSProperties = {};

    if (typeof styleObject === "string") {
      className = styleObject;
      style = {};
    }

    if (typeof styleObject === "object") {
      style = { ...styleObject, ...defaultStyle };
    }

    return { className, style };
  };

  return (
    <div {...combineStyles(style?.container, containerStyle)}>
      <div
        ref={modalContainerRef}
        {...combineStyles(style?.content, contentStyle)}
      >
        <div {...combineStyles(style?.header, headerStyle)}>
          {leading && (
            <div {...combineStyles(style?.leading, leadingStyle)}>
              {leading}
            </div>
          )}
          <p {...combineStyles(style?.title, titleStyle)}>{title}</p>
          {trailing && (
            <div {...combineStyles(style?.trailing, trailingStyle)}>
              {trailing}
            </div>
          )}
        </div>
        <Divider {...combineStyles(style?.divider, dividerStyle)} />
        <div {...combineStyles(style?.body, bodyStyle)}>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
