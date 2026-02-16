import React from 'react'
import styles from './Pagination.module.css'

export default function Pagination({onPrev,onNext,canPrev,canNext}){
  return (
    <div className={styles.wrap}>
      <button className="btn secondary" onClick={onPrev} disabled={!canPrev}>Previous</button>
      <div className={styles.spacer} />
      <button className="btn" onClick={onNext} disabled={!canNext}>Next</button>
    </div>
  )
}
