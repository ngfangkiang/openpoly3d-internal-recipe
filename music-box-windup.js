// Asset: music_box_windup | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Heirloom wind-up music box with hollow vaulted lid, pinned brass melody drum, tuned steel comb, and spinning stage.

export const meta = {
  id: 'music_box_windup',
  name: 'Wind-Up Music Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'music_box', 'windup', 'clockwork', 'mechanical', 'prop', 'acoustic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside music box cavity for mini figurines, charms, or glowing musical notes',
    top_stack: 'Top center of closed lid for placing keepsakes or small tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'ivory_porcelain', 'midnight_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasFigurineStage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Heirloom Box',
      values: { colorway: 'walnut_brass', accentColor: '', boxWidth: 0.56, hasFigurineStage: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Travel Box',
      values: { colorway: 'ivory_porcelain', accentColor: '', boxWidth: 0.42, hasFigurineStage: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Concert Box',
      values: { colorway: 'midnight_lacquer', accentColor: '', boxWidth: 0.74, hasFigurineStage: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Starlight Lullaby Box',
      values: { colorway: 'midnight_lacquer', accentColor: '#00E5FF', boxWidth: 0.60, hasFigurineStage: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Comb Case',
      values: { colorway: 'ivory_porcelain', accentColor: '#FF9E2C', boxWidth: 0.64, hasFigurineStage: false, openAmount: 0.55, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_gramophone',
    'brass_metronome',
    'clockwork_pocket_watch',
    'velvet_jewelry_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'ivory_porcelain', 'midnight_lacquer'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.42, 0.74, 0.56);
  const hasFigurineStage = options.hasFigurineStage !== undefined ? Boolean(options.hasFigurineStage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasFigurineStage, openAmount, nightMode, scale: scaleVal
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
    walnut_brass:     { wood: '#7E4D2B', trim: '#D8A84E', steel: '#B8C4D0', iron: '#3A414A', velvet: '#8C2434', gem: '#FF9E2C' },
    ivory_porcelain:  { wood: '#EFE6D5', trim: '#D4A24C', steel: '#C2CDD8', iron: '#5B626E', velvet: '#2E5B88', gem: '#FF3B6B' },
    midnight_lacquer: { wood: '#232B3A', trim: '#E2B659', steel: '#B4C2D2', iron: '#384152', velvet: '#4A2559', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = baseW * 0.68;
  const baseH = 0.21 * S;
  const footH = 0.032 * S;
  const wallThick = 0.034 * S;
  const cavityDepth = baseH * 0.66;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.068 * S;
  const archH = 0.044 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallThick * 2 - 0.016 * S;
  const innerD = baseD - wallThick * 2 - 0.016 * S;
  const keyY = footH + baseH * 0.48;
  const drumX = hasFigurineStage ? -innerW * 0.19 : 0;
  const drumY = cavityFloorY + 0.056 * S;
  const drumZ = -innerD * 0.08;
  const drumLen = hasFigurineStage ? innerW * 0.40 : innerW * 0.66;
  const rDrum = 0.030 * S;
  const stageX = innerW * 0.26;
  const stageY = cavityFloorY + 0.016 * S;
  const stageZ = innerD * 0.02;
  const rStage = Math.min(innerW * 0.18, innerD * 0.34);

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallThick, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, innerW, innerD, keyY,
    drumX, drumY, drumZ, drumLen, rDrum, stageX, stageY, stageZ, rStage
  });

  const matWood = makeMat('mat_musicbox_wood', 'wood_natural', {
    color: pal.wood,
    roughness: colorway === 'walnut_brass' ? 0.68 : 0.46,
    metalness: 0.03,
    microKind: colorway === 'walnut_brass' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_musicbox_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_musicbox_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_musicbox_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_musicbox_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matMirror = makeMat('mat_musicbox_mirror', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.08, metalness: 0.40, hdrMetalness: 0.88
  });
  const matGem = makeMat('mat_musicbox_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_musicbox_wood) matByName.mat_musicbox_wood.color.set(p.wood);
    if (matByName.mat_musicbox_brass) matByName.mat_musicbox_brass.color.set(p.trim);
    if (matByName.mat_musicbox_steel) matByName.mat_musicbox_steel.color.set(p.steel);
    if (matByName.mat_musicbox_iron) matByName.mat_musicbox_iron.color.set(p.iron);
    if (matByName.mat_musicbox_velvet) matByName.mat_musicbox_velvet.color.set(p.velvet);
    if (matByName.mat_musicbox_gem) {
      matByName.mat_musicbox_gem.color.set(gHex);
      setDayEmissive(matByName.mat_musicbox_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_musicbox_gem, gHex, 1.45);
    }
  });

  // 1. Hollow Case Body & Stepped Base Plinth
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('musicbox_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.020 * S, 0.022 * S, L.baseD + 0.020 * S, 0.008 * S, 2, 2.35));
  const plinthMesh = markNamedPart(makeMesh('musicbox_plinth_trim', plinthGeo, matBrass));
  plinthMesh.position.set(0, L.footH + 0.011 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Turned Bun Feet, Corner Filigree Brackets & Rivets
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.022 * S, L.footH * 0.28],
    [0.026 * S, L.footH * 0.62],
    [0.019 * S, L.footH * 0.92],
    [0.022 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH - 0.032 * S, 0.032 * S, 0.007 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`musicbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`musicbox_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.54, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`musicbox_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Lock Escutcheon, Glowing Gem Clasp & Side Acoustic Vent (-X)
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.034 * S], [0.048 * S, 0.034 * S], [0.038 * S, -0.040 * S], [0, -0.058 * S], [-0.038 * S, -0.040 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('musicbox_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.038 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGem = markNamedPart(makeMesh('musicbox_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.019 * S);
  animGroup.add(claspGem);

  const ventGeo = makeRecessedPanel(0.018 * S, L.baseH * 0.44, L.baseD * 0.48, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
  const ventMesh = markNamedPart(makeMesh('musicbox_side_vent', ventGeo, matBrass));
  ventMesh.position.set(-L.baseW * 0.5 - 0.003 * S, L.footH + L.baseH * 0.54, 0);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const slatGeo = makeRoundedBox(0.006 * S, 0.007 * S, L.baseD * 0.40, 0.002 * S, 1, 2.2);
  for (const [si, sy] of [-0.022 * S, 0, 0.022 * S].entries()) {
    const slat = makeMesh(`musicbox_vent_slat_${si + 1}`, slatGeo, matIron);
    slat.position.set(-L.baseW * 0.5 - 0.008 * S, L.footH + L.baseH * 0.54 + sy, 0);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. Rear Brass Hinges & Engraved Maker Plaque (-Z Back Detail)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.062 * S, 10);
  for (const [hi, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const leaf = makeMesh(`musicbox_hinge_leaf_${hi + 1}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`musicbox_hinge_pin_${hi + 1}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  const matBackPlaque = makeCanvasDecal('mat_musicbox_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C9963B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B3212';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2A1B0A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPUS NO. 18', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = '18px Georgia, serif';
    ctx2d.fillText('GENEVE · 1894', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('musicbox_back_plaque', baseMesh, matBackPlaque, [0.16 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Velvet Floor, Brass Movement Baseplate & Stanchions
  const velvetGeo = makeRoundedBox(L.innerW, 0.012 * S, L.innerD, 0.004 * S, 1, 2.2);
  const velvetMesh = markNamedPart(makeMesh('musicbox_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const mechPlateW = hasFigurineStage ? L.drumLen + 0.068 * S : L.innerW * 0.86;
  const mechPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(mechPlateW, 0.012 * S, L.innerD * 0.78, 0.004 * S, 1, 2.4));
  const mechPlate = markNamedPart(makeMesh('musicbox_movement_plate', mechPlateGeo, matSteel));
  mechPlate.position.set(L.drumX, L.cavityFloorY + 0.016 * S, 0);
  animGroup.add(mechPlate);
  mechPlateGeo.dispose();

  const stanchionH = (L.drumY - (L.cavityFloorY + 0.018 * S)) + 0.014 * S;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, stanchionH, 0.032 * S, 0.003 * S, 1, 2.3));
  for (const [si, sx] of [-1, 1].entries()) {
    const stanchion = makeMesh(`musicbox_drum_stanchion_${si === 0 ? 'r' : 'l'}`, stanchionGeo, matBrass);
    stanchion.position.set(L.drumX + sx * (L.drumLen * 0.5 + 0.012 * S), L.cavityFloorY + 0.018 * S + stanchionH * 0.5, L.drumZ);
    animGroup.add(stanchion);
  }
  stanchionGeo.dispose();

  // 6. Articulated Pinned Brass Melody Cylinder (cylinder_drum_pivot)
  const drumPivot = markNamedPart(mountPivotAtLocal('cylinder_drum_pivot', animGroup, [L.drumX, L.drumY, L.drumZ], {
    role: 'rotary_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'x' }
  }));

  const halfDrum = L.drumLen * 0.5;
  const drumGeo = makeLatheProfile([
    [0, -halfDrum - 0.016 * S],
    [0.006 * S, -halfDrum - 0.016 * S],
    [0.006 * S, -halfDrum],
    [L.rDrum * 1.04, -halfDrum],
    [L.rDrum, -halfDrum + 0.008 * S],
    [L.rDrum, halfDrum - 0.008 * S],
    [L.rDrum * 1.04, halfDrum],
    [0.006 * S, halfDrum],
    [0.006 * S, halfDrum + 0.016 * S],
    [0, halfDrum + 0.016 * S]
  ], 18);
  const drumMesh = markNamedPart(makeMesh('musicbox_melody_drum', drumGeo, matBrass));
  drumMesh.rotation.z = -Math.PI * 0.5;
  drumPivot.add(drumMesh);
  drumGeo.dispose();

  const rGear = L.rDrum * 1.18;
  const drumGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, rGear, rGear * 0.78, 0.45),
    0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const drumGear = makeMesh('musicbox_drum_gear', drumGearGeo, matBrass);
  drumGear.position.set(halfDrum - 0.006 * S, 0, 0);
  drumPivot.add(drumGear);
  drumGearGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0024 * S, 0.007 * S, 6);
  const pinCount = 16;
  for (let i = 0; i < pinCount; i++) {
    const u = (i + 0.5) / pinCount;
    const px = -halfDrum * 0.82 + u * (L.drumLen * 0.82);
    const ang = i * 1.18;
    const pin = makeMesh(`musicbox_drum_pin_${i + 1}`, pinGeo, matSteel, false);
    pin.position.set(px, Math.cos(ang) * (L.rDrum + 0.002 * S), Math.sin(ang) * (L.rDrum + 0.002 * S));
    pin.rotation.x = ang;
    drumPivot.add(pin);
  }
  pinGeo.dispose();

  // 7. Tuned Steel Comb, Tines & Rear Escapement Flywheel
  const combZ = L.drumZ + L.rDrum + 0.044 * S;
  const combW = L.drumLen * 0.94;
  const combBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(combW, 0.020 * S, 0.024 * S, 0.003 * S, 1, 2.3));
  const combBase = markNamedPart(makeMesh('musicbox_comb_base', combBaseGeo, matSteel));
  combBase.position.set(L.drumX, L.cavityFloorY + 0.032 * S, combZ);
  animGroup.add(combBase);
  combBaseGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.006 * S, 8);
  for (const [si, sx] of [-combW * 0.34, combW * 0.34].entries()) {
    const screw = makeMesh(`musicbox_comb_screw_${si + 1}`, screwGeo, matBrass, false);
    screw.position.set(L.drumX + sx, L.cavityFloorY + 0.044 * S, combZ);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const tineCount = 9;
  for (let i = 0; i < tineCount; i++) {
    const u = tineCount > 1 ? i / (tineCount - 1) : 0.5;
    const tx = L.drumX - combW * 0.44 + u * (combW * 0.88);
    const tineLen = (0.042 - u * 0.010) * S;
    const tineGeo = makeRoundedBox((combW * 0.72) / tineCount, 0.004 * S, tineLen, 0.001 * S, 1, 2.0);
    const tine = makeMesh(`musicbox_comb_tine_${i + 1}`, tineGeo, matSteel, false);
    tine.position.set(tx, L.drumY - 0.006 * S, combZ - tineLen * 0.5 - 0.006 * S);
    animGroup.add(tine);
    tineGeo.dispose();
  }

  const govGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.020 * S, 0.014 * S, 0.44),
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const govGear = makeMesh('musicbox_governor_gear', govGearGeo, matBrass);
  govGear.position.set(L.drumX + halfDrum * 0.45, L.cavityFloorY + 0.030 * S, L.drumZ - L.rDrum - 0.024 * S);
  animGroup.add(govGear);
  govGearGeo.dispose();

  // 8. Articulated Wind-Up Butterfly T-Key (windup_key_pivot on +X)
  const bushingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.022 * S, -0.008 * S],
    [0.024 * S, 0.006 * S],
    [0.016 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const bushingMesh = markNamedPart(makeMesh('musicbox_key_bushing', bushingGeo, matBrass));
  bushingMesh.rotation.z = -Math.PI * 0.5;
  bushingMesh.position.set(L.baseW * 0.5, L.keyY, 0);
  animGroup.add(bushingMesh);
  bushingGeo.dispose();

  const keyPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', animGroup, [L.baseW * 0.5 + 0.008 * S, L.keyY, 0], {
    role: 'rotary_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'x' }
  }));

  const keyShaftGeo = makeLatheProfile([
    [0, -0.020 * S],
    [0.009 * S, -0.020 * S],
    [0.009 * S, 0.036 * S],
    [0.013 * S, 0.044 * S],
    [0.008 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 12);
  const keyShaft = makeMesh('musicbox_key_shaft', keyShaftGeo, matBrass);
  keyShaft.rotation.z = -Math.PI * 0.5;
  keyPivot.add(keyShaft);
  keyShaftGeo.dispose();

  const makeCircleLoop = (cx, cy, r, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return pts;
  };
  const keyWingPts = [
    [0.044 * S, -0.014 * S],
    [0.068 * S, -0.052 * S],
    [0.104 * S, -0.054 * S],
    [0.114 * S, -0.026 * S],
    [0.098 * S, 0],
    [0.114 * S, 0.026 * S],
    [0.104 * S, 0.054 * S],
    [0.068 * S, 0.052 * S],
    [0.044 * S, 0.014 * S]
  ];
  const keyHoleTop = makeCircleLoop(0.084 * S, 0.028 * S, 0.012 * S, 10);
  const keyHoleBot = makeCircleLoop(0.084 * S, -0.028 * S, 0.012 * S, 10);
  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyWingPts, 0.014 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2,
    holes: [keyHoleTop, keyHoleBot]
  }));
  const keyBow = markNamedPart(makeMesh('musicbox_key_bow', keyBowGeo, matBrass));
  keyPivot.add(keyBow);
  keyBowGeo.dispose();

  // 9. Optional Spinning Clockwork Figurine Stage (hasFigurineStage)
  if (hasFigurineStage) {
    const stagePivot = markNamedPart(mountPivotAtLocal('stage_spinner_pivot', animGroup, [L.stageX, L.stageY, L.stageZ], {
      role: 'rotary_stage',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const turntableGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rStage * 0.42, -0.008 * S],
      [L.rStage * 0.42, 0.004 * S],
      [L.rStage, 0.008 * S],
      [L.rStage, 0.018 * S],
      [L.rStage * 0.90, 0.022 * S],
      [0, 0.022 * S]
    ], 20);
    const turntable = markNamedPart(makeMesh('musicbox_stage_turntable', turntableGeo, matBrass));
    stagePivot.add(turntable);
    turntableGeo.dispose();

    const stageGearGeo = makeBeveledExtrude(
      makeCogPoints(12, L.rStage * 0.72, L.rStage * 0.56, 0.45),
      0.007 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }
    );
    const stageGear = makeMesh('musicbox_stage_gear', stageGearGeo, matSteel);
    stageGear.position.set(0, 0.002 * S, 0);
    stagePivot.add(stageGear);
    stageGearGeo.dispose();

    const stemGeo = makeLatheProfile([
      [0, 0.018 * S],
      [0.014 * S, 0.018 * S],
      [0.008 * S, 0.032 * S],
      [0.005 * S, 0.056 * S],
      [0.010 * S, 0.062 * S],
      [0, 0.064 * S]
    ], 10);
    const stem = makeMesh('musicbox_figurine_stem', stemGeo, matBrass);
    stagePivot.add(stem);
    stemGeo.dispose();

    const crescentPts = [];
    for (let i = 0; i <= 10; i++) {
      const a = -Math.PI * 0.72 + (i / 10) * Math.PI * 1.44;
      crescentPts.push([Math.sin(a) * 0.028 * S, 0.088 * S - Math.cos(a) * 0.028 * S, 0]);
    }
    const crescentGeo = makeTaperedTube(crescentPts, [0.002 * S, 0.006 * S, 0.0075 * S, 0.006 * S, 0.002 * S], 14, 8, {
      profile: 'round'
    });
    const crescent = markNamedPart(makeMesh('musicbox_figurine_crescent', crescentGeo, matBrass));
    stagePivot.add(crescent);
    crescentGeo.dispose();

    const starGem = markNamedPart(makeMesh('musicbox_figurine_star', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0))), matGem, false));
    starGem.position.set(0, 0.092 * S, 0);
    stagePivot.add(starGem);

    const haloRing = makeMesh('musicbox_figurine_halo', new THREE.TorusGeometry(0.034 * S, 0.003 * S, 8, 20), matSteel);
    haloRing.position.set(0, 0.090 * S, 0);
    haloRing.rotation.set(0.35, 0.25, 0);
    stagePivot.add(haloRing);
  }

  // 10. Hinged Vaulted Hollow Lid, Brass Bands, Inner Mirror & Top Medallion Decal
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('musicbox_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.034 * S, 0.036 * S, L.lidH + 0.010 * S, L.baseD + 0.016 * S, L.baseD * 0.96 + 0.016 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.016 * S }
  ));
  for (const [bi, bx] of [-L.baseW * 0.34, L.baseW * 0.34].entries()) {
    const band = makeMesh(`musicbox_lid_band_${bi + 1}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const lidCatch = makeMesh('musicbox_lid_catch', catchGeo, matBrass);
  lidCatch.position.set(0, 0.006 * S, L.baseD + 0.010 * S);
  lidOffset.add(lidCatch);
  catchGeo.dispose();

  const mirrorW = L.innerW * 0.68;
  const mirrorD = L.innerD * 0.62;
  const mirrorY = L.lidH + L.archH * 0.18 - 0.022 * S;
  const mirrorFrameGeo = new THREE.TorusGeometry(mirrorD * 0.5, 0.008 * S, 8, 24);
  const mirrorFrame = markNamedPart(makeMesh('musicbox_lid_mirror_frame', mirrorFrameGeo, matBrass));
  mirrorFrame.rotation.x = Math.PI * 0.5;
  mirrorFrame.scale.set(mirrorW / mirrorD, 1, 1);
  mirrorFrame.position.set(0, mirrorY, L.baseD * 0.5);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const mirrorGlassGeo = new THREE.CylinderGeometry(mirrorD * 0.48, mirrorD * 0.48, 0.006 * S, 24);
  const mirrorGlass = markNamedPart(makeMesh('musicbox_lid_mirror_glass', mirrorGlassGeo, matMirror, false));
  mirrorGlass.scale.set(mirrorW / mirrorD, 1, 1);
  mirrorGlass.position.set(0, mirrorY + 0.003 * S, L.baseD * 0.5);
  lidOffset.add(mirrorGlass);
  mirrorGlassGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_musicbox_lid_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#3B2514';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5CF76';
    ctx2d.font = 'bold 96px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('\u266B', cx, cy + 6, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });

  const medallionD = Math.min(L.baseW * 0.36, L.baseD * 0.48);
  mountSurfaceDecal('musicbox_lid_medallion', lidMesh, matLidDecal, [medallionD, medallionD], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 11. Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [hasFigurineStage ? L.stageX : 0, L.cavityFloorY + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_musicbox_body',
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