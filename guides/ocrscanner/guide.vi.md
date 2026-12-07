---
title: Quét OCR: Ảnh sang văn bản
name: OCRScanner
tagline: Quét tài liệu thành văn bản sửa được ngay trên máy. Tìm kiếm, sao chép, chia sẻ PDF.
project: OCRScanner
package: io.github.varian1.ocrscanner
version: 1.2.8
updated: 2026-12-02
privacy: https://kitvarastudio.github.io/privacy/ocrscanner.html
---

## Ứng dụng làm được gì

OCRScanner chụp trang giấy, nắn thẳng và đọc chữ ngay trên điện thoại của bạn. Bạn có thể sửa và sao chép văn bản, tìm trong mọi bản quét đã tạo, và chia sẻ bản quét dưới dạng PDF có thể tìm kiếm, tệp văn bản hoặc ảnh.

- Nhận dạng chữ chạy ngay trên máy và hoạt động khi không có internet.
- Không cần tài khoản. Bản quét nằm trên điện thoại của bạn và không bao giờ bị tải lên.
- Nhập tệp PDF, hoặc chia sẻ ảnh từ các ứng dụng khác.
- Miễn phí có quảng cáo. Mua Premium một lần để tắt quảng cáo và có thêm công cụ làm việc với nhiều bản quét cùng lúc.

## Bắt đầu

1. Mở OCRScanner. Lần đầu, danh sách **Scans** còn trống.
2. Chạm **Scan** để dùng máy ảnh, hoặc **Import** để chọn ảnh có sẵn.
3. Cho phép dùng máy ảnh khi Android hỏi. Nhập ảnh không cần quyền truy cập toàn bộ thư viện ảnh.

![Danh sách Scans với nút Scan và Import](shots/01-home.png)

Để mở nhanh hơn, hãy nhấn giữ biểu tượng ứng dụng rồi chọn **Scan** hoặc **Import PDF**. Nếu **App lock** đang bật, hãy mở khóa ứng dụng trước. Nếu bạn đang có các trang chưa lưu, ứng dụng sẽ hỏi trước khi thay thế chúng.

## Quét một trang

1. Chạm **Scan** và hướng máy ảnh vào trang giấy. Một khung viền hiện ra theo các cạnh trang mà ứng dụng tìm thấy. Chạm nút chụp để chụp ảnh.
2. Ở màn hình **Review**, ứng dụng tự tìm các cạnh của trang. Kéo góc màu xanh nếu một cạnh bị lệch, hoặc chạm **Full page** để giữ nguyên cả ảnh.
3. Chọn một bộ lọc để làm sạch trang: **Original**, **Magic**, **Gray** hoặc **B&W**.
4. Chạm **Rotate 90°** nếu trang bị nằm ngang, hoặc **Retake** để chụp lại.
5. Chạm **Recognize text**.

![Màn hình Review với các góc trang, bộ lọc và nút Recognize text](shots/02-review.png)

Để quét nhiều trang vào một tài liệu, hãy mở bản quét sau đó, chạm **⋯** và chọn **Add pages**. Các trang mới được đọc bằng ngôn ngữ chữ của chính bản quét đó.

## Nhập tệp PDF

OCRScanner đọc tối đa 20 trang của một tệp PDF, hoặc 50 trang với Premium. Mỗi trang được đọc như một ảnh, nên chữ có sẵn trong PDF không được dùng.

1. Chọn một tệp PDF trong trình chọn tệp của điện thoại. Không cần quyền truy cập bộ nhớ.
2. Ở màn hình **Review**, kiểm tra các trang. Nếu PDF dài hơn giới hạn, Review sẽ cho bạn biết có bao nhiêu trang bị bỏ lại.
3. Chạm **Recognize text**.

Nếu bạn chọn nhiều tệp PDF mà không có Premium, chỉ tệp đầu tiên được nhập và Review sẽ báo cho bạn biết.

Với Premium, bạn có thể chọn tối đa 10 tệp PDF cùng lúc. Mỗi tệp PDF trở thành một bản quét riêng, đặt tên theo tên tệp, và được đọc mà không qua bước Review. Tệp PDF nào không đọc được sẽ bị bỏ qua và được liệt kê theo tên khi nhập xong.

## Chia sẻ ảnh từ ứng dụng khác

Tính năng này dùng được trên Android và iPhone.

1. Trong thư viện ảnh hoặc ứng dụng khác, chọn tối đa 20 ảnh rồi chạm chia sẻ.
2. Chọn OCRScanner.
3. Trên iPhone, các ảnh được lưu lại và bạn được hỏi có mở OCRScanner không. Các ảnh sẽ mở vào lần tiếp theo bạn mở ứng dụng.
4. Mở khóa ứng dụng nếu **App lock** đang bật. Các ảnh sẽ mở ở **Review** như một bản quét mới.

