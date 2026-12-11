// Asset: alien_supply_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'alien_supply_crate',
  name: 'Alien Supply Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['alien', 'scifi', 'crate', 'supply', 'container', 'exoplanet', 'loot', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow interior cavity for alien relics or supply packs',
    slot_1: 'Left interior supply bay slot for plasma canisters or small pickups',
    slot_2: 'Center interior supply bay slot for energy cells or small pickups',
    slot_3: 'Right interior supply bay slot for xenocrystal samples or small pickups',
    top_stack: 'Top center of armored lid for stacking beacons, scanners, or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xeno_jade',
      options: ['xeno_jade', 'void_obsidian', 'solar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.28,
      step: 0.05
    },
    hasSupplyCells: {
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
      label: 'Xeno Jade Supply Crate',
      values: { colorway: 'xeno_jade', accentColor: '', crateWidth: 1.0, hasSupplyCells: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bio-Case',
      values: { colorway: 'void_obsidian', accentColor: '', crateWidth: 0.78, hasSupplyCells: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Exoplanet Cargo Pod',
      values: { colorway: 'solar_amber', accentColor: '', crateWidth: 1.25, hasSupplyCells: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Plasma Crate',
      values: { colorway: 'void_obsidian', accentColor: '#00E5FF', crateWidth: 1.05, hasSupplyCells: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Depleted Cargo Box',
      values: { colorway: 'solar_amber', accentColor: '#FF3B6B', crateWidth: 1.15, hasSupplyCells: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alien_plasma_canister',
    'exoplanet_beacon_pylon',
    'xeno_crystal_cluster',
    'scifi_data_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xeno_jade', 'void_obsidian', 'solar_amber'], 'xeno_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.28, 1.0);
  const hasSupplyCells = options.hasSupplyCells !== undefined ? Boolean(options.hasSupplyCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSupplyCells, openAmount, nightMode, scale: scaleVal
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
    xeno_jade: {
      hull: '#4B6B68',
      armor: '#2C343D',
      metal: '#A6B6C4',
      foam: '#3A3E4A',
      core: '#00E5FF',
      glyphBg: '#222A32',
      glyphInk: '#6CF2E8'
    },
    void_obsidian: {
      hull: '#3E3A54',
      armor: '#242230',
      metal: '#9CA4B8',
      foam: '#333042',
      core: '#FF3B6B',
      glyphBg: '#1B1926',
      glyphInk: '#FF7BA3'
    },
    solar_amber: {
      hull: '#8E623C',
      armor: '#363230',
      metal: '#D4A24C',
      foam: '#423934',
      core: '#FF9E2C',
      glyphBg: '#2B241E',
      glyphInk: '#FFCA6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.xeno_jade;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.62 * S;
  const wallBorder = 0.068 * S;
  const recessDepth = baseH * 0.72;
  const footH = 0.044 * S;
  const lidH = 0.14 * S;
  const archH = 0.11 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + (baseH - recessDepth);
  const trayH = 0.026 * S;
  const trayTopY = cavityFloorY + trayH;
  const innerW = baseW - wallBorder * 2;
  const innerD = baseD - wallBorder * 2;
  const rCell = 0.052 * S;
  const rGlass = 0.064 * S;
  const rRivet = 0.012 * S;
  const rHinge = 0.024 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, wallBorder, recessDepth, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, trayH, trayTopY, innerW, innerD,
    rCell, rGlass, rRivet, rHinge, hasSupplyCells
  });

  const matHull = makeMat('mat_alien_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_alien_armor', 'secondary_trim', {
    color: pal.armor,
    roughness: 0.72,
    metalness: 0.08,
    microTexture: true,
    microKind: 'carbon_weave',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_alien_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_alien_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_alien_glass', 'glass_clear', {
    color: '#A9E8FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matCore = makeMat('mat_alien_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xeno_jade;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_alien_hull) matByName.mat_alien_hull.color.set(p.hull);
    if (matByName.mat_alien_armor) matByName.mat_alien_armor.color.set(p.armor);
    if (matByName.mat_alien_metal) matByName.mat_alien_metal.color.set(p.metal);
    if (matByName.mat_alien_foam) matByName.mat_alien_foam.color.set(p.foam);
    if (matByName.mat_alien_core) {
      matByName.mat_alien_core.color.set(cHex);
      setDayEmissive(matByName.mat_alien_core, cHex, 0.22);
      setNightEmissive(matByName.mat_alien_core, cHex, 1.4);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.020 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.015 * S, 0.14 * S, 0.014 * S, 2, 2.4, 0.90));
  const padGeo = makeRoundedBox(0.115 * S, 0.014 * S, 0.115 * S, 0.004 * S, 1, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.026 * S, 0.068 * S, 0.014 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const fx = sx * (L.baseW * 0.5 - 0.072 * S);
      const fz = sz * (L.baseD * 0.5 - 0.072 * S);

      const skid = makeMesh(`crate_skid_${sideTag}_${fbTag}`, skidGeo, matArmor);
      skid.position.set(fx, (L.footH + 0.015 * S) * 0.5, fz);
      animGroup.add(skid);

      const pad = makeMesh(`crate_foot_pad_${sideTag}_${fbTag}`, padGeo, matFoam);
      pad.position.set(fx, 0.007 * S, fz);
      animGroup.add(pad);

      const bumper = makeMesh(`crate_bumper_${sideTag}_${fbTag}`, bumperGeo, matArmor);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(bumper);

      const rivetTop = makeMesh(`crate_bolt_${sideTag}_${fbTag}_t`, rivetGeo, matMetal);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`crate_bolt_${sideTag}_${fbTag}_b`, rivetGeo, matMetal);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.22, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(rivetBot);
    }

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.baseH * 0.64, 0.068 * S, 0.008 * S, 1, 2.4));
    for (const [ri, rz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
      const rib = makeMesh(`crate_side_rib_${sideTag}_${ri}`, sideRibGeo, matArmor);
      rib.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.50, rz);
      animGroup.add(rib);
    }
    sideRibGeo.dispose();

    const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.19 * S, 0.008 * S, 1, 2.4));
    const bracket = makeMesh(`crate_handle_bracket_${sideTag}`, handleBracketGeo, matArmor);
    bracket.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(bracket);
    handleBracketGeo.dispose();

    const gripX = sx * (L.baseW * 0.5 + 0.044 * S);
    const gripY = L.footH + L.baseH * 0.54;
    const handleBar = markNamedPart(makeStrutBetween(
      `crate_handle_bar_${sideTag}`,
      [gripX, gripY, -0.072 * S],
      [gripX, gripY, 0.072 * S],
      0.013 * S,
      matMetal,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    ));
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `crate_handle_arm_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.56, sz * 0.070 * S],
        [gripX, gripY, sz * 0.070 * S],
        0.011 * S,
        matMetal,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
    void handleBar;
  }
  skidGeo.dispose(); padGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.095 * S, 0.055 * S], [0.095 * S, 0.055 * S],
      [0.115 * S, 0.0], [0.075 * S, -0.078 * S],
      [0.0, -0.105 * S], [-0.075 * S, -0.078 * S],
      [-0.115 * S, 0.0]
    ],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockBezel = markNamedPart(makeMesh('crate_bio_lock_bezel', lockBezelGeo, matArmor));
  lockBezel.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal(
    'core_pivot',
    animGroup,
    [0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.026 * S],
    {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'z' }
    }
  ));
  const lockCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const lockCore = markNamedPart(makeMesh('crate_lock_core', lockCoreGeo, matCore, false));
  lockCore.scale.set(1.0, 1.15, 0.65);
  corePivot.add(lockCore);
  lockCoreGeo.dispose();

  const matFrontGlyph = makeCanvasDecal('mat_alien_front_glyph', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.glyphBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.glyphInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.glyphInk;
    for (let i = 0; i < 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(38 + i * 24, h * 0.5, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XN-09', w - 20, h * 0.5, w * 0.52);
  }, {
    width: 256,
    height: 96,
    roughness: 0.34,
    metalness: 0.18,
    dayEmissive: pal.glyphInk,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glyphInk,
    nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('crate_front_glyph', baseMesh, matFrontGlyph, [0.28 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.115 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(L.baseW * 0.44, L.baseH * 0.44, 0.036 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('crate_rear_vent', rearVentGeo, matArmor));
  rearVent.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.010 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`crate_rear_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matCore, false);
    led.position.set(sx * (L.baseW * 0.28), L.footH + L.baseH * 0.62, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095 * S, 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`crate_rear_hinge_${hi}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.145 * S, 0.11 * S, 0.014 * S, 2, 2.4));
  const podBody = markNamedPart(makeMesh('crate_transponder_pod', podBodyGeo, matArmor));
  podBody.position.set(L.baseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.74, -L.baseD * 0.22);
  animGroup.add(podBody);
  podBodyGeo.dispose();

  const beaconTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const beaconTip = makeMesh('crate_transponder_led', beaconTipGeo, matCore, false);
  beaconTip.position.set(L.baseW * 0.5 + 0.044 * S, L.footH + L.baseH * 0.88, -L.baseD * 0.22);
  animGroup.add(beaconTip);
  beaconTipGeo.dispose();

  makeStrutBetween(
    'crate_transponder_mast',
    [L.baseW * 0.5 + 0.044 * S, L.footH + L.baseH * 0.78, -L.baseD * 0.22],
    [L.baseW * 0.5 + 0.044 * S, L.footH + L.baseH * 0.87, -L.baseD * 0.22],
    0.008 * S,
    matMetal,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );

  const trayGeo = makeRoundedBox(L.innerW - 0.020 * S, L.trayH, L.innerD - 0.020 * S, 0.008 * S, 1, 2.4);
  const trayMesh = markNamedPart(makeMesh('crate_interior_tray', trayGeo, matFoam));
  trayMesh.position.set(0, L.cavityFloorY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  if (L.hasSupplyCells) {
    const cellCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rCell * 0.92, 0],
      [L.rCell, 0.018 * S],
      [L.rCell * 0.88, 0.085 * S],
      [L.rCell, 0.155 * S],
      [L.rCell * 0.92, 0.175 * S],
      [0, 0.175 * S]
    ], 12);
    const cellCapGeo = makeLatheProfile([
      [0, 0],
      [L.rGlass * 1.04, 0],
      [L.rGlass * 1.06, 0.028 * S],
      [L.rGlass * 0.84, 0.042 * S],
      [0, 0.042 * S]
    ], 12);
    const cellGlassGeo = new THREE.CylinderGeometry(L.rGlass, L.rGlass, 0.176 * S, 12);

    const cellSpacing = Math.min(L.innerW * 0.30, 0.21 * S);
    for (const [ci, cx] of [[1, -cellSpacing], [2, 0], [3, cellSpacing]]) {
      const cz = ci === 2 ? -0.035 * S : 0.025 * S;
      const cellY = L.trayTopY - 0.006 * S;

      const capBot = makeMesh(`crate_cell_${ci}_cap_bot`, cellCapGeo, matMetal);
      capBot.position.set(cx, cellY, cz);
      animGroup.add(capBot);

      const coreMesh = markNamedPart(makeMesh(`crate_cell_${ci}_core`, cellCoreGeo, matCore, false));
      coreMesh.position.set(cx, cellY + 0.034 * S, cz);
      animGroup.add(coreMesh);

      const glassMesh = makeMesh(`crate_cell_${ci}_glass`, cellGlassGeo, matGlass, false);
      glassMesh.position.set(cx, cellY + 0.034 * S + 0.088 * S, cz);
      animGroup.add(glassMesh);

      const capTop = makeMesh(`crate_cell_${ci}_cap_top`, cellCapGeo, matMetal);
      capTop.rotation.x = Math.PI;
      capTop.position.set(cx, cellY + 0.244 * S, cz);
      animGroup.add(capTop);
    }
    cellCoreGeo.dispose(); cellCapGeo.dispose(); cellGlassGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    for (const [xi, xx, xz, rotY] of [[1, -cellSpacing * 0.48, -0.095 * S, 0.5], [2, cellSpacing * 0.52, -0.085 * S, 1.3]]) {
      const shard = makeMesh(`crate_xeno_crystal_${xi}`, shardGeo, matCore, false);
      shard.scale.set(0.75, 1.45, 0.75);
      shard.position.set(xx, L.trayTopY + 0.042 * S, xz);
      shard.rotation.set(0.18 * xi, rotY, -0.14 * xi);
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.94, L.lidH, L.baseD, L.baseD * 0.92, L.archH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.076 * S, 0.072 * S, L.lidH + 0.016 * S,
    L.baseD + 0.022 * S, L.baseD * 0.92 + 0.024 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`crate_lid_band_${bi}`, bandGeo, matArmor);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const crownPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.38, 0.024 * S, L.baseD * 0.44, 0.008 * S, 1, 2.4));
  const crownPlate = markNamedPart(makeMesh('crate_lid_crown_plate', crownPlateGeo, matArmor));
  crownPlate.position.set(0, L.lidH + L.archH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(crownPlate);
  crownPlateGeo.dispose();

  const matTopGlyph = makeCanvasDecal('mat_alien_top_glyph', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.glyphBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.glyphInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
      const px = w * 0.5 + Math.cos(a) * 44;
      const py = h * 0.44 + Math.sin(a) * 44;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.glyphInk;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIO-CARGO', w * 0.5, h * 0.82, w - 40);
  }, {
    width: 256,
    height: 192,
    roughness: 0.34,
    metalness: 0.20,
    dayEmissive: pal.glyphInk,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glyphInk,
    nightEmissiveIntensity: 0.80
  });
  mountSurfaceDecal('crate_top_glyph', crownPlate, matTopGlyph, [L.baseW * 0.32, L.baseD * 0.36], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.046 * S], [0.044 * S, 0.046 * S], [0.032 * S, -0.052 * S], [0, -0.068 * S], [-0.032 * S, -0.052 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matMetal));
  hasp.position.set(0, 0.012 * S, L.baseD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  const slotStep = Math.min(L.innerW * 0.30, 0.21 * S);
  addSocket('slot_1', animGroup, [-slotStep, L.trayTopY + 0.01 * S, 0.025 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_2', animGroup, [0, L.trayTopY + 0.01 * S, -0.035 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_3', animGroup, [slotStep, L.trayTopY + 0.01 * S, 0.025 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_alien_supply_crate',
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