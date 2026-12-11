// Asset: cafe_striped_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Parisian bistro striped retractable awning with scalloped valance, pneumatic arms, brass crank & festoon lights.

export const meta = {
  id: 'cafe_striped_awning',
  name: 'Cafe Striped Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'retractable_canopy', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['cafe', 'awning', 'striped', 'storefront', 'bistro', 'signage', 'canopy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor centered on the wrought-iron ledger plate',
    top_stack: 'Upper protective rain-hood ledge for secondary cafe signs or perches',
    slot_1: 'Left under-awning hanging hook for planters, lanterns, or hanging menus',
    slot_2: 'Right under-awning hanging hook for planters, lanterns, or hanging menus'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parisian_crimson',
      options: ['parisian_crimson', 'emerald_bistro', 'mediterranean_navy', 'sunlit_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    awningWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.60,
      max: 3.20,
      step: 0.20
    },
    hasStringLights: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Parisian Crimson Bistro',
      values: { colorway: 'parisian_crimson', accentColor: '', awningWidth: 2.40, hasStringLights: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Window',
      values: { colorway: 'emerald_bistro', accentColor: '', awningWidth: 1.60, hasStringLights: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boulevard Terrace',
      values: { colorway: 'mediterranean_navy', accentColor: '', awningWidth: 3.20, hasStringLights: true, openAmount: 0.2, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'parisian_crimson', accentColor: '#FF9E2C', awningWidth: 2.60, hasStringLights: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sunlit Raised Canopy',
      values: { colorway: 'sunlit_ochre', accentColor: '#FFD166', awningWidth: 2.80, hasStringLights: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bistro_patio_table',
    'cafe_chalkboard_sign',
    'wall_mounted_bistro_lamp',
    'wrought_iron_planter_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    buildTelescopingPiston, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parisian_crimson', 'emerald_bistro', 'mediterranean_navy', 'sunlit_ochre'], 'parisian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.60, 3.20, 2.40);
  const hasStringLights = options.hasStringLights !== undefined ? Boolean(options.hasStringLights) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasStringLights, openAmount, nightMode, scale: scaleVal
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
    parisian_crimson:   { stripeA: '#C93B4B', stripeB: '#FFF6E5', iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', glow: '#FF9E2C', plaque: '#2D1E1B' },
    emerald_bistro:     { stripeA: '#2E6F40', stripeB: '#F7EFE0', iron: '#2F3540', brass: '#E0B050', wood: '#6E4726', glow: '#FFD166', plaque: '#1D2F24' },
    mediterranean_navy: { stripeA: '#2B5B9E', stripeB: '#F4F7FA', iron: '#38424D', brass: '#D8A84E', wood: '#9C6B3F', glow: '#FFAE42', plaque: '#1B283C' },
    sunlit_ochre:       { stripeA: '#D47A2A', stripeB: '#FFF4DF', iron: '#433A34', brass: '#C9953B', wood: '#7A4E2D', glow: '#FFB347', plaque: '#332419' }
  };
  const pal = PALETTES[colorway] || PALETTES.parisian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const w = awningWidth * S;
  const halfW = w * 0.5;
  const proj = 1.12 * S;
  const slopeAngle = 0.48;
  const cosS = Math.cos(slopeAngle);
  const sinS = Math.sin(slopeAngle);
  const ledgerH = 0.22 * S;
  const ledgerD = 0.055 * S;
  const hingeY = 0.78 * S;
  const hingeZ = ledgerD + 0.048 * S;
  const hoodD = 0.20 * S;
  const hoodH = 0.045 * S;
  const hoodY = hingeY + 0.088 * S;
  const rRoller = 0.044 * S;
  const rFrontBar = 0.022 * S;
  const valanceH = 0.19 * S;
  const noseY = -proj * sinS;
  const noseZ = proj * cosS;
  const bracketX = halfW - 0.12 * S;
  const rawStripes = Math.round(awningWidth / 0.26);
  const stripeCount = Math.max(7, Math.min(13, rawStripes % 2 === 0 ? rawStripes + 1 : rawStripes));
  const stripeW = w / stripeCount;
  const bulbCount = Math.max(5, Math.min(9, Math.round(awningWidth / 0.38)));

  const L = strictLayout({
    S, w, halfW, proj, slopeAngle, cosS, sinS,
    ledgerH, ledgerD, hingeY, hingeZ, hoodD, hoodH, hoodY,
    rRoller, rFrontBar, valanceH, noseY, noseZ, bracketX,
    stripeCount, stripeW, bulbCount
  });

  const matCanvasA = makeMat('mat_awning_stripe_a', 'primary_surface', {
    color: pal.stripeA,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matCanvasB = makeMat('mat_awning_stripe_b', 'cloth_accent', {
    color: pal.stripeB,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_awning_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: '#FFF8E8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_bulb_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_cafe_sign_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = pal.plaque;
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.45)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, cw - 36, ch - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFÉ BISTRO', cw * 0.5, ch * 0.52, cw - 72);
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(42, ch * 0.5, 6, 0, Math.PI * 2);
    ctx2d.arc(cw - 42, ch * 0.5, 6, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 128,
    roughness: 0.36,
    metalness: 0.15,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parisian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_bulb_filament) {
      matByName.mat_bulb_filament.color.set(gHex);
      setDayEmissive(matByName.mat_bulb_filament, gHex, 0.16);
      setNightEmissive(matByName.mat_bulb_filament, gHex, 1.75);
    }
    if (matByName.mat_cafe_sign_decal) {
      setDayEmissive(matByName.mat_cafe_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_cafe_sign_decal, gHex, 0.32);
    }
  });

  const smooth = roleProfile.smoothness || 2.35;

  // ---- Primary Stationary Wall Assembly ----
  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.10 * S, L.ledgerH, L.ledgerD, 0.012 * S, 2, smooth));
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.hingeY + 0.01 * S, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const ironRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.13 * S, 0.042 * S, L.ledgerD + 0.018 * S, 0.008 * S, 1, 3.0));
  const topRail = makeMesh('awning_ledger_rail_top', ironRailGeo, matIron);
  topRail.position.set(0, L.hingeY + L.ledgerH * 0.44, L.ledgerD * 0.5 + 0.004 * S);
  animGroup.add(topRail);
  const botRail = makeMesh('awning_ledger_rail_bot', ironRailGeo, matIron);
  botRail.position.set(0, L.hingeY - L.ledgerH * 0.40, L.ledgerD * 0.5 + 0.004 * S);
  animGroup.add(botRail);
  ironRailGeo.dispose();

  // Back-3/4 engineered anchor cleats & hex bolts
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.ledgerH * 0.86, 0.018 * S, 0.004 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  for (const [ci, cx] of [-L.halfW + 0.16 * S, 0, L.halfW - 0.16 * S].entries()) {
    const cleat = makeMesh(`awning_rear_cleat_${ci + 1}`, cleatGeo, matIron);
    cleat.position.set(cx, L.hingeY + 0.01 * S, 0.009 * S);
    animGroup.add(cleat);
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`awning_rear_bolt_${ci + 1}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(cx, L.hingeY + 0.01 * S + sy * 0.056 * S, 0.006 * S);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  // Protective top rain hood + chamfered drip lip
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.14 * S, L.hoodH, L.hoodD, 0.012 * S, 2, smooth));
  const hoodMesh = markNamedPart(makeMesh('awning_rain_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.hoodY, L.hoodD * 0.5);
  hoodMesh.rotation.x = 0.14;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const dripLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.16 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 3.0));
  const dripLip = makeMesh('awning_hood_drip_lip', dripLipGeo, matBrass);
  dripLip.position.set(0, L.hoodY - 0.022 * S, L.hoodD + 0.004 * S);
  animGroup.add(dripLip);
  dripLipGeo.dispose();

  // Roller drum + rolled fabric collar
  const rollerGeo = makeLatheProfile([
    [0, -L.halfW - 0.04 * S],
    [L.rRoller * 0.72, -L.halfW - 0.04 * S],
    [L.rRoller * 0.72, -L.halfW],
    [L.rRoller, -L.halfW],
    [L.rRoller, L.halfW],
    [L.rRoller * 0.72, L.halfW],
    [L.rRoller * 0.72, L.halfW + 0.04 * S],
    [0, L.halfW + 0.04 * S]
  ], 16);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_tube', rollerGeo, matCanvasA));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  rollerMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  // Wrought-iron wall brackets + decorative S-scroll corbels
  const wallPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.045 * S, 0.10 * S],
    [0.045 * S, 0.10 * S],
    [0.036 * S, -0.58 * S],
    [0, -0.64 * S],
    [-0.036 * S, -0.58 * S]
  ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));

  const collarGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.056 * S, -0.026 * S],
    [0.062 * S, 0],
    [0.056 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 14);

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;

    const plate = markNamedPart(makeMesh(`awning_wall_bracket_${tag}`, wallPlateGeo, matIron));
    plate.position.set(bx, L.hingeY - 0.02 * S, 0.024 * S);
    animGroup.add(plate);

    const drumCap = makeMesh(`awning_roller_cap_${tag}`, collarGeo, matBrass);
    drumCap.rotation.z = -Math.PI * 0.5;
    drumCap.position.set(sx * (L.halfW + 0.032 * S), L.hingeY, L.hingeZ);
    animGroup.add(drumCap);

    const scrollGeo = makeTaperedTube([
      [bx, L.hingeY - 0.54 * S, 0.035 * S],
      [bx, L.hingeY - 0.44 * S, 0.18 * S],
      [bx, L.hingeY - 0.28 * S, 0.22 * S],
      [bx, L.hingeY - 0.14 * S, 0.11 * S],
      [bx, L.hingeY - 0.04 * S, 0.05 * S]
    ], [0.013 * S, 0.015 * S, 0.014 * S, 0.012 * S, 0.013 * S], 14, 8, { profile: 'rect', squareness: 0.7 });
    const scroll = makeMesh(`awning_corbel_scroll_${tag}`, scrollGeo, matIron);
    animGroup.add(scroll);
    scrollGeo.dispose();

    const lowerHub = makeMesh(`awning_arm_wall_hub_${tag}`, rivetGeo, matBrass);
    lowerHub.scale.set(2.1, 2.1, 2.1);
    lowerHub.position.set(bx, L.hingeY - 0.50 * S, 0.052 * S);
    animGroup.add(lowerHub);

    for (const ry of [0.06 * S, -0.26 * S, -0.56 * S]) {
      const rv = makeMesh(`awning_bracket_rivet_${tag}_${Math.round((ry / S) * 100)}`, rivetGeo, matBrass);
      rv.position.set(bx, L.hingeY + ry, 0.042 * S);
      animGroup.add(rv);
    }
  }
  wallPlateGeo.dispose();
  collarGeo.dispose();

  // Asymmetric Hero Detail (-X side): Brass manual crank gearbox & looped eyelet
  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.11 * S, 0.086 * S, 0.014 * S, 2, 2.8));
  const gearBox = markNamedPart(makeMesh('awning_crank_gearbox', gearBoxGeo, matBrass));
  gearBox.position.set(-L.halfW - 0.055 * S, L.hingeY - 0.015 * S, L.hingeZ + 0.01 * S);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const crankShaft = makeStrutBetween(
    'awning_crank_shaft',
    [-L.halfW - 0.055 * S, L.hingeY - 0.055 * S, L.hingeZ + 0.01 * S],
    [-L.halfW - 0.055 * S, L.hingeY - 0.16 * S, L.hingeZ + 0.01 * S],
    0.010 * S,
    matIron,
    { embed: 0.012 * S, parent: animGroup }
  );
  markNamedPart(crankShaft);

  const crankEye = makeMesh('awning_crank_eyelet', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14), matBrass);
  crankEye.position.set(-L.halfW - 0.055 * S, L.hingeY - 0.18 * S, L.hingeZ + 0.01 * S);
  animGroup.add(crankEye);

  // ---- Articulated Retractable Awning Canopy (Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'awning_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 8] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.65, 0, 0] });

  // Alternating 3D pillowed fabric stripes + scalloped front valance flaps
  const slatGeo = makeRoundedBox(L.stripeW - 0.003 * S, 0.036 * S, L.proj + 0.03 * S, 0.014 * S, 2, 2.25);
  const halfScallopW = (L.stripeW - 0.004 * S) * 0.5;
  const scPts = [];
  scPts.push([-halfScallopW, 0]);
  scPts.push([halfScallopW, 0]);
  scPts.push([halfScallopW, -L.valanceH * 0.52]);
  const scSegs = 8;
  for (let k = 0; k <= scSegs; k++) {
    const a = (k / scSegs) * Math.PI;
    const px = Math.cos(a) * halfScallopW;
    const py = -L.valanceH * 0.52 - Math.sin(a) * (L.valanceH * 0.48);
    scPts.push([px, py]);
  }
  const valanceGeo = makeBeveledExtrude(scPts, 0.020 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });

  const trimBeadGeo = new THREE.TorusGeometry(halfScallopW * 0.94, 0.0065 * S, 6, 12, Math.PI);
  let centerValanceMesh = null;

  for (let i = 0; i < L.stripeCount; i++) {
    const xPos = -L.halfW + (i + 0.5) * L.stripeW;
    const matStripe = i % 2 === 0 ? matCanvasA : matCanvasB;
    const slat = makeMesh(`awning_stripe_${i + 1}`, slatGeo, matStripe);
    slat.position.set(xPos, L.noseY * 0.5 + 0.018 * S, L.noseZ * 0.5);
    slat.rotation.x = L.slopeAngle;
    lidOffset.add(slat);

    const flap = makeMesh(`awning_valance_${i + 1}`, valanceGeo, matStripe);
    flap.position.set(xPos, L.noseY + 0.008 * S, L.noseZ + 0.006 * S);
    lidOffset.add(flap);

    const bead = makeMesh(`awning_valance_piping_${i + 1}`, trimBeadGeo, matBrass);
    bead.rotation.z = Math.PI;
    bead.position.set(xPos, L.noseY - L.valanceH * 0.50, L.noseZ + 0.016 * S);
    lidOffset.add(bead);

    if (i === Math.floor(L.stripeCount / 2)) {
      centerValanceMesh = flap;
    }
  }
  slatGeo.dispose();
  valanceGeo.dispose();
  trimBeadGeo.dispose();

  // Front structural tension bar + lathe-turned brass acorn finials
  const frontBarGeo = makeLatheProfile([
    [0, -L.halfW - 0.05 * S],
    [L.rFrontBar, -L.halfW - 0.05 * S],
    [L.rFrontBar, L.halfW + 0.05 * S],
    [0, L.halfW + 0.05 * S]
  ], 14);
  const frontBar = markNamedPart(makeMesh('awning_front_bar', frontBarGeo, matIron));
  frontBar.rotation.z = -Math.PI * 0.5;
  frontBar.position.set(0, L.noseY - 0.006 * S, L.noseZ - 0.018 * S);
  lidOffset.add(frontBar);
  frontBarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.004 * S],
    [0.026 * S, 0.022 * S],
    [0.038 * S, 0.048 * S],
    [0.032 * S, 0.072 * S],
    [0.014 * S, 0.092 * S],
    [0, 0.104 * S]
  ], 14);

  const cheekGeo = makeBeveledExtrude([
    [0.02 * S, 0.01 * S],
    [L.noseZ - 0.01 * S, L.noseY + 0.005 * S],
    [L.noseZ - 0.01 * S, L.noseY - L.valanceH * 0.62],
    [0.02 * S, -L.valanceH * 0.45]
  ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 });

  const grommetGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const finial = markNamedPart(makeMesh(`awning_finial_${tag}`, finialGeo, matBrass));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.halfW + 0.048 * S), L.noseY - 0.006 * S, L.noseZ - 0.018 * S);
    lidOffset.add(finial);

    const cheek = markNamedPart(makeMesh(`awning_side_cheek_${tag}`, cheekGeo, matCanvasA));
    cheek.position.set(sx * (L.halfW - 0.008 * S), 0, 0);
    lidOffset.add(cheek);

    const rafter = makeStrutBetween(
      `awning_rafter_${tag}`,
      [sx * L.bracketX, -0.012 * S, 0.02 * S],
      [sx * L.bracketX, L.noseY - 0.012 * S, L.noseZ - 0.02 * S],
      0.015 * S,
      matIron,
      { embed: 0.016 * S, parent: lidOffset }
    );
    markNamedPart(rafter);

    const hookRing = makeMesh(`awning_hang_hook_${tag}`, grommetGeo, matBrass);
    hookRing.rotation.y = Math.PI * 0.5;
    hookRing.position.set(sx * (L.halfW - 0.24 * S), L.noseY - 0.038 * S, L.noseZ - 0.02 * S);
    lidOffset.add(hookRing);
  }
  finialGeo.dispose();
  cheekGeo.dispose();
  grommetGeo.dispose();

  // Center structural purlin + interior cross-brace for underside polish
  const centerRafter = makeStrutBetween(
    'awning_rafter_center',
    [0, -0.012 * S, 0.02 * S],
    [0, L.noseY - 0.012 * S, L.noseZ - 0.02 * S],
    0.014 * S,
    matIron,
    { embed: 0.016 * S, parent: lidOffset }
  );
  markNamedPart(centerRafter);

  // Framed bistro fascia sign plaque mounted cleanly on the front valance
  const plaqueW = Math.min(0.86 * S, L.w * 0.44);
  const plaqueH = 0.165 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.028 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('awning_sign_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.noseY - L.valanceH * 0.36, L.noseZ + 0.026 * S);
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('awning_sign_banner_decal', plaqueMesh, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Coupled pneumatic telescopic awning support arms (wall bracket <-> moving front bar)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;
    buildTelescopingPiston(
      `awning_arm_${tag}`,
      animGroup,
      [bx, L.hingeY - 0.50 * S, 0.052 * S],
      lidOffset,
      [bx, L.noseY - 0.015 * S, L.noseZ - 0.03 * S],
      [0.019 * S, 0.012 * S],
      { cylinder: matIron, rod: matBrass },
      { embed: 0.015 * S, overlapRatio: 0.40, maxStrokeRatio: 0.65 }
    );
  }

  // Optional warm bistro festoon string lights beneath front tension bar
  if (hasStringLights) {
    const cablePts = [];
    const cableSpan = L.w - 0.24 * S;
    const cableSegs = 20;
    for (let k = 0; k <= cableSegs; k++) {
      const u = k / cableSegs;
      const cx = -cableSpan * 0.5 + u * cableSpan;
      const sag = Math.sin(u * Math.PI) * 0.085 * S;
      cablePts.push([cx, L.noseY - 0.028 * S - sag, L.noseZ - 0.036 * S]);
    }
    const cableGeo = makeTaperedTube(cablePts, 0.0055 * S, 24, 6);
    const cableMesh = markNamedPart(makeMesh('awning_festoon_cable', cableGeo, matIron));
    lidOffset.add(cableMesh);
    cableGeo.dispose();

    const socketGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.017 * S, -0.026 * S],
      [0, -0.026 * S]
    ], 10);
    const bulbGlobeGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
    const filamentGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

    for (let b = 0; b < L.bulbCount; b++) {
      const u = (b + 0.5) / L.bulbCount;
      const bx = -cableSpan * 0.5 + u * cableSpan;
      const sag = Math.sin(u * Math.PI) * 0.085 * S;
      const by = L.noseY - 0.028 * S - sag;
      const bz = L.noseZ - 0.036 * S;

      const bSock = makeMesh(`awning_bulb_socket_${b + 1}`, socketGeo, matBrass);
      bSock.position.set(bx, by, bz);
      lidOffset.add(bSock);

      const core = makeMesh(`awning_bulb_core_${b + 1}`, filamentGeo, matGlow, false);
      core.position.set(bx, by - 0.044 * S, bz);
      lidOffset.add(core);

      const globe = makeMesh(`awning_bulb_globe_${b + 1}`, bulbGlobeGeo, matGlass, false);
      globe.position.set(bx, by - 0.044 * S, bz);
      lidOffset.add(globe);
    }
    socketGeo.dispose();
    bulbGlobeGeo.dispose();
    filamentGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- Standard Semantic Sockets & Analytical Colliders ----
  addSocket('wall_mount', animGroup, [0, L.hingeY, 0], [0, Math.PI, 0], {
    provides: 'wall_mount',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hoodY + L.hoodH * 0.5, L.hoodD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [L.halfW - 0.24 * S, L.noseY - 0.052 * S, L.noseZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', lidOffset, [-(L.halfW - 0.24 * S), L.noseY - 0.052 * S, L.noseZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([ledgerMesh, hoodMesh], {
    name: 'col_awning_header',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_awning_canopy',
    type: 'box',
    parentNode: lidOffset,
    center: [0, L.noseY * 0.5, L.noseZ * 0.5],
    rot: [L.slopeAngle, 0, 0],
    halfExtents: [L.halfW + 0.04 * S, 0.04 * S, L.proj * 0.52],
    layer: 'prop'
  });

  if (centerValanceMesh) markNamedPart(centerValanceMesh);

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