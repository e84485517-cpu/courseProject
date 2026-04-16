"use client";

import { useRef, useEffect } from "react";
import { movies } from "@/data/movies";
import styles from "./MovieCarousel.module.css";

export default function MovieCarousel() {

  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if(scrollRef.current){
      scrollRef.current.scrollLeft -= 300;
    }
  };

  const scrollRight = () => {
    if(scrollRef.current){
      scrollRef.current.scrollLeft += 300;
    }
  };

  useEffect(()=>{

    const auto = setInterval(()=>{
      if(scrollRef.current){
        scrollRef.current.scrollLeft += 300;

        if(
          scrollRef.current.scrollLeft >=
          scrollRef.current.scrollWidth - scrollRef.current.clientWidth
        ){
          scrollRef.current.scrollLeft = 0;
        }
      }
    },4000);

    return ()=> clearInterval(auto);

  },[]);

  return(

    <section className={styles.section}>

      <button className={styles.left} onClick={scrollLeft}>‹</button>

      <div className={styles.carousel} ref={scrollRef}>

        {movies.map(movie=>(
          <div className={styles.card} key={movie.id}>

            <img src={movie.poster}/>

            <h3>{movie.title}</h3>

          </div>
        ))}

      </div>

      <button className={styles.right} onClick={scrollRight}>›</button>

    </section>

  );
}