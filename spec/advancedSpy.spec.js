    const createAdvancedSpy =
    require('../src/frameworks/advancedSpy');

    describe("Advanced Spy", () => {

        it("should track calls", () => {

            const spy = createAdvancedSpy({
                response: "OK"
            });

            spy.invoke(1,2);
            spy.invoke(3,4);

            expect(
                spy.getCalls().length
            ).toBe(2);
        });

    });
