import { createStore, applyMiddleware, compose } from "redux"
import createSagaMiddleware from "redux-saga"
import rootSaga from "./sagas"
import rootReducer from "./reducers"
const sagaMiddleware = createSagaMiddleware()
const middleware = [sagaMiddleware]

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
const middileWareEnhancer = composeEnhancers(applyMiddleware(...middleware))

const store = createStore(rootReducer, middileWareEnhancer)

sagaMiddleware.run(rootSaga)

export default store
