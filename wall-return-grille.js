// Asset: wall_return_grille | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | AlignMode: wall-back
// SSOT: v1.0 | Micro-Kernel: v1.0 | Three.js: r187+

export const meta = {
  id: 'wall_return_grille',
  name: 'Stylized Wall Return Grille',
  pack: 'interior',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'customizable_colorway', 'ventilation_source'],
  sceneTags: ['interior', 'hvac', 'vent', 'architecture', 'grille', 'prop'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    airflow_vfx: 'VFX socket at the center of the grille for warm air or draft particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_white', 'industrial_iron', 'brass_accent']
    },
    grilleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.40,
      max: 1.00,
      step: 0.05
    },
    grilleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.30,
      max: 0.80,
      step: 0.05
    },
    louverCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 5,
      max: 16,
      step: 1
    },
    isOperational: {
      type: 'boolean',
      group: 'state',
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Return Grille',
      values: { colorway: 'brushed_steel', grilleWidth: 0.60, grilleHeight: 0.40, louverCount: 8, isOperational: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bathroom Exhaust Grille',
      values: { colorway: 'matte_white', grilleWidth: 0.40, grilleHeight: 0.30, louverCount: 5, isOperational: true, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hall Return Intake',
      values: { colorway: 'brass_accent', grilleWidth: 1.00, grilleHeight: 0.80, louverCount: 14, isOperational: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Dimly Lit Server Intake',
      values: { colorway: 'industrial_iron', grilleWidth: 0.65, grilleHeight: 0.45, louverCount: 9, isOperational: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Wall Slot Plenum',
      values: { colorway: 'industrial_iron', grilleWidth: 0.90, grilleHeight: 0.35, louverCount: 6, isOperational: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceiling_ventilation_diffuser',
    'industrial_exhaust_fan',
    'floor_heating_grate',
    'pneumatic_wall_thermostat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_white', 'industrial_iron', 'brass_accent'], 'brushed_steel');
  const grilleWidth = clamp(options.grilleWidth, 0.40, 1.00, 0.60);
  const grilleHeight = clamp(options.grilleHeight, 0.30, 0.80, 0.40);
  const louverCount = clamp(options.louverCount, 5, 16, 8);
  const isOperational = options.isOperational !== undefined ? Boolean(options.isOperational) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, grilleWidth, grilleHeight, louverCount, isOperational, nightMode, scale: scaleVal
  });

  const PALETTES = {
    brushed_steel:   { primary: '#A6B2C0', trim: '#738290', core: '#1E232A', rivet: '#B8C4D0' },
    matte_white:     { primary: '#ECEFF1', trim: '#CFD8DC', core: '#141619', rivet: '#ECEFF1' },
    industrial_iron: { primary: '#4A505A', trim: '#2E3238', core: '#0F1114', rivet: '#D4A24C' },
    brass_accent:    { primary: '#D4A24C', trim: '#8E6728', core: '#1F1B14', rivet: '#E6C180' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;

  const S = scaleVal;
  const w = grilleWidth * S;
  const h = grilleHeight * S;
  const d = 0.045 * S; // Profile depth from wall face
  const border = 0.045 * S;
  const recessDepth = 0.025 * S;
  const bevel = 0.006 * S;
  const L = strictLayout({ S, w, h, d, border, recessDepth, bevel });

  const matPrimary = makeMat('mat_grille_primary', 'primary_surface', { color: pal.primary, roughness: 0.32, metalness: 0.52 });
  const matTrim = makeMat('mat_grille_trim', 'secondary_trim', { color: pal.trim, roughness: 0.38, metalness: 0.45 });
  const matCore = makeMat('mat_grille_core', 'stone_mineral', { color: pal.core, roughness: 0.88, metalness: 0.05 });
  const matRivet = makeMat('mat_grille_rivet', 'metal_hardware', { color: pal.rivet, roughness: 0.24, metalness: 0.58 });

  registerStyleUpdater((applied, { matByName }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    if (matByName.mat_grille_primary) matByName.mat_grille_primary.color.set(p.primary);
    if (matByName.mat_grille_trim) matByName.mat_grille_trim.color.set(p.trim);
    if (matByName.mat_grille_core) matByName.mat_grille_core.color.set(p.core);
    if (matByName.mat_grille_rivet) matByName.mat_grille_rivet.color.set(p.rivet);
  });

  // 1. Grille Outer Frame (Wall-mounted recess panel)
  // Wall-back alignment: local z=0 is flush on the wall plane, growing forward into +Z
  const frameGeo = makeRecessedPanel(L.w, L.h, L.d, L.border, L.recessDepth, L.bevel, {
    omitBack: false,
    upAxis: '+y',
    face: '+z'
  });
  const frameMesh = markNamedPart(makeMesh('grille_outer_frame', frameGeo, matPrimary));
  frameMesh.position.set(0, 0, L.d * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // 2. Dark Plenum Core Backing inside the recess
  const coreW = L.w - L.border * 1.95;
  const coreH = L.h - L.border * 1.95;
  const coreD = 0.008 * S;
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(coreW, coreH, coreD, 0.004 * S, 1, 2.2));
  const coreMesh = makeMesh('grille_plenum_core', coreGeo, matCore);
  coreMesh.position.set(0, 0, (L.d - L.recessDepth + coreD * 0.5));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 3. Louvers (horizontal ventilation blades)
  const louverW = coreW * 0.98;
  const louverH = (coreH / louverCount) * 1.20; // Slight overlap
  const louverThick = 0.004 * S;
  const louverDepth = 0.024 * S;

  // Louver blade cross-section (slanted for aerodynamic return block)
  // Slanted downstream design to conceal internal duct plenum
  const louverPoints = [
    [-louverDepth * 0.5, -louverThick * 0.5],
    [louverDepth * 0.5, -louverThick * 0.2],
    [louverDepth * 0.5, louverThick * 0.5],
    [-louverDepth * 0.5, louverThick * 0.2]
  ];
  const louverBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    louverPoints,
    louverW,
    0.001 * S,
    { axis: 'x', cornerRadius: 0.001 * S }
  ));

  const startY = -coreH * 0.5 + louverH * 0.5;
  const stepY = (coreH - louverH) / (louverCount - 1 || 1);

  for (let i = 0; i < louverCount; i++) {
    const lBlade = makeMesh(`grille_louver_${i}`, louverBladeGeo, matTrim);
    // Rotate blade 22.5 degrees downwards to represent standard HVAC grille flow deflection
    lBlade.rotation.x = isOperational ? (Math.PI / 180 * 25) : 0;
    lBlade.position.set(
      0,
      startY + i * stepY,
      L.d - L.recessDepth * 0.65
    );
    animGroup.add(lBlade);
  }
  louverBladeGeo.dispose();

  // 4. Secondary details: Industrial Corner Mounting Rivets/Screws
  const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.004 * S, 8);
  const offsetSlot = 0.016 * S;

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rivet = makeMesh(`grille_screw_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matRivet);
      rivet.rotation.x = Math.PI / 2;
      // Positioned exactly at the corners of the outer trim frame
      rivet.position.set(
        sx * (L.w * 0.5 - offsetSlot),
        sy * (L.h * 0.5 - offsetSlot),
        L.d - 0.002 * S
      );
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // Wall-back alignment sockets & colliders
  addSocket('airflow_vfx', animGroup, [0, 0, L.d], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_grille_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}