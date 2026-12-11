// Asset: vintage_bandaid_tin | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_bandaid_tin',
  name: 'Vintage Band-Aid Tin',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'healing_supply', 'customizable_colorway'],
  sceneTags: ['first_aid', 'bandaid', 'tin', 'medical', 'camping', 'retro', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tin cavity for adhesive bandages, ointment tubes, or medical pickups',
    top_stack: 'Top center of closed hinged tin lid for stacking small supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_cream',
      options: ['classic_red_cream', 'apothecary_mint', 'trail_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasBandagePack: {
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
      label: 'Classic Red & Cream Tin',
      values: { colorway: 'classic_red_cream', accentColor: '', tinWidth: 0.56, hasBandagePack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pocket Tin',
      values: { colorway: 'apothecary_mint', accentColor: '', tinWidth: 0.42, hasBandagePack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Trail First-Aid Tin',
      values: { colorway: 'trail_olive', accentColor: '', tinWidth: 0.74, hasBandagePack: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Kit',
      values: { colorway: 'classic_red_cream', accentColor: '#00E5FF', tinWidth: 0.58, hasBandagePack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Apothecary Tin',
      values: { colorway: 'apothecary_mint', accentColor: '#FF9E2C', tinWidth: 0.68, hasBandagePack: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_first_aid_kit',
    'antiseptic_ointment_tube',
    'rolled_gauze_bandage',
    'stainless_camp_tweezers'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_cream', 'apothecary_mint', 'trail_olive'], 'classic_red_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinWidth = clamp(options.tinWidth, 0.42, 0.74, 0.56);
  const hasBandagePack = options.hasBandagePack !== undefined ? Boolean(options.hasBandagePack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinWidth, hasBandagePack, openAmount, nightMode, scale: scaleVal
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
    classic_red_cream: {
      enamel: '#F7EFE0',
      accent: '#C9363E',
      metal: '#C2CCD6',
      hardware: '#A8B4C0',
      bandage: '#DCA982',
      paper: '#F5EFE2',
      gauze: '#FAFBFD',
      glow: '#52F5C8'
    },
    apothecary_mint: {
      enamel: '#CBE4D8',
      accent: '#2A6F68',
      metal: '#C8D0D8',
      hardware: '#D4A24C',
      bandage: '#D9A780',
      paper: '#F4F2E8',
      gauze: '#F8FBFA',
      glow: '#00E5FF'
    },
    trail_olive: {
      enamel: '#607358',
      accent: '#D96B27',
      metal: '#AEB6BE',
      hardware: '#C79B4B',
      bandage: '#D5A27B',
      paper: '#EFE8D8',
      gauze: '#F7F8F5',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = tinWidth * S;
  const baseH = 0.24 * S;
  const baseD = 0.40 * S;
  const wallT = 0.026 * S;
  const cavityDepth = baseH * 0.78;
  const footH = 0.014 * S;
  const lidW = baseW + 0.012 * S;
  const lidD = baseD + 0.012 * S;
  const lidSkirtH = 0.056 * S;
  const lidDomeH = 0.028 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const rHinge = 0.014 * S;
  const rRivet = 0.007 * S;
  const rGauze = Math.min(0.052 * S, innerD * 0.16);
  const stripL = Math.min(0.24 * S, innerD * 0.72);
  const stripW = 0.072 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, cavityDepth, footH,
    lidW, lidD, lidSkirtH, lidDomeH, lidHingeY, lidHingeZ,
    cavityFloorY, innerW, innerD, rHinge, rRivet, rGauze, stripL, stripW
  });

  const matEnamel = makeMat('mat_tin_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.14,
    clearcoat: 0.32,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_tin_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.30,
    metalness: 0.12,
    clearcoat: 0.26,
    clearcoatRoughness: 0.26
  });
  const matMetal = makeMat('mat_tin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_tin_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBandage = makeMat('mat_bandage_fabric', 'cloth_accent', {
    color: pal.bandage,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_wrapper_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0
  });
  const matGauze = makeMat('mat_sterile_gauze', 'cloth_accent', {
    color: pal.gauze,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_tin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tin_enamel) matByName.mat_tin_enamel.color.set(p.enamel);
    if (matByName.mat_tin_accent) matByName.mat_tin_accent.color.set(p.accent);
    if (matByName.mat_tin_metal) matByName.mat_tin_metal.color.set(p.metal);
    if (matByName.mat_tin_hardware) matByName.mat_tin_hardware.color.set(p.hardware);
    if (matByName.mat_bandage_fabric) matByName.mat_bandage_fabric.color.set(p.bandage);
    if (matByName.mat_wrapper_paper) matByName.mat_wrapper_paper.color.set(p.paper);
    if (matByName.mat_sterile_gauze) matByName.mat_sterile_gauze.color.set(p.gauze);
    if (matByName.mat_tin_glow) {
      matByName.mat_tin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tin_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_tin_glow, gHex, 1.35);
    }
  });

  // Primary Tin Base (True Hollow Cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tin_base', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Stamped Corner Dimple Feet & Side Grip Beads
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.056 * S, 0.008 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rolled Metal Base Rim Bead & Lower Trim Stripe
  const beadThick = 0.014 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, beadThick, 0.016 * S, 0.005 * S, 2, 2.4));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, beadThick, L.baseD - 0.014 * S, 0.005 * S, 2, 2.4));
  const rimY = L.lidHingeY - 0.018 * S;
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rim = makeMesh(`tin_base_rim_${tag}`, rimFBGeo, matMetal);
    rim.position.set(0, rimY, sz * (L.baseD * 0.5 + 0.002 * S));
    animGroup.add(rim);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rim = makeMesh(`tin_base_rim_${tag}`, rimLRGeo, matMetal);
    rim.position.set(sx * (L.baseW * 0.5 + 0.002 * S), rimY, 0);
    animGroup.add(rim);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Lower Pressed Side Rib Beads (Tactile Grip Detail)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, L.baseD * 0.68, 0.004 * S, 1, 2.5));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    for (const [ri, ry] of [[1, L.footH + L.baseH * 0.28], [2, L.footH + L.baseH * 0.52]]) {
      const rib = makeMesh(`tin_side_rib_${tag}_${ri}`, ribGeo, matAccent);
      rib.position.set(sx * (L.baseW * 0.5 + 0.001 * S), ry, 0);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Front Thumb-Notch Escutcheon, Snap Bead & Emergency Locator Pip
  const catchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.016 * S, 0.006 * S, 2, 2.3));
  const catchPlate = markNamedPart(makeMesh('tin_front_catch_plate', catchPlateGeo, matHardware));
  catchPlate.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  const snapBeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const snapBead = makeMesh('tin_front_snap_bead', snapBeadGeo, matMetal);
  snapBead.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.011 * S);
  animGroup.add(snapBead);
  snapBeadGeo.dispose();

  const glowPipGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const frontGlowPip = markNamedPart(makeMesh('tin_front_glow_pip', glowPipGeo, matGlow, false));
  frontGlowPip.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(frontGlowPip);
  glowPipGeo.dispose();

  // Rear Twin Rolled Knuckle Hinges (Back-3/4 Mechanical Detail)
  const hingeLen = 0.072 * S;
  const hingeProfile = [
    [0, -hingeLen * 0.5],
    [L.rHinge * 0.85, -hingeLen * 0.5],
    [L.rHinge, -hingeLen * 0.38],
    [L.rHinge, hingeLen * 0.38],
    [L.rHinge * 0.85, hingeLen * 0.5],
    [0, hingeLen * 0.5]
  ];
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile(hingeProfile, 12));
  const hingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(hingeLen * 0.86, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = markNamedPart(makeMesh(`tin_rear_hinge_${hi}`, hingeGeo, matHardware));
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - L.rHinge * 0.45);
    animGroup.add(knuckle);

    const tab = makeMesh(`tin_hinge_tab_${hi}`, hingeTabGeo, matMetal);
    tab.position.set(hx, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(tab);

    const rev = makeMesh(`tin_hinge_rivet_${hi}`, rivetGeo, matHardware);
    rev.position.set(hx, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(rev);
  }
  hingeGeo.dispose();
  hingeTabGeo.dispose();
  rivetGeo.dispose();

  // Front & Back Lithographed Tin Decals
  const matFrontDecal = makeCanvasDecal('mat_tin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(42, h * 0.5 - 24, 16, 48);
    ctx2d.fillRect(26, h * 0.5 - 8, 48, 16);
    ctx2d.fillRect(w - 58, h * 0.5 - 24, 16, 48);
    ctx2d.fillRect(w - 74, h * 0.5 - 8, 48, 16);
    ctx2d.fillStyle = '#2B2B2E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID TIN', w * 0.5, h * 0.40, w - 180);
    ctx2d.fillStyle = pal.accent;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STERILE · 24 STRIPS', w * 0.5, h * 0.70, w - 180);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('tin_front_label', baseMesh, matFrontDecal, [L.baseW * 0.76, L.baseH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.036 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_tin_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3C424A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#2B2B2E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIRECTIONS · CLEAN & DRY', w * 0.5, h * 0.34, w - 64);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('APPLY STERILE PAD OVER WOUND', w * 0.5, h * 0.58, w - 64);
    ctx2d.fillStyle = pal.accent;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LOT 04-82 · MYDIGITAL CAMP SUPPLY', w * 0.5, h * 0.80, w - 64);
  }, { width: 512, height: 192, roughness: 0.38, metalness: 0.10 });

  mountSurfaceDecal('tin_back_label', baseMesh, matBackDecal, [L.baseW * 0.74, L.baseH * 0.48], {
    face: '-z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Interior Bandage Pack & Medical Supplies
  const linerH = 0.010 * S;
  const linerGeo = makeRoundedBox(L.innerW - 0.014 * S, linerH, L.innerD - 0.014 * S, 0.004 * S, 1, 2.6);
  const linerMesh = markNamedPart(makeMesh('tin_interior_liner', linerGeo, matPaper));
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasBandagePack) {
    const contentFloorY = L.cavityFloorY + linerH;
    const packetW = 0.036 * S;
    const packetH = Math.min(0.115 * S, L.cavityDepth * 0.62);
    const packetD = L.innerD * 0.76;
    const packetGeo = bakeConvexEdgeHighlight(makeRoundedBox(packetW, packetH, packetD, 0.006 * S, 1, 2.5));
    const pullBandGeo = makeRoundedBox(packetW + 0.004 * S, 0.024 * S, packetD * 0.34, 0.003 * S, 1, 2.6);

    const packCount = 5;
    const packPitch = packetW + 0.010 * S;
    const packStartX = -L.innerW * 0.5 + 0.038 * S;
    for (let i = 0; i < packCount; i++) {
      const px = packStartX + i * packPitch;
      if (px + packetW * 0.5 > L.innerW * 0.18) break;
      const tiltZ = (rand() - 0.5) * 0.07;
      const tiltY = (rand() - 0.5) * 0.05;
      const liftY = packetW * 0.5 * Math.sin(Math.abs(tiltZ));

      const pkt = makeMesh(`tin_bandage_packet_${i + 1}`, packetGeo, matPaper);
      pkt.position.set(px, contentFloorY + packetH * 0.5 + liftY, -0.010 * S);
      pkt.rotation.set(0, tiltY, tiltZ);
      animGroup.add(pkt);

      const band = makeMesh(`tin_bandage_band_${i + 1}`, pullBandGeo, matAccent);
      band.position.set(px, contentFloorY + packetH * 0.74 + liftY, -0.010 * S);
      band.rotation.set(0, tiltY, tiltZ);
      animGroup.add(band);
    }
    packetGeo.dispose();
    pullBandGeo.dispose();

    // Hero Unwrapped Fabric Band-Aid Strip with Sterile Gauze Pad
    const stripThick = 0.012 * S;
    const stripPts = [
      [-L.stripW * 0.5, -L.stripL * 0.5],
      [L.stripW * 0.5, -L.stripL * 0.5],
      [L.stripW * 0.5, L.stripL * 0.5],
      [-L.stripW * 0.5, L.stripL * 0.5]
    ];
    const stripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stripPts, stripThick, 0.003 * S, {
      axis: 'y',
      cornerRadius: L.stripW * 0.44,
      cornerSegments: 6,
      bevelSegments: 1
    }));
    const heroStrip = markNamedPart(makeMesh('tin_hero_bandaid_strip', stripGeo, matBandage));
    const stripX = L.innerW * 0.24;
    const stripZ = 0.014 * S;
    heroStrip.position.set(stripX, contentFloorY + stripThick * 0.5 + 0.002 * S, stripZ);
    heroStrip.rotation.y = 0.18;
    animGroup.add(heroStrip);
    stripGeo.dispose();

    const padH = 0.009 * S;
    const padGeo = makeRoundedBox(L.stripW * 0.74, padH, L.stripL * 0.34, 0.003 * S, 1, 2.4);
    const gauzePad = markNamedPart(makeMesh('tin_hero_bandaid_pad', padGeo, matGauze));
    gauzePad.position.set(stripX, contentFloorY + stripThick + padH * 0.5 + 0.001 * S, stripZ);
    gauzePad.rotation.y = 0.18;
    animGroup.add(gauzePad);
    padGeo.dispose();

    // Compact Rolled Sterile Gauze Spool on Far Right
    const gauzeH = Math.min(0.11 * S, L.cavityDepth * 0.58);
    const gauzePts = [
      [0, -gauzeH * 0.5],
      [L.rGauze * 0.88, -gauzeH * 0.5],
      [L.rGauze, -gauzeH * 0.42],
      [L.rGauze, gauzeH * 0.42],
      [L.rGauze * 0.88, gauzeH * 0.5],
      [0, gauzeH * 0.5]
    ];
    const gauzeGeo = makeLatheProfile(gauzePts, 14);
    const gauzeRoll = markNamedPart(makeMesh('tin_gauze_roll', gauzeGeo, matGauze));
    const gauzeX = L.innerW * 0.5 - L.rGauze - 0.018 * S;
    const gauzeZ = -L.innerD * 0.5 + L.rGauze + 0.022 * S;
    gauzeRoll.position.set(gauzeX, contentFloorY + gauzeH * 0.5, gauzeZ);
    animGroup.add(gauzeRoll);
    gauzeGeo.dispose();

    const wrapPts = [
      [0, -0.014 * S],
      [L.rGauze + 0.004 * S, -0.014 * S],
      [L.rGauze + 0.004 * S, 0.014 * S],
      [0, 0.014 * S]
    ];
    const wrapGeo = makeLatheProfile(wrapPts, 14);
    const gauzeBand = makeMesh('tin_gauze_band', wrapGeo, matAccent);
    gauzeBand.position.set(gauzeX, contentFloorY + gauzeH * 0.52, gauzeZ);
    animGroup.add(gauzeBand);
    wrapGeo.dispose();
  }

  // Zeroed Lid Hinge Pivot & Preview Open Offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Hollow Domed Pressed-Metal Tin Lid
  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.96, L.lidSkirtH, L.lidD, L.lidD * 0.96, L.lidDomeH, {
    hollow: true,
    wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('tin_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidSkirtH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rolled Lid Lip Skirt Frame (Stepped Proud of Lid Walls)
  const lipH = 0.014 * S;
  const lipFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW + 0.014 * S, lipH, 0.014 * S, 0.004 * S, 2, 2.4));
  const lipLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, lipH, L.lidD - 0.014 * S, 0.004 * S, 2, 2.4));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const lip = makeMesh(`tin_lid_lip_${tag}`, lipFBGeo, matAccent);
    lip.position.set(0, lipH * 0.5, L.baseD * 0.5 + sz * (L.lidD * 0.5 + 0.001 * S));
    lidOffset.add(lip);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const lip = makeMesh(`tin_lid_lip_${tag}`, lipLRGeo, matAccent);
    lip.position.set(sx * (L.lidW * 0.5 + 0.001 * S), lipH * 0.5, L.baseD * 0.5);
    lidOffset.add(lip);
  }
  lipFBGeo.dispose();
  lipLRGeo.dispose();

  // Front Lid Lift Tab
  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.4));
  const liftTab = markNamedPart(makeMesh('tin_lid_lift_tab', liftTabGeo, matHardware));
  liftTab.position.set(0, 0.008 * S, L.baseD * 0.5 + L.lidD * 0.5 + 0.010 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // 3D Embossed First-Aid Cross Emblem & Phosphor Night Core on Lid Crown
  const cArm = 0.062 * S;
  const cHalf = 0.021 * S;
  const crossPts = [
    [-cHalf, cArm], [-cHalf, cHalf], [-cArm, cHalf], [-cArm, -cHalf],
    [-cHalf, -cHalf], [-cHalf, -cArm], [cHalf, -cArm], [cHalf, -cHalf],
    [cArm, -cHalf], [cArm, cHalf], [cHalf, cHalf], [cHalf, cArm]
  ];
  const crossThick = 0.016 * S;
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, crossThick, 0.004 * S, {
    axis: 'y',
    cornerRadius: 0.005 * S,
    cornerSegments: 3,
    bevelSegments: 1
  }));
  const crossMesh = markNamedPart(makeMesh('tin_lid_cross_emblem', crossGeo, matAccent));
  crossMesh.position.set(0, L.lidSkirtH + L.lidDomeH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(crossMesh);
  crossGeo.dispose();

  const crossCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  const crossCore = markNamedPart(makeMesh('tin_lid_cross_glow', crossCoreGeo, matGlow, false));
  crossCore.position.set(0, L.lidSkirtH + L.lidDomeH + crossThick * 0.5 + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crossCore);
  crossCoreGeo.dispose();

  // Top Lid Lithographed Tin Label Decal
  const matTopDecal = makeCanvasDecal('mat_tin_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(44, 44, w - 88, 56);
    ctx2d.fillStyle = '#FFF9F0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ADHESIVE BANDAGES', w * 0.5, 72, w - 120);
    ctx2d.fillStyle = '#2B2B2E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('WATERPROOF · FLEXIBLE', w * 0.5, h - 64, w - 120);
  }, { width: 512, height: 384, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('tin_lid_top_label', lidMesh, matTopDecal, [L.lidW * 0.80, L.lidD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidSkirtH + L.lidDomeH + crossThick * 0.5 + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bandaid_tin_body',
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