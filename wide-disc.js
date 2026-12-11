// Asset: wide_disc | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Wide rotating minigame disc obstacle with drive gear pedestal, 512px top chevron graphic, and modular bumper pods.
export const meta = {
  id: 'wide_disc',
  name: 'Wide Disc',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_platform', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'obstacle', 'disc', 'turntable', 'spinner', 'arcade', 'party'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of spinning hub or central pylon for placing trophies, beacons, or pickups',
    slot_1: 'Left deck surface mount on the rotating disc for co-spinning props or powerups',
    slot_2: 'Right deck surface mount on the rotating disc for co-spinning props or powerups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'neon_mint', 'royal_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    discRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    bumperCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasCenterPillar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Coral Spinner',
      values: { colorway: 'arcade_coral', accentColor: '', discRadius: 1.65, bumperCount: 4, hasCenterPillar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat Disc',
      values: { colorway: 'neon_mint', accentColor: '', discRadius: 1.20, bumperCount: 0, hasCenterPillar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mega Turntable',
      values: { colorway: 'royal_cobalt', accentColor: '', discRadius: 2.20, bumperCount: 6, hasCenterPillar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Arena Disc',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', discRadius: 1.75, bumperCount: 4, hasCenterPillar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dual-Bumper Open Deck',
      values: { colorway: 'neon_mint', accentColor: '#FF9E2C', discRadius: 1.90, bumperCount: 2, hasCenterPillar: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'spinning_sweeper_bar',
    'bouncy_bumper_post',
    'tilting_seesaw_plank',
    'arcade_finish_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'neon_mint', 'royal_cobalt'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const discRadius = clamp(options.discRadius, 1.20, 2.20, 1.65);
  const rawBumperCount = clampInt(options.bumperCount, 0, 6, 4);
  const bumperCount = Math.round(rawBumperCount / 2) * 2;
  const hasCenterPillar = options.hasCenterPillar !== undefined ? Boolean(options.hasCenterPillar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, discRadius, bumperCount, hasCenterPillar, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    arcade_coral: { deck: '#E85A4F', trim: '#FFF3E2', dark: '#363D49', metal: '#D4A24C', cushion: '#FFB703', glow: '#00E5FF', stripe: '#C93B4B' },
    neon_mint:    { deck: '#2EC4B6', trim: '#F6F9FC', dark: '#2F3640', metal: '#B8C4D0', cushion: '#FF6B6B', glow: '#FF9E2C', stripe: '#1F9D91' },
    royal_cobalt: { deck: '#2F6FD6', trim: '#FFE66D', dark: '#2B303A', metal: '#D4A24C', cushion: '#C93B4B', glow: '#FF3B6B', stripe: '#2252A3' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDisc = discRadius * S;
  const baseH = 0.20 * S;
  const neckH = 0.08 * S;
  const slewY = baseH + neckH;
  const discThick = 0.15 * S;
  const inlayH = 0.014 * S;
  const discTopY = discThick + inlayH;
  const rPedestalFoot = Math.max(0.58 * S, rDisc * 0.46);
  const rPedestalNeck = Math.max(0.36 * S, rDisc * 0.28);
  const rBearing = rPedestalNeck * 1.08;
  const rHub = Math.max(0.26 * S, rDisc * 0.19);
  const rBumper = 0.145 * S;
  const pillarH = 0.42 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rDisc, baseH, neckH, slewY, discThick, inlayH, discTopY,
    rPedestalFoot, rPedestalNeck, rBearing, rHub, rBumper, pillarH,
    bumperCount, hasCenterPillar, smoothVal
  });

  const matDeck = makeMat('mat_disc_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_disc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06
  });
  const matDark = makeMat('mat_disc_base_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_disc_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matCushion = makeMat('mat_disc_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.56, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_disc_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_disc_beacon_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_disc_deck) matByName.mat_disc_deck.color.set(p.deck);
    if (matByName.mat_disc_trim) matByName.mat_disc_trim.color.set(p.trim);
    if (matByName.mat_disc_base_dark) matByName.mat_disc_base_dark.color.set(p.dark);
    if (matByName.mat_disc_metal) matByName.mat_disc_metal.color.set(p.metal);
    if (matByName.mat_disc_cushion) matByName.mat_disc_cushion.color.set(p.cushion);
    if (matByName.mat_disc_emissive) {
      matByName.mat_disc_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_disc_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_disc_emissive, gHex, 1.45);
    }
  });

  const segMain = lodSeg(32, 20);
  const segSub = lodSeg(18, 12);

  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPedestalFoot, 0],
    [L.rPedestalFoot * 1.02, 0.04 * S],
    [L.rPedestalFoot * 0.94, 0.08 * S],
    [L.rPedestalNeck * 1.12, L.baseH - 0.02 * S],
    [L.rPedestalNeck, L.baseH],
    [0, L.baseH]
  ], segMain));
  const pedestalFoot = markNamedPart(makeMesh('disc_pedestal_foot', pedestalGeo, matDark));
  animGroup.add(pedestalFoot);
  pedestalGeo.dispose();

  const stabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.085 * S, 0.28 * S, 0.022 * S, 2, L.smoothVal));
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
  ], 8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rFootPos = L.rPedestalFoot * 0.94;
    const fx = Math.sin(ang) * rFootPos;
    const fz = Math.cos(ang) * rFootPos;
    const stab = makeMesh(`disc_stabilizer_${i + 1}`, stabGeo, matTrim);
    stab.position.set(fx, 0.0425 * S, fz);
    stab.rotation.y = ang;
    animGroup.add(stab);

    const bolt = makeMesh(`disc_anchor_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.sin(ang) * (rFootPos + 0.045 * S), 0.078 * S, Math.cos(ang) * (rFootPos + 0.045 * S));
    animGroup.add(bolt);
  }
  stabGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH - 0.015 * S],
    [L.rBearing, L.baseH - 0.015 * S],
    [L.rBearing * 1.03, L.baseH + 0.02 * S],
    [L.rBearing * 0.94, L.slewY + 0.025 * S],
    [0, L.slewY + 0.025 * S]
  ], segMain));
  const slewCollar = markNamedPart(makeMesh('disc_slew_collar', collarGeo, matMetal));
  animGroup.add(slewCollar);
  collarGeo.dispose();

  const gearPts = makeCogPoints(18, L.rBearing + 0.042 * S, L.rBearing - 0.008 * S, 0.46);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.036 * S, 0.005 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const slewGear = markNamedPart(makeMesh('disc_slew_gear', gearGeo, matDark));
  slewGear.position.set(0, L.baseH + L.neckH * 0.45, 0);
  animGroup.add(slewGear);
  gearGeo.dispose();

  const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.24 * S, 0.026 * S, 2, L.smoothVal));
  const motorBox = markNamedPart(makeMesh('disc_drive_motor', motorGeo, matCushion));
  const motorZ = -(L.rPedestalFoot * 0.88 + 0.06 * S);
  motorBox.position.set(0, 0.095 * S, motorZ);
  animGroup.add(motorBox);
  motorGeo.dispose();

  makeStrutBetween('disc_motor_conduit', [0, 0.14 * S, motorZ + 0.06 * S], [0, L.baseH + 0.02 * S, -L.rPedestalNeck * 0.82], [0.024 * S, 0.024 * S], matMetal, {
    embed: 0.02 * S, radialSeg: 10, parent: animGroup
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.slewY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBearing * 0.92, 0],
    [L.rDisc * 0.84, 0.016 * S],
    [L.rDisc * 0.96, 0.032 * S],
    [L.rDisc, 0.060 * S],
    [L.rDisc, L.discThick - 0.028 * S],
    [L.rDisc * 0.982, L.discThick],
    [0, L.discThick]
  ], segMain));
  const platterMesh = markNamedPart(makeMesh('disc_platter_body', platterGeo, matDeck));
  rotorPivot.add(platterMesh);
  platterGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDisc - 0.022 * S, 0.036 * S],
    [L.rDisc + 0.036 * S, 0.048 * S],
    [L.rDisc + 0.048 * S, L.discThick * 0.56],
    [L.rDisc + 0.032 * S, L.discThick - 0.014 * S],
    [L.rDisc - 0.022 * S, L.discThick - 0.014 * S],
    [L.rDisc - 0.022 * S, 0.036 * S]
  ], segMain));
  const rimMesh = markNamedPart(makeMesh('disc_rim_guard', rimGeo, matTrim));
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  const inlayGeo = makeLatheProfile([
    [0, L.discThick - 0.008 * S],
    [L.rDisc * 0.90, L.discThick - 0.008 * S],
    [L.rDisc * 0.90, L.discTopY - 0.004 * S],
    [L.rDisc * 0.885, L.discTopY],
    [0, L.discTopY]
  ], segMain);
  const deckInlay = markNamedPart(makeMesh('disc_deck_inlay', inlayGeo, matDeck));
  rotorPivot.add(deckInlay);
  inlayGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_disc_top_graphic', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = w * 0.032;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = w * 0.02;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let k = 0; k < 8; k++) {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate((k / 8) * Math.PI * 2);
      ctx2d.fillStyle = pal.trim;
      ctx2d.beginPath();
      ctx2d.moveTo(0, -r * 0.84);
      ctx2d.lineTo(r * 0.11, -r * 0.72);
      ctx2d.lineTo(r * 0.05, -r * 0.72);
      ctx2d.lineTo(r * 0.05, -r * 0.54);
      ctx2d.lineTo(-r * 0.05, -r * 0.54);
      ctx2d.lineTo(-r * 0.05, -r * 0.72);
      ctx2d.lineTo(-r * 0.11, -r * 0.72);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
  }, { size: 512, clipCircle: true, roughness: 0.44, metalness: 0.04 });

  const decalDiam = L.rDisc * 1.60;
  mountSurfaceDecal('disc_top_chevron_decal', deckInlay, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: rotorPivot
  });

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, L.rDisc * 0.14, 0.009 * S, 1, 2.4));
  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.2));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const ribR = L.rDisc * 0.86;
    const rib = makeMesh(`disc_traction_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.sin(a) * ribR, L.discTopY + 0.005 * S, Math.cos(a) * ribR);
    rib.rotation.y = a;
    rotorPivot.add(rib);

    const boltA = a + Math.PI / 6;
    const boltR = L.rDisc * 0.945;
    const rimBolt = makeMesh(`disc_rim_bolt_${i + 1}`, boltGeo, matMetal);
    rimBolt.position.set(Math.sin(boltA) * boltR, L.discThick - 0.004 * S, Math.cos(boltA) * boltR);
    rotorPivot.add(rimBolt);

    const ledR = L.rDisc + 0.034 * S;
    const led = makeMesh(`disc_rim_led_${i + 1}`, ledGeo, matEmissive, false);
    led.position.set(Math.sin(boltA) * ledR, L.discThick * 0.56, Math.cos(boltA) * ledR);
    led.rotation.y = boltA;
    rotorPivot.add(led);
  }
  ribGeo.dispose();
  ledGeo.dispose();
  boltGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.discTopY - 0.012 * S],
    [L.rHub * 1.12, L.discTopY - 0.012 * S],
    [L.rHub * 1.06, L.discTopY + 0.028 * S],
    [L.rHub * 0.92, L.discTopY + 0.048 * S],
    [0, L.discTopY + 0.048 * S]
  ], segSub));
  const hubBase = markNamedPart(makeMesh('disc_center_hub', hubGeo, matMetal));
  rotorPivot.add(hubBase);
  hubGeo.dispose();

  if (L.hasCenterPillar) {
    const pylonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.discTopY + 0.030 * S],
      [L.rHub * 0.78, L.discTopY + 0.030 * S],
      [L.rHub * 0.84, L.discTopY + 0.14 * S],
      [L.rHub * 0.66, L.discTopY + L.pillarH - 0.08 * S],
      [L.rHub * 0.58, L.discTopY + L.pillarH],
      [0, L.discTopY + L.pillarH]
    ], segSub));
    const pylon = markNamedPart(makeMesh('disc_center_pillar', pylonGeo, matCushion));
    rotorPivot.add(pylon);
    pylonGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.4));
    for (let s = 0; s < 3; s++) {
      const sa = (s / 3) * Math.PI * 2;
      const strap = makeMesh(`disc_pillar_strap_${s + 1}`, strapGeo, matTrim);
      strap.position.set(Math.sin(sa) * (L.rHub * 0.82), L.discTopY + 0.10 * S, Math.cos(sa) * (L.rHub * 0.82));
      strap.rotation.y = sa;
      rotorPivot.add(strap);
    }
    strapGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1)));
    const beaconCore = markNamedPart(makeMesh('disc_beacon_core', coreGeo, matEmissive, false));
    beaconCore.position.set(0, L.discTopY + L.pillarH + 0.048 * S, 0);
    rotorPivot.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rHub * 0.56, 0],
      [L.rHub * 0.54, 0.055 * S],
      [L.rHub * 0.42, 0.105 * S],
      [L.rHub * 0.22, 0.132 * S],
      [0, 0.142 * S]
    ], segSub);
    const beaconDome = makeMesh('disc_beacon_dome', domeGeo, matGlass, false);
    beaconDome.position.set(0, L.discTopY + L.pillarH - 0.010 * S, 0);
    rotorPivot.add(beaconDome);
    domeGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.discTopY + 0.036 * S],
      [L.rHub * 0.68, L.discTopY + 0.036 * S],
      [L.rHub * 0.56, L.discTopY + 0.068 * S],
      [0, L.discTopY + 0.078 * S]
    ], segSub));
    const hubCap = markNamedPart(makeMesh('disc_hub_medallion', capGeo, matTrim));
    rotorPivot.add(hubCap);
    capGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const hubGem = makeMesh('disc_hub_gem', gemGeo, matEmissive, false);
    hubGem.position.set(0, L.discTopY + 0.082 * S, 0);
    rotorPivot.add(hubGem);
    gemGeo.dispose();
  }

  if (L.bumperCount > 0) {
    const shoeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBumper * 1.06, 0],
      [L.rBumper * 0.98, 0.042 * S],
      [0, 0.042 * S]
    ], segSub));
    const padGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.032 * S],
      [L.rBumper * 0.86, 0.032 * S],
      [L.rBumper * 1.12, 0.12 * S],
      [L.rBumper * 1.08, 0.21 * S],
      [L.rBumper * 0.82, 0.245 * S],
      [0, 0.252 * S]
    ], segSub));
    const ringGeo = new THREE.TorusGeometry(L.rBumper * 0.72, 0.014 * S, 8, 16);

    const rBumperOrbit = L.rDisc * 0.70;
    for (let i = 0; i < L.bumperCount; i++) {
      const a = (i / L.bumperCount) * Math.PI * 2 + Math.PI * 0.25;
      const bx = Math.sin(a) * rBumperOrbit;
      const bz = Math.cos(a) * rBumperOrbit;

      const shoe = makeMesh(`disc_bumper_shoe_${i + 1}`, shoeGeo, matMetal);
      shoe.position.set(bx, L.discTopY - 0.010 * S, bz);
      rotorPivot.add(shoe);

      const pad = markNamedPart(makeMesh(`disc_bumper_pad_${i + 1}`, padGeo, matCushion));
      pad.position.set(bx, L.discTopY - 0.008 * S, bz);
      rotorPivot.add(pad);

      const ring = makeMesh(`disc_bumper_glow_${i + 1}`, ringGeo, matEmissive, false);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(bx, L.discTopY + 0.236 * S, bz);
      rotorPivot.add(ring);
    }
    shoeGeo.dispose();
    padGeo.dispose();
    ringGeo.dispose();
  }

  const topSocketY = L.hasCenterPillar ? L.discTopY + L.pillarH + 0.135 * S : L.discTopY + 0.105 * S;
  addSocket('top_stack', rotorPivot, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', rotorPivot, [L.rDisc * 0.48, L.discTopY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', rotorPivot, [-L.rDisc * 0.48, L.discTopY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pedestalFoot, {
    name: 'col_disc_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_disc_platter',
    type: 'box',
    parentNode: rotorPivot,
    center: [0, L.discThick * 0.5, 0],
    halfExtents: [L.rDisc + 0.04 * S, L.discThick * 0.55, L.rDisc + 0.04 * S],
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}