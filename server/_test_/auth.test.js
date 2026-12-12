const request = require("supertest");
const app = require("../server.js");

// describe("Authentication API", () => {
//   test("", ()=> {
//     const res = request(app).post().send({})
//   })
//   expect().toBe();
// })


describe("Authentication API", () => {

    test("Login API should respond successfully", async () => {

        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "vinodjangir2701@gmail.com",
                password: "Vinod@95",
            });

        console.log(res.body);

        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);

    });

});