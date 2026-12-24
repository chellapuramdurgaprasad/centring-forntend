import { Spin } from "antd"

export const Loading = ({ content="loading" }) => {

    return (
      <div style={{height: "100vh", width: "100vw", display: "flex", alignItems: "center", justifyContent: "center"}}>
        <Spin description="Loading" size="large">
            {content}
        </Spin>
      </div>
    )
}