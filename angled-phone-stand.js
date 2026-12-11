// Asset: angled_phone_stand | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Vinyl Chibi Style

export const meta = {
  id: 'angled_phone_stand',
  name: 'Angled Phone Stand',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.12,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_furniture', 'tabletop_decor', 'customizable_colorway'],
  sceneTags: ['office', 'tech', 'desk', 'accessory', 'gadget', 'stand'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the phone support ledge for placing a miniaturized screen or phone accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_aluminum',
      options: ['brushed_aluminum', 'cozy_walnut', 'neon_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.08,
      min: 0.06,
      max: 0.11,
      step: 0.01
    },
    cradleAngle: {
      type: 'number',
      group: 'structure',
      default: 20,
      min: 10,
      max: 35,
      step: 5
    },
    hasCableGrommet: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Minimal Brushed Aluminum Stand',
      values: { colorway: 'brushed_aluminum', accentColor: '', standWidth: 0.08, cradleAngle: 20, hasCableGrommet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultra Compact Phone Stand',
      values: { colorway: 'cozy_walnut', accentColor: '', standWidth: 0.06, cradleAngle: 15, hasCableGrommet: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Tablet Stand',
      values: { colorway: 'brushed_aluminum', accentColor: '', standWidth: 0.11, cradleAngle: 25, hasCableGrommet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Charging Dock',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', standWidth: 0.09, cradleAngle: 20, hasCableGrommet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Steep Artisan Stand',
      values: { colorway: 'cozy_walnut', accentColor: '#FF9E2C', standWidth: 0.08, cradleAngle: 30, hasCableGrommet: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_desk_organizer',
    'minimalist_keyboard_mouse',
    'smart_desk_lamp',
    'workspace_monitor_arm'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  // 1. Parameter Normalization
  const colorway = pick(options.colorway, ['brushed_aluminum', 'cozy_walnut', 'neon_cyber'], 'brushed_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.06, 0.11, 0.08);
  const cradleAngle = clamp(options.cradleAngle, 10, 35, 20);
  const hasCableGrommet = options.hasCableGrommet !== undefined ? Boolean(options.hasCableGrommet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, standWidth, cradleAngle, hasCableGrommet, nightMode, scale: scaleVal
  });

  // 2. Material & Color Palettes (60-30-10 Rule)
  const PALETTES = {
    brushed_aluminum: { base: '#D2D7DF', grip: '#3A414A', trim: '#EBEFF5', glow: '#FFF6E5' },
    cozy_walnut:      { base: '#5D4037', grip: '#2E1C0C', trim: '#D4A24C', glow: '#FF9E2C' },
    neon_cyber:       { base: '#1D212A', grip: '#0B0D13', trim: '#FF3B6B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_aluminum;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    width: standWidth * S,
    baseDepth: 0.10 * S,
    baseHeight: 0.012 * S,
    pillarHeight: 0.08 * S,
    lipHeight: 0.02 * S,
    lipDepth: 0.015 * S,
    angleRad: (cradleAngle * Math.PI) / 180
  });

  // 3. Materials Creation
  const matBase = makeMat('mat_stand_base', 'primary_surface', {
    color: pal.base,
    roughness: colorway === 'cozy_walnut' ? 0.76 : 0.28,
    metalness: colorway === 'cozy_walnut' ? 0.03 : 0.55,
    hdrMetalness: colorway === 'cozy_walnut' ? 0.05 : 0.88
  });

  const matGrip = makeMat('mat_stand_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.10,
    microKind: 'rubber'
  });

  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });

  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.15,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_aluminum;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_base) {
      matByName.mat_stand_base.color.set(p.base);
      matByName.mat_stand_base.roughness = applied.colorway === 'cozy_walnut' ? 0.76 : 0.28;
      matByName.mat_stand_base.metalness = applied.colorway === 'cozy_walnut' ? 0.03 : 0.55;
    }
    if (matByName.mat_stand_grip) matByName.mat_stand_grip.color.set(p.grip);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.50);
    }
  });

  // 4. Base Footing Structure (Big-Medium-Small Massing)
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.baseHeight, L.baseDepth, 0.006 * S, 1, 3.2));
  const baseMesh = markNamedPart(makeMesh('stand_base_foot', baseGeo, matBase));
  baseMesh.position.set(0, L.baseHeight * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubberized grip feet under the stand (Asymmetry / tertiary details)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.003 * S, 0.016 * S, 0.002 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.width * 0.4 - 0.004 * S), -L.baseHeight * 0.5 - 0.0015 * S, sz * (L.baseDepth * 0.4 - 0.004 * S));
      baseMesh.add(foot);
    }
  }
  footGeo.dispose();

  // 5. Angular Backing Column
  const backLineZ = L.baseDepth * 0.25;
  const topPivotY = L.pillarHeight;
  const topPivotZ = -L.baseDepth * 0.15;

  const pillarExtrudePoints = [
    [-0.012 * S, 0],
    [-0.025 * S, L.baseHeight * 0.5],
    [topPivotZ - 0.015 * S, topPivotY],
    [topPivotZ + 0.010 * S, topPivotY],
    [0.020 * S, L.baseHeight * 0.5],
    [0.012 * S, 0]
  ];
  const pillarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    pillarExtrudePoints,
    L.width * 0.72,
    0.004 * S,
    { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const pillarMesh = markNamedPart(makeMesh('stand_supporting_pillar', pillarGeo, matBase));
  pillarMesh.position.set(0, L.baseHeight * 0.5, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // 6. Angled Cradle Platform (Supporting Backrest)
  const backrestGroup = makeOffsetGroup(animGroup, 'backrest_rotation_frame', {
    pos: [0, topPivotY, topPivotZ],
    rot: [L.angleRad, 0, 0]
  });

  const cradleL = 0.09 * S;
  const cradleBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.95, 0.006 * S, cradleL, 0.002 * S, 1, 3.2));
  const cradleBackMesh = markNamedPart(makeMesh('stand_cradle_back', cradleBackGeo, matBase));
  // Place cradle centering around the bracket frame
  cradleBackMesh.position.set(0, 0, cradleL * 0.2);
  backrestGroup.add(cradleBackMesh);
  cradleBackGeo.dispose();

  // 7. Retaining Lip & Front Guard
  const lipExtrudePoints = [
    [-0.003 * S, 0],
    [-0.003 * S, L.lipHeight],
    [L.lipDepth, L.lipHeight],
    [L.lipDepth, 0],
    [0, 0]
  ];
  const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    lipExtrudePoints,
    L.width * 0.95,
    0.004 * S,
    { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lipMesh = markNamedPart(makeMesh('stand_cradle_lip', lipGeo, matBase));
  lipMesh.position.set(0, 0.003 * S, cradleL * 0.7);
  backrestGroup.add(lipMesh);
  lipGeo.dispose();

  // Inner silicone protective pads (Tertiary details)
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.85, 0.001 * S, cradleL * 0.75, 0.001 * S, 1, 2.0));
  const innerPad = makeMesh('stand_silicone_pad', padGeo, matGrip);
  innerPad.position.set(0, 0.0035 * S, cradleL * 0.15);
  backrestGroup.add(innerPad);
  padGeo.dispose();

  // 8. Dynamic Cable Grommet Hole (If enabled in structure options)
  if (hasCableGrommet) {
    const grommetRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.004 * S, 0.016 * S, 0.002 * S, 1, 3.0));
    const grommetRim = makeMesh('stand_cable_grommet', grommetRimGeo, matGrip);
    grommetRim.position.set(0, topPivotY * 0.38, -0.012 * S);
    animGroup.add(grommetRim);
    grommetRimGeo.dispose();
  }

  // 9. Emissive Status Strip (Neon / Accent Glow for Night Mode)
  const neonStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.002 * S, 0.004 * S, 0.001 * S, 1, 2.0));
  const neonStrip = makeMesh('stand_status_glow_bar', neonStripGeo, matGlow, false);
  neonStrip.position.set(0, -L.baseHeight * 0.1, L.baseDepth * 0.48);
  baseMesh.add(neonStrip);
  neonStripGeo.dispose();

  // Decal Brand Graphic on the bottom base plate
  const matBrandDecal = makeCanvasDecal('mat_stand_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = colorway === 'cozy_walnut' ? '#D4A24C' : '#525964';
    ctx2d.font = 'bold 22px Helvetica, Arial';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLY3D', w * 0.5, h * 0.5, w - 16);
  }, { width: 128, height: 64, roughness: 0.35, metalness: 0.2 });

  mountSurfaceDecal('stand_brand_logo', baseMesh, matBrandDecal, [0.045 * S, 0.022 * S], {
    face: '+y',
    offsetUV: [0, L.baseDepth * 0.28],
    surfaceOffset: 0.001 * S,
    parent: animGroup
  });

  // 10. Sockets & Physics Colliders Setup
  addSocket('tabletop_center', backrestGroup, [0, 0.01 * S, cradleL * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_phone_stand_base',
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