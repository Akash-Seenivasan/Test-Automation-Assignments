//Classroom Assignment: Odd or Even

function isOddOrEven(eNum) {
  if (eNum % 2 === 0) {
    console.log("even");
  } else {
    console.log("odd");
  }
}

isOddOrEven(2);
isOddOrEven(7);


//Classroom Assignment: Number Type

function checkNumberType (eNum) {
  if (eNum > 0) {
    console.log("positive");
  } else if (eNum < 0) {
    console.log("negative");
  } else {
    console.log("zero");
  }
}

checkNumberType(5);
checkNumberType(-3);
checkNumberType(0);

//Classroom Assignment: Conditional Statements

function launchBrowser(browserName) {
    if (browserName === "chrome") {
        console.log("Chrome browser is launched");
    } else  (browserName === "firefox") 
        console.log("Firefox browser is launched");
   
    }

launchBrowser("chrome");
launchBrowser("firefox");


function testType (typeOf) {

    switch  (typeOf) {
        case "Sanity Test":
            console.log("Sanity Test is executed");
            break;

        case "Regression Test":
            console.log("Regression Test is executed");
            break;

        default:
            console.log("Smoke Test is executed");
            break;
    }
}

testType("Sanity Test");
testType("Regression Test");
testType("Smoke Test");


//Classroom Assignment: var vs let vs const

const browserVersion = "Chrome";

function getBrowserVersion() {
  if (browserVersion === "Chrome") {
    let browserVersion = "Chrome (local var)";
  }

  // var is function-scoped
  console.log("var:", browserVersion);
}

getBrowserVersion();