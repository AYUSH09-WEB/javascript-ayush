const accountId =123456
let accountEmail = "ayush2007@gmail.com"
var accountPassword = "12345678"
accountCity = "delhi"
// accountId = 2 not allowed because accountId is a constant
accountEmail = "hamn.com"
accountPassword = "123456789"
accountCity = "mumbai"
let accounttype;
/*
prefer not to use var because it is function scoped and can be redeclared and updated.
*/
console.table([accountId, accountEmail, accountPassword, accountCity , accounttype]);
