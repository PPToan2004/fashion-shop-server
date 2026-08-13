//Create the HTTPS objects
const https = require('https');

const Order = require('../models/order.model');
const orderModel = require('../models/order.model');
const cartModel = require('../models/cart.model');

const create = async (req, res) => {
    const id = req.user.id
    const findCartUser = await cartModel.findOne({ userId: id })
    console.log(findCartUser)
    if(!findCartUser){
        console.log('The shopping cart does not exist')
    }
    if(findCartUser.items.quantity === 0){
        console.log('The shopping cart is empty')
    }
    try {
        const today =
            new Date()
                .toISOString()
                .slice(0, 10)
                .replace(/-/g, "")
        const lastOrder =
            await Order.findOne({
                orderCode: new RegExp(`^OD${today}`)
            }).sort({
                orderCode: -1
            })
        let sequence = 1
        if (lastOrder) {
            sequence = Number(
                lastOrder.orderCode.slice(-4)
            ) + 1
        }

        const orderCode = `OD${today}${String(sequence).padStart(4, '0')}`
        const totalPrice = req.body.items.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        )

        const order = await Order.create({
            orderCode,
            user: id,
            delivery: req.body.delivery,
            items: findCartUser.items,
            paymentMethod: req.body.paymentMethod,
            totalPrice
        })

        findCartUser.items = []
        findCartUser.totalPrice = 0
        await findCartUser.save();
        if (req.body.paymentMethod === 'cod') {
            return res.status(201).json({
                success: true,
                type: 'cod',
                order
            })
        } else if (req.body.paymentMethod === 'momo') {

            //https://developers.momo.vn/#/docs/en/aiov2/?id=payment-method
            //parameters
            var accessKey = 'F8BBA842ECF85';
            var secretKey = 'K951B6PE1waDMi640xX08PD3vg6EkVlz';
            const partnerCode = 'MOMO';
            const orderId = order.orderCode;
            var orderInfo = 'pay with MoMo';
            var redirectUrl = 'http://localhost:5173/account';
            var ipnUrl = 'https://fce4-14-191-222-137.ngrok-free.app/api/orders/momo-callback';
            // var ipnUrl = 'http://localhost:3000/api/orders/momo-callback';

            var requestType = "payWithMethod";
            // var amount = String(order.totalPrice);
            var amount = 10000;
            var requestId = orderId;
            var extraData = '';
            var autoCapture = true;
            var lang = 'vi';

            //before sign HMAC SHA256 with format
            //accessKey=$accessKey&amount=$amount&extraData=$extraData&ipnUrl=$ipnUrl&orderId=$orderId&orderInfo=$orderInfo&partnerCode=$partnerCode&redirectUrl=$redirectUrl&requestId=$requestId&requestType=$requestType
            var rawSignature = "accessKey=" + accessKey + "&amount=" + amount + "&extraData=" + extraData + "&ipnUrl=" + ipnUrl + "&orderId=" + orderId + "&orderInfo=" + orderInfo + "&partnerCode=" + partnerCode + "&redirectUrl=" + redirectUrl + "&requestId=" + requestId + "&requestType=" + requestType;
            //puts raw signature
            console.log("--------------------RAW SIGNATURE----------------")
            console.log(rawSignature)
            //signature
            const crypto = require('crypto');
            var signature = crypto.createHmac('sha256', secretKey)
                .update(rawSignature)
                .digest('hex');
            console.log("--------------------SIGNATURE----------------")
            console.log(signature)

            //json object send to MoMo endpoint
            const requestBody = JSON.stringify({
                partnerCode: partnerCode,
                partnerName: "Test",
                storeId: "MomoTestStore",
                requestId: requestId,
                amount: amount,
                orderId: orderId,
                orderInfo: orderInfo,
                redirectUrl: redirectUrl,
                ipnUrl,
                lang: lang,
                requestType: requestType,
                autoCapture: autoCapture,
                extraData: extraData,
                orderGroupId: '',
                signature: signature
            });

            const options = {
                hostname: 'test-payment.momo.vn',
                port: 443,
                path: '/v2/gateway/api/create',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(requestBody)
                }
            }
            //Send the request and get the response
            const req1 = https.request(options, res1 => {
                console.log(`Status: ${res1.statusCode}`);
                console.log(`Headers: ${JSON.stringify(res1.headers)}`);
                res1.setEncoding('utf8');
                let data = ''
                res1.on('data', (chunk) => {
                    data += chunk
                });
                res1.on('end', () => {
                    try {
                        const result = JSON.parse(data)
                        console.log("MoMo Response:", result)
                        console.log(JSON.stringify(result, null, 2))
                        return res.status(201).json({
                            success: true,
                            type: 'momo',
                            payUrl: result.payUrl,
                            order
                        })
                    } catch (err) {
                        console.log(err)
                    }
                });
            })

            req1.on('error', (e) => {
                console.log(`problem with request: ${e.message}`);
            });
            // write data to request body
            console.log("Sending....")
            req1.write(requestBody);
            req1.end();
        }

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const momoCallback = async (req, res) => {
    try {
        const {
            orderId,
            resultCode,
            transId
        } = req.body

        console.log('====MoMo Callback=====')
        console.log(req.body)

        if (Number(resultCode) !== 0) {
            return res.status(400).json({
                message: "Payment failed"
            })
        }
        const order = await Order.findOne({
            orderCode: orderId
        })
        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            })
        }

        if (Number(resultCode) == 0) {
            order.transactionId = String(transId)
            order.paymentStatus = 'paid'
            order.status = 'confirmed'
            await order.save()

            const cart = await cartModel.findOne({
                userId : order.user
            })
            if(cart){
                cart.items = []
                cart.totalPrice = 0
                await cart.save()
            }
        }
        return res.status(200).json({
            message: "success",
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const show = async (req, res) => {
    try {
        const data = await Order.find({
            user: req.user.id
        }).sort({
            createdAt: -1
        })
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { create, show, momoCallback }