exports.handler = async (event, context) => {
    // 1. 카카오 서버는 항상 POST 요청으로 데이터를 보냅니다.
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Method Not Allowed" }),
        };
    }

    try {
        // 2. 카카오가 보낸 사용자 입력 데이터 파싱
        const body = JSON.parse(event.body);
        const userUtterance = body.userRequest.utterance; // 사용자가 입력한 말
        console.log(`사용자 발화: ${userUtterance}`);

        // 3. 카카오 i 오픈빌더 전용 JSON 응답 규격 작성
        const responseBody = {
            version: "2.0",
            template: {
                outputs: [
                    {
                        simpleText: {
                            text: `Netlify 서버에서 보낸 답변입니다! "${userUtterance}"라고 입력하셨네요.`
                        }
                    }
                ]
            }
        };

        // 4. 성공 응답 반환
        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify(responseBody)
        };

    } catch (error) {
        console.error(error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Internal Server Error" })
        };
    }
};