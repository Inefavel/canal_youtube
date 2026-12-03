#!/usr/bin/env bash
# Clipes 3D do EP11 (gerados no vidIQ / MiniMax H3). Os .mp4 não vão para o git: rode este script para baixá-los.
set -e; cd "$(dirname "$0")"; B=https://videogen.vidiq.com/d6e7e362-76cf-4ca8-a679-82a1a035d132
curl -sSfo a-notificacoes.mp4 $B/edf04f08-496c-4f7e-9466-6b4d9d74cd08_minimax-470126338768977_6820589e-6075-4346-b25b-a3d13477ca80.mp4
curl -sSfo b-sair-do-grupo.mp4 $B/fb1b6420-1479-4a72-94e6-95f440217ae1_minimax-470125630062710_16036b1f-9b2c-4dc2-abdd-117de60fab56.mp4
curl -sSfo c-paz.mp4 $B/4131f9b6-76d8-456d-988e-6fe6dc15d106_minimax-470126363341069_a244412f-02df-41a6-89be-545038271f6b.mp4
curl -sSfo d-palito-entra.mp4 $B/76c1f6de-41af-4e79-93f4-d1667567dd04_minimax-470126062256414_070d352c-2c52-4fc8-8bca-fd46eea21a36.mp4
curl -sSfo e-sem-querer.mp4 $B/8b95cb64-56ad-43ee-9dda-bf581e55795f_minimax-470126548709632_6f9d6690-9168-4122-bfd5-919eb823bea5.mp4
curl -sSfo f-familia-2.mp4 $B/be4d309e-37b1-4cd1-8e41-4d887618402d_minimax-470125541409148_9ce10624-e7bc-4147-8d40-9f904a13a912.mp4
curl -sSfo g-odeio-bom-dia.mp4 $B/9fceeb4e-2cb9-43c8-86b8-8fa491b5f9f8_minimax-470125988196449_8e53194d-2cee-4e6f-8df7-d69824490c2c.mp4
