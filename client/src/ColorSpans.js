import React, { useState } from 'react';

/**
 * React 面试题示例：通过状态控制元素样式
 * 
 * 题目要求：
 * - 4 个 span 元素
 * - 1 个 button 按钮
 * - 点击 button：
 *   - 第1次：第1个 span 变绿色（index 0）
 *   - 第2次：前2个 span 变绿色（index 0, 1）
 *   - 第3次：前3个 span 变绿色（index 0, 1, 2）
 *   - 第4次：4个 span 都变绿色（index 0, 1, 2, 3）
 *   - 第5次：所有 span 变红色
 * 
 * 关键点：
 * - React 不使用原生 JavaScript 直接操作 DOM
 * - 使用 useState 管理状态（点击次数）
 * - 通过状态计算每个 span 的颜色
 * - 使用 style 属性动态设置样式
 */
function ColorSpans() {
  // 状态：记录点击次数
  const [clickCount, setClickCount] = useState(0);
  
  // 4 个 span 的索引数组
  const spans = [0, 1, 2, 3];

  // 处理按钮点击
  const handleClick = () => {
    setClickCount(clickCount + 1);
  };

  // 根据点击次数和索引判断颜色
  const getSpanColor = (index) => {
    if (clickCount === 5) {
      return 'red';  // 第5次，全部变红
    } else if (clickCount > 0 && index < clickCount) {
      return 'green';  // 前 clickCount 个变绿
    } else {
      return 'gray';  // 默认颜色
    }
  };

  return (
    <div style={{ padding: '20px', marginTop: '40px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>React 状态控制样式示例</h2>
      <p style={{ color: '#666', fontSize: '14px' }}>
        点击按钮，观察 span 颜色的变化（不使用原生 JavaScript 操作 DOM）
      </p>
      
      {/* 4 个 span 元素 */}
      <div style={{ marginBottom: '20px' }}>
        {spans.map((index) => (
          <span 
            key={index}
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              margin: '5px',
              backgroundColor: getSpanColor(index),
              color: 'white',
              borderRadius: '4px',
              fontWeight: 'bold',
              minWidth: '80px',
              textAlign: 'center'
            }}
          >
            Span {index}
          </span>
        ))}
      </div>

      {/* 按钮 */}
      <button 
        onClick={handleClick}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          marginTop: '10px',
          cursor: 'pointer',
          backgroundColor: '#61dafb',
          color: 'white',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        点击我 (已点击 {clickCount} 次)
      </button>

      {/* 说明 */}
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
          <strong>说明：</strong>
          <br />
          • 第1-4次点击：前 N 个 span 变绿色
          <br />
          • 第5次点击：所有 span 变红色
          <br />
          • 使用 React 状态控制，不直接操作 DOM
        </p>
      </div>
    </div>
  );
}

export default ColorSpans;

