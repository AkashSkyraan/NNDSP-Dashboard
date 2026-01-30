import React, { useState, useEffect } from "react";
import { Space, Table, Upload, Image, Tag, Button, message, Popconfirm } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProjectList = () => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const apiUrl = "https://nndspengineers.com/backend/api/project-list";

  const projectdata = async () => {
    try {
       setLoading(true)
      const res = await axios.post(apiUrl);
      console.log("data fetched", res.data);
      setData(res.data.data);
    } catch (error) {
      console.log("datafetch error:", error);
    } finally {
    setLoading(false);         
  }
  };

  useEffect(() => {
    projectdata();
  }, []);

  const navigate = useNavigate();

  const handleEdit = (val) => { navigate("/admin/app/projectAdd",{state:{project_info:val}}); };

    const handleDelete = async (val) => { 
    try {
       const apiUrl = "https://nndspengineers.com/backend/api/delete-project";

      const res = await axios.post(apiUrl,{id:val?.id});
      message.success("Project deleted Successfully !");
      projectdata();
    } catch (error) {
      
    }
   };

  const columns = [
    {
      title: <span style={{ whiteSpace: "nowrap" }}>Project Id</span>,
      // dataIndex: "id",
      key: "name",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Image",
      key: "image",
      dataIndex: "thumbnail",
      render: (_,imageUrl) => (
        <>
          <Image
            width={120}
            style={{ objectFit: "contain" }}
            preview={{
              visible: previewOpen,
              onVisibleChange: (visible) => setPreviewOpen(visible),
            }}
            src={imageUrl?.thumbnail}
          />

          <style>
            {" "}
            {` .ant-image-preview-img { max-width: 500px !important; max-height: 500px !important; object-fit: contain; } `}{" "}
          </style>
        </>
      ),
    },
    {
      title: "Status  ",
      dataIndex: "status",
      key: "status",
      render: (value) => {
        if (value === 0) return <Tag color="blue">Ongoing</Tag>;
        if (value === 1) return <Tag color="green">Completed</Tag>;
        return "Unknown";
      },
    },
    {
      title: "Edit",
      key: "action",
      render: (value) => (
        <Space size="middle">
          <Button type="primary" onClick={() => handleEdit(value)}>Edit</Button>
          <Popconfirm
        title="Delete the task"
        description="Are you sure to delete this project?"
        onConfirm={()=>handleDelete(value)}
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
  //     title:
  //       "National highway 66 Access Permission for Laying OFC from  National Highway Authority of India from Thalapady to Kazhakuttam  608 KM length",
  //     image:
  //       "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  //   {
  //     key: "2",
  //     name: "2",
  //     title:
  //       "Worth of 1.12 Cr for earth work projects in Kollam for construction of NH66 projects",
  //     image:
  //       "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  //   {
  //     key: "3",
  //     name: "3",
  //     title:
  //       "National highway 66 Access Permission for Laying OFC from  National Highway Authority of India from Thalapady to Kazhakuttam  608 KM length",
  //     image:
  //       "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
  //   },
  // ];

  return (
    <>
      <Table columns={columns} dataSource={data} loading={loading} />
    </>
  );
};

export default ProjectList;
