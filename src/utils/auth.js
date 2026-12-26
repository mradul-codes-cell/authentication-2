import jwt from 'jsonwebtoken'
import config from '../config/config.js'

export const generatetokens = ({userId}) => {

    const accesstoken = jwt.sign(
        {userId},
        config.ACCESS_TOKEN_SECRET,
        {expiresIn: "15m"}
    )

    const refreshtoken = jwt.sign(
        {userId},
        config.REFRESH_TOKEN_SECRET,
        {expiresIn: "7d"}
    )

    return {accesstoken, refreshtoken}
}

export const verifyaccesstoken = (token) => {
    return jwt.verify(token, config.ACCESS_TOKEN_SECRET)
}

export const verifyrefreshtoken = (token) => {
    return jwt.verify(token, config.REFRESH_TOKEN_SECRET)
}