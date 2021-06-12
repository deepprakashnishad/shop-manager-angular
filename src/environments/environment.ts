// This file can be replaced during build by using the `fileReplacements` array.
// `ng build ---prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  baseurl: "http://localhost:1337",
  firebase:{
  	apiKey: "AIzaSyCYXMDwOfmUgxRqWUQPgPST2292-UmNz2M",
    authDomain: "fir-erp-944d6.firebaseapp.com",
    databaseURL: "https://fir-erp-944d6.firebaseio.com",
    projectId: "fir-erp-944d6",
    storageBucket: "fir-erp-944d6.appspot.com",
    messagingSenderId: "304321786294",
    appId: "1:304321786294:web:4a9435e17154a1da019117",
    measurementId: "G-H2ZHX2GTFD"
  },
  razorpay: {
    keyId: "rzp_test_b7LBMUxa5MhnOu"
  }
};

/*
 * In development mode, to ignore zone related error stack frames such as
 * `zone.run`, `zoneDelegate.invokeTask` for easier debugging, you can
 * import the following file, but please comment it out in production mode
 * because it will have performance impact when throw error
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
