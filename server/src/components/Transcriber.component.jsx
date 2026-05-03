import { useRef, useState } from 'react';
import { getTranscriber } from './../utilities/ai';
import { read_audio } from '@huggingface/transformers';

function Transcriber({ onTranscribed, onTranscribing, onRecording, isSaving }) {
    const [recording, setRecording] = useState(false);     // recording state
    const [transcribing, setTranscribing] = useState(false); // transcription state

    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);

    async function startRecording() {
        // Reset previous chunks
        chunksRef.current = [];

        // Ask user for mic access
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);

        recorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) {
                chunksRef.current.push(e.data);
            }
        };

        recorder.onstop = async () => {
            try {
                setTranscribing(true);
                onTranscribing(true);
                onRecording(false);

                const blob = new Blob(chunksRef.current, { type: "audio/webm" });
                const url = URL.createObjectURL(blob);
                const audioData = await read_audio(url, 16000);
                URL.revokeObjectURL(url);

                const transcriber = await getTranscriber();
                const output = await transcriber(audioData);

                onTranscribed(output.text);
            } 
            catch (err) {
                console.error("Transcription failed:", err);
            } 
            finally {
                setRecording(false);
                setTranscribing(false);
                onTranscribing(false);
            }
        };

        recorder.start();
        mediaRecorderRef.current = recorder;

        setRecording(true);
        onRecording(true);
    }

    function stopRecording() {
        mediaRecorderRef.current?.stop();
    }

    async function handleToggle() {
        if (recording) {
            stopRecording();
        } else {
            await startRecording();
        }
    }

    return (
        <div className="container" style={{ maxWidth: 720 }}>
            <button
                className={`btn ${recording ? "btn-danger" : "btn-primary"}`}
                onClick={handleToggle}
                disabled={transcribing || isSaving} // disable only during transcription
            >
                {recording ? "Stop Recording" : "Start Recording"}
            </button>
        </div>
    );
}

export default Transcriber;
