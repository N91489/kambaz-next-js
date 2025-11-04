"use client";
import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { setModules, updateModule, editModule } from "./reducer";
import ModulesControls from "./ModulesControls";
import ModuleControlButtons from "./ModuleControlButtons";
import * as coursesClient from "../../client";

interface Lesson {
  _id: string;
  name: string;
  description: string;
  module: string;
}

interface Module {
  _id: string;
  name: string;
  course: string;
  lessons?: Lesson[];
  editing?: boolean;
}

interface RootState {
  modulesReducer: {
    modules: Module[];
  };
}

export default function Modules() {
  const { cid } = useParams();
  const [moduleName, setModuleName] = useState("");
  const { modules } = useSelector((state: RootState) => state.modulesReducer);
  const dispatch = useDispatch();

  const fetchModules = useCallback(async () => {
    const fetchedModules = await coursesClient.findModulesForCourse(
      cid as string
    );
    dispatch(setModules(fetchedModules));
  }, [cid, dispatch]);

  const onCreateModuleForCourse = async () => {
    if (!cid) return;
    const newModule = { name: moduleName, course: cid as string };
    const createdModule = await coursesClient.createModuleForCourse(
      cid as string,
      newModule
    );
    dispatch(setModules([...modules, createdModule]));
    setModuleName("");
  };

  const onRemoveModule = async (moduleId: string) => {
    await coursesClient.deleteModule(moduleId);
    dispatch(setModules(modules.filter((m: Module) => m._id !== moduleId)));
  };

  const onUpdateModule = async (updatedModule: Module) => {
    await coursesClient.updateModule(updatedModule);
    const newModules = modules.map((m: Module) =>
      m._id === updatedModule._id ? updatedModule : m
    );
    dispatch(setModules(newModules));
  };

  useEffect(() => {
    fetchModules();
  }, [fetchModules]);

  return (
    <div style={{ padding: "20px" }}>
      <ModulesControls
        moduleName={moduleName}
        setModuleName={setModuleName}
        addModule={onCreateModuleForCourse}
      />

      <ul id="wd-modules" style={{ listStyle: "none", padding: 0 }}>
        {modules
          .filter((m: Module) => m.course === cid)
          .map((moduleItem: Module) => (
            <li
              key={moduleItem._id}
              className="wd-module"
              style={{ marginBottom: "10px" }}
            >
              <div
                className="wd-title"
                style={{
                  backgroundColor: "#f0f0f0",
                  padding: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <i
                    className="bi bi-grip-vertical"
                    style={{ marginRight: "10px" }}
                  ></i>
                  {!moduleItem.editing && <strong>{moduleItem.name}</strong>}
                  {moduleItem.editing && (
                    <input
                      type="text"
                      value={moduleItem.name}
                      style={{
                        display: "inline-block",
                        width: "50%",
                        padding: "4px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                      onChange={(e) =>
                        dispatch(
                          updateModule({ ...moduleItem, name: e.target.value })
                        )
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          onUpdateModule({ ...moduleItem, editing: false });
                        }
                      }}
                    />
                  )}
                </div>
                <ModuleControlButtons
                  moduleId={moduleItem._id}
                  deleteModule={(moduleId) => onRemoveModule(moduleId)}
                  editModule={(moduleId) => dispatch(editModule(moduleId))}
                />
              </div>

              {moduleItem.lessons && moduleItem.lessons.length > 0 && (
                <ul
                  className="wd-lessons"
                  style={{ listStyle: "none", padding: 0 }}
                >
                  {moduleItem.lessons.map((lesson: Lesson, index: number) => (
                    <li
                      key={lesson._id}
                      className="wd-lesson"
                      style={{
                        borderLeft: "4px solid green",
                        backgroundColor: "white",
                        padding: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: index > 0 ? "2px" : "0",
                      }}
                    >
                      <div>
                        <i
                          className="bi bi-file-text"
                          style={{ marginRight: "10px" }}
                        ></i>
                        <span className="wd-title">{lesson.name}</span>
                      </div>
                      <div>
                        <i className="bi bi-three-dots-vertical"></i>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
      </ul>
    </div>
  );
}
