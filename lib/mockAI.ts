// lib/mockAI.ts – Simulated AI responses (swap these for real API calls)

import { MOCK_OBJECTS, getRandomScene, getRandomOCR } from './mockData'

export interface DetectedObject {
  id: number
  name: string
  confidence: number
  distance: string
  direction: string
  bbox: { x: number; y: number; w: number; h: number }
  color: string
}

export interface SceneDescription {
  text: string
  objects: string[]
  hazards: string[]
  confidence: number
}

export interface OCRResult {
  type: string
  text: string
  confidence: number
}

// Simulates YOLOv8 object detection
export async function detectObjects(imageData: ImageData | null): Promise<DetectedObject[]> {
  await sleep(800 + Math.random() * 400)
  // Return random subset of mock objects to simulate varying detections
  const count = 2 + Math.floor(Math.random() * 3)
  return MOCK_OBJECTS.slice(0, count).map(obj => ({
    ...obj,
    confidence: +(obj.confidence * (0.9 + Math.random() * 0.2)).toFixed(1),
  }))
}

// Simulates Gemini Vision scene description
export async function describeScene(imageBase64?: string): Promise<SceneDescription> {
  await sleep(1200 + Math.random() * 600)
  const text = getRandomScene()
  return {
    text,
    objects: ['Sidewalk', 'Parked Car', 'Pedestrian', 'Store Entrance'],
    hazards: ['Moving person at 2m'],
    confidence: 91.5 + Math.random() * 5,
  }
}

// Simulates EasyOCR text extraction
export async function extractText(imageBase64?: string): Promise<OCRResult> {
  await sleep(1000 + Math.random() * 500)
  const result = getRandomOCR()
  return {
    ...result,
    confidence: 92 + Math.random() * 7,
  }
}

// Simulates currency recognition
export async function detectCurrency(imageBase64?: string): Promise<{ denomination: number; confidence: number }> {
  await sleep(700 + Math.random() * 300)
  const denominations = [10, 20, 50, 100, 200, 500, 2000]
  const denomination = denominations[Math.floor(Math.random() * denominations.length)]
  return {
    denomination,
    confidence: 88 + Math.random() * 10,
  }
}

// Simulates face recognition
export async function recognizeFace(imageBase64?: string): Promise<{ name: string; relation: string; confidence: number } | null> {
  await sleep(900 + Math.random() * 400)
  const faces = [
    { name: 'Mother', relation: 'Family', confidence: 94.2 },
    { name: 'Father', relation: 'Family', confidence: 91.8 },
    { name: 'Priya', relation: 'Friend', confidence: 87.3 },
  ]
  if (Math.random() > 0.2) {
    return faces[Math.floor(Math.random() * faces.length)]
  }
  return null
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}
