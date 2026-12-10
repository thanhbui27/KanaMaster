export type BookPoint = { title: string; explanation: string; example: string; translation: string };
export type BookLesson = { id: number; title: string; reference: string; firstPage: number; grammar: BookPoint[] };
const lesson = (id: number, title: string, reference: string, text: string): BookLesson => ({
  id, title, reference, firstPage: 29 + (id - 1) * 6,
  grammar: text.trim().split("\n").map(line => {
    const [title, explanation, example, translation] = line.split("|").map(s => s.trim());
    return { title, explanation, example, translation };
  }),
});

// Study explanations and new examples, indexed against the supplied book's contents.
// Exact wording, all vocabulary, translations, tables and footnotes remain in page images.
export const bookLessons: BookLesson[] = [
  lesson(1, "Giới thiệu bản thân", "Nước, người và ngôn ngữ", `
N₁ は N₂ です|は đánh dấu chủ đề, đọc là wa. です kết thúc câu danh từ một cách lịch sự.|わたしは学生です。|Tôi là sinh viên.
N₁ は N₂ じゃ（では）ありません|Phủ định của です. ではありません trang trọng hơn じゃありません; は vẫn đọc wa.|わたしは先生じゃありません。|Tôi không phải giáo viên.
N₁ は N₂ ですか|Thêm か để hỏi, giữ nguyên trật tự câu. Câu hỏi có từ nghi vấn không trả lời chỉ bằng はい／いいえ.|あの人はだれですか。|Người kia là ai?
N も|Thay は bằng も khi chủ đề khác cũng có cùng đặc điểm.|妹も学生です。|Em gái tôi cũng là sinh viên.
N₁ の N₂|N₁ bổ nghĩa cho N₂, ở bài này chỉ tổ chức hoặc đơn vị trực thuộc.|わたしはABCの社員です。|Tôi là nhân viên công ty ABC.
～さん|Gắn sau tên người khác để thể hiện lịch sự; không gắn sau tên mình. Có thể gọi người nghe bằng tên + さん.|田中さんは日本人です。|Anh/chị Tanaka là người Nhật.
`),
  lesson(2, "Đồ vật và sở hữu", "Họ: cách gọi tên người Nhật", `
これ／それ／あれ|Đại từ chỉ vật: gần người nói / gần người nghe / xa cả hai. Dùng độc lập như danh từ.|これは本です。|Đây là sách.
このN／そのN／あのN|Từ chỉ định phải đi cùng danh từ phía sau.|このかばんはわたしのです。|Chiếc cặp này là của tôi.
そうです|Xác nhận nội dung câu hỏi về sự vật. Phủ nhận bằng そうじゃありません hoặc ちがいます.|これは辞書ですか。はい、そうです。|Đây là từ điển phải không? Vâng, đúng vậy.
～か、～か|Câu hỏi lựa chọn: trả lời phương án đúng, không chỉ trả lời はい／いいえ.|これは本ですか、ノートですか。|Đây là sách hay vở?
N₁ の N₂|Chỉ nội dung, lĩnh vực hoặc người sở hữu. Hỏi sở hữu bằng だれの.|これは日本語の本です。|Đây là sách tiếng Nhật.
の thay danh từ|Khi danh từ đã rõ, có thể lược danh từ sau の; không thay danh từ chỉ người theo cách này.|この傘はわたしのです。|Chiếc ô này là của tôi.
お～|Tiền tố thể hiện lịch sự, ví dụ お土産. Không phải danh từ nào cũng thêm お được.|これはお土産です。|Đây là quà lưu niệm.
そうですか|Biểu thị đã tiếp nhận thông tin mới; giọng thường hạ xuống, khác câu hỏi xác nhận lên giọng.|そうですか。ありがとうございます。|Vậy à. Cảm ơn anh/chị.
`),
  lesson(3, "Địa điểm và mua sắm", "Cửa hàng bách hóa", `
ここ／そこ／あそこ／こちら／そちら／あちら|Ba vị trí gần người nói / người nghe / xa cả hai. こちら… là cách nói lịch sự, cũng chỉ phương hướng.|受付はこちらです。|Quầy tiếp tân ở phía này.
N は địa điểm です|Nêu vị trí của người, vật hoặc địa điểm.|食堂は二階です。|Nhà ăn ở tầng hai.
どこ／どちら|Hỏi địa điểm; どちら lịch sự hơn và còn hỏi tên trường, công ty, quốc gia trực thuộc.|会社はどちらですか。|Anh/chị làm ở công ty nào?
N₁ の N₂|Chỉ nơi sản xuất hoặc công ty làm ra sản phẩm. Hỏi bằng どこのN.|これは日本の時計です。|Đây là đồng hồ của Nhật.
Hệ thống こ／そ／あ／ど|Vật: これ…どれ; bổ nghĩa: この…どの; nơi chốn: ここ…どこ; phương hướng/lịch sự: こちら…どちら.|トイレはどこですか。|Nhà vệ sinh ở đâu?
お～|Lịch sự với điều thuộc về người nghe: お国、お名前. Không thêm vào thông tin của mình một cách máy móc.|お国はどちらですか。|Anh/chị đến từ nước nào?
`),
  lesson(4, "Giờ giấc và sinh hoạt", "Điện thoại và thư tín", `
今 ～時～分です|Nói giờ bằng 時 và 分, chú ý biến âm: よじ、しちじ、くじ、いっぷん、さんぷん.|今、九時半です。|Bây giờ là chín giờ rưỡi.
Vます／ません／ました／ませんでした|Bốn dạng lịch sự: hiện tại/tương lai khẳng định, phủ định; quá khứ khẳng định, phủ định.|きのう勉強しませんでした。|Hôm qua tôi không học.
Thời điểm に V|Dùng に với mốc giờ/ngày cụ thể. Không dùng với きょう、あした、毎日; thứ trong tuần có thể có hoặc không có に.|六時に起きます。|Tôi dậy lúc sáu giờ.
N₁ から N₂ まで|から chỉ điểm đầu, まで chỉ điểm cuối, dùng cho thời gian và địa điểm; có thể dùng riêng từng từ.|九時から五時まで働きます。|Tôi làm việc từ chín giờ đến năm giờ.
N₁ と N₂|Liệt kê hai danh từ ngang hàng.|休みは土曜日と日曜日です。|Ngày nghỉ là thứ Bảy và Chủ nhật.
～ね|Tìm sự đồng tình hoặc xác nhận điều người nói cho là người nghe biết; thể hiện cảm xúc chung.|大変ですね。|Vất vả nhỉ.
`),
  lesson(5, "Đi lại", "Ngày nghỉ quốc gia", `
Địa điểm へ 行きます／来ます／帰ります|へ chỉ hướng đến và đọc là e. 行く đi khỏi điểm nhìn, 来る đến điểm nhìn, 帰る trở về.|学校へ行きます。|Tôi đi đến trường.
どこ（へ）も 行きません|Từ nghi vấn + も + phủ định diễn tả không có đối tượng nào; へ có thể lược trong mẫu này.|日曜日、どこへも行きません。|Chủ nhật tôi không đi đâu cả.
Phương tiện で 行きます|で chỉ phương tiện đi lại. Đi bộ dùng 歩いて, không nói 歩いてで.|電車で会社へ行きます。|Tôi đi làm bằng tàu điện.
Người／động vật と V|と chỉ người hoặc con vật cùng hành động. Một mình dùng 一人で, không dùng 一人と.|友達と京都へ行きます。|Tôi đi Kyoto cùng bạn.
いつ|Hỏi khi nào, không gắn に sau いつ. Chú ý ngày 1 ついたち, ngày 20 はつか.|いつ日本へ来ましたか。|Anh/chị đến Nhật khi nào?
～よ|Thông báo, nhấn mạnh thông tin mà người nói cho rằng người nghe chưa biết.|この電車は京都へ行きますよ。|Tàu này đi Kyoto đấy.
そうですね|Đồng tình với nhận xét của người nghe; khác そうですか tiếp nhận thông tin mới.|いい天気ですね。そうですね。|Trời đẹp nhỉ. Đúng vậy nhỉ.
`),
  lesson(6, "Hoạt động hằng ngày và lời mời", "Thức ăn", `
N を V|を chỉ tân ngữ trực tiếp của ngoại động từ, đọc là o.|パンを食べます。|Tôi ăn bánh mì.
N を します|Dùng します với thể thao, trò chơi, công việc hoặc hoạt động.|テニスをします。|Tôi chơi quần vợt.
何をしますか|Hỏi làm gì; có thể giới hạn thời gian trong câu.|日曜日、何をしますか。|Chủ nhật anh/chị làm gì?
なん và なに|なん thường đứng trước です và âm đầu d/t/n; なに đứng trước を. Cách đọc phụ thuộc cả cụm từ.|これは何ですか。何を食べますか。|Đây là gì? Anh/chị ăn gì?
Địa điểm で V|で chỉ nơi diễn ra hành động, phân biệt に chỉ nơi tồn tại.|図書館で勉強します。|Tôi học ở thư viện.
Vませんか|Lời mời lịch sự cùng làm việc gì.|いっしょに映画を見ませんか。|Cùng xem phim nhé?
Vましょう|Đề nghị cùng làm hoặc đồng ý với lời mời.|少し休みましょう。|Chúng ta nghỉ một chút nhé.
～か|Thể hiện đã hiểu hoặc chấp nhận thông tin; ngữ điệu khác câu hỏi.|そうですか。じゃ、また。|Vậy à. Hẹn gặp lại.
`),
  lesson(7, "Công cụ và cho nhận", "Gia đình", `
Công cụ／phương tiện で V|で chỉ công cụ hoặc ngôn ngữ dùng thực hiện hành động.|はしでごはんを食べます。|Tôi ăn cơm bằng đũa.
「Từ／câu」は ～語で何ですか|Hỏi cách nói bằng một ngôn ngữ; mẫu này hỏi từ tương đương, không hỏi bản chất sự vật.|「ありがとう」は英語で何ですか。|“Arigatō” nói bằng tiếng Anh là gì?
Người に N を あげます|Người cho là chủ thể; に chỉ người nhận. Cũng dùng với 貸します、教えます…|友達に本をあげました。|Tôi đã tặng bạn một cuốn sách.
Người に／から N を もらいます|Người nhận là chủ thể. に／から chỉ nguồn nhận; tổ chức thường dùng から.|先生に本をもらいました。|Tôi được thầy/cô cho sách.
もう Vました|もう hỏi/nói việc đã xong. Chưa làm trả lời いいえ、まだです, không diễn đạt thành việc chưa xảy ra trong quá khứ.|もう昼ごはんを食べましたか。|Anh/chị đã ăn trưa chưa?
Tỉnh lược trợ từ|Trong hội thoại có thể bỏ trợ từ khi quan hệ nghĩa rõ. Phải nắm mẫu đầy đủ trước khi lược.|コーヒー、飲みますか。|Anh/chị uống cà phê không?
`),
  lesson(8, "Miêu tả bằng tính từ", "Màu và vị", `
Hai nhóm tính từ|Tính từ い và な có cách chia khác nhau. きれい、嫌い là tính từ な dù tận cùng bằng âm い.|この町は静かです。|Thị trấn này yên tĩnh.
N は Aい／Aな です|Khẳng định: 高いです／静かです. Phủ định: 高くないです／静かじゃありません; いい → よくない.|この本は高くないです。|Cuốn sách này không đắt.
Aい N／Aな N|Tính từ い giữ い; tính từ な thêm な khi đứng trước danh từ.|静かな町です。|Đó là một thị trấn yên tĩnh.
～が、～|Nối hai mệnh đề tương phản: nhưng. Mỗi vế có thể có chủ đề riêng.|この店は小さいですが、便利です。|Cửa hàng này nhỏ nhưng tiện lợi.
とても／あまり|とても đi với khẳng định, nghĩa rất; あまり thường đi với phủ định, nghĩa không…lắm.|この料理はあまり辛くないです。|Món này không cay lắm.
N は どうですか|Hỏi nhận xét, cảm tưởng về đối tượng.|日本の生活はどうですか。|Cuộc sống ở Nhật thế nào?
N₁ は どんな N₂ ですか|どんな đứng trước danh từ, hỏi tính chất hoặc loại.|京都はどんな町ですか。|Kyoto là thành phố như thế nào?
そうですね|Đồng tình hoặc dành thời gian suy nghĩ trước khi trả lời; xét ngữ cảnh và ngữ điệu.|そうですね。おもしろいです。|Để xem nào. Thú vị đấy.
`),
  lesson(9, "Sở thích, khả năng và lý do", "Âm nhạc, thể thao và điện ảnh", `
N が あります／わかります／好き・嫌い・上手・下手です|Đối tượng của sở hữu, hiểu, thích/ghét, giỏi/kém đi với が trong các mẫu này.|日本語が少しわかります。|Tôi hiểu một chút tiếng Nhật.
どんな N|Hỏi loại đối tượng trong sở thích hoặc khả năng.|どんな音楽が好きですか。|Anh/chị thích loại nhạc nào?
よく／だいたい／たくさん／少し／あまり／全然|Chỉ mức độ hoặc số lượng. あまり và 全然 đi với phủ định trong mẫu cơ bản.|英語が全然わかりません。|Tôi hoàn toàn không hiểu tiếng Anh.
～から、～|Vế trước から nêu lý do, vế sau là kết quả. Có thể trả lời chỉ bằng lý do + からです.|時間がありませんから、行きません。|Vì không có thời gian nên tôi không đi.
どうして|Hỏi tại sao, thường đáp bằng ～からです.|どうして行きませんか。忙しいですから。|Tại sao không đi? Vì tôi bận.
`),
  lesson(10, "Sự tồn tại và vị trí", "Trong nhà", `
N が あります／います|あります cho vật, cây cối; います cho người, động vật có khả năng tự di chuyển.|庭に猫がいます。|Có con mèo trong vườn.
Địa điểm に N が あります／います|Giới thiệu người hoặc vật tồn tại ở một nơi. に chỉ nơi tồn tại.|机の上に本があります。|Có sách trên bàn.
N は địa điểm に あります／います|Nêu vị trí của đối tượng đã biết hoặc đã trở thành chủ đề.|銀行は駅の前にあります。|Ngân hàng ở trước nhà ga.
N の từ chỉ vị trí|上、下、前、後ろ、中、外、隣、近く、間 là danh từ vị trí, nối với đối tượng bằng の.|かばんは椅子の下にあります。|Chiếc cặp ở dưới ghế.
N₁ や N₂|Liệt kê đại diện, không bao quát hết. Có thể thêm など sau mục cuối.|机の上に本やノートがあります。|Trên bàn có sách, vở và những thứ khác.
「Từ／cụm từ」ですか|Nhắc lại điều cần xác nhận trong hội thoại, như tên cửa hàng hoặc địa điểm.|アジアストアですか。駅の隣です。|Cửa hàng Asia à? Nó ở cạnh nhà ga.
`),
  lesson(11, "Số lượng và tần suất", "Thực đơn", `
Cách đếm số lượng|Chọn đúng trợ số từ: つ、個、人、枚、台… Nhớ 一人ひとり、二人ふたり và các biến âm.|りんごを三つ買いました。|Tôi đã mua ba quả táo.
Cách dùng số lượng từ|Số lượng thường đứng sau danh từ + trợ từ và trước động từ. Hỏi bằng いくつ／何 + trợ số từ; hỏi độ dài bằng どのくらい.|切手を五枚ください。|Cho tôi năm con tem.
Khoảng thời gian に ～回 V|に chỉ đơn vị tính tần suất; không thêm に vào khoảng kéo dài đơn thuần.|一週間に三回運動します。|Tôi tập thể dục ba lần một tuần.
Số lượng／N だけ|だけ giới hạn phạm vi: chỉ, chỉ có. Trong mẫu cơ bản vẫn dùng câu khẳng định.|学生が一人だけいます。|Chỉ có một sinh viên.
`),
  lesson(12, "Quá khứ và so sánh", "Lễ hội và địa danh", `
Thì và khẳng định/phủ định của N・Aな|Hiện tại: です／じゃありません. Quá khứ: でした／じゃありませんでした.|きのうは休みでした。|Hôm qua là ngày nghỉ.
Thì và khẳng định/phủ định của Aい|Quá khứ: bỏ い thêm かったです; phủ định quá khứ: ～くなかったです. いい → よかった／よくなかった.|きのうは寒かったです。|Hôm qua trời lạnh.
N₁ は N₂ より Aです|より đánh dấu chuẩn so sánh: N₁ có tính chất hơn N₂.|電車はバスより速いです。|Tàu điện nhanh hơn xe buýt.
N₁ と N₂ と どちらが Aですか|So sánh hai lựa chọn; trả lời N のほうが Aです. Không dùng どれ cho hai lựa chọn trong mẫu này.|猫と犬とどちらが好きですか。|Anh/chị thích mèo hay chó hơn?
N［の中］で ～が いちばん Aですか|Chọn đối tượng đứng đầu trong một phạm vi. Dùng 何／どこ／だれ／いつ tùy loại đối tượng.|一年でいつがいちばん暑いですか。|Trong năm khi nào nóng nhất?
A の: thay danh từ|Danh từ đã rõ có thể thay bằng の sau tính từ; tính từ な vẫn cần な.|この赤いのをください。|Cho tôi cái màu đỏ này.
`),
  lesson(13, "Mong muốn và mục đích", "Trong khu phố", `
N が 欲しいです|Diễn tả mong muốn có vật của mình; hỏi mong muốn người nghe. Không tự khẳng định trực tiếp mong muốn của người thứ ba.|新しいパソコンが欲しいです。|Tôi muốn có máy tính mới.
V bỏ ます + たいです|Muốn làm gì; chia như tính từ い. Đối tượng có thể dùng を hoặc が. Không dùng để mời người khác.|水を飲みたいです。|Tôi muốn uống nước.
Địa điểm へ V bỏ ます／N に 行きます|に chỉ mục đích di chuyển; động từ dùng thân ます, danh từ là hoạt động như 買い物.|公園へ散歩に行きます。|Tôi đi công viên để đi dạo.
どこか／何か|Chỉ nơi nào đó, thứ gì đó, không phải câu hỏi. を／へ có thể lược trong một số mẫu.|何か食べたいです。|Tôi muốn ăn thứ gì đó.
ご～|Tiền tố lịch sự trong những từ đã định hình, như ご注文. Cần học theo từ.|ご注文は何ですか。|Anh/chị gọi món gì?
`),
  lesson(14, "Thể て và yêu cầu", "Ga", `
Các nhóm động từ|Nhóm I biến đổi hàng âm; nhóm II bỏ ます; nhóm III gồm します、来ます và từ ghép với します. Có ngoại lệ nhóm II như 起きます.|起きます・食べますはグループIIです。|Okimasu và tabemasu thuộc nhóm II.
Thể て|Nhóm I: い/ち/り→って, み/び/に→んで, き→いて, ぎ→いで, し→して; 行きます→行って. Nhóm II: bỏ ます+て; III: して／来て.|書きます→書いて、読みます→読んで。|Viết → kaite; đọc → yonde.
Vて ください|Yêu cầu, hướng dẫn người nghe làm gì một cách lịch sự.|名前を書いてください。|Hãy viết tên.
Vて います|Diễn tả hành động đang diễn ra ở thời điểm nói; các nghĩa trạng thái học tiếp ở bài 15.|今、本を読んでいます。|Bây giờ tôi đang đọc sách.
V bỏ ます + ましょうか|Ngỏ ý làm giúp người nghe; khác ましょう rủ cùng làm.|荷物を持ちましょうか。|Để tôi mang hành lý giúp nhé?
N が V|が đánh dấu chủ thể của hiện tượng đang được quan sát, ví dụ mưa rơi.|雨が降っています。|Trời đang mưa.
すみませんが|Mở lời nhờ vả hoặc nêu yêu cầu nhẹ nhàng; が có tác dụng dẫn nhập.|すみませんが、窓を開けてください。|Xin lỗi, hãy mở cửa sổ giúp tôi.
`),
  lesson(15, "Cho phép, cấm và trạng thái", "Nghề nghiệp", `
Vても いいですか|Xin phép. Cho phép: いいですよ／どうぞ; từ chối có thể nói すみません、ちょっと… thay vì trả lời quá trực tiếp.|ここで写真を撮ってもいいですか。|Tôi chụp ảnh ở đây được không?
Vては いけません|Cấm làm gì; thường dùng trong quy định hoặc với người ở vai trên nói với vai dưới.|ここでたばこを吸ってはいけません。|Không được hút thuốc ở đây.
Vて います: trạng thái và việc lâu dài|Kết quả còn duy trì: 結婚しています、知っています. Nghề nghiệp, thói quen lâu dài cũng dùng thể này. Phủ định 知っています là 知りません.|大阪に住んでいます。|Tôi đang sống ở Osaka.
N に V|に có thể chỉ nơi đến/nơi gắn với hành động, phân biệt với で chỉ nơi thực hiện hành động.|ここに座ってもいいですか。|Tôi ngồi vào chỗ này được không?
N₁ に N₂ を V|に chỉ nơi tiếp nhận hoặc nơi đặt, を chỉ vật được tác động.|ここに名前を書いてください。|Hãy viết tên vào đây.
`),
  lesson(16, "Nối câu và trình tự", "Cách sử dụng máy rút tiền tự động", `
Nối hai câu trở lên|Động từ nối bằng て; Aい bỏ い thêm くて; Aな và N thêm で. Thì và mức độ lịch sự nằm ở vị ngữ cuối.|朝ごはんを食べて、学校へ行きます。|Tôi ăn sáng rồi đi học.
V₁てから、V₂|Nhấn mạnh V₂ xảy ra sau khi V₁ hoàn tất. Vế sau quyết định thì cả câu.|宿題をしてから、寝ます。|Tôi làm bài xong rồi mới ngủ.
N₁ は N₂ が Aです|N₁ là chủ đề, N₂ là bộ phận/đặc điểm được miêu tả.|この町は道が広いです。|Thị trấn này đường rộng.
N を V: rời khỏi|を đánh dấu điểm rời khỏi với 出ます、降ります… khác tân ngữ của ngoại động từ.|次の駅で電車を降ります。|Tôi xuống tàu ở ga tiếp theo.
どうやって|Hỏi phương pháp hoặc trình tự thực hiện.|この機械はどうやって使いますか。|Dùng chiếc máy này như thế nào?
どれ／どのN|どれ dùng độc lập; どの phải có danh từ phía sau. Chọn từ ba đối tượng trở lên.|田中さんはどの人ですか。|Anh/chị Tanaka là người nào?
`),
  lesson(17, "Thể ない, nghĩa vụ và hạn chót", "Cơ thể và các loại bệnh", `
Thể ない|Nhóm I chuyển hàng い sang あ+ない, い→わない; II bỏ ます+ない; III しない／来ない（こない）. あります→ない.|買います→買わない、来ます→来ない。|Mua → kawanai; đến → konai.
Vないで ください|Yêu cầu không làm gì, dùng nguyên thể ない + でください.|ここに車を止めないでください。|Xin đừng đỗ xe ở đây.
Vなければ なりません|Bắt buộc phải làm; bỏ ない rồi thêm なければなりません. Không phải phủ định về nghĩa.|薬を飲まなければなりません。|Tôi phải uống thuốc.
Vなくても いいです|Không cần làm; bỏ ない thêm なくてもいいです. Khác với bị cấm.|あした来なくてもいいです。|Ngày mai không cần đến.
Chủ đề hóa tân ngữ|Đưa tân ngữ lên làm chủ đề bằng は; không giữ を ngay trước は.|この本は持って帰ってください。|Cuốn sách này thì hãy mang về.
Thời gian までに V|Hạn chót phải hoàn thành trước hoặc đúng mốc. まで diễn tả kéo dài đến mốc đó.|金曜日までに送ってください。|Hãy gửi chậm nhất vào thứ Sáu.
`),
  lesson(18, "Thể từ điển và khả năng", "Động tác", `
Thể nguyên dạng／từ điển|Nhóm I hàng い→う; II bỏ ます+る; III する／来る（くる）. Xác định nhóm trước khi đổi.|読みます→読む、食べます→食べる。|Đọc → yomu; ăn → taberu.
N／Vること が できます|Diễn tả khả năng hoặc điều kiện cho phép. こと danh từ hóa một hành động.|日本語を読むことができます。|Tôi có thể đọc tiếng Nhật.
趣味は N／Vること です|Nêu sở thích; hành động phải được danh từ hóa bằng こと.|趣味は写真を撮ることです。|Sở thích của tôi là chụp ảnh.
Vる／Nの／khoảng thời gian まえに|Trước khi làm gì; động từ trước まえに luôn ở thể từ điển, kể cả khi câu chính ở quá khứ.|寝るまえに、本を読みます。|Trước khi ngủ, tôi đọc sách.
なかなか|Trong mẫu phủ định: mãi/khó mà làm được, không dễ xảy ra.|バスがなかなか来ません。|Mãi xe buýt vẫn chưa đến.
ぜひ|Nhấn mạnh mong muốn, lời mời hoặc đề nghị: nhất định, rất mong.|ぜひ遊びに来てください。|Nhất định hãy đến chơi nhé.
`),
  lesson(19, "Kinh nghiệm và thay đổi", "Văn hóa truyền thống và giải trí", `
Thể た|Quy tắc giống thể て, thay て→た và で→だ. Ngoại lệ 行きます→行った.|泳ぎます→泳いだ。|Bơi → oyoida.
Vた ことが あります|Nêu kinh nghiệm đã từng làm, khác việc xảy ra một lần ở thời gian xác định. Phủ định: ことがありません.|京都へ行ったことがあります。|Tôi đã từng đến Kyoto.
Vたり、Vたり します|Liệt kê vài hoạt động đại diện; không bắt buộc đúng thứ tự xảy ra. Chia thì ở します cuối câu.|休みの日は本を読んだり、散歩したりします。|Ngày nghỉ tôi đọc sách, đi dạo và làm những việc khác.
Aい→く／Aな→に／Nに なります|Diễn tả sự biến đổi trạng thái. いい→よくなります.|日本語が上手になりました。|Tiếng Nhật của tôi đã khá hơn.
`),
  lesson(20, "Thể lịch sự và thông thường", "Cách xưng hô", `
Thể lịch sự và thể thông thường|Động từ dùng từ điển/ない/た/なかった; Aい bỏ です; Aな và N dùng だ／じゃない／だった／じゃなかった.|あした学校へ行く。|Ngày mai tôi đi học.
Phân biệt phạm vi sử dụng|Lịch sự với người chưa thân, người trên; thông thường với bạn thân, gia đình và trong cấu trúc ngữ pháp. Không tùy tiện đổi cách nói theo tuổi.|先生には丁寧に話します。|Tôi nói lịch sự với thầy/cô.
Hội thoại dùng thể thông thường|Câu hỏi thường bỏ か và lên giọng; だ thường lược trong câu hỏi N/Aな. Có thể lược trợ từ, dùng うん／ううん; が có dạng hội thoại けど.|あした、暇？うん、暇。|Ngày mai rảnh không? Ừ, rảnh.
`),
  lesson(21, "Suy nghĩ, trích dẫn và phỏng đoán", "Chức danh", `
Thể thông thường と 思います|Nêu suy nghĩ hoặc phỏng đoán. と đánh dấu nội dung, N/Aな khẳng định hiện tại giữ だ.|あしたは雨だと思います。|Tôi nghĩ ngày mai trời mưa.
「Câu」／thể thông thường と 言います|Trích dẫn trực tiếp giữ nguyên lời nói; gián tiếp dùng thể thông thường. Người nghe lời nói đi với に.|友達は来ないと言いました。|Bạn tôi đã nói là không đến.
Thể thông thường でしょう？|Tìm sự xác nhận/đồng tình. Với N/Aな khẳng định hiện tại, bỏ だ trước でしょう.|あしたは休みでしょう？|Ngày mai được nghỉ phải không?
Địa điểm で N が あります|で chỉ nơi diễn ra sự kiện; khác に trong câu tồn tại vật/người.|学校でお祭りがあります。|Ở trường có lễ hội.
N tình huống で|で chỉ dịp hoặc tình huống xảy ra hoạt động.|会議で意見を言いました。|Tôi đã phát biểu ý kiến trong cuộc họp.
N でも V|Nêu một ví dụ nhẹ nhàng khi đề nghị, không giới hạn lựa chọn chỉ ở N.|お茶でも飲みませんか。|Uống trà hay gì đó nhé?
Vないと…|Cách nói hội thoại lược phần sau của nghĩa vụ: phải…; ngữ cảnh ngụ ý điều không hay nếu không làm.|もう帰らないと。|Tôi phải về rồi.
`),
  lesson(22, "Bổ nghĩa danh từ", "Quần áo", `
Mệnh đề bổ nghĩa cho N|Mệnh đề đứng trước danh từ, động từ ở thể thông thường; chủ ngữ trong mệnh đề dùng が. N/Aな dùng の／な khi trực tiếp bổ nghĩa.|これは母が作った料理です。|Đây là món ăn mẹ tôi làm.
Vる 時間／約束／用事|Danh từ chỉ thời gian, lời hẹn hoặc việc cần làm được bổ nghĩa trực tiếp bằng hành động.|本を読む時間がありません。|Tôi không có thời gian đọc sách.
V bỏ ます + ましょうか|Đề nghị cùng làm một việc khi gắn với tình huống hội thoại; xét ngữ điệu để phân biệt ngỏ ý làm giúp.|いっしょに部屋を探しましょうか。|Chúng ta cùng tìm phòng nhé?
`),
  lesson(23, "Khi nào và điều kiện tự nhiên", "Đường sá và giao thông", `
Vる／Vない／Aい／Aな／Nの とき|Mệnh đề thời gian đứng trước とき, な và の không được bỏ. Thì mệnh đề chính quyết định thời điểm cả câu.|道がわからないとき、聞きます。|Khi không biết đường, tôi hỏi.
Vる とき／Vた とき|Vる diễn tả hành động chưa hoàn tất ở mốc xét; Vた là đã hoàn tất. Không chỉ là phân biệt hiện tại và quá khứ.|日本へ行くとき、かばんを買いました。|Khi sắp đi Nhật, tôi đã mua cặp.
Vる と、～|Điều kiện dẫn đến kết quả tự nhiên hoặc lặp lại. Không dùng vế sau để ra lệnh, mời hay nêu ý định chủ động.|このボタンを押すと、ドアが開きます。|Ấn nút này thì cửa mở.
N が A|が đánh dấu chủ thể của trạng thái/tính chất khi miêu tả cảnh hoặc hiện tượng.|音が小さいです。|Âm thanh nhỏ.
Địa điểm を V di chuyển|を chỉ nơi đi qua hoặc rời đi với 渡ります、歩きます、出ます…|橋を渡ってください。|Hãy đi qua cầu.
`),
  lesson(24, "Cho nhận đồ vật và sự giúp đỡ", "Tập quán tặng quà", `
くれます|Người khác cho mình hoặc người thuộc nhóm mình; chủ thể là người cho. Phân biệt あげます có hướng cho ra ngoài.|友達がわたしに花をくれました。|Bạn đã tặng hoa cho tôi.
Vて あげます／もらいます／くれます|あげる: làm giúp người khác; もらう: chủ thể nhận sự giúp đỡ; くれる: người khác làm giúp mình. Tránh dùng あげます trực tiếp với bề trên khi dễ mang nghĩa ban ơn.|友達に日本語を教えてもらいました。|Tôi đã được bạn dạy tiếng Nhật cho.
N₁ は N₂ が V|は nêu chủ đề; が đánh dấu người thực hiện hành động khi giới thiệu hoặc trả lời ai làm việc đó.|この料理は父が作りました。|Món ăn này thì bố tôi nấu.
`),
  lesson(25, "Điều kiện và nhượng bộ", "Cuộc đời một con người", `
Thể thông thường quá khứ + ら|Điều kiện nếu…thì…: Vたら、Aかったら、Aな/Nだったら; phủ định Vなかったら. Vế sau có thể nêu ý định, yêu cầu.|雨が降ったら、出かけません。|Nếu trời mưa thì tôi không ra ngoài.
Vたら: sau khi hoàn tất|Khi điều kiện chắc chắn xảy ra và hoàn thành, hành động sau mới bắt đầu. Phân biệt với giả định tùy ngữ cảnh.|仕事が終わったら、帰ります。|Xong việc tôi sẽ về.
Vても／Vなくても／Aくても／Aな・Nでも|Dù…vẫn…: kết quả trái với điều thường dự đoán. いい→よくても.|雨が降っても、行きます。|Dù trời mưa tôi vẫn đi.
もし|Nhấn mạnh giả định, thường đi cùng ～たら. いくら～ても nhấn mạnh mức độ dù bao nhiêu.|もし時間があったら、来てください。|Nếu có thời gian thì hãy đến nhé.
Chủ ngữ của mệnh đề phụ|Trong mệnh đề điều kiện/thời gian, chủ ngữ thường dùng が. Không thay mọi が bằng は theo bản dịch tiếng Việt.|友達が来たら、知らせてください。|Nếu bạn đến thì báo cho tôi nhé.
`),
];

