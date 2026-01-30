import React, { useState, useEffect } from "react";
import { Space, Table, Upload, Image, Button, Popconfirm, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function ServiceList() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const apiUrl = "https://nndspengineers.com/backend/api/service-list";

  const servicedata = async () => {
    try {
      setLoading(true)
      const res = await axios.post(apiUrl,{id:0});
      console.log("data fetched", res.data);
      setData(res.data.data);
    } catch (error) {
      console.log("datafetch error:", error);
    }finally {
    setLoading(false);         
  }
  };

  useEffect(() => {
    servicedata();
  }, []);

  const handleEdit = (val) => { navigate("/admin/app/ServicesAdd",{state:{service_info:val}}); };

  const handleDelete = async (val) => { 
    try {
       const apiUrl = "https://nndspengineers.com/backend/api/delete-service";

      const res = await axios.post(apiUrl,{id:val?.id});
      message.success("Service deleted Successfully !");
      servicedata();
    } catch (error) {
      
    }
   };


  const columns = [
    {
      title: <span style={{ whiteSpace: "nowrap" }}>Service Id</span>,
      // dataIndex: "id",
      key: "name",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Title",
      dataIndex: "service_title",
      key: "title",
      // width: 200,
    },
    {
      title: "Description",
      dataIndex: "service_description",
      key: "description",
      // width: 400,
      // render: (text) => ( <div style={{ whiteSpace: 'normal', wordBreak: 'break-word' }}> {text} </div> )
    },
    {
      title: "Image",
      key: "image",
      dataIndex: "thumbnail",
      render: (imageUrl) => (
        <>
          <Image
            width={120}
            style={{ objectFit: "contain" }}
            preview={{
              visible: previewOpen,
              onVisibleChange: (visible) => setPreviewOpen(visible),
            }}
            src={imageUrl}
          />

          <style>
            {" "}
            {` .ant-image-preview-img { max-width: 500px !important; max-height: 500px !important; object-fit: contain; } `}{" "}
          </style>
        </>
      ),
    },

    {
      title: "Edit",
      key: "action",
      render: (val) => (
        <Space size="middle">
          <Button type="primary" onClick={() => handleEdit(val)}>Edit</Button>
          <Popconfirm
        title="Delete the task"
        description="Are you sure to delete this service?"
        onConfirm={()=>handleDelete(val)}
        // onCancel={cancel}
        okText="Yes"
        cancelText="No"
      ><Button danger>Delete</Button></Popconfirm>
        </Space>
      ),
    },
  ];

  // const data = [
  //   {
  //     key: "1",
  //     name: "1",
  //     title: "Kerala State Pollution Control Board Approvals (ETP, STP, etc.)",
  //     description:
  //       "We provide complete consultancy for Kerala State Pollution Control Board approvals. Our services cover Consent to Establish, Consent to Operate, and ETP/STP approvals. We ensure proper documentation and regulatory compliance. Our team coordinates with authorities for timely clearance.",
  //     image:
  //       "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  //   {
  //     key: "2",
  //     name: "2",
  //     title: "Kerala State Pollution Control Board Approvals (ETP, STP, etc.)",
  //     description:
  //       "We provide complete consultancy for Kerala State Pollution Control Board approvals. Our services cover Consent to Establish, Consent to Operate, and ETP/STP approvals. We ensure proper documentation and regulatory compliance. Our team coordinates with authorities for timely clearance.",
  //     image:
  //       "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  //   {
  //     key: "3",
  //     name: "3",
  //     title: "Kerala State Pollution Control Board Approvals (ETP, STP, etc.)",
  //     description:
  //       "We provide complete consultancy for Kerala State Pollution Control Board approvals. Our services cover Consent to Establish, Consent to Operate, and ETP/STP approvals. We ensure proper documentation and regulatory compliance. Our team coordinates with authorities for timely clearance.",
  //     image:
  //       "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  // ];

  return (
    <>
      <Table columns={columns} dataSource={data} loading={loading}/>
    </>
  );
}

export default ServiceList;
