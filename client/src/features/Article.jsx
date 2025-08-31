import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { motion } from 'framer-motion'; // ✅ Framer Motion
import { Link } from 'react-router-dom';
import Card from '../components/Card';

function Article() {
const [article, setArticle] = useState([]);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await axios.get('http://localhost:3000/article');
        setArticle(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchArticle();
  }, []);
  return (
//     <section className=" bg-[url('./assets/images/bgpattern-min.jpg')] bg-cover bg-center bg-no-repeat px-10 pb-48 pt-24 flex flex-col items-center bg-white">
//         <div className='mb-24 w-1/4 border-b-4 border-green-900'>
//             <p className='text-5xl  font-bold mb-4 '>ARTICLES </p>
//             <p className='
//             mb-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio, adipisci.</p>
//         </div>
// <div className='flex gap-5'>
//       {
//         mapData(eventItems,'article')
//       }
//     </div>
//     </section>

  <section className="   bg-gradient-to-b from-white via-yellow-50 to-lightGold p-10 pb-48 pt-24  flex flex-col items-center text-center">
      {/* Title */}
      <div className="mb-16 max-w-xl">
        <p className="text-5xl font-bold mb-4 text-green-900 border-b-4 border-green-900 inline-block">ARTICLES</p>
        <p className="text-gray-700">Join us in our latest gatherings, discussions, and community events.</p>
      </div>

      {/* Event Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {article.map((item, index) => (
          <motion.div
            key={item.Article_ID}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Link to={`article/${item.Article_ID}`}>
              <Card
                Img={item.Img}
                Title={item.Title}
                S_Description={item.Sub_Content}
                variant="event"
              />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>

    
  )
}

export default Article
