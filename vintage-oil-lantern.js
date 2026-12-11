// Asset: vintage_oil_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'vintage_oil_lantern',
  name: 'Vintage Oil Lantern',
  pack: 'lighting_lamps',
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
  affordances: [
    'placeable_floor',
    'placeable_table',
    'light_source',
    'carryable_handle',
    'customizable_colorway'
  ],
  sceneTags: ['lantern', 'oil_lantern', 'lamp', 'lighting', 'camping', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    handle_hang: 'Top apex of the wire bail handle for hanging on hooks, brackets, or poles',
    flame_vfx: 'Inside the hurricane glass globe above the wick for flame or ember VFX',
    base_mount: 'Bottom center of the fuel fount for mounting on pedestals or posts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_expedition',
      options: ['brass_expedition', 'crimson_barn', 'iron_lighthouse']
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
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bailTilt: {
      type: 'number',
      group: 'state',
      default: 0.18,
      min: -1.0,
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition Brass Lantern',
      values: {
        colorway: 'brass_expedition',
        accentColor: '',
        lanternHeight: 0.42,
        hasProtectiveCage: true,
        bailTilt: 0.18,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Barn Lantern',
      values: {
        colorway: 'crimson_barn',
        accentColor: '',
        lanternHeight: 0.32,
        hasProtectiveCage: false,
        bailTilt: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Lighthouse Lantern',
      values: {
        colorway: 'iron_lighthouse',
        accentColor: '',
        lanternHeight: 0.56,
        hasProtectiveCage: true,
        bailTilt: 0.35,
        nightMode: false,
        scale: 1.4
      }
    },
    night_or_state: {
      label: 'Lit Night Watch Lantern',
      values: {
        colorway: 'brass_expedition',
        accentColor: '#FF9E2C',
        lanternHeight: 0.44,
        hasProtectiveCage: true,
        bailTilt: 0.25,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Arcane Flame Barn Lantern',
      values: {
        colorway: 'crimson_barn',
        accentColor: '#00E5FF',
        lanternHeight: 0.48,
        hasProtectiveCage: false,
        bailTilt: -0.55,
        nightMode: true,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'wall_lantern_bracket',
    'kerosene_oil_can',
    'campfire_tripod_stand',
    'wooden_camp_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_expedition', 'crimson_barn', 'iron_lighthouse'], 'brass_expedition');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.32, 0.56, 0.42);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const bailTilt = clamp(options.bailTilt, -1.0, 1.0, 0.18);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasProtectiveCage, bailTilt, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brass_expedition: {
      body: '#B88438',
      brass: '#D8AA4E',
      iron: '#3A414A',
      wood: '#8A5630',
      glass: '#D8EEF8',
      oil: '#D98624',
      flame: '#FF9E2C',
      flameCore: '#FFF3C4',
      plaqueBg: '#2B2219'
    },
    crimson_barn: {
      body: '#B5383E',
      brass: '#D4A24C',
      iron: '#343A42',
      wood: '#9C6B3F',
      glass: '#E2F2FA',
      oil: '#E09128',
      flame: '#FF9626',
      flameCore: '#FFF5CC',
      plaqueBg: '#3A191B'
    },
    iron_lighthouse: {
      body: '#485463',
      brass: '#C99B49',
      iron: '#2C323B',
      wood: '#6E4726',
      glass: '#C9E7F7',
      oil: '#CC7D20',
      flame: '#FFAA3B',
      flameCore: '#FFF7D6',
      plaqueBg: '#1F252E'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.brass_expedition;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const rFount = 0.098 * S * (0.85 + 0.35 * (lanternHeight / 0.42));
  const footH = 0.018 * S;
  const fountH = totalH * 0.255;
  const burnerH = totalH * 0.088;
  const burnerTopY = fountH + burnerH;
  const globeH = totalH * 0.375;
  const globeBotY = burnerTopY - 0.008 * S;
  const globeTopY = globeBotY + globeH;
  const rGlobeBot = rFount * 0.56;
  const rGlobeBelly = rFount * 0.78;
  const rGlobeTop = rFount * 0.50;
  const hoodBaseY = globeTopY - 0.010 * S;
  const hoodH = totalH * 0.135;
  const chimneyBaseY = hoodBaseY + hoodH * 0.72;
  const chimneyH = totalH * 0.105;
  const capTopY = chimneyBaseY + chimneyH + 0.022 * S;
  const rPipeOut = rFount * 1.12;
  const rPipe = 0.0115 * S;
  const bailHingeY = hoodBaseY + hoodH * 0.34;
  const bailArcH = (capTopY - bailHingeY) + 0.056 * S;
  const flameBaseY = burnerTopY + 0.018 * S;
  const rDial = 0.020 * S;

  const L = strictLayout({
    S, totalH, rFount, footH, fountH, burnerH, burnerTopY,
    globeH, globeBotY, globeTopY, rGlobeBot, rGlobeBelly, rGlobeTop,
    hoodBaseY, hoodH, chimneyBaseY, chimneyH, capTopY,
    rPipeOut, rPipe, bailHingeY, bailArcH, flameBaseY, rDial
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_lantern_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.44,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.14
  });
  const matIron = makeMat('mat_lantern_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.46,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.22
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.26
  });
  const matWick = makeMat('mat_lantern_wick', 'cloth_accent', {
    color: '#D8CEBA',
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.30
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matOil = makeMat('mat_lantern_oil', 'secondary_trim', {
    color: pal.oil,
    roughness: 0.16,
    metalness: 0.08
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameHex,
    roughness: 0.18,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.38,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_flame_inner', 'emissive_core', {
    color: pal.flameCore,
    roughness: 0.14,
    metalness: 0.02,
    emissive: pal.flameCore,
    emissiveIntensity: nightMode ? 2.10 : 0.55,
    dayEmissive: pal.flameCore,
    dayEmissiveIntensity: 0.55,
    nightEmissive: pal.flameCore,
    nightEmissiveIntensity: 2.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_expedition;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_body) matByName.mat_lantern_body.color.set(p.body);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_oil) matByName.mat_lantern_oil.color.set(p.oil);
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.38);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.75);
    }
    if (matByName.mat_flame_inner) {
      matByName.mat_flame_inner.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_inner, p.flameCore, 0.55);
      setNightEmissive(matByName.mat_flame_inner, p.flameCore, 2.10);
    }
  });

  const segLathe = lodSeg(24, 14);
  const segSmall = lodSeg(14, 10);

  // 1. Base Rubber/Iron Wear Rim + Sculpted Fuel Fount Tank
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFount * 0.96, 0],
    [L.rFount * 1.03, L.footH * 0.35],
    [L.rFount * 1.02, L.footH],
    [L.rFount * 0.92, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], segLathe));
  const rimMesh = markNamedPart(makeMesh('lantern_base_rim', rimGeo, matIron));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const fountGeo = makeLatheProfile([
    [0, L.footH * 0.5],
    [L.rFount * 0.94, L.footH * 0.5],
    [L.rFount * 0.98, L.footH + (L.fountH - L.footH) * 0.22],
    [L.rFount * 0.96, L.footH + (L.fountH - L.footH) * 0.56],
    [L.rFount * 0.80, L.footH + (L.fountH - L.footH) * 0.82],
    [L.rFount * 0.60, L.fountH * 0.96],
    [L.rFount * 0.54, L.fountH + 0.006 * S],
    [0, L.fountH + 0.006 * S]
  ], segLathe);
  const fountMesh = markNamedPart(makeMesh('lantern_fount_tank', fountGeo, matBody));
  animGroup.add(fountMesh);
  fountGeo.dispose();

  const fountBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.fountH * 0.44],
    [L.rFount * 1.01, L.fountH * 0.44],
    [L.rFount * 1.035, L.fountH * 0.50],
    [L.rFount * 1.01, L.fountH * 0.56],
    [0, L.fountH * 0.56]
  ], segLathe));
  const fountBead = makeMesh('lantern_fount_bead', fountBeadGeo, matBrass);
  animGroup.add(fountBead);
  fountBeadGeo.dispose();

  // 2. Front Embossed Manufacturer Nameplate + Decal (+Z)
  const plaqueW = L.rFount * 0.72;
  const plaqueH = L.fountH * 0.34;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.003 * S, 1, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('lantern_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.fountH * 0.50, L.rFount * 0.965);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D487';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 88', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('HURRICANE OIL', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('lantern_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`lantern_plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx * plaqueW * 0.42, L.fountH * 0.50, L.rFount * 0.965 + 0.007 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 3. Asymmetric Brass Fuel Filler Cap (Front-Right Shoulder)
  const fillerAng = 0.64;
  const fillerX = Math.sin(fillerAng) * L.rFount * 0.66;
  const fillerZ = Math.cos(fillerAng) * L.rFount * 0.66;
  const fillerY = L.fountH * 0.82;
  const fillerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.013 * S, -0.012 * S],
    [0.013 * S, 0.014 * S],
    [0.018 * S, 0.016 * S],
    [0.019 * S, 0.028 * S],
    [0.015 * S, 0.032 * S],
    [0, 0.032 * S]
  ], segSmall));
  const fillerMesh = markNamedPart(makeMesh('lantern_filler_cap', fillerGeo, matBrass));
  fillerMesh.position.set(fillerX, fillerY, fillerZ);
  fillerMesh.rotation.set(0.32, fillerAng, -0.22);
  animGroup.add(fillerMesh);
  fillerGeo.dispose();

  // 4. Back Fuel-Level Sight Gauge (-Z for Back-3/4 Polish)
  const sightH = L.fountH * 0.52;
  const sightFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, sightH, 0.016 * S, 0.004 * S, 1, smoothVal));
  const sightFrame = markNamedPart(makeMesh('lantern_sight_gauge_frame', sightFrameGeo, matBrass));
  sightFrame.position.set(0, L.fountH * 0.48, -L.rFount * 0.95);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const oilColGeo = makeRoundedBox(0.016 * S, sightH * 0.68, 0.010 * S, 0.003 * S, 1, 2.2);
  const oilCol = makeMesh('lantern_sight_oil_level', oilColGeo, matOil);
  oilCol.position.set(0, L.fountH * 0.44, -L.rFount * 0.95 - 0.006 * S);
  animGroup.add(oilCol);
  oilColGeo.dispose();

  // 5. Stepped Burner Gallery Collar + Radial Air Vent Ribs
  const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.fountH - 0.006 * S],
    [L.rFount * 0.58, L.fountH - 0.006 * S],
    [L.rFount * 0.62, L.fountH + L.burnerH * 0.25],
    [L.rGlobeBot * 1.06, L.fountH + L.burnerH * 0.55],
    [L.rGlobeBot * 1.10, L.burnerTopY],
    [L.rGlobeBot * 0.96, L.burnerTopY + 0.006 * S],
    [0, L.burnerTopY + 0.006 * S]
  ], segLathe));
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_collar', burnerGeo, matBrass));
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const ventRibGeo = makeRoundedBox(0.009 * S, L.burnerH * 0.74, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let vi = 0; vi < 6; vi++) {
    const a = (vi / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`lantern_burner_rib_${vi + 1}`, ventRibGeo, matIron);
    rib.position.set(Math.sin(a) * L.rGlobeBot * 1.04, L.fountH + L.burnerH * 0.52, Math.cos(a) * L.rGlobeBot * 1.04);
    rib.rotation.y = a;
    animGroup.add(rib);
  }
  ventRibGeo.dispose();

  // 6. Rotary Wick Adjustment Dial (Right Side +X)
  const dialY = L.fountH + L.burnerH * 0.48;
  const dialX = L.rPipeOut + 0.018 * S;
  const dialShaft = makeStrutBetween(
    'lantern_wick_shaft',
    [L.rGlobeBot * 0.85, dialY, 0],
    [dialX, dialY, 0],
    0.0055 * S,
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(dialShaft);

  const wickDialPivot = markNamedPart(mountPivotAtLocal('wick_dial_pivot', animGroup, [dialX, dialY, 0], {
    role: 'wick_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const cogPts = makeCogPoints(12, L.rDial, L.rDial * 0.78, 0.46);
  const dialWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.009 * S, 0.0022 * S, {
    axis: 'x',
    bevelSegments: 1
  }));
  const dialWheel = makeMesh('lantern_wick_dial_wheel', dialWheelGeo, matBrass);
  wickDialPivot.add(dialWheel);
  dialWheelGeo.dispose();

  // 7. Inner Wick Sleeve, Woven Cotton Wick & Flame Energy Core (core_pivot)
  const wickSleeveGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const wickSleeve = makeMesh('lantern_wick_sleeve', wickSleeveGeo, matBrass);
  wickSleeve.position.set(0, L.burnerTopY + 0.008 * S, 0);
  animGroup.add(wickSleeve);
  wickSleeveGeo.dispose();

  const wickGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const wickMesh = makeMesh('lantern_cotton_wick', wickGeo, matWick);
  wickMesh.position.set(0, L.burnerTopY + 0.020 * S, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.2 }
  }));

  const flameH = L.globeH * 0.34;
  const flameOuterGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, flameH * 0.14],
    [0.018 * S, flameH * 0.36],
    [0.013 * S, flameH * 0.66],
    [0.005 * S, flameH * 0.88],
    [0, flameH]
  ], segSmall);
  const flameOuter = markNamedPart(makeMesh('lantern_flame_outer', flameOuterGeo, matFlameOuter, false));
  corePivot.add(flameOuter);
  flameOuterGeo.dispose();

  const flameInnerGeo = makeLatheProfile([
    [0, 0.004 * S],
    [0.008 * S, flameH * 0.18],
    [0.010 * S, flameH * 0.38],
    [0.005 * S, flameH * 0.62],
    [0, flameH * 0.74]
  ], segSmall);
  const flameInner = makeMesh('lantern_flame_inner', flameInnerGeo, matFlameInner, false);
  flameInner.position.set(0, 0.002 * S, 0);
  corePivot.add(flameInner);
  flameInnerGeo.dispose();

  // 8. Bulged Hurricane Glass Globe (Watertight Ends Seated Inside Brass Collars)
  const globeGeo = makeLatheProfile([
    [0, L.globeBotY],
    [L.rGlobeBot, L.globeBotY],
    [L.rGlobeBelly * 0.94, L.globeBotY + L.globeH * 0.22],
    [L.rGlobeBelly, L.globeBotY + L.globeH * 0.44],
    [L.rGlobeBelly * 0.88, L.globeBotY + L.globeH * 0.72],
    [L.rGlobeTop, L.globeTopY],
    [0, L.globeTopY]
  ], segLathe);
  const globeMesh = markNamedPart(makeMesh('lantern_glass_globe', globeGeo, matGlass, false));
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // 9. Twin Tubular Side Air-Draft Pipes + Shoulder Collar Flanges
  const pipeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rPipe * 1.65, -0.006 * S],
    [L.rPipe * 1.50, 0.014 * S],
    [L.rPipe * 1.25, 0.018 * S],
    [0, 0.018 * S]
  ], segSmall));

  for (const [idx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pipePts = [
      [sx * L.rFount * 0.74, L.fountH * 0.78, 0],
      [sx * L.rPipeOut, L.fountH + L.burnerH * 0.85, 0],
      [sx * L.rPipeOut, L.globeBotY + L.globeH * 0.52, 0],
      [sx * L.rPipeOut * 0.96, L.hoodBaseY + L.hoodH * 0.30, 0],
      [sx * L.rGlobeTop * 0.70, L.chimneyBaseY + L.chimneyH * 0.25, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, L.rPipe, {
      tubularSeg: lodSeg(22, 14),
      radialSeg: lodSeg(10, 8),
      capEnds: true
    });
    const pipeMesh = markNamedPart(makeMesh(`lantern_air_pipe_${tag}`, pipeGeo, matBody));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const collar = makeMesh(`lantern_pipe_collar_${tag}`, pipeCollarGeo, matBrass);
    collar.position.set(sx * L.rFount * 0.76, L.fountH * 0.84, 0);
    collar.rotation.z = -sx * 0.32;
    animGroup.add(collar);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, smoothVal));
    const lug = makeMesh(`lantern_bail_lug_${tag}`, lugGeo, matBrass);
    lug.position.set(sx * (L.rPipeOut + 0.004 * S), L.bailHingeY, 0);
    animGroup.add(lug);
    lugGeo.dispose();
  }
  pipeCollarGeo.dispose();

  // Left-Side Globe-Lift Lever (-X)
  const liftPts = [
    [-L.rPipeOut, L.fountH + L.burnerH * 0.70, 0],
    [-L.rPipeOut - 0.028 * S, L.fountH + L.burnerH * 0.56, 0.016 * S],
    [-L.rPipeOut - 0.042 * S, L.fountH + L.burnerH * 0.38, 0.026 * S]
  ];
  const liftGeo = makeTaperedTube(liftPts, 0.0045 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
  const liftLever = markNamedPart(makeMesh('lantern_globe_lift_lever', liftGeo, matIron));
  animGroup.add(liftLever);
  liftGeo.dispose();

  // 10. Conditional Protective Wire Guard Cage (Structure Knob)
  if (hasProtectiveCage) {
    const rCageMid = L.rGlobeBelly + 0.013 * S;
    const midY = L.globeBotY + L.globeH * 0.45;
    const ringGeo = new THREE.TorusGeometry(rCageMid, 0.0042 * S, 8, segLathe);
    const cageRing = markNamedPart(makeMesh('lantern_cage_mid_ring', ringGeo, matIron));
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, midY, 0);
    animGroup.add(cageRing);
    ringGeo.dispose();

    const wireAngles = [0.68, Math.PI - 0.68, -0.68, -Math.PI + 0.68];
    for (let wi = 0; wi < wireAngles.length; wi++) {
      const a = wireAngles[wi];
      const sinA = Math.sin(a);
      const cosA = Math.cos(a);
      const wPts = [
        [sinA * (L.rGlobeBot * 1.03), L.burnerTopY - 0.004 * S, cosA * (L.rGlobeBot * 1.03)],
        [sinA * (rCageMid * 0.97), L.globeBotY + L.globeH * 0.22, cosA * (rCageMid * 0.97)],
        [sinA * rCageMid, midY, cosA * rCageMid],
        [sinA * (rCageMid * 0.92), L.globeBotY + L.globeH * 0.74, cosA * (rCageMid * 0.92)],
        [sinA * (L.rGlobeTop * 1.05), L.hoodBaseY + 0.006 * S, cosA * (L.rGlobeTop * 1.05)]
      ];
      const wGeo = makeTaperedTube(wPts, 0.0038 * S, { tubularSeg: 14, radialSeg: 6, capEnds: true });
      const wMesh = makeMesh(`lantern_cage_wire_${wi + 1}`, wGeo, matIron);
      animGroup.add(wMesh);
      wGeo.dispose();
    }
  }

  // 11. Tiered Ventilator Hood, Fluted Chimney & Top Rain Cap (Top-Down Polish)
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.hoodBaseY],
    [L.rGlobeTop * 1.18, L.hoodBaseY],
    [L.rGlobeTop * 1.24, L.hoodBaseY + L.hoodH * 0.18],
    [L.rGlobeTop * 1.02, L.hoodBaseY + L.hoodH * 0.55],
    [L.rGlobeTop * 0.76, L.hoodBaseY + L.hoodH],
    [0, L.hoodBaseY + L.hoodH]
  ], segLathe));
  const hoodMesh = markNamedPart(makeMesh('lantern_ventilator_hood', hoodGeo, matBrass));
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0, L.chimneyBaseY],
    [L.rGlobeTop * 0.74, L.chimneyBaseY],
    [L.rGlobeTop * 0.68, L.chimneyBaseY + L.chimneyH * 0.55],
    [L.rGlobeTop * 0.78, L.chimneyBaseY + L.chimneyH],
    [0, L.chimneyBaseY + L.chimneyH]
  ], segLathe);
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney_neck', chimneyGeo, matBody));
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const finGeo = makeRoundedBox(0.008 * S, L.chimneyH * 0.72, 0.016 * S, 0.002 * S, 1, 2.4);
  for (let fi = 0; fi < 6; fi++) {
    const a = (fi / 6) * Math.PI * 2;
    const fin = makeMesh(`lantern_chimney_fin_${fi + 1}`, finGeo, matIron);
    fin.position.set(
      Math.sin(a) * L.rGlobeTop * 0.70,
      L.chimneyBaseY + L.chimneyH * 0.52,
      Math.cos(a) * L.rGlobeTop * 0.70
    );
    fin.rotation.y = a;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const capBaseY = L.chimneyBaseY + L.chimneyH - 0.004 * S;
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capBaseY],
    [L.rGlobeTop * 0.98, capBaseY],
    [L.rGlobeTop * 1.02, capBaseY + 0.008 * S],
    [L.rGlobeTop * 0.68, L.capTopY - 0.004 * S],
    [L.rGlobeTop * 0.24, L.capTopY],
    [0, L.capTopY]
  ], segLathe));
  const capMesh = markNamedPart(makeMesh('lantern_vent_cap', capGeo, matBrass));
  animGroup.add(capMesh);
  capGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 8, segSmall);
  const topRing = markNamedPart(makeMesh('lantern_top_ring', topRingGeo, matBrass));
  topRing.position.set(0, L.capTopY + 0.012 * S, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  // 12. Articulated Swinging Wire Bail Handle + Turned Wooden Grip (Zeroed Rest Pose)
  const bailPivot = markNamedPart(mountPivotAtLocal('bail_handle_pivot', animGroup, [0, L.bailHingeY, 0], {
    role: 'handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 110] },
    defaultOpenRatio: bailTilt
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_handle_offset', { rot: [bailTilt * 1.15, 0, 0] });

  const bailSpanX = L.rPipeOut + 0.010 * S;
  const bailPts = [
    [-bailSpanX, 0, 0],
    [-bailSpanX * 1.06, L.bailArcH * 0.48, 0],
    [-bailSpanX * 0.72, L.bailArcH * 0.90, 0],
    [0, L.bailArcH, 0],
    [bailSpanX * 0.72, L.bailArcH * 0.90, 0],
    [bailSpanX * 1.06, L.bailArcH * 0.48, 0],
    [bailSpanX, 0, 0]
  ];
  const bailWireGeo = makeTaperedTube(bailPts, 0.0048 * S, {
    tubularSeg: lodSeg(26, 16),
    radialSeg: 8,
    capEnds: true
  });
  const bailWire = markNamedPart(makeMesh('lantern_bail_wire', bailWireGeo, matIron));
  bailOffset.add(bailWire);
  bailWireGeo.dispose();

  const gripLen = bailSpanX * 0.62;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.0085 * S, -gripLen * 0.5],
    [0.0125 * S, -gripLen * 0.28],
    [0.0138 * S, 0],
    [0.0125 * S, gripLen * 0.28],
    [0.0085 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], segSmall);
  const bailGrip = markNamedPart(makeMesh('lantern_bail_wood_grip', gripGeo, matWood));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, L.bailArcH, 0);
  bailOffset.add(bailGrip);
  gripGeo.dispose();

  // 13. Standard Sockets & Analytical Colliders
  addSocket('handle_hang', bailOffset, [0, L.bailArcH + 0.014 * S, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('flame_vfx', corePivot, [0, flameH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('base_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });

  addAutoCollider([rimMesh, fountMesh, burnerMesh, globeMesh, hoodMesh, capMesh], {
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}