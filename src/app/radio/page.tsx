"use client";

import Playlist from '@/components/playlist/playlist';
import {tracks} from '@/app/musicData';
import {useState } from "react";
import styles from './radio.module.css'

export default function Radio() {

    const keys = Object.keys(tracks)
        const [selected, setSelected] = useState<string>(keys[0])

    return (<>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--small-padding)' }}>
                        {keys.map((key) => (
                        <button
                             className={`${styles.radioButton} ${key === selected ? styles.radioButtonSelected : ''}`}                            key={key}
                            type="button"
                            aria-pressed={key === selected}
                            onClick={() => setSelected(key)}
                            >
                            {key}
                        </button>
                        ))}
                    </div>

                    <Playlist tracks={tracks[selected]} />
                    </>

    )

}