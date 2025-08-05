
// 1. Enum с ошибками и их значениями
enum HtmlError {
  OK = 200,
  Redirect = 300,
  BadRequest = 400,
  InternalServerError = 500,
}

// 2. Функция, которая выводит случайную ошибку на основе Math.random
function showHtmlError() {
  const random = Math.floor(Math.random() * 6); // 0, 1, 2, 3, 4, 5

  let error: HtmlError;

  if (random === 0 || random === 1 || random === 2) {
    error = HtmlError.OK;
  } else if (random === 3) {
    error = HtmlError.Redirect;
  } else if (random === 4) {
    error = HtmlError.BadRequest;
  } else {
    error = HtmlError.InternalServerError;
  }

  // Печатаем имя и значение ошибки
  console.log(
    `${HtmlError[error]}: ${error}`
  );
}

// вызов:
showHtmlError();
