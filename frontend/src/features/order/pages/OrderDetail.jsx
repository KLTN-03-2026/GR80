// filepath: src/features/order/pages/OrderDetail.jsx
import { useParams } from 'react-router-dom';

const OrderDetail = () => {
  const { id } = useParams();
  return (
    <div>
      <h1>Chi tiết đơn hàng #{id}</h1>
    </div>
  );
};

export default OrderDetail;