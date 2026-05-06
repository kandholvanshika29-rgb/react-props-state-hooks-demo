import PropsExample from "./components/PropsExample";
import ClassStateExample from "./components/ClassStateExample";
import UseStateExample from "./components/UseStateExample";
import UseEffectExample from "./components/UseEffectExample";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Concepts Assignment</h1>

      <hr />

      <h2>1. Props Example</h2>
      <PropsExample name="Student" />

      <hr />

      <h2>2. State Example</h2>
      <ClassStateExample />

      <hr />

      <h2>3. useState Example</h2>
      <UseStateExample />

      <hr />

      <h2>4. useEffect Example</h2>
      <UseEffectExample />
    </div>
  );
}
export default App;
