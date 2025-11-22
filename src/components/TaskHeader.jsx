import "../style/TaskHeader.css";
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

function TaskHeader({ totalTasks }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const date = new Date();

  const day = date.getDate();
  let dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const currentDay = dayNames[date.getDay()];
  const currentMonth = months[date.getMonth()];

  const formatDate = (day) => {
    if (day > 3 && day < 21) return "th";
    switch (day % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return (
    <div className="taskHeader">
      <p>
        {totalTasks} {`${totalTasks > 1 ? "Tasks" : "Task"}`}
      </p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      {/* <p>{`${currentDay} ${day}${formatDate(day)}, ${currentMonth}`}</p> */}
    </div>
  );
}

export default TaskHeader;
