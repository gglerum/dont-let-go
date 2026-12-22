import type { RawReading, SensorSample } from '../sensors/types';

type Values = (number | null | undefined)[];

/** Toont de sensorwaarden: eerst wat de browser meldt, daaronder wat de app ervan maakt. */
export function createRawView(platform: string) {
  const element = document.createElement('section');
  const note = document.createElement('p');
  note.textContent = `Toestel herkend als: ${platform}`;
  element.append(note);

  const raw = addTable(element, 'Ruw, uit de browser');
  const acceleration = raw.addRow('acceleration x y z (m/s²)');
  const withGravity = raw.addRow('accelerationIncludingGravity x y z (m/s²)');
  const rotationRate = raw.addRow('rotationRate alpha beta gamma (°/s)');
  const rawOrientation = raw.addRow('orientation alpha beta gamma (°)');

  const converted = addTable(element, 'Omgezet, voor de app');
  const down = converted.addRow('down x y z');
  const accel = converted.addRow('accel x y z (m/s²)');
  const accelWithGravity = converted.addRow('accelWithGravity x y z (m/s²)');
  const rotation = converted.addRow('rotation x y z (°/s)');
  const orientation = converted.addRow('orientation alpha beta gamma (°)');

  let latest: { raw: RawReading; sample: SensorSample } | null = null;

  function draw() {
    if (!latest) return;
    const { raw: r, sample: s } = latest;
    latest = null;
    acceleration(xyz(r.acceleration));
    withGravity(xyz(r.accelerationIncludingGravity));
    rotationRate(angles(r.rotationRate));
    rawOrientation(angles(r.orientation));
    down(xyz(s.down));
    accel(xyz(s.accel));
    accelWithGravity(xyz(s.accelWithGravity));
    rotation(xyz(s.rotation));
    orientation(angles(s.orientation));
  }

  return {
    element,
    /** Sensoren meten soms vaker dan het scherm ververst. We tekenen één keer per schermbeeld. */
    update(rawReading: RawReading, sample: SensorSample) {
      if (!latest) requestAnimationFrame(draw);
      latest = { raw: rawReading, sample };
    },
  };
}

function addTable(parent: HTMLElement, title: string) {
  const table = document.createElement('table');
  table.createCaption().textContent = title;
  const body = table.createTBody();
  parent.append(table);

  return {
    /** Maakt een rij en geeft een functie terug die de drie waarden invult. */
    addRow(label: string) {
      const row = body.insertRow();
      const header = document.createElement('th');
      header.scope = 'row';
      header.textContent = label;
      row.append(header);
      const cells = [row.insertCell(), row.insertCell(), row.insertCell()];
      return (values: Values) => {
        cells.forEach((cell, i) => (cell.textContent = format(values[i])));
      };
    },
  };
}

function xyz(v: RawReading['acceleration']): Values {
  return [v?.x, v?.y, v?.z];
}

function angles(o: RawReading['orientation']): Values {
  return [o?.alpha, o?.beta, o?.gamma];
}

/** Een streepje betekent: de browser meldt deze waarde niet. */
function format(value: number | null | undefined): string {
  if (value === null || value === undefined) return '–';
  const text = value.toFixed(2);
  return text === '-0.00' ? '0.00' : text;
}
