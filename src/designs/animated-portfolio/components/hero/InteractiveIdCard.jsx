import { useRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import IdCardConnector from './id-card/IdCardConnector.jsx';
import IdCardPivot from './id-card/IdCardPivot.jsx';
import IdCardHeader from './id-card/IdCardHeader.jsx';
import IdCardDetails from './id-card/IdCardDetails.jsx';
import IdCardBarcode from './id-card/IdCardBarcode.jsx';
import useIdCardMotion from './useIdCardMotion.js';

export default function InteractiveIdCard() {
  const { profile } = usePortfolioData();
  const cardRef = useRef(null);
  const motionState = useIdCardMotion(cardRef);
  const data = profile.data;
  const profileImage = data?.avatar || '/images/jaykish-3d-developer-avatar.webp';

  return (
    <div className="ap-id-stage">
      <IdCardPivot />
      <motion.div
        className="ap-id-suspension"
        style={{ rotate: motionState.swing, transformOrigin: '50% 0%' }}
        {...motionState.handlers}
      >
        <IdCardConnector />
        <motion.div
          ref={cardRef}
          className="ap-id-card"
          style={{
            rotateX: motionState.rotateX,
            rotateY: motionState.rotateY,
            transformPerspective: 1000,
            transformOrigin: '50% 0%',
            '--shine-x': motionState.shineX,
            '--shine-y': motionState.shineY,
          }}
        >
          <IdCardHeader />
          <div className="ap-id-portrait-frame">
            <img
              src={profileImage}
              alt={data?.name ? `Portrait of ${data.name}` : 'Developer portrait'}
            />
            <span className="ap-id-online-dot" />
          </div>
          <div className="ap-id-identity">
            <h2>{data?.name || (profile.loading ? 'Loading…' : '')}</h2>
            <p>{data?.role || ''}</p>
          </div>
          <IdCardDetails profile={data} />
          <IdCardBarcode />
          <span className="ap-id-reflection" aria-hidden="true" />
        </motion.div>
      </motion.div>
      <p className="ap-id-hint">
        Move your cursor to swing the badge, or drag it to pull the card
      </p>
    </div>
  );
}
