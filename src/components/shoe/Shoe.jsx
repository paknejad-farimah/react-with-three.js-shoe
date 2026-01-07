import {useEffect,React} from 'react';
import Geos from '../../geos';
import { Canvas } from '@react-three/fiber';
import { Leva } from 'leva';
import './shoe.css'



function Shoe() {
  const handleAddToCart = async () => {
    const cartItem = {
      productName: "کفش سفارشی",
      price: 500000,  
      color: shoeConfig.color,
      quantity: 1,
      userId: 1,    
    };
  
    try {
      await addToCart(cartItem);
      alert("کفش با موفقیت به سبد خرید اضافه شد!");
    } catch (error) {
      alert("مشکلی در ذخیره سبد خرید پیش آمد!");
    }
  };
  return (
    <>
    
    <button onClick={handleAddToCart} className='btn-price'>add to card</button>

    <Leva
         collapsed 
         titleBar={{
          title:'change color',
        
          position: { x: 0, y: 40 }}}
        oneLineLabels   
        initial={{ x: -20, y: 40 }}
        position={{ x:-20, y: 40 }} 
        // titleBar={{ position: { x: 0, y: 40 } }}   
      />
{/* <button style={{top:'30px'}}>order registration</button> */}
      <Canvas  
camera={{
  position:[1,1,1],
  fov:35,
  near:0.01,
  far:10

}}>
  <Geos/>
</Canvas>
    </>
  );
}

export default Shoe;
