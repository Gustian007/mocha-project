import { expect } from "chai";
import fetch from "node-fetch";
import Ajv from "ajv";

describe("Fake Store API Tests", function () {

    it("READ - Get Single Product", async function () {

        const response = await fetch(
            "https://fakestoreapi.com/products/1"
        );

        const body = await response.json();

        expect(response.status).to.equal(200);

        const schema = {
            type: "object",
            properties: {
                id: { type: "number" },
                title: { type: "string" },
                price: { type: "number" }
            },
            required: ["id", "title", "price"]
        };

        const ajv = new Ajv();
        const validate = ajv.compile(schema);

        expect(validate(body)).to.equal(true);

    });

    it("CREATE - Create New Product", async function () {

        const response = await fetch(
            "https://fakestoreapi.com/products",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: "QA Engineer Notebook",
                    price: 99.99
                })
            }
        );

        const body = await response.json();

        expect(response.status).to.equal(201);

        const schema = {
            type: "object",
            properties: {
                id: { type: "number" },
                title: { type: "string" },
                price: { type: "number" }
            },
            required: ["id", "title", "price"]
        };

        const ajv = new Ajv();
        const validate = ajv.compile(schema);

        expect(validate(body)).to.equal(true);

    });

});