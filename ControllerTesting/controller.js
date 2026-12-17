var configurationData;

init = function () {
  configurationData = {
    gamepad: null,
    interval: 100,
    strongMagnitude: 0,
    strongFrequency: 0,
    weakMagnitude: 0,
    weakFrequency: 0,
    timeStamp: 0,
    running: false
  };
  const pollGamepads = setInterval(() => {
      const gamepad = navigator.getGamepads()[0];
      console.log(gamepad);
      if(gamepad) {
        configurationData.gamepad = gamepad;
		document.getElementById('controllerStatus').innerHTML = 'Connected';
        clearInterval(pollGamepads);
      }
    }, 400);
};

//
// start up function
//
      
window.onload = function () {
  init();
};

function vibrate()
{
	configurationData.timeStamp += 1; 
	configurationData.gamepad.vibrationActuator.playEffect('dual-rumble', {
		duration: configurationData.interval,
		strongMagnitude: configurationData.timeStamp % 20 >= configurationData.strongFrequency ? configurationData.strongMagnitude / 100 : 0,
		weakMagnitude: configurationData.timeStamp % 20 >= configurationData.weakFrequency ? configurationData.weakMagnitude / 200 : 0
	})
	.then(() => {
	  if(configurationData.running) vibrate();
	})
	.catch(err => console.log(err));
}

function handleInput(inputElement, inputName)
{
  configurationData[inputName] = inputElement.value;
}

function toggleStartStop(buttonElement)
{
  configurationData.running = !configurationData.running;
  if(configurationData.running)
  {
	vibrate();
    buttonElement.innerHTML = 'Stop';
  }
  else
    buttonElement.innerHTML = 'Start';
}
