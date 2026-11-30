import {BROWSERS, ENVS} from './enumTest';

let browserName: string = BROWSERS.CHROME;

switch (browserName.toLowerCase().trim()) {

    case "Browsers.CHROME":
        console.log("Chrome browser is selected");
        break;

    case "Browsers.FIREFOX":
        console.log("Firefox browser is selected");
        break;  

    default:
        break;

}