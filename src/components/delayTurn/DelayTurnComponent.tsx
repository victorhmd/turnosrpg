import { Avatar, Box, Button, Dialog, DialogContent, DialogTitle, List, ListItem, ListItemAvatar, ListItemButton, ListItemText, Tooltip } from '@mui/material';
import { useId, useRef, useState } from 'react';
import { GiDreadSkull, GiPlayerNext, GiSwordman } from 'react-icons/gi';
import { Character } from '../../types/Character';
import ToastComponent from '../shared/ToastComponent';

interface DelayTurnProps {
  charList: Character[];
  updateTurn: (character: Character) => void;
}

export default function DelayTurnComponent({ charList, updateTurn }: DelayTurnProps) {
  const [open, setOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  function openDialog() {
    if (charList.length > 0) {
      setOpen(true);
    } else {
      setShowToast(true);
      window.setTimeout(() => setShowToast(false), 500);
    }
  }

  return (
    <Box component="span" sx={{ display: 'block', minWidth: 0 }}>
      <Tooltip title="Adiar turno" arrow>
        <Button ref={triggerRef} variant="contained" color="info" aria-label="Adiar turno"
          fullWidth onClick={openDialog}>
          <GiPlayerNext size={24} aria-hidden="true" />
        </Button>
      </Tooltip>
      <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby={titleId}
        disableRestoreFocus TransitionProps={{ onExited: () => triggerRef.current?.focus() }}
        fullWidth maxWidth="xs" PaperProps={{ sx: { m: 2, width: 'calc(100% - 32px)' } }}>
        <DialogTitle id={titleId}>Irá jogar depois de quem?</DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          <List disablePadding>
            {charList.map(character => {
              const isPlayer = character.flag === 'j';
              const Icon = isPlayer ? GiSwordman : GiDreadSkull;
              return (
                <ListItem disablePadding key={character.flag + '-' + character.id}>
                  <ListItemButton sx={{ minHeight: 44 }} onClick={() => {
                    setOpen(false);
                    updateTurn(character);
                  }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: isPlayer ? 'primary.dark' : 'secondary.dark', color: '#fff' }}>
                        <Icon aria-hidden="true" size={22} />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={character.name} sx={{ minWidth: 0, overflowWrap: 'anywhere' }} />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </DialogContent>
      </Dialog>
      <ToastComponent message="O personagem atual é o último do turno!" severity="warning" open={showToast} />
    </Box>
  );
}
