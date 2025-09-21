let isDarkMode = false;
const darkModeToggle = document.getElementById("darkModeToggle");

function DarkMode(){
  let ToggleBTN = document.getElementById("ToggleBTN");
  ToggleBTN.className = "flex items-center justify-center bg-gray-600 rounded-full p-2 hover:bg-gray-700 transition-colors duration-300";

  darkModeToggle.src = "/img/Sun.png";
  darkModeToggle.className = "w-5 h-5 cursor-pointer mr-4";

  let dark = document.getElementById("container");
  dark.className = "flex flex-col p-8 justify-center items-center w-full h-lvh text-gray-100 bg-gray-800";

  let hederDark = document.getElementById("header");
  hederDark.className = "flex justify-between items-center w-full h-auto bg-gray-900 shadow top-0 fixed z-50 px-12 py-4"

  let pragraph = document.getElementById("pragraph");
  pragraph.className = "text-gray-300 font-medium font-mono";

  let title = document.getElementById("title");
  title.className = "text-6xl font-bold text-gray-50";

  let btn = document.getElementById("btn");
  btn.className = "bg-blue-500 outline-0 border-0 mt-6 text-white rounded shadow-md px-4 cursor-pointer py-2 hover:bg-blue-800 hover:scale-105 transition";
  ToggleBTN.onclick = "LightMode()";
  isDarkMode = true;
}

function LightMode() {
  let ToggleBTN = document.getElementById("ToggleBTN");
  ToggleBTN.className = "flex items-center justify-center bg-gray-200 rounded-full p-2 hover:bg-gray-300 transition-colors duration-300";

  darkModeToggle.src = "/img/Moon.png";
  darkModeToggle.className = "w-5 h-5 cursor-pointer ml-4";

  let dark = document.getElementById("container");
  dark.className = "flex flex-col p-8 justify-center items-center w-full h-lvh text-gray-900 bg-gray-100";

  let hederDark = document.getElementById("header");
  hederDark.className = "flex justify-between items-center w-full h-auto bg-gray-100 shadow top-0 fixed z-50 px-12 py-4"

  let pragraph = document.getElementById("pragraph");
  pragraph.className = "text-gray-700 font-medium font-mono";

  let title = document.getElementById("title");
  title.className = "text-6xl font-bold text-gray-900";

  let btn = document.getElementById("btn");
  btn.className = "bg-blue-500 outline-0 border-0 mt-6 text-white rounded shadow-md px-4 cursor-pointer py-2 hover:bg-blue-700 hover:scale-105 transition";
  isDarkMode = false;
}

darkModeToggle.onclick = function() {
  if (isDarkMode) {
    LightMode();
  } else {
    DarkMode();
  }
};