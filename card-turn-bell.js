// Asset: card_turn_bell | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'pressable_plunger', 'customizable_colorway'],
  sceneTags: ['card_game', 'turn_bell', 'tabletop', 'trigger', 'button', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the pressable plunger cap for status VFX or floating turn markers',
    slot_1: 'Front plinth ledge for resting a card token, die, or mini counter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_tavern',
      options: ['royal_tavern', 'obsidian_arcane', 'ivory_casino']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasTurnFlag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressedAmount: {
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
      label: 'Royal Tavern Turn Bell',
      values: { colorway: 'royal_tavern', accentColor: '', bellDiameter: 0.36, hasTurnFlag: true, pressedAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Casino Desk Bell',
      values: { colorway: 'ivory_casino', accentColor: '', bellDiameter: 0.28, hasTurnFlag: false, pressedAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Tournament Bell',
      values: { colorway: 'royal_tavern', accentColor: '#FF9E2C', bellDiameter: 0.48, hasTurnFlag: true, pressedAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Turn Bell',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', bellDiameter: 0.38, hasTurnFlag: true, pressedAmount: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Striker',
      values: { colorway: 'obsidian_arcane', accentColor: '#FF3B6B', bellDiameter: 0.42, hasTurnFlag: false, pressedAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_card_deck_holder',
    'brass_hourglass_timer',
    'velvet_dice_tray',
    'enchanted_turn_token'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_tavern', 'obsidian_arcane', 'ivory_casino'], 'royal_tavern');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellDiameter = clamp(options.bellDiameter, 0.28, 0.48, 0.36);
  const hasTurnFlag = options.hasTurnFlag !== undefined ? Boolean(options.hasTurnFlag) : true;
  const pressedAmount = clamp(options.pressedAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellDiameter, hasTurnFlag, pressedAmount, nightMode, scale: scaleVal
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
    royal_tavern:    { wood: '#6E4226', felt: '#9E2A3B', dome: '#D8A84E', trim: '#3E3630', enamel: '#C93B4B', glow: '#FF9E2C' },
    obsidian_arcane: { wood: '#2F3440', felt: '#2E3B6E', dome: '#B8C4D4', trim: '#3B4252', enamel: '#2F6FD6', glow: '#00E5FF' },
    ivory_casino:    { wood: '#D9C7A8', felt: '#2B6E4A', dome: '#E4B858', trim: '#4A3E34', enamel: '#B83242', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_tavern;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDome = bellDiameter * 0.5 * S;
  const rPlinth = rDome * 1.34;
  const footH = 0.022 * S;
  const plinthH = 0.056 * S;
  const plinthTopY = footH + plinthH;
  const feltH = 0.016 * S;
  const domeBaseY = plinthTopY + feltH - 0.004 * S;
  const domeH = rDome * 0.78;
  const domeTopY = domeBaseY + domeH;
  const collarH = 0.022 * S;
  const plungerTravel = 0.022 * S;
  const plungerRestY = domeTopY + collarH + 0.018 * S;
  const rCap = rDome * 0.34;
  const capH = 0.024 * S;
  const plungerCapTopLocalY = capH + 0.008 * S;
  const flagPivotX = rPlinth * 0.94;
  const flagPivotY = footH + plinthH * 0.62;
  const flagArmLen = domeH + 0.14 * S;

  const L = strictLayout({
    S,
    rDome,
    rPlinth,
    footH,
    plinthH,
    plinthTopY,
    feltH,
    domeBaseY,
    domeH,
    domeTopY,
    collarH,
    plungerTravel,
    plungerRestY,
    rCap,
    capH,
    plungerCapTopLocalY,
    flagPivotX,
    flagPivotY,
    flagArmLen,
    hasTurnFlag
  });

  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_bell_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matDome = makeMat('mat_bell_dome', 'metal_hardware', {
    color: pal.dome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92,
    clearcoat: 0.25,
    clearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_bell_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matEnamel = makeMat('mat_bell_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.42,
    metalness: 0.06
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_tavern;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_felt) matByName.mat_bell_felt.color.set(p.felt);
    if (matByName.mat_bell_dome) matByName.mat_bell_dome.color.set(p.dome);
    if (matByName.mat_bell_trim) matByName.mat_bell_trim.color.set(p.trim);
    if (matByName.mat_bell_enamel) matByName.mat_bell_enamel.color.set(p.enamel);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.35);
    }
  });

  // 1. Stepped octagonal hardwood plinth + 4 sculpted brass bun feet
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.010 * S, {
    axis: 'y',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('bell_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.028 * S, L.footH * 0.45],
    [0.024 * S, L.footH * 0.92],
    [0.018 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const footDist = L.rPlinth * 0.72;
  const rivetDist = L.rPlinth * 0.84;

  for (const [idx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const foot = makeMesh(`bell_foot_${idx}`, footGeo, matTrim);
    foot.position.set(sx * footDist * 0.707, 0, sz * footDist * 0.707);
    animGroup.add(foot);

    const rivet = makeMesh(`bell_corner_rivet_${idx}`, rivetGeo, matDome);
    rivet.position.set(sx * rivetDist * 0.707, L.plinthTopY + 0.002 * S, sz * rivetDist * 0.707);
    animGroup.add(rivet);
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // 2. Plush felt acoustic cushion + localized luminous turn-status ring
  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 1.15, 0],
    [L.rDome * 1.16, L.feltH * 0.65],
    [L.rDome * 1.10, L.feltH],
    [0, L.feltH]
  ], lodSeg(24, 16));
  const feltMesh = markNamedPart(makeMesh('bell_felt_cushion', feltGeo, matFelt));
  feltMesh.position.set(0, L.plinthTopY - 0.003 * S, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(L.rDome * 1.05, 0.0075 * S, 10, lodSeg(28, 18));
  const statusRing = markNamedPart(makeMesh('bell_status_ring', statusRingGeo, matGlow, false));
  statusRing.rotation.x = Math.PI / 2;
  statusRing.position.set(0, L.plinthTopY + L.feltH * 0.82, 0);
  animGroup.add(statusRing);
  statusRingGeo.dispose();

  // 3. Resonant spun-brass bell dome + stepped skirt rim + crown collar
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 1.02, 0],
    [L.rDome * 1.03, L.domeH * 0.09],
    [L.rDome * 0.96, L.domeH * 0.22],
    [L.rDome * 0.92, L.domeH * 0.44],
    [L.rDome * 0.80, L.domeH * 0.68],
    [L.rDome * 0.56, L.domeH * 0.88],
    [L.rDome * 0.34, L.domeH * 0.98],
    [L.rDome * 0.26, L.domeH],
    [0, L.domeH]
  ], lodSeg(28, 18));
  const domeMesh = markNamedPart(makeMesh('bell_brass_dome', domeGeo, matDome));
  domeMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const skirtGeo = new THREE.TorusGeometry(L.rDome * 1.015, 0.0085 * S, 8, lodSeg(28, 18));
  const skirtMesh = makeMesh('bell_skirt_rim', skirtGeo, matTrim);
  skirtMesh.rotation.x = Math.PI / 2;
  skirtMesh.position.set(0, L.domeBaseY + 0.008 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 0.34, 0],
    [L.rDome * 0.36, L.collarH * 0.45],
    [L.rDome * 0.26, L.collarH * 0.82],
    [L.rDome * 0.22, L.collarH],
    [0, L.collarH]
  ], lodSeg(20, 14));
  const collarMesh = markNamedPart(makeMesh('bell_crown_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.domeTopY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4. Front engraved "END TURN" brass plaque + glowing indicator gem + enamel suit studs
  const plaqueW = L.rPlinth * 0.72;
  const plaqueH = L.plinthH * 0.66;
  const plaqueD = 0.016 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('bell_front_plaque', plaqueGeo, matDome));
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.5, L.rPlinth * 0.924 + plaqueD * 0.35);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bell_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B858';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('END TURN', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('bell_front_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gemBezelGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.016 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 10);
  const gemBezel = makeMesh('bell_front_gem_bezel', gemBezelGeo, matTrim);
  gemBezel.position.set(0, L.plinthTopY - 0.002 * S, L.rPlinth * 0.82);
  animGroup.add(gemBezel);
  gemBezelGeo.dispose();

  const frontGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const frontGem = markNamedPart(makeMesh('bell_front_gem', frontGemGeo, matGlow, false));
  frontGem.position.set(0, L.plinthTopY + 0.010 * S, L.rPlinth * 0.82);
  animGroup.add(frontGem);
  frontGemGeo.dispose();

  const suitStudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.014 * S], [0.011 * S, 0], [0, -0.014 * S], [-0.011 * S, 0]],
    0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  for (const [sIdx, ang] of [[1, Math.PI * 0.5], [2, Math.PI], [3, -Math.PI * 0.5]]) {
    const stud = makeMesh(`bell_suit_stud_${sIdx}`, suitStudGeo, matEnamel);
    stud.position.set(Math.sin(ang) * L.rPlinth * 0.82, L.plinthTopY + 0.003 * S, Math.cos(ang) * L.rPlinth * 0.82);
    animGroup.add(stud);
  }
  suitStudGeo.dispose();

  // 5. Rear mechanical tension winding key & serial plate (back_34 detail)
  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.64, plaqueH * 0.72, 0.012 * S, 0.003 * S, 1, 2.4));
  const rearBadge = makeMesh('bell_rear_badge', rearBadgeGeo, matTrim);
  rearBadge.position.set(0, L.footH + L.plinthH * 0.5, -(L.rPlinth * 0.924 + 0.004 * S));
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const keyStemGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.036 * S, 8);
  const keyStem = makeMesh('bell_rear_key_stem', keyStemGeo, matDome);
  keyStem.rotation.x = Math.PI / 2;
  keyStem.position.set(0, L.footH + L.plinthH * 0.5, -(L.rPlinth * 0.924 + 0.020 * S));
  animGroup.add(keyStem);
  keyStemGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.014 * S], [0.028 * S, 0.014 * S], [0.018 * S, -0.014 * S], [-0.018 * S, -0.014 * S]],
    0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const keyBow = makeMesh('bell_rear_key_bow', keyBowGeo, matDome);
  keyBow.position.set(0, L.footH + L.plinthH * 0.5, -(L.rPlinth * 0.924 + 0.038 * S));
  animGroup.add(keyBow);
  keyBowGeo.dispose();

  // 6. Articulated pressable plunger (prismatic_slide, zeroed rest pose)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerRestY, 0], {
    role: 'plunger_press',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerTravel, 0] },
    defaultOpenRatio: pressedAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressedAmount * L.plungerTravel, 0]
  });

  const stemGeo = makeLatheProfile([
    [0, -0.050 * S],
    [0.018 * S, -0.050 * S],
    [0.016 * S, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(14, 10));
  const stemMesh = makeMesh('bell_plunger_stem', stemGeo, matTrim);
  plungerOffset.add(stemMesh);
  stemGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.72, 0],
    [L.rCap, L.capH * 0.42],
    [L.rCap * 0.98, L.capH * 0.85],
    [L.rCap * 0.88, L.capH],
    [0, L.capH]
  ], lodSeg(24, 16));
  const capMesh = markNamedPart(makeMesh('bell_plunger_cap', capGeo, matDome));
  plungerOffset.add(capMesh);
  capGeo.dispose();

  const matCapSeal = makeCanvasDecal('mat_bell_cap_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#33241A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E4B858';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E4B858';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 58);
    ctx2d.lineTo(cx + 42, cy);
    ctx2d.lineTo(cx, cy + 58);
    ctx2d.lineTo(cx - 42, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURN', cx, cy + 2, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });
  const sealDiam = L.rCap * 1.56;
  mountSurfaceDecal('bell_plunger_seal_decal', capMesh, matCapSeal, [sealDiam, sealDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plungerOffset
  });

  // 7. Side mechanical hinge bracket & lever_pivot (hinge_mechanism, swings outward -Z)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  const bracketMesh = markNamedPart(makeMesh('bell_hinge_bracket', bracketGeo, matTrim));
  bracketMesh.position.set(L.flagPivotX - 0.012 * S, L.flagPivotY, 0);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.flagPivotX, L.flagPivotY, 0], {
    role: 'turn_flag_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-50, 0] },
    defaultOpenRatio: pressedAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_swing_offset', {
    rot: [0, 0, -pressedAmount * 0.72],
    pos: [0, 0, 0]
  });

  const strikerArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.072 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const strikerArm = makeMesh('bell_striker_arm', strikerArmGeo, matDome);
  strikerArm.position.set(0.008 * S, 0.030 * S, 0);
  leverOffset.add(strikerArm);
  strikerArmGeo.dispose();

  const strikerKnobGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const strikerKnob = makeMesh('bell_striker_knob', strikerKnobGeo, matEnamel);
  strikerKnob.position.set(0.008 * S, 0.068 * S, 0);
  leverOffset.add(strikerKnob);
  strikerKnobGeo.dispose();

  if (L.hasTurnFlag) {
    const mastGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0085 * S, L.flagArmLen, 10);
    const mastMesh = markNamedPart(makeMesh('bell_flag_mast', mastGeo, matDome));
    mastMesh.position.set(0.008 * S, L.flagArmLen * 0.5 + 0.020 * S, 0);
    leverOffset.add(mastMesh);
    mastGeo.dispose();

    const flagW = 0.115 * S;
    const flagH = 0.068 * S;
    const flagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, flagH * 0.5], [flagW, flagH * 0.5], [flagW * 0.84, 0], [flagW, -flagH * 0.5], [0, -flagH * 0.5]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const flagMesh = markNamedPart(makeMesh('bell_flag_banner', flagGeo, matEnamel));
    flagMesh.position.set(0.010 * S, L.flagArmLen - 0.018 * S, 0);
    leverOffset.add(flagMesh);
    flagGeo.dispose();

    const flagTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, flagH + 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4));
    const flagTrim = makeMesh('bell_flag_trim', flagTrimGeo, matTrim);
    flagTrim.position.set(0.008 * S, L.flagArmLen - 0.018 * S, 0);
    leverOffset.add(flagTrim);
    flagTrimGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const finialGem = makeMesh('bell_flag_finial_gem', finialGemGeo, matGlow, false);
    finialGem.position.set(0.008 * S, L.flagArmLen + 0.032 * S, 0);
    leverOffset.add(finialGem);
    finialGemGeo.dispose();

    const matFlagDecal = makeCanvasDecal('mat_bell_flag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#7A1F2B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E4B858';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PASS', w * 0.48, h * 0.52, w - 40);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('bell_flag_decal', flagMesh, matFlagDecal, [flagW * 0.68, flagH * 0.72], {
      face: '+z',
      offsetUV: [-flagW * 0.08, 0],
      surfaceOffset: 0.0045 * S,
      parent: leverOffset
    });
  }

  // 8. Standard sockets & analytical physics collider
  addSocket('top_stack', plungerOffset, [0, L.plungerCapTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinth * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_turn_bell_body',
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