// Asset: camping_large_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Large expedition canvas ridge tent with hinged entrance flaps, optional front sun awning & guy-ropes, and lantern-lit night mode.

export const meta = {
  id: 'camping_large_tent',
  name: 'Camping Large Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.8,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'night_windows', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tent', 'shelter', 'glamping', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tent floor for sleeping bags, backpacks, or camp lanterns',
    slot_1: 'Front entrance welcome mat for camp boots, firewood, or cooler box',
    top_stack: 'Ridge peak center for mounting a camp pennant or weather vane'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_sage',
      options: ['forest_sage', 'sunset_ochre', 'alpine_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.8,
      max: 4.0,
      step: 0.3
    },
    hasGuyRopesAndAwning: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forest Sage Basecamp',
      values: { colorway: 'forest_sage', accentColor: '', tentWidth: 3.4, hasGuyRopesAndAwning: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Tent',
      values: { colorway: 'forest_sage', accentColor: '', tentWidth: 2.8, hasGuyRopesAndAwning: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Expedition Lodge',
      values: { colorway: 'sunset_ochre', accentColor: '', tentWidth: 4.0, hasGuyRopesAndAwning: true, openAmount: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Night Camp',
      values: { colorway: 'alpine_navy', accentColor: '#FF9E2C', tentWidth: 3.4, hasGuyRopesAndAwning: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Canvas',
      values: { colorway: 'sunset_ochre', accentColor: '#FF9E2C', tentWidth: 3.7, hasGuyRopesAndAwning: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_stone_campfire',
    'folding_camp_chair',
    'vintage_brass_camp_lantern',
    'wooden_camp_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_sage', 'sunset_ochre', 'alpine_navy'], 'forest_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentWidth = clamp(options.tentWidth, 2.8, 4.0, 3.4);
  const hasGuyRopesAndAwning = options.hasGuyRopesAndAwning !== undefined ? Boolean(options.hasGuyRopesAndAwning) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentWidth, hasGuyRopesAndAwning, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    forest_sage:  { canvas: '#EDE2CC', fly: '#3B7A57', tarp: '#3F474D', leather: '#6B4226', blanket: '#C94A38', glow: '#FF9E2C' },
    sunset_ochre: { canvas: '#F3E8D2', fly: '#C96A2B', tarp: '#47433E', leather: '#5E3920', blanket: '#2F6F6D', glow: '#FFB347' },
    alpine_navy:  { canvas: '#E8E4DA', fly: '#2E5278', tarp: '#353C45', leather: '#6E4528', blanket: '#D96B27', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tentW = tentWidth * S;
  const tentD = 3.1 * S;
  const tarpH = 0.09 * S;
  const wallH = 0.96 * S;
  const wallThick = 0.10 * S;
  const ridgeH = 1.38 * S;
  const roofW = tentW + 0.56 * S;
  const roofD = tentD + 0.58 * S;
  const roofThick = 0.11 * S;
  const roofSag = 0.09 * S;
  const doorW = Math.min(1.26 * S, tentW * 0.42);
  const doorH = 1.48 * S;
  const awningD = 1.05 * S;

  const L = strictLayout({
    S, tentW, tentD, tarpH, wallH, wallThick, ridgeH,
    roofW, roofD, roofThick, roofSag, doorW, doorH, awningD,
    wallBaseY: tarpH - 0.015 * S,
    roofBaseY: tarpH + wallH - 0.05 * S
  });

  const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matFly = makeMat('mat_tent_rainfly', 'primary_surface', {
    color: pal.fly, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matTarp = makeMat('mat_tent_tarp', 'secondary_trim', {
    color: pal.tarp, roughness: 0.64, metalness: 0.04, microKind: 'rubber'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: '#8E5E35', roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBlanket = makeMat('mat_tent_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_tent_rope', 'secondary_trim', {
    color: '#DFCFAF', roughness: 0.84, metalness: 0.01
  });
  const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_rainfly) matByName.mat_tent_rainfly.color.set(p.fly);
    if (matByName.mat_tent_tarp) matByName.mat_tent_tarp.color.set(p.tarp);
    if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
    if (matByName.mat_tent_blanket) matByName.mat_tent_blanket.color.set(p.blanket);
    if (matByName.mat_tent_glow) {
      matByName.mat_tent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_tent_glow, gHex, 1.45);
    }
  });

  // 1. Groundsheet tarp base & welcome mat
  const groundTarp = markNamedPart(makeMesh('tent_groundsheet', makeRoundedBox(L.tentW + 0.24 * S, L.tarpH, L.tentD + 0.24 * S, 0.035 * S, 2, 2.4), matTarp));
  groundTarp.position.set(0, L.tarpH * 0.5, 0);
  animGroup.add(groundTarp);

  const entryMat = makeMesh('tent_entry_mat', makeRoundedBox(L.doorW + 0.36 * S, 0.036 * S, 0.58 * S, 0.015 * S, 2, 2.5), matLeather);
  entryMat.position.set(0, 0.018 * S, L.tentD * 0.5 + 0.38 * S);
  animGroup.add(entryMat);

  // 2. Side walls & recessed hollow interior
  const sideWallGeo = makeRoundedBox(L.wallThick, L.wallH, L.tentD - 0.06 * S, 0.028 * S, 2, 2.45);
  for (const sgn of [-1, 1]) {
    const sw = markNamedPart(makeMesh(`tent_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matCanvas));
    sw.position.set(sgn * (L.tentW * 0.5 - L.wallThick * 0.5), L.wallBaseY + L.wallH * 0.5, 0);
    sw.userData.aoOccluder = false;
    animGroup.add(sw);
  }
  sideWallGeo.dispose();

  const innerBackWall = makeMesh('tent_inner_back_panel', makeRoundedBox(L.tentW - L.wallThick * 2, L.wallH, 0.08 * S, 0.02 * S, 1, 2.5), matCanvas);
  innerBackWall.position.set(0, L.wallBaseY + L.wallH * 0.5, -L.tentD * 0.5 + 0.08 * S);
  innerBackWall.userData.aoOccluder = false;
  animGroup.add(innerBackWall);

  // Interior cozy details (rug, sleeping roll, pillow, inner lantern glow)
  const campRug = markNamedPart(makeMesh('tent_interior_rug', makeRoundedBox(L.tentW * 0.62, 0.032 * S, L.tentD * 0.64, 0.012 * S, 2, 2.5), matBlanket));
  campRug.position.set(0, L.tarpH + 0.014 * S, -0.05 * S);
  animGroup.add(campRug);

  const sleepMatGeo = makeRoundedBox(0.76 * S, 0.11 * S, 1.56 * S, 0.04 * S, 2, 2.35);
  const sleepMat = makeMesh('tent_sleeping_pad', sleepMatGeo, matFly);
  sleepMat.position.set(-L.tentW * 0.19, L.tarpH + 0.075 * S, -0.18 * S);
  animGroup.add(sleepMat);
  sleepMatGeo.dispose();

  const pillow = makeMesh('tent_pillow', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.55, scaleY: 0.52, scaleZ: 1.05, seed: 3 }), matCanvas);
  pillow.position.set(-L.tentW * 0.19, L.tarpH + 0.16 * S, -0.76 * S);
  animGroup.add(pillow);

  const innerLampOrb = makeMesh('tent_interior_lamp_orb', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false);
  innerLampOrb.position.set(0, L.roofBaseY + L.ridgeH - 0.34 * S, 0.08 * S);
  animGroup.add(innerLampOrb);
  makeStrutBetween('tent_interior_lamp_cord', [0, L.roofBaseY + L.ridgeH - 0.04 * S, 0.08 * S], [0, L.roofBaseY + L.ridgeH - 0.28 * S, 0.08 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

  // 3. Rear full gable & Front framed doorway gable (true hollow vestibule opening)
  const gHalfW = L.tentW * 0.5 - 0.02 * S;
  const rearGablePts = [[-gHalfW, -0.02 * S]];
  for (let i = 0; i <= 10; i++) {
    const gx = -gHalfW + (i / 10) * gHalfW * 2;
    const gy = evalFlaredRoofY(gx, -L.tentD * 0.48, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + 0.02 * S;
    rearGablePts.push([gx, gy]);
  }
  rearGablePts.push([gHalfW, -0.02 * S]);
  const rearGableGeo = makeBeveledExtrude(rearGablePts, 0.12 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S });
  const rearGable = markNamedPart(makeMesh('tent_rear_gable', rearGableGeo, matCanvas));
  rearGable.position.set(0, L.roofBaseY, -L.tentD * 0.5 + 0.06 * S);
  animGroup.add(rearGable);
  rearGableGeo.dispose();

  const doorHalfW = L.doorW * 0.5;
  const cheekW = Math.max(0.32 * S, (L.tentW - L.doorW) * 0.5);
  const doorTopY = L.wallBaseY + L.doorH;
  const cheekH = L.wallH;

  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`tent_front_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(cheekW, cheekH, 0.12 * S, 0.024 * S, 2, 2.45), matCanvas);
    cheek.position.set(sgn * (doorHalfW + cheekW * 0.5), L.wallBaseY + cheekH * 0.5, L.tentD * 0.5 - 0.06 * S);
    cheek.userData.aoOccluder = false;
    animGroup.add(cheek);

    const sideSlopePts = [[sgn * doorHalfW, -0.02 * S], [sgn * gHalfW, -0.02 * S]];
    for (let k = 5; k >= 0; k--) {
      const t = k / 5;
      const sx = sgn * (doorHalfW + t * (gHalfW - doorHalfW));
      const sy = evalFlaredRoofY(sx, L.tentD * 0.48, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + 0.02 * S;
      sideSlopePts.push([sx, sy]);
    }
    const orderedPts = sgn > 0 ? sideSlopePts : [...sideSlopePts].reverse();
    const upperCheekGeo = makeBeveledExtrude(orderedPts, 0.12 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const upperCheek = makeMesh(`tent_front_upper_cheek_${sgn > 0 ? 'l' : 'r'}`, upperCheekGeo, matCanvas);
    upperCheek.position.set(0, L.roofBaseY, L.tentD * 0.5 - 0.06 * S);
    animGroup.add(upperCheek);
    upperCheekGeo.dispose();
  }

  const transomBaseY = doorTopY - L.roofBaseY;
  const transomPts = [[-doorHalfW - 0.04 * S, transomBaseY]];
  for (let i = 0; i <= 8; i++) {
    const gx = (-doorHalfW - 0.04 * S) + (i / 8) * (L.doorW + 0.08 * S);
    const gy = evalFlaredRoofY(gx, L.tentD * 0.48, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + 0.02 * S;
    transomPts.push([gx, gy]);
  }
  transomPts.push([doorHalfW + 0.04 * S, transomBaseY]);
  const transomGeo = makeBeveledExtrude(transomPts, 0.13 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.016 * S });
  const frontTransom = markNamedPart(makeMesh('tent_front_gable_transom', transomGeo, matCanvas));
  frontTransom.position.set(0, L.roofBaseY, L.tentD * 0.5 - 0.055 * S);
  animGroup.add(frontTransom);
  transomGeo.dispose();

  // Doorway frame posts & lintel
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.doorH + 0.04 * S, 0.14 * S, 0.018 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const jamb = makeMesh(`tent_door_jamb_${sgn > 0 ? 'l' : 'r'}`, jambGeo, matLeather);
    jamb.position.set(sgn * (doorHalfW + 0.03 * S), L.wallBaseY + L.doorH * 0.5, L.tentD * 0.5 - 0.04 * S);
    animGroup.add(jamb);
  }
  jambGeo.dispose();

  const lintel = makeMesh('tent_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.18 * S, 0.09 * S, 0.15 * S, 0.02 * S, 1, 2.5)), matLeather);
  lintel.position.set(0, doorTopY + 0.02 * S, L.tentD * 0.5 - 0.035 * S);
  animGroup.add(lintel);

  // 4. Hinged Front Canvas Door Flaps (Zeroed Rest Pose + makeOffsetGroup)
  const flapW = doorHalfW + 0.015 * S;
  const flapH = L.doorH - 0.04 * S;
  const flapGeo = makeRoundedBox(flapW, flapH, 0.042 * S, 0.014 * S, 2, 2.45);
  const strapGeo = makeRoundedBox(0.11 * S, 0.038 * S, 0.056 * S, 0.008 * S, 1, 2.6);
  const toggleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.055 * S, 8);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * doorHalfW, L.wallBaseY + flapH * 0.5 + 0.01 * S, L.tentD * 0.5 + 0.022 * S], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [0, 125] : [-125, 0] },
      defaultOpenRatio: openAmount
    }));
    const openRad = sgn * openAmount * 1.92;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, openRad, 0] });

    const flapMesh = markNamedPart(makeMesh(`tent_door_flap_${side}`, flapGeo, matFly));
    flapMesh.position.set(-sgn * flapW * 0.5, 0, 0);
    doorOffset.add(flapMesh);

    const trimStrip = makeMesh(`tent_flap_trim_${side}`, makeRoundedBox(0.055 * S, flapH - 0.04 * S, 0.052 * S, 0.01 * S, 1, 2.5), matLeather);
    trimStrip.position.set(-sgn * (flapW - 0.035 * S), 0, 0);
    doorOffset.add(trimStrip);

    for (const ty of [-0.28 * S, 0.24 * S]) {
      const strap = makeMesh(`tent_flap_strap_${side}_${ty > 0 ? 'top' : 'bot'}`, strapGeo, matLeather);
      strap.position.set(-sgn * (flapW * 0.22), ty, 0.006 * S);
      const toggle = makeMesh(`tent_flap_toggle_${side}_${ty > 0 ? 'top' : 'bot'}`, toggleGeo, matBrass);
      toggle.position.set(-sgn * (flapW * 0.22), ty, 0.032 * S);
      doorOffset.add(strap, toggle);
    }
  }
  flapGeo.dispose(); strapGeo.dispose(); toggleGeo.dispose();

  // 5. Flared Rainfly Roof, Ridge Beam, Upright Poles & Corner Grommets
  const rainfly = markNamedPart(makeMesh('tent_flared_rainfly', makeFlaredRoof(L.roofW, L.ridgeH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }), matFly));
  rainfly.position.set(0, L.roofBaseY, 0);
  animGroup.add(rainfly);

  const ridgePeakY = L.roofBaseY + L.ridgeH;
  const ridgeCap = markNamedPart(makeMesh('tent_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, L.roofD + 0.12 * S, 0.035 * S, 2, 2.4)), matLeather));
  ridgeCap.position.set(0, ridgePeakY + 0.05 * S, 0);
  animGroup.add(ridgeCap);

  const finialGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.04 * S], [0.034 * S, 0.09 * S], [0.058 * S, 0.14 * S], [0.042 * S, 0.20 * S], [0, 0.23 * S]
  ], 12);
  for (const [tag, pz] of [['front', L.roofD * 0.5 - 0.06 * S], ['rear', -L.roofD * 0.5 + 0.06 * S]]) {
    const finial = makeMesh(`tent_ridge_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(0, ridgePeakY + 0.06 * S, pz);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Rear center upright support pole visible at back gable
  makeStrutBetween('tent_rear_center_pole', [0, L.tarpH - 0.01 * S, -L.tentD * 0.5 - 0.04 * S], [0, ridgePeakY + 0.06 * S, -L.tentD * 0.5 - 0.04 * S], 0.038 * S, matWood, { parent: animGroup, embed: 0.02 * S });

  // Roof corner leather patches & brass grommets
  const patchGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.015 * S, 1, 2.5);
  const grommetGeo = new THREE.TorusGeometry(0.034 * S, 0.011 * S, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const gx = sx * (L.roofW * 0.5 - 0.09 * S);
      const gz = sz * (L.roofD * 0.5 - 0.09 * S);
      const gy = L.roofBaseY + evalFlaredRoofY(gx, gz, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + 0.05 * S;
      const patch = makeMesh(`tent_roof_patch_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, patchGeo, matLeather);
      patch.position.set(gx, gy, gz);
      patch.rotation.z = -sx * 0.58;
      const grom = makeMesh(`tent_roof_grommet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
      grom.position.set(gx + sx * 0.05 * S, gy - 0.02 * S, gz + sz * 0.04 * S);
      grom.rotation.x = Math.PI * 0.5;
      animGroup.add(patch, grom);
    }
  }
  patchGeo.dispose(); grommetGeo.dispose();

  // Roof vent hoods (top-down detail)
  for (const sgn of [-1, 1]) {
    const ventHood = makeMesh(`tent_roof_vent_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 0.08 * S, 0.48 * S, 0.02 * S, 2, 2.4), matCanvas);
    const vx = sgn * (L.roofW * 0.22);
    const vy = L.roofBaseY + evalFlaredRoofY(vx, 0, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + 0.08 * S;
    ventHood.position.set(vx, vy, 0);
    ventHood.rotation.z = -sgn * 0.48;
    animGroup.add(ventHood);
  }

  // 6. Side Recessed Windows with Rolled Blinds & Rear Ventilation Louver
  const winGlowGeo = makeRoundedBox(0.03 * S, 0.36 * S, 0.54 * S, 0.008 * S, 1, 2.6);
  const blindGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.78 * S, 10);
  for (const sgn of [-1, 1]) {
    const sideWin = makeMesh(`tent_side_win_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.12 * S, 0.50 * S, 0.72 * S, 0.065 * S, 0.07 * S, 0.015 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matLeather);
    sideWin.position.set(sgn * (L.tentW * 0.5 + 0.01 * S), L.wallBaseY + L.wallH * 0.54, 0);
    const winGlow = makeMesh(`tent_side_win_glow_${sgn > 0 ? 'l' : 'r'}`, winGlowGeo, matGlow, false);
    winGlow.position.set(sgn * (L.tentW * 0.5 + 0.018 * S), L.wallBaseY + L.wallH * 0.54, 0);
    const rolledBlind = makeMesh(`tent_win_blind_${sgn > 0 ? 'l' : 'r'}`, blindGeo, matFly);
    rolledBlind.rotation.x = Math.PI * 0.5;
    rolledBlind.position.set(sgn * (L.tentW * 0.5 + 0.065 * S), L.wallBaseY + L.wallH * 0.84, 0);
    animGroup.add(sideWin, winGlow, rolledBlind);
  }
  winGlowGeo.dispose(); blindGeo.dispose();

  const rearVent = makeMesh('tent_rear_vent_window', makeRecessedPanel(0.68 * S, 0.44 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.015 * S, { upAxis: '-z' }), matLeather);
  rearVent.position.set(0, L.wallBaseY + L.wallH * 0.88, -L.tentD * 0.5 - 0.01 * S);
  const rearGlow = makeMesh('tent_rear_vent_glow', makeRoundedBox(0.52 * S, 0.28 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false);
  rearGlow.position.set(0, L.wallBaseY + L.wallH * 0.88, -L.tentD * 0.5 - 0.018 * S);
  animGroup.add(rearVent, rearGlow);

  // 7. 512px Expedition Camp Crest Decal on Front Gable Transom
  const campBadgeMat = makeCanvasDecal('mat_tent_camp_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B5E47';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 18;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5E9D3';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.62);
    ctx2d.lineTo(w * 0.46, h * 0.28);
    ctx2d.lineTo(w * 0.60, h * 0.48);
    ctx2d.lineTo(w * 0.68, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 01', w * 0.5, h * 0.76, w * 0.62);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('tent_front_camp_badge', frontTransom, campBadgeMat, [0.42 * S, 0.42 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.008 * S,
    parent: animGroup
  });

  // 8. Structure Knob: Front Sun Canopy Awning, Tensioned Guy-Ropes, Ground Stakes, Hanging Lantern & Side Crate
  if (hasGuyRopesAndAwning) {
    const awningFrontZ = L.roofD * 0.5 + L.awningD;
    const awningW = L.doorW + 0.92 * S;
    const awningBackY = doorTopY + 0.34 * S;
    const awningFrontY = doorTopY + 0.14 * S;

    const awningCanopy = markNamedPart(makeMesh('tent_front_awning', makeRoundedBox(awningW, 0.065 * S, L.awningD + 0.20 * S, 0.02 * S, 2, 2.4), matFly));
    awningCanopy.position.set(0, (awningBackY + awningFrontY) * 0.5, L.roofD * 0.5 + L.awningD * 0.5 - 0.08 * S);
    awningCanopy.rotation.x = Math.atan2(awningBackY - awningFrontY, L.awningD);
    animGroup.add(awningCanopy);

    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.24 * S, 0.045 * S, 0.012 * S, 1, 2.5));
    const poleCapGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);

    // Twin front awning poles + front guy-ropes
    for (const sgn of [-1, 1]) {
      const px = sgn * (awningW * 0.5 - 0.09 * S);
      makeStrutBetween(`tent_awning_pole_${sgn > 0 ? 'l' : 'r'}`, [px, 0.01 * S, awningFrontZ - 0.05 * S], [px, awningFrontY + 0.02 * S, awningFrontZ - 0.05 * S], 0.036 * S, matWood, { parent: animGroup, embed: 0.015 * S });
      const cap = makeMesh(`tent_awning_cap_${sgn > 0 ? 'l' : 'r'}`, poleCapGeo, matBrass);
      cap.position.set(px, awningFrontY + 0.055 * S, awningFrontZ - 0.05 * S);
      animGroup.add(cap);

      const stakeX = px + sgn * 0.36 * S;
      const stakeZ = awningFrontZ + 0.44 * S;
      const fStake = makeMesh(`tent_front_stake_${sgn > 0 ? 'l' : 'r'}`, stakeGeo, matBrass);
      fStake.position.set(stakeX, 0.12 * S, stakeZ);
      fStake.rotation.set(-0.26, 0, sgn * 0.22);
      animGroup.add(fStake);
      makeStrutBetween(`tent_front_guyrope_${sgn > 0 ? 'l' : 'r'}`, [px, awningFrontY, awningFrontZ - 0.05 * S], [stakeX, 0.16 * S, stakeZ], 0.012 * S, matRope, { parent: animGroup, embed: 0.015 * S });
    }
    poleCapGeo.dispose();

    // 4 Side eaves guy-ropes & angled stakes
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const eaveX = sx * (L.roofW * 0.5 - 0.04 * S);
        const eaveZ = sz * (L.roofD * 0.5 - 0.12 * S);
        const eaveY = L.roofBaseY + evalFlaredRoofY(eaveX, eaveZ, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z');
        const stX = sx * (L.roofW * 0.5 + 0.52 * S);
        const stZ = sz * (L.roofD * 0.5 - 0.06 * S);
        const stake = makeMesh(`tent_side_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matBrass);
        stake.position.set(stX, 0.12 * S, stZ);
        stake.rotation.z = sx * 0.28;
        animGroup.add(stake);
        makeStrutBetween(`tent_side_guyrope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [eaveX, eaveY, eaveZ], [stX, 0.16 * S, stZ], 0.012 * S, matRope, { parent: animGroup, embed: 0.015 * S });
      }
    }
    stakeGeo.dispose();

    // Hero Asymmetry 1: Hanging Brass Camp Lantern on front-right awning pole
    const poleRX = -(awningW * 0.5 - 0.09 * S);
    const poleRZ = awningFrontZ - 0.05 * S;
    const hookY = awningFrontY - 0.22 * S;
    makeStrutBetween('tent_lantern_bracket', [poleRX, hookY, poleRZ], [poleRX - 0.22 * S, hookY + 0.05 * S, poleRZ + 0.14 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanX = poleRX - 0.20 * S;
    const lanZ = poleRZ + 0.12 * S;
    const lanTopY = hookY - 0.10 * S;
    makeStrutBetween('tent_lantern_chain', [lanX, hookY + 0.04 * S, lanZ], [lanX, lanTopY, lanZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanCap = markNamedPart(makeMesh('tent_camp_lantern_cap', makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.09 * S, 0.04 * S], [0.04 * S, 0.08 * S], [0, 0.09 * S]
    ], 12), matBrass));
    lanCap.position.set(lanX, lanTopY - 0.08 * S, lanZ);
    const lanCore = makeMesh('tent_camp_lantern_glass', new THREE.CylinderGeometry(0.068 * S, 0.062 * S, 0.15 * S, 10), matGlow, false);
    lanCore.position.set(lanX, lanTopY - 0.155 * S, lanZ);
    const lanBase = makeMesh('tent_camp_lantern_base', makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.018 * S, 1, 2.5), matBrass);
    lanBase.position.set(lanX, lanTopY - 0.245 * S, lanZ);
    animGroup.add(lanCap, lanCore, lanBase);

    // Hero Asymmetry 2: Wooden Camp Crate + Rolled Blanket tucked outside front-left
    const crateW = 0.56 * S;
    const crateH = 0.42 * S;
    const crateD = 0.44 * S;
    const crateX = L.tentW * 0.5 + crateW * 0.5 + 0.16 * S;
    const crateZ = L.tentD * 0.24;
    const sideCrate = markNamedPart(makeMesh('tent_side_supply_crate', makeRoundedBox(crateW, crateH, crateD, 0.025 * S, 2, 2.5), matWood));
    sideCrate.position.set(crateX, crateH * 0.5, crateZ);
    sideCrate.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(sideCrate);

    const bedroll = makeMesh('tent_crate_bedroll', new THREE.CylinderGeometry(0.11 * S, 0.11 * S, 0.48 * S, 12), matBlanket);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(crateX, crateH + 0.10 * S, crateZ);
    bedroll.rotation.y = sideCrate.rotation.y + 0.08;
    animGroup.add(bedroll);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.tarpH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.04 * S, L.tentD * 0.5 + 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, ridgePeakY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_camping_tent_main',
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