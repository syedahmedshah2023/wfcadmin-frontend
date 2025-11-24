import {
    FETCH_FIELD_NAME_COLS_FAILURE,
    FETCH_FIELD_NAME_COLS_REQUEST,
    FETCH_FIELD_NAME_COLS_SUCCESS
} from '../actions/Types'

const initialState = {
  data: [],
  loading: false,
  error: null
};

const timeAttendanceColsReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_FIELD_NAME_COLS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_FIELD_NAME_COLS_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload
      };
    case FETCH_FIELD_NAME_COLS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default timeAttendanceColsReducer;
