// Asset: chocolate_bar_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Spec: OpenPoly3D V1.0

export const meta = {
  id: 'chocolate_bar_crate',
  name: 'Chocolate Bar Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['crate', 'chocolate', 'confectionery', 'food', 'prop', 'crafting', 'cargo'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate cavity for stacked chocolate bars or treat pickups',
    top_stack: 'Top center of crate lid for stacking additional crates or small props',
    slot_1: 'Front-left interior tray slot for individual chocolate bar pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_milk',
      options: ['artisan_milk', 'dark_reserve', 'berry_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    barStackMode: {
      type: 'select',
      group: 'structure',
      default: 'full_pack',
      options: ['full_pack', 'half_pack', 'empty']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Artisan Milk Crate',
      values: { colorway: 'artisan_milk', accentColor: '', crateWidth: 0.88, barStackMode: 'full_pack', openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Empty Crate',
      values: { colorway: 'dark_reserve', accentColor: '', crateWidth: 0.68, barStackMode: 'empty', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Berry Shipment',
      values: { colorway: 'berry_cream', accentColor: '', crateWidth: 1.12, barStackMode: 'full_pack', openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Reserve Seal',
      values: { colorway: 'dark_reserve', accentColor: '#FF9E2C', crateWidth: 0.92, barStackMode: 'half_pack', openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Half-Pack Crate',
      values: { colorway: 'berry_cream', accentColor: '#FF3B6B', crateWidth: 1.04, barStackMode: 'half_pack', openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cocoa_bean_sack',
    'caramel_candy_jar',
    'wooden_delivery_handcart',
    'artisan_bakery_display_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_milk', 'dark_reserve', 'berry_cream'], 'artisan_milk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.68, 1.12, 0.88);
  const barStackMode = pick(options.barStackMode, ['full_pack', 'half_pack', 'empty'], 'full_pack');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, barStackMode, openAmount, nightMode, scale: scaleVal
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
    artisan_milk: {
      wood: '#A67244',
      woodDark: '#6E4726',
      brass: '#D4A24C',
      choc: '#5C331A',
      foil: '#F2C14E',
      wrapper: '#C93B4B',
      liner: '#F2E3C6',
      seal: '#FF9E2C'
    },
    dark_reserve: {
      wood: '#7B5434',
      woodDark: '#4D331E',
      brass: '#C9A050',
      choc: '#361D12',
      foil: '#D8DEE6',
      wrapper: '#2F6FD6',
      liner: '#E8D8BE',
      seal: '#00E5FF'
    },
    berry_cream: {
      wood: '#B68454',
      woodDark: '#7A5130',
      brass: '#E2B45A',
      choc: '#703D25',
      foil: '#F7C6C7',
      wrapper: '#D6457A',
      liner: '#FFF4E4',
      seal: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_milk;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.56 * S;
  const footH = 0.040 * S;
  const wallT = 0.048 * S;
  const lidH = 0.064 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const recessDepth = baseH * 0.74;
  const cavityFloorY = footH + (baseH - recessDepth);
  const barW = 0.115 * S;
  const barThick = 0.036 * S;
  const barLen = 0.210 * S;
  const rRivet = 0.011 * S;
  const rSeal = 0.034 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, lidH, lidHingeY, lidHingeZ,
    innerW, innerD, recessDepth, cavityFloorY, barW, barThick, barLen, rRivet, rSeal
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChoc = makeMat('mat_chocolate_bar', 'primary_surface', {
    color: pal.choc, roughness: 0.34, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.28, aoMode: 'warm'
  });
  const matFoil = makeMat('mat_chocolate_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWrapper = makeMat('mat_chocolate_wrapper', 'cloth_accent', {
    color: pal.wrapper, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matLiner = makeMat('mat_crate_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matSeal = makeMat('mat_crate_wax_seal', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.12,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.30 : 0.18,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.18,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_milk;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_chocolate_bar) matByName.mat_chocolate_bar.color.set(p.choc);
    if (matByName.mat_chocolate_foil) matByName.mat_chocolate_foil.color.set(p.foil);
    if (matByName.mat_chocolate_wrapper) matByName.mat_chocolate_wrapper.color.set(p.wrapper);
    if (matByName.mat_crate_liner) matByName.mat_crate_liner.color.set(p.liner);
    if (matByName.mat_crate_wax_seal) {
      matByName.mat_crate_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_crate_wax_seal, sHex, 0.18);
      setNightEmissive(matByName.mat_crate_wax_seal, sHex, 1.30);
    }
  });

  // Primary hollow crate shell (native +Y opening cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Floor skid runners (ground contact at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.010 * S, L.baseD - 0.036 * S, 0.010 * S, 2, smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(sx * (L.baseW * 0.5 - 0.072 * S), L.footH * 0.5 + 0.005 * S, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // Interior kraft liner pad
  const linerGeo = makeRoundedBox(L.innerW - 0.018 * S, 0.018 * S, L.innerD - 0.018 * S, 0.006 * S, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('crate_liner_pad', linerGeo, matLiner));
  linerMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Exterior horizontal wooden battens (proud of walls, zero coplanar Z-fighting)
  const fbBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.070 * S, 0.052 * S, 0.020 * S, 0.007 * S, 1, smooth));
  for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
    for (const [yTag, yFrac] of [['bot', 0.16], ['top', 0.86]]) {
      const batten = makeMesh(`crate_batten_${zTag}_${yTag}`, fbBattenGeo, matWoodDark);
      batten.position.set(0, L.footH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(batten);
    }
  }
  fbBattenGeo.dispose();

  const sideBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.052 * S, L.baseD - 0.070 * S, 0.007 * S, 1, smooth));
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [yTag, yFrac] of [['bot', 0.16], ['top', 0.86]]) {
      const batten = makeMesh(`crate_batten_${xTag}_${yTag}`, sideBattenGeo, matWoodDark);
      batten.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * yFrac, 0);
      animGroup.add(batten);
    }
  }
  sideBattenGeo.dispose();

  // Corner brass guards & 1.5x domed rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.baseH + 0.012 * S, 0.054 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const post = makeMesh(`crate_corner_${xTag}_${zTag}`, cornerGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [rIdx, yFrac] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`crate_rivet_${xTag}_${zTag}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.013 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();

  // Side carry handles & mounts
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.140 * S, 0.008 * S, 1, 2.6));
  const handleBarGeo = makeLatheProfile([
    [0, -0.058 * S], [0.014 * S, -0.054 * S], [0.018 * S, 0], [0.014 * S, 0.054 * S], [0, 0.058 * S]
  ], 10);
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const mount = markNamedPart(makeMesh(`crate_handle_mount_${xTag}`, handleMountGeo, matBrass));
    mount.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(mount);

    const grip = makeMesh(`crate_handle_grip_${xTag}`, handleBarGeo, matWoodDark);
    grip.rotation.x = Math.PI * 0.5;
    grip.position.set(sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(grip);
  }
  handleMountGeo.dispose();
  handleBarGeo.dispose();

  // Rear brass hinge plates (back_34 detail)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.110 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hingePinGeo = makeLatheProfile([
    [0, -0.044 * S], [0.015 * S, -0.040 * S], [0.015 * S, 0.040 * S], [0, 0.044 * S]
  ], 10);
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const hx = sx * (L.baseW * 0.28);
    const hPlate = makeMesh(`crate_rear_hinge_${xTag}`, hingePlateGeo, matBrass);
    hPlate.position.set(hx, L.lidHingeY - 0.052 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(hPlate);

    const hPin = makeMesh(`crate_hinge_knuckle_${xTag}`, hingePinGeo, matBrass);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hPin);
  }
  hingePlateGeo.dispose();
  hingePinGeo.dispose();

  // Front brass latch plate & glowing wax quality seal
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.048 * S], [0.068 * S, 0.048 * S], [0.054 * S, -0.056 * S], [0, -0.082 * S], [-0.054 * S, -0.056 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rSeal, L.rSeal * 1.08, 0.018 * S, 8)));
  const sealMesh = markNamedPart(makeMesh('crate_wax_seal', sealGeo, matSeal, false));
  sealMesh.rotation.x = Math.PI * 0.5;
  sealMesh.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // Front & back stenciled confectionery decals
  const matFrontDecal = makeCanvasDecal('mat_crate_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2C16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CACAO RESERVE', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FINE CHOCOLATE BARS', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10 });

  mountSurfaceDecal('crate_front_label', baseMesh, matFrontDecal, [Math.min(0.44 * S, L.baseW * 0.54), 0.17 * S], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_crate_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#3B2312';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP COOL · DRY', w * 0.5, h * 0.38, w - 48);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LOT #042-CHOC', w * 0.5, h * 0.68, w - 48);
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('crate_back_stencil', baseMesh, matBackDecal, [Math.min(0.42 * S, L.baseW * 0.52), 0.16 * S], {
    face: '-z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Chocolate bar cargo assembly (barStackMode adds/removes meshes)
  if (barStackMode !== 'empty') {
    const barSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barThick, L.barLen, 0.008 * S, 2, 2.4));
    const barFoilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.007 * S, L.barThick + 0.006 * S, L.barLen * 0.68, 0.007 * S, 1, 2.4));
    const barBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.013 * S, L.barThick + 0.012 * S, L.barLen * 0.44, 0.006 * S, 1, 2.4));
    const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.36, 0.012 * S, L.barLen * 0.13, 0.003 * S, 1, 2.6, 0.86));

    const cols = Math.max(3, Math.floor((L.innerW - 0.036 * S) / (L.barW + 0.020 * S)));
    const stepX = (L.innerW - 0.044 * S) / cols;
    const startX = -((cols - 1) * stepX) * 0.5;
    const rowsZ = [-L.innerD * 0.25, L.innerD * 0.25];
    const layerCount = barStackMode === 'full_pack' ? 2 : 1;

    let barCounter = 0;
    for (let layer = 0; layer < layerCount; layer++) {
      const yBar = L.cavityFloorY + 0.018 * S + L.barThick * 0.5 + layer * (L.barThick + 0.014 * S);
      for (let rIdx = 0; rIdx < rowsZ.length; rIdx++) {
        for (let cIdx = 0; cIdx < cols; cIdx++) {
          barCounter += 1;
          const bx = startX + cIdx * stepX;
          const bz = rowsZ[rIdx];
          const tiltY = (rand() - 0.5) * 0.06;

          const barGroup = new THREE.Group();
          barGroup.name = `choc_bar_${barCounter}`;
          barGroup.position.set(bx, yBar, bz);
          barGroup.rotation.set(0, tiltY, 0);

          const slab = makeMesh(`choc_slab_${barCounter}`, barSlabGeo, matChoc);
          barGroup.add(slab);

          const foil = makeMesh(`choc_foil_${barCounter}`, barFoilGeo, matFoil);
          foil.position.set(0, 0, -L.barLen * 0.14);
          barGroup.add(foil);

          const band = makeMesh(`choc_band_${barCounter}`, barBandGeo, matWrapper);
          band.position.set(0, 0, -L.barLen * 0.18);
          barGroup.add(band);

          // Exposed molded chocolate pips on top-layer front tips
          if (layer === layerCount - 1) {
            for (const px of [-L.barW * 0.23, L.barW * 0.23]) {
              const pip = makeMesh(`choc_pip_${barCounter}_${px > 0 ? 'l' : 'r'}`, pipGeo, matChoc);
              pip.position.set(px, L.barThick * 0.5 + 0.004 * S, L.barLen * 0.34);
              barGroup.add(pip);
            }
          }

          animGroup.add(barGroup);
        }
      }
    }

    // Hero display chocolate bar resting diagonally on top (stays below lidHingeY so closed lid never clips)
    const heroY = L.cavityFloorY + 0.018 * S + layerCount * (L.barThick + 0.014 * S) + L.barThick * 0.55;
    const heroBar = markNamedPart(new THREE.Group());
    heroBar.name = 'hero_chocolate_bar';
    heroBar.position.set(0.03 * S, heroY, 0.01 * S);
    heroBar.rotation.set(-0.08, 0.28, 0.05);

    const heroSlab = makeMesh('hero_choc_slab', barSlabGeo, matChoc);
    heroBar.add(heroSlab);

    const heroFoil = makeMesh('hero_choc_foil', barFoilGeo, matFoil);
    heroFoil.position.set(0, 0, -L.barLen * 0.18);
    heroBar.add(heroFoil);

    const heroBand = makeMesh('hero_choc_band', barBandGeo, matWrapper);
    heroBand.position.set(0, 0, -L.barLen * 0.22);
    heroBar.add(heroBand);

    for (const [rPip, pz] of [[1, L.barLen * 0.22], [2, L.barLen * 0.38]]) {
      for (const [cPip, px] of [[1, -L.barW * 0.23], [2, L.barW * 0.23]]) {
        const pip = makeMesh(`hero_choc_pip_${rPip}_${cPip}`, pipGeo, matChoc);
        pip.position.set(px, L.barThick * 0.5 + 0.004 * S, pz);
        heroBar.add(pip);
      }
    }
    animGroup.add(heroBar);

    barSlabGeo.dispose();
    barFoilGeo.dispose();
    barBandGeo.dispose();
    pipGeo.dispose();
  }

  // Zeroed hinge pivot for slatted crate lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  // Perimeter lid frame (hollow underside so top contents clear cleanly)
  const lidRailFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.020 * S, L.lidH * 0.62, 0.052 * S, 0.008 * S, 1, smooth));
  for (const [zTag, lz] of [['b', 0.026 * S], ['f', L.baseD - 0.026 * S]]) {
    const rail = makeMesh(`crate_lid_rail_${zTag}`, lidRailFBGeo, matWoodDark);
    rail.position.set(0, L.lidH * 0.31, lz);
    lidOffset.add(rail);
  }
  lidRailFBGeo.dispose();

  const lidRailSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.lidH * 0.62, L.baseD - 0.104 * S, 0.008 * S, 1, smooth));
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`crate_lid_rail_${xTag}`, lidRailSideGeo, matWoodDark);
    rail.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.lidH * 0.31, L.baseD * 0.5);
    lidOffset.add(rail);
  }
  lidRailSideGeo.dispose();

  // Three chamfered top wooden slats
  const slatD = (L.baseD - 0.044 * S) / 3;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, L.lidH * 0.48, slatD - 0.010 * S, 0.007 * S, 1, smooth));
  let centerSlatMesh = null;
  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const sz = 0.022 * S + slatD * (sIdx + 0.5);
    const slat = markNamedPart(makeMesh(`crate_lid_slat_${sIdx + 1}`, slatGeo, matWood));
    slat.position.set(0, L.lidH * 0.76, sz);
    lidOffset.add(slat);
    if (sIdx === 1) centerSlatMesh = slat;
  }
  slatGeo.dispose();

  // Top-down crest decal on center lid slat
  if (centerSlatMesh) {
    const matLidDecal = makeCanvasDecal('mat_crate_lid_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A361C';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#5A361C';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARTISAN CHOCOLATIER', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 96, roughness: 0.64, metalness: 0.04 });

    mountSurfaceDecal('crate_lid_stamp', centerSlatMesh, matLidDecal, [Math.min(0.42 * S, L.baseW * 0.50), slatD * 0.64], {
      face: '+y',
      surfaceOffset: 0.005 * S,
      parent: lidOffset
    });
  }

  // Twin brass lid straps, rivets & front hasp
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, L.baseD + 0.026 * S, 0.005 * S, 1, 2.8));
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * (L.baseW * 0.28);
    const strap = makeMesh(`crate_lid_strap_${xTag}`, lidStrapGeo, matBrass);
    strap.position.set(bx, L.lidH + 0.005 * S, L.baseD * 0.5);
    lidOffset.add(strap);

    for (const [rIdx, rz] of [[1, L.baseD * 0.16], [2, L.baseD * 0.84]]) {
      const lr = makeMesh(`crate_lid_rivet_${xTag}_${rIdx}`, rivetGeo, matBrass);
      lr.position.set(bx, L.lidH + 0.014 * S, rz);
      lidOffset.add(lr);
    }
  }
  lidStrapGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.008 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.12 * S, L.innerD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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