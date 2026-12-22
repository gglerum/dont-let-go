// Startpunt van de app. In stap 3 toont de app alleen sensorwaarden;
// het echte startscherm en de definitieve teksten komen in stap 10.
import { detectPlatform } from '../sensors/convert';
import { requestSensorPermission } from '../sensors/permission';
import { startSensors } from '../sensors/sensors';
import { createRawView } from './rawView';
import './style.css';

const NO_SENSORS = 'Geen bewegingssensoren gevonden. Open deze app op een telefoon.';
const DENIED =
  'Geen toestemming voor de bewegingssensoren. Sluit de browser helemaal af, open de app opnieuw en kies Sta toe.';

const app = document.querySelector('#app');

if (app) {
  const title = document.createElement('h1');
  title.textContent = "Don't let go";

  const startButton = document.createElement('button');
  startButton.textContent = 'Start';

  const message = document.createElement('p');
  message.setAttribute('role', 'status');

  app.append(title, startButton, message);

  startButton.addEventListener('click', async () => {
    startButton.disabled = true; // voorkomt dat een dubbele tik twee keer start
    message.textContent = '';

    const permission = await requestSensorPermission();
    if (permission === 'denied') {
      message.textContent = DENIED;
      startButton.disabled = false;
      return;
    }

    startButton.remove();
    if (permission === 'unsupported') {
      message.textContent = NO_SENSORS;
      return;
    }

    const platform = detectPlatform(navigator.userAgent);
    const view = createRawView(platform);
    startSensors(platform, {
      onReading: (raw, sample) => {
        if (!view.element.isConnected) {
          message.textContent = '';
          app.append(view.element);
        }
        view.update(raw, sample);
      },
      onNoSensors: () => {
        message.textContent = NO_SENSORS;
      },
    });
  });
}
