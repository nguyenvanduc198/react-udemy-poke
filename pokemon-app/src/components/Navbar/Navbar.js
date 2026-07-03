import React from 'react';
import "./Navbar.css";
import LinearProgress from "@material-ui/core/LinearProgress";

const Navbar = () => {
  const [countOfProgress, setCountOfProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCountOfProgress((oldProgress) => {
        if (100 === oldProgress) return 0;
        return Math.min(oldProgress + Math.random() * 10, 100);
      });
    }, 499);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <nav>
      <div>ポケモン図鑑</div>
      <LinearProgress variant="determinate" value={countOfProgress} />
    </nav>
  );
};

export default Navbar;

// const Navbar = () => {
//   return  <nav>ポケモン図鑑</nav>;
  
// };

// export default Navbar;

// function LinearProgressExample() {
//   const [countOfProgress, setCountOfProgress] = React.useState(0);

//   React.useEffect(() => {
//     const timer = setInterval(() => {
//       setCountOfProgress((oldProgress) => {
//         if (100 === oldProgress) return 0;
//         return Math.min(
//           oldProgress + Math.random() * 10,
//           100
//         );
//       });
//     }, 499);

//     return () => {
//       clearInterval(timer);
//     };
//   }, []);

//   return (
//     <div>
//       <h4>Làm thế nào để hiển thị LinearProgress trong ReactPrJS?</h4>
//       <LinearProgress
//         variant="determinate"
//         value={countOfProgress}
//       />
//     </div>
//   );
// }

// export default LinearProgressExample;
