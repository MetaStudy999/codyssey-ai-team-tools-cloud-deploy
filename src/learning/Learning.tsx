import { useState } from 'react';
import { lessons, type Lesson } from './lessons';
import './learning.css';

const iconPaths = {
  server: 'M4 4h16v6H4z M4 14h16v6H4z M7 7h.01 M7 17h.01 M11 7h6 M11 17h6',
  layers: 'm12 3 9 5-9 5-9-5 9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
  window: 'M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01',
  route: 'M3 12h18 M15 7l6 5-6 5 M3 12v-4 M3 12v4',
  shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3z M8.5 12l2.5 2.5 4.5-5',
  lock: 'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
  box: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z M4 7.5l8 4.5 8-4.5 M12 12v9 M8 5.25l8 4.5',
  code: 'm8 7-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M2 12h20 M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z'
};

function Diagram({ lesson }: { lesson: Lesson }) {
  const { diagram, id } = lesson;
  const networkLookup = id === 'network';
  const row = networkLookup ? 56 : 16;
  const height = row + 152;
  return (
    <figure className="lesson-diagram">
      <figcaption>{diagram.title}</figcaption>
      <svg viewBox={`0 0 446 ${height}`} role="img" aria-labelledby={`${id}-diagram-title ${id}-diagram-desc`}>
        <title id={`${id}-diagram-title`}>{diagram.title}</title>
        <desc id={`${id}-diagram-desc`}>{diagram.description}</desc>
        <defs>
          <pattern id={`${id}-grid`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" className="lesson-diagram-dot" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="446" height={height} fill={`url(#${id}-grid)`} />
        {networkLookup && (
          <g>
            <path className="lesson-diagram-dns" d="M74 56V29h45 m-7-5 7 5-7 5 M74 56l-5-7 m5 7 5-7" />
            <rect className="lesson-diagram-node" x="121" y="16" width="99" height="26" rx="8" />
            <text className="lesson-diagram-node-detail" x="170" y="34">DNS 조회</text>
          </g>
        )}
        {diagram.flow && (
          <path className="lesson-diagram-connector" d="M136 52h24 m-7-5 7 5-7 5 M285 52h24 m-7-5 7 5-7 5" transform={`translate(0 ${row})`} />
        )}
        {diagram.nodes.map((node, index) => (
          <g key={node.name} transform={`translate(${11 + index * 149} ${row})`}>
            <rect className="lesson-diagram-node" x="0" y="0" width="126" height="104" rx="11" />
            <rect className="lesson-diagram-icon-bg" x="44" y="13" width="38" height="38" rx="8" />
            <path className="lesson-diagram-icon" d={iconPaths[node.icon]} transform="translate(51 20)" />
            <text className="lesson-diagram-node-name" x="63" y="84">{node.name}</text>
            <line className="lesson-diagram-tick" x1="63" y1="105" x2="63" y2="117" />
            <text className="lesson-diagram-node-detail" x="63" y="140">{node.detail}</text>
          </g>
        ))}
      </svg>
      <p>{diagram.description}</p>
    </figure>
  );
}

function Quiz({ lesson }: { lesson: Lesson }) {
  const [answer, setAnswer] = useState<number | null>(null);
  return (
    <details className="lesson-quiz">
      <summary>이해 확인 질문</summary>
      <fieldset>
        <legend>{lesson.question}</legend>
        {lesson.choices.map((choice, index) => (
          <label className="lesson-choice" key={choice}>
            <input
              type="radio"
              name={`${lesson.id}-question`}
              checked={answer === index}
              onChange={() => setAnswer(index)}
            />
            {choice}
          </label>
        ))}
      </fieldset>
      <div className="lesson-feedback" aria-live="polite">
        {answer !== null && (
          <p><strong>{answer === lesson.correct ? '정답입니다.' : '다시 생각해 보세요.'}</strong> {answer === lesson.correct && lesson.explanation}</p>
        )}
      </div>
    </details>
  );
}

export default function Learning() {
  return (
    <div className="learning-content">
      {lessons.map((lesson) => (
        <section className="learning-lesson" id={lesson.id} key={lesson.id} aria-labelledby={`${lesson.id}-heading`}>
          <div className="lesson-heading">
            <div className="lesson-english" lang="en">{lesson.english}</div>
            <h2 id={`${lesson.id}-heading`} tabIndex={-1}>{lesson.name}</h2>
            <p>{lesson.summary}</p>
          </div>
          <div className="lesson-layout">
            <div className="lesson-main">
              <dl className="lesson-concepts">
                {lesson.concepts.map(({ name, detail }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
              <aside className="lesson-application">
                <h3>이번 프로젝트에서</h3>
                <p>{lesson.application}</p>
              </aside>
            </div>
            <div className="lesson-support">
              <Diagram lesson={lesson} />
              <Quiz lesson={lesson} />
            </div>
          </div>
          <div className="lesson-references">
            <span>공식 참고 자료</span>
            <ul>
              {lesson.references.map(({ name, url }) => (
                <li key={url}>
                  <a href={url}>{name}<span aria-hidden="true">↗</span></a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
