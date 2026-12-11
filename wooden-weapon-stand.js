// Asset: wooden_weapon_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wooden_weapon_stand',
  name: 'Wooden Weapon Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_rack', 'display_stand', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'weapon_rack', 'wood', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary weapon cradle notch 1 for melee weapons or tools',
    slot_2: 'Weapon cradle notch 2 for melee weapons or tools',
    slot_3: 'Weapon cradle notch 3 for melee weapons or tools',
    top_stack: 'Top center of the armory crest beam for helmets or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'armory_oak',
      options: ['armory_oak', 'dark_crypt_walnut', 'royal_gilded_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.90,
      max: 1.60,
      step: 0.05
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasDisplayWeapons: {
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
      label: 'Armory Oak Rack',
      values: { colorway: 'armory_oak', accentColor: '', rackWidth: 1.24, slotCount: 4, hasDisplayWeapons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Stand',
      values: { colorway: 'dark_crypt_walnut', accentColor: '', rackWidth: 0.90, slotCount: 3, hasDisplayWeapons: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Armory Rack',
      values: { colorway: 'royal_gilded_ash', accentColor: '', rackWidth: 1.60, slotCount: 5, hasDisplayWeapons: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Rack',
      values: { colorway: 'dark_crypt_walnut', accentColor: '#FF9E2C', rackWidth: 1.20, slotCount: 4, hasDisplayWeapons: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Five-Slot Empty Rack',
      values: { colorway: 'royal_gilded_ash', accentColor: '#00E5FF', rackWidth: 1.35, slotCount: 5, hasDisplayWeapons: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_armory_shield',
    'forged_iron_broadsword',
    'blacksmith_anvil_station',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    buildSculptedWeaponGrip, buildHeroBlade,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['armory_oak', 'dark_crypt_walnut', 'royal_gilded_ash'], 'armory_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.90, 1.60, 1.24);
  const slotCount = clampInt(options.slotCount, 3, 5, 4);
  const hasDisplayWeapons = options.hasDisplayWeapons !== undefined ? Boolean(options.hasDisplayWeapons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, slotCount, hasDisplayWeapons, nightMode, scale: scaleVal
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
    armory_oak:        { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', steel: '#B8C4D0', glow: '#FF9E2C' },
    dark_crypt_walnut: { wood: '#5C402C', woodDark: '#3D291C', iron: '#2E343D', brass: '#9EA8B5', leather: '#472E1E', steel: '#A8B6C4', glow: '#00E5FF' },
    royal_gilded_ash:  { wood: '#A97848', woodDark: '#734C29', iron: '#3E4450', brass: '#E8B84B', leather: '#6B2F2B', steel: '#CAD5E0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.armory_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.38);
  const rackW = rackWidth * S;
  const rackH = 1.18 * S;
  const footW = 0.115 * S;
  const footH = 0.088 * S;
  const footD = 0.56 * S;
  const postW = 0.092 * S;
  const postD = 0.104 * S;
  const postX = rackW * 0.5 - 0.085 * S;
  const postZ = -0.025 * S;
  const postH = rackH - footH;
  const troughW = postX * 2 - footW * 0.42;
  const troughH = 0.096 * S;
  const troughD = 0.24 * S;
  const troughY = 0.022 * S + troughH * 0.5;
  const troughZ = 0.045 * S;
  const lowerRailY = 0.43 * S;
  const lowerRailZ = 0.036 * S;
  const upperRailY = 0.87 * S;
  const upperCombZ = 0.042 * S;
  const crestBaseY = rackH - 0.065 * S;
  const crestH = 0.125 * S;
  const crestTopY = crestBaseY + crestH + 0.034 * S;
  const innerSpan = postX * 2 - postW - 0.06 * S;
  const slotPitch = innerSpan / slotCount;
  const slotZ = 0.052 * S;
  const weaponLeanRad = -0.072;

  const L = strictLayout({
    S, smooth, rackW, rackH, footW, footH, footD,
    postW, postD, postX, postZ, postH,
    troughW, troughH, troughD, troughY, troughZ,
    lowerRailY, lowerRailZ, upperRailY, upperCombZ,
    crestBaseY, crestH, crestTopY, innerSpan, slotPitch, slotZ,
    weaponLeanRad, slotCount, hasDisplayWeapons
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_weapon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_whetstone', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF3D6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.armory_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_weapon_steel) matByName.mat_weapon_steel.color.set(p.steel);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Primary Structure: Trestle Feet, Recessed Butt-Trough, Uprights & Knee Braces
  const footProfile = [
    [-L.footD * 0.5, 0],
    [L.footD * 0.5, 0],
    [L.footD * 0.46, L.footH * 0.55],
    [L.footD * 0.34, L.footH],
    [-L.footD * 0.34, L.footH],
    [-L.footD * 0.46, L.footH * 0.55]
  ];
  const footGeo = makeBeveledExtrude(footProfile, L.footW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.022 * S, L.postD, 0.014 * S, 2, L.smooth, 0.94);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.016 * S, 0.036 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.044 * S, L.postD + 0.016 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const pegBackGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.postX;

    const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWoodDark));
    foot.position.set(fx, 0, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`foot_iron_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(fx, L.footH * 0.32, sz * (L.footD * 0.41));
      animGroup.add(cap);

      makeStrutBetween(
        `knee_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [fx, L.footH * 0.72, sz * (L.footD * 0.34)],
        [fx, L.footH + 0.27 * S, L.postZ],
        [0.026 * S, 0.022 * S],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(fx, L.footH + L.postH * 0.5 - 0.014 * S, L.postZ);
    post.rotation.z = sx * (rand() - 0.5) * 0.012;
    animGroup.add(post);

    for (const [ci, cy] of [[1, L.footH + 0.032 * S], [2, L.upperRailY]]) {
      const collar = makeMesh(`post_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(fx, cy, L.postZ);
      animGroup.add(collar);

      for (const rz of [-1, 1]) {
        const rv = makeMesh(`collar_rivet_${tag}_${ci}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(fx, cy, L.postZ + rz * (L.postD * 0.5 + 0.011 * S));
        animGroup.add(rv);
      }
    }

    for (const [pi, py] of [[1, L.lowerRailY], [2, L.upperRailY]]) {
      const tenon = makeMesh(`rear_tenon_peg_${tag}_${pi}`, pegBackGeo, matWoodDark);
      tenon.position.set(fx, py, L.postZ - L.postD * 0.5 - 0.010 * S);
      animGroup.add(tenon);
    }
  }
  footGeo.dispose(); postGeo.dispose(); footCapGeo.dispose(); collarGeo.dispose(); pegBackGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.030 * S, L.troughH * 0.56, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('stand_base_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.troughY, L.troughZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const troughPadGeo = makeRoundedBox(L.troughW - 0.072 * S, 0.014 * S, L.troughD - 0.072 * S, 0.005 * S, 1, 2.5);
  const troughPad = makeMesh('trough_leather_liner', troughPadGeo, matLeather);
  troughPad.position.set(0, L.troughY - L.troughH * 0.04, L.troughZ);
  animGroup.add(troughPad);
  troughPadGeo.dispose();

  const whetGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, 2.6);
  const whetstone = makeMesh('armory_whetstone', whetGeo, matStone);
  whetstone.position.set(-L.postX + L.footW * 0.08, L.footH + 0.012 * S, L.footD * 0.28);
  whetstone.rotation.y = 0.22;
  animGroup.add(whetstone);
  whetGeo.dispose();

  // 2. Lower Retaining Bar & Upper Notched Weapon Cradle
  const lowerBarGeo = makeRoundedBox(L.postX * 2 + L.postW * 0.35, 0.064 * S, 0.046 * S, 0.010 * S, 2, L.smooth);
  const lowerBar = markNamedPart(makeMesh('lower_retaining_rail', lowerBarGeo, matWoodDark));
  lowerBar.position.set(0, L.lowerRailY, L.lowerRailZ);
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const lowerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW * 0.8, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const lowerStrap = makeMesh('lower_iron_strap', lowerStrapGeo, matIron);
  lowerStrap.position.set(0, L.lowerRailY, L.lowerRailZ + 0.025 * S);
  animGroup.add(lowerStrap);
  lowerStrapGeo.dispose();

  const upperBackGeo = makeRoundedBox(L.postX * 2 + L.postW * 0.42, 0.074 * S, 0.058 * S, 0.011 * S, 2, L.smooth);
  const upperBack = markNamedPart(makeMesh('upper_cradle_beam', upperBackGeo, matWood));
  upperBack.position.set(0, L.upperRailY, L.postZ + 0.018 * S);
  animGroup.add(upperBack);
  upperBackGeo.dispose();

  const prongW = Math.max(0.032 * S, L.slotPitch * 0.24);
  const prongGeo = makeRoundedBox(prongW, 0.062 * S, 0.088 * S, 0.010 * S, 2, L.smooth);
  const prongCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(prongW + 0.008 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const slotPadGeo = makeRoundedBox(L.slotPitch - prongW - 0.010 * S, 0.052 * S, 0.020 * S, 0.006 * S, 1, 2.5);

  const slotXs = [];
  for (let i = 0; i <= L.slotCount; i++) {
    const px = -L.innerSpan * 0.5 + i * L.slotPitch;
    const prong = makeMesh(`cradle_prong_${i + 1}`, prongGeo, matWoodDark);
    prong.position.set(px, L.upperRailY - 0.003 * S, L.upperCombZ);
    animGroup.add(prong);

    const pCap = makeMesh(`cradle_prong_cap_${i + 1}`, prongCapGeo, matBrass);
    pCap.position.set(px, L.upperRailY - 0.003 * S, L.upperCombZ + 0.038 * S);
    animGroup.add(pCap);
  }
  for (let i = 0; i < L.slotCount; i++) {
    const sx = -L.innerSpan * 0.5 + (i + 0.5) * L.slotPitch;
    slotXs.push(sx);

    const pad = makeMesh(`slot_leather_pad_${i + 1}`, slotPadGeo, matLeather);
    pad.position.set(sx, L.upperRailY - 0.004 * S, L.postZ + 0.050 * S);
    animGroup.add(pad);

    const rv = makeMesh(`lower_slot_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(sx, L.lowerRailY, L.lowerRailZ + 0.034 * S);
    animGroup.add(rv);

    addSocket(`slot_${i + 1}`, animGroup, [sx, L.upperRailY, L.slotZ], [L.weaponLeanRad, 0, 0], {
      accepts: ['weapon_melee', 'tool']
    });
  }
  prongGeo.dispose(); prongCapGeo.dispose(); slotPadGeo.dispose();

  // 3. Top Armory Crest Pediment, Drip Cap & Heraldic Decal
  const crestHalfW = L.rackW * 0.5 + 0.025 * S;
  const crestPts = [
    [-crestHalfW, 0],
    [crestHalfW, 0],
    [crestHalfW * 0.92, L.crestH * 0.68],
    [crestHalfW * 0.24, L.crestH * 0.78],
    [0, L.crestH],
    [-crestHalfW * 0.24, L.crestH * 0.78],
    [-crestHalfW * 0.92, L.crestH * 0.68]
  ];
  const crestGeo = makeBeveledExtrude(crestPts, 0.082 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const crestMesh = markNamedPart(makeMesh('armory_crest_header', crestGeo, matWood));
  crestMesh.position.set(0, L.crestBaseY, L.postZ);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const capRoofGeo = makeRoundedBox(L.rackW + 0.09 * S, 0.034 * S, 0.118 * S, 0.010 * S, 2, L.smooth);
  const capRoof = makeMesh('crest_top_cap', capRoofGeo, matWoodDark);
  capRoof.position.set(0, L.crestBaseY + L.crestH * 0.74, L.postZ);
  animGroup.add(capRoof);
  capRoofGeo.dispose();

  const crestGem = makeMesh('crest_center_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  crestGem.position.set(0, L.crestBaseY + L.crestH * 0.86, L.postZ + 0.056 * S);
  animGroup.add(crestGem);

  const matArmoryDecal = makeCanvasDecal('mat_armory_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.76);
    ctx2d.lineTo(w * 0.78, h * 0.24);
    ctx2d.moveTo(w * 0.78, h * 0.76);
    ctx2d.lineTo(w * 0.22, h * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('armory_crest_plaque', crestMesh, matArmoryDecal, [0.24 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Rear Structural X-Bracing & Forged Tie-Plate (Back 3/4 Detail)
  makeStrutBetween(
    'rear_xbrace_a',
    [-L.postX, L.footH + 0.14 * S, L.postZ - 0.044 * S],
    [L.postX, L.upperRailY - 0.06 * S, L.postZ - 0.044 * S],
    [0.020 * S, 0.020 * S],
    matWoodDark,
    { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'rear_xbrace_b',
    [L.postX, L.footH + 0.14 * S, L.postZ - 0.058 * S],
    [-L.postX, L.upperRailY - 0.06 * S, L.postZ - 0.058 * S],
    [0.020 * S, 0.020 * S],
    matWoodDark,
    { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
  );
  const tiePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.062 * S], [0.062 * S, 0], [0, -0.062 * S], [-0.062 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearCenterY = (L.footH + 0.14 * S + L.upperRailY - 0.06 * S) * 0.5;
  const rearTie = markNamedPart(makeMesh('rear_iron_tie_plate', tiePlateGeo, matIron));
  rearTie.position.set(0, rearCenterY, L.postZ - 0.068 * S);
  animGroup.add(rearTie);
  tiePlateGeo.dispose();

  for (const [rx, ry] of [[0, 0.034], [0.034, 0], [0, -0.034], [-0.034, 0]]) {
    const rrv = makeMesh(`rear_tie_rivet_${Math.round((rx + 1) * 10)}_${Math.round((ry + 1) * 10)}`, rivetGeo, matBrass);
    rrv.position.set(rx * S, rearCenterY + ry * S, L.postZ - 0.078 * S);
    animGroup.add(rrv);
  }

  // 5. Hero Asymmetry: Left Hanging Brass Lantern (+X) & Right Shield Pegs (-X)
  const hookBaseX = L.postX + L.postW * 0.42;
  const hookBaseY = L.rackH - 0.15 * S;
  const lanternX = L.postX + L.postW * 0.5 + 0.145 * S;
  const hookCurve = [
    [hookBaseX - 0.02 * S, hookBaseY, L.postZ],
    [hookBaseX + 0.07 * S, hookBaseY + 0.045 * S, L.postZ],
    [lanternX, hookBaseY + 0.032 * S, L.postZ],
    [lanternX, hookBaseY - 0.018 * S, L.postZ]
  ];
  const hookGeo = makeTaperedTube(hookCurve, [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8);
  const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternGroup = makeGroup('hanging_armory_lantern');
  lanternGroup.position.set(lanternX, hookBaseY - 0.115 * S, L.postZ);
  animGroup.add(lanternGroup);

  const ringMesh = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 12), matIron);
  ringMesh.position.set(0, 0.095 * S, 0);
  lanternGroup.add(ringMesh);

  const lanternRoofGeo = makeLatheProfile([
    [0, 0.088 * S],
    [0.022 * S, 0.078 * S],
    [0.068 * S, 0.046 * S],
    [0.074 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 8);
  const lanternRoof = markNamedPart(makeMesh('lantern_brass_roof', lanternRoofGeo, matBrass));
  lanternGroup.add(lanternRoof);
  lanternRoofGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.082 * S],
    [0.048 * S, -0.076 * S],
    [0.064 * S, -0.056 * S],
    [0.056 * S, -0.044 * S],
    [0, -0.044 * S]
  ], 8);
  const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const globeGeo = makeLatheProfile([
    [0, -0.046 * S],
    [0.044 * S, -0.042 * S],
    [0.050 * S, -0.005 * S],
    [0.044 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  const globeMesh = makeMesh('lantern_glass_globe', globeGeo, matGlass, false);
  lanternGroup.add(globeMesh);
  globeGeo.dispose();

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const flameMesh = makeMesh('lantern_flame_core', flameGeo, matGlow, false);
  flameMesh.scale.set(0.85, 1.45, 0.85);
  flameMesh.position.set(0, -0.006 * S, 0);
  lanternGroup.add(flameMesh);
  flameGeo.dispose();

  for (let c = 0; c < 4; c++) {
    const ang = (c * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang) * 0.055 * S;
    const cz = Math.sin(ang) * 0.055 * S;
    makeStrutBetween(
      `lantern_cage_bar_${c + 1}`,
      [cx, -0.054 * S, cz],
      [cx, 0.038 * S, cz],
      [0.005 * S, 0.005 * S],
      matIron,
      { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup }
    );
  }

  const pegCapGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (const [pi, py] of [[1, L.lowerRailY + 0.14 * S], [2, L.upperRailY - 0.10 * S]]) {
    const pStart = [-L.postX - L.postW * 0.42, py, L.postZ];
    const pEnd = [-L.postX - L.postW * 0.5 - 0.095 * S, py + 0.028 * S, L.postZ];
    makeStrutBetween(`side_shield_peg_${pi}`, pStart, pEnd, [0.012 * S, 0.010 * S], matIron, {
      embed: 0.018 * S, radialSeg: 6, parent: animGroup
    });
    const cap = makeMesh(`side_shield_peg_cap_${pi}`, pegCapGeo, matBrass);
    cap.position.set(pEnd[0], pEnd[1], pEnd[2]);
    animGroup.add(cap);
  }
  pegCapGeo.dispose();
  rivetGeo.dispose();

  // 6. Optional Sculpted Display Weapons Seated in Slots
  if (L.hasDisplayWeapons) {
    const restBaseY = L.troughY - L.troughH * 0.02;

    const addSword = (slotIdx, sx) => {
      const grp = markNamedPart(makeGroup(`display_broadsword_${slotIdx}`));
      grp.position.set(sx, restBaseY + 0.24 * S, L.troughZ + 0.012 * S);
      grp.rotation.set(L.weaponLeanRad, 0.06, 0);
      animGroup.add(grp);

      const grip = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass }, {
        scale: S * 0.92, length: 0.21 * S, radius: 0.018 * S, wrapStyle: 'leather_spiral', name: `sword_grip_${slotIdx}`
      });
      grp.add(grip.group);

      const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.8));
      const guard = makeMesh(`sword_guard_${slotIdx}`, guardGeo, matBrass);
      guard.position.set(0, grip.topY + 0.008 * S, 0);
      grp.add(guard);
      guardGeo.dispose();

      const blade = buildHeroBlade({ blade: matSteel, frame: matBrass, core: matIron }, {
        scale: S * 0.96, length: 0.78 * S, widthBase: 0.062 * S, widthShoulder: 0.048 * S, thickX: 0.016 * S, hasFuller: true, name: `sword_blade_${slotIdx}`
      });
      blade.group.position.set(0, grip.topY + 0.018 * S, 0);
      grp.add(blade.group);
    };

    const addSpear = (slotIdx, sx) => {
      const grp = markNamedPart(makeGroup(`display_spear_${slotIdx}`));
      grp.position.set(sx, restBaseY, L.troughZ + 0.008 * S);
      grp.rotation.set(L.weaponLeanRad, -0.05, 0);
      animGroup.add(grp);

      const shaftLen = 1.18 * S;
      makeStrutBetween(`spear_shaft_${slotIdx}`, [0, 0.01 * S, 0], [0, shaftLen, 0], [0.015 * S, 0.014 * S], matWoodDark, {
        embed: 0.01 * S, radialSeg: 8, parent: grp
      });
      const collar = makeMesh(`spear_collar_${slotIdx}`, makeLatheProfile([[0, 0], [0.022 * S, 0.008 * S], [0.020 * S, 0.06 * S], [0, 0.065 * S]], 8), matBrass);
      collar.position.set(0, shaftLen - 0.02 * S, 0);
      grp.add(collar);

      const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.042 * S, 0.075 * S], [0, 0.28 * S], [-0.042 * S, 0.075 * S]],
        0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
      ));
      const head = makeMesh(`spear_head_${slotIdx}`, headGeo, matSteel);
      head.position.set(0, shaftLen + 0.03 * S, 0);
      grp.add(head);
      headGeo.dispose();
    };

    const addBattleAxe = (slotIdx, sx) => {
      const grp = markNamedPart(makeGroup(`display_battle_axe_${slotIdx}`));
      grp.position.set(sx, restBaseY, L.troughZ + 0.010 * S);
      grp.rotation.set(L.weaponLeanRad, 0.24, 0);
      animGroup.add(grp);

      const haftLen = 1.04 * S;
      makeStrutBetween(`axe_haft_${slotIdx}`, [0, 0.01 * S, 0], [0, haftLen, 0], [0.018 * S, 0.016 * S], matWood, {
        embed: 0.01 * S, radialSeg: 8, parent: grp
      });
      const wrapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0.022 * S, 0.22 * S], [0, 0.23 * S]], 8);
      const wrap = makeMesh(`axe_grip_wrap_${slotIdx}`, wrapGeo, matLeather);
      wrap.position.set(0, 0.14 * S, 0);
      grp.add(wrap);
      wrapGeo.dispose();

      const axeHeadPts = [
        [-0.025 * S, -0.045 * S],
        [0.055 * S, -0.052 * S],
        [0.145 * S, -0.115 * S],
        [0.165 * S, 0.0],
        [0.138 * S, 0.095 * S],
        [0.048 * S, 0.048 * S],
        [-0.055 * S, 0.028 * S],
        [-0.085 * S, 0.0],
        [-0.055 * S, -0.028 * S]
      ];
      const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axeHeadPts, 0.024 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
      }));
      const axeHead = makeMesh(`axe_head_${slotIdx}`, axeGeo, matSteel);
      axeHead.position.set(0, haftLen - 0.08 * S, 0);
      grp.add(axeHead);
      axeGeo.dispose();

      const socketBand = makeMesh(`axe_collar_${slotIdx}`, makeRoundedBox(0.052 * S, 0.095 * S, 0.044 * S, 0.008 * S, 1, 2.8), matIron);
      socketBand.position.set(0, haftLen - 0.08 * S, 0);
      grp.add(socketBand);
    };

    const addFlangedMace = (slotIdx, sx) => {
      const grp = markNamedPart(makeGroup(`display_flanged_mace_${slotIdx}`));
      grp.position.set(sx, restBaseY, L.troughZ + 0.010 * S);
      grp.rotation.set(L.weaponLeanRad, 0, 0);
      animGroup.add(grp);

      const haftLen = 0.94 * S;
      makeStrutBetween(`mace_haft_${slotIdx}`, [0, 0.01 * S, 0], [0, haftLen, 0], [0.016 * S, 0.015 * S], matIron, {
        embed: 0.01 * S, radialSeg: 8, parent: grp
      });
      const coreGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.04 * S], [0.044 * S, 0.11 * S], [0.026 * S, 0.17 * S], [0, 0.21 * S]], 10);
      const core = makeMesh(`mace_head_core_${slotIdx}`, coreGeo, matIron);
      core.position.set(0, haftLen - 0.04 * S, 0);
      grp.add(core);
      coreGeo.dispose();

      const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.058 * S, 0.045 * S], [0.068 * S, 0.11 * S], [0.032 * S, 0.165 * S], [0, 0.175 * S]],
        0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
      ));
      for (let f = 0; f < 6; f++) {
        const fl = makeMesh(`mace_flange_${slotIdx}_${f + 1}`, flangeGeo, matSteel);
        fl.position.set(0, haftLen - 0.04 * S, 0);
        fl.rotation.y = (f * Math.PI * 2) / 6;
        grp.add(fl);
      }
      flangeGeo.dispose();
    };

    const builders = [addSword, addSpear, addBattleAxe, addFlangedMace, addSword];
    for (let i = 0; i < slotXs.length; i++) {
      builders[i % builders.length](i + 1, slotXs[i]);
    }
  }

  addSocket('top_stack', animGroup, [0, L.crestTopY, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'helmet']
  });

  addAutoCollider(animGroup, {
    name: 'col_weapon_stand_body',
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