import "./loader.scss"
function LoaderCard() {
  return (
    <div className="flex justify-center items-center min-h-screen fixed top-0 left-0 flex items-center justify-center w-full z-[999] loader-bg">
      <div className="w-16 h-16 border-t-4 border-red-700 border-solid rounded-full animate-spin"></div>
    </div> 
  );
}
export default LoaderCard;  
