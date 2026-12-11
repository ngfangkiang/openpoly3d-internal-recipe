// Asset: giant_thimble | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'giant_thimble',
  name: 'Giant Thimble',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'thimble', 'sewing', 'giant', 'tailor', 'fairytale', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow thimble vault for buttons, spools, or craft pickups',
    top_stack: 'Top center of thimble crown or pincushion for stacking small props',
    slot_1: 'Side floor anchor beside thimble rim for companion crafting tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'sterling_silver', 'rose_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    thimbleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasSewingKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPincushionCrown: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Tailor Vault',
      values: { colorway: 'antique_brass', accentColor: '', thimbleHeight: 1.18, hasSewingKit: true, hasPincushionCrown: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Silver Thimble',
      values: { colorway: 'sterling_silver', accentColor: '', thimbleHeight: 0.90, hasSewingKit: false, hasPincushionCrown: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Rose Copper Atelier',
      values: { colorway: 'rose_copper', accentColor: '', thimbleHeight: 1.50, hasSewingKit: true, hasPincushionCrown: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Arcane Thimble',
      values: { colorway: 'sterling_silver', accentColor: '#00E5FF', thimbleHeight: 1.25, hasSewingKit: true, hasPincushionCrown: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pincushion Heirloom Thimble',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', thimbleHeight: 1.05, hasSewingKit: false, hasPincushionCrown: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_thread_spool',
    'tailor_shears_prop',
    'velvet_pincushion_stand',
    'antique_button_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'sterling_silver', 'rose_copper'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const thimbleHeight = clamp(options.thimbleHeight, 0.90, 1.50, 1.18);
  const hasSewingKit = options.hasSewingKit !== undefined ? Boolean(options.hasSewingKit) : true;
  const hasPincushionCrown = options.hasPincushionCrown !== undefined ? Boolean(options.hasPincushionCrown) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, thimbleHeight, hasSewingKit, hasPincushionCrown, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    antique_brass:   { metal: '#D4A24C', trim: '#6B4E2E', velvet: '#B83244', thread: '#D94E5A', wood: '#9C6B3F', gem: '#FF9E2C' },
    sterling_silver: { metal: '#B8C4D0', trim: '#4A5462', velvet: '#2E4C8A', thread: '#3B8C5A', wood: '#8C6239', gem: '#00E5FF' },
    rose_copper:     { metal: '#CC7E64', trim: '#5C3830', velvet: '#2D6E56', thread: '#E6B84C', wood: '#7D4E2D', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = thimbleHeight / 1.18;
  const rFoot = 0.44 * S;
  const rWaist = 0.38 * S;
  const rHinge = 0.32 * S;
  const lidHingeY = 0.76 * S;
  const lidH = 0.30 * S;
  const innerFloorY = 0.14 * S;
  const rSpool = 0.16 * S;
  const spoolH = 0.28 * S;
  const spoolX = -0.46 * S;
  const spoolZ = 0.46 * S;
  const rNeedle = 0.020 * S;
  const L = strictLayout({
    S, thimbleHeight, rFoot, rWaist, rHinge, lidHingeY, lidH, innerFloorY,
    rSpool, spoolH, spoolX, spoolZ, rNeedle, hasSewingKit, hasPincushionCrown
  });

  const evalWallR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.innerFloorY) / (L.lidHingeY - L.innerFloorY)));
    return L.rWaist + (L.rHinge - L.rWaist) * t;
  };

  const matMetal = makeMat('mat_thimble_metal', 'primary_surface', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_thimble_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matSteel = makeMat('mat_steel_needle', 'metal_hardware', {
    color: '#D2DEE8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_velvet_cloth', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matThread = makeMat('mat_silk_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.54, metalness: 0.06, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_spool_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matPearl = makeMat('mat_pearl_head', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.12
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_thimble_metal) matByName.mat_thimble_metal.color.set(p.metal);
    if (matByName.mat_thimble_trim) matByName.mat_thimble_trim.color.set(p.trim);
    if (matByName.mat_velvet_cloth) matByName.mat_velvet_cloth.color.set(p.velvet);
    if (matByName.mat_silk_thread) matByName.mat_silk_thread.color.set(p.thread);
    if (matByName.mat_spool_wood) matByName.mat_spool_wood.color.set(p.wood);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.45);
    }
  });

  const latheSegs = lodSeg(28, 18);

  const baseProfile = [
    [0, 0],
    [L.rFoot * 0.90, 0],
    [L.rFoot, 0.032 * S],
    [L.rFoot * 0.99, 0.075 * S],
    [L.rWaist * 1.04, 0.115 * S],
    [L.rWaist, L.innerFloorY],
    [evalWallR(0.36 * S), 0.36 * S],
    [evalWallR(0.58 * S), 0.58 * S],
    [L.rHinge, L.lidHingeY - 0.016 * S],
    [L.rHinge * 0.96, L.lidHingeY],
    [L.rHinge * 0.87, L.lidHingeY],
    [L.rHinge * 0.85, L.lidHingeY - 0.03 * S],
    [L.rWaist * 0.82, L.innerFloorY + 0.02 * S],
    [L.rWaist * 0.78, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const baseGeo = makeLatheProfile(baseProfile, latheSegs, null, 38);
  const baseMesh = markNamedPart(makeMesh('thimble_base_body', baseGeo, matMetal));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWaist * 0.98, 0.155 * S],
    [L.rWaist * 1.045, 0.168 * S],
    [L.rWaist * 1.055, 0.200 * S],
    [L.rWaist * 1.035, 0.232 * S],
    [L.rWaist * 0.97, 0.244 * S],
    [L.rWaist * 0.98, 0.155 * S]
  ], latheSegs, null, 35));
  const rimBand = markNamedPart(makeMesh('thimble_waist_band', rimBandGeo, matTrim));
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHinge * 0.97, L.lidHingeY - 0.056 * S],
    [L.rHinge * 1.04, L.lidHingeY - 0.044 * S],
    [L.rHinge * 1.04, L.lidHingeY - 0.016 * S],
    [L.rHinge * 0.97, L.lidHingeY - 0.008 * S],
    [L.rHinge * 0.97, L.lidHingeY - 0.056 * S]
  ], latheSegs, null, 35));
  const collarMesh = markNamedPart(makeMesh('thimble_rim_collar', collarGeo, matTrim));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const dimpleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.022 * S, 0.032 * S, 0.018 * S, 6)));
  const wallDimpleRows = [
    { y: 0.44 * S, count: 12, phase: 0 },
    { y: 0.58 * S, count: 12, phase: Math.PI / 12 }
  ];
  for (const [rIdx, row] of wallDimpleRows.entries()) {
    const rWall = evalWallR(row.y);
    for (let i = 0; i < row.count; i++) {
      const ang = (i / row.count) * Math.PI * 2 + row.phase;
      if (Math.abs(Math.sin(ang)) < 0.24 && Math.cos(ang) > 0.85) continue;
      if (Math.abs(Math.sin(ang)) < 0.24 && Math.cos(ang) < -0.85) continue;
      const dMesh = makeMesh(`thimble_dimple_w${rIdx}_${i}`, dimpleGeo, matTrim);
      dMesh.position.set(Math.sin(ang) * (rWall - 0.004 * S), row.y, Math.cos(ang) * (rWall - 0.004 * S));
      dMesh.lookAt(Math.sin(ang) * (rWall + 0.5 * S), row.y + 0.05 * S, Math.cos(ang) * (rWall + 0.5 * S));
      dMesh.rotateX(Math.PI / 2);
      animGroup.add(dMesh);
    }
  }

  const plaqueY = 0.29 * S;
  const plaqueZ = evalWallR(plaqueY) - 0.008 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.105 * S, 0.032 * S, 0.010 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('thimble_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, plaqueY, plaqueZ);
  plaqueMesh.rotation.x = -0.095;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_thimble_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ROYAL TAILOR', w * 0.5, h * 0.76, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22, transparent: false });
  mountSurfaceDecal('thimble_maker_emblem', plaqueMesh, matPlaqueDecal, [0.18 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.056 * S], [0.072 * S, 0.056 * S], [0.056 * S, -0.068 * S], [0, -0.096 * S], [-0.056 * S, -0.068 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('thimble_clasp_plate', claspPlateGeo, matTrim));
  claspPlate.position.set(0, L.lidHingeY - 0.048 * S, L.rHinge + 0.008 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const claspGem = markNamedPart(makeMesh('thimble_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.045 * S, L.rHinge + 0.028 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.16 * S, 10);
  const hingeBarrel = markNamedPart(makeMesh('thimble_rear_hinge_barrel', hingeBarrelGeo, matSteel));
  hingeBarrel.rotation.z = Math.PI / 2;
  hingeBarrel.position.set(0, L.lidHingeY, -L.rHinge - 0.012 * S);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hingeLeafLow = makeMesh('thimble_rear_hinge_leaf_low', hingeLeafGeo, matTrim);
  hingeLeafLow.position.set(0, L.lidHingeY - 0.055 * S, -L.rHinge - 0.004 * S);
  animGroup.add(hingeLeafLow);

  const velvetPadGeo = makeLatheProfile([
    [0, L.innerFloorY - 0.005 * S],
    [L.rWaist * 0.77, L.innerFloorY - 0.005 * S],
    [L.rWaist * 0.75, L.innerFloorY + 0.045 * S],
    [L.rWaist * 0.56, L.innerFloorY + 0.068 * S],
    [0, L.innerFloorY + 0.075 * S]
  ], lodSeg(20, 14), null, 30);
  const velvetPad = markNamedPart(makeMesh('thimble_interior_lining', velvetPadGeo, matVelvet));
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rHinge], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidDomeProfile = [
    [0, L.lidH - 0.042 * S],
    [L.rHinge * 0.45, L.lidH - 0.055 * S],
    [L.rHinge * 0.74, L.lidH * 0.52],
    [L.rHinge * 0.86, 0.02 * S],
    [L.rHinge * 0.90, 0],
    [L.rHinge * 1.01, 0],
    [L.rHinge * 1.02, 0.028 * S],
    [L.rHinge * 0.95, 0.11 * S],
    [L.rHinge * 0.78, 0.21 * S],
    [L.rHinge * 0.52, 0.275 * S],
    [L.rHinge * 0.24, 0.296 * S],
    [0, L.lidH]
  ];
  const lidDomeGeo = makeLatheProfile(lidDomeProfile, latheSegs, null, 38);
  const lidDome = markNamedPart(makeMesh('thimble_crown_lid', lidDomeGeo, matMetal));
  lidDome.position.set(0, 0, L.rHinge);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const hingeLeafTop = makeMesh('thimble_rear_hinge_leaf_top', hingeLeafGeo, matTrim);
  hingeLeafTop.position.set(0, 0.048 * S, -0.004 * S);
  lidOffset.add(hingeLeafTop);
  hingeLeafGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.088 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const lidHasp = makeMesh('thimble_lid_hasp', lidHaspGeo, matTrim);
  lidHasp.position.set(0, 0.008 * S, L.rHinge * 2.0 + 0.012 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const lidDimpleRing = [
    { r: L.rHinge * 0.93, y: 0.11 * S, tilt: 0.48, count: 10 },
    { r: L.rHinge * 0.72, y: 0.22 * S, tilt: 0.92, count: 8 }
  ];
  for (const [drIdx, ring] of lidDimpleRing.entries()) {
    for (let i = 0; i < ring.count; i++) {
      const ang = (i / ring.count) * Math.PI * 2 + drIdx * 0.3;
      const ld = makeMesh(`thimble_lid_dimple_${drIdx}_${i}`, dimpleGeo, matTrim);
      ld.position.set(Math.sin(ang) * ring.r, ring.y, L.rHinge + Math.cos(ang) * ring.r);
      ld.lookAt(Math.sin(ang) * (ring.r + 0.4 * S), ring.y + Math.tan(ring.tilt) * 0.4 * S, L.rHinge + Math.cos(ang) * (ring.r + 0.4 * S));
      ld.rotateX(Math.PI / 2);
      lidOffset.add(ld);
    }
  }
  dimpleGeo.dispose();

  let topSocketY = L.lidH;
  if (L.hasPincushionCrown) {
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHinge * 0.42, L.lidH - 0.036 * S],
      [L.rHinge * 0.56, L.lidH - 0.024 * S],
      [L.rHinge * 0.56, L.lidH + 0.008 * S],
      [L.rHinge * 0.44, L.lidH + 0.012 * S],
      [L.rHinge * 0.42, L.lidH - 0.036 * S]
    ], lodSeg(20, 14), null, 35));
    const bezel = markNamedPart(makeMesh('thimble_pincushion_bezel', bezelGeo, matTrim));
    bezel.position.set(0, 0, L.rHinge);
    lidOffset.add(bezel);
    bezelGeo.dispose();

    const cushionGeo = makeSmoothBlob(0.155 * S, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 4.0, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 11
    });
    const cushion = markNamedPart(makeMesh('thimble_pincushion_dome', cushionGeo, matVelvet));
    cushion.position.set(0, L.lidH + 0.048 * S, L.rHinge);
    lidOffset.add(cushion);
    cushionGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const pinSpecs = [
      { bx: -0.04 * S, bz: 0.02 * S, tx: -0.11 * S, ty: L.lidH + 0.22 * S, tz: 0.07 * S, mat: matPearl },
      { bx: 0.045 * S, bz: -0.02 * S, tx: 0.12 * S, ty: L.lidH + 0.24 * S, tz: -0.06 * S, mat: matGem },
      { bx: 0.01 * S, bz: 0.04 * S, tx: 0.03 * S, ty: L.lidH + 0.20 * S, tz: 0.12 * S, mat: matPearl }
    ];
    for (const [pIdx, pin] of pinSpecs.entries()) {
      makeStrutBetween(
        `thimble_pin_shaft_${pIdx + 1}`,
        [pin.bx, L.lidH + 0.04 * S, L.rHinge + pin.bz],
        [pin.tx, pin.ty, L.rHinge + pin.tz],
        [0.0055 * S, 0.0055 * S],
        matSteel,
        { embedA: 0.02 * S, embedB: 0.008 * S, radialSeg: 6, parent: lidOffset }
      );
      const pHead = makeMesh(`thimble_pin_head_${pIdx + 1}`, pinHeadGeo, pin.mat, false);
      pHead.position.set(pin.tx, pin.ty, L.rHinge + pin.tz);
      lidOffset.add(pHead);
    }
    pinHeadGeo.dispose();
    topSocketY = L.lidH + 0.155 * S;
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.lidH - 0.018 * S],
      [0.115 * S, L.lidH - 0.018 * S],
      [0.105 * S, L.lidH + 0.015 * S],
      [0.045 * S, L.lidH + 0.042 * S],
      [0.068 * S, L.lidH + 0.078 * S],
      [0.042 * S, L.lidH + 0.115 * S],
      [0, L.lidH + 0.132 * S]
    ], lodSeg(18, 12), null, 35));
    const finial = markNamedPart(makeMesh('thimble_crown_finial', finialGeo, matTrim));
    finial.position.set(0, 0, L.rHinge);
    lidOffset.add(finial);
    finialGeo.dispose();
    topSocketY = L.lidH + 0.132 * S;
  }

  let spoolGroup = null;
  if (L.hasSewingKit) {
    const btnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.072 * S, 0.012 * S], [0.068 * S, 0.024 * S],
      [0.048 * S, 0.020 * S], [0, 0.018 * S]
    ], 14, null, 35));
    const btnCoords = [
      [-0.085 * S, L.innerFloorY + 0.064 * S, 0.04 * S, 0.18, 0.4, 0.12],
      [0.078 * S, L.innerFloorY + 0.068 * S, -0.05 * S, -0.14, 1.1, -0.16],
      [0.012 * S, L.innerFloorY + 0.092 * S, 0.01 * S, 0.26, 0.7, 0.22]
    ];
    for (const [bIdx, [bx, by, bz, rx, ry, rz]] of btnCoords.entries()) {
      const btn = makeMesh(`thimble_interior_button_${bIdx + 1}`, btnGeo, bIdx === 1 ? matPearl : matMetal);
      btn.position.set(bx, by, bz);
      btn.rotation.set(rx, ry, rz);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    const vaultGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * S, 0)));
    const vaultGem = makeMesh('thimble_interior_gem', vaultGemGeo, matGem, false);
    vaultGem.position.set(-0.02 * S, L.innerFloorY + 0.115 * S, -0.075 * S);
    vaultGem.rotation.set(0.35, 0.6, 0.25);
    animGroup.add(vaultGem);
    vaultGemGeo.dispose();

    spoolGroup = makeGroup('companion_thread_spool');
    spoolGroup.position.set(L.spoolX, 0, L.spoolZ);
    animGroup.add(spoolGroup);

    const spoolCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.036 * S],
      [L.rSpool * 0.64, 0.046 * S],
      [L.rSpool * 0.64, L.spoolH - 0.046 * S],
      [L.rSpool, L.spoolH - 0.036 * S],
      [L.rSpool, L.spoolH],
      [0.038 * S, L.spoolH],
      [0.038 * S, L.spoolH - 0.03 * S],
      [0, L.spoolH - 0.03 * S]
    ], lodSeg(20, 14), null, 36);
    const spoolCore = markNamedPart(makeMesh('spool_wood_bobbin', spoolCoreGeo, matWood));
    spoolGroup.add(spoolCore);
    spoolCoreGeo.dispose();

    const threadWrapGeo = makeLatheProfile([
      [L.rSpool * 0.62, 0.042 * S],
      [L.rSpool * 0.88, 0.056 * S],
      [L.rSpool * 0.92, L.spoolH * 0.5],
      [L.rSpool * 0.88, L.spoolH - 0.056 * S],
      [L.rSpool * 0.62, L.spoolH - 0.042 * S],
      [L.rSpool * 0.62, 0.042 * S]
    ], lodSeg(20, 14), null, 30);
    const threadWrap = markNamedPart(makeMesh('spool_thread_wrap', threadWrapGeo, matThread));
    spoolGroup.add(threadWrap);
    threadWrapGeo.dispose();

    const needleTip = [0.60 * S, 0.012 * S, 0.20 * S];
    const needleEyeCenter = [0.29 * S, 0.86 * S, 0.14 * S];
    const needleGeo = makeTaperedTube(
      [needleTip, [0.46 * S, 0.42 * S, 0.17 * S], [0.33 * S, 0.74 * S, 0.15 * S], needleEyeCenter, [0.27 * S, 0.93 * S, 0.135 * S]],
      [0.004 * S, L.rNeedle, L.rNeedle * 1.15, L.rNeedle * 1.35, 0.008 * S],
      14, 10
    );
    const needleMesh = markNamedPart(makeMesh('giant_sewing_needle', needleGeo, matSteel));
    animGroup.add(needleMesh);
    needleGeo.dispose();

    const eyeRingGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
    const eyeRing = makeMesh('needle_eye_collar', eyeRingGeo, matTrim);
    eyeRing.position.set(needleEyeCenter[0], needleEyeCenter[1], needleEyeCenter[2]);
    eyeRing.rotation.set(0.15, 0.35, 0.35);
    animGroup.add(eyeRing);
    eyeRingGeo.dispose();

    const ribbonGeo = makeTaperedTube([
      needleEyeCenter,
      [0.44 * S, 0.66 * S, 0.24 * S],
      [0.52 * S, 0.26 * S, 0.34 * S],
      [0.36 * S, 0.025 * S, 0.48 * S],
      [0.02 * S, 0.022 * S, 0.56 * S],
      [L.spoolX + L.rSpool * 0.75, 0.09 * S, L.spoolZ + 0.04 * S]
    ], 0.016 * S, 24, 8, { profile: 'ribbon', aspect: 0.45 });
    const ribbonMesh = markNamedPart(makeMesh('flowing_silk_thread', ribbonGeo, matThread));
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topSocketY, L.rHinge], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.58 * S, 0, -0.32 * S], [0, -0.5, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_thimble_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (spoolGroup) {
    addAutoCollider(spoolGroup, {
      name: 'col_thread_spool',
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