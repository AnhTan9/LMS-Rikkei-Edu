export default function DashboardPage() {
  return (
    <div className="p-md md:p-xl scroll-smooth">
      <div className="max-w-container-max mx-auto space-y-xl">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Tổng quan Hệ thống</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Theo dõi và phân tích hoạt động trên nền tảng Rikkei Edu LMS.</p>
          </div>
          <div className="flex gap-md">
            <button className="flex items-center gap-xs px-md py-sm bg-surface rounded-lg border border-border-subtle font-label-sm text-label-sm text-on-surface hover:bg-surface-container-low transition-colors shadow-sm cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">calendar_today</span>
              30 ngày qua
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </button>
            <button className="flex items-center gap-xs px-md py-sm bg-tertiary-container text-on-tertiary-container rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity shadow-sm cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">download</span>
              Xuất báo cáo
            </button>
          </div>
        </div>

        {/* Stats Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
          <div className="bg-surface-card p-lg rounded-xl shadow-sm border border-border-subtle hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-status-info/10 rounded-lg text-status-info">
                <span className="material-symbols-outlined fill text-[24px]">groups</span>
              </div>
              <span className="flex items-center text-status-success font-label-sm text-label-sm bg-status-success/10 px-xs py-[2px] rounded">
                <span className="material-symbols-outlined text-[14px]">trending_up</span> +12%
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-xs">Tổng học viên</p>
            <h3 className="font-headline-xl text-headline-xl text-on-surface">12,450</h3>
            <p className="font-body-sm text-[11px] text-outline mt-sm">so với tháng trước</p>
          </div>

          <div className="bg-surface-card p-lg rounded-xl shadow-sm border border-border-subtle hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-tertiary-container/10 rounded-lg text-tertiary-container">
                <span className="material-symbols-outlined fill text-[24px]">school</span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-xs">Tổng giảng viên</p>
            <h3 className="font-headline-xl text-headline-xl text-on-surface">450</h3>
            <p className="font-body-sm text-[11px] text-outline mt-sm">Đang hoạt động trên hệ thống</p>
          </div>

          <div className="bg-surface-card p-lg rounded-xl shadow-sm border border-border-subtle hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-status-warning/10 rounded-lg text-status-warning">
                <span className="material-symbols-outlined fill text-[24px]">library_books</span>
              </div>
              <span className="flex items-center text-status-success font-label-sm text-label-sm bg-status-success/10 px-xs py-[2px] rounded">
                <span className="material-symbols-outlined text-[14px]">trending_up</span> +5%
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-xs">Khóa học đang hoạt động</p>
            <h3 className="font-headline-xl text-headline-xl text-on-surface">1,200</h3>
            <p className="font-body-sm text-[11px] text-outline mt-sm">Đã được xuất bản</p>
          </div>

          <div className="bg-surface-card p-lg rounded-xl shadow-sm border border-border-subtle hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-status-success/10 rounded-lg text-status-success">
                <span className="material-symbols-outlined fill text-[24px]">task_alt</span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-xs">Tỷ lệ hoàn thành trung bình</p>
            <h3 className="font-headline-xl text-headline-xl text-on-surface">78%</h3>
            <div className="w-full bg-surface-container-highest rounded-full h-2 mt-md">
              <div className="bg-status-success h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          <div className="bg-surface-card p-lg rounded-xl shadow-sm border border-border-subtle">
            <div className="flex justify-between items-center mb-lg">
              <h3 className="font-headline-md text-headline-md text-on-surface">Lượt truy cập hệ thống</h3>
              <button className="p-xs hover:bg-surface-container-low rounded transition-colors cursor-pointer"><span className="material-symbols-outlined text-outline">more_horiz</span></button>
            </div>
            <div className="relative h-[300px] w-full bg-surface-container-low border border-dashed border-border-subtle flex items-center justify-center rounded">
              <span className="text-outline">Canvas Traffic Chart</span>
            </div>
          </div>

          <div className="bg-surface-card p-lg rounded-xl shadow-sm border border-border-subtle">
            <div className="flex justify-between items-center mb-lg">
              <h3 className="font-headline-md text-headline-md text-on-surface">Khóa học mới theo tháng</h3>
              <button className="p-xs hover:bg-surface-container-low rounded transition-colors cursor-pointer"><span className="material-symbols-outlined text-outline">more_horiz</span></button>
            </div>
            <div className="relative h-[300px] w-full bg-surface-container-low border border-dashed border-border-subtle flex items-center justify-center rounded">
              <span className="text-outline">Canvas Bar Chart</span>
            </div>
          </div>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-lg pb-xl">
          <div className="bg-surface-card rounded-xl shadow-sm border border-border-subtle overflow-hidden flex flex-col">
            <div className="p-lg border-b border-border-subtle flex justify-between items-center bg-surface-card">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface">Phê duyệt Khóa học</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Cần xử lý ngay</p>
              </div>
              <button className="font-label-sm text-label-sm text-status-info hover:underline cursor-pointer">Xem tất cả</button>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low font-label-md text-label-md text-on-surface-variant uppercase text-xs">
                  <tr>
                    <th className="py-md px-lg font-medium">Tên khóa học</th>
                    <th className="py-md px-lg font-medium">Giảng viên</th>
                    <th className="py-md px-lg font-medium">Ngày tạo</th>
                    <th className="py-md px-lg font-medium text-right">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="font-body-sm text-body-sm divide-y divide-border-subtle">
                  <tr className="hover:bg-surface-container-lowest transition-colors h-[52px]">
                    <td className="py-sm px-lg font-medium text-on-surface">Lập trình ReactJS Nâng cao</td>
                    <td className="py-sm px-lg text-on-surface-variant flex items-center gap-sm">
                      <div className="w-6 h-6 rounded-full bg-status-info/20 text-status-info flex items-center justify-center font-bold text-[10px]">T</div>
                      Trần Văn A
                    </td>
                    <td className="py-sm px-lg text-on-surface-variant">24/10/2023</td>
                    <td className="py-sm px-lg text-right">
                      <span className="inline-flex items-center px-sm py-[2px] rounded-full font-label-sm text-[11px] bg-status-warning/10 text-status-warning border border-status-warning/20">Chờ duyệt</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-lowest transition-colors bg-surface-bright h-[52px]">
                    <td className="py-sm px-lg font-medium text-on-surface">Data Science Fundamentals</td>
                    <td className="py-sm px-lg text-on-surface-variant flex items-center gap-sm">
                      <div className="w-6 h-6 rounded-full bg-tertiary-container/20 text-tertiary-container flex items-center justify-center font-bold text-[10px]">L</div>
                      Lê Thị B
                    </td>
                    <td className="py-sm px-lg text-on-surface-variant">23/10/2023</td>
                    <td className="py-sm px-lg text-right">
                      <span className="inline-flex items-center px-sm py-[2px] rounded-full font-label-sm text-[11px] bg-status-warning/10 text-status-warning border border-status-warning/20">Chờ duyệt</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-lowest transition-colors h-[52px]">
                    <td className="py-sm px-lg font-medium text-on-surface">UI/UX Design Masterclass</td>
                    <td className="py-sm px-lg text-on-surface-variant flex items-center gap-sm">
                      <div className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold text-[10px]">P</div>
                      Phạm Văn C
                    </td>
                    <td className="py-sm px-lg text-on-surface-variant">22/10/2023</td>
                    <td className="py-sm px-lg text-right">
                      <span className="inline-flex items-center px-sm py-[2px] rounded-full font-label-sm text-[11px] bg-status-warning/10 text-status-warning border border-status-warning/20">Chờ duyệt</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-surface-card rounded-xl shadow-sm border border-border-subtle overflow-hidden flex flex-col">
            <div className="p-lg border-b border-border-subtle flex justify-between items-center bg-surface-card">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface">Nhật ký Hệ thống</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Hoạt động gần nhất</p>
              </div>
              <button className="font-label-sm text-label-sm text-status-info hover:underline cursor-pointer">Xem tất cả</button>
            </div>
            <div className="overflow-x-auto flex-1 p-lg">
              <ul className="space-y-lg relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-border-subtle ml-2">
                <li className="relative pl-xl">
                  <div className="absolute left-[-4px] top-1 w-2.5 h-2.5 bg-status-success rounded-full ring-4 ring-surface-card"></div>
                  <div className="font-body-sm text-body-sm text-on-surface">
                    <span className="font-semibold">Admin Rikkei</span> đã phê duyệt khóa học <span className="font-medium">"Khóa học ReactJS"</span>
                  </div>
                  <div className="font-body-sm text-[12px] text-outline mt-1 flex items-center gap-xs">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> 10 phút trước
                  </div>
                </li>
                <li className="relative pl-xl">
                  <div className="absolute left-[-4px] top-1 w-2.5 h-2.5 bg-status-info rounded-full ring-4 ring-surface-card"></div>
                  <div className="font-body-sm text-body-sm text-on-surface">
                    <span className="font-semibold">Hệ thống</span> tự động sao lưu dữ liệu hàng ngày thành công
                  </div>
                  <div className="font-body-sm text-[12px] text-outline mt-1 flex items-center gap-xs">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> 2 giờ trước
                  </div>
                </li>
                <li className="relative pl-xl">
                  <div className="absolute left-[-4px] top-1 w-2.5 h-2.5 bg-status-warning rounded-full ring-4 ring-surface-card"></div>
                  <div className="font-body-sm text-body-sm text-on-surface">
                    <span className="font-semibold">Giảng viên Lê Thị B</span> vừa tải lên bài giảng mới cho <span className="font-medium">"Data Science Fundamentals"</span>
                  </div>
                  <div className="font-body-sm text-[12px] text-outline mt-1 flex items-center gap-xs">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> 5 giờ trước
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}