import Hero from "@/app/components/Hero";
import SkillCard from "@/app/components/SkillCard";
import Kartu from "@/app/components/Kartu";


const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const hobi = [
    "Menggambar",
    "Melukis",
    "Membuat kue",
];

const citacita = [
    "Menuntaskan Kelas Industri UBIG sampai Semester 4",
    "Magang di perusahaan teknologi",
    "Bekerja sebagai Web Developer",
];

const jadwal = [
{hari: "Senin", waktu: "19.00 - 20.00", kegiatan: "Membaca ulang modul"},
{hari: "Selasa", waktu: "18.00 - 20.00", kegiatan: "Mengerjakan tugas praktik"},
{hari: "Kamis", waktu: "19.30 - 20.30", kegiatan: "Merekam video dan menulis laporan"},
];

export default function Home() {
   return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Aprillia Efla Susmita"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di
Kelas Industri UBIG."
        />

        <Kartu judul="Tentang Saya">
          <p className= "leading-7 text-gray-700">
        Saya tinggal di Malang dan senang mencoba hal baru di dunia teknologi. 
Saya ingin bisa membuat website yang bermanfaat untuk sekolah dan UMKM di sekitar rumah."
        </p>
        </Kartu>

      <div className="grid gap-6 md:grid-cols-2">
      <Kartu judul="Hobi" >
        <ul className="list-disc pl-5 space-y-2 pl-6 text-gray-700"> 
          {hobi.map((item) => (
            <li key={item}>{item}</li> 
            ))} 
            </ul>
            </Kartu>

      <Kartu judul="Cita-cita">
          <ol className="list-decimal pl-5 space-y-2 text-gray-700">
            {citacita.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Kartu>
        </div>

      
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold textutama">Keahlian</h2>
        <div className="grid gap-4 md:grid-cols-3">
        {skills.map((skill) => (
          <SkillCard key={skill.nama} nama={skill.nama}
level={skill.level} />
         ))}
         </div>
       </section>

<Kartu judul="Jadwal Belajar">
  <div className="overflow-x-auto">
    <table className="w-full border-collapse text-left">
     <caption className="mb-2 text-left font-semibold">
      Jadwal belajar mandiri setiap minggu
    </caption>
    <thead>
      <tr>
        <th className="border border-gray-300 bg-utama px-3 py-2 text-white">
          Hari
        </th>
        <th className="border border-gray-300 bg-utama px-3 py-2 text-white">
          Waktu
        </th>
        <th className="border border-gray-300 bg-utama px-3 py-2 text-white">
          Kegiatan
        </th>
      </tr>
    </thead>
  <tbody>
    {jadwal.map((item) => (
      <tr key={item.hari}>
        <td className="border border-gray-300 px-3 py-2">
          {item.hari}
          </td>
          <td className="border border-gray-300 px-3 ру-2">
            {item.waktu}
            </td>
            <td className="border border-gray-300 px-3 ру-2">
            {item.kegiatan}
            </td>
          </tr>
    ))};
          </tbody>
        </table>
      </div> 
    </Kartu>
</main>

);
}