export const bookSource = {
  title: "Minna no Nihongo · Bản dịch và giải thích ngữ pháp · Tập 1",
  file: "Bản dịch và giải thích ngữ pháp - Tập 1.pdf",
  totalPages: 201,
  sha256: "f924ca4781cb3975f23a06bfb88371872f60fab847a7695ee832009ab814904e",
  pageOffset: 19,
};
export const bookAppendices = [
  { id: "introduction", title: "Đặc điểm tiếng Nhật, chữ viết, phát âm và giao tiếp trong lớp", pages: [21,22,23,24,25,26,27,28], description: "Mora, nguyên âm dài, âm ngắt, âm ん, âm ghép, trọng âm; lời chào, thuật ngữ và ký hiệu trong sách." },
  { id: "subject", title: "Chủ đề và chủ ngữ · Mệnh đề", pages: [179,180,181,182], description: "Phân biệt は và が; câu có/không có chủ đề; chủ ngữ trong mệnh đề phụ và mệnh đề bổ nghĩa." },
  { id: "numbers", title: "Số đếm", pages: [183], description: "Số cơ bản, hàng trăm, nghìn, vạn và cách đọc đặc biệt." },
  { id: "clock", title: "Cách nói thời gian", pages: [184,185], description: "Thời điểm, giờ, phút, ngày, tháng, năm và ngày trong tuần." },
  { id: "duration", title: "Cách nói khoảng thời gian", pages: [186], description: "Khoảng kéo dài theo giờ, ngày, tuần, tháng và năm." },
  { id: "counters", title: "Từ đếm · Trợ số từ", pages: [187,188], description: "Đồ vật, người, thứ tự, vật mỏng, máy móc, tuổi, sách, vật dài, động vật, số lần và các biến âm." },
  { id: "verbs", title: "Bảng biến đổi động từ đầy đủ", pages: Array.from({ length: 12 }, (_, i) => 189 + i), description: "Toàn bộ bảng động từ nhóm I, II, III trong sách: ます, từ điển, て, ない và た, kèm nghĩa và bài xuất hiện." },
];

