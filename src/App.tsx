import { ReactNode, useMemo, useState } from 'react';
import { Check } from '@mui/icons-material';
import { Box, Button, Container, CssBaseline, Paper, Stack, Tab, Tabs, Tooltip, Typography } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  GiArchiveResearch, GiChoppedSkull, GiDoubleDragon, GiDreadSkull, GiRuleBook,
  GiSwordClash, GiSwordman, GiSwordsEmblem, GiSwordsPower
} from 'react-icons/gi';
import CharList from './components/charList/CharList';
import DelayTurnComponent from './components/delayTurn/DelayTurnComponent';
import Stopwatch from './components/stopwatch/Stopwatch';
import { Character } from './types/Character';

type CharacterTab = 'players' | 'npcs';
type TurnTab = 'initiative' | 'combat';
type MobileTab = 'participants' | TurnTab;
type PanelName = CharacterTab | MobileTab;

const tabId = (name: PanelName) => 'tab-' + name;
const panelId = (name: PanelName) => 'panel-' + name;
const tabProps = (name: PanelName) => ({
  id: tabId(name),
  'aria-controls': panelId(name)
});
const panelTabsSx = { borderBottom: 1, borderColor: 'divider' };

function TabPanel({ name, active, children }: { name: PanelName; active: boolean; children: ReactNode }) {
  return (
    <Box role="tabpanel" id={panelId(name)} aria-labelledby={tabId(name)} hidden={!active}
      sx={{ p: { xs: 1.5, sm: 2.5 } }}>
      {children}
    </Box>
  );
}

function CharacterName({ character }: { character: Character }) {
  const Icon = character.flag === 'j' ? GiSwordman : GiDreadSkull;
  return (
    <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
      <Box component="span" sx={{ display: 'flex', flexShrink: 0 }}><Icon aria-hidden="true" size={25} /></Box>
      <Typography sx={{ overflowWrap: 'anywhere' }}>{character.name}</Typography>
    </Stack>
  );
}

function TurnCard({ title, character }: { title: string; character?: Character }) {
  return (
    <Stack spacing={1} sx={{ minWidth: 0, border: 1, borderColor: 'divider', borderRadius: 1, p: 1.5 }}>
      <Typography component="h2" variant="subtitle1" fontWeight={600}>{title}</Typography>
      {character && <CharacterName character={character} />}
    </Stack>
  );
}

