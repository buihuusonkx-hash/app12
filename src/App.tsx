import React, { useState } from 'react';

// DỮ LIỆU CHUẨN THEO CT GDPT 2018 (TOÁN 12 - CÁNH DIỀU)
const curriculumData = [
  {
    chuong: "Nguyên hàm, tích phân",
    noiDungs: [
      {
        ten: "Nguyên hàm",
        yeuCau: {
          nhanBiet: "- Nhận biết được khái niệm nguyên hàm của một hàm số.\n- Nhận biết được các tính chất cơ bản của nguyên hàm.\n- Nhận biết được bảng nguyên hàm của một số hàm số sơ cấp cơ bản.",
          thongHieu: "- Tính được nguyên hàm trong những trường hợp đơn giản bằng cách sử dụng bảng nguyên hàm và các tính chất.",
          vanDung: "- Sử dụng được phương pháp đổi biến số và phương pháp nguyên hàm từng phần để tính nguyên hàm.\n- Giải quyết được một số vấn đề thực tiễn gắn với nguyên hàm."
        }
      },
      {
        ten: "Tích phân",
        yeuCau: {
          nhanBiet: "- Nhận biết được khái niệm tích phân của một hàm số.\n- Nhận biết được các tính chất cơ bản của tích phân.",
          thongHieu: "- Tính được tích phân trong những trường hợp đơn giản bằng cách sử dụng bảng nguyên hàm, các tính chất của tích phân.",
          vanDung: "- Sử dụng được phương pháp đổi biến số và phương pháp từng phần để tính tích phân.\n- Giải quyết được một số vấn đề thực tiễn gắn với tích phân."
        }
      },
      {
        ten: "Ứng dụng hình học của tích phân",
        yeuCau: {
          nhanBiet: "- Nhận biết được công thức tính diện tích hình phẳng, thể tích khối tròn xoay bằng tích phân.",
          thongHieu: "- Tính được diện tích hình phẳng giới hạn bởi các đường đồ thị.\n- Tính được thể tích vật thể tròn xoay.",
          vanDung: "- Giải quyết được một số vấn đề thực tiễn gắn với ứng dụng hình học của tích phân (ví dụ: tính thể tích, diện tích các hình phức tạp)."
        }
      }
    ]
  },
  {
    chuong: "Phương pháp toạ độ trong không gian",
    noiDungs: [
      {
        ten: "Phương trình mặt phẳng",
        yeuCau: {
          nhanBiet: "- Nhận biết được vectơ pháp tuyến của mặt phẳng.\n- Nhận biết được phương trình tổng quát của mặt phẳng.",
          thongHieu: "- Lập được phương trình mặt phẳng đi qua một điểm và biết một vectơ pháp tuyến.\n- Thiết lập được điều kiện hai mặt phẳng song song, vuông góc.\n- Tính được khoảng cách từ một điểm đến một mặt phẳng.",
          vanDung: "- Vận dụng được kiến thức về phương trình mặt phẳng để giải quyết một số bài toán hình học và bài toán thực tiễn."
        }
      },
      {
        ten: "Phương trình đường thẳng trong không gian",
        yeuCau: {
          nhanBiet: "- Nhận biết được vectơ chỉ phương của đường thẳng.\n- Nhận biết được phương trình tham số và phương trình chính tắc của đường thẳng.",
          thongHieu: "- Lập được phương trình đường thẳng đi qua một điểm và biết một vectơ chỉ phương.\n- Vận dụng được phương trình đường thẳng để xét vị trí tương đối giữa hai đường thẳng, đường thẳng và mặt phẳng.",
          vanDung: "- Tính được góc, khoảng cách giữa các đối tượng trong không gian.\n- Vận dụng được kiến thức về phương trình đường thẳng để giải quyết một số bài toán thực tiễn."
        }
      },
      {
        ten: "Phương trình mặt cầu",
        yeuCau: {
          nhanBiet: "- Nhận biết được phương trình mặt cầu.\n- Xác định được tâm và bán kính mặt cầu khi biết phương trình.",
          thongHieu: "- Lập được phương trình mặt cầu khi biết tâm và bán kính, hoặc biết đường kính.",
          vanDung: "- Giải quyết một số bài toán liên quan đến mặt cầu, vị trí tương đối giữa mặt phẳng và mặt cầu."
        }
      }
    ]
  }
];

