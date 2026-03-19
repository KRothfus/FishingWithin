// Example usage in your main entry file (e.g., server.ts)
import { App } from "./classes/appClass.js";
const myApp = new App();
myApp.start(3000);
myApp.onLogin((username, password) => {
    console.log(`Username: ${username}, Password: ${password}`);
    // Handle login logic here (e.g., authenticate user)
});
//# sourceMappingURL=app.js.map