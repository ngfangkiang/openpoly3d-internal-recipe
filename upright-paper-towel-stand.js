// Asset: upright_paper_towel_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Weighted countertop upright paper towel stand with articulated tension arm,
// rotating embossed paper roll, carried top finial, and localized night LED ring.

export const meta = {
  id: 'upright_paper_towel_stand',
  name: 'Upright Paper Towel Stand',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.14,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'one_hand_tear_arm', 'rotatable_roll', 'customizable_colorway'],
  sceneTags: ['kitchen', 'interior', 'countertop', 'paper_towel', 'stand', 'holder', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top carry finial cap for small magnetic kitchen timers or clips',
    slot_1: 'Spindle center mount for swappable paper towel rolls or refill cores'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'brushed_steel', 'matte_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasPaperRoll: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armOpenAmount: {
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Kitchen Stand',
      values: { colorway: 'walnut_brass', accentColor: '', standHeight: 0.36, hasPaperRoll: true, armOpenAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Steel Stand',
      values: { colorway: 'brushed_steel', accentColor: '', standHeight: 0.30, hasPaperRoll: false, armOpenAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Matte Sage Reload',
      values: { colorway: 'matte_sage', accentColor: '', standHeight: 0.44, hasPaperRoll: true, armOpenAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Countertop Glow',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', standHeight: 0.38, hasPaperRoll: true, armOpenAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Walnut Refill Mode',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', standHeight: 0.40, hasPaperRoll: false, armOpenAmount: 0.9, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'ceramic_utensil_crock',
    'wooden_cutting_board_rack',
    'countertop_spice_carousel',
    'matte_soap_dispenser_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'brushed_steel', 'matte_sage'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.30, 0.44, 0.36);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const armOpenAmount = clamp(options.armOpenAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasPaperRoll, armOpenAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:  { base: '#7E512D', metal: '#D4A24C', dark: '#353A42', paper: '#F7F1E3', core: '#A8825A', glow: '#FF9E2C' },
    brushed_steel: { base: '#BFC9D4', metal: '#D6DEE6', dark: '#2E343E', paper: '#F5F7FA', core: '#9E7B56', glow: '#00E5FF' },
    matte_sage:    { base: '#6D8A76', metal: '#C99E67', dark: '#333940', paper: '#F6F0E4', core: '#A47E58', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standH = standHeight * S;
  const padH = 0.008 * S;
  const baseH = 0.026 * S;
  const baseTopY = padH + baseH - 0.002 * S;
  const rBase = 0.088 * S;
  const rPole = 0.011 * S;
  const rFlange = 0.026 * S;
  const rCoreIn = 0.019 * S;
  const rCoreOut = 0.023 * S;
  const rRollOut = 0.064 * S;
  const rollBaseY = baseTopY + 0.002 * S;
  const rollH = Math.min(0.245 * S, standH - baseTopY - 0.068 * S);
  const poleTopY = standH - 0.036 * S;
  const armPivotX = rBase * 0.84;
  const armPivotY = baseTopY + 0.008 * S;
  const armTopY = rollH * 0.72;
  const rRoller = 0.0068 * S;

  const L = strictLayout({
    S, standH, padH, baseH, baseTopY, rBase, rPole, rFlange,
    rCoreIn, rCoreOut, rRollOut, rollBaseY, rollH, poleTopY,
    armPivotX, armPivotY, armTopY, rRoller
  });

  const baseIsWood = colorway === 'walnut_brass';
  const matBase = makeMat('mat_stand_base', baseIsWood ? 'wood_natural' : 'primary_surface', {
    color: pal.base,
    roughness: baseIsWood ? 0.70 : (colorway === 'brushed_steel' ? 0.30 : 0.56),
    metalness: colorway === 'brushed_steel' ? 0.54 : 0.04,
    hdrMetalness: colorway === 'brushed_steel' ? 0.88 : 0.08
  });
  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_stand_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_stand_core', 'wood_natural', {
    color: pal.core, roughness: 0.86, metalness: 0.0
  });
  const matLed = makeMat('mat_stand_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_base) {
      matByName.mat_stand_base.color.set(p.base);
      const isSteel = applied.colorway === 'brushed_steel';
      const isWood = applied.colorway === 'walnut_brass';
      setBasePbr(matByName.mat_stand_base, {
        roughness: isWood ? 0.70 : (isSteel ? 0.30 : 0.56),
        metalness: isSteel ? 0.54 : 0.04,
        hdrMetalness: isSteel ? 0.88 : 0.08
      });
    }
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.dark);
    if (matByName.mat_stand_paper) matByName.mat_stand_paper.color.set(p.paper);
    if (matByName.mat_stand_core) matByName.mat_stand_core.color.set(p.core);
    if (matByName.mat_stand_led) {
      matByName.mat_stand_led.color.set(g);
      setDayEmissive(matByName.mat_stand_led, g, 0.14);
      setNightEmissive(matByName.mat_stand_led, g, 1.35);
    }
  });

  // 1. Weighted Countertop Base Assembly
  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.92, 0], [L.rBase * 0.94, L.padH * 0.5],
    [L.rBase * 0.90, L.padH], [0, L.padH]
  ], 24);
  const padMesh = markNamedPart(makeMesh('stand_rubber_pad', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const footGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`stand_base_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, 0.0025 * S, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.padH - 0.002 * S],
    [L.rBase * 0.96, L.padH - 0.002 * S],
    [L.rBase, L.padH + L.baseH * 0.25],
    [L.rBase, L.padH + L.baseH * 0.68],
    [L.rBase * 0.93, L.baseTopY + 0.003 * S],
    [L.rBase * 0.80, L.baseTopY + 0.003 * S],
    [L.rBase * 0.77, L.baseTopY],
    [0, L.baseTopY]
  ], 28);
  const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimRing = markNamedPart(makeMesh('stand_base_rim_ring', new THREE.TorusGeometry(L.rBase * 0.985, 0.0034 * S, 8, 28), matMetal));
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.set(0, L.padH + L.baseH * 0.56, 0);
  animGroup.add(rimRing);

  const ledRing = markNamedPart(makeMesh('stand_led_ring', new THREE.TorusGeometry(L.rBase * 0.935, 0.0022 * S, 8, 28), matLed, false));
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.set(0, L.padH + 0.0015 * S, 0);
  animGroup.add(ledRing);

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.006 * S, 0.0022 * S, 1, roleProfile.smoothness));
  const frontBadge = markNamedPart(makeMesh('stand_front_badge', badgeGeo, matMetal));
  frontBadge.position.set(0, L.padH + L.baseH * 0.38, L.rBase - 0.001 * S);
  animGroup.add(frontBadge);

  const rearPlate = makeMesh('stand_rear_spec_plate', badgeGeo, matRubber);
  rearPlate.position.set(0, L.padH + L.baseH * 0.38, -(L.rBase - 0.001 * S));
  animGroup.add(rearPlate);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_stand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('stand_front_badge_decal', frontBadge, matBadgeDecal, [0.030 * S, 0.010 * S], {
    face: '+z', surfaceOffset: 0.0022 * S, parent: animGroup
  });

  // 2. Central Spindle, Centering Spring Ribs & Carry Finial
  const flangeGeo = makeLatheProfile([
    [0, L.baseTopY - 0.004 * S],
    [L.rFlange, L.baseTopY - 0.004 * S],
    [L.rFlange, L.baseTopY + 0.006 * S],
    [L.rFlange * 0.72, L.baseTopY + 0.013 * S],
    [L.rPole * 1.25, L.baseTopY + 0.015 * S],
    [0, L.baseTopY + 0.015 * S]
  ], 18);
  const flangeMesh = markNamedPart(makeMesh('stand_spindle_flange', flangeGeo, matMetal));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0026 * S, 0.0026 * S, 0.004 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`stand_flange_bolt_${i + 1}`, boltGeo, matRubber);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.76, L.baseTopY + 0.007 * S, Math.sin(ang) * L.rFlange * 0.76);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const poleGeo = makeLatheProfile([
    [0, L.baseTopY],
    [L.rPole * 1.08, L.baseTopY],
    [L.rPole, L.baseTopY + 0.04 * S],
    [L.rPole * 0.94, L.poleTopY - 0.02 * S],
    [L.rPole * 1.12, L.poleTopY],
    [0, L.poleTopY]
  ], 16);
  const poleMesh = markNamedPart(makeMesh('stand_center_pole', poleGeo, matMetal));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.004 * S, L.rollH * 0.62, 0.007 * S, 0.0014 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const rib = makeMesh(`stand_spring_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(
      Math.cos(ang) * (L.rPole + 0.002 * S),
      L.baseTopY + L.rollH * 0.48,
      Math.sin(ang) * (L.rPole + 0.002 * S)
    );
    rib.rotation.y = -ang + Math.PI / 2;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.poleTopY - 0.004 * S],
    [L.rPole * 1.25, L.poleTopY - 0.004 * S],
    [L.rPole * 1.55, L.poleTopY + 0.006 * S],
    [L.rPole * 1.68, L.poleTopY + 0.016 * S],
    [L.rPole * 1.38, L.poleTopY + 0.025 * S],
    [0, L.poleTopY + 0.027 * S]
  ], 18);
  const finialCap = markNamedPart(makeMesh('stand_finial_cap', finialGeo, matBase));
  animGroup.add(finialCap);
  finialGeo.dispose();

  const finialCollar = makeMesh('stand_finial_collar', new THREE.TorusGeometry(L.rPole * 1.34, 0.0024 * S, 8, 18), matMetal);
  finialCollar.rotation.x = Math.PI / 2;
  finialCollar.position.set(0, L.poleTopY + 0.002 * S, 0);
  animGroup.add(finialCollar);

  const carryRing = markNamedPart(makeMesh('stand_carry_loop', new THREE.TorusGeometry(0.015 * S, 0.0032 * S, 8, 18), matMetal));
  carryRing.position.set(0, L.poleTopY + 0.036 * S, 0);
  animGroup.add(carryRing);

  // 3. Articulated Spring-Loaded One-Hand Tension Arm (hinge_mechanism)
  const hingeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const hingeHousing = markNamedPart(makeMesh('stand_hinge_housing', hingeHousingGeo, matMetal));
  hingeHousing.position.set(L.armPivotX, L.baseTopY + 0.006 * S, 0);
  animGroup.add(hingeHousing);
  hingeHousingGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.026 * S, 8);
  const hingePin = makeMesh('stand_hinge_pin', pinGeo, matRubber);
  hingePin.rotation.x = Math.PI / 2;
  hingePin.position.set(L.armPivotX, L.armPivotY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.armPivotX, L.armPivotY, 0], {
    role: 'tension_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-42, 0] },
    defaultOpenRatio: armOpenAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -armOpenAmount * 0.65] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.0035 * S, 1, 2.5));
  const knuckle = makeMesh('tension_arm_knuckle', knuckleGeo, matMetal);
  knuckle.position.set(0, 0.003 * S, 0);
  leverOff.add(knuckle);
  knuckleGeo.dispose();

  const armOffsetX = (L.rRollOut + L.rRoller + 0.003 * S) - L.armPivotX;
  const armPts = [
    [0, 0.004 * S, 0],
    [0.005 * S, L.armTopY * 0.25, 0],
    [armOffsetX + 0.004 * S, L.armTopY * 0.62, 0],
    [armOffsetX, L.armTopY, 0]
  ];
  const armGeo = makeTaperedTube(armPts, [0.0048 * S, 0.0044 * S, 0.0042 * S, 0.0040 * S], 14, 10, {
    profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1], capEnds: true
  });
  const armRod = markNamedPart(makeMesh('tension_arm_rod', armGeo, matMetal));
  leverOff.add(armRod);
  armGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, 0], [L.rRoller, 0], [L.rRoller * 1.06, 0.018 * S],
    [L.rRoller * 1.06, 0.048 * S], [L.rRoller, 0.064 * S], [0, 0.064 * S]
  ], 14);
  const rollerMesh = markNamedPart(makeMesh('tension_arm_roller', rollerGeo, matRubber));
  rollerMesh.position.set(armOffsetX - 0.001 * S, L.armTopY - 0.056 * S, 0);
  leverOff.add(rollerMesh);
  rollerGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rRoller * 1.02, 0], [L.rRoller * 0.85, 0.007 * S], [0, 0.008 * S]
  ], 12);
  const topCap = makeMesh('tension_arm_tip_cap', capGeo, matMetal);
  topCap.position.set(armOffsetX - 0.001 * S, L.armTopY + 0.007 * S, 0);
  leverOff.add(topCap);
  capGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.006 * S], [0.018 * S, -0.003 * S], [0.022 * S, 0.008 * S], [0.008 * S, 0.012 * S], [0, 0.006 * S]
  ], 0.009 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const thumbTab = makeMesh('tension_arm_thumb_tab', tabGeo, matMetal);
  thumbTab.position.set(armOffsetX + 0.002 * S, L.armTopY + 0.004 * S, 0);
  leverOff.add(thumbTab);
  tabGeo.dispose();

  // 4. Rotating Paper Towel Roll & Draped Tear Sheet
  const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', animGroup, [0, L.rollBaseY, 0], {
    role: 'roll_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  if (hasPaperRoll) {
    const coreH = L.rollH + 0.004 * S;
    const coreGeo = makeLatheProfile([
      [L.rCoreIn, 0], [L.rCoreOut, 0], [L.rCoreOut, coreH], [L.rCoreIn, coreH], [L.rCoreIn, 0]
    ], 20);
    const coreMesh = markNamedPart(makeMesh('paper_cardboard_core', coreGeo, matCore));
    rollPivot.add(coreMesh);
    coreGeo.dispose();

    const rInner = L.rCoreOut + 0.0012 * S;
    const rollGeo = makeLatheProfile([
      [rInner, 0],
      [L.rRollOut - 0.004 * S, 0],
      [L.rRollOut, 0.006 * S],
      [L.rRollOut, L.rollH - 0.006 * S],
      [L.rRollOut - 0.004 * S, L.rollH],
      [rInner, L.rollH],
      [rInner, 0]
    ], 28);
    const rollMesh = markNamedPart(makeMesh('paper_roll_body', rollGeo, matPaper));
    rollPivot.add(rollMesh);
    rollGeo.dispose();

    const matTopSpiral = makeCanvasDecal('mat_paper_top_spiral', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(130, 118, 102, 0.38)';
      ctx2d.lineWidth = 2.2;
      const cx = w * 0.5, cy = h * 0.5;
      for (let r = w * 0.20; r < w * 0.48; r += w * 0.036) {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = pal.core;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.175, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, roughness: 0.88, metalness: 0.0, clipCircle: true });
    mountSurfaceDecal('paper_roll_top_spiral', rollMesh, matTopSpiral, [L.rRollOut * 1.82, L.rRollOut * 1.82], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0022 * S, parent: rollPivot
    });

    const matQuilt = makeCanvasDecal('mat_paper_quilt_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(145, 136, 124, 0.24)';
      ctx2d.lineWidth = 2;
      const step = 28;
      for (let x = -h; x < w + h; x += step) {
        ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x + h, h); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(x + h, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
      }
      ctx2d.strokeStyle = 'rgba(120, 112, 100, 0.42)';
      ctx2d.setLineDash([8, 8]);
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 6);
      ctx2d.lineTo(w * 0.5, h - 6);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0 });
    mountSurfaceDecal('paper_roll_emboss_decal', rollMesh, matQuilt, [L.rRollOut * 1.15, L.rollH * 0.84], {
      face: '+z', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: rollPivot
    });

    // Tangential peeling front paper sheet
    const rSheet = L.rRollOut + 0.0022 * S;
    const sheetThick = 0.0024 * S;
    const outerPts = [];
    const innerPts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = -0.18 + t * 0.95;
      const peel = t > 0.42 ? Math.pow((t - 0.42) / 0.58, 1.7) * 0.022 * S : 0;
      const wave = Math.sin(t * Math.PI * 2.2) * 0.002 * S * t;
      const rr = rSheet + peel + wave;
      const x = Math.cos(ang) * rr;
      const z = Math.sin(ang) * rr;
      outerPts.push([x, z]);
      innerPts.unshift([Math.cos(ang) * (rr - sheetThick), Math.sin(ang) * (rr - sheetThick)]);
    }
    const sheetGeo = makeBeveledExtrude([...outerPts, ...innerPts], L.rollH - 0.008 * S, 0.0008 * S, {
      axis: 'y', bevelSegments: 1
    });
    const looseSheet = markNamedPart(makeMesh('paper_loose_sheet', sheetGeo, matPaper));
    looseSheet.position.set(0, L.rollH * 0.5, 0);
    rollPivot.add(looseSheet);
    sheetGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.poleTopY + 0.052 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rollPivot, [0, L.rollH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_stand_body',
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