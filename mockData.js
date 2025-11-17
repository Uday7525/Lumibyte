
const sessions = [
  { id: 'session-1', title: 'Welcome Session' },
  { id: 'session-2', title: 'Product Data Chat' }
];

const conversations = {
  'session-1': [
    { role: 'system', text: 'You are Lumibyte mock assistant.' },
    { role: 'user', text: 'Hi, show me a sample table.' },
    {
      role: 'assistant',
      text: 'Here is a small product table for demo:',
      table: {
        columns: ['Name', 'Price', 'Stock'],
        rows: [
          ['Widget A', '₹199', 34],
          ['Widget B', '₹299', 12],
          ['Widget C', '₹399', 0]
        ]
      }
    }
  ],
  'session-2': [
    { role: 'system', text: 'Product session' },
    { role: 'user', text: 'Show product pricing' },
    {
      role: 'assistant',
      text: 'Product pricing table:',
      table: {
        columns: ['SKU', 'Name', 'MRP', 'Discount'],
        rows: [
          ['P-001', 'Alpha', '₹1200', '10%'],
          ['P-002', 'Beta', '₹800', '5%']
        ]
      }
    }
  ]
};

module.exports = { sessions, conversations };
