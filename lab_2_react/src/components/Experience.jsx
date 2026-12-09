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
    <section id="experience" className="rounded-xl border border-gray-300 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <h2 className="mb-3 text-xl font-semibold">Досвід</h2>
      {items.map((item) => (
        <article key={item.title} className="mb-4 flex flex-col gap-1 hover:scale-[1.01] transition-transform">
          <h3 className="font-medium">{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  );
}

export default Experience;
