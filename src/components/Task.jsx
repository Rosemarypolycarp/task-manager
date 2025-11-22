import "../style/Task.css";
import DeleteIcon from "@mui/icons-material/Delete";

function Task({ title, description, priority, completed }) {
  return (
    <div className="single-task">
      <input
        type="checkbox"
        id="vehicle1"
        name="vehicle1"
        value="Bike"
        style={{ width: "5%" }}
      />
      <div className="task-title-desc">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="task-priority-delete">
        <button>{priority}</button>
        <DeleteIcon color="error" />
      </div>
    </div>
  );
}

export default Task;
