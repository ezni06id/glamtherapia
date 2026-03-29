
export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <title>Glamtherapia</title>
      </head>
      <body style={{ margin: 0, fontFamily: 'Arial', background: '#fff0f6' }}>
        {children}
      </body>
    </html>
  );
}
