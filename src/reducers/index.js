// reducers.js

import { combineReducers } from 'redux';
import timeAttendanceReducer from './TimeAttendanceReducer';
import timeAttendanceColsReducer from './TimeAttendanceDistinctColsReducer';

const rootReducer = combineReducers({
  ta: timeAttendanceReducer,
  taDistinctCols: timeAttendanceColsReducer
});

export default rootReducer;