// Asset: plaster_cast | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Orthopedic plaster cast with layered gauze wraps, cotton stockinette cuffs, walking sole, telemetry pod, and get-well signatures.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'plaster_cast',
  name: 'Orthopedic Plaster Cast',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'medical_prop', 'customizable_colorway', 'night_indicator'],
  sceneTags: ['hospital', 'clinic', 'medical', 'orthopedic', 'plaster_cast', 'recovery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper cast cuff opening rim for attaching recovery tags or props',
    interior_socket: 'Hollow cast interior bore for status VFX or limb alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_white',
      options: ['classic_white', 'pediatric_sky', 'sport_cobalt', 'fiberglass_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    castHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.34,
      max: 0.62,
      step: 0.04
    },
    castStyle: {
      type: 'select',
      group: 'structure',
      default: 'short_leg',
      options: ['short_leg', 'tall_boot', 'arm_cast']
    },
    hasCareProps: {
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
      label: 'Classic Signed Leg Cast',
      values: { colorway: 'classic_white', accentColor: '', castHeight: 0.46, castStyle: 'short_leg', hasCareProps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Short Cast',
      values: { colorway: 'pediatric_sky', accentColor: '', castHeight: 0.34, castStyle: 'short_leg', hasCareProps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Walking Boot Cast',
      values: { colorway: 'sport_cobalt', accentColor: '', castHeight: 0.62, castStyle: 'tall_boot', hasCareProps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Cast',
      values: { colorway: 'classic_white', accentColor: '#00E5FF', castHeight: 0.48, castStyle: 'tall_boot', hasCareProps: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bent Forearm Arm Cast',
      values: { colorway: 'fiberglass_coral', accentColor: '#FF9E2C', castHeight: 0.44, castStyle: 'arm_cast', hasCareProps: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'aluminum_underarm_crutches',
    'hospital_bedside_cart',
    'orthopedic_xray_lightbox',
    'clinic_first_aid_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, makeStrutBetween, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_white', 'pediatric_sky', 'sport_cobalt', 'fiberglass_coral'], 'classic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const castHeight = clamp(options.castHeight, 0.34, 0.62, 0.46);
  const castStyle = pick(options.castStyle, ['short_leg', 'tall_boot', 'arm_cast'], 'short_leg');
  const hasCareProps = options.hasCareProps !== undefined ? Boolean(options.hasCareProps) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, castHeight, castStyle, hasCareProps, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_white:    { plaster: '#EDE8DC', trim: '#D8D1C2', padding: '#FFF8EE', strap: '#2F6FD6', rubber: '#323842', metal: '#B8C4D0', cradle: '#4A8FA8', led: '#00E5FF', pen: '#C93B4B' },
    pediatric_sky:    { plaster: '#7CC6F2', trim: '#5EAEE0', padding: '#FFF9F0', strap: '#FF9E2C', rubber: '#3A414A', metal: '#C6D1DC', cradle: '#3B8C5A', led: '#3FB950', pen: '#2F6FD6' },
    sport_cobalt:     { plaster: '#2E5FB8', trim: '#234C96', padding: '#F2F5FA', strap: '#2A3038', rubber: '#262B33', metal: '#BAC6D2', cradle: '#525964', led: '#00E5FF', pen: '#FF9E2C' },
    fiberglass_coral: { plaster: '#E8686E', trim: '#CE5058', padding: '#FFF6EC', strap: '#354052', rubber: '#2E333B', metal: '#C4CFD9', cradle: '#4B6B8A', led: '#FF9E2C', pen: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const isArm = castStyle === 'arm_cast';
  const isTall = castStyle === 'tall_boot';
  const cradleH = hasCareProps ? 0.044 * S : 0.0;
  const soleH = isArm ? 0.014 * S : 0.032 * S;
  const baseY = cradleH;
  const rShaftTopX = (isArm ? 0.068 : (isTall ? 0.094 : 0.086)) * S;
  const rShaftTopZ = (isArm ? 0.064 : (isTall ? 0.092 : 0.084)) * S;
  const rShaftBotX = (isArm ? 0.056 : 0.068) * S;
  const rShaftBotZ = (isArm ? 0.056 : 0.072) * S;
  const rFootX = (isArm ? 0.052 : 0.070) * S;
  const rFootY = (isArm ? 0.048 : 0.062) * S;
  const shaftZ = -0.055 * S;
  const toeZ = (isArm ? 0.21 : 0.205) * S;
  const footCenterY = baseY + soleH + rFootY * 0.90;
  const ankleY = footCenterY + (isArm ? 0.048 : 0.060) * S;
  const shaftTopY = baseY + Math.max(castHeight * S, (isTall ? 0.50 : 0.36) * S);
  const shaftMidY = ankleY + (shaftTopY - ankleY) * 0.52;

  const L = strictLayout({
    S, baseY, cradleH, soleH, shaftTopY, shaftMidY, ankleY, footCenterY,
    shaftZ, toeZ, rShaftTopX, rShaftTopZ, rShaftBotX, rShaftBotZ, rFootX, rFootY,
    strapThick: 0.011 * S
  });

  const matPlaster = makeMat('mat_cast_plaster', 'primary_surface', {
    color: pal.plaster, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPlasterTrim = makeMat('mat_cast_wrap', 'secondary_trim', {
    color: pal.trim, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPadding = makeMat('mat_cast_padding', 'cloth_accent', {
    color: pal.padding, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matInterior = makeMat('mat_cast_interior', 'secondary_trim', {
    color: '#3A3430', roughness: 0.92, metalness: 0.0
  });
  const matStrap = makeMat('mat_cast_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_cast_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cast_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCradle = makeMat('mat_cast_cradle', 'cloth_accent', {
    color: pal.cradle, roughness: 0.46, metalness: 0.04, microKind: 'leather'
  });
  const matPen = makeMat('mat_cast_pen', 'secondary_trim', {
    color: pal.pen, roughness: 0.38, metalness: 0.06
  });
  const matLed = makeMat('mat_cast_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cast_plaster) matByName.mat_cast_plaster.color.set(p.plaster);
    if (matByName.mat_cast_wrap) matByName.mat_cast_wrap.color.set(p.trim);
    if (matByName.mat_cast_padding) matByName.mat_cast_padding.color.set(p.padding);
    if (matByName.mat_cast_strap) matByName.mat_cast_strap.color.set(p.strap);
    if (matByName.mat_cast_rubber) matByName.mat_cast_rubber.color.set(p.rubber);
    if (matByName.mat_cast_metal) matByName.mat_cast_metal.color.set(p.metal);
    if (matByName.mat_cast_cradle) matByName.mat_cast_cradle.color.set(p.cradle);
    if (matByName.mat_cast_pen) matByName.mat_cast_pen.color.set(p.pen);
    if (matByName.mat_cast_led) {
      matByName.mat_cast_led.color.set(gHex);
      setDayEmissive(matByName.mat_cast_led, gHex, 0.28);
      setNightEmissive(matByName.mat_cast_led, gHex, 1.45);
    }
  });

  // Primary L-shaped orthopedic plaster cast shell (YZ-plane loft with X normalHint for zero twist)
  const castPath = [
    [0, L.shaftTopY, L.shaftZ],
    [0, L.shaftMidY, L.shaftZ - 0.008 * S],
    [0, L.ankleY + 0.03 * S, L.shaftZ + 0.004 * S],
    [0, L.footCenterY + 0.018 * S, L.shaftZ + 0.048 * S],
    [0, L.footCenterY, L.shaftZ + 0.145 * S],
    [0, L.footCenterY + 0.004 * S, L.toeZ]
  ];
  const castStations = [
    { t: 0.00, profile: 'circle', scaleX: L.rShaftTopX, scaleY: L.rShaftTopZ },
    { t: 0.30, profile: 'circle', scaleX: L.rShaftTopX * 0.94, scaleY: L.rShaftTopZ * 0.96 },
    { t: 0.56, profile: 'circle', scaleX: L.rShaftBotX, scaleY: L.rShaftBotZ },
    { t: 0.72, profile: 'circle', scaleX: L.rShaftBotX * 1.04, scaleY: L.rFootY * 1.12 },
    { t: 0.88, profile: 'circle', scaleX: L.rFootX * 1.02, scaleY: L.rFootY * 1.04 },
    { t: 1.00, profile: 'circle', scaleX: L.rFootX * 0.96, scaleY: L.rFootY * 0.94 }
  ];
  const castBodyGeo = makeLoftSurface(castPath, castStations, {
    tubularSeg: 28, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const castBody = markNamedPart(makeMesh('cast_shell_body', castBodyGeo, matPlaster));
  animGroup.add(castBody);
  castBodyGeo.dispose();

  // Optional thumb spica branch for forearm arm cast
  if (isArm) {
    const thumbGeo = makeTaperedTube(
      [
        [L.rFootX * 0.45, L.footCenterY + 0.012 * S, L.toeZ - 0.055 * S],
        [L.rFootX * 0.96, L.footCenterY + 0.042 * S, L.toeZ - 0.025 * S],
        [L.rFootX * 1.24, L.footCenterY + 0.068 * S, L.toeZ + 0.006 * S]
      ],
      [0.032 * S, 0.026 * S, 0.022 * S], 10, 12
    );
    const thumbSpica = markNamedPart(makeMesh('cast_thumb_spica', thumbGeo, matPlaster));
    animGroup.add(thumbSpica);
    thumbGeo.dispose();

    const thumbCuff = makeMesh('cast_thumb_cuff', new THREE.TorusGeometry(0.020 * S, 0.009 * S, 8, 12), matPadding);
    thumbCuff.position.set(L.rFootX * 1.24, L.footCenterY + 0.068 * S, L.toeZ + 0.006 * S);
    thumbCuff.rotation.set(-0.55, 0.72, 0.25);
    animGroup.add(thumbCuff);
  }

  // Soft cotton stockinette rolled cuffs & recessed dark interior bores (top + distal opening)
  const topCuffGeo = makeLatheProfile([
    [L.rShaftTopX * 0.62, -0.012 * S],
    [L.rShaftTopX * 0.68, 0.018 * S],
    [L.rShaftTopX * 0.96, 0.026 * S],
    [L.rShaftTopX * 1.07, 0.012 * S],
    [L.rShaftTopX * 1.04, -0.016 * S],
    [L.rShaftTopX * 0.62, -0.012 * S]
  ], 18, [1.0, 1.0, L.rShaftTopZ / L.rShaftTopX]);
  const topCuff = markNamedPart(makeMesh('cast_top_stockinette_cuff', topCuffGeo, matPadding));
  topCuff.position.set(0, L.shaftTopY, L.shaftZ);
  animGroup.add(topCuff);
  topCuffGeo.dispose();

  const topBoreGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rShaftTopX * 0.65, -0.020 * S], [L.rShaftTopX * 0.65, 0.010 * S], [0, 0.010 * S]
  ], 14, [1.0, 1.0, L.rShaftTopZ / L.rShaftTopX]);
  const topBore = makeMesh('cast_top_interior_bore', topBoreGeo, matInterior, false);
  topBore.position.set(0, L.shaftTopY + 0.002 * S, L.shaftZ);
  animGroup.add(topBore);
  topBoreGeo.dispose();

  const toeCuffGeo = makeLatheProfile([
    [L.rFootX * 0.60, -0.012 * S],
    [L.rFootX * 0.68, 0.018 * S],
    [L.rFootX * 0.94, 0.024 * S],
    [L.rFootX * 1.05, 0.008 * S],
    [L.rFootX * 1.00, -0.016 * S],
    [L.rFootX * 0.60, -0.012 * S]
  ], 18, [1.0, 1.0, L.rFootY / L.rFootX]);
  const toeCuff = markNamedPart(makeMesh('cast_distal_stockinette_cuff', toeCuffGeo, matPadding));
  toeCuff.rotation.x = Math.PI * 0.5;
  toeCuff.position.set(0, L.footCenterY + 0.004 * S, L.toeZ);
  animGroup.add(toeCuff);
  toeCuffGeo.dispose();

  const toeBoreGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rFootX * 0.62, -0.018 * S], [L.rFootX * 0.62, 0.010 * S], [0, 0.010 * S]
  ], 14, [1.0, 1.0, L.rFootY / L.rFootX]);
  const toeBore = makeMesh('cast_distal_interior_bore', toeBoreGeo, matInterior, false);
  toeBore.rotation.x = Math.PI * 0.5;
  toeBore.position.set(0, L.footCenterY + 0.004 * S, L.toeZ + 0.002 * S);
  animGroup.add(toeBore);
  toeBoreGeo.dispose();

  // Tactile layered plaster-of-Paris spiral wrap along the vertical shaft
  const wrapY0 = L.ankleY + 0.025 * S;
  const wrapY1 = L.shaftTopY - 0.026 * S;
  const shaftWrapGeo = wrapRibbonOnSurface(
    (y, t) => (L.rShaftBotX + (L.rShaftTopX - L.rShaftBotX) * t) * 1.015,
    wrapY0, wrapY1,
    { turns: isTall ? 5.5 : 4.0, samples: 44, thickness: 0.010 * S, width: 0.036 * S, embed: 0.003 * S, profile: 'strap' }
  );
  const shaftWrap = markNamedPart(makeMesh('cast_plaster_spiral_wrap', shaftWrapGeo, matPlasterTrim));
  shaftWrap.position.set(0, 0, L.shaftZ);
  animGroup.add(shaftWrap);
  shaftWrapGeo.dispose();

  // Layered plaster wrap bands around the foot / forearm horizontal segment
  const footBandZs = [L.shaftZ + 0.11 * S, L.shaftZ + 0.16 * S, L.toeZ - 0.038 * S];
  for (const [idx, bz] of footBandZs.entries()) {
    const pts = [];
    const segs = 16;
    const rx = L.rFootX * 1.03;
    const ry = L.rFootY * 1.03;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, L.footCenterY + Math.sin(a) * ry, bz + Math.sin(a) * 0.006 * S]);
    }
    const bandGeo = makeTaperedTube(pts, 0.0075 * S, 18, 6, { closed: true, profile: 'strap' });
    const band = makeMesh(`cast_foot_wrap_band_${idx + 1}`, bandGeo, matPlasterTrim);
    animGroup.add(band);
    bandGeo.dispose();
  }

  // Rear Achilles bivalve seam ridge & heel bumper pad (intentional Back-3/4 detail)
  const rearSplineGeo = makeTaperedTube(
    [
      [0, L.shaftTopY - 0.028 * S, L.shaftZ - L.rShaftTopZ * 0.96],
      [0, L.shaftMidY, L.shaftZ - L.rShaftTopZ * 0.95],
      [0, L.ankleY, L.shaftZ - L.rShaftBotZ * 0.98],
      [0, L.footCenterY - 0.008 * S, L.shaftZ - L.rShaftBotZ * 0.88]
    ],
    [0.011 * S, 0.013 * S, 0.014 * S, 0.016 * S], 14, 8, { profile: 'd_trim' }
  );
  const rearSpline = markNamedPart(makeMesh('cast_rear_bivalve_rib', rearSplineGeo, matPlasterTrim));
  animGroup.add(rearSpline);
  rearSplineGeo.dispose();

  const heelBumperGeo = makeRoundedBox(L.rShaftBotX * 1.38, 0.056 * S, 0.032 * S, 0.010 * S, 2, 2.3);
  const heelBumper = makeMesh('cast_rear_heel_bumper', heelBumperGeo, matRubber);
  heelBumper.position.set(0, L.footCenterY - 0.006 * S, L.shaftZ - L.rShaftBotZ * 0.90);
  animGroup.add(heelBumper);
  heelBumperGeo.dispose();

  // Molded rubber walking rocker sole + chunky traction lugs (grounded on baseY)
  const soleLen = (L.toeZ - (L.shaftZ - L.rShaftBotZ * 0.72)) + 0.014 * S;
  const soleCenterZ = (L.toeZ + (L.shaftZ - L.rShaftBotZ * 0.72)) * 0.5;
  const soleGeo = makeRoundedBox(L.rFootX * 1.78, L.soleH, soleLen, 0.010 * S, 2, 2.4);
  const soleMesh = markNamedPart(makeMesh('cast_walking_sole', soleGeo, matRubber));
  soleMesh.position.set(0, L.baseY + L.soleH * 0.5, soleCenterZ);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  if (!isArm) {
    const heelPadGeo = makeRoundedBox(L.rFootX * 1.48, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    const heelPad = makeMesh('cast_walking_heel_pad', heelPadGeo, matRubber);
    heelPad.position.set(0, L.baseY + 0.009 * S, L.shaftZ + 0.025 * S);
    animGroup.add(heelPad);
    heelPadGeo.dispose();

    const lugGeo = makeRoundedBox(L.rFootX * 1.56, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.6);
    for (const [li, lz] of [0.06, 0.11, 0.16].entries()) {
      const lug = makeMesh(`cast_sole_tread_${li + 1}`, lugGeo, matRubber);
      lug.position.set(0, L.baseY + 0.005 * S, L.shaftZ + lz * S);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  // Nylon Velcro compression straps + brushed aluminum buckles & 1.5x rivets
  const strapFracList = isTall ? [0.26, 0.56, 0.82] : [0.30, 0.76];
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.022 * S], [0.018 * S, -0.022 * S], [0.018 * S, 0.022 * S], [-0.018 * S, 0.022 * S]],
    0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (const [si, frac] of strapFracList.entries()) {
    const sy = L.ankleY + (L.shaftTopY - L.ankleY) * frac;
    const rx = L.rShaftBotX + (L.rShaftTopX - L.rShaftBotX) * frac + 0.007 * S;
    const rz = L.rShaftBotZ + (L.rShaftTopZ - L.rShaftBotZ) * frac + 0.007 * S;
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, sy, L.shaftZ + Math.sin(a) * rz]);
    }
    const strapGeo = makeTaperedTube(pts, L.strapThick, 20, 6, { closed: true, profile: 'strap' });
    const strap = markNamedPart(makeMesh(`cast_compression_strap_${si + 1}`, strapGeo, matStrap));
    animGroup.add(strap);
    strapGeo.dispose();

    const buckle = makeMesh(`cast_strap_buckle_${si + 1}`, buckleGeo, matMetal);
    buckle.position.set(-rx - 0.004 * S, sy, L.shaftZ + 0.008 * S);
    animGroup.add(buckle);

    const rivet = makeMesh(`cast_strap_rivet_${si + 1}`, rivetGeo, matMetal);
    rivet.position.set(-rx - 0.008 * S, sy, L.shaftZ - 0.014 * S);
    animGroup.add(rivet);
  }
  buckleGeo.dispose();
  rivetGeo.dispose();

  // Instep diagonal retention strap with metallic clasp
  const instepPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    instepPts.push([
      Math.cos(a) * (L.rFootX * 1.07),
      L.footCenterY + 0.008 * S + Math.sin(a) * (L.rFootY * 1.08),
      L.shaftZ + 0.135 * S - Math.sin(a) * 0.018 * S
    ]);
  }
  const instepStrapGeo = makeTaperedTube(instepPts, L.strapThick * 0.92, 18, 6, { closed: true, profile: 'strap' });
  const instepStrap = markNamedPart(makeMesh('cast_instep_strap', instepStrapGeo, matStrap));
  animGroup.add(instepStrap);
  instepStrapGeo.dispose();

  // Smart orthopedic telemetry sensor pod (lateral ankle rim, localized nightEmissive LED ring)
  const podX = L.rShaftBotX + 0.004 * S;
  const podY = L.ankleY + 0.015 * S;
  const podZ = L.shaftZ + 0.012 * S;
  const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.044 * S, 0.007 * S, 2, 2.4));
  const podBody = markNamedPart(makeMesh('cast_telemetry_pod', podBodyGeo, matMetal));
  podBody.position.set(podX, podY, podZ);
  animGroup.add(podBody);
  podBodyGeo.dispose();

  const podLedGeo = new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 8, 16);
  const podLed = markNamedPart(makeMesh('cast_telemetry_led', podLedGeo, matLed, false));
  podLed.rotation.y = Math.PI * 0.5;
  podLed.position.set(podX + 0.011 * S, podY, podZ);
  animGroup.add(podLed);
  podLedGeo.dispose();

  // Procedural 512px Get-Well Signatures & Doodles Decal on unobstructed outer lateral face (+X)
  const matSigDecal = makeCanvasDecal('mat_cast_signatures_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.24);
    ctx2d.rotate(-0.10);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GET WELL', 0, 0, w * 0.84);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('SOON!', 0, 56, w * 0.80);
    ctx2d.restore();

    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.58);
    ctx2d.quadraticCurveTo(w * 0.34, h * 0.48, w * 0.50, h * 0.59);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.68, w * 0.86, h * 0.54);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.78, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.75, 4.5, 0, Math.PI * 2);
    ctx2d.arc(w * 0.32, h * 0.75, 4.5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A2F38';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.79, 12, 0.2, Math.PI - 0.2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E03B6B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('~ ALEX ~', w * 0.68, h * 0.82, w * 0.44);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.0, alphaTest: 0.15 });

  mountSurfaceDecal('cast_get_well_signatures', castBody, matSigDecal, [0.11 * S, 0.12 * S], {
    face: '+x',
    offsetUV: [0.008 * S, 0.035 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Rear Clinic Patient ID Tag Plate + Barcode Decal (-Z back detail)
  const idPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const idPlate = makeMesh('cast_rear_id_plate', idPlateGeo, matMetal);
  idPlate.position.set(0, L.shaftMidY, L.shaftZ - L.rShaftTopZ - 0.002 * S);
  animGroup.add(idPlate);
  idPlateGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_cast_clinic_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, h * 0.30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ORTHO-04', w * 0.5, h * 0.23, w * 0.88);
    ctx2d.fillStyle = '#1E242E';
    for (let i = 0; i < 14; i++) {
      const bw = (i % 3 === 0) ? 10 : 5;
      ctx2d.fillRect(26 + i * 15, h * 0.42, bw, h * 0.44);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('cast_rear_id_decal', idPlate, matTagDecal, [0.058 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Optional Clinical Elevation Cradle, Spare Gauze Roll & Signature Marker Pen
  if (hasCareProps) {
    const cradleW = (L.rFootX * 2 + 0.14 * S);
    const cradleD = soleLen + 0.10 * S;
    const cradleBaseGeo = makeRoundedBox(cradleW, L.cradleH, cradleD, 0.012 * S, 2, 2.3);
    const cradleBase = markNamedPart(makeMesh('cast_elevation_cradle', cradleBaseGeo, matCradle));
    cradleBase.position.set(0, L.cradleH * 0.5, soleCenterZ);
    animGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    const trimRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(cradleW + 0.010 * S, 0.012 * S, cradleD + 0.010 * S, 0.005 * S, 1, 2.6));
    const trimRim = makeMesh('cast_cradle_steel_rim', trimRimGeo, matMetal);
    trimRim.position.set(0, 0.008 * S, soleCenterZ);
    animGroup.add(trimRim);
    trimRimGeo.dispose();

    // Spare rolled gauze bandage resting flush on the cradle corner
    const rRoll = 0.028 * S;
    const rollH = 0.054 * S;
    const rollX = L.rFootX + 0.036 * S;
    const rollZ = soleCenterZ + cradleD * 0.24;
    const rollGeo = makeLatheProfile([
      [0, 0], [rRoll, 0], [rRoll, rollH], [rRoll * 0.42, rollH], [rRoll * 0.42, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const gauzeRoll = markNamedPart(makeMesh('cast_spare_gauze_roll', rollGeo, matPadding));
    gauzeRoll.position.set(rollX, L.cradleH - 0.002 * S, rollZ);
    animGroup.add(gauzeRoll);
    rollGeo.dispose();

    const rollCoreGeo = makeLatheProfile([[0, 0], [rRoll * 0.40, 0], [rRoll * 0.40, rollH - 0.004 * S], [0, rollH - 0.004 * S]], 10);
    const rollCore = makeMesh('cast_gauze_core', rollCoreGeo, matInterior, false);
    rollCore.position.set(rollX, L.cradleH, rollZ);
    animGroup.add(rollCore);
    rollCoreGeo.dispose();

    // Chunky signature marker pen resting on opposite cradle side
    const penX = -(L.rFootX + 0.036 * S);
    const penY = L.cradleH + 0.009 * S;
    const penZ0 = soleCenterZ - 0.055 * S;
    const penZ1 = soleCenterZ + 0.055 * S;
    makeStrutBetween('cast_signature_marker_body', [penX, penY, penZ0], [penX + 0.008 * S, penY, penZ1 - 0.028 * S], 0.009 * S, matPadding, { parent: animGroup, embed: 0.002 * S });
    makeStrutBetween('cast_signature_marker_cap', [penX + 0.008 * S, penY, penZ1 - 0.028 * S], [penX + 0.011 * S, penY, penZ1], 0.0105 * S, matPen, { parent: animGroup, embed: 0.003 * S });
  }

  addSocket('top_stack', animGroup, [0, L.shaftTopY + 0.022 * S, L.shaftZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.shaftTopY - 0.025 * S, L.shaftZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_plaster_cast_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}