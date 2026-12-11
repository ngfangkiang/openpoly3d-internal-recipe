// Asset: saucepan | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Copper/Enamel Saucepan with Hollow Basin, Articulated Vented Lid, Riveted Ergonomic Handle, Helper Loop & Simmering Stew

export const meta = {
  id: 'saucepan',
  name: 'Stylized Saucepan',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_vessel', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cookware', 'saucepan', 'pot', 'crafting', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside saucepan basin for simmering stews, ingredients, or steam VFX',
    top_stack: 'Top center of closed lid knob for stacking small props or garnish'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_chef',
      options: ['copper_chef', 'enamel_crimson', 'stainless_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasSimmeringStew: {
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
      label: 'Copper Chef Saucepan',
      values: { colorway: 'copper_chef', accentColor: '', panWidth: 0.36, hasSimmeringStew: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Saucepan',
      values: { colorway: 'stainless_pro', accentColor: '', panWidth: 0.28, hasSimmeringStew: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Stew Pot',
      values: { colorway: 'enamel_crimson', accentColor: '', panWidth: 0.48, hasSimmeringStew: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Simmering Hearth Saucepan',
      values: { colorway: 'copper_chef', accentColor: '#FF9E2C', panWidth: 0.38, hasSimmeringStew: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Enamel Pan',
      values: { colorway: 'enamel_crimson', accentColor: '#00E5FF', panWidth: 0.42, hasSimmeringStew: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cast_iron_skillet',
    'wooden_cooking_ladle',
    'herb_spice_rack',
    'ceramic_soup_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_chef', 'enamel_crimson', 'stainless_pro'], 'copper_chef');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panWidth = clamp(options.panWidth, 0.28, 0.48, 0.36);
  const hasSimmeringStew = options.hasSimmeringStew !== undefined ? Boolean(options.hasSimmeringStew) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, panWidth, hasSimmeringStew, openAmount, nightMode, scale: scaleVal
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
    copper_chef: {
      body: '#C97343',
      bodyRough: 0.25,
      bodyMetal: 0.56,
      bodyHdrMetal: 0.90,
      trim: '#D4A24C',
      iron: '#3A414A',
      interior: '#B8C4D0',
      wood: '#8C5830',
      glass: '#8FD3F4',
      stew: '#B84A24',
      carrot: '#E87A24',
      herb: '#3B8C5A',
      potato: '#E6CFA0',
      glow: '#FF9E2C'
    },
    enamel_crimson: {
      body: '#C93B4B',
      bodyRough: 0.28,
      bodyMetal: 0.14,
      bodyHdrMetal: 0.22,
      trim: '#D8DFE8',
      iron: '#343A42',
      interior: '#FFF6E5',
      wood: '#6E4726',
      glass: '#A4DCF7',
      stew: '#A85828',
      carrot: '#EB8328',
      herb: '#439660',
      potato: '#EEDAB0',
      glow: '#FF9E2C'
    },
    stainless_pro: {
      body: '#B8C4D0',
      bodyRough: 0.24,
      bodyMetal: 0.58,
      bodyHdrMetal: 0.92,
      trim: '#D4A24C',
      iron: '#2E333B',
      interior: '#9AA7B5',
      wood: '#4A3628',
      glass: '#9CD8F5',
      stew: '#8F5A2A',
      carrot: '#E47B2A',
      herb: '#3F8F5B',
      potato: '#E5CE9E',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_chef;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = panWidth * 0.5 * S;
  const wallT = 0.018 * S;
  const rInner = rOuter - wallT;
  const rBase = rOuter * 0.88;
  const rClad = rBase - 0.008 * S;
  const cladH = 0.022 * S;
  const panH = 0.215 * S;
  const rimY = cladH + panH;
  const innerFloorY = cladH + 0.026 * S;
  const basinDepth = rimY - innerFloorY;
  const stewY = innerFloorY + basinDepth * 0.66;
  const handleAttachY = cladH + panH * 0.72;
  const handleTiltRad = 0.22;
  const tangLen = 0.072 * S;
  const gripLen = 0.195 * S;
  const gripStartX = rOuter + tangLen;
  const gripStartY = handleAttachY + 0.020 * S;
  const lidCrownH = 0.068 * S;
  const knobH = 0.046 * S;
  const medallionD = 0.064 * S;

  const L = strictLayout({
    S,
    rOuter,
    wallT,
    rInner,
    rBase,
    rClad,
    cladH,
    panH,
    rimY,
    innerFloorY,
    basinDepth,
    stewY,
    handleAttachY,
    handleTiltRad,
    tangLen,
    gripLen,
    gripStartX,
    gripStartY,
    lidCrownH,
    knobH,
    medallionD,
    hasSimmeringStew
  });

  const matBody = makeMat('mat_pan_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pan_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_pan_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.85
  });
  const matInterior = makeMat('mat_pan_interior', 'secondary_trim', {
    color: pal.interior,
    roughness: 0.46,
    metalness: 0.34,
    hdrMetalness: 0.65
  });
  const matWood = makeMat('mat_pan_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_pan_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matStew = makeMat('mat_pan_stew', 'organic_skin', {
    color: pal.stew,
    roughness: 0.15,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: pal.stew,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matCarrot = makeMat('mat_pan_carrot', 'organic_skin', {
    color: pal.carrot,
    roughness: 0.56,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_pan_herb', 'cloth_accent', {
    color: pal.herb,
    roughness: 0.68,
    metalness: 0.02
  });
  const matPotato = makeMat('mat_pan_potato', 'organic_skin', {
    color: pal.potato,
    roughness: 0.64,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_pan_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_chef;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pan_body) {
      matByName.mat_pan_body.color.set(p.body);
      setBasePbr(matByName.mat_pan_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyHdrMetal
      });
    }
    if (matByName.mat_pan_trim) matByName.mat_pan_trim.color.set(p.trim);
    if (matByName.mat_pan_iron) matByName.mat_pan_iron.color.set(p.iron);
    if (matByName.mat_pan_interior) matByName.mat_pan_interior.color.set(p.interior);
    if (matByName.mat_pan_wood) matByName.mat_pan_wood.color.set(p.wood);
    if (matByName.mat_pan_glass) matByName.mat_pan_glass.color.set(p.glass);
    if (matByName.mat_pan_stew) {
      matByName.mat_pan_stew.color.set(p.stew);
      setDayEmissive(matByName.mat_pan_stew, p.stew, 0.0);
      setNightEmissive(matByName.mat_pan_stew, gHex, 0.22);
    }
    if (matByName.mat_pan_carrot) matByName.mat_pan_carrot.color.set(p.carrot);
    if (matByName.mat_pan_herb) matByName.mat_pan_herb.color.set(p.herb);
    if (matByName.mat_pan_potato) matByName.mat_pan_potato.color.set(p.potato);
    if (matByName.mat_pan_glow) {
      matByName.mat_pan_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pan_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_pan_glow, gHex, 1.40);
    }
  });

  const radialSeg = lodSeg(28, 18);

  // 1. Heavy clad induction diffuser base disc
  const cladGeo = makeLatheProfile([
    [0, 0],
    [L.rClad - 0.008 * S, 0],
    [L.rClad, 0.006 * S],
    [L.rClad, L.cladH + 0.008 * S],
    [0, L.cladH + 0.008 * S]
  ], radialSeg);
  const cladMesh = markNamedPart(makeMesh('saucepan_clad_base', cladGeo, matIron));
  animGroup.add(cladMesh);
  cladGeo.dispose();

  // Localized induction ember ring around base bevel
  const glowRingGeo = new THREE.TorusGeometry(L.rClad + 0.003 * S, 0.0065 * S, 8, radialSeg);
  const glowRing = markNamedPart(makeMesh('saucepan_heat_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.cladH * 0.58, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 2. True watertight hollow double-walled saucepan basin
  const panProfile = [
    [0, L.cladH],
    [L.rBase * 0.92, L.cladH],
    [L.rBase, L.cladH + 0.010 * S],
    [L.rOuter * 0.97, L.cladH + 0.038 * S],
    [L.rOuter * 1.015, L.cladH + L.panH * 0.45],
    [L.rOuter, L.rimY - 0.014 * S],
    [L.rOuter + 0.012 * S, L.rimY - 0.004 * S],
    [L.rOuter + 0.011 * S, L.rimY + 0.006 * S],
    [L.rOuter - 0.004 * S, L.rimY + 0.008 * S],
    [L.rInner, L.rimY - 0.004 * S],
    [L.rInner, L.innerFloorY + 0.022 * S],
    [L.rInner - 0.016 * S, L.innerFloorY + 0.004 * S],
    [0, L.innerFloorY]
  ];
  const panGeo = makeLatheProfile(panProfile, radialSeg);
  const panMesh = markNamedPart(makeMesh('saucepan_body', panGeo, matBody));
  animGroup.add(panMesh);
  panGeo.dispose();

  // Inner satin floor liner disc (stepped slightly above innerFloorY for clean contrast)
  const linerGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.004 * S],
    [L.rInner - 0.018 * S, L.innerFloorY + 0.004 * S],
    [L.rInner - 0.004 * S, L.innerFloorY + 0.022 * S],
    [L.rInner - 0.004 * S, L.rimY - 0.012 * S],
    [L.rInner - 0.008 * S, L.rimY - 0.012 * S],
    [L.rInner - 0.008 * S, L.innerFloorY + 0.020 * S],
    [L.rInner - 0.020 * S, L.innerFloorY + 0.008 * S],
    [0, L.innerFloorY + 0.008 * S]
  ], radialSeg);
  const linerMesh = makeMesh('saucepan_inner_liner', linerGeo, matInterior);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Rolled brass collar & lower decorative belly band
  const rimCollarGeo = new THREE.TorusGeometry(L.rOuter + 0.008 * S, 0.0085 * S, 8, radialSeg);
  const rimCollar = makeMesh('saucepan_rim_collar', rimCollarGeo, matTrim);
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.rimY - 0.001 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rOuter * 1.012 + 0.005 * S, 0.006 * S, 8, radialSeg);
  const bellyBand = makeMesh('saucepan_belly_band', bellyBandGeo, matTrim);
  bellyBand.rotation.x = Math.PI * 0.5;
  bellyBand.position.set(0, L.cladH + L.panH * 0.34, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  // Sculpted front pouring spout lip (+Z hero asymmetry)
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0],
    [0.036 * S, 0],
    [0.020 * S, 0.032 * S],
    [0, 0.038 * S],
    [-0.020 * S, 0.032 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.007 * S, bevelSegments: 2 }));
  const spoutMesh = markNamedPart(makeMesh('saucepan_pour_spout', spoutGeo, matTrim));
  spoutMesh.position.set(0, L.rimY - 0.012 * S, L.rOuter - 0.008 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Front maker's medallion plaque + 256px circular canvas decal
  const rMedallion = L.medallionD * 0.5;
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [rMedallion, 0],
    [rMedallion, 0.010 * S],
    [rMedallion - 0.005 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 20);
  const medallionMesh = markNamedPart(makeMesh('saucepan_maker_medallion', medallionGeo, matTrim));
  medallionMesh.rotation.x = Math.PI * 0.5;
  medallionMesh.position.set(0, L.cladH + L.panH * 0.56, L.rOuter - 0.002 * S);
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_saucepan_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    for (let i = 0; i < 5; i++) {
      const a0 = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
      const a1 = a0 + Math.PI / 5;
      const ox = cx + Math.cos(a0) * (r * 0.34);
      const oy = cy - r * 0.14 + Math.sin(a0) * (r * 0.34);
      const ix = cx + Math.cos(a1) * (r * 0.15);
      const iy = cy - r * 0.14 + Math.sin(a1) * (r * 0.15);
      if (i === 0) ctx2d.moveTo(ox, oy);
      else ctx2d.lineTo(ox, oy);
      ctx2d.lineTo(ix, iy);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF', cx, cy + r * 0.42, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('saucepan_crest_decal', medallionMesh, matCrestDecal, [L.medallionD * 0.84, L.medallionD * 0.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Main Ergonomic Riveted Handle (+X side)
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.078 * S, 0.010 * S, 2, 2.5));
  const bolsterMesh = markNamedPart(makeMesh('saucepan_handle_bolster', bolsterGeo, matTrim));
  bolsterMesh.position.set(L.rOuter + 0.004 * S, L.handleAttachY, 0);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (const [rIdx, rz] of [[-0.022 * S], [0.022 * S]].map((arr, i) => [i + 1, arr[0]])) {
    const outRivet = makeMesh(`saucepan_handle_rivet_out_${rIdx}`, rivetGeo, matTrim);
    outRivet.position.set(L.rOuter + 0.020 * S, L.handleAttachY, rz);
    animGroup.add(outRivet);

    const inRivet = makeMesh(`saucepan_handle_rivet_in_${rIdx}`, rivetGeo, matTrim);
    inRivet.position.set(L.rInner - 0.004 * S, L.handleAttachY, rz);
    animGroup.add(inRivet);
  }

  const tangPts = [
    [L.rOuter - 0.006 * S, L.handleAttachY, 0],
    [L.rOuter + L.tangLen * 0.42, L.handleAttachY + 0.006 * S, 0],
    [L.gripStartX + 0.016 * S, L.gripStartY + 0.004 * S, 0]
  ];
  const tangGeo = makeTaperedTube(tangPts, [0.016 * S, 0.014 * S, 0.015 * S], 12, 10, {
    profile: 'strap',
    aspect: 0.65,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const tangMesh = markNamedPart(makeMesh('saucepan_handle_tang', tangGeo, matTrim));
  animGroup.add(tangMesh);
  tangGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.020 * S, L.gripLen * 0.14],
    [0.024 * S, L.gripLen * 0.56],
    [0.022 * S, L.gripLen * 0.88],
    [0.016 * S, L.gripLen],
    [0, L.gripLen]
  ], 18);
  const gripMesh = markNamedPart(makeMesh('saucepan_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = -Math.PI * 0.5 + L.handleTiltRad;
  gripMesh.position.set(L.gripStartX, L.gripStartY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.020 * S, 0.022 * S],
    [0.017 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 16);
  const ferruleMesh = makeMesh('saucepan_grip_ferrule', ferruleGeo, matTrim);
  ferruleMesh.rotation.z = -Math.PI * 0.5 + L.handleTiltRad;
  ferruleMesh.position.set(L.gripStartX - 0.006 * S, L.gripStartY - 0.001 * S, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const gripTipX = L.gripStartX + Math.cos(L.handleTiltRad) * L.gripLen;
  const gripTipY = L.gripStartY + Math.sin(L.handleTiltRad) * L.gripLen;

  const endCapGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.016 * S, 0.016 * S],
    [0.011 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const endCapMesh = makeMesh('saucepan_grip_endcap', endCapGeo, matTrim);
  endCapMesh.rotation.z = -Math.PI * 0.5 + L.handleTiltRad;
  endCapMesh.position.set(gripTipX - Math.cos(L.handleTiltRad) * 0.008 * S, gripTipY - Math.sin(L.handleTiltRad) * 0.008 * S, 0);
  animGroup.add(endCapMesh);
  endCapGeo.dispose();

  const eyeLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 16);
  const eyeLoopMesh = markNamedPart(makeMesh('saucepan_hanging_eyelet', eyeLoopGeo, matTrim));
  eyeLoopMesh.rotation.x = Math.PI * 0.5;
  eyeLoopMesh.rotation.y = -L.handleTiltRad;
  eyeLoopMesh.position.set(gripTipX + Math.cos(L.handleTiltRad) * 0.022 * S, gripTipY + Math.sin(L.handleTiltRad) * 0.022 * S, 0);
  animGroup.add(eyeLoopMesh);
  eyeLoopGeo.dispose();

  // 4. Opposite-Side Helper Loop Handle (-X side)
  const helperPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.118 * S, 0.008 * S, 2, 2.5));
  const helperPad = markNamedPart(makeMesh('saucepan_helper_pad', helperPadGeo, matTrim));
  helperPad.position.set(-L.rOuter - 0.002 * S, L.handleAttachY - 0.006 * S, 0);
  animGroup.add(helperPad);
  helperPadGeo.dispose();

  for (const [hIdx, hz] of [[-0.036 * S], [0.036 * S]].map((arr, i) => [i + 1, arr[0]])) {
    const hRivet = makeMesh(`saucepan_helper_rivet_${hIdx}`, rivetGeo, matTrim);
    hRivet.position.set(-L.rOuter - 0.012 * S, L.handleAttachY - 0.006 * S, hz);
    animGroup.add(hRivet);
  }
  rivetGeo.dispose();

  const helperLoopPts = [
    [-L.rOuter + 0.008 * S, L.handleAttachY - 0.006 * S, -0.042 * S],
    [-L.rOuter - 0.044 * S, L.handleAttachY + 0.010 * S, -0.040 * S],
    [-L.rOuter - 0.062 * S, L.handleAttachY + 0.018 * S, 0],
    [-L.rOuter - 0.044 * S, L.handleAttachY + 0.010 * S, 0.040 * S],
    [-L.rOuter + 0.008 * S, L.handleAttachY - 0.006 * S, 0.042 * S]
  ];
  const helperLoopGeo = makeTaperedTube(helperLoopPts, 0.0095 * S, 16, 10, {
    profile: 'round',
    capEnds: true
  });
  const helperLoop = markNamedPart(makeMesh('saucepan_helper_loop', helperLoopGeo, matTrim));
  animGroup.add(helperLoop);
  helperLoopGeo.dispose();

  // Rear brass hinge knuckle anchor on -Z rim
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('saucepan_hinge_knuckle', hingeBaseGeo, matTrim));
  hingeBase.position.set(0, L.rimY - 0.006 * S, -L.rOuter - 0.004 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.066 * S, 10);
  const hingePin = makeMesh('saucepan_hinge_pin', hingePinGeo, matIron);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.rimY, -L.rOuter - 0.004 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 5. Optional Interior Simmering Stew & Chunky Garnishes
  if (hasSimmeringStew) {
    const rStew = L.rInner - 0.005 * S;
    const stewGeo = makeLatheProfile([
      [0, L.stewY - 0.014 * S],
      [rStew, L.stewY - 0.014 * S],
      [rStew, L.stewY],
      [rStew * 0.72, L.stewY + 0.004 * S],
      [0, L.stewY + 0.002 * S]
    ], radialSeg);
    const stewMesh = markNamedPart(makeMesh('saucepan_simmering_stew', stewGeo, matStew));
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.023 * S, 0.008 * S],
      [0.020 * S, 0.013 * S],
      [0, 0.013 * S]
    ], 12);
    const carrotSpecs = [
      [-rStew * 0.36, rStew * 0.24],
      [rStew * 0.34, -rStew * 0.22],
      [rStew * 0.05, rStew * 0.42]
    ];
    for (let i = 0; i < carrotSpecs.length; i++) {
      const [cx, cz] = carrotSpecs[i];
      const slice = makeMesh(`saucepan_carrot_${i + 1}`, carrotGeo, matCarrot);
      slice.position.set(cx, L.stewY - 0.002 * S, cz);
      slice.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(slice);
    }
    carrotGeo.dispose();

    const potatoGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.92, seed: 19
    });
    const potatoSpecs = [
      [-rStew * 0.22, -rStew * 0.30],
      [rStew * 0.32, rStew * 0.16]
    ];
    for (let i = 0; i < potatoSpecs.length; i++) {
      const [px, pz] = potatoSpecs[i];
      const chunk = makeMesh(`saucepan_potato_${i + 1}`, potatoGeo, matPotato);
      chunk.position.set(px, L.stewY + 0.002 * S, pz);
      chunk.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(chunk);
    }
    potatoGeo.dispose();

    const herbGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 6, amp: 0.09, freq: 3.1, scaleX: 1.35, scaleY: 0.22, scaleZ: 0.72, seed: 31
    });
    const herbSpecs = [
      [0.02 * S, -0.01 * S],
      [-rStew * 0.44, -rStew * 0.04]
    ];
    for (let i = 0; i < herbSpecs.length; i++) {
      const [hx, hz] = herbSpecs[i];
      const leaf = makeMesh(`saucepan_herb_${i + 1}`, herbGeo, matHerb);
      leaf.position.set(hx, L.stewY + 0.006 * S, hz);
      leaf.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI, (rand() - 0.5) * 0.10);
      animGroup.add(leaf);
    }
    herbGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const bubbleSpecs = [
      [-rStew * 0.14, rStew * 0.18, 1.0],
      [rStew * 0.18, -rStew * 0.08, 0.82],
      [-rStew * 0.04, -rStew * 0.36, 0.92]
    ];
    for (let i = 0; i < bubbleSpecs.length; i++) {
      const [bx, bz, bScale] = bubbleSpecs[i];
      const bub = makeMesh(`saucepan_simmer_bubble_${i + 1}`, bubbleGeo, matStew, false);
      bub.position.set(bx, L.stewY + 0.002 * S, bz);
      bub.scale.set(bScale, bScale * 0.65, bScale);
      animGroup.add(bub);
    }
    bubbleGeo.dispose();
  }

  // 6. Articulated Vented Lid (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rOuter], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidCenterZ = L.rOuter;
  const rLidOuter = L.rOuter + 0.008 * S;
  const rGlass = L.rOuter * 0.72;

  // Outer metal lid bezel & stepped inner lip
  const lidBezelGeo = makeLatheProfile([
    [rGlass - 0.006 * S, L.lidCrownH * 0.42],
    [L.rInner - 0.006 * S, -0.010 * S],
    [L.rInner + 0.002 * S, -0.010 * S],
    [L.rInner + 0.002 * S, 0.006 * S],
    [rLidOuter, 0.006 * S],
    [rLidOuter + 0.004 * S, 0.014 * S],
    [rLidOuter - 0.006 * S, 0.022 * S],
    [rGlass + 0.004 * S, L.lidCrownH * 0.56],
    [rGlass - 0.006 * S, L.lidCrownH * 0.56],
    [rGlass - 0.006 * S, L.lidCrownH * 0.42]
  ], radialSeg);
  const lidBezel = markNamedPart(makeMesh('saucepan_lid_bezel', lidBezelGeo, matTrim));
  lidBezel.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidBezel);
  lidBezelGeo.dispose();

  // Tempered glass viewing dome (FrontSide, depthWrite: false)
  const lidGlassGeo = makeLatheProfile([
    [0, L.lidCrownH],
    [rGlass * 0.45, L.lidCrownH * 0.94],
    [rGlass * 0.80, L.lidCrownH * 0.76],
    [rGlass + 0.002 * S, L.lidCrownH * 0.50],
    [rGlass - 0.006 * S, L.lidCrownH * 0.46],
    [rGlass * 0.76, L.lidCrownH * 0.70],
    [rGlass * 0.42, L.lidCrownH * 0.86],
    [0, L.lidCrownH - 0.008 * S]
  ], radialSeg);
  const lidGlass = markNamedPart(makeMesh('saucepan_lid_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  // Asymmetric brass steam-vent grommet on lid dome
  const ventGeo = new THREE.TorusGeometry(0.012 * S, 0.004 * S, 8, 14);
  const ventMesh = markNamedPart(makeMesh('saucepan_steam_vent', ventGeo, matTrim));
  ventMesh.position.set(rGlass * 0.52, L.lidCrownH * 0.78, lidCenterZ + rGlass * 0.34);
  ventMesh.rotation.set(Math.PI * 0.5 + 0.24, 0, -0.32);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  // Lid center crown escutcheon & arched chef bridge handle
  const knobBaseGeo = makeLatheProfile([
    [0, L.lidCrownH - 0.010 * S],
    [0.036 * S, L.lidCrownH - 0.010 * S],
    [0.034 * S, L.lidCrownH + 0.006 * S],
    [0.026 * S, L.lidCrownH + 0.012 * S],
    [0, L.lidCrownH + 0.012 * S]
  ], 18);
  const knobBase = markNamedPart(makeMesh('saucepan_lid_knob_base', knobBaseGeo, matTrim));
  knobBase.position.set(0, 0, lidCenterZ);
  lidOffset.add(knobBase);
  knobBaseGeo.dispose();

  const lidArchPts = [
    [-0.048 * S, L.lidCrownH - 0.004 * S, lidCenterZ],
    [-0.046 * S, L.lidCrownH + L.knobH * 0.72, lidCenterZ],
    [0, L.lidCrownH + L.knobH, lidCenterZ],
    [0.046 * S, L.lidCrownH + L.knobH * 0.72, lidCenterZ],
    [0.048 * S, L.lidCrownH - 0.004 * S, lidCenterZ]
  ];
  const lidArchGeo = makeTaperedTube(lidArchPts, 0.0095 * S, 16, 10, {
    profile: 'strap',
    aspect: 0.75,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const lidArch = markNamedPart(makeMesh('saucepan_lid_handle', lidArchGeo, matTrim));
  lidOffset.add(lidArch);
  lidArchGeo.dispose();

  const lidGripGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.015 * S, 0.026 * S],
    [0.015 * S, 0.046 * S],
    [0.012 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 14);
  const lidGrip = makeMesh('saucepan_lid_wood_grip', lidGripGeo, matWood);
  lidGrip.rotation.z = -Math.PI * 0.5;
  lidGrip.position.set(-0.036 * S, L.lidCrownH + L.knobH, lidCenterZ);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  const lidRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [lrIdx, lx] of [[-0.020 * S], [0.020 * S]].map((arr, i) => [i + 1, arr[0]])) {
    const lRiv = makeMesh(`saucepan_lid_rivet_${lrIdx}`, lidRivetGeo, matIron);
    lRiv.position.set(lx, L.lidCrownH + 0.012 * S, lidCenterZ);
    lidOffset.add(lRiv);
  }
  lidRivetGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.basinDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH + L.knobH + 0.015 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_saucepan_body',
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