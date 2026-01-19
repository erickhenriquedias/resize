use wasm_bindgen::prelude::*;
use image::imageops::FilterType;
use std::io::Cursor;

#[wasm_bindgen]
pub fn process_image(data: &[u8], width: u32, height: u32, is_grayscale: bool) -> Result<Vec<u8>, JsValue> {
    console_error_panic_hook::set_once();
    
    // Load the image from memory
    let img = image::load_from_memory(data)
        .map_err(|e| JsValue::from_str(&format!("Failed to load image: {}", e)))?;

    // Apply grayscale if requested
    let processed = if is_grayscale {
        img.grayscale()
    } else {
        img
    };

    // Resize to specified dimensions (preserving aspect ratio)
    let resized = processed.resize(width, height, FilterType::Lanczos3);

    // Write output to a buffer as PNG
    let mut buffer = Cursor::new(Vec::new());
    resized.write_to(&mut buffer, image::ImageOutputFormat::Png)
        .map_err(|e| JsValue::from_str(&format!("Failed to write image: {}", e)))?;

    Ok(buffer.into_inner())
}
