import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { useMutation, useQuery } from "convex/react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { toggleDarkMode } = useTheme();

  const todos = useQuery(api.todos.getTodos);
  console.log(todos);

  const allTodos = useQuery(api.todos.getTodos);
  const createTodo = useMutation(api.todos.createTodo);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const clearAllTodos = useMutation(api.todos.clearAllTodos);

  const handleCreateTodo = () => {
    createTodo({ text: "Hello World" });
  };

  const handleToggleTodo = (id: Id<"todos">) => {
    toggleTodo({ id });
  };

  const handleClearAllTodos = () => {
    clearAllTodos();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.content}>Hello World!!!</Text>

      <TouchableOpacity onPress={toggleDarkMode}>
        <Text style={{ color: "white" }}>Toggle dark mode</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleCreateTodo}>
        <Text style={{ color: "white" }}>Create Todo</Text>
      </TouchableOpacity>

      {allTodos?.map((todo) => (
        <TouchableOpacity
          key={todo._id}
          onPress={() => handleToggleTodo(todo._id)}
        >
          <Text style={{ color: "white" }}>{todo.text}</Text>
          <Text style={{ color: "white" }}>
            {todo.isCompleted ? "Completed" : "Not Completed"}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity onPress={handleClearAllTodos}>
        <Text style={{ color: "white" }}>Clear All Todos</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  content: {
    fontSize: 20,
    fontWeight: "semibold",
    color: "white",
  },
});
