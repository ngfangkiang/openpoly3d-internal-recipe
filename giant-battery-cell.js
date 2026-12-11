// Asset: giant_battery_cell | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Giant industrial energy-storage battery cell with rotating core impeller, glass sight-chamber, and asymmetric side transformer.

export const meta = {
  id: 'giant_battery_cell',
  name: 'Giant Battery Cell',
  pack: 'green_energy',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'power_source', 'customizable_colorway'],
  sceneTags: ['battery', 'energy', 'power_core', 'green_energy', 'industrial', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left lower flanged cooling/power conduit port (-X outward)',
    port_b: 'Right lower flanged cooling/power conduit port (+X outward)',
    top_stack: 'Top center of positive terminal cap for stacking relays or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'eco_emerald',
      options: ['eco_emerald', 'hazard_amber', 'cobalt_grid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.8,
      max: 2.8,
      step: 0.1
    },
    cageRibCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasSideTransformer: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Eco Grid Storage Cell',
      values: { colorway: 'eco_emerald', accentColor: '', cellHeight: 2.2, cageRibCount: 6, hasSideTransformer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Relay Cell',
      values: { colorway: 'cobalt_grid', accentColor: '', cellHeight: 1.8, cageRibCount: 4, hasSideTransformer: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Megawatt Tower',
      values: { colorway: 'hazard_amber', accentColor: '', cellHeight: 2.8, cageRibCount: 8, hasSideTransformer: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Power Core',
      values: { colorway: 'eco_emerald', accentColor: '#00E5FF', cellHeight: 2.3, cageRibCount: 6, hasSideTransformer: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Reinforced 8-Rib Cell',
      values: { colorway: 'cobalt_grid', accentColor: '#FF9E2C', cellHeight: 2.5, cageRibCount: 8, hasSideTransformer: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'solar_collector_array',
    'high_voltage_power_conduit',
    'industrial_cooling_manifold',
    'grid_control_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['eco_emerald', 'hazard_amber', 'cobalt_grid'], 'eco_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cellHeight = clamp(options.cellHeight, 1.8, 2.8, 2.2);
  const cageRibCount = clampInt(options.cageRibCount, 4, 8, 6);
  const hasSideTransformer = options.hasSideTransformer !== undefined ? Boolean(options.hasSideTransformer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cellHeight, cageRibCount, hasSideTransformer, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    eco_emerald:  { casing: '#2E7D5B', frame: '#363E48', brass: '#D4A24C', rotor: '#B8C4D0', base: '#252A32', glow: '#00E5FF' },
    hazard_amber: { casing: '#D48A2C', frame: '#323842', brass: '#E2B456', rotor: '#C4CED8', base: '#23272E', glow: '#FF9E2C' },
    cobalt_grid:  { casing: '#2F6FD6', frame: '#38414E', brass: '#D8AE58', rotor: '#DCE4EC', base: '#242934', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.eco_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.48 * S;
  const plinthD = 1.48 * S;
  const plinthH = 0.22 * S;
  const totalBodyH = (cellHeight - 0.44) * S;
  const lowerH = totalBodyH * 0.36;
  const chamberH = totalBodyH * 0.38;
  const upperH = totalBodyH * 0.26;
  const rCell = 0.54 * S;
  const rGlass = rCell * 0.86;
  const rCore = rCell * 0.34;
  const rCap = rCell * 0.42;
  const lowerBaseY = plinthH - 0.02 * S;
  const lowerTopY = lowerBaseY + lowerH;
  const chamberCenterY = lowerTopY + chamberH * 0.5;
  const upperBotY = lowerTopY + chamberH;
  const upperTopY = upperBotY + upperH;
  const capTopY = upperTopY + 0.24 * S;
  const portY = plinthH + lowerH * 0.46;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, totalBodyH, lowerH, chamberH, upperH,
    rCell, rGlass, rCore, rCap, lowerBaseY, lowerTopY, chamberCenterY,
    upperBotY, upperTopY, capTopY, portY, cageRibCount, hasSideTransformer
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBase = makeMat('mat_cell_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matCasing = makeMat('mat_cell_casing', 'primary_surface', {
    color: pal.casing, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.55, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_cell_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_cell_rotor', 'metal_hardware', {
    color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matInsulator = makeMat('mat_cell_insulator', 'stone_mineral', {
    color: '#DCE4EC', roughness: 0.62, metalness: 0.04
  });
  const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_cell_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.eco_emerald;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cell_casing) matByName.mat_cell_casing.color.set(p.casing);
    if (matByName.mat_cell_frame) matByName.mat_cell_frame.color.set(p.frame);
    if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
    if (matByName.mat_cell_rotor) matByName.mat_cell_rotor.color.set(p.rotor);
    if (matByName.mat_cell_base) matByName.mat_cell_base.color.set(p.base);
    if (matByName.mat_cell_core) {
      matByName.mat_cell_core.color.set(g);
      setDayEmissive(matByName.mat_cell_core, g, 0.34);
      setNightEmissive(matByName.mat_cell_core, g, 1.55);
    }
  });

  // 1. Plinth Base, Corner Feet, Anchor Bolts & Hazard Stencil
  const plinthMesh = markNamedPart(makeMesh(
    'cell_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, smoothVal)),
    matBase
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.016 * S, 1, 2.6));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cell_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.plinthW * 0.44), 0.045 * S, sz * (L.plinthD * 0.44));
      animGroup.add(foot);

      const bolt = makeMesh(`cell_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.014 * S, sz * (L.plinthD * 0.42));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_cell_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.26, h * 0.16, w * 0.48, h * 0.68);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HV 480V', w * 0.5, h * 0.52, w * 0.44);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('cell_plinth_hazard', plinthMesh, matHazardDecal, [0.76 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Lower & Upper Battery Casings + Positive Terminal Cap
  const lowerGeo = makeLatheProfile([
    [0, 0],
    [L.rCell * 1.07, 0],
    [L.rCell * 1.07, 0.055 * S],
    [L.rCell, 0.085 * S],
    [L.rCell, L.lowerH - 0.065 * S],
    [L.rCell * 1.06, L.lowerH - 0.035 * S],
    [L.rCell * 1.06, L.lowerH],
    [0, L.lowerH]
  ], 24);
  const lowerCasing = markNamedPart(makeMesh('cell_lower_casing', lowerGeo, matCasing));
  lowerCasing.position.set(0, L.lowerBaseY, 0);
  animGroup.add(lowerCasing);
  lowerGeo.dispose();

  const upperGeo = makeLatheProfile([
    [0, 0],
    [L.rCell * 1.06, 0],
    [L.rCell * 1.06, 0.045 * S],
    [L.rCell, 0.075 * S],
    [L.rCell, L.upperH - 0.06 * S],
    [L.rCell * 0.90, L.upperH],
    [0, L.upperH]
  ], 24);
  const upperCasing = markNamedPart(makeMesh('cell_upper_casing', upperGeo, matCasing));
  upperCasing.position.set(0, L.upperBotY, 0);
  animGroup.add(upperCasing);
  upperGeo.dispose();

  const insulatorGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 1.32, 0],
    [L.rCap * 1.32, 0.035 * S],
    [L.rCap * 1.18, 0.055 * S],
    [L.rCap * 1.28, 0.075 * S],
    [L.rCap * 1.16, 0.10 * S],
    [0, 0.10 * S]
  ], 20);
  const insulatorCollar = markNamedPart(makeMesh('cell_insulator_collar', insulatorGeo, matInsulator));
  insulatorCollar.position.set(0, L.upperTopY - 0.015 * S, 0);
  animGroup.add(insulatorCollar);
  insulatorGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.96, 0],
    [L.rCap, 0.025 * S],
    [L.rCap, 0.155 * S],
    [L.rCap * 0.92, 0.185 * S],
    [0, 0.185 * S]
  ], 20);
  const positiveCap = markNamedPart(makeMesh('cell_positive_cap', capGeo, matBrass));
  positiveCap.position.set(0, L.upperTopY + 0.065 * S, 0);
  animGroup.add(positiveCap);
  capGeo.dispose();

  const plusBarH = markNamedPart(makeMesh('cell_plus_bar_x', bakeConvexEdgeHighlight(makeRoundedBox(L.rCap * 1.05, 0.026 * S, 0.058 * S, 0.008 * S, 1, 2.6)), matFrame));
  plusBarH.position.set(0, L.capTopY + 0.016 * S, 0);
  const plusBarV = makeMesh('cell_plus_bar_z', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.034 * S, L.rCap * 1.05, 0.008 * S, 1, 2.6)), matFrame);
  plusBarV.position.set(0, L.capTopY + 0.018 * S, 0);
  animGroup.add(plusBarH, plusBarV);

  // 3. Glass Sight-Chamber, Pulsing Energy Core (core_pivot), and Spinning Impeller (rotor_pivot)
  const glassGeo = makeLatheProfile([
    [L.rGlass * 0.96, 0],
    [L.rGlass, 0.025 * S],
    [L.rGlass, L.chamberH + 0.015 * S],
    [L.rGlass * 0.96, L.chamberH + 0.04 * S]
  ], 24);
  const glassChamber = markNamedPart(makeMesh('cell_glass_chamber', glassGeo, matGlass, false));
  glassChamber.position.set(0, L.lowerTopY - 0.02 * S, 0);
  animGroup.add(glassChamber);
  glassGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberCenterY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.04 * S, 0.04 * S] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.8 }
  }));

  const coreHalfH = L.chamberH * 0.44;
  const coreColGeo = makeLatheProfile([
    [0, -coreHalfH],
    [L.rCore * 0.85, -coreHalfH],
    [L.rCore, -coreHalfH * 0.82],
    [L.rCore * 0.92, 0],
    [L.rCore, coreHalfH * 0.82],
    [L.rCore * 0.85, coreHalfH],
    [0, coreHalfH]
  ], 18);
  corePivot.add(markNamedPart(makeMesh('cell_energy_core', coreColGeo, matCore, false)));
  coreColGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.022 * S, 8, 20);
  coreRingGeo.rotateX(Math.PI * 0.5);
  for (const [rIdx, ry] of [[1, -coreHalfH * 0.52], [2, 0], [3, coreHalfH * 0.52]]) {
    const cRing = makeMesh(`cell_core_ring_${rIdx}`, coreRingGeo, matBrass);
    cRing.position.set(0, ry, 0);
    corePivot.add(cRing);
  }
  coreRingGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.chamberCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rRotorOuter = L.rGlass * 0.84;
  const rotorBandGeo = new THREE.TorusGeometry(rRotorOuter, 0.022 * S, 8, 24);
  rotorBandGeo.rotateX(Math.PI * 0.5);
  for (const [bIdx, by] of [[1, -L.chamberH * 0.34], [2, L.chamberH * 0.34]]) {
    const rBand = makeMesh(`cell_rotor_band_${bIdx}`, rotorBandGeo, matRotor);
    rBand.position.set(0, by, 0);
    rotorPivot.add(rBand);
  }
  rotorBandGeo.dispose();

  const vaneLen = L.chamberH * 0.70;
  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, vaneLen, 0.088 * S, 0.008 * S, 1, 2.5));
  for (let v = 0; v < 6; v++) {
    const ang = (v / 6) * Math.PI * 2;
    const vane = makeMesh(`cell_rotor_vane_${v + 1}`, vaneGeo, matRotor);
    vane.position.set(Math.sin(ang) * rRotorOuter, 0, Math.cos(ang) * rRotorOuter);
    vane.rotation.y = ang + 0.32;
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  // 4. Armored Protective Cage Struts & Clamp Collars
  const ribAnglesDeg = cageRibCount === 4
    ? [45, 135, 225, 315]
    : cageRibCount === 6
      ? [36, 118, 152, 208, 242, 324]
      : [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

  const ribSpanH = (L.upperTopY - 0.04 * S) - (L.plinthH + 0.03 * S);
  const ribMidY = (L.plinthH + 0.03 * S) + ribSpanH * 0.5;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, ribSpanH, 0.082 * S, 0.012 * S, 1, 2.6));
  const rCage = L.rCell * 1.03;

  for (let i = 0; i < ribAnglesDeg.length; i++) {
    const rad = (ribAnglesDeg[i] * Math.PI) / 180;
    const rib = makeMesh(`cell_cage_rib_${i + 1}`, ribGeo, matFrame);
    rib.position.set(Math.sin(rad) * rCage, ribMidY, Math.cos(rad) * rCage);
    rib.rotation.y = rad;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const clampRingGeo = new THREE.TorusGeometry(L.rCell * 1.06, 0.026 * S, 8, 28);
  clampRingGeo.rotateX(Math.PI * 0.5);
  for (const [cIdx, cy] of [[1, L.lowerTopY - 0.025 * S], [2, L.upperBotY + 0.025 * S]]) {
    const clampRing = makeMesh(`cell_clamp_ring_${cIdx}`, clampRingGeo, matBrass);
    clampRing.position.set(0, cy, 0);
    animGroup.add(clampRing);
  }
  clampRingGeo.dispose();

  // 5. Front Recessed Telemetry Panel (+Z) & Charge Display Decal
  const panelW = 0.44 * S;
  const panelH = Math.min(0.32 * S, L.lowerH * 0.66);
  const panelD = 0.14 * S;
  const panelRecess = 0.036 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.034 * S, panelRecess, 0.010 * S, { upAxis: '+z' });
  const panelMesh = markNamedPart(makeMesh('cell_telemetry_bay', panelGeo, matFrame));
  panelMesh.position.set(0, L.plinthH + L.lowerH * 0.52, L.rCell - 0.015 * S);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_cell_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#DCE8F2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CELL-01', 28, 56, 200);
    ctx2d.fillStyle = glowHex;
    ctx2d.textAlign = 'right';
    ctx2d.fillText('98%', w - 28, 56, 140);
    for (let b = 0; b < 8; b++) {
      ctx2d.fillStyle = b < 7 ? glowHex : '#283442';
      ctx2d.fillRect(28 + b * 58, 92, 46, 86);
    }
    ctx2d.fillStyle = '#9FB4C8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OUTPUT 480V DC · NOMINAL', w * 0.5, h - 28, w - 48);
  }, {
    width: 512, height: 256, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('cell_telemetry_screen', panelMesh, matDisplayDecal, [panelW - 0.08 * S, panelH - 0.08 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: panelRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rear Heat-Sink Cooling Fins (-Z) & Side Pipe Flanges (-X / +X)
  const rearSpine = makeMesh('cell_rear_radiator_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.lowerH * 0.78, 0.10 * S, 0.014 * S, 1, 2.5)), matFrame);
  rearSpine.position.set(0, L.plinthH + L.lowerH * 0.48, -L.rCell + 0.01 * S);
  animGroup.add(rearSpine);

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.028 * S, 0.095 * S, 0.006 * S, 1, 2.5));
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`cell_rear_fin_${f + 1}`, finGeo, matBrass);
    fin.position.set(0, L.plinthH + L.lowerH * (0.22 + f * 0.17), -L.rCell - 0.055 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0.085 * S, 0],
    [0.155 * S, 0],
    [0.155 * S, 0.04 * S],
    [0.125 * S, 0.04 * S],
    [0.125 * S, 0.22 * S],
    [0.085 * S, 0.22 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`cell_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rCell - 0.04 * S), L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 7. Top Lifting Lugs & Asymmetric Status Beacon (+X/-Z shoulder)
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0], [0.075 * S, 0], [0.062 * S, 0.11 * S], [0, 0.14 * S], [-0.062 * S, 0.11 * S]],
    0.036 * S, 0.008 * S,
    { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1, holes: [[[-0.026 * S, 0.045 * S], [0.026 * S, 0.045 * S], [0.026 * S, 0.088 * S], [-0.026 * S, 0.088 * S]]] }
  ));
  for (const sgn of [-1, 1]) {
    const lug = makeMesh(`cell_lifting_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matFrame);
    lug.position.set(sgn * (L.rCell * 0.72), L.upperTopY - 0.025 * S, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const beaconPed = makeMesh('cell_beacon_pedestal', makeLatheProfile([
    [0, 0], [0.075 * S, 0], [0.075 * S, 0.045 * S], [0.055 * S, 0.075 * S], [0, 0.075 * S]
  ], 12), matFrame);
  beaconPed.position.set(L.rCell * 0.60, L.upperTopY - 0.02 * S, -L.rCell * 0.34);
  const beaconDome = markNamedPart(makeMesh('cell_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 10), matCore, false));
  beaconDome.position.set(L.rCell * 0.60, L.upperTopY + 0.065 * S, -L.rCell * 0.34);
  animGroup.add(beaconPed, beaconDome);

  // 8. Hero Asymmetric Side Transformer, Braided Conduit & Circular Voltage Dial
  if (hasSideTransformer) {
    const txW = 0.30 * S;
    const txH = Math.min(0.50 * S, L.lowerH * 0.86);
    const txD = 0.26 * S;
    const txX = -0.50 * S;
    const txZ = 0.44 * S;

    const txBox = markNamedPart(makeMesh(
      'cell_side_transformer',
      bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.022 * S, 2, smoothVal)),
      matFrame
    ));
    txBox.position.set(txX, L.plinthH + txH * 0.5 - 0.015 * S, txZ);
    animGroup.add(txBox);

    const dialGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.095 * S, 0.038 * S], [0.084 * S, 0.046 * S], [0, 0.046 * S]
    ], 18);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('cell_voltage_dial_body', dialGeo, matBrass);
    dialBody.position.set(txX, L.plinthH + txH * 0.66, txZ + txD * 0.5 - 0.01 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_cell_voltage_gauge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181E26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.76, h * 0.26);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.48);
    }, {
      width: 256, height: 256, clipCircle: true,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('cell_voltage_dial_face', dialBody, matGaugeDecal, [0.145 * S, 0.145 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const conduitPts = [
      [txX, L.plinthH + txH - 0.04 * S, txZ],
      [txX - 0.05 * S, L.chamberCenterY - L.chamberH * 0.15, txZ - 0.04 * S],
      [txX - 0.04 * S, L.upperBotY + L.upperH * 0.28, txZ - 0.10 * S],
      [-L.rCell * 0.76, L.upperBotY + L.upperH * 0.46, 0.30 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.042 * S, 18, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('cell_power_conduit', conduitGeo, matBrass)));
    conduitGeo.dispose();
  }

  // 9. Hardware Sockets & Analytical Physics Collider
  addSocket('port_a', animGroup, [-(L.rCell + 0.18 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rCell + 0.18 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_battery_cell',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}