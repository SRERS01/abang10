Java.perform(function () {
    console.log("[*] Injecting advanced GMS & Dialog suppression bypasses...");

    // 1. Force GoogleApiAvailability to report SUCCESS
    try {
        var GoogleApiAvailability = Java.use("com.google.android.gms.common.GoogleApiAvailability");
        var callback = function () { return 0; }; // 0 = ConnectionResult.SUCCESS
        GoogleApiAvailability.isGooglePlayServicesAvailable.overload('android.content.Context').implementation = callback;
        GoogleApiAvailability.isGooglePlayServicesAvailable.overload('android.content.Context', 'int').implementation = callback;
        console.log("[+] Hooked GoogleApiAvailability.");
    } catch(e) { console.log("[-] GoogleApiAvailability class not found."); }

    // 2. Kill AlertDialog boxes from showing up to the user
    try {
        var AlertDialogBuilder = Java.use("android.app.AlertDialog$Builder");
        AlertDialogBuilder.show.implementation = function () {
            console.log("[+] Blocked an AlertDialog from rendering on screen.");
            // Return an empty dialog configuration instead of showing it
            return this.create();
        };
    } catch(e) { console.log("[-] AlertDialog hook skipped."); }

    // 3. Stub the System.exit method to prevent the app from self-terminating
    try {
        var System = Java.use("java.lang.System");
        System.exit.implementation = function (code) {
            console.log("[+] Intercepted and blocked System.exit(" + code + ") termination call!");
        };
    } catch(e) { console.log("[-] System.exit hook skipped."); }
});
