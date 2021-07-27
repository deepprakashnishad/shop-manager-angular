// This file can be replaced during build by using the `fileReplacements` array.
// `ng build ---prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  appName: "Everything Satvik",
  logoUrl: "https://fir-erp-944d6.web.app/assets/images/logo.jpeg",
  production: false,
  minOrderFreeDelivery: 500,
  deliveryCharges: 100,
  baseurl: "http://localhost:1337",
  // baseurl: "https://cook-zen.herokuapp.com",
  firebase:{
  	apiKey: "AIzaSyCwOc-4ZQRxCj9QhUP73TKGzDhDJM2llN0",
    authDomain: "ng-erp-3dcfb.firebaseapp.com",
    databaseURL: "https://ng-erp-3dcfb.firebaseio.com",
    projectId: "ng-erp-3dcfb",
    storageBucket: "ng-erp-3dcfb.appspot.com",
    messagingSenderId: "9153724685",
    appId: "1:9153724685:web:430013c037f81ec6113044",
    measurementId: "G-D2C3VW9PWB"
  },
  razorpay: {
    keyId: "rzp_test_Q9NIpgY9GRaaty"
  }
};

/*
 * In development mode, to ignore zone related error stack frames such as
 * `zone.run`, `zoneDelegate.invokeTask` for easier debugging, you can
 * import the following file, but please comment it out in production mode
 * because it will have performance impact when throw error
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
