import streamlit as st
import requests
import traceback

API_URL = "http://localhost:2222/query"

st.set_page_config(page_title="Financial AI", layout="centered")

st.title("📊 Financial Report AI")
st.caption("Ask questions grounded in the Apple 10-K")

question = st.text_input(
    "Ask a financial question",
    placeholder="e.g. What were Apple's net sales in 2023?"
)

if st.button("Ask"):
    if not question.strip():
        st.warning("Please enter a question.")
    else:
        with st.spinner("Analyzing the report..."):
            try:
                response = requests.post(
                    API_URL,
                    json={"question": question},
                    timeout=60
                )
                
                # st.write(f"Status Code: {response.status_code}")
                # st.write(f"Response: {response.text}")
                
                if response.status_code == 200:
                    data = response.json()
                    if "answer" in data:
                        answer_text = data["answer"]
                        
                        # Split by newline and take only the first part (before source)
                        main_answer = answer_text.split("\n(Source:")[0].strip()
                        
                        # Display the clean answer
                        st.success(f"💡 {main_answer}")
                        # st.markdown(f"**{main_answer}**")
                        
                        # Optional: Show source in an expander
                        if "(Source:" in answer_text:
                            source_info = answer_text.split("(Source:")[1].strip().rstrip(")")
                            with st.expander("📚 View Source"):
                                st.caption(f"Source: {source_info}")
                    else:
                        st.error(f"No 'answer' key in response: {data}")
                else:
                    st.error(f"Error {response.status_code}: {response.text}")
                    
            except requests.exceptions.ConnectionError as e:
                st.error("❌ Cannot connect to API. Is the server running on port 2222?")
                st.code(str(e))
            except Exception as e:
                st.error(f"❌ Error: {str(e)}")
                st.code(traceback.format_exc())