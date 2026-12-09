const items = [
  {
    title: 'Лабораторні роботи з мереж і баз даних',
    text: 'Налаштування VLAN, маршрутизації, NAT та VPN у Cisco Packet Tracer; проєктування БД і SQL-запити в MySQL.',
  },
  {
    title: 'Веброзробка',
    text: 'HTML-розмітка, React-компоненти на Vite, серверні маршрути на Node.js.',
  },
];

function Experience() {
  return (
    <section id="experience">
      <h2>Досвід</h2>
      {items.map((item) => (
        <article key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  );
}

export default Experience;
