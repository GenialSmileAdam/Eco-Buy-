const CartItem = ({ item }) => {
  return <article>{item?.product?.name}</article>;
};

export default CartItem;
