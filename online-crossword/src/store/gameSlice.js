import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  playerName: '',
  playerAge: '',
  difficulty: 'normal',
  usedHints: 0,
  seconds: 0,
  isFinished: false
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setPlayerData: (state, action) => {
      state.playerName = action.payload.playerName;
      state.playerAge = action.payload.playerAge;
      state.difficulty = action.payload.difficulty;
      state.usedHints = 0;
      state.seconds = 0;
      state.isFinished = false;
    },
    incrementHints: (state) => {
      state.usedHints += 1;
    },
    incrementSeconds: (state) => {
      state.seconds += 1;
    },
    finishGame: (state) => {
      state.isFinished = true;
    },
    resetGame: (state) => {
      state.usedHints = 0;
      state.seconds = 0;
      state.isFinished = false;
    }
  }
});

export const {
  setPlayerData,
  incrementHints,
  incrementSeconds,
  finishGame,
  resetGame
} = gameSlice.actions;

export default gameSlice.reducer;