Nếu bạn đang có các trang chưa lưu, ứng dụng sẽ hỏi trước khi thay thế chúng.

## Đọc, sửa và sao chép văn bản

1. Sau khi nhận dạng, **Result** hiển thị trang ở trên và văn bản ở dưới.
2. Chạm một dòng chữ để xem vị trí của nó trên trang. Chạm một từ trên trang để chuyển đến dòng chứa từ đó.
3. Những dòng ứng dụng chưa chắc chắn sẽ được tô sáng, để bạn biết cần kiểm tra chỗ nào.
4. Chạm **Edit** để sửa văn bản, **Copy** để sao chép, hoặc **Share** để gửi đi.
5. Chạm **Save** để giữ bản quét trong danh sách.

![Màn hình Result: trang ở trên, văn bản nhận dạng ở dưới, cùng Edit, Copy, Share và Save](shots/03-result.png)

Để sao chép và chia sẻ văn bản theo từng đoạn thay vì từng dòng, hãy bật công tắc đoạn văn trong Settings. Khi đó Copy và Share sẽ nối các dòng của mỗi đoạn lại với nhau. Tệp văn bản, tệp PDF và văn bản đã lưu của bạn không thay đổi.

## Tìm bản quét theo nội dung chữ

1. Ở **Scans**, chạm **Search text in your scans**.
2. Gõ một từ. Mọi bản quét có chứa từ đó sẽ hiện ra, phần khớp được in đậm.
3. Chạm một kết quả để mở bản quét tại đúng chỗ khớp.

![Tìm từ "lighting" sẽ ra bản quét có chứa từ này](shots/04-search.png)

Để chỉ xem các bản quét có một thẻ, chạm thẻ đó bên dưới ô tìm kiếm. Khi đó tìm kiếm chỉ tìm trong các bản quét này. Chạm lại thẻ để xem tất cả bản quét.

## Tìm chữ trong một bản quét

1. Mở một bản quét, chạm **⋯** và chọn **Find in scan**.
2. Gõ một từ. Thanh tìm kiếm cho biết có bao nhiêu kết quả khớp.
3. Dùng các nút tiếp theo và trước đó để chuyển từ kết quả này sang kết quả khác, trên tất cả các trang. Mỗi kết quả khớp được tô sáng trên trang.
4. Đóng thanh tìm kiếm khi bạn xong.

![Find in scan: thanh tìm kiếm với số kết quả khớp và một kết quả được tô sáng trên trang](shots/07-find.png)

## Chia sẻ hoặc xuất bản quét

1. Mở một bản quét và chạm nút chia sẻ.
2. Chọn định dạng:
   - **PDF**: ảnh các trang kèm văn bản có thể tìm kiếm nằm phía sau.
   - **Text file**: văn bản thuần (.txt).
   - **Page image**: lưu vào Ảnh hoặc gửi đi.
3. Chọn ứng dụng để gửi.

![Bảng chia sẻ hoặc xuất với PDF, Text file và Page image](shots/05-share.png)

Khi chia sẻ, bạn cũng có thể thêm liên kết đến ứng dụng. Việc này là tùy chọn.

## Làm việc với nhiều bản quét cùng lúc

1. Ở **Scans**, chọn các bản quét bạn muốn. Chúng được dùng theo thứ tự bạn chọn.
2. Chạm **Export** và chọn **PDF**, **Text file** hoặc **Page images**. Từ hai bản quét trở lên sẽ được gộp vào một tệp PDF hoặc một tệp văn bản.
3. Hoặc chạm **⋯** và chọn **Combine into one scan**. Sau đó chọn **Keep the originals** hoặc **Delete the originals**.
4. Hoặc chạm **Recognize text again**, chọn một ngôn ngữ chữ rồi xác nhận. Văn bản bạn đã sửa sẽ bị thay thế.

Khi chọn một bản quét, các thao tác này miễn phí. Khi chọn từ hai bản quét trở lên, cần có Premium.

## Sắp xếp lại hoặc xóa trang

1. Mở một bản quét, chạm **⋯** và chọn **Edit pages**.
2. Di chuyển một trang lên trước hoặc xuống sau trong danh sách.
3. Chạm **Delete** ở một trang để xóa trang đó. Không thể xóa trang cuối cùng; hãy xóa cả bản quét.
4. Chạm **Save**. Nếu bạn đã xóa trang, ứng dụng sẽ hỏi một lần trước khi lưu.

Mỗi trang giữ nguyên văn bản của nó, nên tìm kiếm vẫn tìm thấy.

