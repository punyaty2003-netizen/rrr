import joblib
model=joblib.load('models/model.pkl')
sample=[[0.1,18,2.31,0,0.53,6.57,65.2,4.09,1,296,15.3,396.9,4.98]]
print(model.predict(sample))
