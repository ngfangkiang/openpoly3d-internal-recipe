// Asset: hanging_glass_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'hanging_glass_lantern',
  name: 'Hanging Glass Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'lighting', 'glass', 'hanging', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the blown glass chamber for flame, fairy, or arcane light VFX',
    custom_ceiling_mount: 'Top ceiling rosette anchor for suspending from beams, rafters, or brackets',
    custom_bottom_hook: 'Lower acorn finial ring for hanging tassels, charms, or small signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'forged_iron', 'verdigris_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainLinks: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 8,
      step: 1
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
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
      label: 'Aged Brass Tavern Lantern',
      values: { colorway: 'aged_brass', accentColor: '', chainLinks: 4, hasGuardCage: true, lanternHeight: 0.44, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Cabin Lamp',
      values: { colorway: 'forged_iron', accentColor: '', chainLinks: 2, hasGuardCage: false, lanternHeight: 0.34, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Pendant',
      values: { colorway: 'verdigris_copper', accentColor: '', chainLinks: 7, hasGuardCage: true, lanternHeight: 0.56, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Ember Lantern',
      values: { colorway: 'aged_brass', accentColor: '#FF9E2C', chainLinks: 5, hasGuardCage: true, lanternHeight: 0.46, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long-Drop Open Glass Lantern',
      values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', chainLinks: 6, hasGuardCage: false, lanternHeight: 0.50, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wrought_iron_wall_sconce',
    'brass_table_oil_lamp',
    'wooden_tavern_chandelier',
    'stone_courtyard_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'forged_iron', 'verdigris_copper'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainLinks = clampInt(options.chainLinks, 2, 8, 4);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const lanternHeight = clamp(options.lanternHeight, 0.34, 0.58, 0.44);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainLinks, hasGuardCage, lanternHeight, nightMode, scale: scaleVal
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
    aged_brass:       { metal: '#D4A24C', iron: '#3A414A', wood: '#8B5A32', wax: '#FFF6E5', glass: '#CBEBF9', flame: '#FF9E2C' },
    forged_iron:      { metal: '#4D5663', iron: '#2A3038', wood: '#6E4726', wax: '#F7EFE0', glass: '#B9E2F5', flame: '#FF8A2B' },
    verdigris_copper: { metal: '#5A9E8F', iron: '#3F4B4B', wood: '#7D5333', wax: '#FFF8EB', glass: '#AEE8E2', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const chamberH = lanternHeight * S;
  const rBelly = 0.165 * S;
  const rNeckTop = 0.112 * S;
  const rNeckBot = 0.118 * S;
  const rBaseRim = rNeckBot + 0.038 * S;
  const rHood = rBelly + 0.054 * S;
  const rCandle = 0.036 * S;
  const rFlame = 0.022 * S;
  const rBail = 0.036 * S;
  const rWire = 0.0085 * S;
  const rRosette = 0.104 * S;

  const finialRingR = 0.020 * S;
  const finialH = 0.072 * S;
  const finialBaseY = finialRingR * 1.45;
  const baseCupH = 0.088 * S;
  const baseCupY = finialBaseY + finialH - 0.012 * S;
  const chamberBotY = baseCupY + baseCupH - 0.012 * S;
  const chamberTopY = chamberBotY + chamberH;
  const crownH = 0.044 * S;
  const crownY = chamberTopY - 0.012 * S;
  const hoodH = 0.118 * S;
  const hoodY = crownY + crownH - 0.010 * S;
  const ventH = 0.052 * S;
  const ventY = hoodY + hoodH - 0.008 * S;
  const capH = 0.042 * S;
  const capY = ventY + ventH - 0.006 * S;
  const bailY = capY + capH + rBail * 0.72;

  const linkH = 0.068 * S;
  const linkW = 0.036 * S;
  const linkStep = linkH - rWire * 2.45;
  const chainStartY = bailY + rBail * 0.82;
  const chainTopY = chainStartY + (chainLinks - 1) * linkStep + linkH * 0.5;
  const rosetteEyeY = chainTopY + rWire * 0.4;
  const canopyH = 0.046 * S;
  const canopyY = rosetteEyeY + 0.012 * S;
  const woodBlockH = 0.026 * S;
  const woodBlockY = canopyY + canopyH - 0.006 * S;
  const ceilingTopY = woodBlockY + woodBlockH;

  const candleDishY = chamberBotY + 0.004 * S;
  const candleH = chamberH * 0.42;
  const flameBaseY = candleDishY + 0.014 * S + candleH + 0.012 * S;

  const L = strictLayout({
    S, chamberH, rBelly, rNeckTop, rNeckBot, rBaseRim, rHood, rCandle, rFlame, rBail, rWire, rRosette,
    finialRingR, finialH, finialBaseY, baseCupH, baseCupY, chamberBotY, chamberTopY,
    crownH, crownY, hoodH, hoodY, ventH, ventY, capH, capY, bailY,
    linkH, linkW, linkStep, chainStartY, chainTopY, rosetteEyeY, canopyH, canopyY, woodBlockH, woodBlockY, ceilingTopY,
    candleDishY, candleH, flameBaseY, chainLinks, hasGuardCage
  });

  const matMetal = makeMat('mat_lantern_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lantern_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matWax = makeMat('mat_lantern_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer'
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_lantern_halo', 'emissive_core', {
    color: flameHex, roughness: 0.20, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.34 : 0.08,
    side: THREE.FrontSide, depthWrite: false, transparentLayer: 'inner',
    emissive: flameHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.18,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8BE6A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.5, 12, 0, Math.PI * 2);
    ctx2d.arc(w * 0.78, h * 0.5, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUX · IV', w * 0.5, h * 0.52, w - 76);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_lantern_metal) matByName.mat_lantern_metal.color.set(p.metal);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_wax) matByName.mat_lantern_wax.color.set(p.wax);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
    if (matByName.mat_lantern_halo) {
      matByName.mat_lantern_halo.color.set(fHex);
      matByName.mat_lantern_halo.opacity = isNight ? 0.34 : 0.08;
      setDayEmissive(matByName.mat_lantern_halo, fHex, 0.18);
      setNightEmissive(matByName.mat_lantern_halo, fHex, 1.40);
    }
  });

  // ---- Ceiling Canopy Rosette & Suspension Chain (Static on animGroup) ----
  const segLathe = lodSeg(22, 12);

  const woodBlockGeo = makeLatheProfile([
    [0, 0],
    [L.rRosette * 0.96, 0],
    [L.rRosette, L.woodBlockH * 0.35],
    [L.rRosette * 0.94, L.woodBlockH * 0.85],
    [L.rRosette * 0.86, L.woodBlockH],
    [0, L.woodBlockH]
  ], segLathe);
  const woodBlockMesh = markNamedPart(makeMesh('ceiling_wood_medallion', woodBlockGeo, matWood));
  woodBlockMesh.position.set(0, L.woodBlockY, 0);
  animGroup.add(woodBlockMesh);
  woodBlockGeo.dispose();

  const canopyGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.032 * S, L.canopyH * 0.25],
    [0.056 * S, L.canopyH * 0.65],
    [0.082 * S, L.canopyH * 0.88],
    [0.086 * S, L.canopyH],
    [0, L.canopyH]
  ], segLathe);
  const canopyMesh = markNamedPart(makeMesh('ceiling_brass_canopy', canopyGeo, matMetal));
  canopyMesh.position.set(0, L.canopyY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const screw = makeMesh(`canopy_screw_${i + 1}`, screwGeo, matIron);
    screw.position.set(Math.cos(ang) * 0.068 * S, L.canopyY + L.canopyH * 0.78, Math.sin(ang) * 0.068 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(0.020 * S, L.rWire * 0.95, 8, 14);
  const eyeRing = markNamedPart(makeMesh('ceiling_eye_ring', eyeRingGeo, matIron));
  eyeRing.position.set(0, L.rosetteEyeY, 0);
  animGroup.add(eyeRing);
  eyeRingGeo.dispose();

  const linkPts = [];
  const halfH = L.linkH * 0.5 - L.rWire;
  const halfW = L.linkW * 0.5 - L.rWire;
  const linkSamples = 12;
  for (let s = 0; s < linkSamples; s++) {
    const t = (s / linkSamples) * Math.PI * 2;
    const lx = Math.cos(t) * halfW;
    const ly = Math.sin(t) * halfH;
    linkPts.push([lx, ly, 0]);
  }
  const chainLinkGeo = makeTaperedTube(linkPts, L.rWire, lodSeg(16, 10), lodSeg(8, 6), {
    closed: true, profile: 'round'
  });
  for (let i = 0; i < L.chainLinks; i++) {
    const linkMesh = makeMesh(`suspension_chain_link_${i + 1}`, chainLinkGeo, matIron);
    const cy = L.chainStartY + i * L.linkStep + L.linkH * 0.22;
    linkMesh.position.set(0, cy, 0);
    linkMesh.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
    animGroup.add(linkMesh);
  }
  chainLinkGeo.dispose();

  // ---- Lantern Swing Pivot (Anchored at Bail Ring Axis) ----
  const lanternSwingPivot = markNamedPart(mountPivotAtLocal('lantern_swing_pivot', animGroup, [0, L.bailY, 0], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  const lanternBody = makeOffsetGroup(lanternSwingPivot, 'lantern_body_offset', { rot: [0, 0, 0] });

  const toLocalY = (wy) => wy - L.bailY;

  // Bail Ring & Chimney Cap
  const bailRingGeo = new THREE.TorusGeometry(L.rBail, L.rWire * 1.15, 8, 16);
  const bailRing = markNamedPart(makeMesh('lantern_bail_ring', bailRingGeo, matMetal));
  bailRing.position.set(0, 0, 0);
  bailRing.rotation.y = Math.PI * 0.5;
  lanternBody.add(bailRing);
  bailRingGeo.dispose();

  const bailCollarGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.015 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const bailCollar = makeMesh('lantern_bail_collar', bailCollarGeo, matMetal);
  bailCollar.position.set(0, toLocalY(L.capY + L.capH - 0.008 * S), 0);
  lanternBody.add(bailCollar);
  bailCollarGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [0.092 * S, 0],
    [0.096 * S, L.capH * 0.20],
    [0.072 * S, L.capH * 0.58],
    [0.034 * S, L.capH * 0.90],
    [0, L.capH]
  ], segLathe);
  const capMesh = markNamedPart(makeMesh('lantern_chimney_cap', capGeo, matMetal));
  capMesh.position.set(0, toLocalY(L.capY), 0);
  lanternBody.add(capMesh);
  capGeo.dispose();

  // Chimney Vent Neck, Struts & Radial Louver Fins
  const ventCoreGeo = makeLatheProfile([
    [0, 0],
    [0.066 * S, 0],
    [0.056 * S, L.ventH * 0.5],
    [0.058 * S, L.ventH],
    [0, L.ventH]
  ], segLathe);
  const ventCore = makeMesh('lantern_vent_neck', ventCoreGeo, matIron);
  ventCore.position.set(0, toLocalY(L.ventY), 0);
  lanternBody.add(ventCore);
  ventCoreGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rx = Math.cos(ang) * 0.064 * S;
    const rz = Math.sin(ang) * 0.064 * S;
    makeStrutBetween(
      `chimney_vent_post_${i + 1}`,
      [rx, toLocalY(L.ventY - 0.004 * S), rz],
      [rx * 0.92, toLocalY(L.capY + 0.010 * S), rz * 0.92],
      0.0075 * S, matMetal, { embed: 0.008 * S, parent: lanternBody }
    );
  }

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.ventH * 0.78, 0.026 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`chimney_vent_fin_${i + 1}`, ventFinGeo, matIron);
    fin.position.set(Math.cos(ang) * 0.058 * S, toLocalY(L.ventY + L.ventH * 0.48), Math.sin(ang) * 0.058 * S);
    fin.rotation.y = -ang + Math.PI * 0.5;
    lanternBody.add(fin);
  }
  ventFinGeo.dispose();

  // Bell Hood & Upper Crown Collar
  const hoodGeo = makeLatheProfile([
    [0, 0],
    [L.rHood * 0.92, 0],
    [L.rHood, L.hoodH * 0.10],
    [L.rHood * 0.94, L.hoodH * 0.24],
    [L.rHood * 0.72, L.hoodH * 0.52],
    [L.rHood * 0.48, L.hoodH * 0.80],
    [0.072 * S, L.hoodH],
    [0, L.hoodH]
  ], segLathe);
  const hoodMesh = markNamedPart(makeMesh('lantern_bell_hood', hoodGeo, matMetal));
  hoodMesh.position.set(0, toLocalY(L.hoodY), 0);
  lanternBody.add(hoodMesh);
  hoodGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rNeckTop + 0.022 * S, 0],
    [L.rNeckTop + 0.032 * S, L.crownH * 0.38],
    [L.rNeckTop + 0.030 * S, L.crownH * 0.78],
    [L.rNeckTop + 0.020 * S, L.crownH],
    [0, L.crownH]
  ], segLathe);
  const crownMesh = markNamedPart(makeMesh('lantern_upper_crown', crownGeo, matMetal));
  crownMesh.position.set(0, toLocalY(L.crownY), 0);
  lanternBody.add(crownMesh);
  crownGeo.dispose();

  // Maker's Hallmark Plaque + Decal on Front Crown Collar
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('lantern_hallmark_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, toLocalY(L.crownY + L.crownH * 0.50), L.rNeckTop + 0.030 * S);
  lanternBody.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('lantern_hallmark_decal', plaqueMesh, matPlaqueDecal, [0.068 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: lanternBody
  });

  // ---- Lower Base Cup, Wood Accent Ring, Acorn Finial & Bottom Hook ----
  const baseCupGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.088 * S, L.baseCupH * 0.22],
    [L.rBaseRim * 0.92, L.baseCupH * 0.56],
    [L.rBaseRim, L.baseCupH * 0.76],
    [L.rBaseRim * 0.96, L.baseCupH * 0.92],
    [L.rNeckBot + 0.014 * S, L.baseCupH],
    [0, L.baseCupH]
  ], segLathe);
  const baseCupMesh = markNamedPart(makeMesh('lantern_base_cup', baseCupGeo, matMetal));
  baseCupMesh.position.set(0, toLocalY(L.baseCupY), 0);
  lanternBody.add(baseCupMesh);
  baseCupGeo.dispose();

  const woodCollarGeo = makeLatheProfile([
    [0, 0],
    [0.096 * S, 0],
    [0.104 * S, 0.011 * S],
    [0.098 * S, 0.022 * S],
    [0, 0.022 * S]
  ], segLathe);
  const woodCollar = makeMesh('lantern_base_wood_collar', woodCollarGeo, matWood);
  woodCollar.position.set(0, toLocalY(L.baseCupY + L.baseCupH * 0.22), 0);
  lanternBody.add(woodCollar);
  woodCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, L.finialH * 0.14],
    [0.036 * S, L.finialH * 0.45],
    [0.026 * S, L.finialH * 0.72],
    [0.046 * S, L.finialH],
    [0, L.finialH]
  ], segLathe);
  const finialMesh = markNamedPart(makeMesh('lantern_bottom_finial', finialGeo, matMetal));
  finialMesh.position.set(0, toLocalY(L.finialBaseY), 0);
  lanternBody.add(finialMesh);
  finialGeo.dispose();

  const bottomRingGeo = new THREE.TorusGeometry(L.finialRingR, L.rWire * 0.85, 8, 14);
  const bottomRing = markNamedPart(makeMesh('lantern_bottom_ring', bottomRingGeo, matIron));
  bottomRing.position.set(0, toLocalY(L.finialBaseY - L.finialRingR * 0.45), 0);
  lanternBody.add(bottomRing);
  bottomRingGeo.dispose();

  // ---- Interior Candle Dish, Beeswax Pillar, Wax Drips, Wick & Flame (core_pivot) ----
  const dishGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.068 * S, 0.016 * S],
    [0.060 * S, 0.020 * S],
    [0.042 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const dishMesh = makeMesh('lantern_candle_dish', dishGeo, matMetal);
  dishMesh.position.set(0, toLocalY(L.candleDishY), 0);
  lanternBody.add(dishMesh);
  dishGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.04, 0],
    [L.rCandle, L.candleH * 0.35],
    [L.rCandle * 0.96, L.candleH * 0.88],
    [L.rCandle * 0.88, L.candleH],
    [L.rCandle * 0.55, L.candleH * 0.94],
    [0, L.candleH * 0.93]
  ], 16);
  const candleMesh = markNamedPart(makeMesh('lantern_wax_candle', candleGeo, matWax));
  candleMesh.position.set(0, toLocalY(L.candleDishY + 0.008 * S), 0);
  lanternBody.add(candleMesh);
  candleGeo.dispose();

  for (let d = 0; d < 3; d++) {
    const ang = d * 2.15 + 0.4;
    const dropLen = L.candleH * (0.34 + 0.14 * d);
    const dx = Math.cos(ang) * (L.rCandle * 0.92);
    const dz = Math.sin(ang) * (L.rCandle * 0.92);
    const topY = toLocalY(L.candleDishY + 0.008 * S + L.candleH * 0.95);
    const dripGeo = makeTaperedTube([
      [dx * 0.92, topY, dz * 0.92],
      [dx * 1.06, topY - dropLen * 0.45, dz * 1.06],
      [dx * 1.02, topY - dropLen, dz * 1.02]
    ], [0.005 * S, 0.0065 * S, 0.004 * S], 8, 6);
    lanternBody.add(makeMesh(`candle_wax_drip_${d + 1}`, dripGeo, matWax));
    dripGeo.dispose();
  }

  const wickGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0032 * S, 0.022 * S, 6);
  const wickMesh = makeMesh('candle_wick', wickGeo, matIron, false);
  wickMesh.position.set(0, toLocalY(L.candleDishY + 0.008 * S + L.candleH + 0.004 * S), 0);
  lanternBody.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternBody, [0, toLocalY(L.flameBaseY), 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 1.8 }
  }));

  const flameH = 0.072 * S;
  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, flameH * 0.16],
    [L.rFlame, flameH * 0.36],
    [L.rFlame * 0.68, flameH * 0.68],
    [L.rFlame * 0.24, flameH * 0.90],
    [0, flameH]
  ], 14);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);

  const haloGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rFlame * 1.38, flameH * 0.22],
    [L.rFlame * 1.62, flameH * 0.48],
    [L.rFlame * 1.15, flameH * 0.85],
    [0, flameH * 1.24]
  ], 14);
  const haloMesh = makeMesh('lantern_flame_halo', haloGeo, matHalo, false);
  corePivot.add(haloMesh);
  flameGeo.dispose();
  haloGeo.dispose();

  // ---- 4 Sculpted Forged-Iron Structural Frame Ribs + Rivets ----
  const ribR = L.rBelly + 0.018 * S;
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * (L.rBaseRim - 0.008 * S), toLocalY(L.baseCupY + L.baseCupH * 0.72), sa * (L.rBaseRim - 0.008 * S)],
      [ca * (ribR * 0.96), toLocalY(L.chamberBotY + L.chamberH * 0.22), sa * (ribR * 0.96)],
      [ca * (ribR * 1.04), toLocalY(L.chamberBotY + L.chamberH * 0.50), sa * (ribR * 1.04)],
      [ca * (ribR * 0.95), toLocalY(L.chamberBotY + L.chamberH * 0.78), sa * (ribR * 0.95)],
      [ca * (L.rNeckTop + 0.018 * S), toLocalY(L.crownY + L.crownH * 0.55), sa * (L.rNeckTop + 0.018 * S)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.011 * S, 0.012 * S, 0.012 * S, 0.011 * S, 0.010 * S], lodSeg(16, 10), 8, {
      profile: 'round'
    });
    lanternBody.add(makeMesh(`lantern_frame_rib_${i + 1}`, ribGeo, matIron));
    ribGeo.dispose();

    const rivTop = makeMesh(`lantern_rib_rivet_top_${i + 1}`, rivetGeo, matMetal);
    rivTop.position.set(ca * (L.rNeckTop + 0.028 * S), toLocalY(L.crownY + L.crownH * 0.52), sa * (L.rNeckTop + 0.028 * S));
    lanternBody.add(rivTop);

    const rivBot = makeMesh(`lantern_rib_rivet_bot_${i + 1}`, rivetGeo, matMetal);
    rivBot.position.set(ca * (L.rBaseRim + 0.002 * S), toLocalY(L.baseCupY + L.baseCupH * 0.76), sa * (L.rBaseRim + 0.002 * S));
    lanternBody.add(rivBot);
  }
  rivetGeo.dispose();

  // ---- Optional Protective Guard Cage, Corner Scrolls & Front Latch (Structure Knob) ----
  if (L.hasGuardCage) {
    const ringGeoA = new THREE.TorusGeometry(ribR * 1.01, 0.0075 * S, 8, lodSeg(24, 14));
    const ringGeoB = new THREE.TorusGeometry(ribR * 1.00, 0.0075 * S, 8, lodSeg(24, 14));

    const guardRingLower = markNamedPart(makeMesh('lantern_guard_ring_lower', ringGeoA, matMetal));
    guardRingLower.rotation.x = Math.PI * 0.5;
    guardRingLower.position.set(0, toLocalY(L.chamberBotY + L.chamberH * 0.34), 0);
    lanternBody.add(guardRingLower);

    const guardRingUpper = markNamedPart(makeMesh('lantern_guard_ring_upper', ringGeoB, matMetal));
    guardRingUpper.rotation.x = Math.PI * 0.5;
    guardRingUpper.position.set(0, toLocalY(L.chamberBotY + L.chamberH * 0.66), 0);
    lanternBody.add(guardRingUpper);
    ringGeoA.dispose();
    ringGeoB.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const scrollPts = [
        [ca * (L.rNeckTop + 0.022 * S), toLocalY(L.crownY + L.crownH * 0.65), sa * (L.rNeckTop + 0.022 * S)],
        [ca * (L.rHood * 0.96), toLocalY(L.hoodY - 0.012 * S), sa * (L.rHood * 0.96)],
        [ca * (L.rHood * 1.02), toLocalY(L.hoodY + L.hoodH * 0.16), sa * (L.rHood * 1.02)],
        [ca * (L.rHood * 0.78), toLocalY(L.hoodY + L.hoodH * 0.42), sa * (L.rHood * 0.78)]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.0075 * S, 0.0085 * S, 0.008 * S, 0.0065 * S], 12, 6);
      lanternBody.add(makeMesh(`lantern_hood_scroll_${i + 1}`, scrollGeo, matIron));
      scrollGeo.dispose();
    }

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    const latchMesh = makeMesh('lantern_front_latch', latchGeo, matMetal);
    latchMesh.position.set(0, toLocalY(L.baseCupY + L.baseCupH * 0.84), L.rBaseRim + 0.004 * S);
    lanternBody.add(latchMesh);
    latchGeo.dispose();
  }

  // ---- Blown Glass Globe (Outer Transparent Shell Added Last) ----
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rNeckBot, 0],
    [L.rNeckBot * 1.12, L.chamberH * 0.12],
    [L.rBelly * 0.96, L.chamberH * 0.30],
    [L.rBelly, L.chamberH * 0.48],
    [L.rBelly * 0.95, L.chamberH * 0.68],
    [L.rNeckTop * 1.14, L.chamberH * 0.86],
    [L.rNeckTop, L.chamberH],
    [0, L.chamberH]
  ], segLathe);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
  glassMesh.position.set(0, toLocalY(L.chamberBotY), 0);
  lanternBody.add(glassMesh);
  glassGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', lanternBody, [0, toLocalY(L.chamberBotY + L.chamberH * 0.48), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('custom_ceiling_mount', animGroup, [0, L.ceilingTopY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('custom_bottom_hook', lanternBody, [0, toLocalY(L.finialBaseY - L.finialRingR * 1.45), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([hoodMesh, glassMesh, baseCupMesh], {
    name: 'col_lantern_body',
    type: 'capsule',
    parentNode: lanternBody,
    layer: 'prop'
  });
  addAutoCollider([woodBlockMesh, canopyMesh], {
    name: 'col_ceiling_canopy',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}