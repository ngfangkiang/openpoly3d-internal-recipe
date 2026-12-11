// Asset: retro_card_clock_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright vintage punch-card time clock case with hinged service door, analog dial, gear train, and side punch lever.
// Rig: hinge_mechanism (door_l_pivot + lever_pivot), zeroed rest pose, day/night status lamp & 4-view detail.

export const meta = {
  id: 'retro_card_clock_case',
  name: 'Retro Card Clock Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'clock', 'timecard', 'office', 'factory', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside clock service bay behind the hinged front door for small gear or relic props',
    slot_1: 'Front lower punch throat for inserting or ejecting timecard pickups',
    top_stack: 'Top crown surface for stacking small desk props or bell accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'factory_oak',
      options: ['factory_oak', 'enamel_teal', 'brass_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasTopBell: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Factory Oak Time Clock',
      values: { colorway: 'factory_oak', accentColor: '', caseWidth: 0.42, hasTopBell: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bell-Free Desk Case',
      values: { colorway: 'enamel_teal', accentColor: '', caseWidth: 0.34, hasTopBell: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Workshop Master Clock',
      values: { colorway: 'brass_workshop', accentColor: '', caseWidth: 0.54, hasTopBell: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Open Inspection',
      values: { colorway: 'factory_oak', accentColor: '#00E5FF', caseWidth: 0.44, hasTopBell: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Enamel Office Unit',
      values: { colorway: 'enamel_teal', accentColor: '#FF9E2C', caseWidth: 0.50, hasTopBell: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_timecard_rack',
    'vintage_punch_timecard_stack',
    'factory_shift_bell_panel',
    'retro_desk_calendar_flip'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeCogPoints, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['factory_oak', 'enamel_teal', 'brass_workshop'], 'factory_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.34, 0.54, 0.42);
  const hasTopBell = options.hasTopBell !== undefined ? Boolean(options.hasTopBell) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasTopBell, openAmount, nightMode, scale: scaleVal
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
    factory_oak:    { body: '#8B5A32', trim: '#3A414A', brass: '#D4A24C', steel: '#A8B5C2', card: '#F4EBD3', lamp: '#FF9E2C' },
    enamel_teal:    { body: '#2F6F73', trim: '#2E343D', brass: '#D9B266', steel: '#C0CCD8', card: '#F8F2E2', lamp: '#00E5FF' },
    brass_workshop: { body: '#5C3B24', trim: '#2A2F36', brass: '#E2B44F', steel: '#9AA7B5', card: '#EFE3C4', lamp: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.factory_oak;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseH = 0.62 * S;
  const caseD = 0.24 * S;
  const footH = 0.024 * S;
  const plinthH = 0.046 * S;
  const baseTopY = footH + plinthH;
  const caseTopY = baseTopY + caseH;
  const crownH = 0.038 * S;
  const crownTopY = caseTopY + crownH;
  const wallThick = 0.032 * S;
  const recessD = 0.14 * S;
  const interiorBackZ = caseD * 0.5 - recessD;
  const slotBayH = 0.16 * S;
  const doorH = caseH - slotBayH - 0.016 * S;
  const doorCenterY = baseTopY + slotBayH + 0.008 * S + doorH * 0.5;
  const doorThick = 0.028 * S;
  const dialCenterY = doorCenterY + 0.022 * S;
  const dialRelY = dialCenterY - doorCenterY;
  const rDial = Math.min(caseW * 0.34, doorH * 0.34);
  const rBezel = rDial * 1.08;
  const leverY = baseTopY + slotBayH * 0.62;
  const rBell = 0.056 * S;

  const L = strictLayout({
    S, caseW, caseH, caseD, footH, plinthH, baseTopY, caseTopY, crownH, crownTopY,
    wallThick, recessD, interiorBackZ, slotBayH, doorH, doorCenterY, doorThick,
    dialCenterY, dialRelY, rDial, rBezel, leverY, rBell
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matBody = makeMat('mat_clock_body', colorway === 'enamel_teal' ? 'primary_surface' : 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'enamel_teal' ? 0.56 : 0.74,
    metalness: colorway === 'enamel_teal' ? 0.08 : 0.02,
    microKind: colorway === 'enamel_teal' ? 'panel_lines' : 'wood',
    weathering: weatherVal
  });
  const matTrim = makeMat('mat_clock_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: weatherVal
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'none'
  });
  const matSteel = makeMat('mat_clock_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, weathering: 'none'
  });
  const matCard = makeMat('mat_clock_card', 'cloth_accent', {
    color: pal.card, roughness: 0.88, metalness: 0.0, microTexture: false
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_clock_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.factory_oak;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_clock_body) matByName.mat_clock_body.color.set(p.body);
    if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.trim);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_steel) matByName.mat_clock_steel.color.set(p.steel);
    if (matByName.mat_clock_card) matByName.mat_clock_card.color.set(p.card);
    if (matByName.mat_clock_lamp) {
      matByName.mat_clock_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_clock_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_clock_lamp, lHex, 1.45);
    }
  });

  // 1. Primary Cabinet Body (True Recessed Front Chamber)
  const bodyGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallThick, L.recessD, 0.014 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('clock_case_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.baseTopY + L.caseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Stepped Plinth, Feet & Top Crown
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.036 * S, L.plinthH, L.caseD + 0.036 * S, 0.012 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('clock_case_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, L.footH * 0.55], [0.024 * S, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.caseW * 0.5 - 0.036 * S), 0, sz * (L.caseD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.044 * S, L.crownH, L.caseD + 0.040 * S, 0.012 * S, 2, smoothVal, 1.04));
  const crownMesh = markNamedPart(makeMesh('clock_case_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.caseTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.016 * S, 0.012 * S, L.caseD + 0.016 * S, 0.004 * S, 1, 2.5));
  const crownTrim = makeMesh('clock_crown_trim', crownTrimGeo, matBrass);
  crownTrim.position.set(0, L.caseTopY + 0.004 * S, 0);
  animGroup.add(crownTrim);
  crownTrimGeo.dispose();

  // 2. Interior Clock Dial, 3D Hands & Visible Gear Train
  const dialPlateGeo = makeLatheProfile([
    [0, -0.009 * S], [L.rDial, -0.009 * S], [L.rDial, 0.009 * S], [0, 0.009 * S]
  ], 28);
  dialPlateGeo.rotateX(Math.PI * 0.5);
  const dialPlate = markNamedPart(makeMesh('clock_dial_plate', dialPlateGeo, matCard));
  dialPlate.position.set(0, L.dialCenterY, L.interiorBackZ + 0.016 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FAF4E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const major = i % 5 === 0;
      const r0 = rad * (major ? 0.76 : 0.85);
      const r1 = rad * 0.92;
      ctx2d.strokeStyle = major ? '#1E232A' : '#6A717D';
      ctx2d.lineWidth = major ? 6 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = [['12', 0], ['3', Math.PI * 0.5], ['6', Math.PI], ['9', Math.PI * 1.5]];
    for (const [txt, a] of labels) {
      const px = cx + Math.sin(a) * rad * 0.58;
      const py = cy - Math.cos(a) * rad * 0.58;
      ctx2d.fillText(txt, px, py, 64);
    }
    ctx2d.fillStyle = '#8B3A2B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AUTO-STAMP', cx, cy + rad * 0.28, w * 0.44);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('clock_dial_face', dialPlate, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const handBaseZ = L.interiorBackZ + 0.036 * S;
  const hourHandGeo = makeRoundedBox(0.012 * S, L.rDial * 0.54, 0.006 * S, 0.002 * S, 1, 2.5);
  hourHandGeo.translate(0, L.rDial * 0.22, 0);
  const hourHand = makeMesh('clock_hand_hour', hourHandGeo, matTrim);
  hourHand.position.set(0, L.dialCenterY, handBaseZ);
  hourHand.rotation.z = 0.85;
  animGroup.add(hourHand);
  hourHandGeo.dispose();

  const minHandGeo = makeRoundedBox(0.009 * S, L.rDial * 0.78, 0.005 * S, 0.002 * S, 1, 2.5);
  minHandGeo.translate(0, L.rDial * 0.34, 0);
  const minHand = makeMesh('clock_hand_min', minHandGeo, matTrim);
  minHand.position.set(0, L.dialCenterY, handBaseZ + 0.008 * S);
  minHand.rotation.z = -0.62;
  animGroup.add(minHand);
  minHandGeo.dispose();

  const secHandGeo = makeRoundedBox(0.005 * S, L.rDial * 0.82, 0.004 * S, 0.0015 * S, 1, 2.4);
  secHandGeo.translate(0, L.rDial * 0.30, 0);
  const secHand = makeMesh('clock_hand_sec', secHandGeo, matLamp, false);
  secHand.position.set(0, L.dialCenterY, handBaseZ + 0.015 * S);
  secHand.rotation.z = -2.1;
  animGroup.add(secHand);
  secHandGeo.dispose();

  const capGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.013 * S, 0.012 * S], [0, 0.016 * S]], 12);
  capGeo.rotateX(Math.PI * 0.5);
  const handCap = makeMesh('clock_hand_cap', capGeo, matBrass);
  handCap.position.set(0, L.dialCenterY, handBaseZ + 0.014 * S);
  animGroup.add(handCap);
  capGeo.dispose();

  // Internal Gear Train & Ink Ribbon Spools (Visible Behind Door)
  const rGear = 0.044 * S;
  const gearMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, rGear, rGear * 0.76, 0.45), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const gearMain = markNamedPart(makeMesh('clock_gear_main', gearMainGeo, matBrass));
  gearMain.position.set(-L.caseW * 0.16, L.baseTopY + L.slotBayH + 0.068 * S, L.interiorBackZ + 0.024 * S);
  animGroup.add(gearMain);
  gearMainGeo.dispose();

  const gearSmallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(9, rGear * 0.68, rGear * 0.50, 0.45), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const gearSmall = makeMesh('clock_gear_escapement', gearSmallGeo, matSteel);
  gearSmall.position.set(-L.caseW * 0.16 + rGear * 1.48, L.baseTopY + L.slotBayH + 0.088 * S, L.interiorBackZ + 0.024 * S);
  animGroup.add(gearSmall);
  gearSmallGeo.dispose();

  const rSpool = 0.026 * S;
  const spoolGeo = makeLatheProfile([
    [0, 0], [rSpool, 0], [rSpool, 0.006 * S], [rSpool * 0.55, 0.008 * S],
    [rSpool * 0.55, 0.030 * S], [rSpool, 0.032 * S], [rSpool, 0.038 * S], [0, 0.038 * S]
  ], 14);
  spoolGeo.rotateX(Math.PI * 0.5);
  for (const [sIdx, sx] of [[1, -L.caseW * 0.24], [2, L.caseW * 0.24]]) {
    const spool = makeMesh(`clock_ribbon_spool_${sIdx}`, spoolGeo, matTrim);
    spool.position.set(sx, L.baseTopY + L.slotBayH + 0.048 * S, L.interiorBackZ + 0.012 * S);
    animGroup.add(spool);
  }
  spoolGeo.dispose();

  // 3. Lower Front Card Punch Throat, Status Lamp & Protruding Timecard
  const slotPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.032 * S, L.slotBayH - 0.012 * S, 0.032 * S, 0.008 * S, 2, smoothVal));
  const slotPlate = markNamedPart(makeMesh('card_throat_plate', slotPlateGeo, matTrim));
  slotPlate.position.set(0, L.baseTopY + L.slotBayH * 0.5, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(slotPlate);
  slotPlateGeo.dispose();

  const chuteW = Math.min(L.caseW * 0.52, 0.20 * S);
  const chuteLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(chuteW + 0.028 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const chuteLip = markNamedPart(makeMesh('card_chute_lip', chuteLipGeo, matBrass));
  chuteLip.position.set(-0.02 * S, L.baseTopY + L.slotBayH * 0.42, L.caseD * 0.5 + 0.024 * S);
  animGroup.add(chuteLip);
  chuteLipGeo.dispose();

  const cardW = chuteW * 0.78;
  const cardH = 0.115 * S;
  const cardGeo = makeRoundedBox(cardW, cardH, 0.006 * S, 0.002 * S, 1, 2.4);
  const timecard = markNamedPart(makeMesh('punch_timecard', cardGeo, matCard));
  timecard.position.set(-0.02 * S, L.baseTopY + L.slotBayH * 0.42 + cardH * 0.36, L.caseD * 0.5 + 0.034 * S);
  timecard.rotation.x = 0.16;
  animGroup.add(timecard);
  cardGeo.dispose();

  const matCardDecal = makeCanvasDecal('mat_timecard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EDD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B4C7E';
    ctx2d.fillRect(10, 10, w - 20, 42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIME CARD', w * 0.5, 32, w - 32);
    ctx2d.strokeStyle = '#3B5978';
    ctx2d.lineWidth = 3;
    for (let r = 0; r < 6; r++) {
      const y = 70 + r * 28;
      ctx2d.beginPath();
      ctx2d.moveTo(14, y);
      ctx2d.lineTo(w - 14, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('08:02 AM  IN', w * 0.5, 84, w - 36);
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.0 });

  mountSurfaceDecal('punch_timecard_print', timecard, matCardDecal, [cardW * 0.88, cardH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Status Indicator Lamp on Lower Right of Throat Plate
  const lampBezelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.016 * S], [0, 0.016 * S]], 14);
  lampBezelGeo.rotateX(Math.PI * 0.5);
  const lampBezel = makeMesh('status_lamp_bezel', lampBezelGeo, matBrass);
  lampBezel.position.set(L.caseW * 0.34, L.baseTopY + L.slotBayH * 0.55, L.caseD * 0.5 + 0.016 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampLens = markNamedPart(makeMesh('status_lamp_lens', new THREE.SphereGeometry(0.015 * S, 12, 10), matLamp, false));
  lampLens.scale.set(1.0, 1.0, 0.65);
  lampLens.position.set(L.caseW * 0.34, L.baseTopY + L.slotBayH * 0.55, L.caseD * 0.5 + 0.030 * S);
  animGroup.add(lampLens);

  // 4. Hinged Front Service Door (door_l_pivot on -X viewer-left, swings out with -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.caseW * 0.5, L.doorCenterY, L.caseD * 0.5], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-88, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const winHalfW = L.rDial * 0.90;
  const winHalfH = L.rDial * 0.90;
  const sideStileW = Math.max(0.032 * S, L.caseW * 0.5 - winHalfW);
  const topRailH = Math.max(0.030 * S, L.doorH * 0.5 - (L.dialRelY + winHalfH));
  const botRailH = Math.max(0.036 * S, L.doorH * 0.5 + (L.dialRelY - winHalfH));

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideStileW, L.doorH, L.doorThick, 0.007 * S, 2, smoothVal));
  const stileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matBody));
  stileL.position.set(sideStileW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileL);

  const stileR = makeMesh('door_stile_r', stileGeo, matBody);
  stileR.position.set(L.caseW - sideStileW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const innerSpanW = Math.max(0.04 * S, L.caseW - sideStileW * 2 + 0.006 * S);
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, topRailH, L.doorThick - 0.004 * S, 0.006 * S, 1, smoothVal));
  const topRail = makeMesh('door_rail_top', topRailGeo, matBody);
  topRail.position.set(L.caseW * 0.5, L.doorH * 0.5 - topRailH * 0.5, L.doorThick * 0.5);
  doorOffset.add(topRail);
  topRailGeo.dispose();

  const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, botRailH, L.doorThick - 0.004 * S, 0.006 * S, 1, smoothVal));
  const botRail = makeMesh('door_rail_bot', botRailGeo, matBody);
  botRail.position.set(L.caseW * 0.5, -L.doorH * 0.5 + botRailH * 0.5, L.doorThick * 0.5);
  doorOffset.add(botRail);
  botRailGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.015 * S, 12, 28);
  const clockBezel = markNamedPart(makeMesh('clock_glass_bezel', bezelGeo, matBrass));
  clockBezel.position.set(L.caseW * 0.5, L.dialRelY, L.doorThick + 0.004 * S);
  doorOffset.add(clockBezel);
  bezelGeo.dispose();

  const glassGeo = new THREE.SphereGeometry(L.rBezel * 0.96, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.42);
  glassGeo.rotateX(Math.PI * 0.5);
  glassGeo.scale(1, 1, 0.24);
  const clockGlass = markNamedPart(makeMesh('clock_glass_lens', glassGeo, matGlass, false));
  clockGlass.position.set(L.caseW * 0.5, L.dialRelY, L.doorThick + 0.004 * S);
  doorOffset.add(clockGlass);
  glassGeo.dispose();

  // Door Lock Escutcheon & Strap Hinges
  const lockPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.068 * S, 0.012 * S, 0.005 * S, 1, 2.5));
  const lockPlate = markNamedPart(makeMesh('door_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(L.caseW - 0.022 * S, -L.doorH * 0.16, L.doorThick + 0.006 * S);
  doorOffset.add(lockPlate);
  lockPlateGeo.dispose();

  const lockCoreGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0, 0.014 * S]], 10);
  lockCoreGeo.rotateX(Math.PI * 0.5);
  const lockCore = makeMesh('door_lock_core', lockCoreGeo, matSteel);
  lockCore.position.set(L.caseW - 0.022 * S, -L.doorH * 0.16, L.doorThick + 0.008 * S);
  doorOffset.add(lockCore);
  lockCoreGeo.dispose();

  const hingePinGeo = makeLatheProfile([[0, -0.026 * S], [0.010 * S, -0.026 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (const [hIdx, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hPin = makeMesh(`door_hinge_pin_${hIdx}`, hingePinGeo, matBrass);
    hPin.position.set(-0.004 * S, hy, 0.004 * S);
    doorOffset.add(hPin);
  }
  hingePinGeo.dispose();

  // 5. Right-Side Mechanical Punch Lever (lever_pivot on +X)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.caseW * 0.5 + 0.008 * S, L.leverY, 0.01 * S], {
    role: 'punch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.45, 0, 0] });

  const hubGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.026 * S], [0, 0.026 * S]], 14);
  hubGeo.rotateZ(-Math.PI * 0.5);
  const leverHub = makeMesh('lever_hub', hubGeo, matBrass);
  leverHub.position.set(-0.012 * S, 0, 0);
  leverOffset.add(leverHub);
  hubGeo.dispose();

  makeStrutBetween('lever_arm_bar', [0.016 * S, 0, 0], [0.032 * S, 0.135 * S, 0.085 * S], [0.011 * S, 0.009 * S], matSteel, {
    embed: 0.010 * S, radialSeg: 10, parent: leverOffset
  });

  const rKnob = 0.024 * S;
  const knobGeo = makeLatheProfile([
    [0, -0.026 * S], [rKnob * 0.72, -0.024 * S], [rKnob, 0], [rKnob * 0.85, 0.022 * S], [0, 0.028 * S]
  ], 14);
  knobGeo.rotateZ(-Math.PI * 0.5);
  const leverKnob = markNamedPart(makeMesh('lever_knob', knobGeo, matTrim));
  leverKnob.position.set(0.036 * S, 0.138 * S, 0.088 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Optional Twin Brass Shift Bells (hasTopBell structure knob)
  if (hasTopBell) {
    const bellArchW = Math.min(L.caseW * 0.48, 0.19 * S);
    const bellPostH = 0.088 * S;
    const bellGeo = makeLatheProfile([
      [0, 0], [L.rBell, 0], [L.rBell * 0.96, 0.026 * S], [L.rBell * 0.68, 0.048 * S], [0, 0.056 * S]
    ], 18);

    for (const [bIdx, bx] of [[1, -bellArchW * 0.5], [2, bellArchW * 0.5]]) {
      makeStrutBetween(`bell_post_${bIdx}`, [bx, L.crownTopY - 0.012 * S, 0], [bx, L.crownTopY + bellPostH * 0.55, 0], 0.010 * S, matTrim, {
        embed: 0.008 * S, radialSeg: 8, parent: animGroup
      });
      const bell = markNamedPart(makeMesh(`shift_bell_${bIdx}`, bellGeo, matBrass));
      bell.position.set(bx, L.crownTopY + bellPostH * 0.46, 0);
      bell.rotation.z = bx < 0 ? 0.22 : -0.22;
      animGroup.add(bell);
    }
    bellGeo.dispose();

    makeStrutBetween('bell_striker_stem', [0, L.crownTopY - 0.010 * S, 0], [0, L.crownTopY + bellPostH * 0.96, 0], 0.008 * S, matSteel, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });
    const strikerHead = makeMesh('bell_striker_head', new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass);
    strikerHead.position.set(0, L.crownTopY + bellPostH * 0.98, 0);
    animGroup.add(strikerHead);
  }

  // 7. Back-3/4 Wall-Mount Bracket, Ventilation Louvers & Serial Nameplate
  const backPlateW = L.caseW * 0.80;
  const backPlateH = L.caseH * 0.72;
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPlateW, backPlateH, 0.018 * S, 0.006 * S, 1, 2.5));
  const backPlate = markNamedPart(makeMesh('back_mount_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, L.baseTopY + L.caseH * 0.52, -L.caseD * 0.5 - 0.008 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const ventGeo = makeRoundedBox(backPlateW * 0.62, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`back_vent_${v + 1}`, ventGeo, matSteel);
    vent.position.set(0, L.baseTopY + L.caseH * 0.68 - v * 0.032 * S, -L.caseD * 0.5 - 0.018 * S);
    vent.rotation.x = 0.25;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL RC-408', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('SER. NO. 004192', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('back_serial_plate', backPlate, matSerialDecal, [backPlateW * 0.58, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -backPlateH * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.baseTopY + L.slotBayH + 0.06 * S, L.interiorBackZ + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.02 * S, L.baseTopY + L.slotBayH * 0.48, L.caseD * 0.5 + 0.036 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + (hasTopBell ? 0.115 * S : 0.0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_clock_case',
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