import Image from 'next/image';

import type { MCQStimulusProps } from '../types';

import { extractText, extractImage } from '../utils';

const MCQStimulus = ({ stimulus, photoUrl, questionNo }: MCQStimulusProps) => {
    const stimulusText = extractText(stimulus);
    const stimulusImage = photoUrl || extractImage(stimulus);

    if (!stimulusText && !stimulusImage) {
        return null;
    }

    return (
        <div className="mcq-stimulus">
            <div className="mcq-stimulus__header">
                <span className="mcq-stimulus__label">উদ্দীপক</span>

                <span className="mcq-stimulus__question-no">
                    প্রশ্ন {questionNo}
                </span>
            </div>

            {stimulusText && (
                <div className="mcq-stimulus__text">{stimulusText}</div>
            )}

            {stimulusImage && (
                <div className="mcq-stimulus__image-wrapper">
                    <Image
                        src={stimulusImage}
                        alt={`প্রশ্ন ${questionNo} এর উদ্দীপক`}
                        width={800}
                        height={500}
                        className="mcq-stimulus__image"
                        unoptimized
                    />
                </div>
            )}
        </div>
    );
};

export default MCQStimulus;
