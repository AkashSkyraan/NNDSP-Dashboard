import {
  Form,
  Input,
  Upload,
  Button,
  message,
  Image,
  Radio,
  Group,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const ProjectAdd = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [fileList, setFileList] = useState([]);
  const [saving, setSaving] = useState(false);
  const project_info = useLocation().state?.project_info;

  console.log(project_info)
  
  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );

  const beforeUpload = (fileList) => {
    const isAllowed =
      fileList.type === "image/png" ||
      fileList.type === "image/jpeg" ||
      fileList.type === "image/jpg";
    if (!isAllowed) {
      message.error("You can only upload PNG/JPG/JPEG files !");
    }
    return isAllowed || Upload.LIST_IGNORE;
  };

  const handlePreview = async (file) => {
    setPreviewImage(file.url || file.thumbUrl);
    setPreviewOpen(true);
  };

  const apiUrl = "https://nndspengineers.com/backend/api/add-project";

  const onFinish = async (values) => {
  // console.log(fileList)
  if (fileList?.length === 0) {
    message.error("Upload the Project Image")
    
    return;
  }
  setSaving(true);

    const formData = new FormData(); 
    formData.append("title", values.title); 
    formData.append("status", values.project); 

    if (fileList[0]?.uid != "-1") {
       formData.append("projects", fileList[0]?.originFileObj); 
    }
    if (project_info?.id) {
      formData.append("id", project_info?.id);
    }

    try {
      // console.log(fileList,values);

      const res = await axios.post(apiUrl, formData, { 
      headers: { "Content-Type": "multipart/form-data" }, 
    }); 
      console.log("Success:", res.data);
      form.resetFields();
      setFileList([]);
      setSaving(false);
      message.success(project_info?.id ? "Project updated Successfully !" : "Project added Successfully !");
      navigate("/admin/app/projectList");
    }   
    catch (err) { console.error("Error:", err); 
    }

      //  let apiUrl = "http://192.168.100.230:5055/api/add-project";
      // title , image , status 
  };

  useEffect(()=>{
    if (project_info?.id) {
      form.setFieldsValue({
        "title":project_info?.title,
        "project":project_info?.status?.toString(),
      });

            setFileList([{
          uid: "-1",
          // name: img.filename.split("/").pop(),
          status: "done",
          url: project_info?.thumbnail,
        }]);
 
    }
  },[project_info])

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      requiredMark={false}
    >
      <Form.Item name="project" initialValue={"0"}>
        <Radio.Group
          options={[
            { value: "0", label: "Ongoing" },
            { value: "1", label: "Completed" },
          ]}
        />
      </Form.Item>
      <Form.Item
        name="title"
        label="Enter project description"
        rules={[
          {
            required: true,
            message: "Please fill this field",
          },
        ]}
      >
        <Input placeholder="Enter the description" />
      </Form.Item>
      <Form.Item
        name="Image"
        label="Upload project image"
        // rules={[
        //   {
        //     required: true,
        //     message: "Please upload the image",
        //   },
        // ]}
      >
        <Upload
          beforeUpload={beforeUpload}
          // action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
          listType="picture-card"
          fileList={fileList}
          onPreview={handlePreview}
          onChange={({ fileList }) => setFileList(fileList)}
          maxCount={1}
          
        >
          {fileList.length >= 1 ? null : uploadButton}
        </Upload>

        <Image
          style={{ display: "none" }}
          width={200}
          preview={{
            visible: previewOpen,
            onVisibleChange: (visible) => setPreviewOpen(visible),
          }}
          src={previewImage}
        />
      </Form.Item>
      <Button type="primary" loading={saving}
        // style={{ backgroundColor: "#24A0ED", color: "white" }}
        htmlType="submit"
      >
        save
      </Button>
    </Form>
  );
};

export default ProjectAdd;
