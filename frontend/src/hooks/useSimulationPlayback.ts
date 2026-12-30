// SPDX-License-Identifier: MIT
import { useEffect, useMemo, useState } from 'react';
import { getSampleData } from '../api/data';
import { simulationStep } from '../api/simulation';
import type {
  SimulationApiClient,
  SimulationControllerState,
} from './simulationController';
import { SimulationPlaybackController } from './simulationController';

export type { PlaybackStatus } from './simulationController';

export interface UseSimulationPlaybackReturn extends SimulationControllerState {
  startPlayback: () => void;
  pausePlayback: () => void;
  resetPlayback: () => void;
  retryInitialization: () => void;
}

export function useSimulationPlayback(): UseSimulationPlaybackReturn {
  const apiClient: SimulationApiClient = useMemo(
    () => ({
      getSampleTotalRows: async () => {
        const res = await getSampleData(0, 5);
        return res.total_rows;
      },
      step: async (index: number) => {
        return simulationStep({ current_index: index, include_optimization: false });
      },
    }),
    []
  );

  const [controller] = useState(() =>
    new SimulationPlaybackController(apiClient, {
      stepIntervalMs: 1000,
      maxHistory: 100,
    })
  );
  const [state, setState] = useState<SimulationControllerState>(() => controller.getState());

  useEffect(() => {
    const unsubscribe = controller.subscribe((newState) => {
      setState(newState);
    });

    controller.init();

    return () => {
      unsubscribe();
      controller.destroy();
    };
  }, [controller]);

  return {
    ...state,
    startPlayback: () => controller.start(),
    pausePlayback: () => controller.pause(),
    resetPlayback: () => controller.reset(),
    retryInitialization: () => controller.init(),
  };
}
