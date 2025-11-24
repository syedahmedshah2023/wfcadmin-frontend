import {
    FETCH_TIME_ATTENDANCE_REPORT_DATA_REQUEST,
    FETCH_TIME_ATTENDANCE_REPORT_DATA_SUCCESS,
    FETCH_TIME_ATTENDANCE_REPORT_DATA_FAILURE
} from '../actions/Types'

const initialState = {
  data: [],
  loading: false,
  error: null
};

const timeAttendanceReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_TIME_ATTENDANCE_REPORT_DATA_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_TIME_ATTENDANCE_REPORT_DATA_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload
      };
    case FETCH_TIME_ATTENDANCE_REPORT_DATA_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default timeAttendanceReducer;
