// Asset: adhesive_bandage_tin | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Hinged first-aid metal bandage tin with hollow cavity, stacked bandages, rolled rim, and luminous clasp locator.

export const meta = {
  id: 'adhesive_bandage_tin',
  name: 'Adhesive Bandage Tin',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'first_aid_supply', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'medical', 'first_aid', 'bandage', 'tin', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tin cavity for placing extra bandages, gauze, or small medical pickups',
    top_stack: 'Top center of hinged lid for stacking small vials, clips, or pocket gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_cross',
      options: ['classic_red_cross', 'vintage_mint', 'alpine_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    bandageCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 10,
      step: 2
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Classic First-Aid Tin',
      values: { colorway: 'classic_red_cross', accentColor: '', tinWidth: 0.36, bandageCount: 6, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pocket Tin',
      values: { colorway: 'vintage_mint', accentColor: '', tinWidth: 0.28, bandageCount: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Full Kit',
      values: { colorway: 'alpine_olive', accentColor: '', tinWidth: 0.48, bandageCount: 10, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Emergency Open Tin',
      values: { colorway: 'classic_red_cross', accentColor: '#FF3B6B', tinWidth: 0.38, bandageCount: 6, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Mint Refill Tin',
      values: { colorway: 'vintage_mint', accentColor: '#00E5FF', tinWidth: 0.44, bandageCount: 4, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camping_first_aid_pouch',
    'antiseptic_spray_bottle',
    'rolled_gauze_bandage',
    'pocket_medical_scissors'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_cross', 'vintage_mint', 'alpine_olive'], 'classic_red_cross');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinWidth = clamp(options.tinWidth, 0.28, 0.48, 0.36);
  const bandageCount = clampInt(options.bandageCount, 0, 10, 6);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinWidth, bandageCount, openAmount, nightMode, scale: scaleVal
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
    classic_red_cross: {
      body: '#F4EFE4',
      accent: '#C93B4B',
      steel: '#C4CDD6',
      rubber: '#343A42',
      tray: '#E4EAF0',
      fabric: '#E6BC94',
      gauze: '#F7F8FA',
      glow: '#FF3B6B',
      decalBg: '#F4EFE4',
      decalInk: '#2E3440'
    },
    vintage_mint: {
      body: '#C8E6D8',
      accent: '#2F7A78',
      steel: '#CBD3DA',
      rubber: '#38424A',
      tray: '#E8F3EE',
      fabric: '#E5BA92',
      gauze: '#F8FAF9',
      glow: '#00E5FF',
      decalBg: '#C8E6D8',
      decalInk: '#1F4948'
    },
    alpine_olive: {
      body: '#557054',
      accent: '#D9622B',
      steel: '#B6C0C8',
      rubber: '#2B3036',
      tray: '#DDE3DC',
      fabric: '#DFB389',
      gauze: '#F5F4EE',
      glow: '#FF9E2C',
      decalBg: '#557054',
      decalInk: '#F4EFE4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_cross;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = tinWidth * S;
  const baseD = baseW * 0.68;
  const baseH = baseW * 0.42;
  const footH = 0.012 * S;
  const wallT = 0.018 * S;
  const cavityDepth = baseH * 0.78;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.044 * S;
  const lidW = baseW + 0.010 * S;
  const lidD = baseD + 0.010 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityDepth;
  const rRim = 0.0075 * S;
  const rHinge = 0.010 * S;
  const rRivet = 0.0065 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, cavityDepth,
    innerW, innerD, lidH, lidW, lidD,
    lidHingeY, lidHingeZ, cavityFloorY, rRim, rHinge, rRivet
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_tin_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.46,
    clearcoat: 0.32, clearcoatRoughness: 0.24, weathering: 'subtle'
  });
  const matAccent = makeMat('mat_tin_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.32,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_tin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTray = makeMat('mat_tray_liner', 'cloth_accent', {
    color: pal.tray, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matFabric = makeMat('mat_bandage_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGauze = makeMat('mat_bandage_gauze', 'primary_surface', {
    color: pal.gauze, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_locator_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_cross;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tin_body) matByName.mat_tin_body.color.set(p.body);
    if (matByName.mat_tin_accent) matByName.mat_tin_accent.color.set(p.accent);
    if (matByName.mat_tin_steel) matByName.mat_tin_steel.color.set(p.steel);
    if (matByName.mat_tin_rubber) matByName.mat_tin_rubber.color.set(p.rubber);
    if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.tray);
    if (matByName.mat_bandage_fabric) matByName.mat_bandage_fabric.color.set(p.fabric);
    if (matByName.mat_bandage_gauze) matByName.mat_bandage_gauze.color.set(p.gauze);
    if (matByName.mat_locator_glow) {
      matByName.mat_locator_glow.color.set(gHex);
      setDayEmissive(matByName.mat_locator_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_locator_glow, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tin_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, 0.024 * S, L.baseD + 0.012 * S, 0.008 * S, 2, smoothVal));
  const skirtMesh = markNamedPart(makeMesh('tin_base_skirt', skirtGeo, matAccent));
  skirtMesh.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeRoundedBox(0.052 * S, L.footH + 0.006 * S, 0.044 * S, 0.007 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.baseD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rimHalfW = L.baseW * 0.5 + 0.002 * S;
  const rimHalfD = L.baseD * 0.5 + 0.002 * S;
  const rimPts = [
    [-rimHalfW, L.lidHingeY - 0.004 * S, rimHalfD],
    [0, L.lidHingeY - 0.004 * S, rimHalfD],
    [rimHalfW, L.lidHingeY - 0.004 * S, rimHalfD],
    [rimHalfW, L.lidHingeY - 0.004 * S, 0],
    [rimHalfW, L.lidHingeY - 0.004 * S, -rimHalfD],
    [0, L.lidHingeY - 0.004 * S, -rimHalfD],
    [-rimHalfW, L.lidHingeY - 0.004 * S, -rimHalfD],
    [-rimHalfW, L.lidHingeY - 0.004 * S, 0]
  ];
  const rimGeo = makeTaperedTube(rimPts, L.rRim, 36, 8, { closed: true, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('tin_upper_rim', rimGeo, matSteel));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, L.baseD * 0.56, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const [ri, ry] of [[1, 0.44], [2, 0.64]]) {
      const rib = makeMesh(`tin_side_rib_${sx > 0 ? 'l' : 'r'}_${ri}`, sideRibGeo, matSteel);
      rib.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * ry, 0);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.022 * S], [0.036 * S, 0.022 * S], [0.030 * S, -0.024 * S], [0, -0.034 * S], [-0.030 * S, -0.024 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('tin_clasp_plate', claspPlateGeo, matSteel));
  claspPlate.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGlowGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, 2, 2.4);
  const claspGlow = markNamedPart(makeMesh('tin_clasp_glow', claspGlowGeo, matGlow, false));
  claspGlow.position.set(0, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(claspGlow);
  claspGlowGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const hingeXs = [-L.baseW * 0.28, L.baseW * 0.28];

  for (const [hi, hx] of hingeXs.entries()) {
    const tag = hi === 0 ? 'r' : 'l';
    const knuckle = markNamedPart(makeMesh(`tin_hinge_knuckle_${tag}`, knuckleGeo, matSteel));
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);

    const tab = makeMesh(`tin_hinge_tab_${tag}`, hingeTabGeo, matSteel);
    tab.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(tab);

    for (const rx of [-0.013 * S, 0.013 * S]) {
      const riv = makeMesh(`tin_hinge_rivet_${tag}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matSteel);
      riv.position.set(hx + rx, L.lidHingeY - 0.026 * S, L.lidHingeZ - 0.009 * S);
      animGroup.add(riv);
    }
  }
  const pinGeo = new THREE.CylinderGeometry(L.rHinge * 0.52, L.rHinge * 0.52, L.baseW * 0.68, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('tin_hinge_pin', pinGeo, matRubber);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingePin);
  knuckleGeo.dispose(); hingeTabGeo.dispose(); rivetGeo.dispose(); pinGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_tin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(24, h * 0.5 - 16, 12, 32);
    ctx2d.fillRect(14, h * 0.5 - 6, 32, 12);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID • STERILE', 62, h * 0.5, w - 78);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('tin_front_label', baseMesh, matFrontDecal, [L.baseW * 0.68, L.baseH * 0.38], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_tin_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STORE IN COOL DRY PLACE', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('LATEX-FREE • WATER RESISTANT', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 96, roughness: 0.46, metalness: 0.05 });
  mountSurfaceDecal('tin_back_label', baseMesh, matBackDecal, [L.baseW * 0.66, L.baseH * 0.40], {
    face: '-z',
    offsetUV: [0, -L.baseH * 0.12],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const trayGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.010 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.3);
  const trayMesh = markNamedPart(makeMesh('tin_inner_tray', trayGeo, matTray));
  trayMesh.position.set(0, L.cavityFloorY + 0.005 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const divGeo = makeRoundedBox(0.010 * S, L.cavityDepth * 0.72, L.innerD - 0.012 * S, 0.003 * S, 1, 2.3);
  const divMesh = makeMesh('tin_inner_divider', divGeo, matTray);
  divMesh.position.set(0, L.cavityFloorY + L.cavityDepth * 0.36, 0);
  animGroup.add(divMesh);
  divGeo.dispose();

  if (bandageCount > 0) {
    const leftCount = Math.ceil(bandageCount * 0.5);
    const rightCount = Math.floor(bandageCount * 0.5);
    const cellW = L.innerW * 0.5 - 0.016 * S;
    const stripL = Math.min(cellW * 0.92, 0.165 * S);
    const stripD = Math.min(L.innerD * 0.34, 0.068 * S);
    const wrapH = 0.013 * S;
    const clothH = 0.011 * S;
    const trayTopY = L.cavityFloorY + 0.010 * S;

    const wrapGeo = makeRoundedBox(stripL, wrapH, stripD * 1.12, 0.004 * S, 2, 2.2);
    const wrapBandGeo = makeRoundedBox(stripL * 0.32, wrapH + 0.002 * S, stripD * 1.14, 0.002 * S, 1, 2.2);
    const clothGeo = makeRoundedBox(stripL, clothH, stripD, stripD * 0.42, 2, 2.4);
    const padGeo = makeRoundedBox(stripL * 0.34, 0.005 * S, stripD * 0.74, 0.002 * S, 1, 2.3);

    for (let i = 0; i < leftCount; i++) {
      const yPos = trayTopY + wrapH * 0.5 + i * (wrapH + 0.0025 * S);
      const jitterZ = (rand() - 0.5) * 0.012 * S;
      const jitterRot = (rand() - 0.5) * 0.08;
      const xCenter = -L.innerW * 0.25 - 0.002 * S;

      const pkt = makeMesh(`tin_wrapped_bandage_${i + 1}`, wrapGeo, matGauze);
      pkt.position.set(xCenter, yPos, jitterZ);
      pkt.rotation.y = jitterRot;
      animGroup.add(pkt);

      const band = makeMesh(`tin_wrapped_seal_${i + 1}`, wrapBandGeo, matAccent);
      band.position.set(xCenter, yPos, jitterZ);
      band.rotation.y = jitterRot;
      animGroup.add(band);
    }

    for (let j = 0; j < rightCount; j++) {
      const yPos = trayTopY + clothH * 0.5 + j * (clothH + 0.003 * S);
      const jitterZ = (rand() - 0.5) * 0.014 * S;
      const jitterRot = (rand() - 0.5) * 0.11;
      const xCenter = L.innerW * 0.25 + 0.002 * S;

      const strip = makeMesh(`tin_bandage_strip_${j + 1}`, clothGeo, matFabric);
      strip.position.set(xCenter, yPos, jitterZ);
      strip.rotation.y = jitterRot;
      animGroup.add(strip);

      const pad = makeMesh(`tin_bandage_gauze_${j + 1}`, padGeo, matGauze);
      pad.position.set(xCenter, yPos + clothH * 0.5 + 0.001 * S, jitterZ);
      pad.rotation.y = jitterRot;
      animGroup.add(pad);
    }

    wrapGeo.dispose(); wrapBandGeo.dispose(); clothGeo.dispose(); padGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.016 * S, L.lidH * 0.64, 0.009 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('tin_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimHalfW = L.lidW * 0.5 + 0.001 * S;
  const lidRimHalfD = L.lidD * 0.5 + 0.001 * S;
  const lidRimPts = [
    [-lidRimHalfW, 0.005 * S, L.baseD * 0.5 + lidRimHalfD],
    [0, 0.005 * S, L.baseD * 0.5 + lidRimHalfD],
    [lidRimHalfW, 0.005 * S, L.baseD * 0.5 + lidRimHalfD],
    [lidRimHalfW, 0.005 * S, L.baseD * 0.5],
    [lidRimHalfW, 0.005 * S, L.baseD * 0.5 - lidRimHalfD],
    [0, 0.005 * S, L.baseD * 0.5 - lidRimHalfD],
    [-lidRimHalfW, 0.005 * S, L.baseD * 0.5 - lidRimHalfD],
    [-lidRimHalfW, 0.005 * S, L.baseD * 0.5]
  ];
  const lidRimGeo = makeTaperedTube(lidRimPts, L.rRim * 0.92, 36, 8, { closed: true, profile: 'round' });
  const lidRimMesh = makeMesh('tin_lid_rim', lidRimGeo, matSteel);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.86, 0.014 * S, L.lidD * 0.80, 0.008 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('tin_lid_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.lidH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_tin_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(w * 0.42, 42, w * 0.50, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ADHESIVE', w * 0.67, 70, w * 0.46);

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('BANDAGES', w * 0.67, 152, w * 0.48);

    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FLEXIBLE FABRIC • STERILE', w * 0.67, 214, w * 0.48);

    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(w * 0.44, 244, w * 0.46, 6);
  }, { width: 512, height: 320, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('tin_lid_graphic', crownMesh, matLidDecal, [L.lidW * 0.78, L.lidD * 0.70], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const crossX = -L.lidW * 0.21;
  const crossY = L.lidH + 0.015 * S;
  const crossZ = L.baseD * 0.5;
  const crossArmL = Math.min(L.lidW * 0.20, L.lidD * 0.34);
  const crossArmW = crossArmL * 0.36;
  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmL, 0.010 * S, crossArmW, 0.004 * S, 2, 2.3));
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmW, 0.010 * S, crossArmL, 0.004 * S, 2, 2.3));
  const crossH = markNamedPart(makeMesh('tin_lid_cross_h', crossHGeo, matAccent));
  crossH.position.set(crossX, crossY, crossZ);
  lidOffset.add(crossH);
  const crossV = makeMesh('tin_lid_cross_v', crossVGeo, matAccent);
  crossV.position.set(crossX, crossY + 0.0015 * S, crossZ);
  lidOffset.add(crossV);

  const crossPipGeo = makeRoundedBox(crossArmW * 0.55, 0.006 * S, crossArmW * 0.55, 0.002 * S, 1, 2.4);
  const crossPip = makeMesh('tin_lid_cross_glow', crossPipGeo, matGlow, false);
  crossPip.position.set(crossX, crossY + 0.006 * S, crossZ);
  lidOffset.add(crossPip);
  crossHGeo.dispose(); crossVGeo.dispose(); crossPipGeo.dispose();

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const lidClasp = markNamedPart(makeMesh('tin_lid_clasp', lidClaspGeo, matSteel));
  lidClasp.position.set(0, -0.006 * S, L.baseD + 0.010 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  const innerCardGeo = makeRoundedBox(L.lidW * 0.78, 0.004 * S, L.lidD * 0.72, 0.002 * S, 1, 2.2);
  const innerCard = makeMesh('tin_lid_inner_liner', innerCardGeo, matTray);
  innerCard.position.set(0, L.lidH * 0.36, L.baseD * 0.5);
  lidOffset.add(innerCard);
  innerCardGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.011 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bandage_tin_body',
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