// Asset: music_sheet_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted concert orchestra music stand with folding tripod, telescoping column,
// tilting perforated desk, twin-page musical score decal, and clip-on conductor LED lamp.

export const meta = {
  id: 'music_sheet_stand',
  name: 'Concert Music Sheet Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'adjustable_tilt', 'sheet_display', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'orchestra', 'stand', 'concert', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Music desk ledge center for placing batons, tuners, pencils, or sheet books',
    top_stack: 'Upper rim of music desk for attaching clip-on conductor lamps or microphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_ebony',
      options: ['concert_ebony', 'mahogany_brass', 'orchestra_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasSheetAndLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deskTilt: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Ebony Stand',
      values: { colorway: 'concert_ebony', accentColor: '', standHeight: 1.12, hasSheetAndLamp: true, deskTilt: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Practice',
      values: { colorway: 'orchestra_chrome', accentColor: '', standHeight: 0.85, hasSheetAndLamp: false, deskTilt: 0.20, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Conductor Mahogany',
      values: { colorway: 'mahogany_brass', accentColor: '', standHeight: 1.35, hasSheetAndLamp: true, deskTilt: 0.55, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Orchestra Pit Night Lamp',
      values: { colorway: 'concert_ebony', accentColor: '#FF9E2C', standHeight: 1.18, hasSheetAndLamp: true, deskTilt: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat Table Lectern',
      values: { colorway: 'mahogany_brass', accentColor: '#00E5FF', standHeight: 1.05, hasSheetAndLamp: false, deskTilt: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'conductor_podium',
    'orchestra_cello_chair',
    'stage_spotlight_truss',
    'acoustic_grand_piano'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_ebony', 'mahogany_brass', 'orchestra_chrome'], 'concert_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.35, 1.12);
  const hasSheetAndLamp = options.hasSheetAndLamp !== undefined ? Boolean(options.hasSheetAndLamp) : true;
  const deskTilt = clamp(options.deskTilt, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, standHeight, hasSheetAndLamp, deskTilt, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    concert_ebony:    { desk: '#2B3038', frame: '#383F4B', hardware: '#C8D2DC', rubber: '#1F2329', paper: '#FBF5E6', glow: '#FF9E2C' },
    mahogany_brass:   { desk: '#6E3C24', frame: '#3A2A22', hardware: '#D4A24C', rubber: '#26201D', paper: '#FFF6E5', glow: '#FFB84D' },
    orchestra_chrome: { desk: '#4B5563', frame: '#7A8696', hardware: '#DCE4EC', rubber: '#252A32', paper: '#F7F9FC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_ebony;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = standHeight * S;
  const hubY = 0.24 * S;
  const braceHubY = 0.125 * S;
  const tripodRadius = 0.31 * S;
  const footH = 0.026 * S;
  const clutchY = Math.min(totalH * 0.56, 0.64 * S);
  const upperShaftLen = Math.max(0.24 * S, totalH - clutchY);
  const deskW = 0.52 * S;
  const deskH = 0.36 * S;
  const deskThick = 0.016 * S;
  const ledgeD = 0.068 * S;
  const ledgeLipH = 0.022 * S;
  const rOuterTube = 0.019 * S;
  const rInnerTube = 0.013 * S;
  const rHub = 0.036 * S;
  const rFoot = 0.024 * S;
  const rKnob = 0.022 * S;

  const L = strictLayout({
    S, totalH, hubY, braceHubY, tripodRadius, footH, clutchY, upperShaftLen,
    maxSlideY: 0.36 * S, deskW, deskH, deskThick, ledgeD, ledgeLipH,
    rOuterTube, rInnerTube, rHub, rFoot, rKnob,
    tiltRad: -(0.24 + deskTilt * 0.72),
    smoothness: roleProfile.smoothness || 2.45
  });

  const isWoodDesk = colorway === 'mahogany_brass';
  const matDesk = makeMat('mat_stand_desk', isWoodDesk ? 'wood_natural' : 'primary_surface', {
    color: pal.desk,
    roughness: isWoodDesk ? 0.70 : 0.54,
    metalness: isWoodDesk ? 0.03 : 0.18,
    hdrMetalness: isWoodDesk ? 0.05 : 0.38
  });
  const matFrame = makeMat('mat_stand_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.38,
    metalness: 0.46,
    hdrMetalness: 0.80
  });
  const matHardware = makeMat('mat_stand_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPaper = makeMat('mat_sheet_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.84,
    metalness: 0.0
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_ebony;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_desk) matByName.mat_stand_desk.color.set(p.desk);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_hardware) matByName.mat_stand_hardware.color.set(p.hardware);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_sheet_paper) matByName.mat_sheet_paper.color.set(p.paper);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
  });

  // 1. Tripod Base & Lower Column
  const lowerHubGeo = makeLatheProfile([
    [0, L.braceHubY - 0.022 * S],
    [L.rHub * 0.72, L.braceHubY - 0.022 * S],
    [L.rHub * 0.92, L.braceHubY - 0.010 * S],
    [L.rHub * 0.92, L.braceHubY + 0.018 * S],
    [L.rOuterTube * 1.18, L.braceHubY + 0.032 * S],
    [0, L.braceHubY + 0.032 * S]
  ], 14);
  const lowerHub = markNamedPart(makeMesh('tripod_brace_hub', lowerHubGeo, matFrame));
  animGroup.add(lowerHub);
  lowerHubGeo.dispose();

  const upperHubGeo = makeLatheProfile([
    [0, L.hubY - 0.028 * S],
    [L.rHub * 0.85, L.hubY - 0.028 * S],
    [L.rHub, L.hubY - 0.014 * S],
    [L.rHub, L.hubY + 0.024 * S],
    [L.rOuterTube * 1.28, L.hubY + 0.042 * S],
    [0, L.hubY + 0.042 * S]
  ], 14);
  const upperHub = markNamedPart(makeMesh('tripod_main_hub', upperHubGeo, matFrame));
  animGroup.add(upperHub);
  upperHubGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.95, L.footH * 0.55],
    [L.rFoot * 0.62, L.footH],
    [0, L.footH]
  ], 12);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.034 * S, 0.005 * S, 1, 2.6));

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (const [idx, ang] of legAngles.entries()) {
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const fx = dx * L.tripodRadius;
    const fz = dz * L.tripodRadius;
    const hx = dx * (L.rHub * 0.78);
    const hz = dz * (L.rHub * 0.78);

    const foot = markNamedPart(makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    makeStrutBetween(
      `tripod_leg_${idx + 1}`,
      [hx, L.hubY + 0.005 * S, hz],
      [fx, L.footH * 0.62, fz],
      [0.013 * S, 0.011 * S],
      matFrame,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );

    const midX = hx + (fx - hx) * 0.48;
    const midY = L.hubY + (L.footH * 0.62 - L.hubY) * 0.48;
    const midZ = hz + (fz - hz) * 0.48;

    makeStrutBetween(
      `tripod_brace_${idx + 1}`,
      [dx * (L.rHub * 0.65), L.braceHubY, dz * (L.rHub * 0.65)],
      [midX, midY, midZ],
      0.0085 * S,
      matHardware,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );

    const clevis = makeMesh(`tripod_clevis_${idx + 1}`, clevisGeo, matHardware);
    clevis.position.set(midX, midY, midZ);
    clevis.rotation.y = ang;
    animGroup.add(clevis);
  }
  footGeo.dispose();
  clevisGeo.dispose();

  const outerShaftGeo = makeLatheProfile([
    [0, L.braceHubY - 0.015 * S],
    [L.rOuterTube, L.braceHubY - 0.015 * S],
    [L.rOuterTube, L.clutchY],
    [0, L.clutchY]
  ], 14);
  const outerShaft = markNamedPart(makeMesh('stand_outer_column', outerShaftGeo, matFrame));
  animGroup.add(outerShaft);
  outerShaftGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.042 * S],
    [L.rOuterTube * 1.15, L.clutchY - 0.042 * S],
    [L.rOuterTube * 1.48, L.clutchY - 0.028 * S],
    [L.rOuterTube * 1.54, L.clutchY],
    [L.rOuterTube * 1.48, L.clutchY + 0.028 * S],
    [L.rInnerTube * 1.35, L.clutchY + 0.042 * S],
    [0, L.clutchY + 0.042 * S]
  ], 16);
  const clutchCollar = markNamedPart(makeMesh('column_clutch_collar', clutchGeo, matRubber));
  animGroup.add(clutchCollar);
  clutchGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.45, 0],
    [L.rKnob * 0.45, 0.018 * S],
    [L.rKnob, 0.024 * S],
    [L.rKnob, 0.042 * S],
    [L.rKnob * 0.72, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  const clutchKnob = markNamedPart(makeMesh('clutch_lock_knob', knobGeo, matHardware));
  clutchKnob.rotation.z = -Math.PI * 0.5;
  clutchKnob.position.set(L.rOuterTube * 1.32, L.clutchY, 0);
  animGroup.add(clutchKnob);

  // 2. Telescoping Inner Shaft (Prismatic Slide Pivot)
  const columnSlidePivot = markNamedPart(mountPivotAtLocal('column_slide_pivot', animGroup, [0, L.clutchY, 0], {
    role: 'column_telescoping',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxSlideY] },
    defaultOpenRatio: 0
  }));

  const innerShaftGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rInnerTube, -0.02 * S],
    [L.rInnerTube, L.upperShaftLen + 0.01 * S],
    [0, L.upperShaftLen + 0.01 * S]
  ], 14);
  const innerShaft = markNamedPart(makeMesh('stand_inner_shaft', innerShaftGeo, matHardware));
  columnSlidePivot.add(innerShaft);
  innerShaftGeo.dispose();

  const yokeBase = markNamedPart(makeMesh(
    'desk_yoke_head',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.052 * S, 0.010 * S, 2, 2.5)),
    matFrame
  ));
  yokeBase.position.set(0, L.upperShaftLen - 0.012 * S, 0);
  columnSlidePivot.add(yokeBase);

  const tiltKnob = markNamedPart(makeMesh('desk_tilt_knob', knobGeo, matHardware));
  tiltKnob.rotation.z = -Math.PI * 0.5;
  tiltKnob.position.set(0.024 * S, L.upperShaftLen, 0);
  columnSlidePivot.add(tiltKnob);
  knobGeo.dispose();

  // 3. Tilting Music Desk Assembly (Zeroed Rest Pose + Offset Sink)
  const deskTiltPivot = markNamedPart(mountPivotAtLocal('desk_tilt_pivot', columnSlidePivot, [0, L.upperShaftLen, 0], {
    role: 'desk_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 25] },
    defaultOpenRatio: deskTilt
  }));
  const deskTiltOffset = makeOffsetGroup(deskTiltPivot, 'desk_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const deskCenterY = 0.095 * S;
  const deskBotY = deskCenterY - L.deskH * 0.5;
  const deskTopY = deskCenterY + L.deskH * 0.5;
  const deskFaceZ = 0.028 * S;

  // Rear mounting spine & sculpted brace plate (back_34 detail)
  const rearMountBracket = markNamedPart(makeMesh(
    'desk_rear_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.036 * S, 0.008 * S, 2, 2.5)),
    matFrame
  ));
  rearMountBracket.position.set(0, 0.028 * S, deskFaceZ - L.deskThick - 0.012 * S);
  deskTiltOffset.add(rearMountBracket);

  const rearSpine = makeMesh(
    'desk_rear_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.72, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.6)),
    matFrame
  );
  rearSpine.position.set(0, deskCenterY + 0.04 * S, deskFaceZ - L.deskThick - 0.006 * S);
  deskTiltOffset.add(rearSpine);

  const boltGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`desk_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * 0.036 * S, 0.028 * S + sy * 0.046 * S, deskFaceZ - L.deskThick - 0.029 * S);
      deskTiltOffset.add(bolt);
    }
  }
  boltGeo.dispose();

  // Main beveled music desk board
  const hw = L.deskW * 0.5;
  const hh = L.deskH * 0.5;
  const deskPlateGeo = makeBeveledExtrude(
    [
      [-hw, -hh],
      [hw, -hh],
      [hw, hh - 0.022 * S],
      [hw - 0.026 * S, hh],
      [-hw + 0.026 * S, hh],
      [-hw, hh - 0.022 * S]
    ],
    L.deskThick,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }
  );
  const deskPlate = markNamedPart(makeMesh('music_desk_plate', deskPlateGeo, matDesk));
  deskPlate.position.set(0, deskCenterY, deskFaceZ - L.deskThick * 0.5);
  deskTiltOffset.add(deskPlate);
  deskPlateGeo.dispose();

  // Subtle decorative recessed relief frame on front of desk
  const deskRelief = makeMesh(
    'music_desk_relief_frame',
    makeRecessedPanel(L.deskW - 0.048 * S, L.deskH - 0.048 * S, 0.012 * S, 0.022 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' }),
    matFrame
  );
  deskRelief.position.set(0, deskCenterY, deskFaceZ + 0.002 * S);
  deskTiltOffset.add(deskRelief);

  // Bottom deep sheet ledge + front lip rail
  const deskLedge = markNamedPart(makeMesh(
    'music_desk_ledge',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.012 * S, 0.018 * S, L.ledgeD, 0.006 * S, 2, L.smoothness)),
    matDesk
  ));
  deskLedge.position.set(0, deskBotY + 0.009 * S, deskFaceZ + L.ledgeD * 0.5 - 0.006 * S);
  deskTiltOffset.add(deskLedge);

  const ledgeLip = makeMesh(
    'music_desk_ledge_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.012 * S, L.ledgeLipH, 0.014 * S, 0.005 * S, 1, 2.6)),
    matHardware
  );
  ledgeLip.position.set(0, deskBotY + 0.014 * S + L.ledgeLipH * 0.35, deskFaceZ + L.ledgeD - 0.012 * S);
  deskTiltOffset.add(ledgeLip);

  // Twin brass spring page-retainer clips
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const clipX = sgn * (L.deskW * 0.38);
    const clipPost = makeMesh(`page_clip_post_${tag}`, makeRoundedBox(0.016 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matHardware);
    clipPost.position.set(clipX, deskBotY + 0.024 * S, deskFaceZ + 0.024 * S);
    const clipArm = makeMesh(`page_clip_arm_${tag}`, makeRoundedBox(0.010 * S, 0.072 * S, 0.008 * S, 0.003 * S, 1, 2.5), matHardware);
    clipArm.position.set(clipX - sgn * 0.012 * S, deskBotY + 0.060 * S, deskFaceZ + 0.025 * S);
    clipArm.rotation.z = sgn * 0.22;
    deskTiltOffset.add(clipPost, clipArm);
  }

  // 4. Optional Double-Page Musical Score + Conductor Baton + Clip-On LED Bar Lamp
  if (hasSheetAndLamp) {
    const pageW = L.deskW * 0.42;
    const pageH = L.deskH * 0.80;
    const pageThick = 0.007 * S;
    const pageBaseZ = deskFaceZ + 0.013 * S;
    const pageY = deskBotY + 0.018 * S + pageH * 0.5;

    const drawScorePage = (ctx2d, w, h, isRightPage) => {
      ctx2d.fillStyle = '#FBF5E6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C8B99B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.fillStyle = '#24201C';
      ctx2d.textAlign = 'center';
      if (!isRightPage) {
        ctx2d.font = 'bold 26px serif';
        ctx2d.fillText('NOCTURNE IN D', w * 0.5, 48, w - 64);
        ctx2d.font = 'italic 16px serif';
        ctx2d.fillText('Andante espressivo', w * 0.5, 72, w - 80);
      } else {
        ctx2d.font = 'bold 18px serif';
        ctx2d.fillText('II. ALLEGRO', w * 0.5, 48, w - 64);
      }

      const startY = isRightPage ? 84 : 104;
      const staffCount = 5;
      const staffGap = (h - startY - 36) / staffCount;
      for (let s = 0; s < staffCount; s++) {
        const sy = startY + s * staffGap;
        ctx2d.strokeStyle = '#3B342D';
        ctx2d.lineWidth = 2;
        for (let line = 0; line < 5; line++) {
          const ly = sy + line * 9;
          ctx2d.beginPath();
          ctx2d.moveTo(28, ly);
          ctx2d.lineTo(w - 28, ly);
          ctx2d.stroke();
        }
        // Barlines
        for (const bx of [28, w * 0.52, w - 28]) {
          ctx2d.beginPath();
          ctx2d.moveTo(bx, sy);
          ctx2d.lineTo(bx, sy + 36);
          ctx2d.stroke();
        }
        // Stylized musical notes and beams
        ctx2d.fillStyle = '#1E1A16';
        for (let n = 0; n < 7; n++) {
          const nx = 54 + n * ((w - 104) / 6);
          const offsetIdx = (s * 3 + n * 2 + (isRightPage ? 1 : 0)) % 5;
          const ny = sy + offsetIdx * 9;
          ctx2d.beginPath();
          ctx2d.ellipse(nx, ny, 7, 5, -0.3, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.lineWidth = 2.4;
          ctx2d.beginPath();
          ctx2d.moveTo(nx + 6, ny);
          ctx2d.lineTo(nx + 6, ny - 24);
          ctx2d.stroke();
          if (n % 2 === 0 && n < 6) {
            const nx2 = 54 + (n + 1) * ((w - 104) / 6);
            const ny2 = sy + ((s * 3 + (n + 1) * 2 + (isRightPage ? 1 : 0)) % 5) * 9;
            ctx2d.lineWidth = 4.5;
            ctx2d.beginPath();
            ctx2d.moveTo(nx + 6, ny - 24);
            ctx2d.lineTo(nx2 + 6, ny2 - 24);
            ctx2d.stroke();
          }
        }
      }
      ctx2d.fillStyle = '#5A4D3F';
      ctx2d.font = 'bold 14px serif';
      ctx2d.fillText(isRightPage ? '2' : '1', w * 0.5, h - 18, 40);
    };

    const matScoreL = makeCanvasDecal('mat_score_page_l', (ctx2d, w, h) => drawScorePage(ctx2d, w, h, false), {
      width: 256, height: 384, roughness: 0.84, metalness: 0.0
    });
    const matScoreR = makeCanvasDecal('mat_score_page_r', (ctx2d, w, h) => drawScorePage(ctx2d, w, h, true), {
      width: 256, height: 384, roughness: 0.84, metalness: 0.0
    });

    const pageGeo = makeRoundedBox(pageW, pageH, pageThick, 0.002 * S, 1, 2.6);
    const pageL = markNamedPart(makeMesh('music_sheet_page_l', pageGeo, matPaper));
    pageL.position.set(-pageW * 0.505, pageY, pageBaseZ);
    pageL.rotation.y = 0.035;
    deskTiltOffset.add(pageL);

    const pageR = markNamedPart(makeMesh('music_sheet_page_r', pageGeo, matPaper));
    pageR.position.set(pageW * 0.505, pageY, pageBaseZ);
    pageR.rotation.y = -0.035;
    deskTiltOffset.add(pageR);
    pageGeo.dispose();

    mountSurfaceDecal('music_score_decal_l', pageL, matScoreL, [pageW * 0.94, pageH * 0.94], {
      face: '+z', surfaceOffset: 0.0025 * S, parent: deskTiltOffset
    });
    mountSurfaceDecal('music_score_decal_r', pageR, matScoreR, [pageW * 0.94, pageH * 0.94], {
      face: '+z', surfaceOffset: 0.0025 * S, parent: deskTiltOffset
    });

    // Conductor's baton resting asymmetrically on bottom ledge
    const batonHandleGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.006 * S], [0.011 * S, 0.028 * S], [0.007 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const batonHandle = markNamedPart(makeMesh('conductor_baton_handle', batonHandleGeo, matHardware));
    batonHandle.rotation.z = -Math.PI * 0.5;
    batonHandle.position.set(-L.deskW * 0.30, deskBotY + 0.025 * S, deskFaceZ + L.ledgeD * 0.62);
    deskTiltOffset.add(batonHandle);
    batonHandleGeo.dispose();

    makeStrutBetween(
      'conductor_baton_shaft',
      [-L.deskW * 0.21, deskBotY + 0.025 * S, deskFaceZ + L.ledgeD * 0.62],
      [L.deskW * 0.16, deskBotY + 0.024 * S, deskFaceZ + L.ledgeD * 0.56],
      [0.0045 * S, 0.0022 * S],
      matPaper,
      { parent: deskTiltOffset, embed: 0.006 * S, radialSeg: 8 }
    );

    // Clip-on Conductor LED Light Bar at top rim of music desk
    const lampClamp = markNamedPart(makeMesh(
      'conductor_lamp_clamp',
      bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, 2.6)),
      matRubber
    ));
    lampClamp.position.set(0, deskTopY - 0.004 * S, deskFaceZ - L.deskThick * 0.5);
    deskTiltOffset.add(lampClamp);

    const gooseNeckGeo = makeTaperedTube(
      [
        [0, deskTopY + 0.008 * S, deskFaceZ - L.deskThick * 0.5],
        [0, deskTopY + 0.068 * S, deskFaceZ + 0.012 * S],
        [0, deskTopY + 0.082 * S, deskFaceZ + 0.072 * S]
      ],
      [0.009 * S, 0.008 * S, 0.0075 * S],
      10,
      8
    );
    const gooseNeck = markNamedPart(makeMesh('conductor_lamp_neck', gooseNeckGeo, matFrame));
    deskTiltOffset.add(gooseNeck);
    gooseNeckGeo.dispose();

    const lampHead = markNamedPart(makeMesh(
      'conductor_lamp_bar',
      bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.56, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.5)),
      matFrame
    ));
    lampHead.position.set(0, deskTopY + 0.082 * S, deskFaceZ + 0.082 * S);
    lampHead.rotation.x = 0.25;
    deskTiltOffset.add(lampHead);

    const lampDiffuser = markNamedPart(makeMesh(
      'conductor_lamp_diffuser',
      makeRoundedBox(L.deskW * 0.50, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4),
      matGlow,
      false
    ));
    lampDiffuser.position.set(0, deskTopY + 0.070 * S, deskFaceZ + 0.080 * S);
    lampDiffuser.rotation.x = 0.25;
    deskTiltOffset.add(lampDiffuser);

    const powerLed = makeMesh('conductor_lamp_led', new THREE.SphereGeometry(0.005 * S, 8, 6), matGlow, false);
    powerLed.position.set(L.deskW * 0.26, deskTopY + 0.085 * S, deskFaceZ + 0.098 * S);
    deskTiltOffset.add(powerLed);
  }

  // 5. Sockets & Colliders
  addSocket('tabletop_center', deskTiltOffset, [0, deskBotY + 0.020 * S, deskFaceZ + L.ledgeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'tome', 'pickup']
  });
  addSocket('top_stack', deskTiltOffset, [0, deskTopY, deskFaceZ - L.deskThick * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerHub, upperHub, outerShaft, clutchCollar], {
    name: 'col_stand_base',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deskPlate, deskLedge, rearMountBracket], {
    name: 'col_stand_desk',
    type: 'box',
    parentNode: deskTiltOffset,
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