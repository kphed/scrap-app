import { createSlice } from '@reduxjs/toolkit';

const drawerDetails: {
  lyraFinance: {
    apps: {
      vault: {
        actions: {
          deposit: { title: string; description: string };
          redeem: { title: string; description: string };
        };
      };
    };
  };
} = {
  lyraFinance: {
    apps: {
      vault: {
        actions: {
          deposit: {
            title: 'Deposit',
            description:
              'Deposit stkLYRA or LYRA and receive wsLYRA, which boosts your APR and is instantly exchangeable for LYRA (no 14-day delay).',
          },
          redeem: {
            title: 'Redeem',
            description: 'Redeem wsLYRA for stkLYRA.',
          },
        },
      },
    },
  },
};

interface DrawerState {
  activeStep: number;
  title: string;
  description: string;
  action: string;
}

const initialState = {
  activeStep: 0,
  action: '',
  title: '',
  description: '',
};

const reducers = {
  setDrawer: (
    state: DrawerState,
    {
      payload: { project, app, action },
    }: {
      payload: {
        project: 'lyraFinance';
        app: 'vault';
        action: 'deposit' | 'redeem';
      };
    }
  ) => {
    const { title, description }: { title: string; description: string } =
      drawerDetails[project].apps[app].actions[action];

    return {
      ...state,
      action,
      title,
      description,
    };
  },
  setActiveStep: (state: DrawerState, action: { payload: number }) => ({
    ...state,
    activeStep: action.payload,
  }),
  incrementActiveStep: (state: DrawerState) => ({
    ...state,
    activeStep: state.activeStep + 1,
  }),
  decrementActiveStep: (state: DrawerState) => ({
    ...state,
    activeStep: state.activeStep && state.activeStep - 1,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'drawer',
  initialState,
  reducers,
});
