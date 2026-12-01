import React, { useState, useEffect } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import DisConnect from "../../assets/lottie/nointernet.json";

function NetworkError({ children }) {
  const [isOnline, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleTryAgain = () => {
    window.location.reload();
  };

  // Show children if online, otherwise show network error screen
  if (isOnline) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center">
      <Player
        autoplay
        loop
        src={DisConnect}
        className="w-[740.19px] h-[386.5px] ]"
        controls={false}
      />

      <div className="flex flex-col items-center">
        <h2 className="text-[40px] font-bold text-[#071952] mt-6 mb-3">
          Ooops
        </h2>

        <p className="text-[#6B7280] mb-8 max-w-md">
          No Internet Connection found. Check your connection
        </p>

        <div className="flex gap-4">
          <button
            onClick={handleTryAgain}
            className="bg-[#171A4D] text-white px-6 py-2 rounded-md cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default NetworkError;
