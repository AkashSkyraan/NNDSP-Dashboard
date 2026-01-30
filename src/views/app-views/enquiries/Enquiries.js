import { Table } from "antd";
import axios from "axios";
import React, { useState, useEffect } from "react";

function Enquiries() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState([]);

  const apiUrl = "https://nndspengineers.com/backend/api/contact-list";

  const enquirydata = async () => {
    try {
      setLoading(true);
      const res = await axios.post(apiUrl);
      //   console.log("data fetched", res.data);
      setData(res.data.data);
    } catch (error) {
      //   console.log("datafetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    enquirydata();
  }, []);

  const columns = [
    {
      title: "S.No",
      //   dataIndex: "id",
      key: "id",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Date",
      dataIndex: "created_at",
      key: "created_at",
      render: (text) => {
        const date = new Date(text);
        return date.toLocaleDateString("en-GB");
        // gives dd/mm/yyyy
      },
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Mobile",
      dataIndex: "phone",
      key: "mobile",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={{ pageSize: 20 }}
      />
    </>
  );
}

export default Enquiries;
