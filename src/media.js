const cloudinaryVideoUrl = (asset) =>
  `https://res.cloudinary.com/a7k0scnt/video/upload/${asset}`;
const cloudinaryImageUrl = (asset) =>
  `https://res.cloudinary.com/a7k0scnt/image/upload/${asset}`;

export const videoSources = {
  hero: "https://res.cloudinary.com/ibqdhnfx/video/upload/v1797498845/VSL-01_2.mp4",
  abinaya: cloudinaryVideoUrl("v1797058197/abinaya.mp4"),
  hanan: cloudinaryVideoUrl("v1797058197/hanan.mp4"),
  swathi: cloudinaryVideoUrl("v1797057988/Swatrhi_mam_100k_remastered.mp4"),
  arun: cloudinaryVideoUrl("v1797058195/arun.mp4"),
  sakthi: cloudinaryVideoUrl(
    "v1797057980/100k_in_13_Reels_%EF%B8%8FSakthiiii_sir_you_beauty_The_Universe_gave_you_what_you_exactly_wanted.You.mp4",
  ),
  surya: cloudinaryVideoUrl("v1797058197/surya.mp4"),
};

export const imageSources = {
  abinaya: cloudinaryImageUrl("v1797058793/abinaya.jpg"),
  arunAnnadurai: cloudinaryImageUrl("v1797058793/arunannadurai.jpg"),
  chen: cloudinaryImageUrl("v1797058794/chen.jpg"),
  choiceOfSudha: cloudinaryImageUrl("v1797058794/choiceofsudha.jpg"),
  coachRakaniya: cloudinaryImageUrl("v1797058795/coach_rakaniya.jpg"),
  diadem: cloudinaryImageUrl("v1797058794/diademstore.jpg"),
  drHanan: cloudinaryImageUrl("v1797058795/dr_hanan_derm.jpg"),
  drMokanalakshmi: cloudinaryImageUrl(
    "v1797058794/dr.mokanalakshmi_derm.jpg",
  ),
  drSwati: cloudinaryImageUrl("v1797058795/dr.swati.jpg"),
  glowRosh: cloudinaryImageUrl("v1797058796/glow_rosh.jpg"),
  growWithMani: cloudinaryImageUrl("v1797058796/growwithmani.jpg"),
  iamDoctorFarmer: cloudinaryImageUrl("v1797058797/iamdoctorfarmer.jpg"),
  karupatti: cloudinaryImageUrl("v1797058797/karupatti.jpg"),
  logo: cloudinaryImageUrl("v1797059010/logo.png"),
  lokesh: cloudinaryImageUrl("v1797058798/lokesh.jpg"),
  madhuKumaresh: cloudinaryImageUrl("v1797058798/madhu_kumaresh.jpg"),
  mahalakshmi: cloudinaryImageUrl("v1797058799/mahalakshmi.jpg"),
  manimaran: cloudinaryImageUrl("v1797058799/manimaran.jpg"),
  naren: cloudinaryImageUrl("v1797058800/naren.jpg"),
  nishaa: cloudinaryImageUrl("v1797058800/nishaa.jpg"),
  nutritionist: cloudinaryImageUrl("v1797058801/nutritionist.jpg"),
  pothys: cloudinaryImageUrl("v1797058801/pothys.jpg"),
  pothysFeatured: cloudinaryImageUrl("v1797059040/pothys.jpg"),
  ram: cloudinaryImageUrl("v1797058997/ram.png"),
  ramyaja: cloudinaryImageUrl("v1797058802/ramyaja.jpg"),
  shreevarma: cloudinaryImageUrl("v1797058802/shreevarma.jpg"),
  team: cloudinaryImageUrl("v1797058803/team.jpg"),
  techWithKavitha: cloudinaryImageUrl("v1797058803/techwithkavitha.jpg"),
  varifiedva: cloudinaryImageUrl("v1797058804/varifiedva.jpg"),
};
