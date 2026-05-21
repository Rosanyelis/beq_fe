import { Outlet, Route, Routes } from "react-router-dom";
import { Content } from "../../../_metronic/layout/components/content";
import { PageTitle } from "../../../_metronic/layout/core";
import ChatView from "../../../presentation/components/admin/chat/chat-view/ChatView";

const ChatPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path="chat"
          element={
            <>
              <PageTitle>Chat</PageTitle>
              <Content>
                <div style={{ padding: '0.5rem', marginBottom: '0' }}>
                  <ChatView />
                </div>
              </Content>
            </>
          }
        />
      </Route>
    </Routes>
  );
};

export default ChatPage;
