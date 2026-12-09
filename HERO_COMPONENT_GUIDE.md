# Animated Portfolio Hero Components

The hero is split by responsibility so each file stays focused:

- `components/sections/HeroSection.jsx` composes the hero layout.
- `components/hero/HeroContent.jsx` renders the introduction and calls to action.
- `components/hero/HeroSocialLinks.jsx` renders profile social links.
- `components/hero/InteractiveIdCard.jsx` owns pointer tracking and spring-based 3D movement.
- `components/hero/id-card/IdCardConnector.jsx` renders the fixed hanging pin and clip.
- `components/hero/id-card/IdCardHeader.jsx` renders the gradient card header.
- `components/hero/id-card/IdCardDetails.jsx` renders the profile information grid.
- `components/hero/id-card/IdCardBarcode.jsx` renders the decorative barcode and card footer.

The connector remains fixed while the card responds to mouse movement around its top attachment point. Pointer values are spring-smoothed and reset on pointer leave. Touch pointers do not trigger tilt. There is no idle animation. The card uses the same markup and styling in both themes.
