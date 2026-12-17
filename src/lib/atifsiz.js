/**
 * Blog metnindeki kaynak numaralarını ([1], [2][3]) gösterimden çıkarır (Padişah 17.12.2026).
 * Metin dosyası değişmez; kaynak eşlemesi yalnız Kılavuz'un .kaynak.md denetim dosyasında durur.
 * Yalnız noktalama, boşluk ya da başka bir numaranın ardından gelen ve bağlantı olmayan [n] ayıklanır.
 */
export const atifsiz = (metin = '') => metin.replace(/(?<=[.,;:!?)\]\s])\[\d{1,3}\](?!\()/g, '')
