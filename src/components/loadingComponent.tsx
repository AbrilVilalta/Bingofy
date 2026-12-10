import { IonItem, IonList, IonListHeader, IonSkeletonText } from "@ionic/react";
import './loadingComponent.css';

export function Loading(): React.JSX.Element {

    return (
        <IonList className='skeleton-wrapp'>
            <IonListHeader>
              <IonSkeletonText animated={true} style={{ width: '80px' }}></IonSkeletonText>
            </IonListHeader>
            <div className='home-skeleton'>
              {[1, 2, 3].map((item) => (
                <div key={item}>
                  <IonItem>
                    <div className="song-skeleton">
                      <IonSkeletonText
                        animated={true}
                        className="skeleton-cover"
                      />

                      <h3>
                        <IonSkeletonText animated={true} style={{ width: '90%' }} />
                      </h3>

                      <p>
                        <IonSkeletonText animated={true} style={{ width: '65%' }} />
                      </p>

                      <p>
                        <IonSkeletonText animated={true} style={{ width: '25%' }} />
                      </p>
                    </div>
                  </IonItem>
                </div>
              ))}
            </div>
        </IonList>
    )

}