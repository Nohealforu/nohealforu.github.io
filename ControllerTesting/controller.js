Game.toggleShip = function(checkboxElement) {
	this.ship.active = checkboxElement.checked;
	this.player.eventsTriggered[EventTrigger.PIRATES] = checkboxElement.checked;
	this._drawSprites(this.currentMap);
};

init = function () {
  var configurationData = {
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

function handleInput(inputElement, inputName)
{
  configurationData[inputName] = inputElement.value;
}

function toggleStartStop(buttonElement)
{
  configurationData.running = !configurationData.running;
  if(configurationData.running)
    buttonElement.innerHTML = 'Stop';
  else
    buttonElement.innerHTML = 'Start';
}
