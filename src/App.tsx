import React, { useState } from 'react';
import { UserSearch } from './components/UserSearch';
import { UserDetail } from './components/UserDetail';

function App() {
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  return (
    <div>
      <UserSearch onSelectUser={setSelectedUser} />
      {selectedUser && (
        <UserDetail login={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}

export default App;
