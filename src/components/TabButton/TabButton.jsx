export default function TabButton({ children, onSelect }) {
	// const handleClick=  function(){
	//     console.log("Hello World!")
	// }
	console.log("TAB BUTTON IS EXECUTING");
	return (
		<li>
			<button onClick={onSelect}>{children}</button>
		</li>
	);
}
