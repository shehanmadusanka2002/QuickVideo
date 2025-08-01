import React, { useEffect, useRef } from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

function App() {
  const roomID = 'my-video-room';
  const userID = String(Math.floor(Math.random() * 10000));
  const userName = 'User_' + userID;

  const appID = 1017241445;
  const serverSecret = '96da6da05f40fa5df3b6007653045a6b';

  const containerRef = useRef(null);

  useEffect(() => {
    const initMeeting = async () => {
      try {
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
          appID,
          serverSecret,
          roomID,
          userID,
          userName
        );

        const zp = ZegoUIKitPrebuilt.create(kitToken);
        await zp.joinRoom({
          container: containerRef.current,
          sharedLinks: [
            {
              name: 'Copy Link',
              url:
                window.location.origin + window.location.pathname + '?roomID=' + roomID,
            },
          ],
          scenario: {
            mode: ZegoUIKitPrebuilt.VideoConference,
          },
        });
      } catch (err) {
        console.error('ZEGOCLOUD Error:', err);
        alert('Error: ' + JSON.stringify(err));
      }
    };

    initMeeting();
  }, [userID, userName]);

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Sky Cloud Call</h1>
      <div ref={containerRef} style={{ width: '100vw', height: '90vh' }}></div>
    </div>
  );
}

export default App;