// Additional vocabulary/expressions read from section I of each book lesson.
// Fields: kana | written form | Vietnamese meaning | page offset within the lesson.
export const bookVocabulary: Record<number, string> = {
  2: `
おみやげ|お土産|quà mang về sau chuyến đi hoặc khi đến thăm|1
えいご|英語|tiếng Anh|1
にほんご|日本語|tiếng Nhật|1
～ご|～語|tiếng, ngôn ngữ ~|1
なん|何|gì, cái gì|1
そう||như vậy, thế|1
あのう||à, ờ…; mở lời khi ngập ngừng|1
えっ||hả?; khi nghe điều bất ngờ|1
どうぞ||xin mời; mời nhận hoặc dùng một vật|1
どうもありがとうございます||xin chân thành cảm ơn|1
そうですか||thế à; tiếp nhận thông tin mới|1
ちがいます|違います|không phải, sai rồi|1
あ||ồ!; khi nhận ra điều gì|1
これからおせわになります|これからお世話になります|từ nay rất mong được giúp đỡ|1
こちらこそよろしくおねがいします|こちらこそよろしくお願いします|chính tôi cũng mong được anh/chị giúp đỡ|1
`,
  3: `
じどうはんばいき|自動販売機|máy bán hàng tự động|0
どうも||cảm ơn; cách nói ngắn|1
いらっしゃいませ||xin chào quý khách, kính mời quý khách vào|1
フランス||Pháp|1
ジャカルタ||Jakarta|1
バンコク||Bangkok|1
ベルリン||Berlin|1
`,
  4: `
しけん|試験|bài thi, kỳ thi, kiểm tra|1
かいぎ|会議|cuộc họp, hội nghị|1
えいが|映画|phim, điện ảnh|1
あすか||tên nhà hàng giả định Asuka|1
アップルぎんこう|アップル銀行|tên ngân hàng giả định Apple|1
`,
  5: `
ひとりで|一人で|một mình|0
～ねん|～年|năm ~|0
なんねん|何年|năm nào, mấy năm|0
そうですね||ừ nhỉ, đúng vậy nhỉ|1
どうもありがとうございました||xin chân thành cảm ơn về việc đã được giúp|1
こうしえん|甲子園|Koshien, địa danh gần Osaka|1
おおさかじょう|大阪城|lâu đài Osaka|1
`,
  6: `
おおさかデパート|大阪デパート|tên bách hóa giả định Osaka|1
つるや||tên nhà hàng giả định Tsuruya|1
フランスや|フランス屋|tên siêu thị giả định Furansuya|1
まいにちや|毎日屋|tên siêu thị giả định Mainichiya|1
`,
  7: `
ケータイ||điện thoại di động; cách nói tắt|0
メール||thư điện tử, email|0
ねんがじょう|年賀状|thiệp chúc mừng năm mới|0
すてきですね|素敵ですね|đẹp nhỉ, tuyệt nhỉ|1
いらっしゃい||chào mừng đã đến chơi; cách nói thân mật|1
どうぞおあがりください|どうぞお上がりください|xin mời vào nhà|1
いかがですか||anh/chị dùng ~ nhé?; mời dùng|1
いただきます||lời nói trước khi ăn hoặc uống|1
ごちそうさまでした||cảm ơn về bữa ăn; lời nói sau khi ăn|1
スペイン||Tây Ban Nha|1
`,
  8: `
もういっぱいいかがですか|もう一杯いかがですか|anh/chị dùng thêm một chén/cốc nữa nhé?|1
いいえ、けっこうです|いいえ、結構です|không, cảm ơn, tôi đủ rồi|1
もう～です||đã ~ rồi|1
そろそろしつれいします|そろそろ失礼します|đã đến lúc tôi xin phép về|1
いいえ||không có gì, không sao; đáp lại lời cảm ơn|1
またいらっしゃってください||lần sau anh/chị lại đến chơi nhé|1
シャンハイ|上海|Thượng Hải|1
きんかくじ|金閣寺|chùa Kinkaku-ji, Chùa Vàng|1
ならこうえん|奈良公園|công viên Nara|1
ふじさん|富士山|núi Phú Sĩ|1
しちにんのさむらい|七人の侍|Bảy võ sĩ Samurai, tên bộ phim|1
`,
  9: `
りょこう|旅行|du lịch, chuyến du lịch|0
アルバイト||việc làm thêm|1
かしてください|貸してください|hãy cho tôi mượn|1
いいですよ||được chứ, được ạ|1
`,
  10: `
パンダ||gấu trúc|0
ぞう|象|voi|0
エーティーエム|ATM|máy rút tiền tự động|0
コンビニ||cửa hàng tiện lợi|0
どうもすみません||cảm ơn; xin lỗi vì đã làm phiền|1
ナンプラー||nước mắm nampla|1
コーナー||góc, khu vực bán hàng|1
いちばんした|いちばん下|ở dưới cùng|1
とうきょうディズニーランド|東京ディズニーランド|công viên Tokyo Disneyland|1
アジアストア||tên siêu thị giả định Asia Store|1
`,
  11: `
います［にほんに～］|います［日本に～］|ở, lưu lại Nhật; phân biệt với có con|0
りょうしん|両親|bố mẹ|0
きょうだい|兄弟|anh chị em|0
あに|兄|anh trai của mình|0
おにいさん|お兄さん|anh trai của người khác|1
あね|姉|chị gái của mình|1
おねえさん|お姉さん|chị gái của người khác|1
おとうと|弟|em trai của mình|1
おとうとさん|弟さん|em trai của người khác|1
いもうと|妹|em gái của mình|1
いもうとさん|妹さん|em gái của người khác|1
がいこく|外国|nước ngoài|1
りゅうがくせい|留学生|du học sinh, lưu học sinh|1
クラス||lớp học|1
～じかん|～時間|~ tiếng; khoảng thời gian|1
～しゅうかん|～週間|~ tuần; khoảng thời gian|1
～かげつ|～か月|~ tháng; khoảng thời gian|1
～ねん|～年|~ năm; khoảng thời gian|1
～ぐらい||khoảng ~|1
どのくらい||bao lâu, khoảng bao nhiêu|1
ぜんぶで|全部で|tổng cộng|1
みんな||tất cả, mọi người|1
～だけ||chỉ ~|1
かしこまりました||tôi đã rõ ạ; cách đáp lịch sự|1
いいおてんきですね|いいお天気ですね|trời đẹp nhỉ|1
おでかけですか|お出かけですか|anh/chị đi ra ngoài đấy à?|1
ちょっと～まで||tôi đi đến ~ một chút|1
いっていらっしゃい|行っていらっしゃい|anh/chị đi nhé; nói với người đi rồi về|1
いってきます|行ってきます|tôi đi đây, tôi đi rồi sẽ về|1
ふなびん|船便|gửi bằng đường biển|1
こうくうびん|航空便|gửi bằng đường hàng không|1
おねがいします|お願いします|nhờ anh/chị giúp|1
オーストラリア||Úc|1
`,
  12: `
ぶたにく|豚肉|thịt lợn, thịt heo|1
とりにく|とり肉|thịt gà|1
ぎゅうにく|牛肉|thịt bò|1
レモン||chanh|1
いちばん||nhất, đứng đầu|1
わあ、すごいひとですね|わあ、すごい人ですね|ôi, đông người quá nhỉ|1
`,
  13: `
おしょうがつ|お正月|Tết, năm mới|0
でございます||cách nói lịch sự của です|1
アキックス||tên công ty giả định Akikkusu|1
おはようテレビ||tên chương trình truyền hình giả định Ohayō TV|1
`,
  14: `
すわります|座ります|ngồi|0
たちます|立ちます|đứng|0
はいります|入ります|vào quán giải khát|0
でます|出ます|ra khỏi quán giải khát|0
でんき|電気|điện, đèn điện|0
もんだい|問題|câu hỏi, vấn đề|1
こたえ|答え|câu trả lời|1
みどりちょう|みどり町|tên thành phố giả định Midoricho|1
`,
  15: `
でんしじしょ|電子辞書|kim từ điển, từ điển điện tử|0
けいざい|経済|kinh tế|0
しやくしょ|市役所|tòa thị chính|0
すみません||xin lỗi|0
みなさん|皆さん|các anh chị, các bạn, quý vị|1
にっぽんばし|日本橋|khu mua sắm Nipponbashi ở Osaka|1
みんなのインタビュー||tên chương trình truyền hình giả định|1
`,
  16: `
おろします|下ろします|rút tiền|0
のみます|飲みます|uống bia, rượu|0
はじめます|始めます|bắt đầu|0
けんがくします|見学します|tham quan kiến tập|0
でんわします|電話します|gọi điện thoại|0
はな|鼻|mũi|0
せ|背|chiều cao cơ thể|0
どれ||cái nào; chọn trong ba đối tượng trở lên|1
すごいですね||thật tuyệt vời, kinh ngạc nhỉ|1
ゆきまつり|雪祭り|lễ hội tuyết|1
うめだ|梅田|quận Umeda ở Osaka|1
`,
  17: `
それから||và, sau đó|1
`,
  18: `
インターネット||Internet|0
とくに|特に|đặc biệt là|1
なかなか||khó mà, mãi mà; thường đi với phủ định|1
ふるさと|故郷|Furusato, bài hát “Quê hương”|1
ビートルズ||ban nhạc Beatles|1
あきはばら|秋葉原|Akihabara, một khu ở Tokyo|1
`,
  19: `
れんしゅう|練習|sự luyện tập; 練習をします là luyện tập|0
でも||nhưng|0
とうきょうスカイツリー|東京スカイツリー|tháp Tokyo Skytree|1
かつしかほくさい|葛飾北斎|họa sĩ Katsushika Hokusai|1
`,
  20: `
おなかがいっぱいです|お腹がいっぱいです|tôi no rồi|0
`,
  21: `
うごきます|動きます|chuyển động, chạy|0
やめます|辞めます|bỏ việc, thôi việc|0
きをつけます|気をつけます|chú ý, bảo trọng|0
りゅうがくします|留学します|du học|0
ほんとう|本当|sự thật|0
うそ||điều giả dối, lời nói dối|0
じどうしゃ|自動車|ô tô, xe hơi|0
ぶっか|物価|giá cả, mức vật giá|0
ほうそう|放送|phát, phát thanh|0
アニメ||phim hoạt hình Nhật|0
マンガ||truyện tranh|0
ゆめ|夢|giấc mơ|0
てんさい|天才|thiên tài|0
ちきゅう|地球|Trái Đất|1
つき|月|Mặt Trăng|1
ひさしぶりですね|久しぶりですね|đã lâu không gặp nhỉ|1
もうかえらないと|もう帰らないと|tôi phải về bây giờ rồi|1
アインシュタイン||Albert Einstein|1
ガガーリン||Yuri Gagarin|1
ガリレオ||Galileo Galilei|1
キングぼくし|キング牧師|mục sư Martin Luther King Jr.|1
フランクリン||Benjamin Franklin|1
かぐやひめ|かぐや姫|công chúa Kaguya|1
てんじんまつり|天神祭|lễ hội Tenjin ở Osaka|1
よしのやま|吉野山|núi Yoshino ở Nara|1
キャプテンクック|キャプテン・クック|thuyền trưởng James Cook|1
ヨーネン||tên công ty giả định Yōnen|1
`,
  22: `
します［ネクタイを～］||đeo cà vạt|0
わたしたち||chúng tôi, chúng ta|0
ケーキ||bánh ngọt|0
おべんとう|お弁当|cơm hộp|0
ロボット||rô-bốt|0
ユーモア||sự hài hước|0
つごう|都合|sự thuận tiện, sự thích hợp|0
えーと||ừ, à; khi ngập ngừng suy nghĩ|1
おさがしですか|お探しですか|anh/chị đang tìm ~ ạ?|1
では||thế, vậy nhé|1
みんなのアンケート||tiêu đề bảng điều tra giả định|1
`,
  23: `
まがります|曲がります|rẽ, quẹo|0
さびしい|寂しい|buồn, cô đơn|0
おゆ|お湯|nước nóng|0
なんかいも|何回も|nhiều lần|0
しょうとくたいし|聖徳太子|Thái tử Shōtoku|1
ほうりゅうじ|法隆寺|chùa Hōryū-ji ở Nara|1
げんきちゃ|元気茶|tên trà giả định Genkicha|1
ほんだえき|本田駅|tên ga giả định Honda|1
としょかんまえ|図書館前|tên điểm xe buýt giả định Toshokan-mae|1
`,
  24: `
なおします|直します|chữa, sửa|0
ひっこし|引っ越し|việc chuyển nhà|0
ホームステイ||homestay, ở cùng gia đình bản xứ|0
じぶんで|自分で|tự mình|0
ほかに||ngoài ra, bên cạnh đó|1
ははのひ|母の日|Ngày của Mẹ|1
`,
  25: `
たります|足ります|đủ|0
いみ|意味|nghĩa, ý nghĩa|0
もしもし||a-lô; dùng khi gọi điện thoại|1
ひま|暇|thời gian rảnh|1
ベトナム||Việt Nam|1
`,
};
