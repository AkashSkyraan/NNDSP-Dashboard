import { Form, Input, Upload, Image, message, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const ServiceAdd = () => {
  const [form] = Form.useForm();

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [saving, setSaving] = useState(false);
  const service_info = useLocation().state?.service_info;
  const navigate = useNavigate();
  console.log(service_info);
  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const [fileList1, setFileList1] = useState([]);
  const [fileList2, setFileList2] = useState([]);

  //   const handleChange = ({ fileList: newFileList }) => setFileList(newFileList);
  //   const handleChange2 = ({ otherList: newOtherList }) =>
  //     setOtherList(newOtherList);

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
  };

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
      message.error("You can only upload PNG/JPG/JPEG files!");
    }
    return isAllowed || Upload.LIST_IGNORE;
  };

  const apiUrl = "https://nndspengineers.com/backend/api/add-service";

  const onFinish = async (values) => {
    console.log(fileList1, fileList2);

   
    if (fileList1?.length === 0) {
      message.error("Upload the Service Image");

      return;
    }
    if (fileList2?.length < 2) {
      message.error("Upload two other Images");

      return;
    }
    setSaving(true);
    let keep_ids = []
    const formData = new FormData();
    formData.append("service_title", values.title);
    formData.append("service_description", values.description);

    if (fileList1[0]?.uid != "-1") {
      formData.append("services", fileList1[0]?.originFileObj);
    }
    for (const row of fileList2) {
      if (!row?.uid?.startsWith("existing")) {
        formData.append("otherimages", row?.originFileObj);
      } else{
keep_ids.push(row?.oldId)
      }
    }
    if (service_info?.id) {
      formData.append("id", service_info?.id);
      formData.append("keep_ids", keep_ids?.toString());
    }

    try {
      // console.log(fileList,values);

      const res = await axios.post(apiUrl, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("Success:", res.data);
      form.resetFields();
      setSaving(false);

      message.success(
        service_info?.id
          ? "Service updated Successfully !"
          : "Service added Successfully !",
      );
      navigate("/admin/app/ServicesList");
    } catch (err) {
      console.error("Error:", err);
    }
  };

    const servicedata = async () => {
    try {
        const apiUrl = "https://nndspengineers.com/backend/api/service-list";
      const res = await axios.post(apiUrl,{id:service_info?.id});
      let singleService = res.data?.data;
      if (singleService?.length > 0) {
         form.setFieldsValue({
        title: singleService[0]?.service_title,
        description: singleService[0]?.service_description,
      });

      setFileList1([
        {
          uid: "-1",
          // name: img.filename.split("/").pop(),
          status: "done",
          url: singleService[0]?.thumbnail,
        },
      ]);
      let otherImages = [];

      singleService[0]?.other_images?.forEach((ele)=>{
        otherImages.push({
           uid: `existing-${ele.id}`,
          // name: img.filename.split("/").pop(),
          status: "done",
          url: ele?.filename,
          oldId:ele?.id
        })
      });

      setFileList2(otherImages)
      }


    } catch (error) {
      console.log("datafetch error:", error);
    }
  };

  useEffect(() => {
    if (service_info?.id) {
      servicedata();
     
    }
  }, [service_info]);

  return (
    <Form
      form={form}
      layout="vertical"
      requiredMark={false}
      onFinish={onFinish}
    >
      <Form.Item
        name="title"
        label="Enter service title"
        rules={[
          {
            required: true,
            message: "Please fill this field",
          },
        ]}
      >
        <Input placeholder="Enter the title" />
      </Form.Item>
      <Form.Item
        name="description"
        label="Enter service description"
        rules={[
          {
            required: true,
            message: "Please fill this field",
          },
        ]}
      >
        <Input placeholder="Enter description" />
      </Form.Item>

      <div className="flex gap-x-10 text-center self-center">
        <Form.Item
          name="thumbnailImage"
          label="Upload Thumbnail Image"
          // rules={[
          //   {
          //     required: true,
          //     message: "Please upload the Image",
          //   },
          // ]}
        >
          <Upload
            beforeUpload={beforeUpload}
            action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
            listType="picture-card"
            fileList={fileList1}
            onPreview={handlePreview}
            onChange={({ fileList }) => setFileList1(fileList)}
            maxCount={1}
            accept=".png,.jpg,.jpeg"
          >
            {fileList1.length >= 1 ? null : uploadButton}
          </Upload>

          <Image
            style={{ display: "none" }}
            preview={{
              visible: previewOpen,
              onVisibleChange: (visible) => setPreviewOpen(visible),
            }}
            src={previewImage}
          />

          <style>
            {" "}
            {` .ant-image-preview-img { max-width: 500px !important; max-height: 500px !important; object-fit: contain; } `}{" "}
          </style>
        </Form.Item>
        <Form.Item
          name="otherImage"
          label="Upload Other Images"
          // rules={[
          //   {
          //     required: true,
          //     message: "Please upload the Image",
          //   },
          // ]}
        >
          <Upload
            action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
            listType="picture-card"
            fileList={fileList2}
            onPreview={handlePreview}
            onChange={({ fileList }) => setFileList2(fileList)}
            maxCount={2}
            accept=".png,.jpg,.jpeg"
          >
            {fileList2.length >= 2 ? null : uploadButton}
          </Upload>

          <Image
            style={{ display: "none" }}
            preview={{
              visible: previewOpen,
              onVisibleChange: (visible) => setPreviewOpen(visible),
            }}
            src={previewImage}
          />
        </Form.Item>
      </div>

      <Button type="primary" loading={saving} htmlType="submit">
        save
      </Button>
    </Form>
  );
};

export default ServiceAdd;
