// Asset: plastic_resin_pellets | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Polymer resin pellet storage hopper with hinged hollow lid, sight-glass, sampling scoop & optional bulk sack.
// Rig: hinge_mechanism (lid_pivot, zeroed rest pose) | Align: bottom-only | Forward: +Z

export const meta = {
  id: 'plastic_resin_pellets',
  name: 'Plastic Resin Pellets',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['crafting', 'resource', 'plastic', 'resin', 'pellets', 'industrial', 'polymer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside resin bin cavity above pellet mound for scoops or material pickups',
    top_stack: 'Top center of hinged lid for stacking crates, trays, or inspection tools',
    slot_1: 'Adjacent floor staging point beside bin for companion sacks or sample jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'virgin_hdpe',
      options: ['virgin_hdpe', 'cobalt_abs', 'recycled_pet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasBulkSack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Virgin HDPE Resin Bin',
      values: { colorway: 'virgin_hdpe', accentColor: '', binWidth: 0.86, hasBulkSack: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Compact Bin',
      values: { colorway: 'cobalt_abs', accentColor: '', binWidth: 0.68, hasBulkSack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Recycled PET Lot',
      values: { colorway: 'recycled_pet', accentColor: '', binWidth: 1.12, hasBulkSack: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Dryer Bin',
      values: { colorway: 'cobalt_abs', accentColor: '#00E5FF', binWidth: 0.92, hasBulkSack: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Hopper',
      values: { colorway: 'recycled_pet', accentColor: '#FF9E2C', binWidth: 1.04, hasBulkSack: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'aluminum_ingot_pallet',
    'industrial_spool_copper_wire',
    'chemical_resin_drum',
    'electronic_component_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['virgin_hdpe', 'cobalt_abs', 'recycled_pet'], 'virgin_hdpe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.68, 1.12, 0.86);
  const hasBulkSack = options.hasBulkSack !== undefined ? Boolean(options.hasBulkSack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasBulkSack, openAmount, nightMode, scale: scaleVal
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
    virgin_hdpe: {
      bin: '#486581',
      trim: '#2F3842',
      pelletMain: '#EEF5FB',
      pelletAccent: '#7CC6FE',
      sack: '#D9CBB5',
      strap: '#D4A24C',
      led: '#00E5FF',
      code: 'HDPE-02',
      grade: 'VIRGIN POLYMER'
    },
    cobalt_abs: {
      bin: '#3B4856',
      trim: '#242B33',
      pelletMain: '#2F6FD6',
      pelletAccent: '#8FD3F4',
      sack: '#C7CFD9',
      strap: '#E07A2E',
      led: '#FF9E2C',
      code: 'ABS-07',
      grade: 'MOLDING GRADE'
    },
    recycled_pet: {
      bin: '#3B6E5C',
      trim: '#2A363B',
      pelletMain: '#6BD49A',
      pelletAccent: '#F2C14E',
      sack: '#D8C39E',
      strap: '#3B8C5A',
      led: '#4DFF88',
      code: 'rPET-01',
      grade: 'RECYCLED FLAKE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.virgin_hdpe;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = binWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.58 * S;
  const footH = 0.056 * S;
  const wallThick = 0.048 * S;
  const lidH = 0.11 * S;
  const archH = 0.085 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.28;
  const rPellet = 0.022 * S;
  const rSack = 0.185 * S;
  const sackH = 0.45 * S;
  const sackX = -(baseW * 0.5 + rSack + 0.056 * S);
  const sackZ = 0.03 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, rPellet, rSack, sackH, sackX, sackZ
  });

  const matBin = makeMat('mat_resin_bin', 'primary_surface', {
    color: pal.bin,
    roughness: 0.56,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_resin_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.76,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_resin_metal', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPelletMain = makeMat('mat_resin_pellet_main', 'primary_surface', {
    color: pal.pelletMain,
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12
  });
  const matPelletAccent = makeMat('mat_resin_pellet_accent', 'secondary_trim', {
    color: pal.pelletAccent,
    roughness: 0.16,
    metalness: 0.06,
    clearcoat: 0.60,
    clearcoatRoughness: 0.14
  });
  const matSack = makeMat('mat_resin_sack', 'cloth_accent', {
    color: pal.sack,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matStrap = makeMat('mat_resin_strap', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.64,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_resin_glass', 'glass_clear', {
    color: '#D6F0FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_resin_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.virgin_hdpe;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_resin_bin) matByName.mat_resin_bin.color.set(p.bin);
    if (matByName.mat_resin_trim) matByName.mat_resin_trim.color.set(p.trim);
    if (matByName.mat_resin_pellet_main) matByName.mat_resin_pellet_main.color.set(p.pelletMain);
    if (matByName.mat_resin_pellet_accent) matByName.mat_resin_pellet_accent.color.set(p.pelletAccent);
    if (matByName.mat_resin_sack) matByName.mat_resin_sack.color.set(p.sack);
    if (matByName.mat_resin_strap) matByName.mat_resin_strap.color.set(p.strap);
    if (matByName.mat_resin_led) {
      matByName.mat_resin_led.color.set(lHex);
      setDayEmissive(matByName.mat_resin_led, lHex, 0.22);
      setNightEmissive(matByName.mat_resin_led, lHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.72, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('resin_bin_base', baseGeo, matBin));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, L.baseD - 0.02 * S, 0.012 * S, 1, 2.5));
  for (const [idx, sx] of [[-1, -1], [1, 1]]) {
    const skid = makeMesh(`bin_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
    skid.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.footH * 0.42, 0.08 * S, 0.008 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`bin_cross_rail_${sz > 0 ? 'f' : 'b'}`, crossRailGeo, matTrim);
    rail.position.set(0, L.footH * 0.78, sz * (L.baseD * 0.5 - 0.065 * S));
    animGroup.add(rail);
  }
  crossRailGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.056 * S, 0.011 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`bin_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`bin_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [[0, 0.025 * S, -0.095 * S], [0.028 * S, 0.025 * S, -0.085 * S], [0.028 * S, 0.025 * S, 0.085 * S], [0, 0.025 * S, 0.095 * S]],
    0.011 * S, 12, 8
  );
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.072 * S, 0.24 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`bin_handle_plate_${tag}`, handlePlateGeo, matTrim);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.62, 0);
    animGroup.add(plate);

    const bar = makeMesh(`bin_handle_${tag}`, handleBarGeo, matMetal);
    bar.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.60, 0);
    bar.rotation.y = sx > 0 ? 0 : Math.PI;
    animGroup.add(bar);
  }
  handleBarGeo.dispose();
  handlePlateGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [rIdx, ry] of [[1, L.footH + L.baseH * 0.34], [2, L.footH + L.baseH * 0.68]]) {
    const rib = makeMesh(`bin_rear_rib_${rIdx}`, rearRibGeo, matTrim);
    rib.position.set(0, ry, -L.baseD * 0.5 - 0.007 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.030 * S, 0.007 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`bin_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hinge.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const sightFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.088 * S, 0.24 * S, 0.022 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }));
  const sightFrame = markNamedPart(makeMesh('bin_sight_frame', sightFrameGeo, matTrim));
  sightFrame.position.set(L.baseW * 0.26, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const sightFillGeo = makeRoundedBox(0.052 * S, 0.175 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const sightFill = makeMesh('bin_sight_fill', sightFillGeo, matPelletMain);
  sightFill.position.set(L.baseW * 0.26, L.footH + L.baseH * 0.45, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(sightFill);
  sightFillGeo.dispose();

  const sightGlassGeo = makeRoundedBox(0.056 * S, 0.205 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const sightGlass = makeMesh('bin_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(L.baseW * 0.26, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const gaugePodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.054 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const gaugePod = markNamedPart(makeMesh('moisture_gauge_pod', gaugePodGeo, matTrim));
  gaugePod.position.set(-L.baseW * 0.29, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(gaugePod);
  gaugePodGeo.dispose();

  const ledGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('moisture_status_led', ledGeo, matLed, false));
  ledMesh.position.set(-L.baseW * 0.29, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_resin_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#24303C';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.strokeStyle = '#24303C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(pal.code, 22, 40, 220);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w - 132, 12, 112, 34);
    ctx2d.fillStyle = '#1B222A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('25 KG', w - 76, 36, 100);
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RESIN PELLETS', 22, 112, w - 140);
    ctx2d.fillStyle = '#4A5B6E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(pal.grade, 22, 148, w - 140);
    ctx2d.strokeStyle = '#2E7D32';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w - 66, 86);
    ctx2d.lineTo(w - 30, 148);
    ctx2d.lineTo(w - 102, 148);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2A38';
    for (let bi = 0; bi < 18; bi++) {
      const bw = bi % 3 === 0 ? 8 : 4;
      ctx2d.fillRect(22 + bi * 16, 178, bw, 46);
    }
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('resin_front_label', baseMesh, matSpecDecal, [L.baseW * 0.42, 0.175 * S], {
    face: '+z',
    offsetUV: [-L.baseW * 0.11, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const moundGeo = makeSmoothBlob(L.baseW * 0.29, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.6, scaleX: 1.32, scaleY: 0.44, scaleZ: 0.80, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('resin_pellet_mound', moundGeo, matPelletMain));
  moundMesh.position.set(0, L.footH + L.baseH * 0.72, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const pelletProfile = [
    [0, -L.rPellet * 0.62],
    [L.rPellet * 0.68, -L.rPellet * 0.60],
    [L.rPellet * 0.98, -L.rPellet * 0.25],
    [L.rPellet * 0.98, L.rPellet * 0.25],
    [L.rPellet * 0.68, L.rPellet * 0.60],
    [0, L.rPellet * 0.62]
  ];
  const pelletGeo = makeLatheProfile(pelletProfile, 8);

  const binPelletCoords = [
    [-0.24, 0.015, -0.10], [-0.14, 0.032, -0.12], [-0.03, 0.038, -0.09], [0.09, 0.034, -0.11], [0.21, 0.018, -0.08],
    [-0.26, 0.012, 0.01], [-0.16, 0.036, 0.00], [-0.05, 0.046, -0.01], [0.06, 0.044, 0.02], [0.18, 0.030, 0.01], [0.26, 0.014, 0.03],
    [-0.22, 0.016, 0.11], [-0.11, 0.034, 0.10], [0.00, 0.040, 0.12], [0.12, 0.032, 0.11], [0.22, 0.016, 0.10],
    [-0.08, 0.048, -0.05], [0.02, 0.050, 0.04], [-0.18, 0.026, -0.05], [0.15, 0.028, -0.04], [-0.02, 0.044, 0.06], [0.08, 0.038, -0.05]
  ];
  for (let pi = 0; pi < binPelletCoords.length; pi++) {
    const [px, py, pz] = binPelletCoords[pi];
    const pMat = pi % 4 === 1 ? matPelletAccent : matPelletMain;
    const pMesh = makeMesh(`resin_pellet_${pi + 1}`, pelletGeo, pMat);
    pMesh.position.set(px * L.baseW, L.lidHingeY - 0.026 * S + py * S, pz * L.baseD * 1.45);
    pMesh.rotation.set((rand() - 0.5) * 1.2, rand() * Math.PI * 2, (rand() - 0.5) * 1.2);
    animGroup.add(pMesh);
  }

  const scoopGroup = markNamedPart(makeOffsetGroup(animGroup, 'resin_scoop_assembly', {
    rot: [-0.22, -0.45, 0.14],
    pos: [L.baseW * 0.14, L.lidHingeY + 0.008 * S, 0.04 * S]
  }));
  const scoopBowlGeo = makeRecessedPanel(0.095 * S, 0.046 * S, 0.135 * S, 0.010 * S, 0.036 * S, 0.006 * S, { upAxis: '+y' });
  const scoopBowl = makeMesh('resin_scoop_bowl', scoopBowlGeo, matMetal);
  scoopGroup.add(scoopBowl);
  scoopBowlGeo.dispose();

  const scoopHandleGeo = makeTaperedTube([[0, 0.010 * S, 0.062 * S], [0, 0.024 * S, 0.155 * S]], [0.013 * S, 0.016 * S], 8, 8);
  const scoopHandle = makeMesh('resin_scoop_handle', scoopHandleGeo, matTrim);
  scoopGroup.add(scoopHandle);
  scoopHandleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('resin_bin_lid', lidGeo, matBin));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.062 * S, 0.060 * S, L.lidH + 0.014 * S, L.baseD + 0.018 * S, L.baseD * 0.96 + 0.018 * S, L.archH + 0.012 * S, {
    hollow: true,
    wallThickness: 0.024 * S
  }));
  for (const [rIdx, rx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const rib = makeMesh(`lid_rib_${rIdx}`, lidRibGeo, matTrim);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const lidHandleGeo = makeTaperedTube(
    [[-0.085 * S, 0, 0], [-0.075 * S, 0.032 * S, 0], [0.075 * S, 0.032 * S, 0], [0.085 * S, 0, 0]],
    0.011 * S, 12, 8
  );
  const lidHandle = makeMesh('lid_top_handle', lidHandleGeo, matMetal);
  lidHandle.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.076 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
    clasp.position.set(sx * L.baseW * 0.14, 0.002 * S, L.baseD + 0.012 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_resin_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KEEP DRY · SEAL LID', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('lid_top_warning_decal', lidMesh, matLidDecal, [L.baseW * 0.34, 0.095 * S], {
    face: '+y',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  let sackMesh = null;
  if (hasBulkSack) {
    const sackProfile = [
      [0, 0],
      [L.rSack * 0.88, 0.008 * S],
      [L.rSack * 1.02, L.sackH * 0.24],
      [L.rSack * 0.96, L.sackH * 0.56],
      [L.rSack * 0.72, L.sackH * 0.82],
      [L.rSack * 0.82, L.sackH * 0.96],
      [L.rSack * 0.66, L.sackH],
      [0, L.sackH * 0.86]
    ];
    const sackGeo = makeLatheProfile(sackProfile, 14, [1.0, 1.0, 0.88]);
    sackMesh = markNamedPart(makeMesh('resin_bulk_sack', sackGeo, matSack));
    sackMesh.position.set(L.sackX, 0, L.sackZ);
    animGroup.add(sackMesh);
    sackGeo.dispose();

    const strapPts = [];
    const strapSegs = 14;
    for (let si = 0; si < strapSegs; si++) {
      const a = (si / strapSegs) * Math.PI * 2;
      strapPts.push([
        L.sackX + Math.cos(a) * L.rSack * 0.76,
        L.sackH * 0.80,
        L.sackZ + Math.sin(a) * L.rSack * 0.76 * 0.88
      ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 18, 6, { closed: true, profile: 'strap' });
    const strapMesh = makeMesh('resin_sack_strap', strapGeo, matStrap);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const sackMoundGeo = makeSmoothBlob(L.rSack * 0.58, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.45, scaleZ: 0.88, seed: 31
    });
    const sackMound = makeMesh('resin_sack_pellet_mound', sackMoundGeo, matPelletMain);
    sackMound.position.set(L.sackX, L.sackH * 0.88, L.sackZ);
    animGroup.add(sackMound);
    sackMoundGeo.dispose();

    for (let sp = 0; sp < 7; sp++) {
      const ang = (sp / 7) * Math.PI * 2 + 0.3;
      const rad = sp === 0 ? 0.015 * S : L.rSack * 0.34;
      const pMesh = makeMesh(`sack_pellet_${sp + 1}`, pelletGeo, sp % 3 === 0 ? matPelletAccent : matPelletMain);
      pMesh.position.set(L.sackX + Math.cos(ang) * rad, L.sackH * 0.94 + (sp === 0 ? 0.014 * S : 0), L.sackZ + Math.sin(ang) * rad * 0.88);
      pMesh.rotation.set((rand() - 0.5) * 1.1, rand() * Math.PI * 2, (rand() - 0.5) * 1.1);
      animGroup.add(pMesh);
    }

    const spillOffsets = [
      [-0.08, 0.24], [0.02, 0.27], [0.11, 0.23],
      [-0.03, 0.31], [0.08, 0.29], [-0.12, 0.20]
    ];
    for (let fl = 0; fl < spillOffsets.length; fl++) {
      const [ox, oz] = spillOffsets[fl];
      const fPellet = makeMesh(`spilled_pellet_${fl + 1}`, pelletGeo, fl % 3 === 1 ? matPelletAccent : matPelletMain);
      fPellet.position.set(L.sackX + ox * S, L.rPellet * 0.62, L.sackZ + oz * S);
      fPellet.rotation.set(0, rand() * Math.PI * 2, 0);
      animGroup.add(fPellet);
    }
  }
  pelletGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.24 * S, 0, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_resin_bin_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_resin_bin_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (sackMesh) {
    addAutoCollider(sackMesh, {
      name: 'col_resin_bulk_sack',
      type: 'capsule',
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