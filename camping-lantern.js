// Asset: camping_lantern | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Style: vinyl_chibi (Cozy Artisan Wood)
export const meta = {
  id: 'camping_lantern',
  name: 'Camping Lantern',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['camping', 'lantern', 'lamp', 'outdoor', 'cozy', 'light', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial anchor for hanging hooks or overhead suspension',
    interior_socket: 'Center of glass globe around the glowing mantle for firefly or warm aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_enamel',
      options: ['forest_enamel', 'campfire_red', 'brass_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasWireCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReflectorShade: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forest Enamel Lantern',
      values: { colorway: 'forest_enamel', accentColor: '', lanternHeight: 0.42, hasWireCage: true, hasReflectorShade: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Lantern',
      values: { colorway: 'campfire_red', accentColor: '', lanternHeight: 0.34, hasWireCage: false, hasReflectorShade: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Expedition',
      values: { colorway: 'brass_expedition', accentColor: '', lanternHeight: 0.50, hasWireCage: true, hasReflectorShade: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Campfire Night Glow',
      values: { colorway: 'forest_enamel', accentColor: '#FF9E2C', lanternHeight: 0.44, hasWireCage: true, hasReflectorShade: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Red Reflector Storm Lamp',
      values: { colorway: 'campfire_red', accentColor: '#00E5FF', lanternHeight: 0.38, hasWireCage: false, hasReflectorShade: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'wooden_camp_crate',
    'campfire_cooking_pot',
    'canvas_expedition_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, rand, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_enamel', 'campfire_red', 'brass_expedition'], 'forest_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.34, 0.52, 0.42);
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const hasReflectorShade = options.hasReflectorShade !== undefined ? Boolean(options.hasReflectorShade) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasWireCage, hasReflectorShade, nightMode, scale: scaleVal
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
    forest_enamel:    { enamel: '#2F6F4E', brass: '#D4A24C', iron: '#3A414A', rubber: '#2C3138', wood: '#9C6B3F', glass: '#DDF2FA', glow: '#FF9E2C' },
    campfire_red:     { enamel: '#C93B4B', brass: '#D9A84E', iron: '#3B3F47', rubber: '#2A2D33', wood: '#8C5B32', glass: '#E5F4FA', glow: '#FFB03B' },
    brass_expedition: { enamel: '#B98A3C', brass: '#E2B659', iron: '#3A3632', rubber: '#2F2C2A', wood: '#6E4726', glass: '#E6F5FC', glow: '#FF9424' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const rTank = totalH * 0.295;
  const footH = 0.014 * S;
  const tankY0 = footH * 0.65;
  const tankH = totalH * 0.285;
  const tankTopY = tankY0 + tankH;
  const lowerCollarH = totalH * 0.068;
  const lowerCollarY0 = tankTopY - 0.008 * S;
  const globeY0 = lowerCollarY0 + lowerCollarH - 0.008 * S;
  const globeH = totalH * 0.355;
  const globeY1 = globeY0 + globeH;
  const rGlobe = rTank * 0.74;
  const rCageMid = rTank * 0.92;
  const rWire = Math.max(0.0045 * S, totalH * 0.012);
  const upperCollarH = totalH * 0.058;
  const upperCollarY0 = globeY1 - 0.008 * S;
  const hoodY0 = upperCollarY0 + upperCollarH - 0.008 * S;
  const hoodH = totalH * 0.215;
  const hoodTopY = hoodY0 + hoodH;
  const rHood = rTank * 0.94;
  const finialH = totalH * 0.055;
  const finialY = hoodTopY - 0.006 * S;
  const bailHingeY = hoodY0 + hoodH * 0.52;
  const bailHingeX = rHood * 0.70;
  const bailArchH = totalH * 0.34;
  const mantleY = globeY0 + globeH * 0.46;
  const dimmerY = lowerCollarY0 + lowerCollarH * 0.54;
  const dimmerZ = rTank * 0.94;
  const rGauge = totalH * 0.058;
  const gaugeY = tankY0 + tankH * 0.46;
  const gaugeZ = rTank * 0.97;

  const L = strictLayout({
    S, totalH, rTank, footH, tankY0, tankH, tankTopY,
    lowerCollarH, lowerCollarY0, globeY0, globeH, globeY1, rGlobe, rCageMid, rWire,
    upperCollarH, upperCollarY0, hoodY0, hoodH, hoodTopY, rHood,
    finialH, finialY, bailHingeY, bailHingeX, bailArchH,
    mantleY, dimmerY, dimmerZ, rGauge, gaugeY, gaugeZ
  });

  const segMain = lodSeg(24, 14);
  const segSub = lodSeg(14, 8);
  const segTube = lodSeg(10, 6);

  const matEnamel = makeMat('mat_lantern_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.38,
    metalness: 0.14,
    clearcoat: 0.28,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_lantern_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matMantle = makeMat('mat_lantern_mantle', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.46,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_lantern_filament', 'emissive_core', {
    color: '#FFFDF5',
    roughness: 0.22,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.20 : 0.45,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_enamel) matByName.mat_lantern_enamel.color.set(p.enamel);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_rubber) matByName.mat_lantern_rubber.color.set(p.rubber);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_mantle) {
      setDayEmissive(matByName.mat_lantern_mantle, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_mantle, gHex, 1.85);
    }
    if (matByName.mat_lantern_filament) {
      setDayEmissive(matByName.mat_lantern_filament, gHex, 0.45);
      setNightEmissive(matByName.mat_lantern_filament, gHex, 2.20);
    }
  });

  // 1. Base Rubber Bumper & 4 Grounded Feet
  const bumperGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rTank * 0.96, 0.004 * S],
    [L.rTank * 1.035, 0.012 * S],
    [L.rTank * 1.035, 0.028 * S],
    [L.rTank * 0.98, 0.036 * S],
    [0, 0.036 * S]
  ], segMain);
  const bumperMesh = markNamedPart(makeMesh('lantern_rubber_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const footGeo = makeRoundedBox(0.038 * S, L.footH, 0.038 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(a) * L.rTank * 0.78, L.footH * 0.5, Math.sin(a) * L.rTank * 0.78);
    foot.rotation.y = -a;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Fuel Tank Reservoir (Primary Mass)
  const tankGeo = makeLatheProfile([
    [0, L.tankY0],
    [L.rTank * 0.97, L.tankY0],
    [L.rTank * 1.01, L.tankY0 + L.tankH * 0.14],
    [L.rTank * 1.00, L.tankY0 + L.tankH * 0.56],
    [L.rTank * 0.92, L.tankY0 + L.tankH * 0.78],
    [L.rTank * 0.78, L.tankY0 + L.tankH * 0.94],
    [L.rTank * 0.70, L.tankTopY],
    [0, L.tankTopY]
  ], segMain);
  const tankMesh = markNamedPart(makeMesh('lantern_fuel_tank', tankGeo, matEnamel));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const tankTrimGeo = new THREE.TorusGeometry(L.rTank * 0.995, 0.0075 * S, 8, segMain);
  const tankTrim = makeMesh('lantern_tank_collar', tankTrimGeo, matBrass);
  tankTrim.rotation.x = Math.PI * 0.5;
  tankTrim.position.set(0, L.tankY0 + L.tankH * 0.16, 0);
  animGroup.add(tankTrim);
  tankTrimGeo.dispose();

  // 3. Lower Brass Burner Collar & Globe Seat
  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lowerCollarY0],
    [L.rTank * 0.76, L.lowerCollarY0],
    [L.rTank * 0.80, L.lowerCollarY0 + L.lowerCollarH * 0.35],
    [L.rTank * 0.78, L.lowerCollarY0 + L.lowerCollarH * 0.82],
    [L.rTank * 0.72, L.lowerCollarY0 + L.lowerCollarH],
    [0, L.lowerCollarY0 + L.lowerCollarH]
  ], segMain));
  const lowerCollarMesh = markNamedPart(makeMesh('lantern_lower_collar', lowerCollarGeo, matBrass));
  animGroup.add(lowerCollarMesh);
  lowerCollarGeo.dispose();

  // 4. Interior Burner Pedestal, Air Tubes & Glowing Mantle Core
  const burnerGeo = makeLatheProfile([
    [0, L.globeY0 - 0.006 * S],
    [L.rGlobe * 0.42, L.globeY0 - 0.006 * S],
    [L.rGlobe * 0.36, L.globeY0 + L.globeH * 0.14],
    [L.rGlobe * 0.24, L.globeY0 + L.globeH * 0.26],
    [L.rGlobe * 0.20, L.globeY0 + L.globeH * 0.34],
    [0, L.globeY0 + L.globeH * 0.34]
  ], segSub);
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_pedestal', burnerGeo, matBrass));
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tubeGeo = makeTaperedTube([
      [sgn * L.rGlobe * 0.32, L.globeY0 + 0.002 * S, 0],
      [sgn * L.rGlobe * 0.40, L.globeY0 + L.globeH * 0.48, 0],
      [sgn * L.rGlobe * 0.24, L.globeY1 - 0.004 * S, 0]
    ], [0.0065 * S, 0.006 * S, 0.0065 * S], segTube, 8);
    const tubeMesh = makeMesh(`lantern_air_tube_${sgn > 0 ? 'l' : 'r'}`, tubeGeo, matIron);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.mantleY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const mantleGeo = makeSmoothBlob(L.rGlobe * 0.30, {
    wSeg: 14, hSeg: 10, amp: 0.05, freq: 3.5, scaleX: 0.92, scaleY: 1.32, scaleZ: 0.92, seed: 11
  });
  const mantleMesh = markNamedPart(makeMesh('lantern_mantle_core', mantleGeo, matMantle, false));
  corePivot.add(mantleMesh);
  mantleGeo.dispose();

  const filamentGeo = makeLatheProfile([
    [0, -L.rGlobe * 0.14],
    [L.rGlobe * 0.13, -L.rGlobe * 0.04],
    [L.rGlobe * 0.11, L.rGlobe * 0.14],
    [0, L.rGlobe * 0.24]
  ], segSub);
  const filamentMesh = makeMesh('lantern_mantle_tip', filamentGeo, matFilament, false);
  filamentMesh.position.set(0, L.rGlobe * 0.05, 0);
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  // 5. Bulged Hurricane Glass Globe
  const globeGeo = makeLatheProfile([
    [0, L.globeY0],
    [L.rGlobe * 0.88, L.globeY0],
    [L.rGlobe * 1.06, L.globeY0 + L.globeH * 0.24],
    [L.rGlobe * 1.12, L.globeY0 + L.globeH * 0.50],
    [L.rGlobe * 1.06, L.globeY0 + L.globeH * 0.76],
    [L.rGlobe * 0.86, L.globeY1],
    [0, L.globeY1]
  ], segMain);
  const globeMesh = markNamedPart(makeMesh('lantern_glass_globe', globeGeo, matGlass, false));
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // 6. Upper Brass Collar, Optional Reflector Shade & Stepped Enamel Hood
  const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.upperCollarY0],
    [L.rTank * 0.72, L.upperCollarY0],
    [L.rTank * 0.80, L.upperCollarY0 + L.upperCollarH * 0.45],
    [L.rTank * 0.76, L.upperCollarY0 + L.upperCollarH],
    [0, L.upperCollarY0 + L.upperCollarH]
  ], segMain));
  const upperCollarMesh = markNamedPart(makeMesh('lantern_upper_collar', upperCollarGeo, matBrass));
  animGroup.add(upperCollarMesh);
  upperCollarGeo.dispose();

  if (hasReflectorShade) {
    const shadeGeo = makeLatheProfile([
      [0, L.hoodY0 + 0.012 * S],
      [L.rHood * 0.78, L.hoodY0 + 0.014 * S],
      [L.rHood * 1.18, L.hoodY0 + 0.002 * S],
      [L.rHood * 1.48, L.hoodY0 - 0.022 * S],
      [L.rHood * 1.46, L.hoodY0 - 0.030 * S],
      [L.rHood * 1.14, L.hoodY0 - 0.008 * S],
      [L.rHood * 0.74, L.hoodY0 + 0.004 * S],
      [0, L.hoodY0 + 0.004 * S]
    ], segMain);
    const shadeMesh = markNamedPart(makeMesh('lantern_reflector_shade', shadeGeo, matEnamel));
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const shadeRimGeo = new THREE.TorusGeometry(L.rHood * 1.475, 0.007 * S, 8, segMain);
    const shadeRim = makeMesh('lantern_reflector_rim', shadeRimGeo, matBrass);
    shadeRim.rotation.x = Math.PI * 0.5;
    shadeRim.position.set(0, L.hoodY0 - 0.026 * S, 0);
    animGroup.add(shadeRim);
    shadeRimGeo.dispose();
  }

  const hoodGeo = makeLatheProfile([
    [0, L.hoodY0],
    [L.rHood * 0.98, L.hoodY0],
    [L.rHood * 1.02, L.hoodY0 + L.hoodH * 0.14],
    [L.rHood * 0.90, L.hoodY0 + L.hoodH * 0.34],
    [L.rHood * 0.68, L.hoodY0 + L.hoodH * 0.52],
    [L.rHood * 0.64, L.hoodY0 + L.hoodH * 0.76],
    [L.rHood * 0.44, L.hoodY0 + L.hoodH * 0.94],
    [L.rHood * 0.32, L.hoodTopY],
    [0, L.hoodTopY]
  ], segMain);
  const hoodMesh = markNamedPart(makeMesh('lantern_hood', hoodGeo, matEnamel));
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Top-down detail: 8 radial dark iron vent ribs around upper chimney neck
  const ventRibGeo = makeRoundedBox(0.011 * S, L.hoodH * 0.26, 0.018 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`lantern_vent_rib_${i + 1}`, ventRibGeo, matIron);
    const rVent = L.rHood * 0.64;
    rib.position.set(Math.cos(a) * rVent, L.hoodY0 + L.hoodH * 0.65, Math.sin(a) * rVent);
    rib.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(rib);
  }
  ventRibGeo.dispose();

  // Top Brass Finial Cap
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialY],
    [L.rHood * 0.24, L.finialY],
    [L.rHood * 0.26, L.finialY + L.finialH * 0.35],
    [L.rHood * 0.16, L.finialY + L.finialH * 0.72],
    [L.rHood * 0.10, L.finialY + L.finialH],
    [0, L.finialY + L.finialH]
  ], segSub));
  const finialMesh = markNamedPart(makeMesh('lantern_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 7. Optional Protective Wire Cage (Structure Knob)
  if (hasWireCage) {
    const bossGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rBot = L.rTank * 0.77;
      const rTop = L.rTank * 0.76;
      const yBot = L.lowerCollarY0 + L.lowerCollarH * 0.52;
      const yMid = L.globeY0 + L.globeH * 0.50;
      const yTop = L.upperCollarY0 + L.upperCollarH * 0.48;

      const barGeo = makeTaperedTube([
        [ca * rBot, yBot, sa * rBot],
        [ca * (L.rCageMid * 0.96), L.globeY0 + L.globeH * 0.20, sa * (L.rCageMid * 0.96)],
        [ca * L.rCageMid, yMid, sa * L.rCageMid],
        [ca * (L.rCageMid * 0.96), L.globeY0 + L.globeH * 0.80, sa * (L.rCageMid * 0.96)],
        [ca * rTop, yTop, sa * rTop]
      ], L.rWire, segTube, 8);
      const barMesh = makeMesh(`lantern_cage_bar_${i + 1}`, barGeo, matBrass);
      animGroup.add(barMesh);
      barGeo.dispose();

      const bossBot = makeMesh(`lantern_cage_boss_bot_${i + 1}`, bossGeo, matIron);
      bossBot.position.set(ca * rBot, yBot, sa * rBot);
      bossBot.rotation.y = -a + Math.PI * 0.5;
      animGroup.add(bossBot);

      const bossTop = makeMesh(`lantern_cage_boss_top_${i + 1}`, bossGeo, matIron);
      bossTop.position.set(ca * rTop, yTop, sa * rTop);
      bossTop.rotation.y = -a + Math.PI * 0.5;
      animGroup.add(bossTop);
    }
    bossGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCageMid, L.rWire * 0.95, 8, segMain);
    const cageRing = markNamedPart(makeMesh('lantern_cage_mid_ring', cageRingGeo, matBrass));
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, L.globeY0 + L.globeH * 0.50, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 8. Articulated Swinging Bail Handle & Turned Wood Grip
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`lantern_bail_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matIron);
    ear.position.set(sgn * L.bailHingeX, L.bailHingeY, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const bailPivot = markNamedPart(mountPivotAtLocal('bail_handle_pivot', animGroup, [0, L.bailHingeY, 0], {
    role: 'handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 115] }
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_handle_offset', { rot: [0.14, 0, 0] });

  const bailWireGeo = makeTaperedTube([
    [-L.bailHingeX, 0, 0],
    [-L.bailHingeX * 1.18, L.bailArchH * 0.38, 0],
    [-L.bailHingeX * 0.96, L.bailArchH * 0.86, 0],
    [-L.bailHingeX * 0.42, L.bailArchH, 0],
    [L.bailHingeX * 0.42, L.bailArchH, 0],
    [L.bailHingeX * 0.96, L.bailArchH * 0.86, 0],
    [L.bailHingeX * 1.18, L.bailArchH * 0.38, 0],
    [L.bailHingeX, 0, 0]
  ], L.rWire * 1.05, lodSeg(20, 12), 8);
  const bailWire = markNamedPart(makeMesh('lantern_bail_wire', bailWireGeo, matIron));
  bailOffset.add(bailWire);
  bailWireGeo.dispose();

  const gripLen = L.bailHingeX * 0.72;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.011 * S, -gripLen * 0.5],
    [0.015 * S, -gripLen * 0.25],
    [0.016 * S, 0],
    [0.015 * S, gripLen * 0.25],
    [0.011 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], segSub);
  const bailGrip = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matWood));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, L.bailArchH, 0);
  bailOffset.add(bailGrip);
  gripGeo.dispose();

  // 9. Front Details (+Z): Brass Dimmer Knob & Round Pressure Gauge Decal
  const dimmerStemGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, L.rTank * 0.26, 8);
  const dimmerStem = makeMesh('lantern_dimmer_stem', dimmerStemGeo, matBrass);
  dimmerStem.rotation.x = Math.PI * 0.5;
  dimmerStem.position.set(0, L.dimmerY, L.rTank * 0.82);
  animGroup.add(dimmerStem);
  dimmerStemGeo.dispose();

  const dimmerPivot = markNamedPart(mountPivotAtLocal('dimmer_knob_pivot', animGroup, [0, L.dimmerY, L.dimmerZ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const dimmerWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.009 * S],
    [0.019 * S, -0.009 * S],
    [0.022 * S, -0.004 * S],
    [0.022 * S, 0.004 * S],
    [0.018 * S, 0.009 * S],
    [0, 0.009 * S]
  ], segSub));
  const dimmerWheel = markNamedPart(makeMesh('lantern_dimmer_knob', dimmerWheelGeo, matIron));
  dimmerWheel.rotation.x = Math.PI * 0.5;
  dimmerPivot.add(dimmerWheel);
  dimmerWheelGeo.dispose();

  const gaugeBezelGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rGauge, L.rGauge * 1.06, 0.022 * S, segSub));
  const gaugeBezel = markNamedPart(makeMesh('lantern_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.gaugeY, L.gaugeZ);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_lantern_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2C3138';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP PSI', cx, cy + r * 0.58, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });

  mountSurfaceDecal('lantern_gauge_decal', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Asymmetric Side Hardware (+X Fuel Cap, -X Hand Pump Plunger)
  const fillerNeckGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.028 * S, 10);
  const fillerNeck = makeMesh('lantern_filler_neck', fillerNeckGeo, matBrass);
  fillerNeck.position.set(L.rTank * 0.78, L.tankY0 + L.tankH * 0.84, 0.012 * S);
  fillerNeck.rotation.z = -0.52;
  animGroup.add(fillerNeck);
  fillerNeckGeo.dispose();

  const fillerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.021 * S, 0],
    [0.022 * S, 0.010 * S],
    [0.018 * S, 0.016 * S],
    [0, 0.016 * S]
  ], segSub));
  const fillerCap = markNamedPart(makeMesh('lantern_filler_cap', fillerCapGeo, matBrass));
  fillerCap.position.set(L.rTank * 0.84, L.tankY0 + L.tankH * 0.92, 0.012 * S);
  fillerCap.rotation.z = -0.52;
  animGroup.add(fillerCap);
  fillerCapGeo.dispose();

  const pumpBodyGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.044 * S, 10);
  const pumpBody = makeMesh('lantern_pump_housing', pumpBodyGeo, matBrass);
  pumpBody.position.set(-L.rTank * 0.88, L.tankY0 + L.tankH * 0.52, -0.010 * S);
  pumpBody.rotation.z = Math.PI * 0.36;
  animGroup.add(pumpBody);
  pumpBodyGeo.dispose();

  const pumpKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.019 * S, 0.012 * S],
    [0.016 * S, 0.018 * S],
    [0, 0.018 * S]
  ], segSub));
  const pumpKnob = markNamedPart(makeMesh('lantern_pump_knob', pumpKnobGeo, matIron));
  pumpKnob.position.set(-L.rTank * 1.04, L.tankY0 + L.tankH * 0.60, -0.010 * S);
  pumpKnob.rotation.z = Math.PI * 0.36 + (rand() - 0.5) * 0.04;
  animGroup.add(pumpKnob);
  pumpKnobGeo.dispose();

  // 11. Back-3/4 Polish (-Z): Brass Serial Plate & Stamped Decal
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 0.62, L.tankH * 0.38, 0.018 * S, 0.005 * S, 1, 2.4));
  const rearPlate = markNamedPart(makeMesh('lantern_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.tankY0 + L.tankH * 0.44, -L.rTank * 0.96);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_lantern_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A3228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAIL CO. #04', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ALL-WEATHER', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('lantern_rear_decal', rearPlate, matRearDecal, [L.rTank * 0.52, L.tankH * 0.28], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 12. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.finialY + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}