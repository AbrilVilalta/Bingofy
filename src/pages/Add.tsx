import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg,
  IonInput,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { cameraOutline, checkmark, shuffle, trashOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import logo from '../assets/logo.png';
import { createPlaylist, getPlaylists } from '../services/musicStorage';
import type { PlayList } from '../types/music';
import { CameraError, PhotoCancelled, takePhotoUrl } from '../utils/camera';
import { randomCover } from '../utils/colors';
import { hapticError, hapticExit, hapticToc } from '../utils/haptics';
import { imageToDataUrl } from '../utils/image';

import './Add.css';

const MAX_NAME = 30;

const defaultName = (): string => `Playlist${getPlaylists().length + 1}`;

interface Props {
  onCreated?: (playlist: PlayList) => void;
}

const Add: React.FC<Props> = ({ onCreated }) => {
  const navigate = useNavigate();
  const [name, setName] = useState(defaultName);
  const [cover, setCover] = useState<string>(randomCover);
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [error, setError] = useState<string>('');

  const removePhoto = () => {
    setPhotoUrl('');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      hapticError();
      setError('Escriu un nom per a la llista.');
      return;
    }

    const duplicated = getPlaylists().some((p) => p.name.toLowerCase().trim() === trimmed.toLowerCase());
    if (duplicated) {
      hapticError();
      setError('Ja tens una llista amb aquest nom.');
      return;
    }

    try {
      const playlist = createPlaylist(trimmed, photoUrl || cover);

      setError('');
      setPhotoUrl('');
      setCover(randomCover());
      setName(defaultName());
      onCreated?.(playlist);
      hapticExit();
      navigate('/home');
    } catch (err) {
      console.error(err);
      hapticError();
      setError("No s'ha pogut desar la playlist. Prova amb una altra foto.");
    }
  };

  const takePhoto = async () => {
    setError('');

    try {
      const url = await takePhotoUrl();
      setPhotoUrl(await imageToDataUrl(url));
      hapticToc();
    } catch (err) {
      if (err instanceof PhotoCancelled) return; // l'usuari ha tancat la càmera: no és un error
      console.error(err);
      hapticError();
      setError(err instanceof CameraError ? err.message : "No s'ha pogut processar la foto.");
    }
  };

return (
  <IonPage>
    <IonHeader>
      <IonToolbar className="toolbar-header">
        <div className="header-brand">
          <IonImg className="logo" src={logo} alt="Bingofy Logo" />
          <IonTitle>Bingofy</IonTitle>
        </div>
      </IonToolbar>
    </IonHeader>

    <IonContent>
      <div className="add-container">

        <div className="add-heading">
          <span>LA TEVA MÚSICA /</span>
          <h1>CREA UNA PLAYLIST</h1>
          <p>Organitza les cançons que més t'agraden.</p>
        </div>

        <form onSubmit={handleSubmit} className="add-form">

          {/* PORTADA */}

          <section className="add-section">
            <h2>PORTADA</h2>

            <div className="cover-editor">

              {photoUrl ? (
                <img
                  className="preview-photo"
                  src={photoUrl}
                  alt="Foto de portada"
                />
              ) : (
                <div
                  className="preview-photo color-preview"
                  style={{ backgroundColor: cover }}
                >
                  <span>B</span>
                </div>
              )}

              <div className="cover-info">
                <h3>Imatge de portada</h3>
                <p>Personalitza la teva playlist.</p>

                <IonButton
                  type="button"
                  className="camera-button"
                  onClick={() => void takePhoto()}
                >
                  <IonIcon icon={cameraOutline} slot="start" />
                  {photoUrl ? 'Canvia la foto' : 'Fer una foto'}
                </IonButton>

                {photoUrl && (
                  <IonButton
                    type="button"
                    fill="outline"
                    color="danger"
                    onClick={removePhoto}
                    className='remove-photo-button'
                  >
                    <IonIcon icon={trashOutline} slot="start" />
                    Treure la foto
                  </IonButton>
                )}

                {!photoUrl && (
                  <IonButton type="button" fill="outline" className='color-button' onClick={() => setCover(randomCover())}>
                    <IonIcon icon={shuffle} slot="start" />
                    Canvia el color
                  </IonButton>
                )}
              </div>

            </div>
          </section>

          {/* NOM */}

          <section className="add-section">
            <h2>NOM DE LA PLAYLIST</h2>

            <IonInput
              className="playlist-input"
              placeholder="Ex. Les meves preferides"
              value={name}
              onIonInput={(e) => setName(e.detail.value ?? '')}
              maxlength={MAX_NAME}
            />

            <p className="input-counter">
              {name.length}/{MAX_NAME}
            </p>
          </section>

          {/* ERROR */}

          {error && (
            <IonText color="danger">
              <p className="add-error">{error}</p>
            </IonText>
          )}

          {/* CREAR */}

          <IonButton
            expand="block"
            type="submit"
            className="create-button"
          >
            <IonIcon icon={checkmark} slot="start" />
            CREAR PLAYLIST
          </IonButton>

        </form>

      </div>
    </IonContent>
  </IonPage>
);

};

export default Add;