// Các mức độ chuẩn
const defaultMucDos = () => [
  { id: 'nhanBiet', tenMucDo: 'Nhận biết', yeuCau: '', nlcBiet: '', nlcHieu: '', nlcVd: '', dsBiet: '', dsHieu: '', dsVd: '', tlnBiet: '', tlnHieu: '', tlnVd: '' },
  { id: 'thongHieu', tenMucDo: 'Thông hiểu', yeuCau: '', nlcBiet: '', nlcHieu: '', nlcVd: '', dsBiet: '', dsHieu: '', dsVd: '', tlnBiet: '', tlnHieu: '', tlnVd: '' },
  { id: 'vanDung', tenMucDo: 'Vận dụng', yeuCau: '', nlcBiet: '', nlcHieu: '', nlcVd: '', dsBiet: '', dsHieu: '', dsVd: '', tlnBiet: '', tlnHieu: '', tlnVd: '' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('nhap-lieu');
  const [matrixData, setMatrixData] = useState<any[]>([]);

  // Hàm thêm chương mới
  const addChuong = () => {
    setMatrixData([...matrixData, { 
      tenChuong: '', 
      noiDungs: [{ tenNoiDung: '', mucDos: defaultMucDos() }] 
    }]);
  };

  const removeChuong = (index: number) => {
    if(window.confirm('Bạn có chắc chắn muốn xóa chương này?')) {
      const newData = [...matrixData];
      newData.splice(index, 1);
      setMatrixData(newData);
    }
  };

  const addNoiDung = (chuongIndex: number) => {
    const newData = [...matrixData];
    newData[chuongIndex].noiDungs.push({ tenNoiDung: '', mucDos: defaultMucDos() });
    setMatrixData(newData);
  };

  const removeNoiDung = (chuongIndex: number, ndIndex: number) => {
    if(window.confirm('Bạn có chắc chắn muốn xóa nội dung này?')) {
      const newData = [...matrixData];
      newData[chuongIndex].noiDungs.splice(ndIndex, 1);
      setMatrixData(newData);
    }
  };

  // Hàm cập nhật dữ liệu tự động khi chọn "Nội dung"
  const handleNoiDungChange = (chuongIndex: number, ndIndex: number, selectedName: string) => {
    const newData = [...matrixData];
    const targetNoiDung = newData[chuongIndex].noiDungs[ndIndex];
    targetNoiDung.tenNoiDung = selectedName;

    // Tìm dữ liệu tương ứng trong curriculumData
    let foundYeuCau: any = null;
    curriculumData.forEach(chuong => {
      const found = chuong.noiDungs.find(nd => nd.ten === selectedName);
      if (found) foundYeuCau = found.yeuCau;
    });

    if (foundYeuCau) {
      targetNoiDung.mucDos[0].yeuCau = foundYeuCau.nhanBiet || '';
      targetNoiDung.mucDos[1].yeuCau = foundYeuCau.thongHieu || '';
      targetNoiDung.mucDos[2].yeuCau = foundYeuCau.vanDung || '';
    } else {
      // Nếu chọn "Khác", làm trống để tự nhập
      targetNoiDung.mucDos.forEach((md: any) => md.yeuCau = '');
    }
    setMatrixData(newData);
  };

  // Tính số dòng gộp (rowspan) cho cột Chương
  const getChuongRowSpan = (chuong: any) => {
    let span = 0;
    chuong.noiDungs.forEach((nd: any) => span += nd.mucDos.length);
    return span;
  };

  // Tính tổng số câu
  const calculateTotals = () => {
    let totals = {
      nlcBiet: 0, nlcHieu: 0, nlcVd: 0,
      dsBiet: 0, dsHieu: 0, dsVd: 0,
      tlnBiet: 0, tlnHieu: 0, tlnVd: 0
    };

    const countItems = (str: string) => {
      if (!str) return 0;
      // Đếm số lượng câu dựa vào dấu phẩy (VD: "Câu 1, Câu 2" -> 2 câu)
      return str.split(',').filter(s => s.trim().length > 0).length;
    };

    matrixData.forEach(chuong => {
      chuong.noiDungs.forEach((nd: any) => {
        nd.mucDos.forEach((md: any) => {
          totals.nlcBiet += countItems(md.nlcBiet);
          totals.nlcHieu += countItems(md.nlcHieu);
          totals.nlcVd += countItems(md.nlcVd);
          totals.dsBiet += countItems(md.dsBiet);
          totals.dsHieu += countItems(md.dsHieu);
          totals.dsVd += countItems(md.dsVd);
          totals.tlnBiet += countItems(md.tlnBiet);
          totals.tlnHieu += countItems(md.tlnHieu);
          totals.tlnVd += countItems(md.tlnVd);
        });
      });
    });
    return totals;
  };

  const totals = calculateTotals();
  const sumNLC = totals.nlcBiet + totals.nlcHieu + totals.nlcVd;
  const sumDS = totals.dsBiet + totals.dsHieu + totals.dsVd;
  const sumTLN = totals.tlnBiet + totals.tlnHieu + totals.tlnVd;

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans text-sm text-gray-800">
      <div className="max-w-[1400px] mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6 uppercase text-blue-800">
          PHẦN MỀM TẠO MA TRẬN ĐẶC TẢ TỰ ĐỘNG - TOÁN 12 (CÁNH DIỀU)
        </h1>

        <div className="flex justify-center space-x-4 mb-8">
          <button onClick={() => setActiveTab('nhap-lieu')} 
            className={`px-6 py-2 rounded font-bold transition-colors shadow ${activeTab === 'nhap-lieu' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
            1. Nhập liệu Nội Dung
          </button>
          <button onClick={() => setActiveTab('dac-ta')}
            className={`px-6 py-2 rounded font-bold transition-colors shadow ${activeTab === 'dac-ta' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
            2. Xem Bảng Đặc Tả
          </button>
        </div>

        {/* --- TAB 1: NHẬP LIỆU --- */}
        {activeTab === 'nhap-lieu' && (
          <div className="space-y-6">
            {matrixData.map((chuong, cIndex) => (
              <div key={cIndex} className="border-2 border-blue-300 rounded-lg p-4 bg-blue-50/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 w-full max-w-2xl">
                    <span className="font-bold text-lg text-blue-800">Chương {cIndex + 1}:</span>
                    <select 
                      value={chuong.tenChuong} 
                      onChange={(e) => {
                        const newData = [...matrixData];
                        newData[cIndex].tenChuong = e.target.value;
                        setMatrixData(newData);
                      }}
                      className="flex-1 p-2 border border-gray-300 rounded font-semibold focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="">-- Chọn Chương / Chủ đề --</option>
                      {curriculumData.map((c, i) => <option key={i} value={c.chuong}>{c.chuong}</option>)}
                      <option value="Khác">Khác (Tự nhập)</option>
                    </select>
                    {chuong.tenChuong === 'Khác' && (
                       <input 
                         placeholder="Nhập tên chương..." 
                         className="flex-1 p-2 border border-gray-300 rounded ml-2"
                         onChange={(e) => {
                            const newData = [...matrixData];
                            newData[cIndex].tenChuong = e.target.value; // Cho phép sửa nếu chọn khác
                            setMatrixData(newData);
                         }} 
                       />
                    )}
                  </div>
                  <button onClick={() => removeChuong(cIndex)} className="text-red-500 font-bold hover:text-red-700">Xóa Chương</button>
                </div>

                {chuong.noiDungs.map((nd: any, ndIndex: number) => {
                  // Lấy danh sách nội dung tương ứng với chương đã chọn
                  const selectedCurriculumChuong = curriculumData.find(c => c.chuong === chuong.tenChuong);
                  const availableNoiDungs = selectedCurriculumChuong ? selectedCurriculumChuong.noiDungs : [];

                  return (
                    <div key={ndIndex} className="ml-4 md:ml-8 mb-6 border border-gray-300 rounded p-4 bg-white shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2 w-full max-w-md">
                          <span className="font-semibold text-gray-700">Nội dung:</span>
                          <select 
                            value={nd.tenNoiDung}
                            onChange={(e) => handleNoiDungChange(cIndex, ndIndex, e.target.value)}
                            className="flex-1 p-2 border border-gray-400 rounded focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">-- Chọn nội dung --</option>
                            {availableNoiDungs.map((item, i) => (
                              <option key={i} value={item.ten}>{item.ten}</option>
                            ))}
                            <option value="Khác">Tự nhập nội dung khác</option>
                          </select>
                          {nd.tenNoiDung === 'Khác' && (
                             <input 
                               placeholder="Nhập tên..." 
                               className="w-32 p-2 border border-gray-300 rounded ml-2"
                               onChange={(e) => {
                                  const newData = [...matrixData];
                                  newData[cIndex].noiDungs[ndIndex].tenNoiDung = e.target.value;
                                  setMatrixData(newData);
                               }} 
                             />
                          )}
                        </div>
                        <button onClick={() => removeNoiDung(cIndex, ndIndex)} className="text-red-400 hover:text-red-600 text-xs font-bold">Xóa Nội Dung</button>
                      </div>

                      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                        {nd.mucDos.map((md: any, mdIndex: number) => (
                          <div key={mdIndex} className="bg-gray-50 p-3 rounded border border-gray-200">
                            <h4 className={`font-bold text-center mb-2 ${mdIndex === 0 ? 'text-green-600' : (mdIndex === 1 ? 'text-yellow-600' : 'text-red-600')}`}>
                              {md.tenMucDo}
                            </h4>
                            <label className="block text-xs font-semibold mb-1 text-gray-600">Yêu cầu cần đạt (Tự động điền theo CT 2018):</label>
                            <textarea 
                              value={md.yeuCau}
                              onChange={(e) => {
                                const newData = [...matrixData];
                                newData[cIndex].noiDungs[ndIndex].mucDos[mdIndex].yeuCau = e.target.value;
                                setMatrixData(newData);
                              }}
                              rows={5} 
                              className="w-full p-2 border border-gray-300 rounded text-xs mb-3 focus:ring-1 focus:ring-blue-500 whitespace-pre-line"
                            />
                            <div className="space-y-2 text-xs">
                              <div className="grid grid-cols-3 gap-2 items-center bg-blue-100 p-1 rounded">
                                <span className="font-semibold text-center col-span-3">Nhiều lựa chọn</span>
                                <input value={md.nlcBiet} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].nlcBiet = e.target.value; setMatrixData(nd); }} placeholder="C1, C2..." className="p-1 border rounded text-center" />
                                <input value={md.nlcHieu} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].nlcHieu = e.target.value; setMatrixData(nd); }} placeholder="C3..." className="p-1 border rounded text-center" />
                                <input value={md.nlcVd} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].nlcVd = e.target.value; setMatrixData(nd); }} placeholder="C4..." className="p-1 border rounded text-center" />
                              </div>
                              <div className="grid grid-cols-3 gap-2 items-center bg-green-100 p-1 rounded">
                                <span className="font-semibold text-center col-span-3">Đúng - Sai</span>
                                <input value={md.dsBiet} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].dsBiet = e.target.value; setMatrixData(nd); }} placeholder="C1a..." className="p-1 border rounded text-center" />
                                <input value={md.dsHieu} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].dsHieu = e.target.value; setMatrixData(nd); }} placeholder="C1b..." className="p-1 border rounded text-center" />
                                <input value={md.dsVd} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].dsVd = e.target.value; setMatrixData(nd); }} placeholder="C1c..." className="p-1 border rounded text-center" />
                              </div>
                              <div className="grid grid-cols-3 gap-2 items-center bg-yellow-100 p-1 rounded">
                                <span className="font-semibold text-center col-span-3">Trả lời ngắn</span>
                                <input value={md.tlnBiet} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].tlnBiet = e.target.value; setMatrixData(nd); }} placeholder="C1..." className="p-1 border rounded text-center" />
                                <input value={md.tlnHieu} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].tlnHieu = e.target.value; setMatrixData(nd); }} placeholder="C2..." className="p-1 border rounded text-center" />
                                <input value={md.tlnVd} onChange={e => { const nd = [...matrixData]; nd[cIndex].noiDungs[ndIndex].mucDos[mdIndex].tlnVd = e.target.value; setMatrixData(nd); }} placeholder="C3..." className="p-1 border rounded text-center" />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <button onClick={() => addNoiDung(cIndex)} className="ml-4 md:ml-8 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm font-semibold text-gray-700">
                  + Thêm Nội dung vào Chương này
                </button>
              </div>
            ))}

            <div className="text-center mt-6">
              <button onClick={addChuong} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow-lg text-lg">
                + THÊM CHƯƠNG MỚI
              </button>
            </div>
          </div>
        )}

        {/* --- TAB 2: XEM MA TRẬN ĐẶC TẢ --- */}
        {activeTab === 'dac-ta' && (
          <div className="overflow-x-auto">
            {matrixData.length === 0 ? (
              <p className="text-center text-red-500 font-bold p-10">Vui lòng nhập liệu ở Tab 1 trước!</p>
            ) : (
              <table className="w-full border-collapse border border-gray-500 min-w-[1200px] bg-white text-sm">
                <thead className="bg-blue-100 text-center font-bold">
                  <tr>
                    <th className="border border-gray-500 p-2" rowSpan={3}>TT</th>
                    <th className="border border-gray-500 p-2" rowSpan={3}>Chương / Chủ đề</th>
                    <th className="border border-gray-500 p-2" rowSpan={3}>Nội dung</th>
                    <th className="border border-gray-500 p-2" rowSpan={3}>Mức độ</th>
                    <th className="border border-gray-500 p-2 w-[250px]" rowSpan={3}>Yêu cầu cần đạt</th>
                    <th className="border border-gray-500 p-2" colSpan={9}>TNKQ</th>
                  </tr>
                  <tr>
                    <th className="border border-gray-500 p-2" colSpan={3}>Nhiều lựa chọn</th>
                    <th className="border border-gray-500 p-2" colSpan={3}>Đúng – Sai</th>
                    <th className="border border-gray-500 p-2" colSpan={3}>Trả lời ngắn</th>
                  </tr>
                  <tr>
                    <th className="border border-gray-500 p-1 w-12">Biết</th><th className="border border-gray-500 p-1 w-12">Hiểu</th><th className="border border-gray-500 p-1 w-12">VD</th>
                    <th className="border border-gray-500 p-1 w-12">Biết</th><th className="border border-gray-500 p-1 w-12">Hiểu</th><th className="border border-gray-500 p-1 w-12">VD</th>
                    <th className="border border-gray-500 p-1 w-12">Biết</th><th className="border border-gray-500 p-1 w-12">Hiểu</th><th className="border border-gray-500 p-1 w-12">VD</th>
                  </tr>
                </thead>
                <tbody className="align-top">
                  {matrixData.map((chuong, cIndex) => (
                    <React.Fragment key={`c-${cIndex}`}>
                      {chuong.noiDungs.map((nd: any, ndIndex: number) => (
                        <React.Fragment key={`nd-${ndIndex}`}>
                          {nd.mucDos.map((md: any, mdIndex: number) => (
                            <tr key={`md-${mdIndex}`}>
                              {ndIndex === 0 && mdIndex === 0 && (
                                <td rowSpan={getChuongRowSpan(chuong)} className="border border-gray-500 p-2 text-center font-bold">{cIndex + 1}</td>
                              )}
                              {ndIndex === 0 && mdIndex === 0 && (
                                <td rowSpan={getChuongRowSpan(chuong)} className="border border-gray-500 p-2 font-bold">{chuong.tenChuong}</td>
                              )}
                              {mdIndex === 0 && (
                                <td rowSpan={nd.mucDos.length} className="border border-gray-500 p-2 font-semibold">{nd.tenNoiDung}</td>
                              )}
                              <td className={`border border-gray-500 p-2 italic ${mdIndex === 0 ? 'text-green-700' : mdIndex === 1 ? 'text-yellow-700' : 'text-red-700'}`}>
                                {md.tenMucDo}
                              </td>
                              <td className="border border-gray-500 p-2 whitespace-pre-line text-justify">{md.yeuCau}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.nlcBiet}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.nlcHieu}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.nlcVd}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.dsBiet}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.dsHieu}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.dsVd}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.tlnBiet}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.tlnHieu}</td>
                              <td className="border border-gray-500 p-2 text-center break-words">{md.tlnVd}</td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </React.Fragment>
                  ))}

                  {/* TỔNG KẾT TỰ ĐỘNG ĐẾM */}
                  <tr className="bg-blue-100 font-bold text-center">
                    <td className="border border-gray-500 p-2" colSpan={5}>Tổng số câu</td>
                    <td className="border border-gray-500 p-2">{totals.nlcBiet}</td>
                    <td className="border border-gray-500 p-2">{totals.nlcHieu}</td>
                    <td className="border border-gray-500 p-2">{totals.nlcVd}</td>
                    <td className="border border-gray-500 p-2">{totals.dsBiet}</td>
                    <td className="border border-gray-500 p-2">{totals.dsHieu}</td>
                    <td className="border border-gray-500 p-2">{totals.dsVd}</td>
                    <td className="border border-gray-500 p-2">{totals.tlnBiet}</td>
                    <td className="border border-gray-500 p-2">{totals.tlnHieu}</td>
                    <td className="border border-gray-500 p-2">{totals.tlnVd}</td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
