function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6eJMcKGejts":
        Script1();
        break;
      case "5mXZfpNONER":
        Script2();
        break;
      case "61XnFcb0PXc":
        Script3();
        break;
      case "6hyaQ4j4X8r":
        Script4();
        break;
      case "6iG2NuJv5DI":
        Script5();
        break;
      case "6P9jCaCTWgr":
        Script6();
        break;
      case "66EpwjkjCnR":
        Script7();
        break;
      case "6aDc7fEtOT8":
        Script8();
        break;
      case "6gtW4i2R15J":
        Script9();
        break;
  }
}

function Script1()
{
  var player = GetPlayer();

var today = new Date();

var formattedDate =
today.getDate().toString().padStart(2,'0') + "/" +
(today.getMonth()+1).toString().padStart(2,'0') + "/" +
today.getFullYear();

player.SetVar("date", formattedDate);
}

function Script2()
{
  var player = GetPlayer();

player.SetVar(
    "CourseName",
    "Safety"   // Replace with actual course name
);
}

function Script3()
{
  window.print();
}

function Script4()
{
  var player = GetPlayer();

var today = new Date();

var formattedDate =
today.getDate().toString().padStart(2,'0') + "/" +
(today.getMonth()+1).toString().padStart(2,'0') + "/" +
today.getFullYear();

player.SetVar("date", formattedDate);
}

function Script5()
{
  var player = GetPlayer();

player.SetVar(
    "CourseName",
    "Safety"   // Replace with actual course name
);
}

function Script6()
{
  window.print();
}

function Script7()
{
  var player = GetPlayer();

var today = new Date();

var formattedDate =
today.getDate().toString().padStart(2,'0') + "/" +
(today.getMonth()+1).toString().padStart(2,'0') + "/" +
today.getFullYear();

player.SetVar("date", formattedDate);
}

function Script8()
{
  var player = GetPlayer();

player.SetVar(
    "CourseName",
    "Safety"   // Replace with actual course name
);
}

function Script9()
{
  window.print();
}

