import { useState, useEffect } from 'react'
import { db } from './data/db'
import viteLogo from '/vite.svg'
import reactLogo from './assets/react.svg'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Guitar } from './components/Guitar'

export function App () {

  function initialCart() {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  }

  const [data, setData] = useState(db)
  const [cart, setCart] = useState(initialCart())
  useEffect(() => {
      localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

    function addToCart(guitar) {
        const itemIndex = cart.findIndex((item) => guitar.id === item.id);
        console.log(itemIndex);
        if (itemIndex === -1) {
            guitar.quantity = 1;
            setCart([...cart, guitar]);
        } 
        else {
            const updatedCart = [...cart]
            updatedCart[itemIndex].quantity ++;
            setCart(updatedCart);
        }
        // El estado en React es asincrono
    }

    function calculateTotal() {
        /*let total = 0;
        for (const guitar of cart) {
            total += guitar.price * guitar.quantity;
        }*/
       let total= cart.reduce((total, item) => total + item.price * item.quantity, 0);
        return total;
      }

    function increaseQuantity(id) {
        const updatedCart = cart.map(item => {
            if (item.id === id) {
                return { ...item, quantity: item.quantity + 1 };
            }
            return item;
        });
        setCart(updatedCart);
    }

    function decreaseQuantity(id) {
        const updatedCart = cart
        .map(item => {
            if (item.id === id) {
                return { ...item, quantity: item.quantity - 1 };
            }
            return item
        })
        .filter(item => item.quantity > 0);
        setCart(updatedCart);
    }

    function removeFromCart(id) {
        const updatedCart = cart.filter(item => item.id !== id);
        setCart(updatedCart);
    }

    function clearCart() {
        setCart([]);
    }

  return (
    <>

      <Header cart={cart} total={calculateTotal()} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} removeFromCart={removeFromCart} clearCart={clearCart}/>
        <main className="container-xl mt-5">

            <h2 className="text-center">Nuestra Colección</h2>

            <div className="row mt-5">

              {data.map(guitar => (
                <Guitar guitar={guitar} key={guitar.id} addToCart={addToCart} />
              ))}
            
            </div>
        </main>
      <Footer />

    </>
  )
}
