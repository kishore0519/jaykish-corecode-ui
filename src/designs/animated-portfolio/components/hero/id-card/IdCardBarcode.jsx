const barcodeBars = [
  2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 1, 4, 2, 1, 3,
  2, 1, 3,
];

function IdCardBarcode() {
  return (
    <div className="ap-id-barcode-wrap" aria-label="Decorative identification barcode">
      <div className="ap-id-barcode" aria-hidden="true">
        {barcodeBars.map((height, index) => (
          <i key={`${height}-${index}`} style={{ height: `${height * 5 + 5}px` }} />
        ))}
      </div>
      <div className="ap-id-card-footer">
        <strong>CORECODE</strong>
        <span>JAYKISH CORECODE</span>
      </div>
    </div>
  );
}

export default IdCardBarcode;
