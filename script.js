
  
  // Initialize Rive
  const riveInstance = new rive.Rive({
    src: "flashlight_button.riv",              // replace with your .riv path
    canvas: document.getElementById("riveCanvas"),
    artboard: "flashlightbutton",      // artboard name
    stateMachines: "flashlight",            // state machine name
    autoplay: true,
    autoBind: false,                  // bind manually
    fit: rive.Fit.Contain,           // scale to fit within canvas
    alignment: rive.Alignment.Center, // center the animation
    onLoad: () => {
      //console.log("✅ Rive loaded successfully");

      // Access view model
      const vm = riveInstance.viewModelByName("flashlight");
      if (!vm) {
        console.error("❌ ViewModel 'flashlight' not found");
        console.log("Available view models:", riveInstance.viewModelNames);
        return;
      }
  
      // Access instance
      const vmi = vm.instanceByName("my instance");
      if (!vmi) {
        console.error("❌ Instance 'my instance' not found");
        console.log("Available instances:", vm.instanceNames);
        return;
      }

      // Bind to the runtime
      riveInstance.bindViewModelInstance(vmi);

      // Get boolean or trigger props for flashlight (adjust property names as needed)
      console.log("Available properties:", vmi.propertyNames);
      console.log("Boolean properties:", vmi.booleanNames);
      console.log("Trigger properties:", vmi.triggerNames);

      // Example: Toggle flashlight state
      // const flashlightToggle = vmi.boolean("flashlight-state"); // adjust property name
      // if (flashlightToggle) {
      //   flashlightToggle.value = true; // or false to toggle
      // }

      console.log("Flashlight Rive binding active");
    },
  
  });
  