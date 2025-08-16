import { useFetch } from "../useFetch";
import { Loader } from "./loader";
import { Button } from "@/src/components/ui/button";
import { cn } from "../../lib/utils";
import { useState } from "react";
import { Alert, AlertTitle } from "./alert";
import { AlertCircleIcon } from "lucide-react";

const Cards = ({ darkMode, userSearch }) => {
  const { data, error, isLoading } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  const [expanded, setExpanded] = useState({});

  function onClicking(userId) {
    setExpanded((prev) => ({
      ...prev,
      [userId]: !prev[userId],
    }));
  }

  const filteredData =
    userSearch === ""
      ? data
      : data.filter((user) => {
          const searchedItem = userSearch.toLowerCase();
          return (
            user.name.toLowerCase().includes(searchedItem) ||
            user.username.toLowerCase().includes(searchedItem) ||
            user.company.name.toLowerCase().includes(searchedItem) ||
            user.address.city.toLowerCase().includes(searchedItem)
          );
        });

  return (
    <div className="grow grid place-items-center gap-8 xl:grid-cols-3 grid-cols-1 lg:gap-10 px-8 md:grid-cols-2 mb-11">
      {isLoading && (
        <div className="col-span-full row-span-full">
          <Loader />
        </div>
      )}

      {error && (
        <div className="col-span-full row-span-full">
          <div>
            <Alert
              variant="destructive"
              className={cn(darkMode && "bg-[#1C172E]")}
            >
              <AlertCircleIcon />
              <AlertTitle>Unable to fetch cards</AlertTitle>
            </Alert>
          </div>
        </div>
      )}

      {filteredData &&
        filteredData.map((user) => (
          <div
            key={user.id}
            className={cn(
              "flex items-center self-start justify-center gap-6 lg:gap-0 w-full lg:justify-between px-6 lg:px-10 lg:w-[390px] h-[300px] sm:h-[230px] bg-white mt-1.5 shadow-[#b9b3ca] shadow-lg rounded-xl",
              darkMode && "bg-[#1C172E] shadow-none border border-[#673cdf]"
            )}
          >
            <div className="flex flex-col gap-7 items-center text-4xl">
              <div className="bg-[#673CDF] grid place-items-center text-white rounded-full w-20 h-20 font-semibold">
                {user.name.charAt(0)}
              </div>
              <Button
                onClick={() => onClicking(user.id)}
                className={cn(
                  "bg-[#673CDF] w-28",
                  darkMode && "hover:bg-white hover:text-black"
                )}
              >
                {expanded[user.id] ? "Hide" : "View More"}
              </Button>
            </div>

            <div className="text-xs flex flex-col gap-1.5 items-start">
              <p>Name: {user.name}</p>
              <p>Username: {user.username}</p>
              <p>Email: {user.email} </p>
              <p>Company: {user.company.name}</p>
              <p>City: {user.address.city}</p>

              {expanded[user.id] && (
                <>
                  <p>Phone No: {user.phone} </p>
                  <p>Website: {user.website}</p>
                </>
              )}
            </div>
          </div>
        ))}

      {!isLoading &&
        Array.isArray(filteredData) &&
        filteredData.length === 0 && (
          <div className="col-span-full row-span-full">No users found</div>
        )}
    </div>
  );
};

export { Cards };
