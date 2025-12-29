import { useWindowSize } from "../hooks";

export const CustomHooksPage = () => {

  const { width, height } = useWindowSize();

  return (<div className="bg-white rounded-lg shadow p-4">
    <h1 className="text-3xl font-bold text-gray-900 mb-6">Custom Hooks</h1>
    <h2 className="text-xl font-bold text-gray-900 mb-3">useWindowSize</h2>
    <p>Current window size:  {width < 768 ? 'Mobile' : 'Desktop'}</p>
    <ul>
      <li>Width: {width}px</li>
      <li>Height: {height}px</li>
    </ul>
  </div>);
};