// Asset: anvil_falling_weight | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy falling-weight anvil hazard with forged horn, heel hardy/pritchel holes, articulated release lever & hoist shackle, optional drop harness & impact target plinth.
// Rig: hinge_mechanism (lever_pivot, shackle_pivot) | Align: bottom-only | 4-View Polish

export const meta = {
  id: 'anvil_falling_weight',
  name: 'Anvil Falling Weight',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'falling_hazard', 'triggerable_lever', 'customizable_colorway'],
  sceneTags: ['anvil', 'falling_weight', 'trap', 'hazard', 'obstacle', 'minigame', 'iron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top hoist shackle or anvil face mount for ropes, cables, or status signifiers',
    slot_1: 'Front impact zone anchor for dust burst or warning VFX',
    slot_2: 'Heel hardy hole socket for mounting blacksmith tools or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'brass_acme', 'obsidian_rune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilMass: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasDropHarness: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasImpactPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverTriggered: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 10-Ton Drop Anvil',
      values: { colorway: 'cast_iron', accentColor: '', anvilMass: 1.0, hasDropHarness: true, hasImpactPlinth: true, leverTriggered: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Forge Anvil',
      values: { colorway: 'cast_iron', accentColor: '', anvilMass: 0.80, hasDropHarness: false, hasImpactPlinth: false, leverTriggered: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Mega Heavy Drop Weight',
      values: { colorway: 'brass_acme', accentColor: '', anvilMass: 1.30, hasDropHarness: true, hasImpactPlinth: true, leverTriggered: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Armed Arcane Trap Anvil',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', anvilMass: 1.05, hasDropHarness: true, hasImpactPlinth: false, leverTriggered: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cratered Impact Anvil',
      values: { colorway: 'brass_acme', accentColor: '#FF9E2C', anvilMass: 1.15, hasDropHarness: false, hasImpactPlinth: true, leverTriggered: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'overhead_pulley_crane',
    'spring_bounce_pad',
    'wooden_hazard_barricade',
    'pressure_plate_trigger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'brass_acme', 'obsidian_rune'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilMass = clamp(options.anvilMass, 0.80, 1.30, 1.0);
  const hasDropHarness = options.hasDropHarness !== undefined ? Boolean(options.hasDropHarness) : true;
  const hasImpactPlinth = options.hasImpactPlinth !== undefined ? Boolean(options.hasImpactPlinth) : true;
  const leverTriggered = clamp(options.leverTriggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, anvilMass, hasDropHarness, hasImpactPlinth, leverTriggered, nightMode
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
    cast_iron:     { iron: '#3A414A', face: '#B8C4D0', hardware: '#D4A24C', grip: '#C93B4B', rope: '#C7A066', stone: '#6E7682', glow: '#FF9E2C', badgeBg: '#272C33', badgeInk: '#F4C95D' },
    brass_acme:    { iron: '#4B3E34', face: '#D4B06A', hardware: '#E5B94C', grip: '#D94336', rope: '#D1AA6F', stone: '#7C756C', glow: '#FF9E2C', badgeBg: '#3A2B1F', badgeInk: '#FFE082' },
    obsidian_rune: { iron: '#2A2F3D', face: '#8F9BB3', hardware: '#9AA8BD', grip: '#9B3B6B', rope: '#8C7A68', stone: '#4D5566', glow: '#00E5FF', badgeBg: '#1C202B', badgeInk: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const M = anvilMass;
  const plinthH = hasImpactPlinth ? 0.078 : 0.0;
  const rPlinth = 0.62 * Math.sqrt(M);
  const anvilBaseY = hasImpactPlinth ? plinthH - 0.008 : 0.0;
  const footW = 0.62 * M;
  const footH = 0.13;
  const footD = 0.40 * M;
  const waistH = 0.23;
  const waistY0 = anvilBaseY + footH - 0.016;
  const waistY1 = waistY0 + waistH;
  const crownW = 0.64 * M;
  const crownH = 0.165;
  const crownD = 0.36 * M;
  const crownCenterY = waistY1 + crownH * 0.5 - 0.014;
  const crownTopY = crownCenterY + crownH * 0.5;
  const faceW = crownW * 0.93;
  const faceH = 0.036;
  const faceD = crownD * 0.91;
  const faceTopY = crownTopY + faceH - 0.006;
  const hornLen = 0.42 * M;
  const heelLen = 0.27 * M;
  const harnessH = hasDropHarness ? 0.095 : 0.0;
  const shackleY = faceTopY + (hasDropHarness ? harnessH : 0.032);
  const L = strictLayout({
    M, plinthH, rPlinth, anvilBaseY,
    footW, footH, footD,
    waistH, waistY0, waistY1,
    crownW, crownH, crownD, crownCenterY, crownTopY,
    faceW, faceH, faceD, faceTopY,
    hornLen, heelLen, harnessH, shackleY,
    hasDropHarness, hasImpactPlinth
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.80,
    microKind: 'metal', weathering: 'subtle'
  });
  const matFace = makeMat('mat_anvil_face', 'secondary_trim', {
    color: pal.face, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_anvil_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_anvil_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.44, metalness: 0.05, microKind: 'knurled_grip'
  });
  const matRope = makeMat('mat_anvil_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_anvil_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matDarkBore = makeMat('mat_anvil_bore', 'primary_surface', {
    color: '#1C2026', roughness: 0.78, metalness: 0.12
  });
  const matGlow = makeMat('mat_anvil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_face) matByName.mat_anvil_face.color.set(p.face);
    if (matByName.mat_anvil_hardware) matByName.mat_anvil_hardware.color.set(p.hardware);
    if (matByName.mat_anvil_grip) matByName.mat_anvil_grip.color.set(p.grip);
    if (matByName.mat_anvil_rope) matByName.mat_anvil_rope.color.set(p.rope);
    if (matByName.mat_anvil_stone) matByName.mat_anvil_stone.color.set(p.stone);
    if (matByName.mat_anvil_glow) {
      matByName.mat_anvil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_anvil_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_anvil_glow, gHex, 1.45);
    }
  });

  // 1. Optional Impact Target Plinth & Chipped Debris
  if (L.hasImpactPlinth) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth * 0.98, L.plinthH * 0.55],
      [L.rPlinth * 0.93, L.plinthH],
      [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('impact_target_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rPlinth * 0.89, L.plinthH - 0.008],
      [L.rPlinth * 0.955, L.plinthH - 0.008],
      [L.rPlinth * 0.96, L.plinthH + 0.009],
      [L.rPlinth * 0.885, L.plinthH + 0.009],
      [L.rPlinth * 0.89, L.plinthH - 0.008]
    ], 24));
    const rimMesh = makeMesh('impact_plinth_rim', rimGeo, matIron);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const matTargetDecal = makeCanvasDecal('mat_hazard_target_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = w * 0.48;
      ctx2d.fillStyle = '#E5B22B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#1E2229';
      ctx2d.lineWidth = 26;
      for (let i = 0; i < 12; i++) {
        const a0 = (i / 12) * Math.PI * 2;
        const a1 = a0 + Math.PI / 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax - 18, a0, a1);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2B303A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#D94336';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = '#F4C95D';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DROP ZONE', cx, cy + rMax * 0.58, w * 0.56);
    }, { size: 512, clipCircle: true, roughness: 0.62, metalness: 0.08 });
    const targetDiam = L.rPlinth * 1.72;
    mountSurfaceDecal('impact_target_decal', plinthMesh, matTargetDecal, [targetDiam, targetDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.005,
      parent: animGroup
    });

    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.062, {
      wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.8, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 19
    })));
    const chipAngles = [0.65, 2.38, 3.85, 5.42];
    for (const [ci, ang] of chipAngles.entries()) {
      const rChip = L.rPlinth * 0.80;
      const chip = makeMesh(`impact_debris_chip_${ci + 1}`, chipGeo, matStone);
      chip.position.set(Math.cos(ang) * rChip, L.plinthH + 0.014, Math.sin(ang) * rChip);
      chip.rotation.set((rand() - 0.5) * 0.14, ang + ci * 0.9, (rand() - 0.5) * 0.14);
      chip.scale.setScalar(0.85 + (ci % 2) * 0.25);
      animGroup.add(chip);
    }
    chipGeo.dispose();
  }

  // 2. Primary Anvil Body: Forged Splayed Foot + Corner Lugs
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.022, 2, smoothVal, 0.84));
  const footMesh = markNamedPart(makeMesh('anvil_foot_base', footGeo, matIron));
  footMesh.position.set(0, L.anvilBaseY + L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * L.M, L.footH * 0.72, 0.085 * L.M, 0.014, 1, 2.5, 0.88));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`anvil_foot_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
      lug.position.set(
        sx * (L.footW * 0.43),
        L.anvilBaseY + L.footH * 0.36,
        sz * (L.footD * 0.43)
      );
      animGroup.add(lug);
    }
  }
  lugGeo.dispose();

  // 3. Sculpted Concave Hourglass Waist (makeLoftSurface along +Y)
  const waistProfile = [];
  const pSeg = 16;
  for (let i = 0; i < pSeg; i++) {
    const a = (i / pSeg) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72);
    const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72);
    waistProfile.push([px, py]);
  }
  const waistGeo = makeLoftSurface(
    [[0, L.waistY0, 0], [0, (L.waistY0 + L.waistY1) * 0.5, 0], [0, L.waistY1, 0]],
    [
      { t: 0.0, profile: waistProfile, scaleX: L.footW * 0.40, scaleY: L.footD * 0.40 },
      { t: 0.46, profile: waistProfile, scaleX: L.footW * 0.28, scaleY: L.footD * 0.30 },
      { t: 1.0, profile: waistProfile, scaleX: L.crownW * 0.42, scaleY: L.crownD * 0.42 }
    ],
    { tubularSeg: 14, radialSeg: pSeg, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const waistMesh = markNamedPart(makeMesh('anvil_waist_core', waistGeo, matIron));
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // 4. Heavy Upper Crown & Polished Steel Top Face
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.022, 2, smoothVal, 1.04));
  const crownMesh = markNamedPart(makeMesh('anvil_crown_block', crownGeo, matIron));
  crownMesh.position.set(0, L.crownCenterY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.010, 2, 2.5));
  const faceMesh = markNamedPart(makeMesh('anvil_steel_face', faceGeo, matFace));
  faceMesh.position.set(0, L.crownTopY + L.faceH * 0.5 - 0.006, 0);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // 5. Sculpted Conical Horn (+X) & Step Table
  const stepW = 0.13 * L.M;
  const stepH = L.crownH * 0.78;
  const stepD = L.crownD * 0.80;
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.015, 2, smoothVal));
  const stepMesh = markNamedPart(makeMesh('anvil_horn_step', stepGeo, matIron));
  stepMesh.position.set(L.crownW * 0.48 + stepW * 0.30, L.crownCenterY - 0.014, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const hornStartX = L.crownW * 0.48 + stepW * 0.42;
  const hornEndX = hornStartX + L.hornLen;
  const hornBaseY = L.crownCenterY - 0.008;
  const hornTipY = L.crownTopY - 0.040;
  const hornGeo = makeLoftSurface(
    [
      [hornStartX, hornBaseY, 0],
      [hornStartX + L.hornLen * 0.52, hornBaseY + (hornTipY - hornBaseY) * 0.62, 0],
      [hornEndX, hornTipY, 0]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: L.crownH * 0.46, scaleY: L.crownD * 0.38 },
      { t: 0.52, profile: 'circle', scaleX: L.crownH * 0.30, scaleY: L.crownD * 0.25 },
      { t: 1.0, profile: 'circle', scaleX: 0.024, scaleY: 0.024 }
    ],
    { tubularSeg: 14, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const hornMesh = markNamedPart(makeMesh('anvil_bicorn_horn', hornGeo, matFace));
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const hornTipGeo = new THREE.SphereGeometry(0.025, 12, 10);
  const hornTipMesh = makeMesh('anvil_horn_tip', hornTipGeo, matFace);
  hornTipMesh.position.set(hornEndX - 0.002, hornTipY, 0);
  animGroup.add(hornTipMesh);
  hornTipGeo.dispose();

  // 6. Cantilevered Forged Heel (-X) + Hardy & Pritchel Holes
  const heelTopY = L.crownTopY - 0.004;
  const heelPts = [
    [-L.crownW * 0.42, heelTopY],
    [-L.crownW * 0.48 - L.heelLen, heelTopY],
    [-L.crownW * 0.48 - L.heelLen, heelTopY - 0.078],
    [-L.crownW * 0.44 - L.heelLen * 0.45, heelTopY - 0.118],
    [-L.crownW * 0.42, heelTopY - L.crownH * 0.88]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelPts, L.crownD * 0.84, 0.014, {
    axis: 'z', cornerRadius: 0.012, bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_forged_heel', heelGeo, matIron));
  animGroup.add(heelMesh);
  heelGeo.dispose();

  const heelTopPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heelLen * 0.92, 0.026, L.crownD * 0.78, 0.008, 1, 2.4));
  const heelTopPlate = makeMesh('anvil_heel_face', heelTopPlateGeo, matFace);
  heelTopPlate.position.set(-L.crownW * 0.48 - L.heelLen * 0.46, heelTopY + 0.011, 0);
  animGroup.add(heelTopPlate);
  heelTopPlateGeo.dispose();

  const hardyX = -L.crownW * 0.48 - L.heelLen * 0.36;
  const hardyGeo = makeRecessedPanel(0.068, 0.024, 0.068, 0.014, 0.018, 0.004, { upAxis: '+y' });
  const hardyMesh = markNamedPart(makeMesh('anvil_hardy_hole', hardyGeo, matDarkBore));
  hardyMesh.position.set(hardyX, heelTopY + 0.021, 0);
  animGroup.add(hardyMesh);
  hardyGeo.dispose();

  const pritchelX = -L.crownW * 0.48 - L.heelLen * 0.74;
  const pritchelGeo = makeLatheProfile([
    [0, 0],
    [0.022, 0],
    [0.022, 0.012],
    [0.013, 0.012],
    [0.013, 0.005],
    [0, 0.005]
  ], 14);
  const pritchelMesh = makeMesh('anvil_pritchel_hole', pritchelGeo, matDarkBore);
  pritchelMesh.position.set(pritchelX, heelTopY + 0.018, 0);
  animGroup.add(pritchelMesh);
  pritchelGeo.dispose();

  // 7. Front & Rear Cast Weight Plaques (4-View Polish + Decals)
  const plaqueW = L.crownW * 0.56;
  const plaqueH = L.crownH * 0.64;
  const plaqueD = 0.026;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.007, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('anvil_front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.crownCenterY, L.crownD * 0.5 + 0.006);
  animGroup.add(frontPlaque);

  const rearPlaque = markNamedPart(makeMesh('anvil_rear_plaque', plaqueGeo, matIron));
  rearPlaque.position.set(0, L.crownCenterY, -L.crownD * 0.5 - 0.006);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const weightLabel = L.M >= 1.18 ? '10 TON' : (L.M <= 0.88 ? '500 LB' : '1000 LB');
  const matFrontDecal = makeCanvasDecal('mat_anvil_weight_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(weightLabel, w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('anvil_weight_stencil', frontPlaque, matFrontDecal, [plaqueW * 0.86, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_anvil_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA4B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY DROP', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FOUNDRY NO. 9', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.22 });
  mountSurfaceDecal('anvil_foundry_stencil', rearPlaque, matRearDecal, [plaqueW * 0.86, plaqueH * 0.80], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Chunky 1.5x Brass Corner Rivets on Crown Front & Back
  const rBolt = 0.015;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anvil_crown_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.crownW * 0.38), L.crownCenterY, sz * (L.crownD * 0.5 + 0.007));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 8. Articulated Release Lever (Always Present for hinge_mechanism Contract)
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.088, 0.056, 0.010, 1, 2.5));
  const leverHousing = markNamedPart(makeMesh('release_lever_housing', leverHousingGeo, matHardware));
  leverHousing.position.set(-L.crownW * 0.30, L.waistY0 + L.waistH * 0.54, L.footD * 0.31);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.crownW * 0.30,
    L.waistY0 + L.waistH * 0.54,
    L.footD * 0.31 + 0.024
  ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: leverTriggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_trigger_offset', { rot: [-leverTriggered * 0.82, 0, 0] });

  const leverShaft = makeStrutBetween('release_lever_shaft', [0, 0, -0.008], [0, 0.125, 0.048], [0.012, 0.010], matFace, {
    embed: 0.01, radialSeg: 8, parent: leverOffset
  });
  markNamedPart(leverShaft);

  const leverKnobGeo = new THREE.SphereGeometry(0.028, 12, 10);
  const leverKnob = markNamedPart(makeMesh('release_lever_knob', leverKnobGeo, matGrip));
  leverKnob.position.set(0, 0.132, 0.052);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const triggerRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018, 0)));
  const triggerRune = makeMesh('release_trigger_rune', triggerRuneGeo, matGlow, false);
  triggerRune.position.set(0, 0, 0.016);
  leverOffset.add(triggerRune);
  triggerRuneGeo.dispose();

  // 9. Optional Heavy Drop Harness, Yoke Clamp, Chain & Braided Rope Stub
  if (L.hasDropHarness) {
    const yokeW = L.crownW * 0.44;
    const yokeH = L.harnessH;
    const yokeD = L.crownD + 0.064;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, yokeH, yokeD, 0.014, 2, 2.5));
    const yokeMesh = markNamedPart(makeMesh('harness_yoke_bridge', yokeGeo, matIron));
    yokeMesh.position.set(0, L.faceTopY + yokeH * 0.44, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.crownH + L.waistH * 0.56, 0.026, 0.006, 1, 2.6));
    for (const [si, sx] of [[-yokeW * 0.34], [yokeW * 0.34]].map((v, i) => [i, v[0]])) {
      for (const sz of [-1, 1]) {
        const strap = makeMesh(`harness_side_strap_${si + 1}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matHardware);
        strap.position.set(sx, L.crownCenterY - 0.028, sz * (L.crownD * 0.5 + 0.016));
        animGroup.add(strap);
      }
    }
    strapGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.038, 0.018], [0.028, 0.026], [0, 0.026]
    ], 12);
    const beaconBase = makeMesh('harness_beacon_base', beaconBaseGeo, matHardware);
    beaconBase.position.set(yokeW * 0.34, L.faceTopY + yokeH * 0.86, yokeD * 0.24);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLampGeo = new THREE.SphereGeometry(0.025, 12, 10);
    const beaconLamp = markNamedPart(makeMesh('harness_warning_beacon', beaconLampGeo, matGlow, false));
    beaconLamp.position.set(yokeW * 0.34, L.faceTopY + yokeH * 0.86 + 0.038, yokeD * 0.24);
    animGroup.add(beaconLamp);
    beaconLampGeo.dispose();
  } else {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, 0.14, 0.008, 1, 2.4));
    const padMesh = makeMesh('hoist_lug_base', padGeo, matHardware);
    padMesh.position.set(0, L.faceTopY + 0.014, 0);
    animGroup.add(padMesh);
    padGeo.dispose();
  }

  // 10. Overhead Articulated Hoist Shackle Pivot (hinge_mechanism)
  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.shackleY, 0], {
    role: 'hoist_shackle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] },
    defaultOpenRatio: leverTriggered
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_swing_offset', { rot: [0, 0, leverTriggered * 0.24] });

  const clevisPinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.115, 10);
  clevisPinGeo.rotateX(Math.PI * 0.5);
  const clevisPin = makeMesh('shackle_clevis_pin', clevisPinGeo, matHardware);
  shackleOffset.add(clevisPin);
  clevisPinGeo.dispose();

  const rRing = 0.064;
  const shackleRingGeo = new THREE.TorusGeometry(rRing, 0.018, 10, 18);
  const shackleRing = markNamedPart(makeMesh('hoist_shackle_ring', shackleRingGeo, matFace));
  shackleRing.position.set(0, rRing * 0.82, 0);
  shackleOffset.add(shackleRing);
  shackleRingGeo.dispose();

  let topSocketY = rRing * 1.82;
  if (L.hasDropHarness) {
    const linkGeo = new THREE.TorusGeometry(0.044, 0.013, 8, 16);
    for (let li = 0; li < 2; li++) {
      const link = makeMesh(`hoist_chain_link_${li + 1}`, linkGeo, matIron);
      link.position.set(0, rRing * 1.65 + li * 0.062, 0);
      link.rotation.y = li % 2 === 0 ? Math.PI * 0.5 : 0;
      shackleOffset.add(link);
    }
    linkGeo.dispose();

    const ropeBaseY = rRing * 1.65 + 0.115;
    const knotGeo = new THREE.TorusGeometry(0.036, 0.018, 8, 14);
    knotGeo.rotateX(Math.PI * 0.5);
    const knotMesh = makeMesh('drop_rope_knot', knotGeo, matRope);
    knotMesh.position.set(0, ropeBaseY, 0);
    shackleOffset.add(knotMesh);
    knotGeo.dispose();

    const ropeGeo = makeTaperedTube(
      [
        [0, ropeBaseY - 0.01, 0],
        [0.018, ropeBaseY + 0.11, 0.008],
        [-0.012, ropeBaseY + 0.23, -0.006],
        [0.010, ropeBaseY + 0.34, 0.004]
      ],
      [0.026, 0.024, 0.023, 0.028],
      14, 10,
      { profile: 'round', capEnds: true }
    );
    const ropeMesh = markNamedPart(makeMesh('drop_rope_stub', ropeGeo, matRope));
    shackleOffset.add(ropeMesh);
    ropeGeo.dispose();
    topSocketY = ropeBaseY + 0.35;
  }

  // 11. Sockets & Analytical Colliders
  addSocket('top_stack', shackleOffset, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.anvilBaseY + 0.02, L.footD * 0.65], [0, 0, 0], {
    accepts: ['vfx_impact', 'pickup']
  });
  addSocket('slot_2', animGroup, [hardyX, heelTopY + 0.03, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_anvil_body',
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