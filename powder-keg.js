// Asset: powder_keg | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'powder_keg',
  name: 'Powder Keg',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_explosive', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['powder_keg', 'barrel', 'explosive', 'hazard', 'pirate', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of keg head for stacking small props, lanterns, or pickups',
    fuse_tip: 'Tip of the braided ignition fuse for spark or flame VFX attachment',
    slot_1: 'Side mounting point on the upper belly band for detonator tags or satchel charges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_pirate',
      options: ['crimson_pirate', 'iron_foundry', 'hazard_depot']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.65,
      max: 1.05,
      step: 0.05
    },
    hasSideBundle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'boolean',
      group: 'state',
      default: false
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
      label: 'Crimson Pirate Keg',
      values: { colorway: 'crimson_pirate', accentColor: '', kegHeight: 0.85, hasSideBundle: true, triggered: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Foundry Keg',
      values: { colorway: 'iron_foundry', accentColor: '', kegHeight: 0.65, hasSideBundle: false, triggered: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Siege Powder Keg',
      values: { colorway: 'hazard_depot', accentColor: '', kegHeight: 1.05, hasSideBundle: true, triggered: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Fuse Night Keg',
      values: { colorway: 'crimson_pirate', accentColor: '#FF9E2C', kegHeight: 0.90, hasSideBundle: true, triggered: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Hazard Depot Keg',
      values: { colorway: 'hazard_depot', accentColor: '#FF3B6B', kegHeight: 0.75, hasSideBundle: false, triggered: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dynamite_crate',
    'plunger_detonator_box',
    'iron_cannonball_stack',
    'brass_flint_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pirate', 'iron_foundry', 'hazard_depot'], 'crimson_pirate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegHeight = clamp(options.kegHeight, 0.65, 1.05, 0.85);
  const hasSideBundle = options.hasSideBundle !== undefined ? Boolean(options.hasSideBundle) : true;
  const triggered = Boolean(options.triggered);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegHeight, hasSideBundle, triggered, nightMode, scale: scaleVal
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
    crimson_pirate: { wood: '#9E3338', woodDark: '#6A2327', iron: '#3A414A', brass: '#D4A24C', rope: '#C9AD7E', charge: '#C93B4B', ember: '#FF9E2C' },
    iron_foundry:   { wood: '#6E4726', woodDark: '#4D3018', iron: '#343B44', brass: '#B89452', rope: '#B8A07A', charge: '#A8383B', ember: '#FF6B2B' },
    hazard_depot:   { wood: '#D49A2A', woodDark: '#8F641B', iron: '#2E333B', brass: '#C8B26E', rope: '#D1BC94', charge: '#D94336', ember: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pirate;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const kegH = kegHeight * S;
  const rRim = 0.245 * S;
  const rBelly = 0.308 * S;
  const chimeInset = 0.036 * S;
  const topHeadY = kegH - chimeInset;
  const hoopThick = 0.015 * S;
  const hoopH = 0.048 * S;
  const hatchW = 0.145 * S;
  const hatchD = 0.135 * S;
  const hatchH = 0.022 * S;
  const hatchHingeY = topHeadY + 0.028 * S;
  const hatchHingeZ = -hatchD * 0.5;
  const rStick = 0.027 * S;
  const stickLen = 0.23 * S;
  const bundleOuterR = rStick * 2.25;
  const bundleDist = rBelly + hoopThick + bundleOuterR + 0.038 * S;
  const bundleAngle = 0.62;
  const bundleX = Math.sin(bundleAngle) * bundleDist;
  const bundleZ = Math.cos(bundleAngle) * bundleDist;
  const coilDist = rBelly + hoopThick + 0.095 * S;
  const coilX = -Math.sin(0.75) * coilDist;
  const coilZ = -Math.cos(0.75) * coilDist;

  const L = strictLayout({
    S, kegH, rRim, rBelly, chimeInset, topHeadY, hoopThick, hoopH,
    hatchW, hatchD, hatchH, hatchHingeY, hatchHingeZ,
    rStick, stickLen, bundleOuterR, bundleX, bundleZ, coilX, coilZ
  });

  const evalKegR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.kegH));
    return L.rRim + (L.rBelly - L.rRim) * Math.sin(t * Math.PI);
  };

  const dayEmberIntensity = triggered ? 1.45 : 0.16;
  const nightEmberIntensity = triggered ? 1.85 : 1.15;

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_keg_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_keg_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matCharge = makeMat('mat_keg_charge', 'primary_surface', {
    color: pal.charge, roughness: 0.50, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_keg_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? nightEmberIntensity : dayEmberIntensity,
    dayEmissive: emberHex, dayEmissiveIntensity: dayEmberIntensity,
    nightEmissive: emberHex, nightEmissiveIntensity: nightEmberIntensity,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pirate;
    const eHex = rHex(applied.accentColor, p.ember);
    const isTrig = Boolean(applied.triggered);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_wood_dark) matByName.mat_keg_wood_dark.color.set(p.woodDark);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_rope) matByName.mat_keg_rope.color.set(p.rope);
    if (matByName.mat_keg_charge) matByName.mat_keg_charge.color.set(p.charge);
    if (matByName.mat_keg_ember) {
      matByName.mat_keg_ember.color.set(eHex);
      setDayEmissive(matByName.mat_keg_ember, eHex, isTrig ? 1.45 : 0.16);
      setNightEmissive(matByName.mat_keg_ember, eHex, isTrig ? 1.85 : 1.15);
    }
  });

  // 1. Primary Coopered Barrel Hull (Watertight Lathe Profile with Recessed Top & Bottom Heads)
  const hullPairs = [
    [0, 0.018 * S],
    [L.rRim - 0.032 * S, 0.018 * S],
    [L.rRim - 0.024 * S, 0],
    [L.rRim - 0.004 * S, 0]
  ];
  const bellySteps = 10;
  for (let i = 0; i <= bellySteps; i++) {
    const t = i / bellySteps;
    const y = t * L.kegH;
    hullPairs.push([evalKegR(y), y]);
  }
  hullPairs.push(
    [L.rRim - 0.006 * S, L.kegH],
    [L.rRim - 0.028 * S, L.kegH],
    [L.rRim - 0.034 * S, L.topHeadY],
    [0, L.topHeadY]
  );
  const hullGeo = makeLatheProfile(hullPairs, 24);
  const kegBody = markNamedPart(makeMesh('keg_body', hullGeo, matWood));
  animGroup.add(kegBody);
  hullGeo.dispose();

  // Recessed Coopered Top Plank Head (stepped cleanly above hull floor for zero Z-fighting)
  const topDiskGeo = makeLatheProfile([
    [0, 0],
    [L.rRim - 0.036 * S, 0],
    [L.rRim - 0.038 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 20);
  const topDisk = markNamedPart(makeMesh('keg_top_head', topDiskGeo, matWoodDark));
  topDisk.position.set(0, L.topHeadY + 0.002 * S, 0);
  animGroup.add(topDisk);
  topDiskGeo.dispose();

  // Subtle Stave Joinery Battens on Top Head (top-down craft detail)
  const battenGeo = makeRoundedBox(L.rRim * 1.48, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const [idx, bz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const batten = makeMesh(`keg_top_batten_${idx}`, battenGeo, matWood);
    batten.position.set(0, L.topHeadY + 0.014 * S, bz);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  // 2. Four Forged Iron Hoops + Asymmetric Overlap Clasps + 1.5x Domed Brass Rivets
  const hoopFracs = [0.09, 0.30, 0.70, 0.91];
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.hoopH + 0.010 * S, 0.022 * S, 0.006 * S, 1, 2.6));

  hoopFracs.forEach((f, hIdx) => {
    const yC = f * L.kegH;
    const yBot = yC - L.hoopH * 0.5;
    const yTop = yC + L.hoopH * 0.5;
    const rBot = evalKegR(yBot);
    const rTop = evalKegR(yTop);
    const hGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBot - 0.006 * S, yBot],
      [rBot + L.hoopThick, yBot + 0.005 * S],
      [rTop + L.hoopThick, yTop - 0.005 * S],
      [rTop - 0.006 * S, yTop],
      [rBot - 0.006 * S, yBot]
    ], 24));
    const hoopMesh = markNamedPart(makeMesh(`keg_hoop_${hIdx + 1}`, hGeo, matIron));
    animGroup.add(hoopMesh);
    hGeo.dispose();

    const rMid = evalKegR(yC) + L.hoopThick;
    const claspAng = Math.PI + (hIdx % 2 === 0 ? 0.36 : -0.36);
    const clasp = makeMesh(`keg_hoop_clasp_${hIdx + 1}`, claspGeo, matIron);
    clasp.position.set(Math.sin(claspAng) * (rMid + 0.003 * S), yC, Math.cos(claspAng) * (rMid + 0.003 * S));
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);

    const rivetCount = 6;
    for (let r = 0; r < rivetCount; r++) {
      const ang = (r / rivetCount) * Math.PI * 2 + (hIdx % 2) * 0.26;
      const riv = makeMesh(`keg_rivet_${hIdx + 1}_${r + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(ang) * (rMid + 0.004 * S), yC, Math.cos(ang) * (rMid + 0.004 * S));
      animGroup.add(riv);
    }
  });
  rivetGeo.dispose();
  claspGeo.dispose();

  // 3. Front Hazard Medallion (+Z) & Rear Inspection Stencil Plate (-Z)
  const rBellyMid = evalKegR(L.kegH * 0.5);
  const medalDiskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.098 * S, 0.014 * S],
    [0.088 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 20));
  const frontMedal = markNamedPart(makeMesh('keg_front_medallion', medalDiskGeo, matBrass));
  frontMedal.rotation.x = Math.PI * 0.5;
  frontMedal.position.set(0, L.kegH * 0.50, rBellyMid - 0.006 * S);
  animGroup.add(frontMedal);
  medalDiskGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_keg_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized bomb icon
    ctx2d.fillStyle = '#F4EFE6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.55, w * 0.19, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.44, h * 0.30, w * 0.12, h * 0.10);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.30);
    ctx2d.quadraticCurveTo(w * 0.58, h * 0.18, w * 0.68, h * 0.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.70, h * 0.22, 12, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POWDER', w * 0.5, h * 0.84, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('keg_hazard_badge', frontMedal, matHazardDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Inspection Plate (-Z) for back_34 visual richness
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('keg_rear_plate', rearPlateGeo, matWoodDark));
  rearPlate.position.set(0, L.kegH * 0.50, -(rBellyMid - 0.004 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_keg_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT #04 - DRY', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('KEEP AWAY FROM FIRE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.08 });

  mountSurfaceDecal('keg_rear_stencil_decal', rearPlate, matRearDecal, [0.165 * S, 0.078 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Side Forged Carry Handles (±X)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.058 * S, 0.007 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const brk = markNamedPart(makeMesh(`keg_handle_bracket_${tag}`, bracketGeo, matIron));
    brk.position.set(sx * (rBellyMid - 0.004 * S), L.kegH * 0.50, 0);
    animGroup.add(brk);

    const ring = makeMesh(`keg_handle_ring_${tag}`, ringGeo, matBrass);
    ring.position.set(sx * (rBellyMid + 0.016 * S), L.kegH * 0.47, 0);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.28;
    animGroup.add(ring);
  }
  bracketGeo.dispose();
  ringGeo.dispose();

  // 5. Top Priming Well, Zeroed Hinged Brass Hatch (`lid_pivot`), Cork Bung & Braided Fuse
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.024 * S, 0.032 * S, L.hatchD + 0.024 * S, 0.008 * S, 1, 2.6));
  const primingCollar = markNamedPart(makeMesh('keg_priming_collar', collarGeo, matIron));
  primingCollar.position.set(0, L.topHeadY + 0.016 * S, 0);
  animGroup.add(primingCollar);
  collarGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const primingCore = markNamedPart(makeMesh('keg_priming_core', coreGeo, matEmber, false));
  primingCore.position.set(0, L.topHeadY + 0.026 * S, 0);
  primingCore.scale.set(1.25, 0.45, 1.25);
  animGroup.add(primingCore);
  coreGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: triggered ? 0.85 : 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [triggered ? -1.45 : 0, 0, 0] });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, L.hatchD, 0.008 * S, 1, 2.5));
  const hatchMesh = markNamedPart(makeMesh('keg_priming_hatch', hatchGeo, matBrass));
  hatchMesh.position.set(0, L.hatchH * 0.5, L.hatchD * 0.5);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.028 * S, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [kIdx, kx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const knuckle = makeMesh(`keg_hatch_hinge_${kIdx}`, knuckleGeo, matIron);
    knuckle.position.set(kx, 0.006 * S, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  const pullRing = makeMesh('keg_hatch_pull', pullRingGeo, matIron);
  pullRing.rotation.x = Math.PI * 0.32;
  pullRing.position.set(0, L.hatchH + 0.010 * S, L.hatchD * 0.78);
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  // Auxiliary Top Cork Bung (asymmetric back-left on top head, clear of hatch arc)
  const bungGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.034 * S, 0.034 * S],
    [0.026 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 14);
  const topBung = markNamedPart(makeMesh('keg_top_bung', bungGeo, matRope));
  topBung.position.set(-0.115 * S, L.topHeadY + 0.004 * S, -0.072 * S);
  topBung.rotation.z = 0.06;
  animGroup.add(topBung);
  bungGeo.dispose();

  // Brass Fuse Grommet + Braided S-Curve Ignition Fuse + Faceted Ember Tip (clear of hatch arc)
  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.018 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14));
  const fuseBaseX = 0.112 * S;
  const fuseBaseZ = 0.078 * S;
  const fuseGrommet = markNamedPart(makeMesh('keg_fuse_grommet', grommetGeo, matBrass));
  fuseGrommet.position.set(fuseBaseX, L.topHeadY + 0.004 * S, fuseBaseZ);
  animGroup.add(fuseGrommet);
  grommetGeo.dispose();

  const fusePoints = [
    [fuseBaseX, L.topHeadY + 0.012 * S, fuseBaseZ],
    [fuseBaseX + 0.018 * S, L.topHeadY + 0.085 * S, fuseBaseZ + 0.022 * S],
    [fuseBaseX + 0.068 * S, L.topHeadY + 0.145 * S, fuseBaseZ + 0.052 * S],
    [fuseBaseX + 0.112 * S, L.topHeadY + 0.128 * S, fuseBaseZ + 0.095 * S],
    [fuseBaseX + 0.128 * S, L.topHeadY + 0.088 * S, fuseBaseZ + 0.122 * S]
  ];
  const fuseGeo = makeTaperedTube(fusePoints, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 18, 8);
  const fuseMesh = markNamedPart(makeMesh('keg_ignition_fuse', fuseGeo, matRope));
  animGroup.add(fuseMesh);
  fuseGeo.dispose();

  const fuseTipPos = fusePoints[fusePoints.length - 1];
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry((triggered ? 0.026 : 0.016) * S, 0)));
  const emberMesh = markNamedPart(makeMesh('keg_fuse_ember', emberGeo, matEmber, false));
  emberMesh.position.set(fuseTipPos[0], fuseTipPos[1], fuseTipPos[2]);
  emberMesh.rotation.set(0.4, 0.7, 0.25);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // 6. Optional Side Powder-Stick Bundle & Spare Fuse Coil (Sum-of-Radii Spaced, Zero Floor-Lift)
  let sideBundleGroup = null;
  if (hasSideBundle) {
    sideBundleGroup = makeGroup('keg_side_bundle');
    sideBundleGroup.position.set(L.bundleX, 0, L.bundleZ);
    sideBundleGroup.rotation.y = -0.42;
    animGroup.add(sideBundleGroup);

    const stickGeo = makeLatheProfile([
      [0, -L.stickLen * 0.5],
      [L.rStick, -L.stickLen * 0.5],
      [L.rStick, L.stickLen * 0.5],
      [0, L.stickLen * 0.5]
    ], 12);
    stickGeo.rotateX(Math.PI * 0.5);

    const stickGap = L.rStick * 2 + 0.002 * S;
    const stickCoords = [
      [-stickGap * 0.5, L.rStick],
      [stickGap * 0.5, L.rStick],
      [0, L.rStick + L.rStick * Math.sqrt(3) + 0.001 * S]
    ];
    stickCoords.forEach(([sx, sy], idx) => {
      const stick = makeMesh(`powder_stick_${idx + 1}`, stickGeo, matCharge);
      stick.position.set(sx, sy, 0);
      sideBundleGroup.add(stick);
    });
    stickGeo.dispose();

    // Two perimeter binding straps around the 3-stick pyramid
    const strapPts = [
      [-stickGap * 0.5 - L.rStick - 0.003 * S, L.rStick, 0],
      [-stickGap * 0.5, 0.003 * S, 0],
      [stickGap * 0.5, 0.003 * S, 0],
      [stickGap * 0.5 + L.rStick + 0.003 * S, L.rStick, 0],
      [L.rStick + 0.002 * S, L.rStick + L.rStick * Math.sqrt(3) + 0.004 * S, 0],
      [0, L.rStick * 2 + L.rStick * Math.sqrt(3) + 0.004 * S, 0],
      [-(L.rStick + 0.002 * S), L.rStick + L.rStick * Math.sqrt(3) + 0.004 * S, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 20, 6, { closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] });
    for (const [sIdx, sz] of [[1, -L.stickLen * 0.28], [2, L.stickLen * 0.28]]) {
      const strap = makeMesh(`powder_bundle_strap_${sIdx}`, strapGeo, matIron);
      strap.position.set(0, 0, sz);
      sideBundleGroup.add(strap);
    }
    strapGeo.dispose();

    // Mini fuse pigtail on bundle front
    const miniFuseGeo = makeTaperedTube([
      [0, L.rStick * 2.2, L.stickLen * 0.48],
      [0.015 * S, L.rStick * 2.6, L.stickLen * 0.64],
      [0.032 * S, L.rStick * 2.2, L.stickLen * 0.72]
    ], 0.006 * S, 10, 6);
    const miniFuse = makeMesh('powder_bundle_fuse', miniFuseGeo, matRope);
    sideBundleGroup.add(miniFuse);
    miniFuseGeo.dispose();

    // Rear-left spare coiled fuse + wooden chock wedge resting flat on y = 0
    const coilGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 18);
    coilGeo.rotateX(Math.PI * 0.5);
    for (let c = 0; c < 2; c++) {
      const coil = makeMesh(`keg_spare_fuse_coil_${c + 1}`, coilGeo, matRope);
      coil.position.set(L.coilX + (rand() - 0.5) * 0.008 * S, 0.014 * S + c * 0.024 * S, L.coilZ);
      sideBundleGroup.parent.add(coil);
    }
    coilGeo.dispose();

    const chockGeo = makeBeveledExtrude(
      [[-0.048 * S, 0], [0.048 * S, 0], [0.032 * S, 0.038 * S], [-0.048 * S, 0.012 * S]],
      0.042 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const chock = markNamedPart(makeMesh('keg_base_chock', chockGeo, matWoodDark));
    chock.position.set(-L.rRim * 0.92, 0, L.rRim * 0.68);
    chock.rotation.y = 0.62;
    animGroup.add(chock);
    chockGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.hatchH + 0.004 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('fuse_tip', animGroup, [fuseTipPos[0], fuseTipPos[1], fuseTipPos[2]], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.kegH * 0.70, evalKegR(L.kegH * 0.70) + L.hoopThick + 0.005 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(kegBody, {
    name: 'col_powder_keg_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sideBundleGroup) {
    addAutoCollider(sideBundleGroup, {
      name: 'col_powder_keg_bundle',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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