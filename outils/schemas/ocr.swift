import Vision
import AppKit
// usage: ocr image.png → JSON [[texte, x, y, w, h], ...] (fractions, origine en haut à gauche)
let url = URL(fileURLWithPath: CommandLine.arguments[1])
let img = NSImage(contentsOf: url)!
var r = CGRect(origin: .zero, size: img.size)
let cg = img.cgImage(forProposedRect: &r, context: nil, hints: nil)!
let req = VNRecognizeTextRequest()
req.recognitionLevel = .accurate
req.recognitionLanguages = ["fr-FR", "en-US"]
req.usesLanguageCorrection = false
try! VNImageRequestHandler(cgImage: cg).perform([req])
var out: [[Any]] = []
for o in req.results ?? [] {
  guard let c = o.topCandidates(1).first else { continue }
  let b = o.boundingBox
  out.append([c.string, b.minX, 1 - b.maxY, b.width, b.height])
}
print(String(data: try! JSONSerialization.data(withJSONObject: out), encoding: .utf8)!)
