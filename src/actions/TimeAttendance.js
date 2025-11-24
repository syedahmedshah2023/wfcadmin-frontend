import axios from 'axios';

import {
    FETCH_TIME_ATTENDANCE_REPORT_DATA_REQUEST,
    FETCH_TIME_ATTENDANCE_REPORT_DATA_SUCCESS,
    FETCH_TIME_ATTENDANCE_REPORT_DATA_FAILURE,
    FETCH_FIELD_NAME_COLS_REQUEST,
    FETCH_FIELD_NAME_COLS_SUCCESS,
    FETCH_FIELD_NAME_COLS_FAILURE,
    UPLOAD_CSV_FILE_FAILURE,
    UPLOAD_CSV_FILE_REQUEST,
    UPLOAD_CSV_FILE_SUCCESS
} from './Types'
// Action creators
export const fetchTAReportDataRequest = () => {
    return {
        type: FETCH_TIME_ATTENDANCE_REPORT_DATA_REQUEST
    };
};

export const fetchTAReportDataSuccess = (data) => {
    return {
        type: FETCH_TIME_ATTENDANCE_REPORT_DATA_SUCCESS,
        payload: data
    };
};

export const fetchTAReportDataFailure = (error) => {
    return {
        type: FETCH_FIELD_NAME_COLS_FAILURE,
        payload: error
    };
};

export const fetchTAFieldNameColsFailure = (error) => {
    return {
        type: FETCH_FIELD_NAME_COLS_FAILURE,
        payload: error
    };
};

export const fetchTAFieldNameColsRequest = () => {
    return {
        type: FETCH_FIELD_NAME_COLS_REQUEST
    };
};

export const fetchTAFieldNameColsSuccess = (data) => {
    return {
        type: FETCH_FIELD_NAME_COLS_SUCCESS,
        payload: data
    };
};

export const uploadTACSVFileFailure = (error) => {
    return {
        type: UPLOAD_CSV_FILE_FAILURE,
        payload: error
    };
};

export const uploadTACSVFileRequest = () => {
    return {
        type: UPLOAD_CSV_FILE_REQUEST
    };
};

export const uploadTACSVFileSuccess = (data) => {
    return {
        type: UPLOAD_CSV_FILE_SUCCESS,
        payload: data
    };
};

// Async action using Redux Thunk
export const fetchTAReportData = (params) => {
    return (dispatch) => {
      dispatch(fetchTAReportDataRequest());

      axios.get('http://20.216.27.162:8000/wfcadmin/fetch-ta-report/',{
        params
      })
        .then(response => {
          dispatch(fetchTAReportDataSuccess(response.data));
        })
        .catch(error => {
          dispatch(fetchTAReportDataFailure(error.message));
        });
    };
};

// Async action using Redux Thunk
export const fetchTADistinctColsData = (params) => {
    return (dispatch) => {
      dispatch(fetchTAFieldNameColsRequest());

      axios.post('http://20.216.27.162:8000/wfcadmin/fetch-disticnt-cols/', params)
        .then(response => {
          dispatch(fetchTAFieldNameColsSuccess(response.data));
        })
        .catch(error => {
          dispatch(fetchTAFieldNameColsFailure(error.message));
        });
    };
};

export const uploadTACSV = (formData) => {
    return (dispatch) => {
        dispatch()
        axios.post('http://20.216.27.162:8000/wfcadmin/upload-ta-report/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        })
        .then(response => {
            // Handle successful upload response if needed
            console.log('Upload successful!', response);
        })
        .catch(error => {
            // Handle upload error if needed
            console.error('Upload error:', error);
        });
    }
}