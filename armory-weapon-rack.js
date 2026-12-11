// Asset: armory_weapon_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lever_pivot lock bar)
// Features: A-frame oak & forged iron rack, recessed butt trough, hinged lock bar, hanging lantern, optional 3-weapon + buckler loadout

export const meta = {
  id: 'armory_weapon_rack',
  name: 'Armory Weapon Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_storage', 'hinged_lock_bar', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'weapon_rack', 'medieval', 'prop', 'blacksmith', 'rack'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left vertical weapon slot for greatswords, spears, or halberds',
    slot_2: 'Center vertical weapon slot for longswords, spears, or staves',
    slot_3: 'Right vertical weapon slot for battleaxes, maces, or greatswords',
    top_stack: 'Top lintel crest mount for banners, trophies, or small props',
    interior_socket: 'Lower padded butt trough for whetstones, oil flasks, or ammo pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'gilded_armory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.04,
      max: 1.68,
      step: 0.08
    },
    hasDisplayedWeapons: {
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
      label: 'Royal Oak Armory Rack',
      values: { colorway: 'royal_oak', accentColor: '', rackWidth: 1.36, hasDisplayedWeapons: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crypt Rack',
      values: { colorway: 'ironbound_crypt', accentColor: '', rackWidth: 1.04, hasDisplayedWeapons: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Armory Rack',
      values: { colorway: 'gilded_armory', accentColor: '', rackWidth: 1.68, hasDisplayedWeapons: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Crypt Rack',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', rackWidth: 1.44, hasDisplayedWeapons: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlocked Empty Gilded Rack',
      values: { colorway: 'gilded_armory', accentColor: '#FF9E2C', rackWidth: 1.20, hasDisplayedWeapons: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_station',
    'medieval_wooden_shield',
    'dungeon_iron_brazier',
    'armory_armor_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'gilded_armory'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.04, 1.68, 1.36);
  const hasDisplayedWeapons = options.hasDisplayedWeapons !== undefined ? Boolean(options.hasDisplayedWeapons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasDisplayedWeapons, openAmount, nightMode, scale: scaleVal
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
    royal_oak:       { wood: '#8B5A32', darkWood: '#633E20', leather: '#5A3622', iron: '#3A414A', brass: '#D4A24C', steel: '#BCC8D4', glow: '#FF9E2C', crestBg: '#7A232D' },
    ironbound_crypt: { wood: '#574233', darkWood: '#3D2E24', leather: '#3B2C28', iron: '#2E343E', brass: '#95A2B2', steel: '#A8B5C4', glow: '#00E5FF', crestBg: '#273549' },
    gilded_armory:   { wood: '#6E3F24', darkWood: '#4B2916', leather: '#662828', iron: '#433832', brass: '#E8B84B', steel: '#CDD8E2', glow: '#FF9E2C', crestBg: '#2B4C7E' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.54 * S;
  const baseD = 0.62 * S;
  const footH = 0.078 * S;
  const footW = 0.145 * S;
  const postW = 0.095 * S;
  const postD = 0.105 * S;
  const postX = rackW * 0.5 - 0.11 * S;
  const innerSpan = postX * 2 - postW;
  const trayH = 0.135 * S;
  const trayD = 0.34 * S;
  const trayY = footH + 0.014 * S;
  const trayFloorY = trayY + trayH * 0.32;
  const midRailY = rackH * 0.60;
  const midRailH = 0.088 * S;
  const midRailD = 0.086 * S;
  const topBeamH = 0.112 * S;
  const topBeamD = 0.128 * S;
  const topBeamY = rackH - topBeamH * 0.5;
  const slotSpan = innerSpan * 0.30;
  const slotZ = 0.068 * S;
  const lockBarZ = 0.132 * S;
  const lockPivotY = midRailY + 0.004 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rackW, rackH, baseD, footH, footW, postW, postD, postX, innerSpan,
    trayH, trayD, trayY, trayFloorY, midRailY, midRailH, midRailD,
    topBeamH, topBeamD, topBeamY, slotSpan, slotZ, lockBarZ, lockPivotY, smoothVal
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.21, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_emissive) {
      matByName.mat_rack_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_rack_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_rack_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Structure: Sled Feet, Iron Toe Shoes, Uprights & A-Frame Knee Braces
  const sledGeo = makeRoundedBox(L.footW, L.footH, L.baseD, 0.015 * S, 2, L.smoothVal);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.014 * S, L.footH + 0.010 * S, 0.082 * S, 0.010 * S, 2, 2.5));
  const postGeo = makeRoundedBox(L.postW, L.rackH - L.footH - L.topBeamH * 0.5 + 0.03 * S, L.postD, 0.014 * S, 2, L.smoothVal);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.044 * S, L.postD + 0.016 * S, 0.009 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`rack_sled_foot_${tag}`, sledGeo, matDarkWood));
    sled.position.set(px, L.footH * 0.5, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`rack_foot_shoe_${tag}_${fTag}`, shoeGeo, matIron);
      shoe.position.set(px, L.footH * 0.5 + 0.005 * S, sz * (L.baseD * 0.5 - 0.046 * S));
      animGroup.add(shoe);

      const brace = makeStrutBetween(
        `rack_knee_brace_${tag}_${fTag}`,
        [px, L.footH * 0.82, sz * (L.baseD * 0.5 - 0.085 * S)],
        [px, L.rackH * 0.42, sz * (L.postD * 0.35)],
        [0.032 * S, 0.028 * S],
        matDarkWood,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      void brace;

      const rivet = makeMesh(`rack_shoe_rivet_${tag}_${fTag}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * (L.footW * 0.5 + 0.008 * S), L.footH * 0.56, sz * (L.baseD * 0.5 - 0.046 * S));
      animGroup.add(rivet);
    }

    const post = markNamedPart(makeMesh(`rack_upright_${tag}`, postGeo, matWood));
    post.position.set(px, L.footH + (L.rackH - L.footH - L.topBeamH * 0.5) * 0.5, 0);
    animGroup.add(post);

    for (const [ci, cy] of [[1, L.footH + 0.032 * S], [2, L.midRailY], [3, L.topBeamY - L.topBeamH * 0.5 - 0.024 * S]]) {
      const collar = makeMesh(`rack_post_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }
  }
  sledGeo.dispose(); shoeGeo.dispose(); postGeo.dispose(); collarGeo.dispose();

  // 2. Lower Recessed Weapon-Butt Trough + Leather Padding & Divider Ribs
  const troughGeo = makeRecessedPanel(L.innerSpan + 0.028 * S, L.trayH, L.trayD, 0.042 * S, L.trayH * 0.68, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_butt_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.trayY + L.trayH * 0.5, 0.018 * S);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const padGeo = makeRoundedBox(L.innerSpan - 0.075 * S, 0.018 * S, L.trayD - 0.095 * S, 0.006 * S, 1, 2.2);
  const padMesh = makeMesh('rack_trough_leather_pad', padGeo, matLeather);
  padMesh.position.set(0, L.trayFloorY - 0.004 * S, 0.018 * S);
  animGroup.add(padMesh);
  padGeo.dispose();

  const divGeo = makeRoundedBox(0.026 * S, L.trayH * 0.52, L.trayD - 0.088 * S, 0.006 * S, 1, 2.2);
  for (const [di, dx] of [[1, -L.slotSpan * 0.5], [2, L.slotSpan * 0.5]]) {
    const div = makeMesh(`rack_trough_divider_${di}`, divGeo, matDarkWood);
    div.position.set(dx, L.trayFloorY + L.trayH * 0.24, 0.018 * S);
    animGroup.add(div);
  }
  divGeo.dispose();

  const troughStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.04 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const troughStrapF = makeMesh('rack_trough_iron_band_f', troughStrapGeo, matIron);
  troughStrapF.position.set(0, L.trayY + L.trayH * 0.52, 0.018 * S + L.trayD * 0.5 + 0.006 * S);
  animGroup.add(troughStrapF);
  troughStrapGeo.dispose();

  // 3. Mid-Height Weapon-Rest Rail + 3 Sculpted Iron U-Cradle Yokes
  const midRailGeo = makeRoundedBox(L.innerSpan + 0.03 * S, L.midRailH, L.midRailD, 0.012 * S, 2, L.smoothVal);
  const midRail = markNamedPart(makeMesh('rack_mid_rail', midRailGeo, matWood));
  midRail.position.set(0, L.midRailY, 0);
  animGroup.add(midRail);
  midRailGeo.dispose();

  const cradleBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const cradleProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.082 * S, 0.005 * S, 1, 2.4));
  const slotXs = [-L.slotSpan, 0, L.slotSpan];

  for (let i = 0; i < slotXs.length; i++) {
    const sx = slotXs[i];
    const idx = i + 1;
    const cBack = makeMesh(`rack_cradle_plate_${idx}`, cradleBackGeo, matIron);
    cBack.position.set(sx, L.midRailY, L.midRailD * 0.5 + 0.006 * S);
    animGroup.add(cBack);

    for (const side of [-1, 1]) {
      const prong = makeMesh(`rack_cradle_prong_${idx}_${side < 0 ? 'l' : 'r'}`, cradleProngGeo, matIron);
      prong.position.set(sx + side * 0.044 * S, L.midRailY, L.midRailD * 0.5 + 0.044 * S);
      animGroup.add(prong);

      const cRivet = makeMesh(`rack_cradle_rivet_${idx}_${side < 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      cRivet.position.set(sx + side * 0.044 * S, L.midRailY + 0.022 * S, L.midRailD * 0.5 + 0.016 * S);
      animGroup.add(cRivet);
    }
  }
  cradleBackGeo.dispose(); cradleProngGeo.dispose();

  // 4. Top Lintel Crest Beam + Heraldry Plaque (Front) & Forged Plate (Back-3/4 Polish)
  const topBeamGeo = makeRoundedBox(L.rackW + 0.09 * S, L.topBeamH, L.topBeamD, 0.016 * S, 2, L.smoothVal);
  const topBeam = markNamedPart(makeMesh('rack_top_lintel', topBeamGeo, matWood));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const capFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.topBeamH + 0.018 * S, L.topBeamD + 0.018 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`rack_lintel_cap_${sx < 0 ? 'l' : 'r'}`, capFinialGeo, matBrass);
    cap.position.set(sx * (L.rackW * 0.5 + 0.026 * S), L.topBeamY, 0);
    animGroup.add(cap);
  }
  capFinialGeo.dispose();

  const crestPts = [
    [-0.105 * S, 0.085 * S], [0.105 * S, 0.085 * S],
    [0.095 * S, -0.025 * S], [0, -0.105 * S], [-0.095 * S, -0.025 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('rack_heraldry_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.topBeamY - 0.012 * S, L.topBeamD * 0.5 + 0.012 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_armory_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2F6FA';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.74);
    ctx2d.moveTo(w * 0.72, h * 0.24);
    ctx2d.lineTo(w * 0.28, h * 0.74);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARMORY', w * 0.5, h * 0.88, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('rack_crest_emblem', crestMesh, matCrestDecal, [0.135 * S, 0.135 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Diagonal X-Bracing & Central Riveted Boss (Back-3/4 Polish, Zero Z-Fighting)
  makeStrutBetween(
    'rack_rear_xbrace_1',
    [-L.postX + L.postW * 0.35, L.trayY + L.trayH * 0.75, -L.postD * 0.38],
    [L.postX - L.postW * 0.35, L.topBeamY - L.topBeamH * 0.45, -L.postD * 0.38],
    0.019 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_xbrace_2',
    [L.postX - L.postW * 0.35, L.trayY + L.trayH * 0.75, -L.postD * 0.38 - 0.022 * S],
    [-L.postX + L.postW * 0.35, L.topBeamY - L.topBeamH * 0.45, -L.postD * 0.38 - 0.022 * S],
    0.019 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  const rearBossY = (L.trayY + L.trayH * 0.75 + L.topBeamY - L.topBeamH * 0.45) * 0.5;
  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.036 * S, 0.012 * S, 2, 2.4));
  const rearBoss = makeMesh('rack_rear_center_boss', rearBossGeo, matBrass);
  rearBoss.position.set(0, rearBossY, -L.postD * 0.38 - 0.011 * S);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // 6. Interactive Hinged Security Lock Bar (lever_pivot, +Z rotation swings cleanly upward in front plane)
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.095 * S, 0.008 * S, 1, 2.4));
  const hingeBracketL = makeMesh('rack_lock_hinge_bracket_l', hingeBracketGeo, matIron);
  hingeBracketL.position.set(-L.postX, L.lockPivotY, L.postD * 0.5 + 0.042 * S);
  animGroup.add(hingeBracketL);

  const latchBracketR = makeMesh('rack_lock_latch_bracket_r', hingeBracketGeo, matIron);
  latchBracketR.position.set(L.postX, L.lockPivotY, L.postD * 0.5 + 0.042 * S);
  animGroup.add(latchBracketR);
  hingeBracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.postX, L.lockPivotY, L.lockBarZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const lockBarOffset = makeOffsetGroup(leverPivot, 'lock_bar_offset', { rot: [0, 0, openAmount * 1.32] });

  const lockBarLen = L.postX * 2 + 0.06 * S;
  const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(lockBarLen, 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.4));
  const lockBarMesh = markNamedPart(makeMesh('rack_security_lock_bar', lockBarGeo, matIron));
  lockBarMesh.position.set(L.postX, 0, 0);
  lockBarOffset.add(lockBarMesh);
  lockBarGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.044 * S, 10);
  const hingePin = makeMesh('rack_lock_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.x = Math.PI * 0.5;
  lockBarOffset.add(hingePin);
  hingePinGeo.dispose();

  const handleGripGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.2);
  const handleGrip = makeMesh('rack_lock_handle', handleGripGeo, matLeather);
  handleGrip.position.set(L.postX * 2 + 0.02 * S, 0.028 * S, 0.012 * S);
  lockBarOffset.add(handleGrip);
  handleGripGeo.dispose();

  // Padlock & Glowing Rune Affordance on Right Latch
  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.032 * S, 0.010 * S, 2, 2.4));
  const padlockMesh = markNamedPart(makeMesh('rack_rune_padlock', padlockGeo, matBrass));
  padlockMesh.position.set(L.postX, L.lockPivotY - 0.045 * S, L.lockBarZ + 0.018 * S);
  animGroup.add(padlockMesh);
  padlockGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const lockGem = makeMesh('rack_padlock_rune_gem', lockGemGeo, matGlow, false);
  lockGem.position.set(L.postX, L.lockPivotY - 0.045 * S, L.lockBarZ + 0.038 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // 7. Asymmetric Left Side Hanging Armory Lantern (Day/Night Affordance)
  const lanternX = -L.postX - L.postW * 0.5 - 0.145 * S;
  const lanternTopY = L.topBeamY - 0.02 * S;
  makeStrutBetween(
    'rack_lantern_arm_top',
    [-L.postX - L.postW * 0.35, lanternTopY, 0],
    [lanternX, lanternTopY, 0],
    0.014 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_lantern_arm_brace',
    [-L.postX - L.postW * 0.35, lanternTopY - 0.14 * S, 0],
    [lanternX + 0.045 * S, lanternTopY - 0.008 * S, 0],
    0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const lanternGroup = makeGroup('rack_armory_lantern');
  lanternGroup.position.set(lanternX, lanternTopY - 0.14 * S, 0);
  animGroup.add(lanternGroup);

  const lanternCapGeo = makeLatheProfile([
    [0, 0.135 * S], [0.022 * S, 0.125 * S], [0.072 * S, 0.088 * S], [0.078 * S, 0.072 * S], [0, 0.072 * S]
  ], 10);
  const lanternCap = makeMesh('rack_lantern_cap', lanternCapGeo, matIron);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.095 * S], [0.068 * S, -0.095 * S], [0.074 * S, -0.074 * S], [0, -0.074 * S]
  ], 10);
  const lanternBase = makeMesh('rack_lantern_base', lanternBaseGeo, matIron);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.056 * S, 0.052 * S, 0.148 * S, 10);
  const lanternGlass = makeMesh('rack_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lanternFlame = markNamedPart(makeMesh('rack_lantern_core', lanternFlameGeo, matGlow, false));
  lanternFlame.scale.set(0.85, 1.45, 0.85);
  lanternGroup.add(lanternFlame);
  lanternFlameGeo.dispose();

  for (let li = 0; li < 4; li++) {
    const ang = (li * Math.PI) * 0.5 + Math.PI * 0.25;
    const lx = Math.cos(ang) * 0.062 * S;
    const lz = Math.sin(ang) * 0.062 * S;
    makeStrutBetween(`rack_lantern_bar_${li + 1}`, [lx, -0.078 * S, lz], [lx, 0.076 * S, lz], 0.007 * S, matIron, {
      embed: 0.006 * S, radialSeg: 6, parent: lanternGroup
    });
  }

  // Right Upright Forged Shield Pegs (always present; holds buckler when hasDisplayedWeapons is true)
  const pegGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.2);
  for (const [pi, py] of [[1, L.midRailY + 0.18 * S], [2, L.midRailY - 0.16 * S]]) {
    const peg = makeMesh(`rack_shield_peg_${pi}`, pegGeo, matIron);
    peg.position.set(L.postX + L.postW * 0.5 + 0.032 * S, py, 0);
    animGroup.add(peg);
  }
  pegGeo.dispose();

  // 8. Optional Displayed Weapons Loadout (3 Sculpted Hero Weapons + Side Buckler)
  if (hasDisplayedWeapons) {
    // Slot 1 (Left): Knight's Greatsword
    const swordGroup = makeGroup('weapon_greatsword');
    swordGroup.position.set(slotXs[0], L.trayFloorY + 0.004 * S, L.slotZ);
    swordGroup.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(swordGroup);

    const gripRes = buildSculptedWeaponGrip({
      grip: matLeather, metal: matBrass, gem: matGlow
    }, { scale: S * 0.92, length: 0.30 * S, radius: 0.022 * S, wrapStyle: 'leather_spiral', name: 'greatsword_grip' });
    gripRes.group.position.set(0, -gripRes.pommelBottomY, 0);
    swordGroup.add(gripRes.group);

    const guardY = gripRes.topY - gripRes.pommelBottomY;
    const guardPts = [
      [-0.145 * S, 0.028 * S], [-0.045 * S, 0.016 * S], [0.045 * S, 0.016 * S], [0.145 * S, 0.028 * S],
      [0.132 * S, -0.022 * S], [0, -0.036 * S], [-0.132 * S, -0.022 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.038 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const guardMesh = markNamedPart(makeMesh('greatsword_crossguard', guardGeo, matBrass));
    guardMesh.position.set(0, guardY, 0);
    swordGroup.add(guardMesh);
    guardGeo.dispose();

    const bladeRes = buildHeroBlade({
      blade: matSteel, core: matIron, emissive: matGlow
    }, { scale: S, length: 1.12 * S, widthBase: 0.072 * S, widthShoulder: 0.056 * S, thickX: 0.024 * S, hasFuller: true, hasRunes: false, name: 'greatsword_blade' });
    bladeRes.group.position.set(0, guardY + 0.01 * S, 0);
    bladeRes.group.rotation.y = Math.PI * 0.5;
    swordGroup.add(bladeRes.group);

    // Slot 2 (Center): Armory Halberd / War Spear
    const spearGroup = makeGroup('weapon_halberd');
    spearGroup.position.set(slotXs[1], L.trayFloorY + 0.004 * S, L.slotZ);
    animGroup.add(spearGroup);

    const shaftH = 1.24 * S;
    const shaftGeo = makeTaperedTube([[0, 0, 0], [0, shaftH * 0.5, 0], [0, shaftH, 0]], [0.021 * S, 0.023 * S, 0.020 * S], 8, 10);
    const shaftMesh = markNamedPart(makeMesh('halberd_shaft', shaftGeo, matDarkWood));
    spearGroup.add(shaftMesh);
    shaftGeo.dispose();

    const spearWrapGeo = wrapRibbonOnSurface(0.023 * S, 0.24 * S, 0.54 * S, { turns: 6, width: 0.026 * S, thickness: 0.006 * S, profile: 'strap' });
    const spearWrap = makeMesh('halberd_grip_wrap', spearWrapGeo, matLeather);
    spearGroup.add(spearWrap);
    spearWrapGeo.dispose();

    const spearCollarGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.032 * S, 0.045 * S], [0.025 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const spearCollar = makeMesh('halberd_collar', spearCollarGeo, matBrass);
    spearCollar.position.set(0, shaftH - 0.02 * S, 0);
    spearGroup.add(spearCollar);
    spearCollarGeo.dispose();

    const spearTipGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.38 * S, 0.044 * S, 0.068 * S, 0.022 * S, 0.28));
    const spearTip = markNamedPart(makeMesh('halberd_spearhead', spearTipGeo, matSteel));
    spearTip.position.set(0, shaftH + 0.06 * S, 0);
    spearTip.rotation.y = Math.PI * 0.5;
    spearGroup.add(spearTip);
    spearTipGeo.dispose();

    const flangePts = [
      [0.015 * S, 0.095 * S], [0.135 * S, 0.135 * S], [0.155 * S, 0.0],
      [0.125 * S, -0.125 * S], [0.015 * S, -0.075 * S]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.018 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const flangeMesh = makeMesh('halberd_axe_flange', flangeGeo, matSteel);
    flangeMesh.position.set(0, shaftH + 0.04 * S, 0);
    spearGroup.add(flangeMesh);
    flangeGeo.dispose();

    // Slot 3 (Right): Double-Bit Battle Axe
    const axeGroup = makeGroup('weapon_battle_axe');
    axeGroup.position.set(slotXs[2], L.trayFloorY + 0.004 * S, L.slotZ);
    axeGroup.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(axeGroup);

    const axeHaftH = 1.28 * S;
    const axeHaftGeo = makeTaperedTube([[0, 0, 0], [0, axeHaftH * 0.5, 0], [0, axeHaftH, 0]], [0.022 * S, 0.024 * S, 0.026 * S], 8, 10);
    const axeHaft = markNamedPart(makeMesh('battle_axe_haft', axeHaftGeo, matDarkWood));
    axeGroup.add(axeHaft);
    axeHaftGeo.dispose();

    const axeWrapGeo = wrapRibbonOnSurface(0.024 * S, 0.18 * S, 0.48 * S, { turns: 5, width: 0.028 * S, thickness: 0.006 * S, profile: 'strap' });
    const axeWrap = makeMesh('battle_axe_wrap', axeWrapGeo, matLeather);
    axeGroup.add(axeWrap);
    axeWrapGeo.dispose();

    const axeHeadY = axeHaftH - 0.12 * S;
    const axeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.145 * S, 0.066 * S, 0.012 * S, 2, 2.4));
    const axeSocket = makeMesh('battle_axe_socket', axeSocketGeo, matIron);
    axeSocket.position.set(0, axeHeadY, 0);
    axeGroup.add(axeSocket);
    axeSocketGeo.dispose();

    const axeBladePts = [
      [0.022 * S, 0.055 * S], [0.165 * S, 0.135 * S], [0.195 * S, 0.0],
      [0.165 * S, -0.135 * S], [0.022 * S, -0.055 * S]
    ];
    const axeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axeBladePts, 0.022 * S, 0.007 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    for (const bs of [-1, 1]) {
      const bit = markNamedPart(makeMesh(`battle_axe_blade_${bs < 0 ? 'l' : 'r'}`, axeBladeGeo, matSteel));
      bit.position.set(0, axeHeadY, 0);
      if (bs < 0) bit.rotation.y = Math.PI;
      axeGroup.add(bit);
    }
    axeBladeGeo.dispose();

    // Asymmetric Right-Side Hung Round Buckler Shield
    const bucklerGroup = makeGroup('weapon_side_buckler');
    bucklerGroup.position.set(L.postX + L.postW * 0.5 + 0.056 * S, L.midRailY + 0.01 * S, 0);
    bucklerGroup.rotation.z = -Math.PI * 0.5;
    animGroup.add(bucklerGroup);

    const rBuckler = 0.245 * S;
    const bucklerBodyGeo = makeLatheProfile([
      [0, -0.022 * S], [rBuckler * 0.92, -0.022 * S], [rBuckler, -0.008 * S],
      [rBuckler, 0.014 * S], [rBuckler * 0.88, 0.022 * S], [0, 0.028 * S]
    ], 18);
    const bucklerBody = markNamedPart(makeMesh('side_buckler_body', bucklerBodyGeo, matWood));
    bucklerGroup.add(bucklerBody);
    bucklerBodyGeo.dispose();

    const bucklerRimGeo = new THREE.TorusGeometry(rBuckler - 0.008 * S, 0.018 * S, 8, 22);
    const bucklerRim = makeMesh('side_buckler_rim', bucklerRimGeo, matIron);
    bucklerRim.rotation.x = Math.PI * 0.5;
    bucklerRim.position.y = 0.006 * S;
    bucklerGroup.add(bucklerRim);
    bucklerRimGeo.dispose();

    const umboGeo = makeLatheProfile([
      [0, 0.020 * S], [0.068 * S, 0.020 * S], [0.056 * S, 0.048 * S], [0.022 * S, 0.068 * S], [0, 0.072 * S]
    ], 14);
    const umboMesh = makeMesh('side_buckler_boss', umboGeo, matBrass);
    bucklerGroup.add(umboMesh);
    umboGeo.dispose();

    const matBucklerDecal = makeCanvasDecal('mat_buckler_emblem_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.crestBg;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E8B84B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
        ctx2d.stroke();
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('side_buckler_emblem', bucklerBody, matBucklerDecal, [rBuckler * 1.62, rBuckler * 1.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: bucklerGroup
    });
  }
  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  for (let si = 0; si < slotXs.length; si++) {
    addSocket(`slot_${si + 1}`, animGroup, [slotXs[si], L.trayFloorY, L.slotZ], [0, 0, 0], {
      accepts: ['weapon_melee', 'weapon_ranged', 'tool']
    });
  }
  addSocket('top_stack', animGroup, [0, L.rackH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'shield', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.trayFloorY + 0.02 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_weapon_rack_body',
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