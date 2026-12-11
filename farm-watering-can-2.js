// Asset: farm_watering_can | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-chibi vintage farm watering can with hollow fill mouth, spout brace, dual handles, optional rose head, and garden tag.
// Authoritative 1:1 meter layout, day/night firefly dewdrop charm, and plug-and-play grip/spout sockets.

export const meta = {
  id: 'farm_watering_can',
  name: 'Farm Watering Can',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'handheld_tool', 'farm_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'garden', 'watering_can', 'tool', 'prop', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Top wooden carry handle grip center for character hand attachment',
    spout_muzzle: 'Spout tip or rose shower face for water spray particle emitters',
    interior_socket: 'Open top water mouth for splash VFX or small flower pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'meadow_sage',
      options: ['meadow_sage', 'galvanized_zinc', 'copper_heirloom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasRoseHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGardenAccents: {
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
      label: 'Meadow Sage Can',
      values: { colorway: 'meadow_sage', accentColor: '', bodyHeight: 0.28, hasRoseHead: true, hasGardenAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bonsai Mini Can',
      values: { colorway: 'galvanized_zinc', accentColor: '', bodyHeight: 0.22, hasRoseHead: false, hasGardenAccents: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Orchard Master Can',
      values: { colorway: 'copper_heirloom', accentColor: '', bodyHeight: 0.36, hasRoseHead: true, hasGardenAccents: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Firefly Dew Can',
      values: { colorway: 'meadow_sage', accentColor: '#00E5FF', bodyHeight: 0.30, hasRoseHead: true, hasGardenAccents: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Narrow Pouring Can',
      values: { colorway: 'copper_heirloom', accentColor: '#FF9E2C', bodyHeight: 0.32, hasRoseHead: false, hasGardenAccents: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_garden_planter',
    'farm_harvest_crate',
    'terracotta_flower_pot',
    'rustic_garden_trowel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['meadow_sage', 'galvanized_zinc', 'copper_heirloom'], 'meadow_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.22, 0.36, 0.28);
  const hasRoseHead = options.hasRoseHead !== undefined ? Boolean(options.hasRoseHead) : true;
  const hasGardenAccents = options.hasGardenAccents !== undefined ? Boolean(options.hasGardenAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasRoseHead, hasGardenAccents, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    meadow_sage: {
      body: '#4F9A68',
      brass: '#D4A24C',
      iron: '#3A414A',
      wood: '#9C6B3F',
      water: '#6AC8F0',
      glow: '#FF9E2C',
      badgeBg: '#FFF6E5',
      badgeInk: '#2E6F40'
    },
    galvanized_zinc: {
      body: '#9DA9B6',
      brass: '#C99B49',
      iron: '#363D46',
      wood: '#8A5A32',
      water: '#7AD4F5',
      glow: '#00E5FF',
      badgeBg: '#EEF5FB',
      badgeInk: '#3A414A'
    },
    copper_heirloom: {
      body: '#B86643',
      brass: '#E2B35A',
      iron: '#423732',
      wood: '#6E4726',
      water: '#68C2E8',
      glow: '#FF9E2C',
      badgeBg: '#FFF6E5',
      badgeInk: '#6E4726'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.meadow_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = bodyHeight * S;
  const rBot = 0.115 * S;
  const rBelly = 0.125 * S;
  const rTop = 0.098 * S;
  const rSpoutBase = 0.032 * S;
  const rSpoutTip = 0.015 * S;
  const rRose = 0.052 * S;
  const spoutTipY = bodyH * 1.04;
  const spoutTipZ = rBot * 2.42;
  const spoutMidY = bodyH * 0.62;
  const spoutMidZ = rBot * 1.85;
  const spoutTipPitch = Math.atan2(spoutTipZ - spoutMidZ, spoutTipY - spoutMidY);
  const topHandleY = bodyH * 1.42;
  const topHandleZ = -rTop * 0.08;
  const roseLen = 0.068 * S;

  const L = strictLayout({
    S, bodyH, rBot, rBelly, rTop, rSpoutBase, rSpoutTip, rRose,
    spoutTipY, spoutTipZ, spoutMidY, spoutMidZ, spoutTipPitch,
    topHandleY, topHandleZ, roseLen
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: colorway === 'meadow_sage' ? 0.22 : 0.46,
    hdrMetalness: colorway === 'meadow_sage' ? 0.48 : 0.82,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoBottom: 0.62
  });
  const matBrass = makeMat('mat_can_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_can_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_can_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matWater = makeMat('mat_can_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const matNozzleDark = makeMat('mat_can_nozzle_face', 'secondary_trim', {
    color: '#2B313A',
    roughness: 0.52,
    metalness: 0.42,
    hdrMetalness: 0.68
  });
  const matGlow = makeMat('mat_can_dew_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.meadow_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_can_body) {
      matByName.mat_can_body.color.set(p.body);
      setBasePbr(matByName.mat_can_body, {
        metalness: applied.colorway === 'meadow_sage' ? 0.22 : 0.46,
        hdrMetalness: applied.colorway === 'meadow_sage' ? 0.48 : 0.82
      });
    }
    if (matByName.mat_can_brass) matByName.mat_can_brass.color.set(p.brass);
    if (matByName.mat_can_iron) matByName.mat_can_iron.color.set(p.iron);
    if (matByName.mat_can_wood) matByName.mat_can_wood.color.set(p.wood);
    if (matByName.mat_can_water) matByName.mat_can_water.color.set(p.water);
    if (matByName.mat_can_dew_glow) {
      matByName.mat_can_dew_glow.color.set(gHex);
      setDayEmissive(matByName.mat_can_dew_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_can_dew_glow, gHex, 1.40);
    }
  });

  const segLathe = lodSeg(24, 14);
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot * 1.04, 0.008 * S],
    [L.rBot * 1.04, 0.019 * S],
    [L.rBot, 0.026 * S],
    [L.rBelly, L.bodyH * 0.34],
    [L.rBelly * 0.97, L.bodyH * 0.64],
    [L.rTop, L.bodyH * 0.92],
    [L.rTop * 1.06, L.bodyH * 0.97],
    [L.rTop * 1.04, L.bodyH],
    [L.rTop * 0.91, L.bodyH],
    [L.rTop * 0.87, L.bodyH * 0.93],
    [L.rTop * 0.84, L.bodyH * 0.68],
    [0, L.bodyH * 0.68]
  ], segLathe, null, 38);
  const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rTop * 0.85, 0],
    [L.rTop * 0.85, 0.010 * S],
    [L.rTop * 0.48, 0.012 * S],
    [0, 0.013 * S]
  ], lodSeg(18, 12), null, 45);
  const waterMesh = markNamedPart(makeMesh('can_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.bodyH * 0.77, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const guardPts = [];
  const guardSegs = 12;
  for (let i = 0; i <= guardSegs; i++) {
    const ang = (i / guardSegs) * Math.PI;
    guardPts.push([Math.cos(ang) * L.rTop * 0.96, Math.sin(ang) * L.rTop * 0.96]);
  }
  const guardGeo = makeBeveledExtrude(guardPts, 0.012 * S, 0.004 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  });
  const splashGuard = markNamedPart(makeMesh('can_splash_guard', guardGeo, matBody));
  splashGuard.position.set(0, L.bodyH - 0.014 * S, 0);
  animGroup.add(splashGuard);
  guardGeo.dispose();

  const guardLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTop * 1.88, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4));
  const guardLip = makeMesh('can_splash_guard_lip', guardLipGeo, matBrass);
  guardLip.position.set(0, L.bodyH - 0.006 * S, 0.002 * S);
  animGroup.add(guardLip);
  guardLipGeo.dispose();

  for (const [bName, bY, bRad] of [
    ['can_brass_band_bot', L.bodyH * 0.16, L.rBelly * 0.985],
    ['can_brass_band_top', L.bodyH * 0.82, L.rTop * 1.075]
  ]) {
    const bandGeo = new THREE.TorusGeometry(bRad, 0.0075 * S, 8, lodSeg(24, 14));
    const band = markNamedPart(makeMesh(bName, bandGeo, matBrass));
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, bY, 0);
    animGroup.add(band);
    bandGeo.dispose();
  }

  const spoutPts = [
    [0, L.bodyH * 0.22, L.rBot * 0.64],
    [0, L.bodyH * 0.26, L.rBot * 1.15],
    [0, L.spoutMidY, L.spoutMidZ],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutGeo = makeTaperedTube(
    spoutPts,
    [L.rSpoutBase, L.rSpoutBase * 0.84, L.rSpoutBase * 0.62, L.rSpoutTip],
    lodSeg(18, 12),
    lodSeg(14, 10),
    { profile: 'round', capEnds: true }
  );
  const spoutMesh = markNamedPart(makeMesh('can_spout_tube', spoutGeo, matBody));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutExitPitch = Math.atan2(L.rBot * 1.15 - L.rBot * 0.64, L.bodyH * 0.26 - L.bodyH * 0.22);
  const collarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rSpoutBase * 1.38, -0.012 * S],
    [L.rSpoutBase * 1.42, 0.006 * S],
    [L.rSpoutBase * 1.16, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(16, 10), null, 35);
  const spoutCollar = markNamedPart(makeMesh('can_spout_collar', collarGeo, matBrass));
  spoutCollar.position.set(0, L.bodyH * 0.245, L.rBot * 0.98);
  spoutCollar.rotation.x = spoutExitPitch;
  animGroup.add(spoutCollar);
  collarGeo.dispose();

  makeStrutBetween(
    'can_spout_brace',
    [0, L.bodyH * 0.88, L.rTop * 0.90],
    [0, L.bodyH * 0.72, L.rBot * 1.99],
    0.0085 * S,
    matIron,
    { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
  );

  const ferruleGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rSpoutTip * 1.36, -0.014 * S],
    [L.rSpoutTip * 1.44, 0.002 * S],
    [L.rSpoutTip * 1.34, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(16, 10), null, 35);
  const roseFerrule = markNamedPart(makeMesh('can_spout_ferrule', ferruleGeo, matBrass));
  roseFerrule.position.set(0, L.spoutTipY, L.spoutTipZ);
  roseFerrule.rotation.x = L.spoutTipPitch;
  animGroup.add(roseFerrule);
  ferruleGeo.dispose();

  let muzzleY = L.spoutTipY + Math.cos(L.spoutTipPitch) * 0.022 * S;
  let muzzleZ = L.spoutTipZ + Math.sin(L.spoutTipPitch) * 0.022 * S;

  if (hasRoseHead) {
    const roseGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rSpoutTip * 1.20, -0.010 * S],
      [L.rSpoutTip * 1.28, 0.010 * S],
      [L.rRose * 0.88, L.roseLen * 0.65],
      [L.rRose * 1.04, L.roseLen * 0.88],
      [L.rRose * 1.02, L.roseLen],
      [L.rRose * 0.84, L.roseLen + 0.004 * S],
      [L.rRose * 0.82, L.roseLen - 0.004 * S],
      [0, L.roseLen - 0.004 * S]
    ], lodSeg(20, 12), null, 38);
    const roseMesh = markNamedPart(makeMesh('can_rose_head', roseGeo, matBrass));
    roseMesh.position.set(0, L.spoutTipY, L.spoutTipZ);
    roseMesh.rotation.x = L.spoutTipPitch;
    animGroup.add(roseMesh);
    roseGeo.dispose();

    const faceGeo = makeLatheProfile([
      [0, L.roseLen - 0.006 * S],
      [L.rRose * 0.82, L.roseLen - 0.006 * S],
      [L.rRose * 0.80, L.roseLen + 0.002 * S],
      [L.rRose * 0.42, L.roseLen + 0.006 * S],
      [0, L.roseLen + 0.007 * S]
    ], lodSeg(18, 12), null, 45);
    const roseFace = makeMesh('can_rose_shower_face', faceGeo, matNozzleDark);
    roseFace.position.set(0, L.spoutTipY, L.spoutTipZ);
    roseFace.rotation.x = L.spoutTipPitch;
    animGroup.add(roseFace);
    faceGeo.dispose();

    const nozzleDotGeo = new THREE.SphereGeometry(0.0042 * S, 6, 5);
    for (let k = 0; k < 7; k++) {
      const a = k === 0 ? 0 : ((k - 1) / 6) * Math.PI * 2;
      const rad = k === 0 ? 0 : L.rRose * 0.46;
      const localX = Math.cos(a) * rad;
      const localZ = Math.sin(a) * rad;
      const localY = L.roseLen + (k === 0 ? 0.007 * S : 0.004 * S);
      const wy = L.spoutTipY + localY * Math.cos(L.spoutTipPitch) - localZ * Math.sin(L.spoutTipPitch);
      const wz = L.spoutTipZ + localY * Math.sin(L.spoutTipPitch) + localZ * Math.cos(L.spoutTipPitch);
      const dot = makeMesh(`can_rose_nozzle_${k + 1}`, nozzleDotGeo, matBrass, false);
      dot.position.set(localX, wy, wz);
      animGroup.add(dot);
    }
    nozzleDotGeo.dispose();

    muzzleY = L.spoutTipY + Math.cos(L.spoutTipPitch) * (L.roseLen + 0.010 * S);
    muzzleZ = L.spoutTipZ + Math.sin(L.spoutTipPitch) * (L.roseLen + 0.010 * S);
  } else {
    const lipGeo = makeLatheProfile([
      [0, 0.004 * S],
      [L.rSpoutTip * 1.18, 0.004 * S],
      [L.rSpoutTip * 1.32, 0.020 * S],
      [L.rSpoutTip * 1.05, 0.026 * S],
      [L.rSpoutTip * 0.78, 0.018 * S],
      [0, 0.012 * S]
    ], lodSeg(16, 10), null, 35);
    const pourLip = markNamedPart(makeMesh('can_precision_pour_lip', lipGeo, matBrass));
    pourLip.position.set(0, L.spoutTipY, L.spoutTipZ);
    pourLip.rotation.x = L.spoutTipPitch;
    animGroup.add(pourLip);
    lipGeo.dispose();
  }

  const rearHandlePts = [
    [0, L.bodyH * 0.84, -L.rTop * 0.82],
    [0, L.bodyH * 0.82, -L.rBot * 1.56],
    [0, L.bodyH * 0.50, -L.rBot * 1.66],
    [0, L.bodyH * 0.20, -L.rBot * 1.48],
    [0, L.bodyH * 0.16, -L.rBot * 0.84]
  ];
  const rearHandleGeo = makeTaperedTube(
    rearHandlePts,
    0.016 * S,
    lodSeg(18, 12),
    10,
    { profile: 'strap', aspect: 0.44, normalHint: [1, 0, 0], capEnds: true }
  );
  const rearHandle = markNamedPart(makeMesh('can_rear_handle', rearHandleGeo, matBody));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 7, 6);
  for (const [tag, bY, bZ] of [
    ['top', L.bodyH * 0.84, -L.rTop * 0.99],
    ['bot', L.bodyH * 0.16, -L.rBot * 0.98]
  ]) {
    const brk = makeMesh(`can_rear_bracket_${tag}`, bracketGeo, matIron);
    brk.position.set(0, bY, bZ);
    animGroup.add(brk);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`can_rear_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
      rv.position.set(sx * 0.011 * S, bY, bZ - 0.009 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  const topHandlePts = [
    [0, L.bodyH * 0.84, -L.rTop * 0.86],
    [0, L.bodyH * 1.30, -L.rTop * 0.78],
    [0, L.topHandleY, L.topHandleZ],
    [0, L.bodyH * 1.30, L.rTop * 0.62],
    [0, L.bodyH * 0.94, L.rTop * 0.88]
  ];
  const topHandleGeo = makeTaperedTube(
    topHandlePts,
    0.011 * S,
    lodSeg(20, 12),
    10,
    { profile: 'round', capEnds: true }
  );
  const topHandle = markNamedPart(makeMesh('can_top_arch_handle', topHandleGeo, matIron));
  animGroup.add(topHandle);
  topHandleGeo.dispose();

  const gripLen = 0.115 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.014 * S, -gripLen * 0.5],
    [0.017 * S, -gripLen * 0.32],
    [0.0195 * S, 0],
    [0.017 * S, gripLen * 0.32],
    [0.014 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], lodSeg(16, 10), null, 45);
  const woodGrip = markNamedPart(makeMesh('can_wood_grip', gripGeo, matWood));
  woodGrip.rotation.x = Math.PI * 0.5;
  woodGrip.position.set(0, L.topHandleY, L.topHandleZ);
  animGroup.add(woodGrip);
  gripGeo.dispose();

  const gripFerruleGeo = makeLatheProfile([
    [0, -0.009 * S],
    [0.0165 * S, -0.009 * S],
    [0.0175 * S, 0],
    [0.0165 * S, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(14, 10), null, 35);
  for (const [fTag, fDir] of [['f', 1], ['b', -1]]) {
    const gf = makeMesh(`can_grip_ferrule_${fTag}`, gripFerruleGeo, matBrass);
    gf.rotation.x = Math.PI * 0.5;
    gf.position.set(0, L.topHandleY, L.topHandleZ + fDir * (gripLen * 0.5 + 0.002 * S));
    animGroup.add(gf);
  }
  gripFerruleGeo.dispose();

  const badgeMat = makeCanvasDecal('mat_can_farm_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.42, 22, 12, -0.5, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.56, h * 0.42, 22, 12, 0.5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.485, h * 0.42, w * 0.03, h * 0.16);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FARM', w * 0.5, h * 0.72, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12, clipCircle: true });

  const badgeDiam = Math.min(L.bodyH * 0.42, L.rBelly * 0.84);
  for (const [sideTag, faceDir] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`can_farm_badge_${sideTag}`, bodyMesh, badgeMat, [badgeDiam, badgeDiam], {
      face: faceDir,
      shape: 'circle',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  if (hasGardenAccents) {
    const tagAnchorX = L.rTop * 1.02;
    const tagAnchorY = L.bodyH * 0.90;
    const tagAnchorZ = 0.022 * S;
    const tagPosX = L.rBelly + 0.020 * S;
    const tagPosY = L.bodyH * 0.66;
    const tagPosZ = 0.024 * S;

    const hookLoop = makeMesh('can_tag_hook_loop', new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12), matBrass);
    hookLoop.position.set(tagAnchorX, tagAnchorY, tagAnchorZ);
    animGroup.add(hookLoop);

    makeStrutBetween('can_tag_cord', [tagAnchorX, tagAnchorY - 0.006 * S, tagAnchorZ], [tagPosX, tagPosY + 0.030 * S, tagPosZ], 0.0028 * S, matBrass, {
      parent: animGroup, embed: 0.006 * S, radialSeg: 6
    });

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.064 * S, 0.044 * S, 0.003 * S, 2, 2.5));
    const seedTag = markNamedPart(makeMesh('can_garden_seed_tag', tagGeo, matWood));
    seedTag.position.set(tagPosX, tagPosY, tagPosZ);
    seedTag.rotation.set(0.05, 0.08, 0.09);
    animGroup.add(seedTag);
    tagGeo.dispose();

    const charmHookY = L.bodyH * 1.31;
    const charmHookZ = L.rTop * 0.60;
    const charmPos = [0.024 * S, L.bodyH * 1.19, charmHookZ + 0.012 * S];
    makeStrutBetween('can_dew_charm_link', [0.006 * S, charmHookY, charmHookZ], [charmPos[0], charmPos[1] + 0.018 * S, charmPos[2]], 0.003 * S, matBrass, {
      parent: animGroup, embed: 0.008 * S, radialSeg: 6
    });
    const charmCap = makeMesh('can_dew_charm_cap', new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 10), matBrass);
    charmCap.position.set(charmPos[0], charmPos[1] + 0.016 * S, charmPos[2]);
    animGroup.add(charmCap);

    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const dewCharm = markNamedPart(makeMesh('can_dew_charm', charmGeo, matGlow, false));
    dewCharm.position.set(charmPos[0], charmPos[1], charmPos[2]);
    dewCharm.scale.set(0.82, 1.25, 0.82);
    animGroup.add(dewCharm);
    charmGeo.dispose();

    for (let ri = 0; ri < 3; ri++) {
      const gY = L.bodyH * (0.34 + ri * 0.16);
      const gZ = -(L.rBelly * (0.99 - ri * 0.045));
      const gaugeRivet = makeMesh(`can_rear_gauge_${ri + 1}`, rivetGeo, matBrass, false);
      gaugeRivet.position.set(0, gY, gZ);
      animGroup.add(gaugeRivet);
    }
  }
  rivetGeo.dispose();

  addSocket('grip', animGroup, [0, L.topHandleY, L.topHandleZ], [0, 0, 0], {
    provides: 'tool',
    accepts: []
  });
  addSocket('spout_muzzle', animGroup, [0, muzzleY, muzzleZ], [L.spoutTipPitch - Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyH * 0.80, -L.rTop * 0.25], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_farm_watering_can',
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