![Edit pages: ảnh thu nhỏ các trang với nút di chuyển và Delete](shots/08-edit-pages.png)

## Đổi tên, gắn thẻ và xóa

1. Mở một bản quét và chạm **⋯**.
2. Chọn **Rename** để đổi tiêu đề, hoặc **Edit tags** để thêm thẻ, cách nhau bằng dấu phẩy.
3. Chọn **Recognize text again** để đọc lại các trang bằng một ngôn ngữ chữ khác. Văn bản bạn đã sửa sẽ bị thay thế.
4. Chọn **Delete scan** để xóa bản quét khỏi điện thoại.

## Sao lưu và khôi phục bản quét

1. Ở **Scans**, chạm biểu tượng cài đặt ở góc trên bên phải.
2. Trong **Storage**, chạm **Back up scans**. Toàn bộ bản quét được đóng gói thành một tệp.
3. Chọn nơi lưu hoặc gửi tệp. Tệp không được mã hóa, nên hãy cất ở nơi an toàn.
4. Trên điện thoại mới, chạm **Restore from backup** và chọn tệp. Ứng dụng sẽ hỏi trước khi thay toàn bộ bản quét trên máy bằng các bản quét trong bản sao lưu.

## Khóa ứng dụng và đổi cài đặt

1. Ở **Scans**, chạm biểu tượng cài đặt ở góc trên bên phải.
2. Bật **App lock** để yêu cầu vân tay, khuôn mặt hoặc khóa màn hình trước khi mở các bản quét.
3. Trong **Text language (OCR)**, chọn hệ chữ của tài liệu. **Latin** gồm tiếng Anh, Tây Ban Nha, Pháp, Đức, Indonesia và nhiều ngôn ngữ khác. Chữ Trung, Nhật, Hàn cũng miễn phí, chữ Hindi và các chữ Devanagari khác trên Android cũng vậy. Ứng dụng gợi ý hệ chữ mà ngôn ngữ trên điện thoại của bạn dùng.
4. Chạm **App language** để dùng ứng dụng với ngôn ngữ khác với điện thoại.
5. Chọn **Image quality** (Balanced hoặc Full) và **Theme** (System, Light hoặc Dark).
6. Chạm **How to use** để mở hướng dẫn từng bước này.
7. Chạm **More apps from us** để xem các ứng dụng khác của cùng nhà phát triển.

![Cài đặt: Premium, App lock, Text language (OCR) và Image quality](shots/06-settings.png)

## Premium

Premium chỉ cần thanh toán một lần, không phải gói đăng ký. Mở **Settings** và chạm **See Premium**. Premium mang lại:

- Không có quảng cáo.
- Gộp nhiều bản quét thành một tệp PDF hoặc tệp văn bản.
- Kết hợp nhiều bản quét thành một bản quét.
- Nhập PDF dài hơn: tối đa 50 trang thay vì 20.
- Nhập tối đa 10 tệp PDF cùng lúc.
- Gửi ảnh các trang của nhiều bản quét cùng lúc.
- Đọc lại nhiều bản quét cùng lúc bằng một ngôn ngữ chữ.

Nếu trước đây bạn đã mua Premium, hãy chạm **Restore purchase** trên màn hình Premium.

## Câu hỏi thường gặp

**Ứng dụng có dùng được khi không có mạng không?**
Có. Quét, nhận dạng chữ, tìm kiếm và xuất tệp đều chạy ngay trên điện thoại của bạn.

**Bản quét của tôi được lưu ở đâu?**
Chỉ trên thiết bị của bạn. Nếu gỡ ứng dụng, các bản quét cũng bị xóa theo, vì vậy hãy chạm **Back up scans** trong Settings trước để giữ lại.

**Văn bản bị lỗi. Tôi nên làm gì?**
Chụp lại ở nơi đủ sáng và để trang giấy phẳng, thử bộ lọc **Magic** hoặc **B&W**, và kiểm tra xem **Text language (OCR)** có đúng với tài liệu không. Bạn cũng có thể sửa từng từ bằng **Edit**.

**Ứng dụng có đọc được chữ viết tay không?**
Ứng dụng được làm cho chữ in. Chữ viết tay thường bị đọc sai.

**Ứng dụng đọc được những ngôn ngữ nào?**
Chữ in của các ngôn ngữ dùng bảng chữ Latin, tiếng Trung, Nhật, Hàn, cùng chữ Hindi và các chữ Devanagari khác trên Android. Tất cả đều miễn phí.

## Quyền riêng tư

Tài liệu của bạn không bao giờ bị tải lên. Bản miễn phí hiển thị quảng cáo từ Google AdMob. Đọc đầy đủ [chính sách quyền riêng tư](https://kitvarastudio.github.io/privacy/ocrscanner.html).
