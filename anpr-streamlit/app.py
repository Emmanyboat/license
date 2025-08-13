import streamlit as st
import requests
import easyocr
import cv2
import numpy as np
from io import BytesIO

st.title("ANPR System - Streamlit with EasyOCR")

# Initialize EasyOCR reader
reader = easyocr.Reader(['en'], gpu=False)  # Set gpu=True if you have a GPU

# Image upload
uploaded_file = st.file_uploader("Upload a license plate image", type=["jpg", "png", "jpeg"])

if uploaded_file:
    # Display uploaded image
    st.image(uploaded_file, caption="Uploaded Image", width=300)

    # Process image
    if st.button("Process Image"):
        try:
            # Read image
            file_bytes = np.asarray(bytearray(uploaded_file.read()), dtype=np.uint8)
            img = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)

            # Preprocessing with OpenCV
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
            blurred = cv2.GaussianBlur(gray, (5, 5), 0)
            thresh = cv2.adaptiveThreshold(
                blurred, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY_INV, 11, 2
            )

            # Run EasyOCR
            results = reader.readtext(thresh)
            plate_number = ''.join([result[1] for result in results]).replace(' ', '').strip()

            # Display result
            st.success(f"Plate Number: {plate_number}")

            # Save to backend
            files = {"image": uploaded_file.getvalue()}
            response = requests.post("http://localhost:3001/api/plates/upload", files=files, data={"plateNumber": plate_number})
            result = response.json()
            st.image(result['imageUrl'], caption="Stored Image", width=300)
        except Exception as e:
            st.error(f"Error: {str(e)}")

# Display all plates
st.header("Stored Plates")
try:
    response = requests.get("http://localhost:3001/api/plates")
    plates = response.json()
    for plate in plates:
        st.write(f"Plate: {plate['plate_number']} - {plate['timestamp']}")
        st.image(plate['image_url'], width=100)
except Exception as e:
    st.error(f"Error fetching plates: {str(e)}")