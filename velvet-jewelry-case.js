// Asset: velvet_jewelry_case | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'velvet_jewelry_case',
  name: 'Velvet Jewelry Case',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'jewelry_display', 'customizable_colorway'],
  sceneTags: ['jewelry', 'velvet', 'case', 'gift', 'luxury', 'holiday', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior cavity for hero jewelry pieces or relic pickups',
    slot_1: 'Left velvet ring-roll compartment for rings or small charms',
    slot_2: 'Right satin tray compartment for necklaces, brooches, or watches',
    top_stack: 'Top center of closed lid for stacking ribbons, cards, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'midnight_sapphire', 'emerald_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    hasJewelrySet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Case',
      values: { colorway: 'royal_crimson', accentColor: '', caseWidth: 0.44, hasJewelrySet: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Travel Box',
      values: { colorway: 'midnight_sapphire', accentColor: '', caseWidth: 0.34, hasJewelrySet: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Emerald Coffer',
      values: { colorway: 'emerald_velvet', accentColor: '', caseWidth: 0.58, hasJewelrySet: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Starlight Sapphire Case',
      values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', caseWidth: 0.46, hasJewelrySet: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Keepsake Box',
      values: { colorway: 'emerald_velvet', accentColor: '#FF9E2C', caseWidth: 0.52, hasJewelrySet: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'velvet_ring_box',
    'gilded_vanity_mirror',
    'pearl_necklace_bust',
    'crystal_perfume_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'midnight_sapphire', 'emerald_velvet'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.34, 0.58, 0.44);
  const hasJewelrySet = options.hasJewelrySet !== undefined ? Boolean(options.hasJewelrySet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasJewelrySet, openAmount, nightMode, scale: scaleVal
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
    royal_crimson:     { velvet: '#7E1B2F', inner: '#F6E8D8', brass: '#D9A94E', wood: '#5B3122', pearl: '#FAF5EC', mirror: '#C8DFEE', gem: '#FF3B6B' },
    midnight_sapphire: { velvet: '#1C2E54', inner: '#E9EEF6', brass: '#D4B26A', wood: '#2F3646', pearl: '#F4F7FA', mirror: '#C2D9EB', gem: '#33D1FF' },
    emerald_velvet:    { velvet: '#184E3B', inner: '#F4ECD9', brass: '#E0B454', wood: '#4A3321', pearl: '#FBF6EA', mirror: '#CBE2DD', gem: '#38E08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.135 * S;
  const baseD = 0.30 * S;
  const footH = 0.022 * S;
  const wallT = 0.024 * S;
  const recessD = baseH * 0.72;
  const cavityFloorY = footH + baseH - recessD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.052 * S;
  const archH = 0.036 * S;
  const lidWallT = 0.018 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY,
    innerW, innerD, lidH, archH, lidWallT, lidHingeY, lidHingeZ, smooth
  });

  const matVelvet = makeMat('mat_case_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    aoMode: 'warm', weathering: 'none'
  });
  const matInner = makeMat('mat_case_inner', 'primary_surface', {
    color: pal.inner, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.25,
    aoMode: 'warm', weathering: 'none'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.18,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.04,
    weathering: 'none'
  });
  const matPearl = makeMat('mat_case_pearl', 'organic_skin', {
    color: pal.pearl, roughness: 0.16, metalness: 0.18,
    clearcoat: 0.7, clearcoatRoughness: 0.12
  });
  const matMirror = makeMat('mat_case_mirror', 'glass_clear', {
    color: pal.mirror, roughness: 0.08, metalness: 0.44, hdrMetalness: 0.88
  });
  const matGem = makeMat('mat_case_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.20,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_velvet) matByName.mat_case_velvet.color.set(p.velvet);
    if (matByName.mat_case_inner) matByName.mat_case_inner.color.set(p.inner);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_pearl) matByName.mat_case_pearl.color.set(p.pearl);
    if (matByName.mat_case_mirror) matByName.mat_case_mirror.color.set(p.mirror);
    if (matByName.mat_case_gem) {
      matByName.mat_case_gem.color.set(gHex);
      setDayEmissive(matByName.mat_case_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_case_gem, gHex, 1.35);
    }
  });

  // Primary hollow velvet base cavity
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matVelvet));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Stepped brass base plinth collar (proud of velvet walls to prevent coplanar Z-fighting)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.016 * S, 0.018 * S, L.baseD + 0.016 * S, 0.006 * S, 2, L.smooth
  ));
  const plinthMesh = markNamedPart(makeMesh('case_base_plinth', plinthGeo, matBrass));
  plinthMesh.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Turned brass bun feet (watertight lathe, flat on y = 0)
  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.58, 0],
    [rFoot, L.footH * 0.42],
    [rFoot * 0.88, L.footH * 0.78],
    [rFoot * 0.62, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 14);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH - 0.012 * S, 0.024 * S, 0.006 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${sideTag}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${sideTag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.footH + L.baseH * 0.52, sz * (L.baseD * 0.5 - 0.004 * S));
      animGroup.add(corner);

      for (const [rIdx, ry] of [[1, 0.28], [2, 0.82]]) {
        const rivet = makeMesh(`case_rivet_${sideTag}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.009 * S));
        animGroup.add(rivet);
      }
    }

    // Side brass escutcheons and drop-ring pull handles
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.034 * S, 0.056 * S, 0.004 * S, 2, L.smooth));
    const sidePlate = makeMesh(`case_side_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matBrass);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.55, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const rHandle = 0.022 * S;
    const handleGeo = new THREE.TorusGeometry(rHandle, 0.0048 * S, 8, 16);
    const handle = markNamedPart(makeMesh(`case_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.footH + L.baseH * 0.45, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear barrel hinges on -Z back face (back-3/4 detail)
  const rHinge = 0.009 * S;
  const hingeKnuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.048 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.28);
    const knuckle = markNamedPart(makeMesh(`case_hinge_${hTag}`, hingeKnuckleGeo, matBrass));
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const leaf = makeMesh(`case_hinge_leaf_${hTag}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeKnuckleGeo.dispose();
  hingeLeafGeo.dispose();

  // Ornate front brass push-button clasp + focal faceted gem
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.038 * S, 0.022 * S], [0.038 * S, 0.022 * S],
      [0.044 * S, -0.008 * S], [0.026 * S, -0.036 * S],
      [0, -0.046 * S], [-0.026 * S, -0.036 * S], [-0.044 * S, -0.008 * S]
    ],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('case_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, L.smooth));
  const claspBtn = makeMesh('case_clasp_button', claspBtnGeo, matBrass);
  claspBtn.position.set(0, L.lidHingeY - 0.004 * S, L.baseD * 0.5 + 0.015 * S);
  animGroup.add(claspBtn);
  claspBtnGeo.dispose();

  const rClaspGem = 0.012 * S;
  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rClaspGem, 0)));
  const claspGem = markNamedPart(makeMesh('case_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.030 * S, L.baseD * 0.5 + 0.016 * S);
  claspGem.scale.set(1.0, 1.15, 0.65);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Front gold monogram crest decal
  const matCrestDecal = makeCanvasDecal('mat_case_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD63';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F7DC94';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F7DC94';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAISON OR', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('case_front_emblem', baseMesh, matCrestDecal, [0.14 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, -0.034 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior velvet floor cushion & mahogany divider
  const padH = 0.014 * S;
  const padGeo = makeRoundedBox(L.innerW - 0.010 * S, padH, L.innerD - 0.010 * S, 0.005 * S, 2, L.smooth);
  const interiorPad = markNamedPart(makeMesh('case_interior_pad', padGeo, matInner));
  interiorPad.position.set(0, L.cavityFloorY + padH * 0.5, 0);
  animGroup.add(interiorPad);
  padGeo.dispose();

  const divH = L.recessD * 0.68;
  const divGeo = makeRoundedBox(0.012 * S, divH, L.innerD - 0.012 * S, 0.003 * S, 2, L.smooth);
  const divider = markNamedPart(makeMesh('case_tray_divider', divGeo, matWood));
  divider.position.set(0, L.cavityFloorY + divH * 0.5, 0);
  animGroup.add(divider);
  divGeo.dispose();

  const divCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.005 * S, L.innerD - 0.014 * S, 0.002 * S, 1, L.smooth));
  const divCap = makeMesh('case_tray_divider_trim', divCapGeo, matBrass);
  divCap.position.set(0, L.cavityFloorY + divH + 0.002 * S, 0);
  animGroup.add(divCap);
  divCapGeo.dispose();

  // Left compartment: 3 plush velvet ring-roll cushions
  const rollW = L.innerW * 0.46 - 0.012 * S;
  const rRoll = (L.innerD - 0.022 * S) / 6;
  const rollGeo = makeRoundedBox(rollW, rRoll * 2.1, rRoll * 1.92, rRoll * 0.82, 2, 2.2);
  const leftCompX = -L.innerW * 0.255;
  const rollBaseY = L.cavityFloorY + padH + rRoll * 0.92;
  for (const [rIdx, rzFrac] of [[1, -1], [2, 0], [3, 1]]) {
    const roll = makeMesh(`case_ring_roll_${rIdx}`, rollGeo, matInner);
    roll.position.set(leftCompX, rollBaseY, rzFrac * rRoll * 2.02);
    animGroup.add(roll);
  }
  rollGeo.dispose();

  // Right compartment: soft satin display pillow
  const rightCompX = L.innerW * 0.255;
  const pillowGeo = makeRoundedBox(rollW, 0.022 * S, L.innerD - 0.028 * S, 0.009 * S, 2, 2.2);
  const pillow = markNamedPart(makeMesh('case_necklace_pillow', pillowGeo, matInner));
  pillow.position.set(rightCompX, L.cavityFloorY + padH + 0.010 * S, 0);
  animGroup.add(pillow);
  pillowGeo.dispose();

  // Conditional interior jewelry set (structure knob)
  if (hasJewelrySet) {
    const rRing = 0.018 * S;
    const ringBandGeo = new THREE.TorusGeometry(rRing, 0.0036 * S, 8, 20);
    const ringBand = markNamedPart(makeMesh('jewelry_ring_band', ringBandGeo, matBrass));
    ringBand.position.set(leftCompX, rollBaseY + rRoll * 0.95, -rRoll * 1.01);
    ringBand.rotation.set(0.18, 0.22, 0);
    animGroup.add(ringBand);
    ringBandGeo.dispose();

    const ringCrownGeo = makeLatheProfile([
      [0, 0],
      [0.005 * S, 0],
      [0.0095 * S, 0.009 * S],
      [0.0075 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 8);
    const ringCrown = makeMesh('jewelry_ring_setting', ringCrownGeo, matBrass);
    ringCrown.position.set(leftCompX, rollBaseY + rRoll * 0.95 + rRing, -rRoll * 1.01 + 0.003 * S);
    animGroup.add(ringCrown);
    ringCrownGeo.dispose();

    const rRingGem = 0.011 * S;
    const ringGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rRingGem, 0)));
    const ringGem = markNamedPart(makeMesh('jewelry_ring_gem', ringGemGeo, matGem, false));
    ringGem.position.set(leftCompX, rollBaseY + rRoll * 0.95 + rRing + 0.013 * S, -rRoll * 1.01 + 0.003 * S);
    animGroup.add(ringGem);
    ringGemGeo.dispose();

    // Twin stud earrings on front ring roll
    const studBaseGeo = new THREE.CylinderGeometry(0.0085 * S, 0.007 * S, 0.005 * S, 10);
    const studGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
    for (const [eTag, exOff] of [['l', -0.028 * S], ['r', 0.028 * S]]) {
      const studBase = makeMesh(`jewelry_earring_base_${eTag}`, studBaseGeo, matBrass);
      studBase.position.set(leftCompX + exOff, rollBaseY + rRoll * 1.05, rRoll * 1.02);
      animGroup.add(studBase);

      const studGem = makeMesh(`jewelry_earring_gem_${eTag}`, studGemGeo, matGem, false);
      studGem.position.set(leftCompX + exOff, rollBaseY + rRoll * 1.05 + 0.006 * S, rRoll * 1.02);
      animGroup.add(studGem);
    }
    studBaseGeo.dispose();
    studGemGeo.dispose();

    // Pearl strand necklace resting on right satin pillow
    const rPearl = 0.0082 * S;
    const pearlGeo = new THREE.SphereGeometry(rPearl, 10, 8);
    const strandCount = 10;
    const strandRx = Math.min(rollW * 0.34, 0.055 * S);
    const strandRz = (L.innerD - 0.068 * S) * 0.38;
    const pearlY = L.cavityFloorY + padH + 0.022 * S + rPearl * 0.72;
    for (let i = 0; i < strandCount; i++) {
      const ang = -Math.PI * 0.85 + (i / (strandCount - 1)) * (Math.PI * 1.7);
      const px = rightCompX + Math.sin(ang) * strandRx;
      const pz = -Math.cos(ang) * strandRz;
      const pearl = makeMesh(`jewelry_pearl_${i + 1}`, pearlGeo, matPearl);
      pearl.position.set(px, pearlY, pz);
      animGroup.add(pearl);
    }
    pearlGeo.dispose();

    const pendantGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const pendant = markNamedPart(makeMesh('jewelry_pendant', pendantGeo, matGem, false));
    pendant.position.set(rightCompX, pearlY + 0.002 * S, strandRz + 0.012 * S);
    pendant.scale.set(0.85, 0.55, 1.25);
    animGroup.add(pendant);
    pendantGeo.dispose();
  }

  // Zeroed rear hinge pivot + preview open offset group
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Hollow vaulted velvet lid shell
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: L.lidWallT
  });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matVelvet));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin gilded hollow brass lid trim bands (top-down & 3/4 detail)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.024 * S, 0.024 * S, L.lidH + 0.010 * S, L.baseD + 0.014 * S, L.baseD * 0.96 + 0.014 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.014 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`case_lid_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top center gilded medallion crest (top-down focal detail)
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.044 * S, 0], [-0.022 * S, 0.022 * S], [0.022 * S, 0.022 * S],
      [0.044 * S, 0], [0.022 * S, -0.022 * S], [-0.022 * S, -0.022 * S]
    ],
    0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const lidMedallion = markNamedPart(makeMesh('case_lid_medallion', medGeo, matBrass));
  lidMedallion.position.set(0, L.lidH + L.archH + 0.001 * S, L.baseD * 0.5);
  lidOffset.add(lidMedallion);
  medGeo.dispose();

  // Front lid hasp tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, L.smooth));
  const lidHasp = markNamedPart(makeMesh('case_lid_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, -0.002 * S, L.baseD + 0.008 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // Interior gilded vanity mirror nestled cleanly inside hollow lid vault
  const mirrorW = L.baseW * 0.56;
  const mirrorD = L.baseD * 0.44;
  const mirrorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(mirrorW + 0.022 * S, 0.008 * S, mirrorD + 0.022 * S, 0.003 * S, 2, L.smooth));
  const mirrorFrame = markNamedPart(makeMesh('case_lid_mirror_frame', mirrorFrameGeo, matBrass));
  mirrorFrame.position.set(0, L.lidH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const mirrorGlassGeo = makeRoundedBox(mirrorW, 0.004 * S, mirrorD, 0.0015 * S, 1, 2.2);
  const mirrorGlass = markNamedPart(makeMesh('case_lid_mirror_glass', mirrorGlassGeo, matMirror, false));
  mirrorGlass.position.set(0, L.lidH - 0.007 * S, L.baseD * 0.5);
  lidOffset.add(mirrorGlass);
  mirrorGlassGeo.dispose();

  // Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + padH + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [leftCompX, rollBaseY + rRoll, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [rightCompX, L.cavityFloorY + padH + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_jewelry_case',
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