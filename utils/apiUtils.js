class apiUtils {

    constructor(apiContext,loginPayload) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;

    }

    async getLoggedIn() {
        const apiResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            }
        )
        const jsonApiResponse = await apiResponse.json();
        let token = jsonApiResponse.token;
        this.token = token;
    }


    async createOrder(orderPayload) {

        const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
            data: orderPayload,
            headers: {
                'authorization': this.token,
                'content-type': 'application/json'
            }
        })
        const jsonOrderResponse = await orderResponse.json();
        console.log(jsonOrderResponse);
        const orderId = jsonOrderResponse.orders[0];
        const productId = jsonOrderResponse.productOrderId[0];
        return {orderId,productId,token:this.token};

    }
}

module.exports = {apiUtils};