import { Pause, PlayArrow, RestartAlt } from '@mui/icons-material';
import { Button, Stack, Tooltip, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

export default function Stopwatch({ trigger }: { trigger: number }) {
  const [elapsed, setElapsed] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const lastTrigger = useRef(trigger);

  useEffect(() => {
    if (startedAt === null) return;
    const interval = window.setInterval(() => setNow(performance.now()), 10);
    return () => window.clearInterval(interval);
  }, [startedAt]);

  useEffect(() => {
    if (lastTrigger.current === trigger) return;
    lastTrigger.current = trigger;
    if (startedAt !== null) {
      const time = performance.now();
      setElapsed(0);
      setNow(time);
      setStartedAt(time);
    }
  }, [trigger, startedAt]);

  function toggle() {
    const time = performance.now();
    if (startedAt === null) {
      setNow(time);
      setStartedAt(time);
    } else {
      setElapsed(elapsed + time - startedAt);
      setStartedAt(null);
    }
  }

  const running = startedAt !== null;
  const toggleLabel = running ? 'Pausar cronômetro' : 'Iniciar cronômetro';
  const time = elapsed + (startedAt === null ? 0 : now - startedAt);
  const display = [Math.floor(time / 60000), Math.floor(time / 1000) % 60, Math.floor(time / 10) % 100]
    .map(value => String(value).padStart(2, '0')).join(':');

  return (
    <Stack spacing={0.5} alignItems="center">
      <Typography role="timer" aria-label="Cronômetro do turno" variant="h5"
        sx={{ fontVariantNumeric: 'tabular-nums' }}>
        {display}
      </Typography>
      <Stack direction="row" spacing={1}>
        <Tooltip title={toggleLabel} arrow>
          <Button variant="contained" color={running ? 'info' : 'success'} onClick={toggle}
            aria-label={toggleLabel} sx={{ minWidth: 44, width: 44 }}>
            {running ? <Pause /> : <PlayArrow />}
          </Button>
        </Tooltip>
        <Tooltip title="Zerar cronômetro" arrow>
          <span>
            <Button variant="contained" color="warning" disabled={running} onClick={() => setElapsed(0)}
              aria-label="Zerar cronômetro" sx={{ minWidth: 44, width: 44 }}>
              <RestartAlt />
            </Button>
          </span>
        </Tooltip>
      </Stack>
    </Stack>
  );
}