export default function App() {
  const [characterTab, setCharacterTab] = useState<CharacterTab>('players');
  const [turnTab, setTurnTab] = useState<TurnTab>('initiative');
  const [showParticipants, setShowParticipants] = useState(true);
  const [listPlayer, setListPlayer] = useState<Character[]>([]);
  const [listNpc, setListNpc] = useState<Character[]>([]);
  const [charTurnList, setCharTurnList] = useState<Character[]>([]);
  const [turnCount, setTurnCount] = useState(0);
  const [roundCount, setRoundCount] = useState(0);
  const [minBattleCount, setMinBattleCount] = useState(0);
  const [secBattleCount, setSecBattleCount] = useState(0);
  const [triggerStopwatch, setTriggerStopwatch] = useState(0);


  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const theme = useMemo(
    () =>
      createTheme({
        components: {
          MuiButton: { styleOverrides: { root: { minHeight: 44 } } },
          MuiTabs: {
            styleOverrides: {
              indicator: {
                backgroundColor: '#330e62',
              }
            }
          },
          MuiTab: {
            styleOverrides: {
              root: {
                color: '#7c4dff',
                "&.Mui-selected": {
                  "color": "#fff",
                  backgroundColor: "#7c4dff",
                }
              }
            }
          },
        },
        palette: {
          primary: {
            light: '#3378af',
            main: '#01579b',
            dark: '#003c6c',
            contrastText: '#fff !important',
          },
          secondary: {
            light: '#9670ff',
            main: '#7c4dff',
            dark: '#5635b2',
            contrastText: '#fff !important',
          },
          error: {
            light: '#c54949',
            main: '#b71c1c',
            dark: '#801313',
            contrastText: '#fff !important',
          },
          warning: {
            light: '#f79845',
            main: '#f57f17',
            dark: '#ab5810',
            contrastText: '#fff !important',
          },
          info: {
            light: '#337066',
            main: '#004d40',
            dark: '#00352c',
            contrastText: '#fff !important',
          },
          success: {
            light: '#5b874b',
            main: '#33691e',
            dark: '#234915',
            contrastText: '#fff !important',
          },
          mode: prefersDarkMode ? 'dark' : 'light',
        }
      }),
    [prefersDarkMode],
  );

  function focusTurnTab(tab: TurnTab) {
    window.requestAnimationFrame(() => document.getElementById(tabId(tab))?.focus());
  }

  function finishTurn() {
    if (turnCount === charTurnList.length) {
      setTurnCount(1);
      setRoundCount(roundCount + 1);
      if (secBattleCount === 54) {
        setMinBattleCount(minBattleCount + 1);
        setSecBattleCount(0);
      } else {
        setSecBattleCount(secBattleCount + 6);
      }
    } else {
      setTurnCount(turnCount + 1);
    }
    setTriggerStopwatch(trigger => trigger + 1);
  }

  function updateActiveList(list: Character[]) {
    setCharTurnList(list.map((character, roundPos) => ({ ...character, roundPos })));

    if (roundCount > 0 && !list.some(character => character.flag === 'j')) {
      setRoundCount(0);
      setTurnTab('initiative');
      setShowParticipants(false);
      focusTurnTab('initiative');
    } else if (turnCount > list.length && list.length > 0) {
      setTurnCount(1);
    }
  }

  function setTurnList() {
    const list = [...listPlayer, ...listNpc].sort((a, b) => +b.initiative - +a.initiative);
    updateActiveList(list);
  }

  function resetBattle() {
    setRoundCount(1);
    setTurnCount(1);
    setMinBattleCount(0);
    setSecBattleCount(0);
    setTurnTab('combat');
    setShowParticipants(false);
    focusTurnTab('combat');
  }

  function removeCurrentCharacter() {
    if (turnCount === charTurnList.length) finishTurn();
    updateActiveList(charTurnList.filter((_, index) => index !== turnCount - 1));
  }

  function delayTurn(afterChar: Character) {
    const current = charTurnList[turnCount - 1];
    const next = charTurnList[afterChar.roundPos + 1];
    const adjustTie = next && Math.floor(+afterChar.initiative / +next.initiative) === 1;

    function adjustInitiative(character: Character) {
      if (character.flag === current.flag && character.id === current.id) {
        return { ...character, initiative: String(+afterChar.initiative - 0.0001) };
      }
      if (adjustTie && character.flag === afterChar.flag && character.id === afterChar.id) {
        return { ...character, initiative: String(+afterChar.initiative + 0.001) };
      }
      return character;
    }

    setListPlayer(listPlayer.map(adjustInitiative));
    setListNpc(listNpc.map(adjustInitiative));
    updateActiveList(charTurnList.map(adjustInitiative).sort((a, b) => +b.initiative - +a.initiative));
  }

  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });
  const currentCharacter = charTurnList[turnCount - 1];
  const nextCharacter = charTurnList[turnCount] ?? charTurnList[0];
  const battleTime = [minBattleCount, secBattleCount]
    .map(value => String(value).padStart(2, '0')).join(':');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container component="main" maxWidth="lg" sx={{ px: { xs: 1.5, sm: 3 }, py: { xs: 2, md: 4 } }}>
        {!isDesktop && (
          <Tabs
            value={showParticipants ? 'participants' : turnTab}
            onChange={(_, value: MobileTab) => {
              setShowParticipants(value === 'participants');
              if (value !== 'participants') setTurnTab(value);
            }}
            variant="fullWidth"
            aria-label="Etapas do combate"
            sx={{ mb: 2, '& .MuiTab-root': { minWidth: 0, px: 0.5, textTransform: 'none' } }}
          >
            <Tab icon={<GiSwordsPower size={25} aria-hidden="true" />} label="Participantes" value="participants" {...tabProps('participants')} />
            <Tab icon={<GiRuleBook size={25} aria-hidden="true" />} label="Iniciativa" value="initiative" {...tabProps('initiative')} />
            <Tab icon={<GiSwordsEmblem size={25} aria-hidden="true" />} label="Combate" value="combat" {...tabProps('combat')} disabled={roundCount < 1} />
          </Tabs>
        )}

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
          alignItems: 'start',
          gap: 3
        }}>
          <Paper
            variant="outlined"
            id={panelId('participants')}
            role={isDesktop ? 'region' : 'tabpanel'}
            aria-label={isDesktop ? 'Participantes' : undefined}
            aria-labelledby={isDesktop ? undefined : tabId('participants')}
            hidden={!isDesktop && !showParticipants}
            sx={{ minWidth: 0 }}
          >
            <Tabs
              value={characterTab}
              onChange={(_, value: CharacterTab) => setCharacterTab(value)}
              variant="fullWidth"
              aria-label="Categorias de participantes"
              sx={panelTabsSx}
            >
              <Tab icon={<GiSwordsPower size={25} aria-hidden="true" />} iconPosition="start" label="Jogadores" value="players" {...tabProps('players')} />
              <Tab icon={<GiDoubleDragon size={25} aria-hidden="true" />} iconPosition="start" label="NPCs" value="npcs" {...tabProps('npcs')} />
            </Tabs>
            <TabPanel name="players" active={characterTab === 'players'}>
              <CharList type="j" list={listPlayer} updateCharList={setListPlayer} />
            </TabPanel>
            <TabPanel name="npcs" active={characterTab === 'npcs'}>
              <CharList type="npc" list={listNpc} updateCharList={setListNpc} />
            </TabPanel>
          </Paper>

          <Paper variant="outlined" hidden={!isDesktop && showParticipants} sx={{ minWidth: 0 }}>
            {isDesktop && (
              <Tabs
                value={turnTab}
                onChange={(_, value: TurnTab) => {
                  setTurnTab(value);
                  setShowParticipants(false);
                }}
                variant="fullWidth"
                aria-label="Gerenciamento de turnos"
                sx={panelTabsSx}
              >
                <Tab icon={<GiRuleBook size={25} aria-hidden="true" />} iconPosition="start" label="Iniciativa" value="initiative" {...tabProps('initiative')} />
                <Tab icon={<GiSwordsEmblem size={25} aria-hidden="true" />} iconPosition="start" label="Combate" value="combat" {...tabProps('combat')} disabled={roundCount < 1} />
              </Tabs>
            )}
            <TabPanel name="initiative" active={turnTab === 'initiative'}>
              <Box sx={{
                display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1.5,
                '& .MuiButton-root': { px: 1 }
              }}>
                <Button variant="contained" endIcon={<GiArchiveResearch />} onClick={setTurnList}>Atualizar</Button>
                <Button variant="contained" color="success" endIcon={<GiSwordClash />} onClick={resetBattle} disabled={!charTurnList.length}>
                  {roundCount > 0 ? 'Recomeçar' : 'Iniciar'}
                </Button>
              </Box>

              {charTurnList.length > 0 && (
                <Stack component="ol" spacing={1} sx={{ listStyle: 'none', p: 0, mb: 0, mt: 2 }}>
                  {charTurnList.map(char => (
                    <Box component="li" key={char.flag + '-' + char.id} sx={{
                      display: 'grid',
                      gridTemplateColumns: 'auto minmax(0, 1fr) auto',
                      alignItems: 'center', gap: 1, p: 1,
                      border: 1, borderColor: 'divider', borderRadius: 1
                    }}>
                      <Typography>{char.roundPos + 1}.</Typography>
                      <CharacterName character={char} />
                      <Typography variant="body2"><strong>INIT</strong> {Math.round(+char.initiative)}</Typography>
                    </Box>
                  ))}
                </Stack>
              )}
            </TabPanel>

            <TabPanel name="combat" active={turnTab === 'combat' && roundCount > 0}>
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <Typography><strong>Rodada</strong> {roundCount}</Typography>
                  <Typography><strong>Tempo de combate</strong> {battleTime}</Typography>
                </Box>
                <Stopwatch trigger={triggerStopwatch} />
                <Box sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                  gap: 1.5
                }}>
                  <TurnCard title="Turno atual" character={currentCharacter} />
                  <TurnCard title="Próximo turno" character={nextCharacter} />
                </Box>
                <Box sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 1.5,
                  '& > span': { display: 'block', minWidth: 0 },
                  '& .MuiButton-root': { width: '100%', minWidth: 0 }
                }} role="group" aria-label="Ações do turno">
                  <Tooltip title="Finalizar turno" arrow>
                    <span>
                      <Button variant="contained" color="success" aria-label="Finalizar turno"
                        onClick={finishTurn} disabled={!currentCharacter}>
                        <Check />
                      </Button>
                    </span>
                  </Tooltip>
                  <DelayTurnComponent
                    charList={charTurnList.slice(turnCount)}
                    updateTurn={delayTurn}
                  />
                  <Tooltip title="Registrar morte" arrow>
                    <span>
                      <Button variant="contained" color="error" aria-label="Registrar morte"
                        onClick={removeCurrentCharacter} disabled={!currentCharacter}>
                        <GiChoppedSkull size={24} aria-hidden="true" />
                      </Button>
                    </span>
                  </Tooltip>
                </Box>
              </Stack>
            </TabPanel>
          </Paper>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

