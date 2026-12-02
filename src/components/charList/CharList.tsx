import { Add, Delete } from '@mui/icons-material';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import { FormEvent, useId, useRef, useState } from 'react';
import { GiDreadSkull, GiSwordman } from 'react-icons/gi';
import { Character } from '../../types/Character';

interface CharListProps {
  type: 'j' | 'npc';
  list: Character[];
  updateCharList: (list: Character[]) => void;
}

export default function CharList({ type, list, updateCharList }: CharListProps) {
  const [name, setName] = useState('');
  const nextId = useRef(1);
  const fieldPrefix = useId();
  const Icon = type === 'j' ? GiSwordman : GiDreadSkull;

  function addCharacter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const characterName = name.trim();
    if (!characterName) return;

    updateCharList([
      ...list,
      { name: characterName, initiative: '', id: nextId.current++, flag: type, roundPos: 0 }
    ]);
    setName('');
  }

  return (
    <Stack spacing={2}>
      <Box component="form" onSubmit={addCharacter}
        sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center', gap: 1 }}>
        <TextField id={fieldPrefix + '-name'} label="Nome" value={name} fullWidth
          onChange={event => setName(event.target.value)} />
        <Button type="submit" variant="contained" color="info" aria-label="Adicionar personagem"
          disabled={!name.trim()} sx={{ minWidth: 44, width: 44, height: 44 }}>
          <Add />
        </Button>
      </Box>

      {list.length > 0 && (
        <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {list.map(character => (
            <Box component="li" key={character.id} sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr) 66px 44px', sm: 'minmax(0, 1fr) 80px 44px' },
              alignItems: 'center', gap: 1, minWidth: 0,
              border: 1, borderColor: 'divider', borderRadius: 1, p: 1
            }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
                <Box component="span" sx={{ display: 'flex', flexShrink: 0 }}>
                  <Icon aria-hidden="true" size={25} />
                </Box>
                <Typography sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>{character.name}</Typography>
              </Stack>
              <TextField
                id={fieldPrefix + '-initiative-' + character.id}
                label="INIT"
                size="small"
                fullWidth
                sx={{ '& .MuiInputBase-root': { minHeight: 44 } }}
                value={character.initiative.length > 2 && character.initiative.includes('.')
                  ? String(Math.round(+character.initiative))
                  : character.initiative}
                inputProps={{ maxLength: 2, 'aria-label': 'Iniciativa de ' + character.name }}
                onChange={event => updateCharList(list.map(item => item.id === character.id
                  ? { ...item, initiative: event.target.value }
                  : item))}
              />
              <Button variant="contained" color="error" aria-label={'Remover ' + character.name}
                sx={{ minWidth: 44, width: 44, height: 44 }}
                onClick={() => updateCharList(list.filter(item => item.id !== character.id))}>
                <Delete />
              </Button>
            </Box>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
