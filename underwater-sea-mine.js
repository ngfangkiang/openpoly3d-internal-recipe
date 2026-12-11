// Asset: underwater_sea_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tethered naval contact sea mine with seabed anchor plinth, interlocking chain, Hertz horns, warning stencil & pulsing proximity beacon.
// Archetype: interactive_prop | Rig: static_diorama | Shading: hybrid

export const meta = {
  id: 'underwater_sea_mine',
  name: 'Underwater Sea Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trigger', 'destructible_target', 'customizable_colorway'],
  sceneTags: ['underwater', 'naval', 'mine', 'hazard', 'trap', 'trigger', 'ocean', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_blast_core: 'Center of the sea mine hull for detonation or shockwave VFX',
    vfx_beacon_top: 'Top proximity beacon dome for pulsing sonar or warning VFX',
    top_stack: 'Top crown guard ring above the beacon for floating markers or buoys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_iron',
      options: ['naval_iron', 'abyssal_brass', 'hazard_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tetherHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.55,
      min: 0.30,
      max: 0.95,
      step: 0.05
    },
    hornRings: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasBarnaclesAndKelp: {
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
      label: 'Naval Iron Sea Mine',
      values: { colorway: 'naval_iron', accentColor: '', tetherHeight: 0.55, hornRings: 2, hasBarnaclesAndKelp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Shallow Compact Mine',
      values: { colorway: 'naval_iron', accentColor: '', tetherHeight: 0.30, hornRings: 1, hasBarnaclesAndKelp: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep Abyssal Brass Mine',
      values: { colorway: 'abyssal_brass', accentColor: '', tetherHeight: 0.90, hornRings: 2, hasBarnaclesAndKelp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Midnight Hazard',
      values: { colorway: 'hazard_crimson', accentColor: '#FF3B6B', tetherHeight: 0.60, hornRings: 2, hasBarnaclesAndKelp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Encrusted Reef Mine',
      values: { colorway: 'abyssal_brass', accentColor: '#00E5FF', tetherHeight: 0.45, hornRings: 1, hasBarnaclesAndKelp: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sunken_anchor_chain',
    'underwater_treasure_chest',
    'deep_sea_sonar_buoy',
    'corroded_torpedo_shell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_iron', 'abyssal_brass', 'hazard_crimson'], 'naval_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tetherHeight = clamp(options.tetherHeight, 0.30, 0.95, 0.55);
  const hornRings = clampInt(options.hornRings, 1, 2, 2);
  const hasBarnaclesAndKelp = options.hasBarnaclesAndKelp !== undefined ? Boolean(options.hasBarnaclesAndKelp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tetherHeight, hornRings, hasBarnaclesAndKelp, nightMode, scale: scaleVal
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
    naval_iron: {
      hull: '#3A414A',
      trim: '#D4A24C',
      hardware: '#2E333B',
      rubber: '#4A4E54',
      stone: '#7A828E',
      kelp: '#2E6F40',
      barnacle: '#D8D1C2',
      beacon: '#FF9E2C'
    },
    abyssal_brass: {
      hull: '#355054',
      trim: '#E0B252',
      hardware: '#2B363C',
      rubber: '#3F4649',
      stone: '#6B787E',
      kelp: '#267856',
      barnacle: '#CFCAB8',
      beacon: '#00E5FF'
    },
    hazard_crimson: {
      hull: '#7E2B34',
      trim: '#E2A83B',
      hardware: '#2A2F36',
      rubber: '#3C3E44',
      stone: '#6E747E',
      kelp: '#386B3C',
      barnacle: '#D4CCC0',
      beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_iron;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rAnchorBot = 0.36 * S;
  const rAnchorTop = 0.27 * S;
  const anchorH = 0.22 * S;
  const chainLen = tetherHeight * S;
  const rHull = 0.45 * S;
  const hullCenterY = anchorH + chainLen + rHull;
  const hornLen = 0.185 * S;
  const rHornBase = 0.054 * S;
  const rHornTip = 0.021 * S;
  const rHatch = 0.135 * S;
  const beaconBaseY = rHull - 0.022 * S;
  const rBeaconDome = 0.088 * S;
  const beaconDomeH = 0.115 * S;

  const L = strictLayout({
    S,
    rAnchorBot,
    rAnchorTop,
    anchorH,
    chainLen,
    rHull,
    hullCenterY,
    hornLen,
    rHornBase,
    rHornTip,
    rHatch,
    beaconBaseY,
    rBeaconDome,
    beaconDomeH,
    hornRings,
    hasBarnaclesAndKelp
  });

  const matHull = makeMat('mat_mine_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.46,
    metalness: 0.48,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_mine_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_mine_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_mine_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matStone = makeMat('mat_anchor_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matKelp = makeMat('mat_kelp_organic', 'organic_skin', {
    color: pal.kelp,
    roughness: 0.64,
    metalness: 0.02
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: pal.barnacle,
    roughness: 0.86,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matBeacon, {
    pulseHz: 1.35,
    pulseAmpRange: [0.65, 1.35]
  });

  const matStencil = makeCanvasDecal('mat_mine_stencil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#E6B23C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E6B23C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6B23C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 52);
    ctx2d.lineTo(cx + 48, cy + 26);
    ctx2d.lineTo(cx - 48, cy + 26);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(cx - 6, cy - 26, 12, 28);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 12, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-IV', cx, cy + 56, w * 0.56);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.40,
    metalness: 0.22
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_iron;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_mine_hull) matByName.mat_mine_hull.color.set(p.hull);
    if (matByName.mat_mine_trim) matByName.mat_mine_trim.color.set(p.trim);
    if (matByName.mat_mine_hardware) matByName.mat_mine_hardware.color.set(p.hardware);
    if (matByName.mat_mine_rubber) matByName.mat_mine_rubber.color.set(p.rubber);
    if (matByName.mat_anchor_stone) matByName.mat_anchor_stone.color.set(p.stone);
    if (matByName.mat_kelp_organic) matByName.mat_kelp_organic.color.set(p.kelp);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.28);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Heavy Octagonal Concrete & Iron Seabed Anchor Plinth
  const anchorProfile = [
    [0, 0],
    [L.rAnchorBot, 0],
    [L.rAnchorBot, 0.045 * S],
    [L.rAnchorTop, L.anchorH - 0.025 * S],
    [L.rAnchorTop - 0.024 * S, L.anchorH],
    [0, L.anchorH]
  ];
  const anchorGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(anchorProfile, 8)));
  const anchorMesh = markNamedPart(makeMesh('anchor_sinker_base', anchorGeo, matStone));
  anchorMesh.rotation.y = Math.PI / 8;
  animGroup.add(anchorMesh);
  anchorGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAnchorTop * 0.72, 0],
    [L.rAnchorTop * 0.72, 0.028 * S],
    [L.rAnchorTop * 0.56, 0.044 * S],
    [0, 0.044 * S]
  ], 12));
  const anchorCap = markNamedPart(makeMesh('anchor_iron_cap', collarGeo, matHardware));
  anchorCap.position.set(0, L.anchorH - 0.010 * S, 0);
  animGroup.add(anchorCap);
  collarGeo.dispose();

  const flukeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.14 * S, 0.014 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fluke = makeMesh(`anchor_corner_lug_${i + 1}`, flukeGeo, matHardware);
    fluke.position.set(
      Math.cos(ang) * (L.rAnchorBot * 0.80),
      0.062 * S,
      Math.sin(ang) * (L.rAnchorBot * 0.80)
    );
    fluke.rotation.y = -ang + Math.PI / 2;
    animGroup.add(fluke);
  }
  flukeGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.048 * S, 0.015 * S, 8, 14);
  const bottomShackle = markNamedPart(makeMesh('anchor_mooring_shackle', shackleGeo, matHardware));
  bottomShackle.position.set(0, L.anchorH + 0.036 * S, 0);
  animGroup.add(bottomShackle);

  // 2. Interlocking Mooring Chain + Central Tension Core Cable (Zero-Floating Bridge)
  const linkCount = Math.max(4, Math.round(L.chainLen / (0.068 * S)));
  const linkStartY = L.anchorH + 0.068 * S;
  const linkEndY = L.hullCenterY - L.rHull - 0.012 * S;
  const linkStep = linkCount > 1 ? (linkEndY - linkStartY) / (linkCount - 1) : 0;
  const linkGeo = new THREE.TorusGeometry(0.040 * S, 0.014 * S, 8, 14);
  linkGeo.scale(0.76, 1.24, 1.0);

  for (let i = 0; i < linkCount; i++) {
    const link = makeMesh(`mooring_chain_link_${i + 1}`, linkGeo, matHardware);
    link.position.set(0, linkStartY + i * linkStep, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    animGroup.add(link);
  }
  linkGeo.dispose();

  makeStrutBetween(
    'mooring_tension_cable',
    [0, L.anchorH - 0.012 * S, 0],
    [0, L.hullCenterY - L.rHull + 0.035 * S, 0],
    0.010 * S,
    matHardware,
    { radialSeg: 8, parent: animGroup }
  );

  // 3. Buoyant Mine Hull Assembly (Zeroed Rest Pose Pivot)
  const mineBodyPivot = markNamedPart(mountPivotAtLocal('mine_body_pivot', animGroup, [0, L.hullCenterY, 0], {
    role: 'buoyant_body',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 12], y: [-180, 180], z: [-12, 12] },
    idleMotion: { bobAmpMeters: 0.032, bobHz: 0.45, swayAmpDeg: 4.0, swayHz: 0.35 }
  }));

  const hullLathePts = [];
  const hullSegV = 16;
  for (let i = 0; i <= hullSegV; i++) {
    const t = i / hullSegV;
    const phi = -Math.PI * 0.5 + t * Math.PI;
    const rx = i === 0 || i === hullSegV ? 0 : Math.cos(phi) * L.rHull;
    const py = Math.sin(phi) * L.rHull * 0.96;
    hullLathePts.push([rx, py]);
  }
  const hullGeo = makeLatheProfile(hullLathePts, lodSeg(24, 16));
  const hullMesh = markNamedPart(makeMesh('mine_hull_sphere', hullGeo, matHull));
  mineBodyPivot.add(hullMesh);
  hullGeo.dispose();

  // Equatorial Welded Seam Flange + 16 Chunky 1.5x Rivets
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHull - 0.018 * S, -0.042 * S],
    [L.rHull + 0.034 * S, -0.032 * S],
    [L.rHull + 0.038 * S, -0.014 * S],
    [L.rHull + 0.038 * S, 0.014 * S],
    [L.rHull + 0.034 * S, 0.032 * S],
    [L.rHull - 0.018 * S, 0.042 * S]
  ], lodSeg(24, 16)));
  const flangeMesh = markNamedPart(makeMesh('mine_equatorial_flange', flangeGeo, matTrim));
  mineBodyPivot.add(flangeMesh);
  flangeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const rivetCount = 16;
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / rivetCount;
    const rPos = L.rHull + 0.032 * S;
    const rTop = makeMesh(`flange_rivet_top_${i + 1}`, rivetGeo, matHardware);
    rTop.position.set(Math.sin(ang) * rPos, 0.022 * S, Math.cos(ang) * rPos);
    mineBodyPivot.add(rTop);

    const rBot = makeMesh(`flange_rivet_bot_${i + 1}`, rivetGeo, matHardware);
    rBot.position.set(Math.sin(ang) * rPos, -0.022 * S, Math.cos(ang) * rPos);
    mineBodyPivot.add(rBot);
  }
  rivetGeo.dispose();

  // Vertical Meridian Reinforcement Strap
  const strapGeo = new THREE.TorusGeometry(L.rHull * 0.992, 0.016 * S, 8, lodSeg(28, 18));
  const meridianStrap = markNamedPart(makeMesh('mine_meridian_strap', strapGeo, matHardware));
  meridianStrap.rotation.y = Math.PI * 0.5;
  mineBodyPivot.add(meridianStrap);
  strapGeo.dispose();

  // Bottom Mooring Collar & Shackle Lug
  const botCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S],
    [0.095 * S, -0.045 * S],
    [0.115 * S, 0],
    [0.115 * S, 0.035 * S],
    [0, 0.035 * S]
  ], 12));
  const botCollar = markNamedPart(makeMesh('mine_bottom_mooring_collar', botCollarGeo, matHardware));
  botCollar.position.set(0, -L.rHull * 0.96, 0);
  mineBodyPivot.add(botCollar);
  botCollarGeo.dispose();

  const topShackle = makeMesh('mine_bottom_shackle', shackleGeo, matHardware);
  topShackle.position.set(0, -L.rHull * 0.96 - 0.056 * S, 0);
  mineBodyPivot.add(topShackle);
  shackleGeo.dispose();

  // 4. Sculpted Naval Contact Horns (Hertz Horns)
  const hornCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rHornBase * 1.32, -0.025 * S],
    [L.rHornBase * 1.24, 0.024 * S],
    [L.rHornBase * 0.92, 0.036 * S],
    [0, 0.036 * S]
  ], 10));
  const hornShaftGeo = makeLatheProfile([
    [0, 0.026 * S],
    [L.rHornBase * 0.84, 0.026 * S],
    [L.rHornBase * 0.72, 0.060 * S],
    [L.rHornTip * 1.25, L.hornLen - 0.036 * S],
    [L.rHornTip * 1.48, L.hornLen - 0.018 * S],
    [L.rHornTip, L.hornLen],
    [0, L.hornLen]
  ], 10);
  const hornGasketGeo = new THREE.TorusGeometry(L.rHornBase * 0.86, 0.013 * S, 8, 12);
  hornGasketGeo.rotateX(Math.PI * 0.5);

  const hornDirs = [];
  if (L.hornRings === 1) {
    for (let i = 0; i < 6; i++) {
      const az = (i / 6) * Math.PI * 2 + Math.PI / 6;
      hornDirs.push({ az, el: 0.36 });
    }
    for (let i = 0; i < 4; i++) {
      const az = (i / 4) * Math.PI * 2 + Math.PI / 4;
      hornDirs.push({ az, el: -0.58 });
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const az = (i / 6) * Math.PI * 2 + Math.PI / 6;
      hornDirs.push({ az, el: 0.62 });
    }
    for (let i = 0; i < 6; i++) {
      const az = (i / 6) * Math.PI * 2 + Math.PI / 6;
      hornDirs.push({ az, el: 0.0 });
    }
    for (let i = 0; i < 4; i++) {
      const az = (i / 4) * Math.PI * 2 + Math.PI / 4;
      hornDirs.push({ az, el: -0.66 });
    }
  }

  const upVec = new THREE.Vector3(0, 1, 0);
  hornDirs.forEach((h, idx) => {
    const dir = new THREE.Vector3(
      Math.cos(h.el) * Math.sin(h.az),
      Math.sin(h.el),
      Math.cos(h.el) * Math.cos(h.az)
    ).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dir);
    const mountR = L.rHull * (1.0 - Math.abs(Math.sin(h.el)) * 0.03) - 0.016 * S;
    const basePos = dir.clone().multiplyScalar(mountR);

    const collar = makeMesh(`contact_horn_collar_${idx + 1}`, hornCollarGeo, matTrim);
    collar.position.copy(basePos);
    collar.quaternion.copy(quat);
    mineBodyPivot.add(collar);

    const gasket = makeMesh(`contact_horn_gasket_${idx + 1}`, hornGasketGeo, matRubber);
    gasket.position.copy(basePos).addScaledVector(dir, 0.032 * S);
    gasket.quaternion.copy(quat);
    mineBodyPivot.add(gasket);

    const shaft = makeMesh(`contact_horn_spike_${idx + 1}`, hornShaftGeo, matHardware);
    shaft.position.copy(basePos);
    shaft.quaternion.copy(quat);
    mineBodyPivot.add(shaft);
  });
  hornCollarGeo.dispose();
  hornShaftGeo.dispose();
  hornGasketGeo.dispose();

  // 5. Front (+Z) Armored Fuse Hatch + Warning Stencil & Back (-Z) Hydrostatic Valve
  const hatchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rHatch, -0.025 * S],
    [L.rHatch, 0.028 * S],
    [L.rHatch * 0.88, 0.042 * S],
    [0, 0.042 * S]
  ], 18));
  hatchGeo.rotateX(Math.PI * 0.5);
  const frontHatch = markNamedPart(makeMesh('mine_front_fuse_hatch', hatchGeo, matHardware));
  frontHatch.position.set(0, 0, L.rHull + 0.008 * S);
  mineBodyPivot.add(frontHatch);

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const bolt = makeMesh(`hatch_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(
      Math.cos(ang) * (L.rHatch * 0.80),
      Math.sin(ang) * (L.rHatch * 0.80),
      L.rHull + 0.046 * S
    );
    mineBodyPivot.add(bolt);
  }
  boltGeo.dispose();

  mountSurfaceDecal('mine_front_warning_stencil', frontHatch, matStencil, [L.rHatch * 1.48, L.rHatch * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: mineBodyPivot
  });

  // Back (-Z) Hydrostatic Depth Valve & Grab Bar for Back-3/4 Polish
  const backHatch = markNamedPart(makeMesh('mine_rear_valve_plate', hatchGeo, matHardware));
  backHatch.rotation.y = Math.PI;
  backHatch.position.set(0, 0, -(L.rHull + 0.008 * S));
  mineBodyPivot.add(backHatch);
  hatchGeo.dispose();

  const valveWheelGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 16);
  const valveWheel = markNamedPart(makeMesh('mine_rear_depth_wheel', valveWheelGeo, matTrim));
  valveWheel.position.set(0, 0, -(L.rHull + 0.068 * S));
  mineBodyPivot.add(valveWheel);
  valveWheelGeo.dispose();

  makeStrutBetween(
    'rear_valve_stem',
    [0, 0, -(L.rHull + 0.010 * S)],
    [0, 0, -(L.rHull + 0.072 * S)],
    0.016 * S,
    matHardware,
    { radialSeg: 8, parent: mineBodyPivot }
  );
  makeStrutBetween(
    'rear_valve_spoke_h',
    [-0.065 * S, 0, -(L.rHull + 0.068 * S)],
    [0.065 * S, 0, -(L.rHull + 0.068 * S)],
    0.009 * S,
    matTrim,
    { radialSeg: 6, parent: mineBodyPivot }
  );
  makeStrutBetween(
    'rear_valve_spoke_v',
    [0, -0.065 * S, -(L.rHull + 0.068 * S)],
    [0, 0.065 * S, -(L.rHull + 0.068 * S)],
    0.009 * S,
    matTrim,
    { radialSeg: 6, parent: mineBodyPivot }
  );

  // 6. Top (+Y) Proximity Beacon Dome, Core Pivot & Protective Brass Guard Cage
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rBeaconDome * 1.48, -0.025 * S],
    [L.rBeaconDome * 1.36, 0.028 * S],
    [L.rBeaconDome * 1.12, 0.044 * S],
    [0, 0.044 * S]
  ], 16));
  const beaconBase = markNamedPart(makeMesh('beacon_turret_base', beaconBaseGeo, matTrim));
  beaconBase.position.set(0, L.beaconBaseY, 0);
  mineBodyPivot.add(beaconBase);
  beaconBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', mineBodyPivot, [0, L.beaconBaseY + 0.066 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 1)));
  const coreMesh = markNamedPart(makeMesh('beacon_emitter_core', coreGeo, matBeacon, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const glassPts = [
    [0, 0],
    [L.rBeaconDome, 0],
    [L.rBeaconDome, L.beaconDomeH * 0.48],
    [L.rBeaconDome * 0.78, L.beaconDomeH * 0.84],
    [L.rBeaconDome * 0.36, L.beaconDomeH * 0.98],
    [0, L.beaconDomeH]
  ];
  const glassGeo = makeLatheProfile(glassPts, 18);
  const glassMesh = markNamedPart(makeMesh('beacon_fresnel_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.beaconBaseY + 0.036 * S, 0);
  mineBodyPivot.add(glassMesh);
  glassGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rBeaconDome * 0.74, 0.011 * S, 8, 16);
  crownRingGeo.rotateX(Math.PI * 0.5);
  const crownRing = markNamedPart(makeMesh('beacon_guard_crown', crownRingGeo, matTrim));
  crownRing.position.set(0, L.beaconBaseY + 0.036 * S + L.beaconDomeH + 0.014 * S, 0);
  mineBodyPivot.add(crownRing);
  crownRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * L.rBeaconDome * 1.24, L.beaconBaseY + 0.014 * S, sa * L.rBeaconDome * 1.24],
      [ca * L.rBeaconDome * 1.26, L.beaconBaseY + 0.088 * S, sa * L.rBeaconDome * 1.26],
      [ca * L.rBeaconDome * 1.02, L.beaconBaseY + 0.145 * S, sa * L.rBeaconDome * 1.02],
      [ca * L.rBeaconDome * 0.74, L.beaconBaseY + 0.036 * S + L.beaconDomeH + 0.014 * S, sa * L.rBeaconDome * 0.74]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.010 * S, 10, 6);
    const rib = makeMesh(`beacon_guard_rib_${i + 1}`, ribGeo, matTrim);
    mineBodyPivot.add(rib);
    ribGeo.dispose();
  }

  // 7. Optional Asymmetric Barnacle Clusters & Swaying Seabed Kelp Fronds
  if (L.hasBarnaclesAndKelp) {
    const barnacleGeo = makeFaceted(makeLatheProfile([
      [0, -0.010 * S],
      [0.034 * S, -0.010 * S],
      [0.026 * S, 0.018 * S],
      [0.015 * S, 0.028 * S],
      [0.008 * S, 0.022 * S],
      [0, 0.018 * S]
    ], 7));

    const anchorBarnacles = [
      [0.24 * S, L.anchorH - 0.012 * S, 0.14 * S, 1.15],
      [0.20 * S, L.anchorH - 0.008 * S, 0.19 * S, 0.82],
      [-0.22 * S, L.anchorH - 0.010 * S, -0.15 * S, 1.05],
      [-0.17 * S, L.anchorH - 0.006 * S, -0.19 * S, 0.76]
    ];
    anchorBarnacles.forEach(([bx, by, bz, bScale], bi) => {
      const bm = makeMesh(`anchor_barnacle_${bi + 1}`, barnacleGeo, matBarnacle);
      bm.position.set(bx, by, bz);
      bm.scale.setScalar(bScale);
      bm.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
      animGroup.add(bm);
    });

    const hullBarnacleAngles = [
      { az: 1.08, el: -0.34, sc: 1.05 },
      { az: 1.24, el: -0.26, sc: 0.78 },
      { az: -2.18, el: -0.42, sc: 0.95 }
    ];
    hullBarnacleAngles.forEach((hb, bi) => {
      const dir = new THREE.Vector3(
        Math.cos(hb.el) * Math.sin(hb.az),
        Math.sin(hb.el),
        Math.cos(hb.el) * Math.cos(hb.az)
      ).normalize();
      const bm = makeMesh(`hull_barnacle_${bi + 1}`, barnacleGeo, matBarnacle);
      bm.position.copy(dir).multiplyScalar(L.rHull - 0.008 * S);
      bm.quaternion.setFromUnitVectors(upVec, dir);
      bm.scale.setScalar(hb.sc);
      mineBodyPivot.add(bm);
    });
    barnacleGeo.dispose();

    const kelpSpecs = [
      { x: 0.20 * S, z: -0.16 * S, h: Math.min(L.chainLen * 0.88, 0.44 * S), leanX: 0.07 * S, leanZ: -0.05 * S },
      { x: 0.16 * S, z: -0.21 * S, h: Math.min(L.chainLen * 0.68, 0.34 * S), leanX: 0.09 * S, leanZ: -0.02 * S },
      { x: -0.21 * S, z: 0.15 * S, h: Math.min(L.chainLen * 0.78, 0.38 * S), leanX: -0.06 * S, leanZ: 0.06 * S }
    ];
    kelpSpecs.forEach((kp, ki) => {
      const kPts = [
        [kp.x, L.anchorH - 0.020 * S, kp.z],
        [kp.x + kp.leanX * 0.45, L.anchorH + kp.h * 0.36, kp.z + kp.leanZ * 0.45],
        [kp.x - kp.leanX * 0.25, L.anchorH + kp.h * 0.72, kp.z + kp.leanZ * 0.80],
        [kp.x + kp.leanX * 0.65, L.anchorH + kp.h, kp.z + kp.leanZ]
      ];
      const kGeo = makeTaperedTube(kPts, [0.024 * S, 0.032 * S, 0.022 * S, 0.005 * S], 12, 6, {
        profile: 'ribbon',
        aspect: 0.28,
        normalHint: [1, 0, 0]
      });
      const kMesh = makeMesh(`seabed_kelp_frond_${ki + 1}`, kGeo, matKelp);
      animGroup.add(kMesh);
      kGeo.dispose();
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('vfx_blast_core', mineBodyPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('vfx_beacon_top', corePivot, [0, 0.045 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', mineBodyPivot, [0, L.beaconBaseY + 0.036 * S + L.beaconDomeH + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(anchorMesh, {
    name: 'col_anchor_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_mine_hull',
    type: 'sphere',
    parentNode: mineBodyPivot,
    center: [0, 0, 0],
    radius: L.rHull + L.hornLen * 0.65,
    layer: 'prop'
  });
  addCollider({
    name: 'col_tether_chain',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.anchorH + L.chainLen * 0.5, 0],
    radius: 0.065 * S,
    height: Math.max(0.12 * S, L.chainLen),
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