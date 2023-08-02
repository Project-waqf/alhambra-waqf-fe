import { Modal } from "antd";
import React from "react";
import Typography from "../Typography";
import terms from "../../data/termsAndCons";
import Button from "../Button";

const TermsAndCondition = ({ isModalOpen, handleCancel }) => {
  return (
    <Modal
      footer={false}
      title="Syarat dan Ketentuan"
      open={isModalOpen}
      onCancel={() => handleCancel()}
      centered
      width={500}
    >
      <div className="overflow-auto h-[25rem] mt-3 pr-3">
        <div>
          <Typography className="text-sm leading-6 text-justify">{terms.content}</Typography>
          <ol className="pl-4 text-sm leading-6 text-justify">
            {terms?.terms.map((item, i) => (
              <li key={i}>{item.text}</li>
            ))}
          </ol>
        </div>
        <div className="pt-3">
          <Typography className="text-sm leading-6 text-justify">{terms.content2}</Typography>
          <ol className="pl-4 text-sm leading-6 text-justify">
            {terms?.terms2.map((item, i) => (
              <li key={i}>{item.text}</li>
            ))}
          </ol>
        </div>
      </div>
      <div className="flex justify-center pt-4">
        <Button label="Kembali" color="orange" size="medium" onClick={handleCancel} />
      </div>
    </Modal>
  );
};

export default TermsAndCondition;
