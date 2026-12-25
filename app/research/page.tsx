import { owner } from "../../lib/studies";
import { seo } from "../../lib/seo";
export const metadata = seo(
  "/research",
  "Machine learning research | Sommayadeep Saha",
  "Feature selection leakage, turbofan lifetime estimation and decision trees.",
);
export default function Research() {
  return (
    <article className="reading">
      <h1>Machine learning research</h1>
      <h2>How much can feature selection inflate a score?</h2>
      <p>
        On a 72-sample leukemia expression matrix, I compared selecting features
        before splitting with selecting them inside each training fold. ID3 and
        k-nearest neighbours shared three folds repeated five times. Each cell
        shows the reported increase in macro F1 from allowing leakage.
      </p>
      <table>
        <caption>Leaky minus fold-safe macro F1</caption>
        <thead>
          <tr>
            <th>Classifier</th>
            <th>ANOVA</th>
            <th>Mutual information</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>ID3</th>
            <td>+0.009097</td>
            <td>+0.028769</td>
          </tr>
          <tr>
            <th>k-NN</th>
            <td>+0.005878</td>
            <td>+0.021462</td>
          </tr>
        </tbody>
      </table>
      <p>
        The largest gap appeared with ID3 and mutual information. This single
        dataset illustrates an evaluation problem. It cannot establish clinical
        utility or general model superiority. Data redistribution restrictions
        limit reproduction.
      </p>
      <a href={owner + "/feature-selection-leakage-study"}>
        Study, fold manifests and figures ↗
      </a>
      <h2>How many cycles does a turbofan have left?</h2>
      <p>
        I trained a random forest and a histogram gradient boosting regressor on
        NASA C-MAPSS sensor histories. The training scripts support a 125-cycle
        cap on remaining life. The table compares reported root mean squared
        error in cycles.
      </p>
      <table>
        <caption>Lower RMSE is better</caption>
        <thead>
          <tr>
            <th>Subset</th>
            <th>Forest</th>
            <th>Boosting</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["FD001", 15.8144, 15.6636],
            ["FD002", 16.7837, 16.7263],
            ["FD003", 13.3585, 12.9021],
            ["FD004", 15.1072, 14.9326],
          ].map(([id, a, b]) => (
            <tr key={id}>
              <th>{id}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Boosting reduced RMSE across all four subsets, yet FD004 mean absolute
        error rose from 9.1282 to 9.2128 cycles. The choice depends on how
        heavily large misses matter. Simulated engine data limits conclusions
        about field performance.
      </p>
      <a href={owner + "/turbofan-rul-prediction"}>
        Training commands and results ↗
      </a>
      <h2>Tracing a decision tree</h2>
      <p>
        In a smaller exercise I used categorical weather observations directly,
        choosing each ID3 split by information gain. Running the script with
        sunny, cool, humid and windy conditions returned “No” for playing
        cricket. That single example checks traversal only.
      </p>
      <a href={owner + "/Machine-Learning-/blob/HEAD/id3_cricket.py"}>
        Python implementation ↗
      </a>
    </article>
  );
}
