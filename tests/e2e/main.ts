import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';

interface LabProps {
  open: boolean;
  label?: string;
  width?: number;
}

interface LabEvents {
  close: (reason: string) => void;
  opened: () => void;
}

const output = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`缺少元素 ${id}`);
  return element;
};

const write = (id: string, text: string): void => {
  const element = output(id);
  element.textContent = text;
  element.dataset.state = 'ready';
};

const log: string[] = [];
let mergedEvents: Partial<LabEvents> = {};

const propsCase = (): void => {
  const own: LabProps = { open: true, label: 'own' };
  const merged = mergeSubProps<LabProps>({ open: false, label: 'sub', width: 2 }, own);
  const copy = mergeSubProps<LabProps>(undefined, own);
  write(
    'result-props',
    `${merged.open}|${merged.label}|${merged.width}|${copy !== own}|${copy.open}|${own.open}`,
  );
};

const eventsCase = (): void => {
  log.length = 0;
  const single = mergeSubEvents<LabEvents>(undefined, {
    opened: () => {
      log.push('own:opened');
    },
  });
  single.opened?.();
  const emptyOwn = mergeSubEvents<LabEvents>(
    {
      opened: () => {
        log.push('sub:opened');
      },
    },
    {},
  );
  emptyOwn.opened?.();
  mergedEvents = mergeSubEvents<LabEvents>(
    {
      close: (reason) => {
        log.push(`sub:${reason}`);
      },
    },
    {
      close: (reason) => {
        log.push(`own:${reason}`);
      },
    },
  );
  output('event-trigger').onclick = () => {
    log.length = 0;
    mergedEvents.close?.('click');
    write('result-order', log.join(','));
  };
  write('result-events', `${log.join(',')}|${Object.keys(emptyOwn).join(',')}`);
};

output('run-props').addEventListener('click', propsCase);
output('run-events').addEventListener('click', eventsCase);
