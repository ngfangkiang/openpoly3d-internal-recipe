// Asset: broken_chariot_wheel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'broken_chariot_wheel',
  name: 'Broken Chariot Wheel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_debris', 'cover_low', 'customizable_colorway'],
  sceneTags: ['chariot', 'wheel', 'broken', 'debris', 'battlefield', 'ancient', 'ruins', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Outer bronze hub face for mounting battle banners, arrows, or small loot props',
    front_entry: 'Ground impact zone in front of the tilted rim for dust, fire, or debris VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_bronze',
      options: ['imperial_bronze', 'weathered_oak', 'charred_battlefield']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasScatteredDebris: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBattleScythe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial War Chariot Wheel',
      values: {
        colorway: 'imperial_bronze',
        accentColor: '',
        wheelRadius: 0.56,
        spokeCount: 8,
        hasScatteredDebris: true,
        hasBattleScythe: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Light Scout Wheel Remnant',
      values: {
        colorway: 'weathered_oak',
        accentColor: '',
        wheelRadius: 0.44,
        spokeCount: 6,
        hasScatteredDebris: false,
        hasBattleScythe: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Heavy Scythe Wheel',
      values: {
        colorway: 'imperial_bronze',
        accentColor: '#FF9E2C',
        wheelRadius: 0.70,
        spokeCount: 10,
        hasScatteredDebris: true,
        hasBattleScythe: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Smoldering Battlefield Wreck',
      values: {
        colorway: 'charred_battlefield',
        accentColor: '#FF6B1A',
        wheelRadius: 0.58,
        spokeCount: 8,
        hasScatteredDebris: true,
        hasBattleScythe: false,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Bladed Arena Wheel',
      values: {
        colorway: 'weathered_oak',
        accentColor: '#00E5FF',
        wheelRadius: 0.62,
        spokeCount: 6,
        hasScatteredDebris: false,
        hasBattleScythe: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'shattered_chariot_frame',
    'roman_legion_shield_broken',
    'battlefield_spear_cluster',
    'burnt_wooden_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_bronze', 'weathered_oak', 'charred_battlefield'], 'imperial_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.42, 0.72, 0.56);
  const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
  const hasScatteredDebris = options.hasScatteredDebris !== undefined ? Boolean(options.hasScatteredDebris) : true;
  const hasBattleScythe = options.hasBattleScythe !== undefined ? Boolean(options.hasBattleScythe) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasScatteredDebris, hasBattleScythe, nightMode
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
    imperial_bronze: {
      wood: '#946238',
      woodDark: '#633F22',
      metal: '#D4A24C',
      iron: '#434A54',
      soil: '#7B6D5C',
      stone: '#7A828E',
      ember: '#FF8C24'
    },
    weathered_oak: {
      wood: '#8A7358',
      woodDark: '#594A39',
      metal: '#A88E68',
      iron: '#3E454E',
      soil: '#6E675C',
      stone: '#848B94',
      ember: '#FF9E2C'
    },
    charred_battlefield: {
      wood: '#4E3A2C',
      woodDark: '#2E231D',
      metal: '#B28442',
      iron: '#323740',
      soil: '#524943',
      stone: '#5E646E',
      ember: '#FF5E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = wheelRadius / 0.56;
  const rWheel = wheelRadius;
  const rimThick = 0.088 * S;
  const rimWidth = 0.098 * S;
  const rimHalfW = rimWidth * 0.5;
  const tireThick = 0.022 * S;
  const rRimInner = rWheel - rimThick * 0.5;
  const rRimOuter = rWheel + rimThick * 0.5;
  const rOuter = rRimOuter + tireThick * 0.85;
  const rHub = 0.115 * S;
  const rCap = 0.084 * S;
  const hubHalfLen = 0.125 * S;
  const tiltX = 0.52;
  const wheelCenterY = rOuter * Math.sin(tiltX) + rimHalfW * Math.cos(tiltX) - 0.012 * S;
  const axleStubLen = Math.max(0.18 * S, (wheelCenterY - 0.014 * S) / Math.cos(tiltX));
  const arcStart = -0.18 * Math.PI;
  const arcEnd = 1.32 * Math.PI;
  const debrisX = rOuter + 0.22 * S;
  const debrisZ = 0.18 * S;

  const L = strictLayout({
    S,
    rWheel,
    rimThick,
    rimWidth,
    rimHalfW,
    tireThick,
    rRimInner,
    rRimOuter,
    rOuter,
    rHub,
    rCap,
    hubHalfLen,
    tiltX,
    wheelCenterY,
    axleStubLen,
    arcStart,
    arcEnd,
    debrisX,
    debrisZ,
    spokeCount,
    hasScatteredDebris,
    hasBattleScythe
  });

  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_wheel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_wheel_bronze', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.35,
    metalness: 0.54,
    hdrMetalness: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matSoil = makeMat('mat_wheel_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matStone = makeMat('mat_wheel_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_wheel_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.24,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.10,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_wood_dark) matByName.mat_wheel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_bronze) matByName.mat_wheel_bronze.color.set(p.metal);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_soil) matByName.mat_wheel_soil.color.set(p.soil);
    if (matByName.mat_wheel_stone) matByName.mat_wheel_stone.color.set(p.stone);
    if (matByName.mat_wheel_ember) {
      matByName.mat_wheel_ember.color.set(eHex);
      setDayEmissive(matByName.mat_wheel_ember, eHex, 0.10);
      setNightEmissive(matByName.mat_wheel_ember, eHex, 1.45);
    }
  });

  const wheelAssembly = markNamedPart(makeGroup('wheel_assembly'));
  wheelAssembly.position.set(hasScatteredDebris ? -0.14 * L.S : 0, L.wheelCenterY, 0);
  wheelAssembly.rotation.set(L.tiltX, -0.12, 0.04);
  animGroup.add(wheelAssembly);

  const rimPts = [];
  const rimSteps = lodSeg(26, 16);
  for (let i = 0; i <= rimSteps; i++) {
    const t = i / rimSteps;
    const ang = L.arcStart + (L.arcEnd - L.arcStart) * t;
    rimPts.push([Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel]);
  }
  const rimWoodGeo = makeTaperedTube(rimPts, L.rimThick * 0.5, lodSeg(28, 16), 8, {
    profile: 'rect',
    squareness: 0.78,
    aspect: L.rimWidth / L.rimThick,
    capEnds: true,
    normalHint: [0, 1, 0]
  });
  const rimWoodMesh = markNamedPart(makeMesh('wheel_rim_wood', rimWoodGeo, matWood));
  wheelAssembly.add(rimWoodMesh);
  rimWoodGeo.dispose();

  const tirePts = [];
  const rTireMid = L.rRimOuter + L.tireThick * 0.32;
  for (let i = 0; i <= rimSteps; i++) {
    const t = i / rimSteps;
    const ang = L.arcStart + 0.03 + (L.arcEnd - L.arcStart - 0.06) * t;
    tirePts.push([Math.cos(ang) * rTireMid, 0, Math.sin(ang) * rTireMid]);
  }
  const tireAspect = (L.rimWidth - 0.016 * L.S) / L.tireThick;
  const tireGeo = bakeConvexEdgeHighlight(makeTaperedTube(tirePts, L.tireThick * 0.5, lodSeg(28, 16), 8, {
    profile: 'rect',
    squareness: 0.85,
    aspect: tireAspect,
    capEnds: true,
    normalHint: [0, 1, 0]
  }));
  const tireMesh = markNamedPart(makeMesh('wheel_tire_band', tireGeo, matIron));
  wheelAssembly.add(tireMesh);
  tireGeo.dispose();

  const peelPts = [
    [Math.cos(L.arcEnd - 0.06) * rTireMid, 0, Math.sin(L.arcEnd - 0.06) * rTireMid],
    [Math.cos(L.arcEnd + 0.06) * (rTireMid + 0.025 * L.S), 0.014 * L.S, Math.sin(L.arcEnd + 0.06) * (rTireMid + 0.025 * L.S)],
    [Math.cos(L.arcEnd + 0.16) * (rTireMid + 0.072 * L.S), 0.038 * L.S, Math.sin(L.arcEnd + 0.16) * (rTireMid + 0.072 * L.S)],
    [Math.cos(L.arcEnd + 0.24) * (rTireMid + 0.115 * L.S), 0.052 * L.S, Math.sin(L.arcEnd + 0.24) * (rTireMid + 0.115 * L.S)]
  ];
  const peelGeo = bakeConvexEdgeHighlight(makeTaperedTube(peelPts, [L.tireThick * 0.48, L.tireThick * 0.44, L.tireThick * 0.36, L.tireThick * 0.24], 10, 6, {
    profile: 'rect',
    squareness: 0.85,
    aspect: tireAspect * 0.92,
    capEnds: true,
    normalHint: [0, 1, 0]
  }));
  const peelMesh = markNamedPart(makeMesh('wheel_tire_peel', peelGeo, matIron));
  wheelAssembly.add(peelMesh);
  peelGeo.dispose();

  const fracGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rimThick * 0.94, L.rimWidth * 0.92, 0.078 * L.S, 0.010 * L.S, 1, 2.8, 0.58)));
  for (const [idx, endAng, dir] of [[1, L.arcStart, -1], [2, L.arcEnd, 1]]) {
    const cap = makeMesh(`wheel_rim_fracture_${idx}`, fracGeo, matWoodDark);
    cap.position.set(Math.cos(endAng) * L.rWheel, 0, Math.sin(endAng) * L.rWheel);
    cap.rotation.set((rand() - 0.5) * 0.12, -endAng + (dir > 0 ? 0 : Math.PI), (rand() - 0.5) * 0.14);
    wheelAssembly.add(cap);
  }
  fracGeo.dispose();

  const hubProfile = [
    [0, -L.hubHalfLen],
    [L.rHub * 0.72, -L.hubHalfLen],
    [L.rHub * 0.84, -L.hubHalfLen * 0.78],
    [L.rHub * 1.02, -L.hubHalfLen * 0.28],
    [L.rHub * 1.04, L.hubHalfLen * 0.28],
    [L.rHub * 0.86, L.hubHalfLen * 0.76],
    [L.rHub * 0.76, L.hubHalfLen],
    [0, L.hubHalfLen]
  ];
  const hubGeo = makeLatheProfile(hubProfile, lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('wheel_hub_nave', hubGeo, matWoodDark));
  wheelAssembly.add(hubMesh);
  hubGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * L.S],
    [L.rHub * 0.96, -0.022 * L.S],
    [L.rHub * 1.08, -0.012 * L.S],
    [L.rHub * 1.08, 0.012 * L.S],
    [L.rHub * 0.96, 0.022 * L.S],
    [0, 0.022 * L.S]
  ], lodSeg(18, 12)));
  for (const [bIdx, by] of [[1, -L.hubHalfLen * 0.62], [2, L.hubHalfLen * 0.62]]) {
    const bMesh = makeMesh(`wheel_hub_band_${bIdx}`, bandGeo, matBronze);
    bMesh.position.set(0, by, 0);
    wheelAssembly.add(bMesh);
  }
  bandGeo.dispose();

  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap * 1.02, 0],
    [L.rCap * 1.02, 0.028 * L.S],
    [L.rCap * 0.90, 0.044 * L.S],
    [0, 0.044 * L.S]
  ], lodSeg(18, 12)));
  const hubCapMesh = markNamedPart(makeMesh('wheel_hub_cap', hubCapGeo, matBronze));
  hubCapMesh.position.set(0, L.hubHalfLen - 0.012 * L.S, 0);
  wheelAssembly.add(hubCapMesh);
  hubCapGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_hub_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#3B2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    for (let r = 0; r < 8; r++) {
      const a = (r / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.24, cy + Math.sin(a) * rad * 0.24);
      ctx2d.lineTo(cx + Math.cos(a + 0.22) * rad * 0.52, cy + Math.sin(a + 0.22) * rad * 0.52);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(a - 0.22) * rad * 0.52, cy + Math.sin(a - 0.22) * rad * 0.52);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', cx, cy + 1, rad * 0.42);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('wheel_hub_emblem', hubCapMesh, matHubDecal, [L.rCap * 1.56, L.rCap * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * L.S,
    parent: wheelAssembly
  });

  const linchPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.S, 0.026 * L.S, L.rCap * 2.35, 0.006 * L.S, 1, 2.8));
  const linchPin = makeMesh('wheel_linchpin', linchPinGeo, matIron);
  linchPin.position.set(0, L.hubHalfLen + 0.010 * L.S, 0);
  linchPin.rotation.y = 0.42;
  wheelAssembly.add(linchPin);
  linchPinGeo.dispose();

  if (L.hasBattleScythe) {
    const scytheCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCap * 0.62, 0],
      [L.rCap * 0.52, 0.068 * L.S],
      [L.rCap * 0.34, 0.115 * L.S],
      [0, 0.125 * L.S]
    ], lodSeg(14, 10)));
    const scytheCollar = markNamedPart(makeMesh('wheel_scythe_collar', scytheCollarGeo, matBronze));
    scytheCollar.position.set(0, L.hubHalfLen + 0.028 * L.S, 0);
    wheelAssembly.add(scytheCollar);
    scytheCollarGeo.dispose();

    const bladePts = [
      [-0.024 * L.S, 0],
      [0.028 * L.S, 0],
      [0.042 * L.S, 0.105 * L.S],
      [0.095 * L.S, 0.225 * L.S],
      [0.185 * L.S, 0.305 * L.S],
      [0.145 * L.S, 0.325 * L.S],
      [0.052 * L.S, 0.245 * L.S],
      [-0.008 * L.S, 0.125 * L.S]
    ];
    const scytheBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * L.S, 0.005 * L.S, {
      axis: 'z',
      cornerRadius: 0.006 * L.S,
      bevelSegments: 1
    }));
    const scytheBlade = markNamedPart(makeMesh('wheel_battle_scythe', scytheBladeGeo, matIron));
    scytheBlade.position.set(0, L.hubHalfLen + 0.072 * L.S, 0);
    scytheBlade.rotation.y = 0.35;
    wheelAssembly.add(scytheBlade);
    scytheBladeGeo.dispose();
  }

  const axleStubGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.axleStubLen],
    [0.036 * L.S, -L.axleStubLen + 0.028 * L.S],
    [0.058 * L.S, -L.axleStubLen * 0.45],
    [0.064 * L.S, 0],
    [0, 0]
  ], lodSeg(10, 8))));
  const axleStub = markNamedPart(makeMesh('wheel_broken_axle_stub', axleStubGeo, matWood));
  axleStub.position.set(0, -L.hubHalfLen + 0.025 * L.S, 0);
  wheelAssembly.add(axleStub);
  axleStubGeo.dispose();

  const axleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * L.S, 0.052 * L.S, 0.145 * L.S, 0.014 * L.S, 1, 2.8));
  const axleCollar = makeMesh('wheel_axle_collar', axleCollarGeo, matIron);
  axleCollar.position.set(0, -L.hubHalfLen - 0.065 * L.S, 0);
  wheelAssembly.add(axleCollar);
  axleCollarGeo.dispose();

  const spokeLen = L.rRimInner - L.rHub * 0.85 + 0.036 * L.S;
  const rSpoke = 0.022 * L.S;
  const intactSpokeGeo = makeLatheProfile([
    [0, 0],
    [rSpoke * 0.92, 0],
    [rSpoke * 1.18, spokeLen * 0.22],
    [rSpoke * 0.86, spokeLen * 0.56],
    [rSpoke * 1.05, spokeLen * 0.84],
    [rSpoke * 0.88, spokeLen],
    [0, spokeLen]
  ], lodSeg(10, 8));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimThick + 0.022 * L.S, L.rimWidth + 0.014 * L.S, 0.042 * L.S, 0.008 * L.S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * L.S, 8, 6);

  for (let i = 0; i < L.spokeCount; i++) {
    let ang = (i / L.spokeCount) * Math.PI * 2 + 0.10;
    while (ang < L.arcStart) ang += Math.PI * 2;
    while (ang >= L.arcStart + Math.PI * 2) ang -= Math.PI * 2;

    const isIntact = ang >= L.arcStart + 0.08 && ang <= L.arcEnd - 0.08;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const rStart = L.rHub * 0.85;

    if (isIntact) {
      const spoke = makeMesh(`wheel_spoke_${i + 1}`, intactSpokeGeo, matWood);
      spoke.position.set(cosA * rStart, 0, sinA * rStart);
      spoke.rotation.order = 'YXZ';
      spoke.rotation.y = -ang;
      spoke.rotation.z = -Math.PI * 0.5;
      wheelAssembly.add(spoke);

      const clampMesh = makeMesh(`wheel_rim_clamp_${i + 1}`, clampGeo, matBronze);
      clampMesh.position.set(cosA * L.rWheel, 0, sinA * L.rWheel);
      clampMesh.rotation.y = -ang;
      wheelAssembly.add(clampMesh);

      const rivetTop = makeMesh(`wheel_clamp_rivet_${i + 1}`, rivetGeo, matBronze);
      rivetTop.position.set(cosA * L.rWheel, L.rimHalfW + 0.008 * L.S, sinA * L.rWheel);
      wheelAssembly.add(rivetTop);
    } else {
      const brokenFrac = 0.36 + (i % 2) * 0.22;
      const bLen = spokeLen * brokenFrac;
      const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rSpoke * 0.95, 0],
        [rSpoke * 1.16, bLen * 0.38],
        [rSpoke * 0.78, bLen * 0.82],
        [rSpoke * 0.24, bLen],
        [0, bLen]
      ], 8)));
      const bSpoke = makeMesh(`wheel_broken_spoke_${i + 1}`, bGeo, matWoodDark);
      bSpoke.position.set(cosA * rStart, 0, sinA * rStart);
      bSpoke.rotation.order = 'YXZ';
      bSpoke.rotation.y = -ang + (rand() - 0.5) * 0.08;
      bSpoke.rotation.z = -Math.PI * 0.5 + (rand() - 0.5) * 0.10;
      wheelAssembly.add(bSpoke);
      bGeo.dispose();
    }
  }
  intactSpokeGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();

  const bermGeo = makeSmoothBlob(0.26 * L.S, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.10,
    freq: 2.6,
    scaleX: 1.55,
    scaleY: 0.24,
    scaleZ: 0.95,
    seed: 19
  });
  const bermMesh = markNamedPart(makeMesh('wheel_ground_berm', bermGeo, matSoil));
  bermMesh.position.set(hasScatteredDebris ? -0.14 * L.S : 0, 0.036 * L.S, L.rOuter * 0.68);
  animGroup.add(bermMesh);
  bermGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * L.S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.0, seed: 31
  })));
  const emberAnchors = [
    [hasScatteredDebris ? -0.22 * L.S : -0.08 * L.S, 0.022 * L.S, -0.16 * L.S],
    [hasScatteredDebris ? -0.06 * L.S : 0.08 * L.S, 0.020 * L.S, -0.22 * L.S],
    [hasScatteredDebris ? -0.14 * L.S : 0.0, 0.026 * L.S, -0.08 * L.S]
  ];
  for (const [eIdx, pos] of emberAnchors.entries()) {
    const ember = makeMesh(`wheel_ember_coal_${eIdx + 1}`, emberGeo, matEmber, false);
    ember.position.set(pos[0], pos[1], pos[2]);
    ember.rotation.set(0.2 * eIdx, 1.1 * eIdx, 0.15 * eIdx);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  let debrisGroup = null;
  if (L.hasScatteredDebris) {
    debrisGroup = markNamedPart(makeGroup('scattered_debris_cluster'));
    debrisGroup.position.set(L.debrisX, 0, L.debrisZ);
    debrisGroup.rotation.y = -0.58;
    animGroup.add(debrisGroup);

    const shardArcPts = [];
    const shardTirePts = [];
    const shardStart = -0.34 * Math.PI;
    const shardEnd = 0.08 * Math.PI;
    const rShard = L.rWheel * 0.96;
    for (let i = 0; i <= 10; i++) {
      const a = shardStart + (shardEnd - shardStart) * (i / 10);
      shardArcPts.push([(Math.cos(a) - 0.85) * rShard, L.rimHalfW, Math.sin(a) * rShard]);
      shardTirePts.push([(Math.cos(a) - 0.85) * (rShard + L.rimThick * 0.5 + L.tireThick * 0.30), L.rimHalfW, Math.sin(a) * (rShard + L.rimThick * 0.5 + L.tireThick * 0.30)]);
    }
    const shardWoodGeo = makeTaperedTube(shardArcPts, L.rimThick * 0.48, 12, 8, {
      profile: 'rect',
      squareness: 0.78,
      aspect: L.rimWidth / L.rimThick,
      capEnds: true,
      normalHint: [0, 1, 0]
    });
    const shardWood = markNamedPart(makeMesh('debris_rim_shard', shardWoodGeo, matWood));
    debrisGroup.add(shardWood);
    shardWoodGeo.dispose();

    const shardTireGeo = bakeConvexEdgeHighlight(makeTaperedTube(shardTirePts, L.tireThick * 0.48, 12, 6, {
      profile: 'rect',
      squareness: 0.85,
      aspect: tireAspect,
      capEnds: true,
      normalHint: [0, 1, 0]
    }));
    const shardTire = makeMesh('debris_tire_shard', shardTireGeo, matIron);
    debrisGroup.add(shardTire);
    shardTireGeo.dispose();

    const shardSpokeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * L.S, 0.034 * L.S, 0.22 * L.S, 0.008 * L.S, 1, 2.8, 0.65)));
    const shardSpoke = makeMesh('debris_broken_spoke_stub', shardSpokeGeo, matWoodDark);
    shardSpoke.position.set(0.02 * L.S, L.rimHalfW, -0.06 * L.S);
    shardSpoke.rotation.y = 1.25;
    debrisGroup.add(shardSpoke);
    shardSpokeGeo.dispose();

    const plankGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.32 * L.S, 0.028 * L.S, 0.072 * L.S, 0.007 * L.S, 1, 2.6, 0.82)));
    for (const [pIdx, px, pz, pyaw] of [[1, -0.08 * L.S, 0.24 * L.S, 0.42], [2, 0.14 * L.S, -0.28 * L.S, -0.68]]) {
      const plank = makeMesh(`debris_wood_splinter_${pIdx}`, plankGeo, pIdx === 1 ? matWood : matWoodDark);
      plank.position.set(px, 0.015 * L.S, pz);
      plank.rotation.y = pyaw;
      debrisGroup.add(plank);
    }
    plankGeo.dispose();

    const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * L.S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 47
    })));
    for (const [cIdx, cx, cz, cScale] of [
      [1, -0.18 * L.S, -0.16 * L.S, 1.0],
      [2, 0.18 * L.S, 0.18 * L.S, 0.78],
      [3, -0.05 * L.S, 0.34 * L.S, 0.64]
    ]) {
      const cobble = makeMesh(`debris_cobble_${cIdx}`, cobbleGeo, matStone);
      cobble.scale.setScalar(cScale);
      cobble.position.set(cx, 0.032 * L.S * cScale, cz);
      cobble.rotation.y = 1.3 * cIdx;
      debrisGroup.add(cobble);
    }
    cobbleGeo.dispose();
  }

  addSocket('top_stack', wheelAssembly, [0, L.hubHalfLen + 0.044 * L.S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0.02 * L.S, L.rOuter + 0.10 * L.S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(wheelAssembly, {
    name: 'col_chariot_wheel_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (debrisGroup) {
    addAutoCollider(debrisGroup, {
      name: 'col_chariot_debris',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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