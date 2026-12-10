import { Network } from '@capacitor/network';
import { IonToast } from '@ionic/react';
import { useEffect, useState } from 'react';

type Avis = { text: string; color: 'warning' | 'success' | 'danger' };

interface AvisConnexioProps {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  avisExtern?: string | null; // errors de l'app (reproducció, API, desar...)
  onAvisExternTancat?: () => void;
}

export const AvisConnexio: React.FC<AvisConnexioProps> = ({
  audioRef,
  avisExtern = null,
  onAvisExternTancat,
}) => {
  const [avis, setAvis] = useState<Avis | null>(null);

  // Avisos que vénen de fora
  useEffect(() => {
    if (avisExtern) setAvis({ text: avisExtern, color: 'danger' });
  }, [avisExtern]);

  useEffect(() => {
    const audio = audioRef.current;
    let canvis: number[] = [];
    let waitTimer: ReturnType<typeof setTimeout> | undefined;
    let handle: { remove: () => Promise<void> } | undefined;
    let desmuntat = false;
    let estavaOffline = false;

    // Estat inicial
    Network.getStatus().then((s) => {
      if (!s.connected && !desmuntat) {
        estavaOffline = true;
        setAvis({ text: 'Sense connexió a internet.', color: 'warning' });
      }
    });

    // Canvis de xarxa
    Network.addListener('networkStatusChange', (status) => {
      if (!status.connected) {
        estavaOffline = true;
        setAvis({ text: 'Sense connexió a internet.', color: 'warning' });
        return;
      }
      if (estavaOffline) {
        estavaOffline = false;
        setAvis({ text: 'Connexió recuperada.', color: 'success' });
      }
      const now = Date.now();
      canvis = [...canvis.filter((t) => now - t < 30000), now];
      if (canvis.length >= 3) {
        setAvis({
          text: 'La connexió és inestable. La música pot tallar-se.',
          color: 'warning',
        });
        canvis = [];
      }
    }).then((h) => {
      if (desmuntat) h.remove();
      else handle = h;
    });

    // Àudio
    const onWaiting = () => {
      clearTimeout(waitTimer);
      waitTimer = setTimeout(
        () =>
          setAvis({
            text: "La connexió és lenta. La cançó s'està carregant...",
            color: 'warning',
          }),
        3000
      );
    };
    const onOk = () => clearTimeout(waitTimer);
    const onError = () =>
      setAvis({
        text: "No s'ha pogut reproduir la cançó. Pot haver caducat o no hi ha connexió.",
        color: 'danger',
      });

    const events: [string, () => void][] = [
      ['waiting', onWaiting],
      ['playing', onOk],
      ['canplay', onOk],
      ['pause', onOk],
      ['ended', onOk],
      ['error', onError],
    ];
    events.forEach(([e, fn]) => audio?.addEventListener(e, fn));

    return () => {
      desmuntat = true;
      clearTimeout(waitTimer);
      handle?.remove();
      events.forEach(([e, fn]) => audio?.removeEventListener(e, fn));
    };
  }, [audioRef]);

  return (
    <IonToast
      isOpen={avis !== null}
      message={avis?.text ?? ''}
      duration={4000}
      color={avis?.color ?? 'warning'}
      position="top"
      onDidDismiss={() => {
        setAvis(null);
        onAvisExternTancat?.();
      }}
    />
  );
};