# minibio-app-react

## Executando localmente e lendo o QR Code no Expo Go

1. Instale as dependências na pasta do app:

   ```bash
   cd minibio
   npm install
   ```

2. Inicie o servidor de desenvolvimento do Expo:

   ```bash
   npm start
   ```

   O Expo CLI abrirá a interface interativa no terminal com o QR Code. Caso esteja usando o Android Studio, você também pode usar `npm run android` para abrir o emulador automaticamente.

3. Abra o aplicativo Expo Go no seu dispositivo físico, toque em **Scan QR code** e aponte a câmera para o código mostrado no terminal. Certifique-se de que o computador e o celular estejam na mesma rede Wi-Fi.

4. Se preferir, pressione `w` no terminal para abrir a versão web no navegador ou `s` para alternar o tipo de código gerado.

### Scripts úteis

- `npm start`: inicia o Expo em modo interativo com QR Code.
- `npm run android`: abre o app diretamente em um emulador Android configurado.
- `npm run ios`: abre o app em um simulador iOS (macOS apenas).
- `npm run web`: executa a versão web do projeto.