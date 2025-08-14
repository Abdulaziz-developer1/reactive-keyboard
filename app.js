let arr = [
  {
    value: "1",
    element: document.getElementById("one"),
  },
  {
    value: "2",
    element: document.getElementById("two"),
  },
  {
    value: "3",
    element: document.getElementById("three"),
  },
  {
    value: "4",
    element: document.getElementById("four"),
  },
  {
    value: "5",
    element: document.getElementById("five"),
  },
  {
    value: "6",
    element: document.getElementById("six"),
  },
  {
    value: "7",
    element: document.getElementById("seven"),
  },
  {
    value: "8",
    element: document.getElementById("eight"),
  },
  {
    value: "9",
    element: document.getElementById("nine"),
  },
  {
    value: "0",
    element: document.getElementById("zero"),
  },
  {
    value: "q",
    element: document.getElementById("q"),
  },
  {
    value: "w",
    element: document.getElementById("w"),
  },
  {
    value: "e",
    element: document.getElementById("e"),
  },
  {
    value: "r",
    element: document.getElementById("r"),
  },
  {
    value: "t",
    element: document.getElementById("t"),
  },
  {
    value: "y",
    element: document.getElementById("y"),
  },
  {
    value: "u",
    element: document.getElementById("u"),
  },
  {
    value: "i",
    element: document.getElementById("i"),
  },
  {
    value: "o",
    element: document.getElementById("o"),
  },
  {
    value: "p",
    element: document.getElementById("p"),
  },
  {
    value: "a",
    element: document.getElementById("a"),
  },
  {
    value: "s",
    element: document.getElementById("s"),
  },
  {
    value: "d",
    element: document.getElementById("d"),
  },
  {
    value: "f",
    element: document.getElementById("f"),
  },
  {
    value: "g",
    element: document.getElementById("g"),
  },
  {
    value: "h",
    element: document.getElementById("h"),
  },
  {
    value: "j",
    element: document.getElementById("j"),
  },
  {
    value: "k",
    element: document.getElementById("k"),
  },
  {
    value: "l",
    element: document.getElementById("l"),
  },
  {
    value: ";",
    element: document.getElementById("dotcoma"),
  },
  {
    value: "'",
    element: document.getElementById("tirnoq"),
  },
  {
    value: "z",
    element: document.getElementById("z"),
  },
  {
    value: "x",
    element: document.getElementById("x"),
  },
  {
    value: "c",
    element: document.getElementById("c"),
  },
  {
    value: "v",
    element: document.getElementById("v"),
  },
  {
    value: "b",
    element: document.getElementById("b"),
  },
  {
    value: "n",
    element: document.getElementById("n"),
  },
  {
    value: "m",
    element: document.getElementById("m"),
  },
  {
    value: ",",
    element: document.getElementById("coma"),
  },
  {
    value: ".",
    element: document.getElementById("dot"),
  },
  {
    value: "/",
    element: document.getElementById("slash"),
  },
  {
    value: "shift",
    element: document.getElementById("shift"),
  },
  {
    value: " ",
    element: document.getElementById("space"),
  },
  {
    value: "Enter",
    element: document.getElementById("enter"),
  },
];

let typed = "";

document.addEventListener("keypress", (e) => {
  typed += e.key;
  if (typed) {
  }
  e.preventDefault();

  let index = arr.findIndex((a) => a.value === e.key);
  if (index >= 0) {
    arr[index].element.classList.add("active");
    setTimeout(() => {
      arr[index].element.classList.remove("active");
    }, 250);
  }
});
