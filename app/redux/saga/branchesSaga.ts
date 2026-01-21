import { call, put, takeLatest } from "redux-saga/effects"
import axios from "axios"
import { GET_BRANCHES } from "../actionTypes"
import { APIS, ORGANIZATION_ID, CHANNEL_ID, LOYALTY_ID } from "../../api/ApiList"
import { getInitialToken } from "../../components/utils/CartSetter"

export function* getBranchesWorker() {
  try {

    const token = yield call(getInitialToken)
    const responce = yield call(
      axios.get,
      `${APIS.GET_BRANCHES}?token=${token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${LOYALTY_ID}`,
    )

    yield put({ type: "GET_BRANCHES_SUCCESS", payload: responce.data.data })

  } catch (error) {
    console.log("error", error)
    yield put({ type: "API_ERROR", payload: error })
  }
}
export function* getBranchesWatcher() {
  yield takeLatest(GET_BRANCHES, getBranchesWorker)
}
