// Asset: anti_gravity_pallet | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 4 corner repulsor pods, central spinning grav-turbine & core, foldable guard rails & asymmetric telemetry tiller

export const meta = {
  id: 'anti_gravity_pallet',
  name: 'Anti-Gravity Pallet',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'cargo_platform', 'hover_repulsor', 'customizable_colorway'],
  sceneTags: ['sci-fi', 'space', 'pallet', 'anti-gravity', 'hover', 'cargo', 'logistics', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Reinforced cargo deck center for stacking sci-fi crates, canisters, or supply pods',
    port_a: 'Left-side docking and power coupling port for charging umbilical or tow linkage',
    port_b: 'Right-side docking and power coupling port for charging umbilical or tow linkage',
    thruster_fx_1: 'Front-left repulsorlift emitter nozzle for hover plasma VFX',
    thruster_fx_2: 'Front-right repulsorlift emitter nozzle for hover plasma VFX',
    thruster_fx_3: 'Rear-left repulsorlift emitter nozzle for hover plasma VFX',
    thruster_fx_4: 'Rear-right repulsorlift emitter nozzle for hover plasma VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_hazard',
      options: ['orbital_hazard', 'cobalt_fleet', 'titanium_colony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.04,
      max: 1.64,
      step: 0.06
    },
    hasGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasControlTiller: {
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
      label: 'Orbital Hazard Hover Pallet',
      values: { colorway: 'orbital_hazard', accentColor: '', deckWidth: 1.32, hasGuardRails: true, hasControlTiller: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flatbed Grav-Sled',
      values: { colorway: 'titanium_colony', accentColor: '', deckWidth: 1.04, hasGuardRails: false, hasControlTiller: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Fleet Cargo Carrier',
      values: { colorway: 'cobalt_fleet', accentColor: '', deckWidth: 1.64, hasGuardRails: true, hasControlTiller: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Repulsor Deck',
      values: { colorway: 'orbital_hazard', accentColor: '#00E5FF', deckWidth: 1.38, hasGuardRails: true, hasControlTiller: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Deck Tiller Sled',
      values: { colorway: 'cobalt_fleet', accentColor: '#FF9E2C', deckWidth: 1.20, hasGuardRails: false, hasControlTiller: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sci_fi_cargo_crate',
    'orbital_power_cell',
    'docking_umbilical_pylon',
    'automated_cargo_loader'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_hazard', 'cobalt_fleet', 'titanium_colony'], 'orbital_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 1.04, 1.64, 1.32);
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const hasControlTiller = options.hasControlTiller !== undefined ? Boolean(options.hasControlTiller) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasGuardRails, hasControlTiller, nightMode, scale: S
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
    orbital_hazard:  { primary: '#D99B26', frame: '#3A414A', metal: '#B8C4D0', rotor: '#D4A24C', rubber: '#262A32', glow: '#00E5FF' },
    cobalt_fleet:    { primary: '#2F6FD6', frame: '#343C47', metal: '#C4D0DC', rotor: '#DCE4EC', rubber: '#232830', glow: '#3FB950' },
    titanium_colony: { primary: '#C4CED8', frame: '#454E5A', metal: '#DCE4EC', rotor: '#D4A24C', rubber: '#2A2F38', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deckW = deckWidth * S;
  const deckD = 1.04 * S;
  const footH = 0.064 * S;
  const subFrameH = 0.095 * S;
  const deckH = 0.115 * S;
  const subFrameY = footH + subFrameH * 0.5 - 0.012 * S;
  const deckCenterY = footH + subFrameH + deckH * 0.5 - 0.022 * S;
  const deckTopY = deckCenterY + deckH * 0.5;
  const recessDepth = 0.044 * S;
  const recessFloorY = deckTopY - recessDepth;
  const rPod = 0.135 * S;
  const podX = deckW * 0.5 + 0.045 * S;
  const podZ = deckD * 0.5 - 0.065 * S;
  const podY = footH + 0.088 * S;
  const rRotor = 0.215 * S;
  const rotorY = recessFloorY + 0.026 * S;
  const rCore = 0.072 * S;
  const smoothVal = roleProfile.smoothness || 2.45;
  const bevelSegs = roleProfile.bevelSegments || 2;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, deckW, deckD, footH, subFrameH, deckH, subFrameY, deckCenterY, deckTopY,
    recessDepth, recessFloorY, rPod, podX, podZ, podY, rRotor, rotorY, rCore,
    smoothVal, bevelSegs
  });

  const matPrimary = makeMat('mat_pallet_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.46, metalness: 0.16, hdrMetalness: 0.32,
    microKind: 'panel_lines', weathering: weatherMode
  });
  const matFrame = makeMat('mat_pallet_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: weatherMode
  });
  const matMetal = makeMat('mat_pallet_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_pallet_rotor', 'metal_hardware', {
    color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_pallet_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.04,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_pallet_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_pallet_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A124';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(w * 0.22, h * 0.14, w * 0.56, h * 0.72);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.22 + 3, h * 0.14 + 3, w * 0.56 - 6, h * 0.72 - 6);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AG-400 MAX 2.5T', w * 0.5, h * 0.52, w * 0.50);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });

  const matScreenDecal = makeCanvasDecal('mat_pallet_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('GRAV-LIFT OK', 24, 52, w - 48);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ALT: 0.12M  BAL: 99%', 24, 92, w - 48);
    ctx2d.fillStyle = '#1E2D3B';
    ctx2d.fillRect(24, 114, w - 48, 28);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 118, (w - 56) * 0.82, 20);
  }, {
    width: 256, height: 160, transparent: false, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pallet_primary) matByName.mat_pallet_primary.color.set(p.primary);
    if (matByName.mat_pallet_frame) matByName.mat_pallet_frame.color.set(p.frame);
    if (matByName.mat_pallet_metal) matByName.mat_pallet_metal.color.set(p.metal);
    if (matByName.mat_pallet_rotor) matByName.mat_pallet_rotor.color.set(p.rotor);
    if (matByName.mat_pallet_rubber) matByName.mat_pallet_rubber.color.set(p.rubber);
    if (matByName.mat_pallet_glow) {
      matByName.mat_pallet_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pallet_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_pallet_glow, gHex, 1.55);
    }
    if (matByName.mat_pallet_screen_decal) {
      setDayEmissive(matByName.mat_pallet_screen_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_pallet_screen_decal, gHex, 1.25);
    }
  });

  // 1. Primary Structural Chassis & Recessed Cargo Deck
  const subFrameGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.deckW * 0.94, L.subFrameH, L.deckD * 0.94, 0.024 * S, L.bevelSegs, L.smoothVal, 1.04)
  );
  const subFrameMesh = markNamedPart(makeMesh('pallet_subframe', subFrameGeo, matFrame));
  subFrameMesh.position.set(0, L.subFrameY, 0);
  animGroup.add(subFrameMesh);
  subFrameGeo.dispose();

  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.115 * S, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('pallet_cargo_deck', deckGeo, matPrimary));
  deckMesh.position.set(0, L.deckCenterY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Four Grounded Rubber Landing Skids & Shock Collars
  const padGeo = makeRoundedBox(0.16 * S, L.footH * 0.62, 0.16 * S, 0.014 * S, 1, 2.5);
  const shockGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, L.footH * 0.55], [0.042 * S, L.footH * 0.78], [0, L.footH * 0.78]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.deckW * 0.36);
      const fz = sz * (L.deckD * 0.34);
      const pad = makeMesh(`pallet_skid_pad_${tag}`, padGeo, matRubber);
      pad.position.set(fx, L.footH * 0.31, fz);
      animGroup.add(pad);

      const collar = makeMesh(`pallet_shock_collar_${tag}`, shockGeo, matMetal);
      collar.position.set(fx, L.footH * 0.52, fz);
      animGroup.add(collar);
    }
  }
  padGeo.dispose();
  shockGeo.dispose();

  // 3. Four Corner Repulsorlift Thruster Pods
  const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.048 * S],
    [L.rPod * 0.78, -0.048 * S],
    [L.rPod * 1.04, -0.018 * S],
    [L.rPod * 1.08, 0.042 * S],
    [L.rPod * 0.90, 0.082 * S],
    [0, 0.082 * S]
  ], 14));
  const nozzleGeo = makeLatheProfile([
    [0, -0.068 * S],
    [L.rPod * 0.66, -0.068 * S],
    [L.rPod * 0.80, -0.042 * S],
    [0, -0.042 * S]
  ], 12);
  const emitterLensGeo = makeLatheProfile([
    [0, -0.072 * S],
    [L.rPod * 0.50, -0.072 * S],
    [L.rPod * 0.56, -0.056 * S],
    [0, -0.056 * S]
  ], 12);
  const topCapGeo = makeLatheProfile([
    [0, 0.074 * S],
    [L.rPod * 0.44, 0.074 * S],
    [L.rPod * 0.36, 0.094 * S],
    [0, 0.094 * S]
  ], 10);

  const podCorners = [
    { idx: 1, tag: 'fl', sx: 1, sz: 1 },
    { idx: 2, tag: 'fr', sx: -1, sz: 1 },
    { idx: 3, tag: 'rl', sx: 1, sz: -1 },
    { idx: 4, tag: 'rr', sx: -1, sz: -1 }
  ];
  for (const c of podCorners) {
    const px = c.sx * L.podX;
    const pz = c.sz * L.podZ;
    const shroud = markNamedPart(makeMesh(`pallet_thruster_pod_${c.tag}`, shroudGeo, matFrame));
    shroud.position.set(px, L.podY, pz);
    animGroup.add(shroud);

    const nozzle = makeMesh(`pallet_thruster_nozzle_${c.tag}`, nozzleGeo, matMetal);
    nozzle.position.set(px, L.podY, pz);
    animGroup.add(nozzle);

    const lens = makeMesh(`pallet_thruster_emitter_${c.tag}`, emitterLensGeo, matGlow, false);
    lens.position.set(px, L.podY, pz);
    animGroup.add(lens);

    const topCap = makeMesh(`pallet_thruster_led_${c.tag}`, topCapGeo, matGlow, false);
    topCap.position.set(px, L.podY, pz);
    animGroup.add(topCap);

    makeStrutBetween(
      `pallet_pod_arm_${c.tag}`,
      [c.sx * (L.deckW * 0.42), L.podY + 0.01 * S, pz],
      [px, L.podY + 0.01 * S, pz],
      [0.042 * S, 0.036 * S],
      matFrame,
      { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );

    addSocket(`thruster_fx_${c.idx}`, animGroup, [px, L.podY - 0.075 * S, pz], [Math.PI, 0, 0], {
      accepts: ['vfx_thruster']
    });
  }
  shroudGeo.dispose();
  nozzleGeo.dispose();
  emitterLensGeo.dispose();
  topCapGeo.dispose();

  // 4. Central Gravimetric Turbine Bay (rotor_pivot + core_pivot)
  const bayBezelGeo = makeLatheProfile([
    [L.rRotor * 0.96, -0.012 * S],
    [L.rRotor * 1.18, -0.012 * S],
    [L.rRotor * 1.18, 0.022 * S],
    [L.rRotor * 1.04, 0.032 * S],
    [L.rRotor * 0.96, 0.024 * S],
    [L.rRotor * 0.96, -0.012 * S]
  ], 18);
  const bayBezel = markNamedPart(makeMesh('pallet_grav_bay_bezel', bayBezelGeo, matFrame));
  bayBezel.position.set(0, L.recessFloorY, 0);
  animGroup.add(bayBezel);
  bayBezelGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'grav_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorRingGeo = new THREE.TorusGeometry(L.rRotor * 0.86, 0.018 * S, 8, 20);
  rotorRingGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('pallet_grav_rotor_ring', rotorRingGeo, matRotor)));
  rotorRingGeo.dispose();

  const rotorHubGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rCore * 1.25, -0.024 * S], [L.rCore * 1.25, 0.014 * S], [0, 0.014 * S]
  ], 12);
  rotorPivot.add(makeMesh('pallet_grav_rotor_hub', rotorHubGeo, matRotor));
  rotorHubGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 0.66, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  for (let v = 0; v < 6; v++) {
    const ang = (v * Math.PI) / 3;
    const vane = makeMesh(`pallet_grav_vane_${v + 1}`, vaneGeo, matRotor);
    vane.position.set(Math.cos(ang) * L.rRotor * 0.48, 0, Math.sin(ang) * L.rRotor * 0.48);
    vane.rotation.y = -ang;
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rotorY + 0.018 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 1.1 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)));
  const coreMesh = markNamedPart(makeMesh('pallet_grav_core', coreGeo, matGlow, false));
  coreMesh.scale.set(1.0, 0.58, 1.0);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreCollarGeo = new THREE.TorusGeometry(L.rCore * 0.78, 0.011 * S, 8, 16);
  coreCollarGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('pallet_grav_core_collar', coreCollarGeo, matMetal));
  coreCollarGeo.dispose();

  // Protective Cross-Bar Grille Over Grav Bay (stepped in Y to prevent coplanar Z-fighting)
  const barXGeo = makeRoundedBox(L.rRotor * 2.15, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const barZGeo = makeRoundedBox(0.022 * S, 0.014 * S, L.rRotor * 2.15, 0.004 * S, 1, 2.4);
  const grilleX = makeMesh('pallet_bay_grille_x', barXGeo, matFrame);
  grilleX.position.set(0, L.deckTopY - 0.012 * S, 0);
  const grilleZ = makeMesh('pallet_bay_grille_z', barZGeo, matFrame);
  grilleZ.position.set(0, L.deckTopY - 0.021 * S, 0);
  animGroup.add(grilleX, grilleZ);
  barXGeo.dispose();
  barZGeo.dispose();

  // 5. Anti-Slip Deck Tread Strips & Perimeter Tie-Down Bolts
  const treadLen = L.deckD * 0.62;
  const treadGeo = makeRoundedBox(0.052 * S, 0.014 * S, treadLen, 0.004 * S, 1, 2.5);
  const treadInnerX = L.rRotor * 1.38;
  const treadOuterX = Math.max(treadInnerX + 0.095 * S, L.deckW * 0.36);
  for (const sx of [-1, 1]) {
    const tIn = makeMesh(`pallet_tread_in_${sx > 0 ? 'l' : 'r'}`, treadGeo, matRubber);
    tIn.position.set(sx * treadInnerX, L.recessFloorY + 0.006 * S, 0);
    const tOut = makeMesh(`pallet_tread_out_${sx > 0 ? 'l' : 'r'}`, treadGeo, matRubber);
    tOut.position.set(sx * treadOuterX, L.recessFloorY + 0.006 * S, 0);
    animGroup.add(tIn, tOut);
  }
  treadGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const [bi, bz] of [[-0.36, 'b'], [0, 'm'], [0.36, 'f']].map(([z, lbl], i) => [lbl, z * L.deckD])) {
      const bolt = makeMesh(`pallet_deck_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.deckW * 0.5 - 0.056 * S), L.deckTopY - 0.004 * S, bz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 6. Side Power/Docking Flanges (port_a, port_b) & Front/Rear Impact Bumpers + Decals
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.024 * S], [0.052 * S, 0.024 * S], [0.052 * S, 0.078 * S], [0, 0.078 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const portMesh = markNamedPart(makeMesh(`pallet_dock_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.deckW * 0.5 - 0.012 * S), L.deckCenterY, 0);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  const bumperGeo = makeRoundedBox(L.deckW * 0.62, 0.058 * S, 0.056 * S, 0.014 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const bumper = makeMesh(`pallet_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
    bumper.position.set(0, L.subFrameY + 0.006 * S, sz * (L.deckD * 0.5 + 0.006 * S));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  mountSurfaceDecal('pallet_front_hazard_stencil', deckMesh, matHazardDecal, [0.46 * S, 0.095 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('pallet_rear_hazard_stencil', deckMesh, matHazardDecal, [0.46 * S, 0.095 * S], {
    face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Rear Power Cell & Cooling Louver Pack (back_34 detail)
  const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.078 * S, 0.088 * S, 0.016 * S, 1, 2.5));
  const powerCell = markNamedPart(makeMesh('pallet_rear_power_cell', cellGeo, matFrame));
  powerCell.position.set(0.24 * S, L.deckCenterY + 0.012 * S, -(L.deckD * 0.5 + 0.022 * S));
  animGroup.add(powerCell);
  cellGeo.dispose();

  const finGeo = makeRoundedBox(0.22 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  for (let f = 0; f < 3; f++) {
    const fin = makeMesh(`pallet_rear_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0.24 * S, L.deckCenterY - 0.008 * S + f * 0.020 * S, -(L.deckD * 0.5 + 0.062 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const chargeStripGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const chargeStrip = makeMesh('pallet_charge_indicator', chargeStripGeo, matGlow, false);
  chargeStrip.position.set(-0.24 * S, L.deckCenterY + 0.018 * S, -(L.deckD * 0.5 + 0.010 * S));
  animGroup.add(chargeStrip);
  chargeStripGeo.dispose();

  // 8. Optional Structure: Perimeter Cargo Retaining Rails & Tie-Down Rings
  if (hasGuardRails) {
    const railH = 0.14 * S;
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, railH, 0.048 * S, 0.010 * S, 1, 2.5));
    const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12);
    const rx = L.deckW * 0.5 - 0.056 * S;
    const rz = L.deckD * 0.5 - 0.068 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bollard = makeMesh(`pallet_rail_post_${tag}`, bollardGeo, matFrame);
        bollard.position.set(sx * rx, L.deckTopY + railH * 0.5 - 0.012 * S, sz * rz);
        animGroup.add(bollard);
      }

      makeStrutBetween(
        `pallet_side_rail_${sx > 0 ? 'l' : 'r'}`,
        [sx * rx, L.deckTopY + railH - 0.032 * S, -rz],
        [sx * rx, L.deckTopY + railH - 0.032 * S, rz],
        0.018 * S,
        matMetal,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      const dRing = makeMesh(`pallet_tiedown_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matMetal);
      dRing.rotation.y = Math.PI * 0.5;
      dRing.position.set(sx * (L.deckW * 0.5 + 0.012 * S), L.deckTopY - 0.024 * S, 0.24 * S);
      animGroup.add(dRing);
    }

    makeStrutBetween(
      'pallet_front_stop_bar',
      [-rx, L.deckTopY + railH * 0.58, rz],
      [rx, L.deckTopY + railH * 0.58, rz],
      0.016 * S,
      matPrimary,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    bollardGeo.dispose();
    ringGeo.dispose();
  }

  // 9. Optional Asymmetric Structure: Rear-Right Operator Control Tiller & Telemetry Console
  let tillerOffset = null;
  if (hasControlTiller) {
    const tillerX = -(L.deckW * 0.34);
    const tillerZ = -(L.deckD * 0.5 - 0.064 * S);
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, 0.085 * S, 0.012 * S, 1, 2.5));
    const knuckle = makeMesh('pallet_tiller_knuckle', knuckleGeo, matFrame);
    knuckle.position.set(tillerX, L.deckTopY + 0.022 * S, tillerZ);
    animGroup.add(knuckle);
    knuckleGeo.dispose();

    const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', animGroup, [tillerX, L.deckTopY + 0.044 * S, tillerZ], {
      role: 'control_tiller',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 15] }
    }));
    tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_tilt_offset', { rot: [-0.24, 0, 0] });

    const mastH = 0.66 * S;
    makeStrutBetween(
      'pallet_tiller_mast',
      [0, -0.02 * S, 0],
      [0, mastH, 0],
      [0.026 * S, 0.022 * S],
      matMetal,
      { embed: 0.015 * S, radialSeg: 10, parent: tillerOffset }
    );

    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.068 * S, 0.016 * S, 2, 2.5));
    const consoleMesh = markNamedPart(makeMesh('pallet_tiller_console', consoleGeo, matFrame));
    consoleMesh.position.set(0, mastH + 0.055 * S, 0);
    consoleMesh.rotation.x = 0.42;
    tillerOffset.add(consoleMesh);
    consoleGeo.dispose();

    mountSurfaceDecal('pallet_tiller_screen', consoleMesh, matScreenDecal, [0.19 * S, 0.118 * S], {
      face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: tillerOffset
    });

    const gripGeo = makeLatheProfile([
      [0, -0.17 * S], [0.020 * S, -0.17 * S], [0.022 * S, -0.11 * S],
      [0.017 * S, 0], [0.022 * S, 0.11 * S], [0.020 * S, 0.17 * S], [0, 0.17 * S]
    ], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    const gripMesh = makeMesh('pallet_tiller_handlebar', gripGeo, matRubber);
    gripMesh.position.set(0, mastH + 0.145 * S, -0.028 * S);
    tillerOffset.add(gripMesh);
    gripGeo.dispose();

    const statusDotGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const statusDot = makeMesh('pallet_tiller_beacon', statusDotGeo, matGlow, false);
    statusDot.position.set(0.088 * S, mastH + 0.115 * S, 0.024 * S);
    tillerOffset.add(statusDot);
    statusDotGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_a', animGroup, [-(L.deckW * 0.5 + 0.068 * S), L.deckCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.deckW * 0.5 + 0.068 * S, L.deckCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_pallet_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (tillerOffset) {
    addAutoCollider(tillerOffset, {
      name: 'col_pallet_tiller',
      type: 'box',
      parentNode: tillerOffset,
      layer: 'mechanism'
    });
  }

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