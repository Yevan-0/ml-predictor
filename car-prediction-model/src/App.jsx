import { getData } from "./script.js"
import * as tf from "@tensorflow/tfjs"
import * as tfvis from "@tensorflow/tfjs-vis"

export default function App() {
  getData()
  return (
    <div>Prediction Model</div>
  )
}