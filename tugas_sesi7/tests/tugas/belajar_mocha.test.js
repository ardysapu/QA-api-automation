import fetch from "node-fetch"
import { expect } from "chai";
import Ajv from "ajv";

import schema_getuser from "../schema/getUserSchema.js";
import schema_createnewuser from "../schema/createUserSchema.js";

describe("API Test Suite Reqres", function () {

    it("Get single user", async function () {

        const hasil = await fetch(
  "https://reqres.in/api/users/2",
  {
    headers: {
      "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00"
    }
  }
);

        expect(hasil.status).to.equal(200);

        const body = await hasil.json();

        const ajv = new Ajv();
        const validate = ajv.compile(schema_getuser);

        const valid = validate(body);

        expect(valid).to.equal(true);

    });

    it("Create new User", async function () {

        const newUser = {
            name: "Morpheus",
            job: "leader"
        };

        const hasil = await fetch(
            "https://reqres.in/api/users",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
		           "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00"
                },
                body: JSON.stringify(newUser)
            }
        );

        expect(hasil.status).to.equal(201);

        const body = await hasil.json();

        const ajv = new Ajv();
        const validate = ajv.compile(schema_createnewuser);

        const valid = validate(body);

        expect(valid).to.equal(true);

    });

});