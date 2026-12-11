// Asset: yellow_wet_floor_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'yellow_wet_floor_sign',
  name: 'Yellow Wet Floor Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_prop', 'hazard_signage', 'customizable_colorway'],
  sceneTags: ['sign', 'wet_floor', 'caution', 'safety', 'hazard', 'janitorial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top hinge crest for attaching warning beacons, cones, or status icons',
    interior_socket: 'Center A-frame floor bay for weighting sandbags or small cleaning props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hazard_orange', 'clean_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.85,
      step: 0.05
    },
    hasBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReflectiveStrips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
      min: 0.2,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Caution Sign',
      values: {
        colorway: 'safety_yellow',
        accentColor: '',
        signHeight: 0.64,
        hasBeacon: true,
        hasReflectiveStrips: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Folded Sign',
      values: {
        colorway: 'safety_yellow',
        accentColor: '',
        signHeight: 0.50,
        hasBeacon: false,
        hasReflectiveStrips: false,
        openAmount: 0.3,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Industrial Hazard',
      values: {
        colorway: 'hazard_orange',
        accentColor: '',
        signHeight: 0.85,
        hasBeacon: true,
        hasReflectiveStrips: true,
        openAmount: 1.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Beacon Alert',
      values: {
        colorway: 'safety_yellow',
        accentColor: '#FF9E2C',
        signHeight: 0.68,
        hasBeacon: true,
        hasReflectiveStrips: true,
        openAmount: 0.8,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Clinic Minimal Sign',
      values: {
        colorway: 'clean_white',
        accentColor: '#00E5FF',
        signHeight: 0.60,
        hasBeacon: false,
        hasReflectiveStrips: true,
        openAmount: 0.7,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'janitor_mop_bucket',
    'traffic_safety_cone',
    'retractable_belt_stanchion',
    'wall_mounted_caution_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hazard_orange', 'clean_white'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 0.50, 0.85, 0.64);
  const hasBeacon = options.hasBeacon !== undefined ? Boolean(options.hasBeacon) : true;
  const hasReflectiveStrips = options.hasReflectiveStrips !== undefined ? Boolean(options.hasReflectiveStrips) : true;
  const openAmount = clamp(options.openAmount, 0.2, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasBeacon, hasReflectiveStrips, openAmount, nightMode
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
    safety_yellow: {
      body: '#F5C71A',
      trim: '#2A3038',
      rubber: '#1F2329',
      metal: '#B8C4D0',
      beacon: '#FF9E2C',
      reflector: '#FFE066',
      triangle: '#D93829',
      ink: '#181B20'
    },
    hazard_orange: {
      body: '#F2741F',
      trim: '#252B33',
      rubber: '#1C2026',
      metal: '#B2BECB',
      beacon: '#FFB020',
      reflector: '#FFD166',
      triangle: '#B8251E',
      ink: '#16191E'
    },
    clean_white: {
      body: '#EEF2F6',
      trim: '#2C3E50',
      rubber: '#222831',
      metal: '#C2CDD8',
      beacon: '#00E5FF',
      reflector: '#7CE8FF',
      triangle: '#D93829',
      ink: '#1B2430'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const reflectorHex = resolveHex(accentColor, pal.reflector);

  const S = signHeight / 0.64;
  const halfSpreadRad = 0.08 + openAmount * 0.24;
  const footH = 0.028 * S;
  const panelLen = signHeight - footH * 0.5;
  const topW = 0.235 * S;
  const botW = 0.325 * S;
  const panelThick = 0.024 * S;
  const panelBevel = 0.006 * S;
  const hingeY = panelLen * Math.cos(halfSpreadRad) + footH * 0.5;
  const rHinge = 0.017 * S;
  const rPin = 0.0085 * S;
  const footX = botW * 0.5 - 0.036 * S;
  const footW = 0.068 * S;
  const footD = 0.056 * S;
  const handleW = 0.115 * S;
  const handleH = 0.046 * S;
  const handleY = -0.068 * S;
  const decalW = 0.198 * S;
  const decalH = 0.305 * S;
  const decalOffsetY = -0.028 * S;
  const kickH = 0.056 * S;
  const kickY = -panelLen + 0.044 * S;
  const spreaderFrac = 0.64;
  const spreaderHalfW = (topW + (botW - topW) * spreaderFrac) * 0.5 - 0.018 * S;
  const spreaderY = hingeY - panelLen * spreaderFrac * Math.cos(halfSpreadRad);
  const spreaderZ = panelLen * spreaderFrac * Math.sin(halfSpreadRad);
  const beaconBaseH = 0.032 * S;
  const beaconDomeH = 0.072 * S;
  const rBeacon = 0.036 * S;
  const topStackY = hingeY + rHinge + (hasBeacon ? beaconBaseH + beaconDomeH : 0.006 * S);

  const L = strictLayout({
    S, halfSpreadRad, footH, panelLen, topW, botW, panelThick, panelBevel,
    hingeY, rHinge, rPin, footX, footW, footD, handleW, handleH, handleY,
    decalW, decalH, decalOffsetY, kickH, kickY,
    spreaderFrac, spreaderHalfW, spreaderY, spreaderZ,
    beaconBaseH, beaconDomeH, rBeacon, topStackY,
    hasBeacon, hasReflectiveStrips
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.54,
    metalness: 0.06,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_sign_reflector', 'emissive_core', {
    color: reflectorHex,
    roughness: 0.22,
    metalness: 0.18,
    emissive: reflectorHex,
    emissiveIntensity: nightMode ? 0.78 : 0.04,
    dayEmissive: reflectorHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: reflectorHex,
    nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    const refHex = rHex(applied.accentColor, p.reflector);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.rubber);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.metal);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(bHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_sign_reflector) {
      matByName.mat_sign_reflector.color.set(refHex);
      setDayEmissive(matByName.mat_sign_reflector, refHex, 0.04);
      setNightEmissive(matByName.mat_sign_reflector, refHex, 0.78);
    }
  });

  const matCautionDecal = makeCanvasDecal('mat_wet_floor_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.ink;
    ctx2d.fillRect(34, 34, w - 68, 76);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, 74, w - 96);

    const cx = w * 0.5;
    const triTopY = 132;
    const triBotY = 342;
    const triHalfW = 116;

    ctx2d.fillStyle = pal.triangle;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, triTopY);
    ctx2d.lineTo(cx + triHalfW, triBotY);
    ctx2d.lineTo(cx - triHalfW, triBotY);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.body;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, triTopY + 30);
    ctx2d.lineTo(cx + triHalfW - 26, triBotY - 18);
    ctx2d.lineTo(cx - triHalfW + 26, triBotY - 18);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.ink;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.beginPath();
    ctx2d.arc(cx - 14, triTopY + 86, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 8, triTopY + 104);
    ctx2d.lineTo(cx + 10, triTopY + 148);
    ctx2d.stroke();

    ctx2d.lineWidth = 11;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 2, triTopY + 114);
    ctx2d.lineTo(cx - 34, triTopY + 132);
    ctx2d.moveTo(cx + 2, triTopY + 116);
    ctx2d.lineTo(cx + 38, triTopY + 104);
    ctx2d.stroke();

    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(cx + 10, triTopY + 148);
    ctx2d.lineTo(cx - 26, triTopY + 178);
    ctx2d.moveTo(cx + 10, triTopY + 148);
    ctx2d.lineTo(cx + 42, triTopY + 172);
    ctx2d.stroke();

    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, triBotY - 28);
    ctx2d.quadraticCurveTo(cx - 22, triBotY - 38, cx, triBotY - 28);
    ctx2d.quadraticCurveTo(cx + 22, triBotY - 18, cx + 56, triBotY - 28);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('WET FLOOR', w * 0.5, 396, w - 88);

    ctx2d.fillStyle = pal.triangle;
    ctx2d.fillRect(46, 430, w - 92, 34);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SLIPPERY WHEN WET', w * 0.5, 448, w - 112);
  }, { width: 384, height: 512, roughness: 0.36, metalness: 0.04 });

  const panelPts = [
    [-L.topW * 0.5, 0],
    [-L.botW * 0.5, -L.panelLen],
    [L.botW * 0.5, -L.panelLen],
    [L.topW * 0.5, 0]
  ];
  const panelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(panelPts, L.panelThick, L.panelBevel, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    smoothBevel: true
  }));

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.008 * S, 2, smooth));
  const gripRecessGeoF = makeRecessedPanel(L.handleW, L.handleH, L.panelThick + 0.010 * S, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const gripRecessGeoR = makeRecessedPanel(L.handleW, L.handleH, L.panelThick + 0.010 * S, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.72, 0.014 * S, 0.016 * S, 0.005 * S, 2, smooth));
  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.botW * 0.80, L.kickH, 0.012 * S, 0.004 * S, 2, smooth));
  const ribLen = L.panelLen * 0.72;
  const ribTiltZ = Math.atan2((L.botW - L.topW) * 0.5, L.panelLen);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, ribLen, 0.014 * S, 0.004 * S, 2, smooth));
  const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.botW * 0.72, 0.022 * S, 0.008 * S, 0.003 * S, 1, smooth));

  const frontMount = makeGroup('front_panel_mount');
  frontMount.position.set(0, L.hingeY, 0);
  animGroup.add(frontMount);

  const frontPanel = markNamedPart(makeMesh('front_sign_panel', panelGeo, matBody));
  frontMount.add(frontPanel);

  const frontGripRecess = makeMesh('front_handle_recess', gripRecessGeoF, matTrim);
  frontGripRecess.position.set(0, L.handleY, 0.003 * S);
  frontMount.add(frontGripRecess);

  const frontGripBar = makeMesh('front_handle_grip', gripBarGeo, matRubber);
  frontGripBar.position.set(0, L.handleY + L.handleH * 0.22, L.panelThick * 0.5 + 0.004 * S);
  frontMount.add(frontGripBar);

  const frontKick = makeMesh('front_kickplate', kickGeo, matTrim);
  frontKick.position.set(0, L.kickY, L.panelThick * 0.5 + L.panelBevel + 0.004 * S);
  frontMount.add(frontKick);

  for (const sx of [-1, 1]) {
    const midHalfW = (L.topW + L.botW) * 0.25;
    const rib = makeMesh(`front_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (midHalfW - 0.012 * S), -L.panelLen * 0.52, L.panelThick * 0.5 + L.panelBevel + 0.002 * S);
    rib.rotation.z = sx * ribTiltZ;
    frontMount.add(rib);

    const foot = makeMesh(`sign_foot_f_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * L.footX, -L.panelLen, 0);
    foot.rotation.x = L.halfSpreadRad;
    frontMount.add(foot);
  }

  if (L.hasReflectiveStrips) {
    const frontStrip = markNamedPart(makeMesh('front_reflective_strip', stripGeo, matReflector));
    frontStrip.position.set(0, L.kickY, L.panelThick * 0.5 + L.panelBevel + 0.011 * S);
    frontMount.add(frontStrip);
  }

  mountSurfaceDecal('front_caution_decal', frontPanel, matCautionDecal, [L.decalW, L.decalH], {
    face: '+z',
    offsetUV: [0, L.decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: frontMount
  });
  frontMount.rotation.x = -L.halfSpreadRad;

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'aframe_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 12] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'rear_panel_offset', { rot: [0, 0, 0] });

  const rearPanel = markNamedPart(makeMesh('rear_sign_panel', panelGeo, matBody));
  lidOffset.add(rearPanel);

  const rearGripRecess = makeMesh('rear_handle_recess', gripRecessGeoR, matTrim);
  rearGripRecess.position.set(0, L.handleY, -0.003 * S);
  lidOffset.add(rearGripRecess);

  const rearGripBar = makeMesh('rear_handle_grip', gripBarGeo, matRubber);
  rearGripBar.position.set(0, L.handleY + L.handleH * 0.22, -(L.panelThick * 0.5 + 0.004 * S));
  lidOffset.add(rearGripBar);

  const rearKick = makeMesh('rear_kickplate', kickGeo, matTrim);
  rearKick.position.set(0, L.kickY, -(L.panelThick * 0.5 + L.panelBevel + 0.004 * S));
  lidOffset.add(rearKick);

  for (const sx of [-1, 1]) {
    const midHalfW = (L.topW + L.botW) * 0.25;
    const rib = makeMesh(`rear_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (midHalfW - 0.012 * S), -L.panelLen * 0.52, -(L.panelThick * 0.5 + L.panelBevel + 0.002 * S));
    rib.rotation.z = sx * ribTiltZ;
    lidOffset.add(rib);

    const foot = makeMesh(`sign_foot_r_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * L.footX, -L.panelLen, 0);
    foot.rotation.x = -L.halfSpreadRad;
    lidOffset.add(foot);
  }

  if (L.hasReflectiveStrips) {
    const rearStrip = markNamedPart(makeMesh('rear_reflective_strip', stripGeo, matReflector));
    rearStrip.position.set(0, L.kickY, -(L.panelThick * 0.5 + L.panelBevel + 0.011 * S));
    lidOffset.add(rearStrip);
  }

  mountSurfaceDecal('rear_caution_decal', rearPanel, matCautionDecal, [L.decalW, L.decalH], {
    face: '-z',
    offsetUV: [0, L.decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });
  lidOffset.rotation.x = L.halfSpreadRad;

  panelGeo.dispose();
  footGeo.dispose();
  gripRecessGeoF.dispose();
  gripRecessGeoR.dispose();
  gripBarGeo.dispose();
  kickGeo.dispose();
  ribGeo.dispose();
  stripGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rHinge * 0.85, -0.022 * S],
    [L.rHinge, -0.016 * S],
    [L.rHinge, 0.016 * S],
    [L.rHinge * 0.85, 0.022 * S],
    [0, 0.022 * S]
  ], 14));
  for (const [kIdx, kx] of [[1, -L.topW * 0.34], [2, 0], [3, L.topW * 0.34]]) {
    const knuckle = makeMesh(`top_hinge_knuckle_${kIdx}`, knuckleGeo, kIdx === 2 ? matTrim : matBody);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, L.hingeY, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinHalfW = L.topW * 0.5 + 0.008 * S;
  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -pinHalfW],
    [L.rPin * 1.25, -pinHalfW],
    [L.rPin * 1.25, -pinHalfW + 0.010 * S],
    [L.rPin, -pinHalfW + 0.012 * S],
    [L.rPin, pinHalfW - 0.012 * S],
    [L.rPin * 1.25, pinHalfW - 0.010 * S],
    [L.rPin * 1.25, pinHalfW],
    [0, pinHalfW]
  ], 12));
  const hingePin = markNamedPart(makeMesh('top_hinge_pin', pinGeo, matHardware));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sxPos = sx * L.spreaderHalfW;
    makeStrutBetween(
      `aframe_spreader_${sx > 0 ? 'l' : 'r'}`,
      [sxPos, L.spreaderY, L.spreaderZ],
      [sxPos, L.spreaderY, -L.spreaderZ],
      0.007 * S,
      matHardware,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`spreader_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      riv.position.set(sxPos + sx * 0.004 * S, L.spreaderY, sz * L.spreaderZ);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  if (L.hasBeacon) {
    const saddleY = L.hingeY + L.rHinge * 0.85;
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.beaconBaseH, 0.088 * S, 0.008 * S, 2, smooth));
    const beaconBase = markNamedPart(makeMesh('beacon_mount_base', saddleGeo, matTrim));
    beaconBase.position.set(0, saddleY + L.beaconBaseH * 0.5, 0);
    animGroup.add(beaconBase);
    saddleGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.044 * S, 0.004 * S, 1, smooth));
    for (const sx of [-1, 1]) {
      const clip = makeMesh(`beacon_clamp_${sx > 0 ? 'l' : 'r'}`, clipGeo, matHardware);
      clip.position.set(sx * 0.044 * S, saddleY + 0.004 * S, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const collarY = saddleY + L.beaconBaseH;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.12, 0],
      [L.rBeacon * 1.12, 0.014 * S],
      [L.rBeacon * 0.96, 0.018 * S],
      [0, 0.018 * S]
    ], 16));
    const beaconCollar = makeMesh('beacon_collar', collarGeo, matTrim);
    beaconCollar.position.set(0, collarY, 0);
    animGroup.add(beaconCollar);
    collarGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.54, 0],
      [L.rBeacon * 0.54, L.beaconDomeH * 0.52],
      [L.rBeacon * 0.34, L.beaconDomeH * 0.68],
      [0, L.beaconDomeH * 0.72]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('beacon_led_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, collarY + 0.014 * S, 0);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, L.beaconDomeH * 0.58],
      [L.rBeacon * 0.72, L.beaconDomeH * 0.86],
      [L.rBeacon * 0.36, L.beaconDomeH * 0.98],
      [0, L.beaconDomeH]
    ], 18);
    const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false));
    beaconDome.position.set(0, collarY + 0.012 * S, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.hingeY * 0.32, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_wet_floor_sign',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}