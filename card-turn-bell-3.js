// Asset: card_turn_bell | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: turned plinth + resonant bell dome | Secondary: spring plunger + turn-flag lever | Tertiary: card easel + suit decals

export const meta = {
  id: 'card_turn_bell',
  name: 'Card Turn Bell',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'turn_indicator', 'customizable_colorway'],
  sceneTags: ['card_game', 'tabletop', 'bell', 'turn_trigger', 'boardgame', 'prop', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of plunger button cap for floating turn status VFX or tokens',
    slot_1: 'Front tabletop tray anchor for active turn card or dealer token',
    interior_socket: 'Center dome resonance cavity for chime wave or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'crimson_casino', 'arcane_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasCardStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      label: 'Royal Brass Turn Bell',
      values: { colorway: 'royal_brass', accentColor: '', bellRadius: 0.24, hasCardStand: true, triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Casino Bell',
      values: { colorway: 'crimson_casino', accentColor: '', bellRadius: 0.18, hasCardStand: false, triggered: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tournament Bell',
      values: { colorway: 'arcane_cobalt', accentColor: '', bellRadius: 0.32, hasCardStand: true, triggered: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Active Turn Glow Bell',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', bellRadius: 0.26, hasCardStand: true, triggered: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Classic Service Bell',
      values: { colorway: 'crimson_casino', accentColor: '#FF9E2C', bellRadius: 0.28, hasCardStand: false, triggered: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'card_deck_tray',
    'tabletop_turn_hourglass',
    'dealer_chip_stack',
    'wooden_dice_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'crimson_casino', 'arcane_cobalt'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellRadius = clamp(options.bellRadius, 0.18, 0.32, 0.24);
  const hasCardStand = options.hasCardStand !== undefined ? Boolean(options.hasCardStand) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellRadius, hasCardStand, triggered, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_brass: {
      wood: '#7A4B2A',
      velvet: '#8E2434',
      bell: '#D8A648',
      iron: '#3A414A',
      cap: '#C93B4B',
      glow: '#FF9E2C'
    },
    crimson_casino: {
      wood: '#4B2820',
      velvet: '#1E6B47',
      bell: '#C8CFD8',
      iron: '#2E333B',
      cap: '#D93848',
      glow: '#FF3B6B'
    },
    arcane_cobalt: {
      wood: '#3D3B54',
      velvet: '#2A4E8C',
      bell: '#C9B06B',
      iron: '#343D4B',
      cap: '#2F6FD6',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBell = bellRadius * S;
  const rBase = rBell * 1.24;
  const footH = 0.024 * S;
  const baseH = 0.078 * S;
  const collarH = 0.020 * S;
  const domeBaseY = footH + baseH + collarH - 0.008 * S;
  const domeH = rBell * 0.74;
  const domeTopY = domeBaseY + domeH;
  const crownH = 0.026 * S;
  const rCrown = rBell * 0.24;
  const plungerTravel = 0.032 * S;
  const plungerRestY = domeTopY + crownH + 0.038 * S;
  const rPlungerCap = rBell * 0.30;
  const plungerCapH = 0.034 * S;
  const leverPivotX = rBase * 0.94;
  const leverPivotY = footH + baseH * 0.64;
  const leverPivotZ = -rBase * 0.08;
  const cardW = Math.min(rBell * 0.86, 0.19 * S);
  const cardH = cardW * 1.38;
  const cardThick = 0.010 * S;

  const L = strictLayout({
    S, rBell, rBase, footH, baseH, collarH, domeBaseY, domeH, domeTopY,
    crownH, rCrown, plungerTravel, plungerRestY, rPlungerCap, plungerCapH,
    leverPivotX, leverPivotY, leverPivotZ, cardW, cardH, cardThick,
    hasCardStand, triggered
  });

  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_bell_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matBell = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.bell,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCap = makeMat('mat_bell_plunger_cap', 'primary_surface', {
    color: pal.cap,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22
  });
  const matCard = makeMat('mat_bell_card_stock', 'secondary_trim', {
    color: '#FFF6E5',
    roughness: 0.76,
    metalness: 0.01
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_velvet) matByName.mat_bell_velvet.color.set(p.velvet);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.bell);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_plunger_cap) matByName.mat_bell_plunger_cap.color.set(p.cap);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.4);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Stepped Turned Wooden Plinth Base
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.baseH * 0.16],
    [L.rBase * 0.98, L.baseH * 0.42],
    [L.rBase * 0.90, L.baseH * 0.62],
    [L.rBase * 0.93, L.baseH * 0.78],
    [L.rBase * 0.87, L.baseH],
    [0, L.baseH]
  ], radialSeg, null, 40);
  const plinthMesh = markNamedPart(makeMesh('bell_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Four Grounded Brass Bun Feet (planted strictly at y = 0)
  const rFoot = 0.030 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.72, 0],
    [rFoot, L.footH * 0.45],
    [rFoot * 0.82, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], lodSeg(12, 8), null, 38);
  const footDist = L.rBase * 0.76;
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`bell_foot_${fi + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * footDist, 0, Math.sin(ang) * footDist);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Plush Velvet Acoustic Cushion Ring & Localized Turn-Status Glow Ring
  const rVelvet = L.rBell * 1.07;
  const velvetGeo = makeLatheProfile([
    [0, 0],
    [rVelvet * 0.98, 0],
    [rVelvet, L.collarH * 0.55],
    [rVelvet * 0.92, L.collarH],
    [0, L.collarH]
  ], radialSeg, null, 45);
  const velvetMesh = markNamedPart(makeMesh('bell_velvet_collar', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.footH + L.baseH - 0.004 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(L.rBase * 0.915, 0.0085 * S, 8, radialSeg);
  const statusRing = markNamedPart(makeMesh('bell_status_ring', statusRingGeo, matGlow, false));
  statusRing.rotation.x = Math.PI * 0.5;
  statusRing.position.set(0, L.footH + L.baseH * 0.72, 0);
  animGroup.add(statusRing);
  statusRingGeo.dispose();

  // 4. Perimeter Chunky Brass Rivets around Plinth Skirt
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  const rRivetRing = L.rBase * 0.99;
  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`bell_rim_rivet_${ri + 1}`, rivetGeo, matBell);
    rivet.position.set(Math.cos(ang) * rRivetRing, L.footH + L.baseH * 0.30, Math.sin(ang) * rRivetRing);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 5. Hero Brass Resonant Call-Bell Dome
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rBell * 1.01, 0],
    [L.rBell * 1.02, L.domeH * 0.09],
    [L.rBell * 0.97, L.domeH * 0.22],
    [L.rBell * 0.95, L.domeH * 0.34],
    [L.rBell * 0.87, L.domeH * 0.54],
    [L.rBell * 0.72, L.domeH * 0.73],
    [L.rBell * 0.50, L.domeH * 0.88],
    [L.rBell * 0.28, L.domeH * 0.97],
    [0, L.domeH]
  ], radialSeg, null, 52);
  const domeMesh = markNamedPart(makeMesh('bell_dome', domeGeo, matBell));
  domeMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 6. Sculpted Crown Ferrule & Compression Spring
  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 1.12, 0],
    [L.rCrown * 1.02, L.crownH * 0.45],
    [L.rCrown * 0.82, L.crownH * 0.88],
    [L.rCrown * 0.72, L.crownH],
    [0, L.crownH]
  ], lodSeg(18, 12), null, 38);
  const crownMesh = markNamedPart(makeMesh('bell_crown_collar', crownGeo, matIron));
  crownMesh.position.set(0, L.domeTopY - 0.008 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const springPts = [];
  const springTurns = 3;
  const springSteps = 28;
  const rSpring = L.rCrown * 0.56;
  const springY0 = L.domeTopY + L.crownH * 0.70;
  const springY1 = L.plungerRestY - L.triggered * L.plungerTravel + 0.006 * S;
  for (let si = 0; si <= springSteps; si++) {
    const t = si / springSteps;
    const ang = t * springTurns * Math.PI * 2;
    springPts.push([Math.cos(ang) * rSpring, springY0 + (springY1 - springY0) * t, Math.sin(ang) * rSpring]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0055 * S, lodSeg(24, 14), 6, { capEnds: true });
  const springMesh = markNamedPart(makeMesh('bell_plunger_spring', springGeo, matBell));
  animGroup.add(springMesh);
  springGeo.dispose();

  // 7. Articulated Pressable Plunger (Prismatic Slide · Zeroed Rest Pose)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerRestY, 0], {
    role: 'button_press',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerTravel, 0] },
    defaultOpenRatio: L.triggered
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_press_offset', {
    pos: [0, -L.triggered * L.plungerTravel, 0]
  });

  const stemLen = 0.072 * S;
  const rStem = L.rCrown * 0.34;
  const stemGeo = makeLatheProfile([
    [0, -stemLen],
    [rStem, -stemLen],
    [rStem, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(14, 10), null, 35);
  const stemMesh = makeMesh('plunger_stem', stemGeo, matIron);
  plungerOffset.add(stemMesh);
  stemGeo.dispose();

  const capFlatR = L.rPlungerCap * 0.78;
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rPlungerCap * 0.76, 0],
    [L.rPlungerCap, L.plungerCapH * 0.35],
    [L.rPlungerCap * 0.96, L.plungerCapH * 0.78],
    [capFlatR, L.plungerCapH],
    [0, L.plungerCapH]
  ], radialSeg, null, 42);
  const capMesh = markNamedPart(makeMesh('plunger_cap', capGeo, matCap));
  plungerOffset.add(capMesh);
  capGeo.dispose();

  const matPlungerDecal = makeCanvasDecal('mat_plunger_turn_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#241B26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURN', cx, cy - 8, w * 0.62);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('\u2660 \u2665 \u2663 \u2666', cx, cy + 38, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.18 });
  const capDecalDia = capFlatR * 2 * 0.88;
  mountSurfaceDecal('plunger_suit_decal', capMesh, matPlungerDecal, [capDecalDia, capDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plungerOffset
  });

  // 8. Articulated Side Turn-Indicator Lever (Zeroed Rest Pose · Full-Arc Dome Clearance)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const leverBracket = markNamedPart(makeMesh('bell_lever_bracket', bracketGeo, matIron));
  leverBracket.position.set(L.leverPivotX - 0.020 * S, L.leverPivotY, L.leverPivotZ);
  animGroup.add(leverBracket);
  bracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'turn_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 15] },
    defaultOpenRatio: L.triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_flip_offset', {
    rot: [-L.triggered * 0.95, 0, 0]
  });

  const hubGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.020 * S, -0.016 * S],
    [0.022 * S, 0],
    [0.018 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(12, 8), null, 35);
  const leverHub = makeMesh('lever_hub', hubGeo, matBell);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const leverLen = L.domeH * 0.95;
  const armPts = [
    [0, 0, 0],
    [0.026 * S, leverLen * 0.35, 0.010 * S],
    [0.032 * S, leverLen * 0.72, 0.014 * S],
    [0.024 * S, leverLen, 0.012 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.008 * S], lodSeg(14, 10), 8, { capEnds: true });
  const leverArm = markNamedPart(makeMesh('lever_arm', armGeo, matBell));
  leverOffset.add(leverArm);
  armGeo.dispose();

  const flagW = 0.064 * S;
  const flagH = 0.044 * S;
  const flagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-flagW * 0.45, -flagH * 0.5],
    [flagW * 0.55, -flagH * 0.32],
    [flagW * 0.55, flagH * 0.32],
    [-flagW * 0.45, flagH * 0.5],
    [-flagW * 0.55, 0]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const leverFlag = markNamedPart(makeMesh('lever_turn_flag', flagGeo, matCap));
  leverFlag.position.set(0.024 * S, leverLen + flagH * 0.25, 0.012 * S);
  leverOffset.add(leverFlag);
  flagGeo.dispose();

  const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const leverGem = makeMesh('lever_signal_gem', leverGemGeo, matGlow, false);
  leverGem.position.set(0.026 * S, leverLen + flagH * 0.25, 0.024 * S);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  // 9. Rear Manufacturer Plaque & Twin Acoustic Vents (Back-3/4 Polish)
  const rearPlateW = L.rBase * 0.72;
  const rearPlateH = L.baseH * 0.56;
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW, rearPlateH, 0.020 * S, 0.005 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('bell_rear_plate', rearPlateGeo, matBell));
  rearPlate.position.set(0, L.footH + L.baseH * 0.46, -(L.rBase * 0.94));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_bell_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD CHIME NO.1', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('bell_rear_decal', rearPlate, matRearDecal, [rearPlateW * 0.86, rearPlateH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.6));
  for (const [vi, sx] of [[1, -1], [2, 1]]) {
    const vent = makeMesh(`bell_rear_vent_${vi}`, ventGeo, matIron);
    vent.position.set(sx * (rearPlateW * 0.64), L.footH + L.baseH * 0.46, -(L.rBase * 0.86));
    vent.rotation.y = -sx * 0.36;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 10. Front Brass Emblem Plate or Conditional Card-Rest Easel & Playing Card
  const frontPlaqueW = L.rBase * 0.62;
  const frontPlaqueH = L.baseH * 0.52;
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontPlaqueW, frontPlaqueH, 0.020 * S, 0.005 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('bell_front_plaque', frontPlaqueGeo, matBell));
  frontPlaque.position.set(0, L.footH + L.baseH * 0.46, L.rBase * 0.94);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const frontGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const frontGem = makeMesh('bell_front_gem', frontGemGeo, matGlow, false);
  frontGem.position.set(0, L.footH + L.baseH * 0.46, L.rBase * 0.94 + 0.012 * S);
  animGroup.add(frontGem);
  frontGemGeo.dispose();

  if (L.hasCardStand) {
    const standZ = L.rBase * 0.98 + 0.032 * S;
    const trayY = L.footH + 0.018 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.036 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.8));
    const trayMesh = markNamedPart(makeMesh('card_stand_tray', trayGeo, matIron));
    trayMesh.position.set(0, trayY, standZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.024 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const trayLip = makeMesh('card_stand_lip', lipGeo, matBell);
    trayLip.position.set(0, trayY + 0.016 * S, standZ + 0.026 * S);
    animGroup.add(trayLip);
    lipGeo.dispose();

    for (const [si, sx] of [[1, -1], [2, 1]]) {
      makeStrutBetween(
        `card_stand_brace_${si}`,
        [sx * (L.cardW * 0.34), trayY + 0.008 * S, standZ - 0.010 * S],
        [sx * (L.cardW * 0.30), L.footH + L.baseH * 0.85, L.rBase * 0.84],
        0.007 * S,
        matBell,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    const cardGroup = makeGroup('turn_card_group');
    cardGroup.position.set(0, trayY + 0.010 * S, standZ + 0.008 * S);
    cardGroup.rotation.x = -0.30;
    animGroup.add(cardGroup);

    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.004 * S, 1, 2.5));
    const cardMesh = markNamedPart(makeMesh('turn_card_mesh', cardGeo, matCard));
    cardMesh.position.set(0, L.cardH * 0.5, 0);
    cardGroup.add(cardMesh);
    cardGeo.dispose();

    const matCardDecal = makeCanvasDecal('mat_turn_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.24);
      ctx2d.lineTo(w * 0.72, h * 0.46);
      ctx2d.lineTo(w * 0.5, h * 0.68);
      ctx2d.lineTo(w * 0.28, h * 0.46);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('A', w * 0.5, h * 0.46, w * 0.36);
      ctx2d.fillStyle = '#2B2430';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('END TURN', w * 0.5, h * 0.80, w - 64);
    }, { width: 256, height: 384, roughness: 0.62, metalness: 0.04 });
    mountSurfaceDecal('turn_card_face_decal', cardMesh, matCardDecal, [L.cardW * 0.90, L.cardH * 0.92], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: cardGroup
    });

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    for (const [ci, sx] of [[1, -1], [2, 1]]) {
      const clip = makeMesh(`card_corner_clip_${ci}`, clipGeo, matBell);
      clip.position.set(sx * (L.cardW * 0.44), trayY + 0.020 * S, standZ + 0.022 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // 11. Strongly-Bound Sockets & Analytical Collider
  addSocket('top_stack', plungerOffset, [0, L.plungerCapH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH * 0.5, L.rBase + 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.domeBaseY + L.domeH * 0.52, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_turn_bell',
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