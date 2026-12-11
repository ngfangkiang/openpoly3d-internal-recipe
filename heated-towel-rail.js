// Asset: heated_towel_rail | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-standing & wall-braced bathroom heated towel rail with articulated upper warming shelf, digital thermostat, hydronic valve, and optional draped bath towels.

export const meta = {
  id: 'heated_towel_rail',
  name: 'Heated Towel Rail',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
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
  affordances: ['bathroom_fixture', 'towel_warmer', 'foldable_shelf', 'customizable_colorway'],
  sceneTags: ['bathroom', 'towel_rail', 'heater', 'radiator', 'interior', 'furniture', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper warming shelf surface for folded bath towels or spa accessories',
    slot_1: 'Upper-mid heated rail drape anchor for full bath towels',
    slot_2: 'Lower heated rail drape anchor for hand towels or washcloths'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_brass',
      options: ['brushed_brass', 'chrome_spa', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasTowels: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Brass Spa Rail',
      values: { colorway: 'brushed_brass', accentColor: '', railWidth: 0.60, hasTowels: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Rail',
      values: { colorway: 'chrome_spa', accentColor: '', railWidth: 0.48, hasTowels: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Obsidian Stowed Shelf',
      values: { colorway: 'matte_obsidian', accentColor: '', railWidth: 0.80, hasTowels: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Glow Night Mode',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', railWidth: 0.64, hasTowels: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Chrome Bare',
      values: { colorway: 'chrome_spa', accentColor: '#00E5FF', railWidth: 0.72, hasTowels: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_pedestal_sink',
    'wall_vanity_mirror',
    'freestanding_soaking_tub',
    'bamboo_bath_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_brass', 'chrome_spa', 'matte_obsidian'], 'brushed_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railWidth = clamp(options.railWidth, 0.48, 0.80, 0.60);
  const hasTowels = options.hasTowels !== undefined ? Boolean(options.hasTowels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, railWidth, hasTowels, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_brass:  { metal: '#D4A24C', trim: '#9E7735', housing: '#363C45', gasket: '#2B3038', towelA: '#F4EDE1', towelB: '#6E8F85', stripe: '#C99546', glow: '#FF9E2C' },
    chrome_spa:     { metal: '#C6D1DC', trim: '#8F9CAA', housing: '#F0F3F7', gasket: '#3E4652', towelA: '#E8F1F8', towelB: '#4A7EB5', stripe: '#2F6FD6', glow: '#00E5FF' },
    matte_obsidian: { metal: '#333942', trim: '#B89552', housing: '#22262E', gasket: '#1B1E24', towelA: '#EAE3D5', towelB: '#B86B52', stripe: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const railW = railWidth * S;
  const railH = 1.24 * S;
  const rCol = 0.022 * S;
  const rBar = 0.013 * S;
  const colX = railW * 0.5 - rCol;
  const footH = 0.042 * S;
  const wallDepth = 0.105 * S;
  const shelfY = railH - 0.145 * S;
  const shelfD = 0.21 * S;
  const thermoY = footH + 0.135 * S;
  const barYs = [
    0.29 * S, 0.39 * S, 0.49 * S,
    0.66 * S, 0.76 * S, 0.86 * S,
    0.96 * S, 1.06 * S
  ];
  const drapeBarY1 = barYs[4];
  const drapeBarY2 = barYs[2];

  const L = strictLayout({
    S, railW, railH, rCol, rBar, colX, footH, wallDepth,
    shelfY, shelfD, thermoY, drapeBarY1, drapeBarY2,
    smoothness: roleProfile.smoothness || 2.45
  });

  const isObsidian = colorway === 'matte_obsidian';
  const matMetal = makeMat('mat_rail_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: isObsidian ? 0.38 : 0.24,
    metalness: isObsidian ? 0.48 : 0.56,
    hdrMetalness: isObsidian ? 0.72 : 0.92
  });
  const matTrim = makeMat('mat_rail_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHousing = makeMat('mat_rail_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.08
  });
  const matGasket = makeMat('mat_rail_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matTowelA = makeMat('mat_towel_primary', 'cloth_accent', {
    color: pal.towelA, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTowelB = makeMat('mat_towel_secondary', 'cloth_accent', {
    color: pal.towelB, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_towel_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_rail_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_thermostat_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4658';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFAE42';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('48°C', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#5FD1FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WARM · ECO 2H', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.14, metalness: 0.06, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    const darkMetal = applied.colorway === 'matte_obsidian';
    if (matByName.mat_rail_metal) {
      matByName.mat_rail_metal.color.set(p.metal);
      setBasePbr(matByName.mat_rail_metal, {
        roughness: darkMetal ? 0.38 : 0.24,
        metalness: darkMetal ? 0.48 : 0.56,
        hdrMetalness: darkMetal ? 0.72 : 0.92
      });
    }
    if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
    if (matByName.mat_rail_housing) matByName.mat_rail_housing.color.set(p.housing);
    if (matByName.mat_rail_gasket) matByName.mat_rail_gasket.color.set(p.gasket);
    if (matByName.mat_towel_primary) matByName.mat_towel_primary.color.set(p.towelA);
    if (matByName.mat_towel_secondary) matByName.mat_towel_secondary.color.set(p.towelB);
    if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(p.stripe);
    if (matByName.mat_rail_glow) {
      matByName.mat_rail_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rail_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rail_glow, gHex, 1.45);
    }
    if (matByName.mat_thermostat_screen) {
      setDayEmissive(matByName.mat_thermostat_screen, gHex, 0.22);
      setNightEmissive(matByName.mat_thermostat_screen, gHex, 0.95);
    }
  });

  // 1. Twin Vertical Collector Columns, Floor Flanges & Top Finials
  const colGeo = makeLatheProfile([
    [0, L.footH * 0.65],
    [L.rCol * 1.16, L.footH * 0.65],
    [L.rCol * 1.16, L.footH + 0.025 * S],
    [L.rCol, L.footH + 0.036 * S],
    [L.rCol, L.railH - 0.042 * S],
    [L.rCol * 1.18, L.railH - 0.032 * S],
    [L.rCol * 1.12, L.railH - 0.016 * S],
    [L.rCol * 0.68, L.railH - 0.004 * S],
    [0, L.railH]
  ], 14);
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.054 * S, 0.012 * S],
    [0.042 * S, 0.024 * S],
    [0.030 * S, L.footH],
    [0, L.footH]
  ], 14);
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.058 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 14);
  const bleedNutGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.012 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.colX;

    const colMesh = markNamedPart(makeMesh(`rail_column_${tag}`, colGeo, matMetal));
    colMesh.position.set(cx, 0, 0);
    animGroup.add(colMesh);

    const flange = markNamedPart(makeMesh(`rail_floor_flange_${tag}`, flangeGeo, matTrim));
    flange.position.set(cx, 0.004 * S, 0);
    animGroup.add(flange);

    const pad = makeMesh(`rail_floor_pad_${tag}`, footPadGeo, matGasket);
    pad.position.set(cx, 0, 0);
    animGroup.add(pad);

    const bleed = makeMesh(`rail_bleed_valve_${tag}`, bleedNutGeo, matTrim);
    bleed.position.set(cx, L.railH + 0.005 * S, 0);
    animGroup.add(bleed);

    for (let bi = 0; bi < 3; bi++) {
      const ang = (bi * Math.PI * 2) / 3 + Math.PI / 6;
      const bolt = makeMesh(`rail_flange_bolt_${tag}_${bi + 1}`, boltGeo, matMetal);
      bolt.position.set(cx + Math.cos(ang) * 0.042 * S, 0.015 * S, Math.sin(ang) * 0.042 * S);
      animGroup.add(bolt);
    }
  }
  colGeo.dispose(); flangeGeo.dispose(); footPadGeo.dispose(); bleedNutGeo.dispose(); boltGeo.dispose();

  // Lower manifold tie rail for continuous floor-level rigidity
  makeStrutBetween('rail_lower_manifold', [-L.colX, L.footH + 0.055 * S, 0], [L.colX, L.footH + 0.055 * S, 0], L.rBar * 0.92, matTrim, {
    parent: animGroup, embed: 0.016 * S, radialSeg: 10
  });

  // 2. Horizontal Heated Crossbars & Machined Brazing Collars
  const collarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rBar * 1.32, -0.014 * S],
    [L.rBar * 1.38, 0],
    [L.rBar * 1.24, 0.014 * S],
    [0, 0.014 * S]
  ], 10);

  for (let i = 0; i < barYs.length; i++) {
    const by = barYs[i];
    makeStrutBetween(`rail_crossbar_${i + 1}`, [-L.colX, by, 0], [L.colX, by, 0], L.rBar, matMetal, {
      parent: animGroup, embed: 0.018 * S, radialSeg: 12
    });
    for (const sgn of [-1, 1]) {
      const collar = makeMesh(`rail_bar_collar_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matTrim);
      collar.rotation.z = sgn > 0 ? Math.PI / 2 : -Math.PI / 2;
      collar.position.set(sgn * (L.colX - L.rCol * 0.85), by, 0);
      animGroup.add(collar);
    }
  }
  collarGeo.dispose();

  // 3. Rear Wall-Mounting Standoffs, Escutcheons & Power Conduit Box (Back-3/4 Polish)
  const wallPlateGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.034 * S, 0.012 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const wallGasketGeo = makeLatheProfile([
    [0, 0],
    [0.039 * S, 0],
    [0.039 * S, 0.005 * S],
    [0, 0.005 * S]
  ], 12);
  const standoffYs = [0.24 * S, L.railH - 0.10 * S];

  for (const [si, sy] of standoffYs.entries()) {
    for (const sgn of [-1, 1]) {
      const tag = `${si + 1}_${sgn > 0 ? 'l' : 'r'}`;
      const cx = sgn * L.colX;
      makeStrutBetween(`wall_standoff_${tag}`, [cx, sy, 0], [cx, sy, -L.wallDepth + 0.008 * S], 0.012 * S, matTrim, {
        parent: animGroup, embed: 0.014 * S, radialSeg: 10
      });
      const plate = makeMesh(`wall_escutcheon_${tag}`, wallPlateGeo, matMetal);
      plate.rotation.x = Math.PI / 2;
      plate.position.set(cx, sy, -L.wallDepth + 0.005 * S);
      animGroup.add(plate);

      const gasket = makeMesh(`wall_gasket_${tag}`, wallGasketGeo, matGasket);
      gasket.rotation.x = Math.PI / 2;
      gasket.position.set(cx, sy, -L.wallDepth);
      animGroup.add(gasket);
    }
  }
  wallPlateGeo.dispose(); wallGasketGeo.dispose();

  const junctionBox = markNamedPart(makeMesh('rear_power_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.036 * S, 0.008 * S, 2, L.smoothness)), matHousing));
  junctionBox.position.set(-L.colX, L.thermoY - 0.015 * S, -L.wallDepth + 0.018 * S);
  animGroup.add(junctionBox);

  const cableGeo = makeTaperedTube([
    [-L.colX, L.thermoY - 0.035 * S, 0.012 * S],
    [-L.colX, L.thermoY - 0.055 * S, -0.025 * S],
    [-L.colX, L.thermoY - 0.048 * S, -0.062 * S],
    [-L.colX, L.thermoY - 0.020 * S, -L.wallDepth + 0.024 * S]
  ], 0.0065 * S, 10, 8);
  const powerCable = makeMesh('rear_power_cable', cableGeo, matGasket);
  animGroup.add(powerCable);
  cableGeo.dispose();

  // 4. Asymmetric Hardware: Right Digital Thermostat Controller & Left Hydronic Valve
  const thermoW = 0.074 * S;
  const thermoH = 0.112 * S;
  const thermoD = 0.044 * S;
  const thermoZ = L.rCol + thermoD * 0.5 - 0.006 * S;

  const thermoBody = markNamedPart(makeMesh('thermostat_housing', makeRecessedPanel(thermoW, thermoH, thermoD, 0.009 * S, 0.008 * S, 0.006 * S, { upAxis: '+z' }), matHousing));
  thermoBody.position.set(-L.colX, L.thermoY, thermoZ);
  animGroup.add(thermoBody);

  const screenBack = makeMesh('thermostat_screen_backing', makeRoundedBox(0.054 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.8), matGasket);
  screenBack.position.set(-L.colX, L.thermoY + 0.024 * S, thermoZ + thermoD * 0.5 - 0.009 * S);
  animGroup.add(screenBack);

  mountSurfaceDecal('thermostat_screen_decal', screenBack, matScreenDecal, [0.050 * S, 0.032 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const glowRing = makeMesh('thermostat_status_ring', new THREE.TorusGeometry(0.019 * S, 0.0032 * S, 8, 20), matGlow, false);
  glowRing.position.set(-L.colX, L.thermoY - 0.024 * S, thermoZ + thermoD * 0.5 - 0.004 * S);
  animGroup.add(glowRing);

  const dialGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.017 * S, 0.010 * S],
    [0.014 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const thermoDial = markNamedPart(makeMesh('thermostat_dial', dialGeo, matTrim));
  thermoDial.rotation.x = Math.PI / 2;
  thermoDial.position.set(-L.colX, L.thermoY - 0.024 * S, thermoZ + thermoD * 0.5 - 0.006 * S);
  animGroup.add(thermoDial);
  dialGeo.dispose();

  // Left-side Hydronic Isolation Valve with Cogged Handwheel
  const valveStem = makeMesh('hydronic_valve_stem', makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]
  ], 10), matTrim);
  valveStem.rotation.x = Math.PI / 2;
  valveStem.position.set(L.colX, L.thermoY, L.rCol * 0.65);
  animGroup.add(valveStem);

  const valveWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.026 * S, 0.021 * S, 0.52), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const valveWheel = markNamedPart(makeMesh('hydronic_valve_wheel', valveWheelGeo, matMetal));
  valveWheel.position.set(L.colX, L.thermoY, L.rCol * 0.65 + 0.036 * S);
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  // 5. Articulated Upper Warming Shelf (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.shelfY, 0], {
    role: 'shelf_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rCol * 1.30, -0.024 * S],
    [L.rCol * 1.34, 0],
    [L.rCol * 1.30, 0.024 * S],
    [0, 0.024 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.colX;

    const knuckle = makeMesh(`shelf_hinge_knuckle_${tag}`, knuckleGeo, matTrim);
    knuckle.position.set(cx, 0, 0);
    lidOffset.add(knuckle);

    const armGeo = makeTaperedTube([
      [cx, 0, L.rCol * 0.7],
      [cx, 0.008 * S, L.shelfD * 0.45],
      [cx, 0.012 * S, L.shelfD * 0.92],
      [cx, 0.026 * S, L.shelfD]
    ], [0.011 * S, 0.010 * S, 0.0095 * S, 0.009 * S], 10, 8);
    const arm = markNamedPart(makeMesh(`shelf_arm_${tag}`, armGeo, matMetal));
    lidOffset.add(arm);
    armGeo.dispose();
  }
  knuckleGeo.dispose();

  const shelfRodZs = [0.055 * S, 0.105 * S, 0.155 * S, L.shelfD - 0.006 * S];
  for (let ri = 0; ri < shelfRodZs.length; ri++) {
    const rz = shelfRodZs[ri];
    const ry = ri === shelfRodZs.length - 1 ? 0.022 * S : 0.010 * S;
    makeStrutBetween(`shelf_rod_${ri + 1}`, [-L.colX, ry, rz], [L.colX, ry, rz], 0.0075 * S, matMetal, {
      parent: lidOffset, embed: 0.012 * S, radialSeg: 10
    });
  }

  // 6. Optional Draped Plush Bath Towels (Structure Knob: hasTowels)
  if (hasTowels) {
    const buildDrapedTowel = (name, centerX, barY, width, dropFront, dropBack, matBody) => {
      const rIn = L.rBar + 0.0025 * S;
      const rOut = L.rBar + 0.0185 * S;
      const d45 = 0.7071;
      const pts = [
        [rOut, -dropFront],
        [rIn, -dropFront],
        [rIn, 0],
        [rIn * d45, rIn * d45],
        [0, rIn],
        [-rIn * d45, rIn * d45],
        [-rIn, 0],
        [-rIn, -dropBack],
        [-rOut, -dropBack],
        [-rOut, 0],
        [-rOut * d45, rOut * d45],
        [0, rOut],
        [rOut * d45, rOut * d45],
        [rOut, 0]
      ];
      const geo = makeBeveledExtrude(pts, width, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 });
      const towel = markNamedPart(makeMesh(name, geo, matBody));
      towel.position.set(centerX, barY, 0);
      animGroup.add(towel);
      geo.dispose();

      const stripeMesh = makeMesh(`${name}_stripe`, makeRoundedBox(width - 0.012 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.6), matStripe);
      stripeMesh.position.set(centerX, barY - dropFront + 0.042 * S, rOut + 0.0035 * S);
      animGroup.add(stripeMesh);
    };

    const bigW = Math.min(L.railW * 0.54, 0.34 * S);
    const smallW = Math.min(L.railW * 0.36, 0.22 * S);
    buildDrapedTowel('bath_towel_large', L.colX * 0.22, L.drapeBarY1, bigW, 0.34 * S, 0.25 * S, matTowelA);
    buildDrapedTowel('hand_towel_small', -L.colX * 0.32, L.drapeBarY2, smallW, 0.19 * S, 0.14 * S, matTowelB);
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', lidOffset, [0, 0.018 * S, L.shelfD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.colX * 0.22, L.drapeBarY1 + L.rBar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.colX * 0.32, L.drapeBarY2 + L.rBar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_heated_towel_rail',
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