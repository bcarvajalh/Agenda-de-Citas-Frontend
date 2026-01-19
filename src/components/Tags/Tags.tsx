
interface Tag {
  name: string;
  color: string;
}

const Tag = ({ name, color }: Tag) => {
  return (
    <span 
      className="task-tag-pill"
      style={{ 
        backgroundColor: `${color}25`,
        color: color, 
        border: `1px solid ${color}40`
      }}
    >
      {name}
    </span>
  );
};

export default Tag;