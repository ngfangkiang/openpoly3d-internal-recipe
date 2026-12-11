// Asset: ceramic_umbrella_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted hollow glazed-ceramic entryway umbrella stand with brass hardware, interior drain grid, and up to 3 folded umbrellas.
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center (bottom-only)

export const meta = {
  id: 'ceramic_umbrella_stand',
  name: 'Ceramic Umbrella Stand',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'entryway_storage', 'customizable_colorway'],
  sceneTags: ['interior', 'entryway', 'ceramic', 'umbrella', 'stand', 'furniture', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow ceramic vessel for extra umbrellas, walking canes, or rolled maps',
    top_stack: 'Upper rim center anchor for entryway props or decorative toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'cobalt_porcelain', 'terracotta_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.64,
      step: 0.02
    },
    umbrellaCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasSideHooks: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Entryway Stand',
      values: { colorway: 'celadon_jade', accentColor: '', standHeight: 0.54, umbrellaCount: 2, hasSideHooks: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Empty Vessel',
      values: { colorway: 'terracotta_cream', accentColor: '', standHeight: 0.44, umbrellaCount: 0, hasSideHooks: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cobalt Family Stand',
      values: { colorway: 'cobalt_porcelain', accentColor: '', standHeight: 0.64, umbrellaCount: 3, hasSideHooks: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Hallway Glow',
      values: { colorway: 'cobalt_porcelain', accentColor: '#FF9E2C', standHeight: 0.56, umbrellaCount: 2, hasSideHooks: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Terracotta Solo Cane',
      values: { colorway: 'terracotta_cream', accentColor: '#3B8C5A', standHeight: 0.50, umbrellaCount: 1, hasSideHooks: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_entryway_bench',
    'wall_mounted_coat_rack',
    'woven_entryway_doormat',
    'ceramic_floor_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'cobalt_porcelain', 'terracotta_cream'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.44, 0.64, 0.54);
  const umbrellaCount = clampInt(options.umbrellaCount, 0, 3, 2);
  const hasSideHooks = options.hasSideHooks !== undefined ? Boolean(options.hasSideHooks) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, umbrellaCount, hasSideHooks, nightMode, scale: S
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
    celadon_jade: {
      ceramic: '#8FB5A8',
      glazeAccent: '#6F998B',
      rawClay: '#B99A7B',
      saucer: '#6E4726',
      brass: '#D4A24C',
      wood: '#8A5A32',
      rubber: '#343A42',
      umbA: '#C93B4B',
      umbB: '#2F6FD6',
      umbC: '#E2A63C',
      glow: '#FF9E2C'
    },
    cobalt_porcelain: {
      ceramic: '#EEF3F7',
      glazeAccent: '#2A5599',
      rawClay: '#C9B9A6',
      saucer: '#3A414A',
      brass: '#E0B45A',
      wood: '#6B4226',
      rubber: '#2A2F36',
      umbA: '#244C8F',
      umbB: '#C93B4B',
      umbC: '#3B8C5A',
      glow: '#FF9E2C'
    },
    terracotta_cream: {
      ceramic: '#C87355',
      glazeAccent: '#F3E7D3',
      rawClay: '#9E583E',
      saucer: '#5A3A22',
      brass: '#C99642',
      wood: '#7A4E2A',
      rubber: '#38322E',
      umbA: '#3B8C5A',
      umbB: '#D97B38',
      umbC: '#2F6FD6',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const glowHex = resolveHex(accentColor, pal.glow);
  const umbAHex = resolveHex(accentColor, pal.umbA);

  const standH = standHeight * S;
  const footPadH = 0.008 * S;
  const saucerH = 0.032 * S;
  const vesselBaseY = footPadH + 0.014 * S;
  const wallThick = 0.018 * S;
  const rFoot = 0.122 * S;
  const rBelly = 0.156 * S;
  const rNeck = 0.132 * S;
  const rRim = 0.146 * S;
  const rInnerRim = rRim - wallThick;
  const rInnerNeck = rNeck - wallThick;
  const rInnerBelly = rBelly - wallThick;
  const rInnerFloor = rFoot - wallThick * 0.9;
  const rSaucer = rFoot + 0.028 * S;
  const innerFloorLocalY = 0.026 * S;
  const drainMatH = 0.014 * S;
  const innerFloorWorldY = vesselBaseY + innerFloorLocalY + drainMatH;
  const rimWorldY = vesselBaseY + standH;
  const dividerY = vesselBaseY + standH * 0.80;

  const L = strictLayout({
    S, standH, footPadH, saucerH, vesselBaseY, wallThick,
    rFoot, rBelly, rNeck, rRim, rInnerRim, rInnerNeck, rInnerBelly, rInnerFloor, rSaucer,
    innerFloorLocalY, drainMatH, innerFloorWorldY, rimWorldY, dividerY,
    umbrellaCount, hasSideHooks
  });

  const matCeramic = makeMat('mat_ceramic_body', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.48,
    clearcoatRoughness: 0.20,
    hdrClearcoat: 0.72,
    hdrClearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matGlazeAccent = makeMat('mat_ceramic_accent', 'secondary_trim', {
    color: pal.glazeAccent,
    roughness: 0.38,
    metalness: 0.04,
    clearcoat: 0.36,
    clearcoatRoughness: 0.24
  });
  const matRawClay = makeMat('mat_ceramic_foot', 'stone_mineral', {
    color: pal.rawClay,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matSaucer = makeMat('mat_saucer_wood', 'wood_natural', {
    color: pal.saucer,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_wood_handle', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matUmbA = makeMat('mat_umbrella_a', 'cloth_accent', {
    color: umbAHex,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matUmbB = makeMat('mat_umbrella_b', 'cloth_accent', {
    color: pal.umbB,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matUmbC = makeMat('mat_umbrella_c', 'cloth_accent', {
    color: pal.umbC,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_leather_strap', 'secondary_trim', {
    color: '#5A3A22',
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_ambient_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    const uAHex = rHex(applied.accentColor, p.umbA);
    if (matByName.mat_ceramic_body) matByName.mat_ceramic_body.color.set(p.ceramic);
    if (matByName.mat_ceramic_accent) matByName.mat_ceramic_accent.color.set(p.glazeAccent);
    if (matByName.mat_ceramic_foot) matByName.mat_ceramic_foot.color.set(p.rawClay);
    if (matByName.mat_saucer_wood) matByName.mat_saucer_wood.color.set(p.saucer);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_wood_handle) matByName.mat_wood_handle.color.set(p.wood);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_umbrella_a) matByName.mat_umbrella_a.color.set(uAHex);
    if (matByName.mat_umbrella_b) matByName.mat_umbrella_b.color.set(p.umbB);
    if (matByName.mat_umbrella_c) matByName.mat_umbrella_c.color.set(p.umbC);
    if (matByName.mat_ambient_glow) {
      matByName.mat_ambient_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ambient_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_ambient_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);
  const minorSeg = lodSeg(12, 8);

  // 1. Entryway drip saucer plinth + 4 rubberized protective floor pads
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.92, 0],
    [L.rSaucer, L.saucerH * 0.35],
    [L.rSaucer * 1.02, L.saucerH * 0.85],
    [L.rSaucer * 0.96, L.saucerH],
    [L.rFoot + 0.010 * S, L.saucerH],
    [L.rFoot + 0.006 * S, 0.014 * S],
    [0, 0.014 * S]
  ], radialSeg);
  const saucerMesh = markNamedPart(makeMesh('stand_drip_saucer', saucerGeo, matSaucer));
  saucerMesh.position.set(0, L.footPadH, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const padGeo = makeRoundedBox(0.036 * S, L.footPadH + 0.004 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  const rPadOrbit = L.rSaucer * 0.72;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pad = makeMesh(`stand_foot_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(Math.cos(ang) * rPadOrbit, (L.footPadH + 0.004 * S) * 0.5, Math.sin(ang) * rPadOrbit);
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // Subtle recessed entryway night-glow rim tucked cleanly in saucer groove
  const glowRingGeo = new THREE.TorusGeometry(L.rFoot + 0.004 * S, 0.0055 * S, 8, radialSeg);
  const glowRing = markNamedPart(makeMesh('stand_ambient_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.footPadH + L.saucerH + 0.001 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 2. Main hollow double-walled glazed ceramic vessel
  const vesselGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.016 * S],
    [L.rFoot * 0.99, 0.048 * S],
    [L.rBelly * 0.87, L.standH * 0.16],
    [L.rBelly, L.standH * 0.40],
    [L.rBelly * 0.97, L.standH * 0.62],
    [L.rNeck * 1.05, L.standH * 0.78],
    [L.rNeck, L.standH * 0.87],
    [L.rRim, L.standH * 0.955],
    [L.rRim * 0.99, L.standH * 0.985],
    [L.rRim - L.wallThick * 0.45, L.standH],
    [L.rInnerRim, L.standH * 0.985],
    [L.rInnerNeck, L.standH * 0.86],
    [L.rInnerBelly, L.standH * 0.42],
    [L.rInnerFloor, L.innerFloorLocalY + 0.014 * S],
    [L.rInnerFloor * 0.86, L.innerFloorLocalY],
    [0, L.innerFloorLocalY]
  ], radialSeg);
  const vesselMesh = markNamedPart(makeMesh('stand_ceramic_vessel', vesselGeo, matCeramic));
  vesselMesh.position.set(0, L.vesselBaseY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Unglazed raw stoneware foot band for tactile ceramic roughness contrast
  const footRingGeo = makeLatheProfile([
    [L.rFoot * 0.96, 0.008 * S],
    [L.rFoot + 0.004 * S, 0.014 * S],
    [L.rFoot + 0.003 * S, 0.044 * S],
    [L.rFoot * 0.97, 0.050 * S]
  ], radialSeg);
  const footRing = markNamedPart(makeMesh('stand_raw_foot_ring', footRingGeo, matRawClay));
  footRing.position.set(0, L.vesselBaseY, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  // Raised glazed accent relief ribs around belly (8-fold artisanal ceramic fluting)
  const ribCurve = [
    [L.rBelly * 0.86, L.standH * 0.17, 0],
    [L.rBelly * 0.985, L.standH * 0.36, 0],
    [L.rBelly * 0.985, L.standH * 0.54, 0],
    [L.rNeck * 1.04, L.standH * 0.74, 0]
  ];
  const ribGeo = makeTaperedTube(ribCurve, [0.006 * S, 0.011 * S, 0.010 * S, 0.006 * S], 10, 6, { profile: 'd_trim' });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`stand_belly_rib_${i + 1}`, ribGeo, matGlazeAccent);
    rib.position.set(0, L.vesselBaseY, 0);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Brass neck collar + upper rim guard ring
  const collarGeo = new THREE.TorusGeometry(L.rNeck + 0.002 * S, 0.0085 * S, 8, radialSeg);
  const collarMesh = markNamedPart(makeMesh('stand_neck_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.vesselBaseY + L.standH * 0.87, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rimTrimGeo = new THREE.TorusGeometry(L.rRim - L.wallThick * 0.45, 0.0065 * S, 8, radialSeg);
  const rimTrimMesh = markNamedPart(makeMesh('stand_lip_trim', rimTrimGeo, matBrass));
  rimTrimMesh.rotation.x = Math.PI * 0.5;
  rimTrimMesh.position.set(0, L.rimWorldY + 0.002 * S, 0);
  animGroup.add(rimTrimMesh);
  rimTrimGeo.dispose();

  // 4. Interior brass umbrella divider crossbars (top-down visual interest)
  makeStrutBetween('stand_divider_bar_x', [-L.rInnerNeck, L.dividerY, 0], [L.rInnerNeck, L.dividerY, 0], 0.0055 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('stand_divider_bar_z', [0, L.dividerY, -L.rInnerNeck], [0, L.dividerY, L.rInnerNeck], 0.0055 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
  const dividerHub = makeMesh('stand_divider_hub', new THREE.SphereGeometry(0.011 * S, 10, 8), matBrass);
  dividerHub.position.set(0, L.dividerY, 0);
  animGroup.add(dividerHub);

  // Interior removable rubber drain mat + slats at bottom of cavity
  const drainDiscGeo = makeLatheProfile([
    [0, 0], [L.rInnerFloor * 0.88, 0], [L.rInnerFloor * 0.88, L.drainMatH * 0.55], [0, L.drainMatH * 0.55]
  ], minorSeg);
  const drainDisc = makeMesh('stand_inner_drain_mat', drainDiscGeo, matRubber);
  drainDisc.position.set(0, L.vesselBaseY + L.innerFloorLocalY, 0);
  animGroup.add(drainDisc);
  drainDiscGeo.dispose();

  const slatGeo = makeRoundedBox(L.rInnerFloor * 1.38, L.drainMatH * 0.55, 0.012 * S, 0.002 * S, 1, 2.2);
  for (const [idx, sz] of [[1, -0.036 * S], [2, 0], [3, 0.036 * S]]) {
    const slat = makeMesh(`stand_inner_drain_slat_${idx}`, slatGeo, matRubber);
    slat.position.set(0, L.vesselBaseY + L.innerFloorLocalY + L.drainMatH * 0.72, sz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 5. Front ceramic medallion crest (+Z) & Back artisan kiln seal (-Z) for 360-degree polish
  const rMedallion = 0.044 * S;
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [rMedallion, -0.006 * S], [rMedallion * 1.04, 0.003 * S], [rMedallion * 0.94, 0.008 * S], [0, 0.008 * S]
  ], minorSeg));
  const frontMedallion = markNamedPart(makeMesh('stand_medallion_frame_f', medallionGeo, matBrass));
  frontMedallion.rotation.x = Math.PI * 0.5;
  frontMedallion.position.set(0, L.vesselBaseY + L.standH * 0.52, L.rBelly - 0.003 * S);
  animGroup.add(frontMedallion);

  const matCrestDecal = makeCanvasDecal('mat_stand_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A5599';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A5599';
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.5 + Math.sin(a) * h * 0.18, w * 0.09, h * 0.045, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.10 });
  mountSurfaceDecal('stand_medallion_decal_f', frontMedallion, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backSealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.012 * S, 0.005 * S, 1, 2.6));
  const backSeal = markNamedPart(makeMesh('stand_kiln_stamp_frame_b', backSealGeo, matRawClay));
  backSeal.position.set(0, L.vesselBaseY + L.standH * 0.24, -(L.rBelly * 0.91 - 0.002 * S));
  animGroup.add(backSeal);

  const matKilnDecal = makeCanvasDecal('mat_kiln_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6D5BE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN 1924', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 160, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('stand_kiln_stamp_decal_b', backSeal, matKilnDecal, [0.058 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  medallionGeo.dispose();
  backSealGeo.dispose();

  // 6. Optional brass side lug mounts + ring hooks (structure knob: hasSideHooks)
  if (L.hasSideHooks) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.048 * S, 0.034 * S, 0.008 * S, 2, 2.4));
    const hookRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const lugY = L.vesselBaseY + L.standH * 0.70;
    const rWallAtLug = L.rBelly * 0.93;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lug = markNamedPart(makeMesh(`stand_side_lug_${tag}`, lugGeo, matBrass));
      lug.position.set(sgn * (rWallAtLug + 0.004 * S), lugY, 0);
      animGroup.add(lug);

      const rivet = makeMesh(`stand_side_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sgn * (rWallAtLug + 0.017 * S), lugY + 0.010 * S, 0);
      animGroup.add(rivet);

      const ring = markNamedPart(makeMesh(`stand_side_hook_${tag}`, hookRingGeo, matBrass));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.z = sgn * 0.16;
      ring.position.set(sgn * (rWallAtLug + 0.018 * S), lugY - 0.024 * S, 0);
      animGroup.add(ring);
    }
    lugGeo.dispose();
    hookRingGeo.dispose();
    rivetGeo.dispose();
  }

  // 7. Optional folded umbrellas nested inside hollow ceramic vessel (structure knob: umbrellaCount)
  if (L.umbrellaCount > 0) {
    const umbSpecs = [
      {
        tag: 'classic',
        matCanopy: matUmbA,
        azRad: 0.55,
        totalLen: Math.max(L.standH + 0.24 * S, 0.78 * S),
        rCanopyMax: 0.030 * S,
        handleStyle: 'j_hook'
      },
      {
        tag: 'compact',
        matCanopy: matUmbB,
        azRad: 2.65,
        totalLen: Math.max(L.standH + 0.15 * S, 0.68 * S),
        rCanopyMax: 0.027 * S,
        handleStyle: 'pommel_loop'
      },
      {
        tag: 'parasol',
        matCanopy: matUmbC,
        azRad: 4.65,
        totalLen: Math.max(L.standH + 0.28 * S, 0.82 * S),
        rCanopyMax: 0.025 * S,
        handleStyle: 'brass_crook'
      }
    ];

    const dyRim = L.rimWorldY - L.innerFloorWorldY;
    for (let uIdx = 0; uIdx < L.umbrellaCount; uIdx++) {
      const spec = umbSpecs[uIdx];
      const uGroup = makeGroup(`umbrella_${spec.tag}_group`);

      const rBaseOffset = 0.022 * S;
      const rRimTarget = Math.max(0.030 * S, L.rInnerNeck - spec.rCanopyMax - 0.014 * S);
      const bx = Math.cos(spec.azRad + Math.PI) * rBaseOffset;
      const bz = Math.sin(spec.azRad + Math.PI) * rBaseOffset;
      const tx = Math.cos(spec.azRad) * rRimTarget;
      const tz = Math.sin(spec.azRad) * rRimTarget;

      const leanDx = tx - bx;
      const leanDz = tz - bz;
      const leanDist = Math.hypot(leanDx, leanDz);
      const leanRad = Math.atan2(leanDist, dyRim);
      const leanYaw = Math.atan2(leanDx, leanDz);

      uGroup.position.set(bx, L.innerFloorWorldY + 0.004 * S, bz);
      uGroup.rotation.order = 'YXZ';
      uGroup.rotation.y = leanYaw;
      uGroup.rotation.x = leanRad;
      animGroup.add(uGroup);

      const ferruleH = 0.068 * S;
      const canopyStartY = ferruleH;
      const canopyLen = Math.min(spec.totalLen * 0.66, L.standH * 0.96);
      const canopyEndY = canopyStartY + canopyLen;
      const shaftTopY = spec.totalLen - 0.08 * S;

      // Brass ferrule tip seated on interior drain mat
      const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.005 * S, 0.004 * S],
        [0.0085 * S, ferruleH],
        [0, ferruleH]
      ], 10);
      const ferruleMesh = makeMesh(`umb_${spec.tag}_ferrule`, ferruleGeo, matBrass);
      uGroup.add(ferruleMesh);
      ferruleGeo.dispose();

      // Rolled folded fabric canopy
      const canopyGeo = makeLatheProfile([
        [0, canopyStartY],
        [0.011 * S, canopyStartY + 0.015 * S],
        [spec.rCanopyMax * 0.92, canopyStartY + canopyLen * 0.28],
        [spec.rCanopyMax, canopyStartY + canopyLen * 0.56],
        [spec.rCanopyMax * 0.88, canopyStartY + canopyLen * 0.84],
        [0.015 * S, canopyEndY],
        [0, canopyEndY]
      ], 12);
      const canopyMesh = markNamedPart(makeMesh(`umb_${spec.tag}_canopy`, canopyGeo, spec.matCanopy));
      uGroup.add(canopyMesh);
      canopyGeo.dispose();

      // Leather cinch tie-strap + brass snap button around canopy belly
      const strapY = canopyStartY + canopyLen * 0.54;
      const strapGeo = new THREE.TorusGeometry(spec.rCanopyMax + 0.001 * S, 0.0055 * S, 8, 14);
      const strapMesh = makeMesh(`umb_${spec.tag}_strap`, strapGeo, matStrap);
      strapMesh.rotation.x = Math.PI * 0.5;
      strapMesh.position.set(0, strapY, 0);
      uGroup.add(strapMesh);
      strapGeo.dispose();

      const snapMesh = makeMesh(`umb_${spec.tag}_clasp`, new THREE.SphereGeometry(0.0065 * S, 8, 6), matBrass);
      snapMesh.position.set(0, strapY, spec.rCanopyMax + 0.005 * S);
      uGroup.add(snapMesh);

      // Upper wooden shaft emerging from canopy
      const shaftGeo = makeLatheProfile([
        [0, canopyEndY - 0.015 * S],
        [0.0095 * S, canopyEndY - 0.015 * S],
        [0.0095 * S, shaftTopY],
        [0, shaftTopY]
      ], 10);
      const shaftMesh = makeMesh(`umb_${spec.tag}_shaft`, shaftGeo, matWood);
      uGroup.add(shaftMesh);
      shaftGeo.dispose();

      // Sculpted handle tailored to each umbrella silhouette
      if (spec.handleStyle === 'j_hook') {
        const hookPts = [
          [0, shaftTopY - 0.01 * S, 0],
          [0, shaftTopY + 0.048 * S, 0.004 * S],
          [0, shaftTopY + 0.088 * S, 0.026 * S],
          [0, shaftTopY + 0.095 * S, 0.062 * S],
          [0, shaftTopY + 0.066 * S, 0.086 * S],
          [0, shaftTopY + 0.028 * S, 0.082 * S]
        ];
        const hookGeo = makeTaperedTube(hookPts, [0.012 * S, 0.0135 * S, 0.014 * S, 0.0135 * S, 0.0125 * S, 0.010 * S], 14, 10, { capEnds: true });
        const hookMesh = markNamedPart(makeMesh(`umb_${spec.tag}_handle`, hookGeo, matWood));
        uGroup.add(hookMesh);
        hookGeo.dispose();
      } else if (spec.handleStyle === 'pommel_loop') {
        const pommelGeo = makeLatheProfile([
          [0, shaftTopY - 0.008 * S],
          [0.014 * S, shaftTopY],
          [0.020 * S, shaftTopY + 0.032 * S],
          [0.018 * S, shaftTopY + 0.064 * S],
          [0.011 * S, shaftTopY + 0.078 * S],
          [0, shaftTopY + 0.082 * S]
        ], 12);
        const pommelMesh = markNamedPart(makeMesh(`umb_${spec.tag}_handle`, pommelGeo, matWood));
        uGroup.add(pommelMesh);
        pommelGeo.dispose();

        const cordPts = [
          [0, shaftTopY + 0.072 * S, 0.008 * S],
          [0.022 * S, shaftTopY + 0.056 * S, 0.026 * S],
          [0.014 * S, shaftTopY + 0.016 * S, 0.042 * S],
          [-0.012 * S, shaftTopY + 0.022 * S, 0.036 * S],
          [0, shaftTopY + 0.070 * S, 0.008 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 12, 6, { closed: true });
        const cordMesh = makeMesh(`umb_${spec.tag}_wrist_cord`, cordGeo, matStrap);
        uGroup.add(cordMesh);
        cordGeo.dispose();
      } else {
        const crookPts = [
          [0, shaftTopY - 0.01 * S, 0],
          [0, shaftTopY + 0.045 * S, 0.006 * S],
          [0, shaftTopY + 0.082 * S, 0.030 * S],
          [0, shaftTopY + 0.082 * S, 0.064 * S],
          [0, shaftTopY + 0.052 * S, 0.078 * S]
        ];
        const crookGeo = makeTaperedTube(crookPts, [0.011 * S, 0.012 * S, 0.0125 * S, 0.012 * S, 0.013 * S], 12, 10, { capEnds: true });
        const crookMesh = markNamedPart(makeMesh(`umb_${spec.tag}_handle`, crookGeo, matBrass));
        uGroup.add(crookMesh);
        crookGeo.dispose();
      }
    }
  }

  addSocket('interior_socket', animGroup, [0, L.innerFloorWorldY + L.standH * 0.48, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.rimWorldY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ceramic_umbrella_stand',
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