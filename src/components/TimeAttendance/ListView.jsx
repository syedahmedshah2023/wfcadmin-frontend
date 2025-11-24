import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space, Table, Divider, List, DatePicker } from 'antd';
import React, { useRef, useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { fetchTAReportData, fetchTADistinctColsData } from '../../actions/TimeAttendance';
import Highlighter from 'react-highlight-words';


const ListView = ({ data, taDistinctCols, loading, error, fetchData, fetchDistinctCols }) => {
  const { RangePicker } = DatePicker
  const [keywrgs, setKeywrgs] = useState({
    pageNumber: 1,
    recordsPerPage: 1000
  })
  const [searchText, setSearchText] = useState('');
  const [reportDate, setReportDate] = useState({});
  const [searchedColumn, setSearchedColumn] = useState('');
  const [searchValues, setSearchValues] = useState([])
  const searchInput = useRef(null);
  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    if(confirm !== null)
        confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };
  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText('');
    setKeywrgs({
      pageNumber: 1,
      recordsPerPage: 1000
    })
    fetchData({
      pageNumber: 1,
      recordsPerPage: 1000
    })
  };
  const getColsData = (column) => {
    let cols = []
    taDistinctCols[0]?.data.forEach(el => {
        if(el.name.toLowerCase() == column.toLowerCase()) {
            cols = el.data
        } else {
            return []
        }
    });
    return cols;
  }

  const filterProps = (page=1, pageSize=1000, searchedColumn, searchText) => {
    keywrgs.pageNumber = page
    keywrgs.recordsPerPage = pageSize

    if(searchedColumn.toLowerCase() === 'company') {
        keywrgs.company = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'employee_id') {
        keywrgs.employeeId = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'employee_name') {
        keywrgs.employeeName = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'report_date' && !reportDate.hasOwnProperty('reportDateFrom')) {
        keywrgs.reportDate = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'division') {
      keywrgs.division = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'function') {
      keywrgs.function = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'department') {
      keywrgs.department = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'section') {
      keywrgs.section = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'leave_type') {
      keywrgs.leaveType = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'leave_status') {
      keywrgs.leaveStatus = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'travel_type') {
      keywrgs.travelType = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'wfh_status') {
      keywrgs.wfhStatus = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'shift_name') {
      keywrgs.shiftName = `${searchText}`
    } else if(searchedColumn.toLowerCase() === 'report_date' && reportDate.hasOwnProperty('reportDateFrom')) {
      keywrgs.reportDateFrom = reportDate.reportDateFrom
      keywrgs.reportDateTo = reportDate.reportDateTo
    }

    console.log('>>>>>>>>KEYS', keywrgs)

    setKeywrgs(keywrgs)
  }

  const filterData = (dataIndex, value) => {
    // keywrgs = new URLSearchParams(keywrgs);
    filterProps(1, 1000, dataIndex, value)
    fetchData(keywrgs);
  }

  const setDateRange = (dates, dateStrings) => {
    console.log('>>>date', dates)
    console.log('>>>date', dateStrings)
    setReportDate({
      reportDateFrom: dateStrings[0],
      reportDateTo: dateStrings[1]
    })
  }

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
      <div
        style={{
          padding: 8,
        }}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{
            marginBottom: 8,
            display: 'block',
          }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => filterData(dataIndex, selectedKeys)}
            icon={<SearchOutlined />}
            size="small"
            style={{
              width: 90,
            }}
          >
            Search
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{
              width: 90,
            }}
          >
            Reset
          </Button>
          {/* <Button
            type="link"
            size="small"
            onClick={() => {
              confirm({
                closeDropdown: false,
              });
              setSearchText(selectedKeys[0]);
              setSearchedColumn(dataIndex);
            }}
          >
            Filter
          </Button> */}
          <Button
            type="link"
            size="small"
            onClick={() => {
              close();
            }}
          >
            close
          </Button>
        </Space>
        {/* List Render Will Be Here For Department, Function, Section */}
        <Divider orientation="left"></Divider>
        {
          dataIndex.toLowerCase() == 'report_date' ?
          <>
            <RangePicker onChange={(dates, dateStrings) => setDateRange(dates, dateStrings)} />
          </> : ''
        }
        {
          dataIndex.toLowerCase() == 'company' || dataIndex.toLowerCase() == 'division' ||
          dataIndex.toLowerCase() == 'section' || dataIndex.toLowerCase() == 'department' ?
          <>
          <List
            size="small"
            bordered
            dataSource={getColsData(dataIndex)}
            renderItem={(item) => <List.Item onClick={() => {
                setSelectedKeys([item])
                // handleSearch(selectedKeys, confirm, dataIndex)
                filterProps(1, 1000, dataIndex, item)
                fetchData(keywrgs)
            }}>{item}</List.Item>}
            style={{ height: "300px", overflow: "hidden", overflowY: "scroll" }}
            />
          </> : ''
        }
        
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined
        style={{
          color: filtered ? '#1677ff' : undefined,
        }}
      />
    ),
    onFilter: (value, record) =>
      {
        record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
      },
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{
            backgroundColor: '#ffc069',
            padding: 0,
          }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ''}
        />
      ) : (
        text
      ),
  });

  const columns = [
    {
      title: 'Report Date',
      dataIndex: 'Report_Date',
      width: 200,
      key: 'Report_Date',
      ...getColumnSearchProps('Report_Date'),
      fixed: "left"
    },
    {
      title: 'Day of the Week',
      dataIndex: 'Day_of_the_Week',
      width: 200,
      key: 'Day_of_the_Week',
      ...getColumnSearchProps('Day_of_the_Week'),
    },
    {
      title: 'Company',
      dataIndex: 'Company',
      width: 200,
      key: 'Company',
      ...getColumnSearchProps('Company'),
      sorter: (a, b) => a.Company.length - b.Company.length,
      sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Division',
        dataIndex: 'Division',
        width: 200,
        key: 'Division',
        ...getColumnSearchProps('Division'),
        sorter: (a, b) => a.Division.length - b.Division.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Employee ID',
        dataIndex: 'Employee_ID',
        width: 200,
        key: 'Employee_ID',
        ...getColumnSearchProps('Employee_ID'),
        sorter: (a, b) => a.Employee_ID.length - b.Employee_ID.length,
        sortDirections: ['descend', 'ascend']
    },
    {
        title: 'Employee Name',
        dataIndex: 'Employee_Name',
        width: 200,
        key: 'Employee_Name',
        ...getColumnSearchProps('Employee_Name'),
        sorter: (a, b) => a.Employee_Name.length - b.Employee_Name.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Email ID',
        dataIndex: 'Email_ID',
        width: 200,
        key: 'Email_ID',
        ...getColumnSearchProps('Email_ID'),
        sorter: (a, b) => a.Email_ID.length - b.Email_ID.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Designation',
        dataIndex: 'Designation',
        width: 200,
        key: 'Designation',
        ...getColumnSearchProps('Designation'),
        sorter: (a, b) => a.Designation.length - b.Designation.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Punch In',
        dataIndex: 'Punch_In',
        width: 200,
        key: 'Punch_In',
        ...getColumnSearchProps('Punch_In'),
        sorter: (a, b) => a.Punch_In.length - b.Punch_In.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Punch Out',
        dataIndex: 'Punch_Out',
        width: 200,
        key: 'Punch_Out',
        ...getColumnSearchProps('Punch_Out'),
        sorter: (a, b) => a.Punch_Out.length - b.Punch_Out.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Actual Duration',
        dataIndex: 'Actual_Duration',
        width: 200,
        key: 'Actual_Duration',
        ...getColumnSearchProps('Actual_Duration'),
        sorter: (a, b) => a.Actual_Duration.length - b.Actual_Duration.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Expected Duration',
        dataIndex: 'Expected_Duration',
        width: 200,
        key: 'Expected_Duration',
        ...getColumnSearchProps('Expected_Duration'),
        sorter: (a, b) => a.Expected_Duration.length - b.Expected_Duration.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Temp Expected Duration',
        dataIndex: 'Temp_Expected_Duration',
        width: 200,
        key: 'Temp_Expected_Duration',
        ...getColumnSearchProps('Temp_Expected_Duration'),
        sorter: (a, b) => a.Temp_Expected_Duration.length - b.Temp_Expected_Duration.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Start Location Name',
        dataIndex: 'Start_Location_Name',
        width: 200,
        key: 'Start_Location_Name',
        ...getColumnSearchProps('Start_Location_Name'),
        sorter: (a, b) => a.Start_Location_Name.length - b.Start_Location_Name.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'DIL',
        dataIndex: 'DIL',
        width: 200,
        key: 'DIL',
        ...getColumnSearchProps('DIL'),
        sorter: (a, b) => a.DIL.length - b.DIL.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Is Force Ended',
        dataIndex: 'Is_Force_Ended',
        width: 200,
        key: 'Is_Force_Ended',
        ...getColumnSearchProps('Is_Force_Ended'),
        sorter: (a, b) => a.Is_Force_Ended.length - b.Is_Force_Ended.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Method',
        dataIndex: 'Method',
        width: 200,
        key: 'Method',
        ...getColumnSearchProps('Method'),
        sorter: (a, b) => a.Method.length - b.Method.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'End Location Name',
        dataIndex: 'End_Location_Name',
        width: 200,
        key: 'End_Location_Name',
        ...getColumnSearchProps('End_Location_Name'),
        sorter: (a, b) => a.End_Location_Name.length - b.End_Location_Name.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Remarks',
        dataIndex: 'Remarks',
        width: 200,
        key: 'Remarks',
        ...getColumnSearchProps('Remarks'),
        sorter: (a, b) => a.Remarks.length - b.Remarks.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Correction Reason',
        dataIndex: 'Correction_Reason',
        width: 200,
        key: 'Correction_Reason',
        ...getColumnSearchProps('Correction_Reason'),
        sorter: (a, b) => a.Correction_Reason.length - b.Correction_Reason.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Correction Time Start',
        dataIndex: 'Correction_Time_Start',
        width: 200,
        key: 'Correction_Time_Start',
        ...getColumnSearchProps('Correction_Time_Start'),
        sorter: (a, b) => a.Correction_Time_Start.length - b.Correction_Time_Start.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Correction Time End',
        dataIndex: 'Correction_Time_End',
        width: 200,
        key: 'Correction_Time_End',
        ...getColumnSearchProps('Correction_Time_End'),
        sorter: (a, b) => a.Correction_Time_End.length - b.Correction_Time_End.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Correction Comment',
        dataIndex: 'Correction_Comment',
        width: 200,
        key: 'Correction_Comment',
        ...getColumnSearchProps('Correction_Comment'),
        sorter: (a, b) => a.Correction_Comment.length - b.Correction_Comment.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Leave Type',
        dataIndex: 'Leave_Type',
        width: 200,
        key: 'Leave_Type',
        ...getColumnSearchProps('Leave_Type'),
        sorter: (a, b) => a.Leave_Type.length - b.Leave_Type.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Leave Status',
        dataIndex: 'Leave_Status',
        width: 200,
        key: 'Leave_Status',
        ...getColumnSearchProps('Leave_Status'),
        sorter: (a, b) => a.Leave_Status.length - b.Leave_Status.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Exceptions Expected Duration',
        dataIndex: 'Exceptions_Expected_Duration',
        width: 200,
        key: 'Exceptions_Expected_Duration',
        ...getColumnSearchProps('Exceptions_Expected_Duration'),
        sorter: (a, b) => a.Exceptions_Expected_Duration.length - b.Exceptions_Expected_Duration.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Travel Type',
        dataIndex: 'Travel_Type',
        width: 200,
        key: 'Travel_Type',
        ...getColumnSearchProps('Travel_Type'),
        sorter: (a, b) => a.Travel_Type.length - b.Travel_Type.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Business Travel Status',
        dataIndex: 'Business_Travel_Status',
        width: 200,
        key: 'Business_Travel_Status',
        ...getColumnSearchProps('Business_Travel_Status'),
        sorter: (a, b) => a.Business_Travel_Status.length - b.Business_Travel_Status.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'WFH Status',
        dataIndex: 'WFH_Status',
        width: 200,
        key: 'WFH_Status',
        ...getColumnSearchProps('WFH_Status'),
        sorter: (a, b) => a.WFH_Status.length - b.WFH_Status.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Department',
        dataIndex: 'Department',
        width: 200,
        key: 'Department',
        ...getColumnSearchProps('Department'),
        sorter: (a, b) => a.Department.length - b.Department.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Function',
        dataIndex: 'Function',
        width: 200,
        key: 'Function',
        ...getColumnSearchProps('Function'),
        sorter: (a, b) => a.Function.length - b.Function.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Section',
        dataIndex: 'Section',
        width: 200,
        key: 'Section',
        ...getColumnSearchProps('Section'),
        sorter: (a, b) => a.Section.length - b.Section.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Shift Type',
        dataIndex: 'Shift_Type',
        width: 200,
        key: 'Shift_Type',
        ...getColumnSearchProps('Shift_Type'),
        sorter: (a, b) => a.Shift_Type.length - b.Shift_Type.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Shift Sub Type',
        dataIndex: 'Shift_SubType',
        width: 200,
        key: 'Shift_SubType',
        ...getColumnSearchProps('Shift_SubType'),
        sorter: (a, b) => a.Shift_SubType.length - b.Shift_SubType.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Sub Section',
        dataIndex: 'Sub_Section',
        width: 200,
        key: 'Sub_Section',
        ...getColumnSearchProps('Sub_Section'),
        sorter: (a, b) => a.Sub_Section.length - b.Sub_Section.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'uuid',
        dataIndex: 'uuid',
        width: 200,
        key: 'uuid',
        ...getColumnSearchProps('uuid'),
        sorter: (a, b) => a.uuid.length - b.uuid.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Shift Id',
        dataIndex: 'Shift_Id',
        width: 200,
        key: 'Shift_Id',
        ...getColumnSearchProps('Shift_Id'),
        sorter: (a, b) => a.Shift_Id.length - b.Shift_Id.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Shift Date',
        dataIndex: 'Shift_Date',
        width: 200,
        key: 'Shift_Date',
        ...getColumnSearchProps('Shift_Date'),
        sorter: (a, b) => a.Shift_Date.length - b.Shift_Date.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Shift Name',
        dataIndex: 'Shift_Name',
        width: 200,
        key: 'Shift_Name',
        ...getColumnSearchProps('Shift_Name'),
        sorter: (a, b) => a.Shift_Name.length - b.Shift_Name.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Employee Shift Type',
        dataIndex: 'Employee_Shift_Type',
        width: 200,
        key: 'Employee_Shift_Type',
        ...getColumnSearchProps('Employee_Shift_Type'),
        sorter: (a, b) => a.Employee_Shift_Type.length - b.Employee_Shift_Type.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Employee Shift SubType',
        dataIndex: 'Employee_Shift_SubType',
        width: 200,
        key: 'Employee_Shift_SubType',
        ...getColumnSearchProps('Employee_Shift_SubType'),
        sorter: (a, b) => a.Employee_Shift_SubType.length - b.Employee_Shift_SubType.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Shift From',
        dataIndex: 'Shift_From',
        width: 200,
        key: 'Shift_From',
        ...getColumnSearchProps('Shift_From'),
        sorter: (a, b) => a.Shift_From.length - b.Shift_From.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Shift To',
        dataIndex: 'Shift_To',
        width: 200,
        key: 'Shift_To',
        ...getColumnSearchProps('Shift_To'),
        sorter: (a, b) => a.Shift_To.length - b.Shift_To.length,
        sortDirections: ['descend', 'ascend'],
    },
    {
        title: 'Modified Date',
        dataIndex: 'Modified_Date',
        width: 200,
        key: 'Modified_Date',
        ...getColumnSearchProps('Modified_Date'),
        sorter: (a, b) => a.Modified_Date.length - b.Modified_Date.length,
        sortDirections: ['descend', 'ascend'],
    },
  ];

  useEffect(() => {
    fetchData(keywrgs);
    fetchDistinctCols({
        fieldNames: JSON.stringify(['Company', 'Division', 'Function', 'Department', 'Section'])
    })
  }, []);

  const getNextPageData = (page, pageSize) => {
    console.log('>>>>>>>>Called', keywrgs)
    keywrgs.pageNumber = page
    keywrgs.recordsPerPage = pageSize
    filterProps(page, pageSize, searchedColumn, searchText)
    fetchData(keywrgs);
  }

  //if (loading) {
    return <Table columns={columns} loading={loading} dataSource={data[0]?.timeAttendanceReport} scroll={{x:800, y: 800}} pagination={{current:data[0]?.pageNumber, defaultCurrent: 1, defaultPageSize: 1000, pageSize:data[0]?.recordsPerPage, total:data[0]?.totalRecords, onChange: getNextPageData}} />;
//   } else if (error) {
//     return <p>Error: {error}</p>;
//   } else {
//     return <Table columns={columns} dataSource={data[0]?.timeAttendanceReport} scroll={{x:800, y: 800}} pagination={{current:data[0]?.pageNumber, defaultPageSize:data[0]?.recordsPerPage, total:data[0]?.totalRecords, onChange: getNextPageData}} />;
//   }
  
};

const mapStateToProps = (state) => {
    console.log('DATA===>', state)
    return {
      data: state.ta.data,
      taDistinctCols: state.taDistinctCols.data,
      loading: state.ta.loading,
      error: state.ta.error
    };
  };
  
const mapDispatchToProps = (dispatch) => {
    return {
        fetchData: (params) => dispatch(fetchTAReportData(params)),
        fetchDistinctCols: (params) => dispatch(fetchTADistinctColsData(params))
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(ListView);