//Làm sạch rawProjectName, rawEnvName
let rawProjectName  ="   Neko CRM   ";
console.log("Project: " + rawProjectName.trim());
let rawEnvName = "    ";
if (rawEnvName.trim()){
console.log(rawEnvName);
}  else {
console.log("Environment: " + "Development")
} 
let browserUsed = "Chrome"; // ""chrome"", ""firefox"", ""safari"", ""edge"";
console.log("Browser: " + browserUsed);
let engineName;
switch (browserUsed){
    case "Chrome":
    case "Edge":
        engineName = "Chromium";
        break;
    case "Firefox":
        engineName = "Gecko";
        break;
    case "Safari":
        engineName = "WebKit";
        break;
    default:
        engineName = "Unknown";
}
console.log("Engine: " + engineName);

//Pass Rate
let rawPassRate = "82";
console.log("Pass Rate: " + parseFloat(rawPassRate).toFixed(2) + "%");

//Grade
let score = 85
if (score >= 95){
console.log("Grade: " + "EXCELLENT")
} else if (score >=80){
console.log("Grade: " + "GOOD")
} else if (score >= 60){
console.log("Grade: " + "NEEDS IMPROVEMENT")
} else {
console.log("Grade: " + "CRITICAL")
}

//Report
let rawHasReport = "true";
let hasReport = rawHasReport === "true"
let Report = hasReport ? "Có report" : "Chưa có report";
console.log("Report: " + Report);

//Critical Bug
let rawCriticalMessage = "   ";
let hasCriticalBug;
if(rawCriticalMessage === null || rawCriticalMessage === undefined){
hasCriticalBug = false;
} else if (rawCriticalMessage.trim() === ""){
hasCriticalBug = false;
} else {
hasCriticalBug = true;
}
console.log(`Critical Bug: ${hasCriticalBug ? "Có bug nghiêm trọng" : "Không có bug nghiêm trọng"}`)

//Ready to Release
let passRate = 82;
let isReadyToRelaease;
if (passRate >= 80 && !hasCriticalBug && hasReport){
isReadyToRelaease = true;
} else {
isReadyToRelaease = false;
}
console.log(`Ready: ${isReadyToRelaease ? "YES" : "NO"}`);