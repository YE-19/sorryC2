// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The first birthday message (supports \n for line breaks)
  message2?: string;      // The second message before the second song
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color
  photos?: string[];      // Optional: list of photos for the memories screen
  passcode?: string;      // Optional: password protection for the gift
  songTitle?: string;     // Title of the song on the music player
  songArtist?: string;    // Artist of the song
  songCover?: string;     // Cover image for the song card
  songSrc?: string;       // Audio file path
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const giftData: Record<string, GiftData> = {

  // ----------------------------------------------------------
  // CUSTOMER: Menna & Mohamed
  // Link: yourdomain.com/gift/ayah or yourdomain.com/gift/aya
  // ----------------------------------------------------------
  aya: {
    name: "Menna",                                       // اسم مستلم الهدية
    senderName: "Mohamed",                              // التوقيع في آخر الرسالة (اختياري)
    envelopeImage: "/images/envelope-aya.png",           // صورة الظرف
    birthdayImage: "/images/birthday-aya.png",           // صورة الهدية النهائية
    accentColor: "#9ca3af",                              // اللون الرصاصي
    musicUrl: "",                                        // رابط الموسيقى هنا
    passcode: "love you",                               // الباسورد لفتح الهدية
    photos: [
      "/images/pic1.jpg",
      "/images/pic2.jpg",
      "/images/pic3.jpg",
      "/images/pic4.jpg"
    ],
    songTitle: "Our Special Song",                       // اسم الأغنية
    songArtist: "For You",                               // اسم المغنية / الفنان
    songCover: "/images/pic5.jpg",                       // صورة غلاف الأغنية
    songSrc: "/audio/song.mp3",                          // مسار ملف الأغنية
    
    // الرسالة
    message: `Hey Menna,

انا اسف بجد يروحي عن اللي حصل عارف اني بزعلك كتير وباجي عليكي بجد بس انا اسف من كل قلبي لو فضلت اعوضك العمر كلو مش هيكفي حقك عليا انت اجمل حاجه حصلت في حياتي واحلا صدفه وعمري ما تخيلت اني اكون معاك أو اكون مع واحد زيك انت اجمل بنت في الدنيا واحلا واحد في عيني بحبك من كل قلبي بحبك وبحب حبي ليكي انا اسف عن اللي حصل بجد وحقك عليا وانا ندمان وزعلان انو حاجه زي دي تطلع مني انا سامحيني يقلبي انا بحبك اوي والله بدمنك يمنه بجد مجنون بيكي بعشقك اوي يبت بحبك اوي والله بموت فيكي جدا يعني وانا اسف عن اللي حصل واعودك انو مش هيحصل تاني وحياتك عني سامحيني واعودك انو اخر مره هنتكلم في الحوار ده انت اجمل حد في نظري والله ولا حد تاني يملا عيني غيرك ينور عيني يحياتي يقلبي يحبي عمري انت بحبك منه انا اسف حقك عليا سامحيني ❤️
Forever yours,
Mohamed

Now, take a breath and listen to this special song for you... 🎵`,
  },
  ayah: {
    name: "Menna",
    senderName: "Mohamed",
    envelopeImage: "/images/envelope-aya.png",
    birthdayImage: "/images/birthday-aya.png",
    accentColor: "#9ca3af",
    musicUrl: "",
    passcode: "love you",
    photos: [
      "/images/pic1.jpg",
      "/images/pic2.jpg",
      "/images/pic3.jpg",
      "/images/pic4.jpg"
    ],
    songTitle: "Our Special Song",
    songArtist: "For You",
    songCover: "/images/pic5.jpg",
    songSrc: "/audio/song.mp3",
    message: `Hey Menna,

انا اسف بجد يروحي عن اللي حصل عارف اني بزعلك كتير وباجي عليكي بجد بس انا اسف من كل قلبي لو فضلت اعوضك العمر كلو مش هيكفي حقك عليا انت اجمل حاجه حصلت في حياتي واحلا صدفه وعمري ما تخيلت اني اكون معاك أو اكون مع واحد زيك انت اجمل بنت في الدنيا واحلا واحد في عيني بحبك من كل قلبي بحبك وبحب حبي ليكي انا اسف عن اللي حصل بجد وحقك عليا وانا ندمان وزعلان انو حاجه زي دي تطلع مني انا سامحيني يقلبي انا بحبك اوي والله بدمنك يمنه بجد مجنون بيكي بعشقك اوي يبت بحبك اوي والله بموت فيكي جدا يعني وانا اسف عن اللي حصل واعودك انو مش هيحصل تاني وحياتك عني سامحيني واعودك انو اخر مره هنتكلم في الحوار ده انت اجمل حد في نظري والله ولا حد تاني يملا عيني غيرك ينور عيني يحياتي يقلبي يحبي عمري انت بحبك منه انا اسف حقك عليا سامحيني ❤️
Forever yours,
Mohamed

Now, take a breath and listen to this special song for you... 🎵`,
  },

};

export default giftData;
