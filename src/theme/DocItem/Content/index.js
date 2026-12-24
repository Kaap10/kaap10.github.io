import React from 'react';
import Content from '@theme-original/DocItem/Content';
import SearchBar from '@theme/SearchBar';

export default function ContentWrapper(props) {
  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: '0.85rem',
          right: '1.25rem',
          zIndex: 999,
        }}
      >
        <SearchBar />
      </div>
      <Content {...props} />
    </>
  );
}
