// Asset: wagon_wheel_chandelier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Rustic wooden wagon wheel chandelier with forged iron tire, suspension chains, dripping beeswax candles, and optional lantern cages.

export const meta = {
  id: 'wagon_wheel_chandelier',
  name: 'Wagon Wheel Chandelier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted_luminaire', 'night_emissive_light', 'customizable_colorway', 'pendulum_sway'],
  sceneTags: ['tavern', 'chandelier', 'wagon_wheel', 'medieval', 'western', 'lighting', 'candle', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    ceiling_mount: 'Top center of ceiling canopy rosette for structural beam attachment',
    center_vfx: 'Center of wagon wheel hub for ambient warm glow or dust mote VFX',
    bottom_hang: 'Bottom tip of central turned finial for hanging charm or banner tassel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tavern_oak',
      options: ['tavern_oak', 'iron_forge', 'gilded_saloon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.00,
      max: 1.80,
      step: 0.10
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasLanternCages: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tavern Oak Chandelier',
      values: { colorway: 'tavern_oak', accentColor: '', wheelDiameter: 1.36, candleCount: 8, hasLanternCages: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cabin Wheel',
      values: { colorway: 'iron_forge', accentColor: '', wheelDiameter: 1.00, candleCount: 6, hasLanternCages: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Banquet Wheel',
      values: { colorway: 'gilded_saloon', accentColor: '', wheelDiameter: 1.80, candleCount: 12, hasLanternCages: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Hearth Glow',
      values: { colorway: 'tavern_oak', accentColor: '#FF9E2C', wheelDiameter: 1.40, candleCount: 8, hasLanternCages: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Flame Forge Wheel',
      values: { colorway: 'iron_forge', accentColor: '#00E5FF', wheelDiameter: 1.50, candleCount: 10, hasLanternCages: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wrought_iron_wall_sconce',
    'hanging_tavern_lantern',
    'oak_banquet_table',
    'wooden_ale_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tavern_oak', 'iron_forge', 'gilded_saloon'], 'tavern_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 1.00, 1.80, 1.36);
  const candleCountRaw = clampInt(options.candleCount, 6, 12, 8);
  const candleCount = candleCountRaw % 2 === 0 ? candleCountRaw : candleCountRaw - 1;
  const hasLanternCages = options.hasLanternCages !== undefined ? Boolean(options.hasLanternCages) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, candleCount, hasLanternCages, nightMode, scale: scaleVal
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
    tavern_oak:    { wood: '#8B5A32', woodDark: '#613D20', iron: '#383F48', brass: '#D4A24C', wax: '#F5EAD2', flame: '#FF9E2C', glass: '#CBE9F8' },
    iron_forge:    { wood: '#584130', woodDark: '#3E2C1F', iron: '#2C323B', brass: '#9AA4B2', wax: '#EDE4D3', flame: '#FF8A24', glass: '#BBD8EC' },
    gilded_saloon: { wood: '#744225', woodDark: '#4F2B17', iron: '#3B342E', brass: '#E8B94E', wax: '#FFF4DC', flame: '#FFB338', glass: '#D8F0FC' }
  };
  const pal = PALETTES[colorway] || PALETTES.tavern_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rWheel = wheelDiameter * 0.5 * S;
  const rimThick = 0.088 * S;
  const rimH = 0.106 * S;
  const rWheelIn = rWheel - rimThick;
  const rWheelMid = rWheel - rimThick * 0.5;
  const rIronTire = rWheel + 0.013 * S;
  const rHub = 0.132 * S;
  const hubH = 0.26 * S;
  const finialH = 0.16 * S;
  const wheelY = finialH + hubH * 0.5;
  const chainDropH = Math.max(0.76 * S, rWheel * 1.28);
  const upperCollarY = wheelY + chainDropH;
  const stemChainH = 0.34 * S;
  const canopyRingY = upperCollarY + stemChainH;
  const canopyH = 0.105 * S;
  const rCanopy = 0.145 * S;
  const totalH = canopyRingY + canopyH;
  const wheelLocalY = wheelY - canopyRingY;
  const collarLocalY = upperCollarY - canopyRingY;
  const finialTipLocalY = -canopyRingY;
  const rPan = 0.064 * S;
  const rCandle = 0.026 * S;
  const rCage = 0.056 * S;
  const cageH = 0.25 * S;

  const L = strictLayout({
    S, rWheel, rimThick, rimH, rWheelIn, rWheelMid, rIronTire,
    rHub, hubH, finialH, wheelY, chainDropH, upperCollarY, stemChainH,
    canopyRingY, canopyH, rCanopy, totalH,
    wheelLocalY, collarLocalY, finialTipLocalY,
    rPan, rCandle, rCage, cageH,
    candleCount, hasLanternCages
  });

  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_wheel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.56, metalness: 0.0
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#221E1A', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tavern_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_wood_dark) matByName.mat_wheel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_candle_flame, fHex, 1.85);
    }
  });

  // 1. Ceiling Canopy Rosette (stationary on animGroup)
  const canopyGeo = makeLatheProfile([
    [0, 0],
    [L.rCanopy * 0.24, 0],
    [L.rCanopy * 0.34, L.canopyH * 0.22],
    [L.rCanopy * 0.62, L.canopyH * 0.45],
    [L.rCanopy * 0.94, L.canopyH * 0.72],
    [L.rCanopy, L.canopyH * 0.86],
    [L.rCanopy * 0.98, L.canopyH],
    [0, L.canopyH]
  ], lodSeg(24, 16));
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy_rosette', canopyGeo, matIron));
  canopyMesh.position.set(0, L.canopyRingY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`canopy_bolt_${i}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rCanopy * 0.76, L.canopyRingY + L.canopyH * 0.56, Math.sin(ang) * L.rCanopy * 0.76);
    animGroup.add(bolt);
  }

  const ceilingHookGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 10);
  const ceilingHook = markNamedPart(makeMesh('ceiling_eye_hook', ceilingHookGeo, matIron));
  ceilingHook.position.set(0, L.canopyRingY - 0.012 * S, 0);
  animGroup.add(ceilingHook);
  ceilingHookGeo.dispose();

  // 2. Pendulum Sway Pivot at ceiling hook ring
  const swayPivot = markNamedPart(mountPivotAtLocal('chandelier_sway_pivot', animGroup, [0, L.canopyRingY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 1.6, swayHz: 0.38 }
  }));

  // 3. Central Suspension Chain & Upper Forged Collar
  makeStrutBetween('stem_chain_core', [0, 0.006 * S, 0], [0, L.collarLocalY + 0.02 * S, 0], 0.007 * S, matIron, {
    embed: 0.016 * S, radialSeg: 6, parent: swayPivot
  });
  const linkGeo = new THREE.TorusGeometry(0.021 * S, 0.0068 * S, 6, 8);
  const stemLinkCount = 6;
  for (let i = 0; i < stemLinkCount; i++) {
    const t = (i + 0.5) / stemLinkCount;
    const ly = L.collarLocalY * t;
    const link = makeMesh(`stem_link_${i}`, linkGeo, matIron);
    link.position.set(0, ly, 0);
    link.scale.set(0.76, 1.25, 0.76);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    swayPivot.add(link);
  }

  const collarGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.036 * S, -0.052 * S],
    [0.068 * S, -0.028 * S],
    [0.076 * S, 0.0],
    [0.062 * S, 0.032 * S],
    [0.038 * S, 0.055 * S],
    [0, 0.062 * S]
  ], lodSeg(20, 14));
  const upperCollar = markNamedPart(makeMesh('upper_suspension_collar', collarGeo, matIron));
  upperCollar.position.set(0, L.collarLocalY, 0);
  swayPivot.add(upperCollar);
  collarGeo.dispose();

  const collarTrimGeo = makeLatheProfile([
    [0.064 * S, -0.012 * S],
    [0.083 * S, -0.008 * S],
    [0.083 * S, 0.008 * S],
    [0.064 * S, 0.012 * S],
    [0.064 * S, -0.012 * S]
  ], lodSeg(20, 14));
  const collarTrim = makeMesh('upper_collar_brass_ring', collarTrimGeo, matBrass);
  collarTrim.position.set(0, L.collarLocalY, 0);
  swayPivot.add(collarTrim);
  collarTrimGeo.dispose();

  // Asymmetric artisan brass tavern tag charm hanging from upper collar (+X side)
  const charmLoop = makeMesh('collar_charm_loop', linkGeo, matBrass);
  charmLoop.position.set(0.082 * S, L.collarLocalY - 0.032 * S, 0.018 * S);
  charmLoop.scale.set(0.65, 0.95, 0.65);
  swayPivot.add(charmLoop);

  const charmTagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.032 * S], [0.018 * S, 0.032 * S], [0.022 * S, -0.022 * S], [0, -0.044 * S], [-0.022 * S, -0.022 * S]],
    0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const charmTag = markNamedPart(makeMesh('collar_artisan_charm', charmTagGeo, matBrass));
  charmTag.position.set(0.084 * S, L.collarLocalY - 0.078 * S, 0.018 * S);
  charmTag.rotation.set(0.08, 0.35, -0.06);
  swayPivot.add(charmTag);
  charmTagGeo.dispose();

  // 4. Primary Wooden Wagon Wheel Felloe + Forged Iron Tire + Inner Band
  const halfRimH = L.rimH * 0.5;
  const bev = 0.012 * S;
  const woodRimGeo = makeLatheProfile([
    [L.rWheelIn + bev, -halfRimH],
    [L.rWheel - bev, -halfRimH],
    [L.rWheel, -halfRimH + bev],
    [L.rWheel, halfRimH - bev],
    [L.rWheel - bev, halfRimH],
    [L.rWheelIn + bev, halfRimH],
    [L.rWheelIn, halfRimH - bev],
    [L.rWheelIn, -halfRimH + bev],
    [L.rWheelIn + bev, -halfRimH]
  ], lodSeg(32, 20));
  const wheelRimMesh = markNamedPart(makeMesh('wagon_wheel_rim', woodRimGeo, matWood));
  wheelRimMesh.position.set(0, L.wheelLocalY, 0);
  swayPivot.add(wheelRimMesh);
  woodRimGeo.dispose();

  const tireHalfH = halfRimH * 0.80;
  const ironTireGeo = makeLatheProfile([
    [L.rWheel - 0.004 * S, -tireHalfH],
    [L.rIronTire - 0.004 * S, -tireHalfH],
    [L.rIronTire, -tireHalfH + 0.006 * S],
    [L.rIronTire, tireHalfH - 0.006 * S],
    [L.rIronTire - 0.004 * S, tireHalfH],
    [L.rWheel - 0.004 * S, tireHalfH],
    [L.rWheel - 0.004 * S, -tireHalfH]
  ], lodSeg(32, 20));
  const ironTireMesh = markNamedPart(makeMesh('wheel_iron_tire', ironTireGeo, matIron));
  ironTireMesh.position.set(0, L.wheelLocalY, 0);
  swayPivot.add(ironTireMesh);
  ironTireGeo.dispose();

  const innerHalfH = halfRimH * 0.62;
  const innerRingGeo = makeLatheProfile([
    [L.rWheelIn - 0.009 * S, -innerHalfH],
    [L.rWheelIn + 0.004 * S, -innerHalfH],
    [L.rWheelIn + 0.004 * S, innerHalfH],
    [L.rWheelIn - 0.009 * S, innerHalfH],
    [L.rWheelIn - 0.009 * S, -innerHalfH]
  ], lodSeg(32, 20));
  const innerRingMesh = markNamedPart(makeMesh('wheel_inner_iron_ring', innerRingGeo, matIron));
  innerRingMesh.position.set(0, L.wheelLocalY, 0);
  swayPivot.add(innerRingMesh);
  innerRingGeo.dispose();

  // 5. Central Turned Wagon Hub & Pendant Finial
  const hubGeo = makeLatheProfile([
    [0, -L.hubH * 0.5 - L.finialH],
    [0.018 * S, -L.hubH * 0.5 - L.finialH * 0.84],
    [0.044 * S, -L.hubH * 0.5 - L.finialH * 0.52],
    [0.024 * S, -L.hubH * 0.5 - L.finialH * 0.22],
    [0.068 * S, -L.hubH * 0.5],
    [L.rHub * 0.88, -L.hubH * 0.34],
    [L.rHub, 0],
    [L.rHub * 0.88, L.hubH * 0.34],
    [0.066 * S, L.hubH * 0.5],
    [0.042 * S, L.hubH * 0.5 + 0.045 * S],
    [0.016 * S, L.hubH * 0.5 + 0.088 * S],
    [0, L.hubH * 0.5 + 0.105 * S]
  ], lodSeg(20, 14));
  const hubMesh = markNamedPart(makeMesh('wagon_wheel_hub', hubGeo, matWoodDark));
  hubMesh.position.set(0, L.wheelLocalY, 0);
  swayPivot.add(hubMesh);
  hubGeo.dispose();

  const hubBandGeo = makeLatheProfile([
    [L.rHub * 0.80, -0.014 * S],
    [L.rHub * 0.99, -0.012 * S],
    [L.rHub * 0.99, 0.012 * S],
    [L.rHub * 0.80, 0.014 * S],
    [L.rHub * 0.80, -0.014 * S]
  ], lodSeg(20, 14));
  for (const [idx, by] of [[1, -L.hubH * 0.32], [2, L.hubH * 0.32]]) {
    const band = makeMesh(`hub_brass_band_${idx}`, hubBandGeo, matBrass);
    band.position.set(0, L.wheelLocalY + by, 0);
    swayPivot.add(band);
  }
  hubBandGeo.dispose();

  // 6. 8 Turned Wooden Spokes connecting Hub to Felloe
  const spokeStart = L.rHub * 0.72;
  const spokeEnd = L.rWheelIn + 0.028 * S;
  const spokeLen = spokeEnd - spokeStart;
  const spokeGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, spokeLen * 0.10],
    [0.022 * S, spokeLen * 0.24],
    [0.027 * S, spokeLen * 0.52],
    [0.019 * S, spokeLen * 0.80],
    [0.028 * S, spokeLen * 0.92],
    [0.026 * S, spokeLen],
    [0, spokeLen]
  ], lodSeg(10, 8));

  const spokeCount = 8;
  for (let i = 0; i < spokeCount; i++) {
    const ang = (i * Math.PI * 2) / spokeCount;
    const spoke = makeMesh(`wheel_spoke_${i}`, spokeGeo, matWood);
    spoke.position.set(Math.cos(ang) * spokeStart, L.wheelLocalY, Math.sin(ang) * spokeStart);
    spoke.rotation.order = 'YXZ';
    spoke.rotation.y = -ang;
    spoke.rotation.z = -Math.PI * 0.5;
    swayPivot.add(spoke);
  }
  spokeGeo.dispose();

  // 7. 4 Diagonal Forged Suspension Chains + Rim Clamp Plates
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rimH + 0.024 * S, L.rimThick + 0.032 * S, 0.010 * S, 1, 2.8));
  const diagLinkCount = 8;
  const dirVec = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);
  const quat = new THREE.Quaternion();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const clampMesh = makeMesh(`rim_chain_clamp_${i}`, clampGeo, matIron);
    clampMesh.position.set(cx * L.rWheelMid, L.wheelLocalY, cz * L.rWheelMid);
    clampMesh.rotation.y = -ang + Math.PI * 0.5;
    swayPivot.add(clampMesh);

    const clampRivet = makeMesh(`rim_clamp_rivet_${i}`, boltGeo, matBrass);
    clampRivet.position.set(cx * (L.rIronTire + 0.008 * S), L.wheelLocalY, cz * (L.rIronTire + 0.008 * S));
    swayPivot.add(clampRivet);

    const pTop = [cx * 0.066 * S, L.collarLocalY - 0.018 * S, cz * 0.066 * S];
    const pBot = [cx * L.rWheelMid, L.wheelLocalY + halfRimH + 0.012 * S, cz * L.rWheelMid];

    makeStrutBetween(`diag_chain_core_${i}`, pTop, pBot, 0.0065 * S, matIron, {
      embed: 0.022 * S, radialSeg: 6, parent: swayPivot
    });

    const eyeRing = makeMesh(`rim_shackle_eye_${i}`, linkGeo, matIron);
    eyeRing.position.set(pBot[0], pBot[1] + 0.006 * S, pBot[2]);
    eyeRing.rotation.y = -ang;
    swayPivot.add(eyeRing);

    dirVec.set(pBot[0] - pTop[0], pBot[1] - pTop[1], pBot[2] - pTop[2]).normalize();
    quat.setFromUnitVectors(upAxis, dirVec);

    for (let k = 0; k < diagLinkCount; k++) {
      const t = (k + 0.5) / diagLinkCount;
      const lx = pTop[0] + (pBot[0] - pTop[0]) * t;
      const ly = pTop[1] + (pBot[1] - pTop[1]) * t;
      const lz = pTop[2] + (pBot[2] - pTop[2]) * t;
      const dLink = makeMesh(`diag_chain_${i}_link_${k}`, linkGeo, matIron);
      dLink.position.set(lx, ly, lz);
      dLink.quaternion.copy(quat);
      dLink.rotateY((k % 2) * (Math.PI * 0.5));
      dLink.scale.set(0.74, 1.24, 0.74);
      swayPivot.add(dLink);
    }
  }
  clampGeo.dispose();

  // 8. Front (+Z) Forged Heraldic Tavern Crest Plaque + 256px Decal
  const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.056 * S], [0.072 * S, 0.056 * S], [0.064 * S, -0.044 * S], [0, -0.074 * S], [-0.064 * S, -0.044 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crestPlate = markNamedPart(makeMesh('wheel_front_crest_plate', crestPlateGeo, matIron));
  crestPlate.position.set(0, L.wheelLocalY, L.rIronTire + 0.006 * S);
  swayPivot.add(crestPlate);
  crestPlateGeo.dispose();

  for (const [si, sx] of [[1, -0.046 * S], [2, 0.046 * S]]) {
    const cRivet = makeMesh(`crest_rivet_${si}`, boltGeo, matBrass);
    cRivet.position.set(sx, L.wheelLocalY + 0.036 * S, L.rIronTire + 0.019 * S);
    swayPivot.add(cRivet);
  }
  boltGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_tavern_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B231C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8B94E';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.30 });

  mountSurfaceDecal('wheel_crest_emblem', crestPlate, matCrestDecal, [0.088 * S, 0.088 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: swayPivot
  });

  // 9. Candle Stations & Optional Forged Lantern Cages
  const panGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.024 * S, -0.014 * S],
    [0.032 * S, 0.006 * S],
    [L.rPan * 0.82, 0.010 * S],
    [L.rPan, 0.024 * S],
    [L.rPan * 0.90, 0.028 * S],
    [L.rPan * 0.72, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(14, 10));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.014 * S],
    [0.013 * S, 0.026 * S],
    [0.007 * S, 0.044 * S],
    [0, 0.062 * S]
  ], lodSeg(10, 8));

  const wickGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0028 * S, 0.014 * S, 6);

  const cageCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCage * 1.12, 0],
    [L.rCage * 1.02, 0.016 * S],
    [L.rCage * 0.56, 0.046 * S],
    [0.022 * S, 0.066 * S],
    [0.018 * S, 0.078 * S],
    [0, 0.082 * S]
  ], lodSeg(12, 8));

  const glassGeo = makeLatheProfile([
    [L.rCage * 0.72, 0.014 * S],
    [L.rCage * 0.80, L.cageH * 0.50],
    [L.rCage * 0.74, L.cageH - 0.004 * S]
  ], lodSeg(14, 10));

  const rimTopY = L.wheelLocalY + halfRimH;
  for (let i = 0; i < L.candleCount; i++) {
    const ang = (i * Math.PI * 2) / L.candleCount;
    const px = Math.cos(ang) * L.rWheelMid;
    const pz = Math.sin(ang) * L.rWheelMid;
    const tiltX = (rand() - 0.5) * 0.05;
    const tiltZ = (rand() - 0.5) * 0.05;
    const candleH = (0.125 + rand() * 0.042) * S;

    const pan = makeMesh(`candle_pan_${i}`, panGeo, matBrass);
    pan.position.set(px, rimTopY, pz);
    swayPivot.add(pan);

    const candleGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 1.08, 0],
      [L.rCandle * 1.04, candleH * 0.14],
      [L.rCandle, candleH * 0.88],
      [L.rCandle * 1.06, candleH * 0.96],
      [L.rCandle * 0.82, candleH],
      [0, candleH - 0.006 * S]
    ], lodSeg(12, 8));
    const candle = makeMesh(`candle_wax_${i}`, candleGeo, matWax);
    candle.position.set(px, rimTopY + 0.012 * S, pz);
    candle.rotation.set(tiltX, 0, tiltZ);
    swayPivot.add(candle);
    candleGeo.dispose();

    const wick = makeMesh(`candle_wick_${i}`, wickGeo, matWick, false);
    wick.position.set(px, rimTopY + 0.010 * S + candleH, pz);
    swayPivot.add(wick);

    const flame = makeMesh(`candle_flame_${i}`, flameGeo, matFlame, false);
    flame.position.set(px, rimTopY + 0.015 * S + candleH, pz);
    swayPivot.add(flame);

    if (L.hasLanternCages) {
      const capY = rimTopY + L.cageH;
      const cap = makeMesh(`lantern_cap_${i}`, cageCapGeo, matIron);
      cap.position.set(px, capY, pz);
      swayPivot.add(cap);

      const capRing = makeMesh(`lantern_cap_ring_${i}`, linkGeo, matBrass);
      capRing.position.set(px, capY + 0.088 * S, pz);
      capRing.scale.set(0.55, 0.70, 0.55);
      capRing.rotation.y = -ang;
      swayPivot.add(capRing);

      const glass = makeMesh(`lantern_glass_${i}`, glassGeo, matGlass, false);
      glass.position.set(px, rimTopY, pz);
      swayPivot.add(glass);

      for (let r = 0; r < 4; r++) {
        const ra = ang + (r * Math.PI) / 2 + Math.PI / 4;
        const rx = Math.cos(ra) * L.rCage;
        const rz = Math.sin(ra) * L.rCage;
        makeStrutBetween(
          `lantern_rib_${i}_${r}`,
          [px + rx * 0.95, rimTopY + 0.018 * S, pz + rz * 0.95],
          [px + rx * 0.98, capY + 0.004 * S, pz + rz * 0.98],
          0.0042 * S,
          matIron,
          { embed: 0.008 * S, radialSeg: 5, parent: swayPivot }
        );
      }
    }
  }
  panGeo.dispose();
  flameGeo.dispose();
  wickGeo.dispose();
  cageCapGeo.dispose();
  glassGeo.dispose();
  linkGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('ceiling_mount', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('center_vfx', swayPivot, [0, L.wheelLocalY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('bottom_hang', swayPivot, [0, L.finialTipLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const wheelColH = L.hubH + L.finialH + (L.hasLanternCages ? L.cageH + 0.09 * S : 0.22 * S);
  addCollider({
    name: 'col_wheel_assembly',
    type: 'box',
    parentNode: swayPivot,
    center: [0, L.wheelLocalY + (L.hasLanternCages ? 0.08 * S : 0.02 * S), 0],
    halfExtents: [L.rIronTire + 0.04 * S, wheelColH * 0.5, L.rIronTire + 0.04 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_canopy_suspension',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.wheelY + L.totalH) * 0.5, 0],
    halfExtents: [L.rWheelMid * 0.65, (L.totalH - L.wheelY) * 0.5, L.rWheelMid * 0.65],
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