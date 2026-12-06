# Приветственная страница ConspectIsland

Отдельный статический сайт для гостей [ConspectIsland](https://github.com/darkwhitezero/conspectisland). Публикуется из каталога `docs` ветки `main` на [GitHub Pages](https://darkwhitezero.github.io/conspectisland-welcome/).

## Локальный запуск

Из корня этого репозитория запустите статический сервер:

```powershell
py -m http.server 4173 --bind 127.0.0.1 --directory docs
```

Откройте `http://localhost:4173/`. Кнопки будут вести на вход и регистрацию основного приложения на порту 5173. Для полного сценария запустите фронтенд ConspectIsland на `http://localhost:5173/` с настройкой `VITE_WELCOME_URL=http://localhost:4173/`.

## Подключение опубликованного приложения

Когда у ConspectIsland появится публичный HTTPS-адрес, укажите его в `APP_BASE_URL` в `docs/app-config.js`. Если приложение размещено в подкаталоге, включите подкаталог в адрес. В настройках сборки основного фронтенда задайте `VITE_WELCOME_URL=https://darkwhitezero.github.io/conspectisland-welcome/`. После обеих публикаций гость с главной попадёт на этот сайт и сможет перейти к нужной форме.

Шрифт Nunito распространяется по [SIL Open Font License](docs/assets/nunito-OFL.txt).
