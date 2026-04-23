// hoc/withLogger.jsx
const withLogger = (Component) => {
  return function WrappedComponent(props) {
    console.log(`Rendered: ${Component.name}`);
    return <Component {...props} />;
  };
};

export default withLogger;
