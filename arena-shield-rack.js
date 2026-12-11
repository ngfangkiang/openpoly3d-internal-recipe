// Asset: arena_shield_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// A-frame timber & forged-iron arena shield rack with hinged locking bar, heraldic shields, and optional hanging lantern.

export const meta = {
  id: 'arena_shield_rack',
  name: 'Arena Shield Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lock_bar', 'equipment_storage', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'shield', 'rack', 'armory', 'dungeon', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary shield storage bay 1 along the lower timber trough',
    slot_2: 'Primary shield storage bay 2 along the lower timber trough',
    slot_3: 'Primary shield storage bay 3 along the lower timber trough',
    slot_4: 'Primary shield storage bay 4 along the lower timber trough',
    top_stack: 'Top center of the crest beam for stacking helmets, banners, or trophies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_bronze',
      options: ['gladiator_bronze', 'iron_coliseum', 'royal_tourney']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    shieldCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideLantern: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Gladiator Bronze Rack',
      values: { colorway: 'gladiator_bronze', accentColor: '', rackWidth: 1.45, shieldCount: 3, hasSideLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Iron Twin-Bay',
      values: { colorway: 'iron_coliseum', accentColor: '', rackWidth: 1.15, shieldCount: 2, hasSideLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Tourney Quad-Rack',
      values: { colorway: 'royal_tourney', accentColor: '', rackWidth: 1.85, shieldCount: 4, hasSideLantern: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Armory Rack',
      values: { colorway: 'iron_coliseum', accentColor: '#FF9E2C', rackWidth: 1.50, shieldCount: 3, hasSideLantern: true, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Tourney Display',
      values: { colorway: 'royal_tourney', accentColor: '#00E5FF', rackWidth: 1.65, shieldCount: 4, hasSideLantern: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_training_dummy',
    'iron_brazier_stand',
    'wooden_arena_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_bronze', 'iron_coliseum', 'royal_tourney'], 'gladiator_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.15, 1.85, 1.45);
  const shieldCount = clampInt(options.shieldCount, 2, 4, 3);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, shieldCount, hasSideLantern, openAmount, nightMode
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
    gladiator_bronze: {
      wood: '#8C5B35', darkWood: '#5E3B20', leather: '#5A3720',
      iron: '#3C434E', bronze: '#D4A04A',
      shieldPrimary: '#B8393F', shieldSecondary: '#2F5FA8',
      trim: '#CFA04C', glow: '#FF9E2C', grip: '#C93B4B'
    },
    iron_coliseum: {
      wood: '#6B523E', darkWood: '#463528', leather: '#473124',
      iron: '#343B46', bronze: '#9AA6B6',
      shieldPrimary: '#4B5563', shieldSecondary: '#8B3A3A',
      trim: '#A8B4C2', glow: '#00E5FF', grip: '#D97724'
    },
    royal_tourney: {
      wood: '#96653A', darkWood: '#643E20', leather: '#633B22',
      iron: '#3E4654', bronze: '#E2B44B',
      shieldPrimary: '#2D62BD', shieldSecondary: '#C83B4B',
      trim: '#E5BC5A', glow: '#FF3B6B', grip: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const rackW = rackWidth * S;
  const rackH = 1.38 * S;
  const rackD = 0.62 * S;
  const skidH = 0.075 * S;
  const skidW = 0.088 * S;
  const postX = rackW * 0.5 - skidW * 0.5;
  const trayW = rackW - skidW * 1.45;
  const trayH = 0.085 * S;
  const trayD = 0.36 * S;
  const trayY = skidH + trayH * 0.5 - 0.010 * S;
  const trayFloorY = trayY + trayH * 0.5 - 0.042 * S;
  const topBeamY = rackH - 0.056 * S;
  const topBeamH = 0.105 * S;
  const topBeamD = 0.125 * S;
  const backRailY = rackH * 0.57;
  const backRailZ = -0.095 * S;
  const lockBarY = trayFloorY + 0.34 * S;
  const lockBarHingeZ = 0.165 * S;
  const lockArmLen = 0.115 * S;
  const innerW = rackW - skidW * 2.0 - 0.08 * S;
  const slotSpan = innerW / shieldCount;
  const rRivet = 0.011 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rackW, rackH, rackD, skidH, skidW, postX,
    trayW, trayH, trayD, trayY, trayFloorY,
    topBeamY, topBeamH, topBeamD, backRailY, backRailZ,
    lockBarY, lockBarHingeZ, lockArmLen, innerW, slotSpan,
    rRivet, smooth, shieldCount, hasSideLantern
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBronze = makeMat('mat_rack_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matShieldPrimary = makeMat('mat_shield_primary', 'primary_surface', {
    color: pal.shieldPrimary, roughness: 0.44, metalness: 0.12
  });
  const matShieldSecondary = makeMat('mat_shield_secondary', 'secondary_trim', {
    color: pal.shieldSecondary, roughness: 0.46, metalness: 0.10
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.56, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_bronze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_bronze) matByName.mat_rack_bronze.color.set(p.bronze);
    if (matByName.mat_shield_primary) matByName.mat_shield_primary.color.set(p.shieldPrimary);
    if (matByName.mat_shield_secondary) matByName.mat_shield_secondary.color.set(p.shieldSecondary);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.45);
    }
  });

  // 1. Base Skids, Iron Foot Shoes & Lower Shield Trough
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.rackD, 0.014 * S, 2, L.smooth);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH + 0.010 * S, 0.105 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`rack_skid_${sideTag}`, skidGeo, matDarkWood));
    skid.position.set(sx * L.postX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`rack_foot_shoe_${sideTag}_${endTag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.postX, (L.skidH + 0.010 * S) * 0.5, sz * (L.rackD * 0.5 - 0.048 * S));
      animGroup.add(shoe);

      const rivet = makeMesh(`rack_foot_rivet_${sideTag}_${endTag}`, rivetGeo, matBronze);
      rivet.position.set(sx * (L.postX + L.skidW * 0.5 + 0.008 * S), L.skidH * 0.65, sz * (L.rackD * 0.5 - 0.048 * S));
      animGroup.add(rivet);
    }
  }
  skidGeo.dispose();
  footShoeGeo.dispose();

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.036 * S, 0.042 * S, 0.010 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_lower_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.trayY, 0.01 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Divider pegs inside the timber trough separating each shield bay
  const divPegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, L.trayD - 0.06 * S, 0.007 * S, 1, 2.5));
  for (let i = 1; i < L.shieldCount; i++) {
    const divX = -L.innerW * 0.5 + i * L.slotSpan;
    const peg = makeMesh(`rack_trough_divider_${i}`, divPegGeo, matDarkWood);
    peg.position.set(divX, L.trayFloorY + 0.026 * S, 0.01 * S);
    animGroup.add(peg);
  }
  divPegGeo.dispose();

  // 2. A-Frame Uprights, Top Crest Beam, Backrest Rail & Rear X-Bracing
  const postBotY = L.skidH * 0.55;
  const postTopY = L.topBeamY - 0.015 * S;
  const postBotZ = L.rackD * 0.36;
  const postTopZ = 0.028 * S;
  const postDy = postTopY - postBotY;
  const postDz = postBotZ - postTopZ;
  const postLen = Math.hypot(postDy, postDz) + 0.04 * S;
  const postTilt = Math.atan2(postDz, postDy);
  const postGeo = makeRoundedBox(0.068 * S, postLen, 0.068 * S, 0.012 * S, 2, L.smooth);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.056 * S, 0.084 * S, 0.010 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const post = markNamedPart(makeMesh(`rack_post_${sideTag}_${endTag}`, postGeo, matWood));
      post.position.set(sx * L.postX, (postBotY + postTopY) * 0.5, sz * (postBotZ + postTopZ) * 0.5);
      post.rotation.x = -sz * postTilt;
      animGroup.add(post);
    }

    const sideBrace = makeStrutBetween(
      `rack_side_brace_${sideTag}`,
      [sx * L.postX, L.rackH * 0.44, postBotZ * 0.58],
      [sx * L.postX, L.rackH * 0.44, -postBotZ * 0.58],
      0.024 * S, matIron, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    sideBrace.castShadow = true;

    const apexCollar = makeMesh(`rack_apex_collar_${sideTag}`, collarGeo, matIron);
    apexCollar.position.set(sx * L.postX, L.topBeamY - 0.032 * S, 0);
    animGroup.add(apexCollar);
  }
  postGeo.dispose();
  collarGeo.dispose();

  const topBeamGeo = makeRoundedBox(L.rackW + 0.16 * S, L.topBeamH, L.topBeamD, 0.016 * S, 2, L.smooth);
  const topBeam = markNamedPart(makeMesh('rack_top_beam', topBeamGeo, matDarkWood));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.topBeamH + 0.016 * S, L.topBeamD + 0.016 * S, 0.010 * S, 1, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.022 * S], [0.022 * S, 0.048 * S], [0.030 * S, 0.068 * S], [0, 0.088 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`rack_beam_cap_${sideTag}`, capGeo, matIron);
    cap.position.set(sx * (L.rackW * 0.5 + 0.058 * S), L.topBeamY, 0);
    animGroup.add(cap);

    const finial = makeMesh(`rack_beam_finial_${sideTag}`, finialGeo, matBronze);
    finial.rotation.z = -sx * Math.PI * 0.5;
    finial.position.set(sx * (L.rackW * 0.5 + 0.080 * S), L.topBeamY, 0);
    animGroup.add(finial);
  }
  capGeo.dispose();
  finialGeo.dispose();

  // Padded Leather-Wrapped Backrest Rail & Rear X-Bracing (Back-3/4 Polish)
  const backRailGeo = makeRoundedBox(L.rackW - L.skidW * 1.1, 0.062 * S, 0.054 * S, 0.012 * S, 2, L.smooth);
  const backRail = markNamedPart(makeMesh('rack_backrest_rail', backRailGeo, matWood));
  backRail.position.set(0, L.backRailY, L.backRailZ);
  animGroup.add(backRail);
  backRailGeo.dispose();

  const padGeo = makeRoundedBox(L.innerW * 0.92, 0.070 * S, 0.024 * S, 0.008 * S, 2, 2.4);
  const backPad = makeMesh('rack_backrest_pad', padGeo, matLeather);
  backPad.position.set(0, L.backRailY, L.backRailZ + 0.024 * S);
  animGroup.add(backPad);
  padGeo.dispose();

  makeStrutBetween(
    'rack_rear_xbrace_1',
    [-L.postX + 0.02 * S, L.skidH + 0.14 * S, -L.rackD * 0.28],
    [L.postX - 0.02 * S, L.backRailY + 0.24 * S, L.backRailZ - 0.012 * S],
    0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_xbrace_2',
    [L.postX - 0.02 * S, L.skidH + 0.14 * S, -L.rackD * 0.28 - 0.024 * S],
    [-L.postX + 0.02 * S, L.backRailY + 0.24 * S, L.backRailZ - 0.036 * S],
    0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  // Top Center Arena Crest Plaque + Emissive Rune Core
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.16 * S, 0.085 * S], [0.16 * S, 0.085 * S], [0.135 * S, -0.045 * S], [0, -0.105 * S], [-0.135 * S, -0.045 * S]
  ], 0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const crestPlaque = markNamedPart(makeMesh('rack_crest_plaque', plaqueGeo, matBronze));
  crestPlaque.position.set(0, L.topBeamY + 0.015 * S, L.topBeamD * 0.5 + 0.012 * S);
  animGroup.add(crestPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BC5A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A04A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.78);
    ctx2d.moveTo(w * 0.72, h * 0.22);
    ctx2d.lineTo(w * 0.28, h * 0.78);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('rack_crest_emblem', crestPlaque, matPlaqueDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crestGem = makeMesh('rack_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false);
  crestGem.position.set(0, L.topBeamY - 0.062 * S, L.topBeamD * 0.5 + 0.036 * S);
  animGroup.add(crestGem);

  // 3. Display Shields (Alternating Round Hoplon & Heroic Heater Shields)
  const matRoundDecal = makeCanvasDecal('mat_round_shield_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#8F262B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5BC5A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F3D27A';
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.32, cy + Math.sin(a) * r * 0.32);
      ctx2d.lineTo(cx + Math.cos(a + 0.14) * r * 0.72, cy + Math.sin(a + 0.14) * r * 0.72);
      ctx2d.lineTo(cx + Math.cos(a - 0.14) * r * 0.72, cy + Math.sin(a - 0.14) * r * 0.72);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  const matHeaterDecal = makeCanvasDecal('mat_heater_shield_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3A6E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5BC5A';
    ctx2d.fillRect(w * 0.43, 0, w * 0.14, h);
    ctx2d.fillRect(0, h * 0.34, w, h * 0.14);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });

  const shieldW = Math.min(L.slotSpan * 0.82, 0.39 * S);
  const rRound = shieldW * 0.50;
  const heaterW = shieldW * 0.94;
  const heaterH = shieldW * 1.28;
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.014 * S], [0.044 * S, 0.038 * S], [0.016 * S, 0.056 * S], [0, 0.062 * S]
  ], 14));
  const gripGeo = makeRoundedBox(0.024 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const strapGeo = makeRoundedBox(0.036 * S, 0.16 * S, 0.016 * S, 0.005 * S, 1, 2.4);

  for (let i = 0; i < L.shieldCount; i++) {
    const slotNum = i + 1;
    const slotX = -L.innerW * 0.5 + (i + 0.5) * L.slotSpan;
    const isHeater = (L.shieldCount === 3 && i === 1) || (L.shieldCount === 4 && (i === 1 || i === 2)) || (L.shieldCount === 2 && i === 0);
    const shH = isHeater ? heaterH : rRound * 2.0;
    const leanRad = -0.145 + (rand() - 0.5) * 0.025;
    const yawJitter = (rand() - 0.5) * 0.05;

    const shGroup = new THREE.Group();
    shGroup.name = `shield_bay_${slotNum}`;
    shGroup.position.set(
      slotX,
      L.trayFloorY + shH * 0.5 * Math.cos(Math.abs(leanRad)) - 0.004 * S,
      0.032 * S - shH * 0.5 * Math.sin(Math.abs(leanRad))
    );
    shGroup.rotation.set(leanRad, yawJitter, 0);
    animGroup.add(shGroup);

    if (isHeater) {
      const hHalfW = heaterW * 0.5;
      const hHalfH = heaterH * 0.5;
      const bodyGeo = makeBeveledExtrude([
        [-hHalfW, hHalfH], [hHalfW, hHalfH], [hHalfW * 0.94, -hHalfH * 0.18],
        [hHalfW * 0.52, -hHalfH * 0.72], [0, -hHalfH], [-hHalfW * 0.52, -hHalfH * 0.72],
        [-hHalfW * 0.94, -hHalfH * 0.18]
      ], 0.034 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
      const bodyMesh = markNamedPart(makeMesh(`shield_heater_${slotNum}`, bodyGeo, matShieldSecondary));
      shGroup.add(bodyMesh);
      bodyGeo.dispose();

      const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hHalfW - 0.012 * S, hHalfH + 0.012 * S], [hHalfW + 0.012 * S, hHalfH + 0.012 * S],
        [hHalfW * 0.96 + 0.012 * S, -hHalfH * 0.18], [hHalfW * 0.54 + 0.012 * S, -hHalfH * 0.73],
        [0, -hHalfH - 0.014 * S], [-hHalfW * 0.54 - 0.012 * S, -hHalfH * 0.73],
        [-hHalfW * 0.96 - 0.012 * S, -hHalfH * 0.18]
      ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 }));
      const rimMesh = makeMesh(`shield_heater_rim_${slotNum}`, rimGeo, matBronze);
      rimMesh.position.z = -0.004 * S;
      shGroup.add(rimMesh);
      rimGeo.dispose();

      mountSurfaceDecal(`shield_heater_decal_${slotNum}`, bodyMesh, matHeaterDecal, [heaterW * 0.62, heaterH * 0.56], {
        face: '+z',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.0045 * S,
        parent: shGroup
      });

      const boss = makeMesh(`shield_boss_${slotNum}`, bossGeo, matBronze);
      boss.rotation.x = Math.PI * 0.5;
      boss.position.set(0, 0.03 * S, 0.018 * S);
      shGroup.add(boss);
    } else {
      const discGeo = makeLatheProfile([
        [0, -0.016 * S], [rRound * 0.94, -0.014 * S], [rRound, 0],
        [rRound * 0.96, 0.018 * S], [rRound * 0.45, 0.032 * S], [0, 0.036 * S]
      ], 20);
      discGeo.rotateX(Math.PI * 0.5);
      const discMesh = markNamedPart(makeMesh(`shield_round_${slotNum}`, discGeo, matShieldPrimary));
      shGroup.add(discMesh);
      discGeo.dispose();

      const rimTorus = makeMesh(`shield_round_rim_${slotNum}`, new THREE.TorusGeometry(rRound * 0.98, 0.015 * S, 8, 22), matBronze);
      rimTorus.position.z = 0.006 * S;
      shGroup.add(rimTorus);

      mountSurfaceDecal(`shield_round_decal_${slotNum}`, discMesh, matRoundDecal, [rRound * 1.56, rRound * 1.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: shGroup
      });

      const boss = makeMesh(`shield_boss_${slotNum}`, bossGeo, matIron);
      boss.rotation.x = Math.PI * 0.5;
      boss.position.set(0, 0, 0.030 * S);
      shGroup.add(boss);
    }

    // Back-side grip & leather forearm strap for back_34 richness
    const grip = makeMesh(`shield_back_grip_${slotNum}`, gripGeo, matDarkWood);
    grip.position.set(0.055 * S, 0, -0.024 * S);
    shGroup.add(grip);

    const strap = makeMesh(`shield_back_strap_${slotNum}`, strapGeo, matLeather);
    strap.position.set(-0.055 * S, 0, -0.022 * S);
    shGroup.add(strap);

    addSocket(`slot_${slotNum}`, animGroup, [slotX, L.trayFloorY + 0.24 * S, 0.01 * S], [0, 0, 0], {
      accepts: ['shield', 'weapon_melee']
    });
  }
  bossGeo.dispose();
  gripGeo.dispose();
  strapGeo.dispose();

  // 4. Interactive Hinged Security Locking Bar (Zeroed lever_pivot)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.056 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rack_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    knuckle.position.set(sx * L.postX, L.lockBarY, L.lockBarHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lockBarY, L.lockBarHingeZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, L.lockArmLen + 0.024 * S, 0.007 * S, 1, 2.8));
  const armX = L.postX - 0.032 * S;
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`lock_bar_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matIron);
    arm.position.set(sx * armX, 0, L.lockArmLen * 0.5);
    leverOffset.add(arm);
  }
  armGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(armX * 2.0 + 0.056 * S, 0.038 * S, 0.034 * S, 0.009 * S, 1, 2.6));
  const crossbar = markNamedPart(makeMesh('lock_crossbar', crossbarGeo, matIron));
  crossbar.position.set(0, 0, L.lockArmLen);
  leverOffset.add(crossbar);
  crossbarGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  const clasp = markNamedPart(makeMesh('lock_center_clasp', claspGeo, matBronze));
  clasp.position.set(0, 0, L.lockArmLen + 0.008 * S);
  leverOffset.add(clasp);
  claspGeo.dispose();

  const handleGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.4);
  const handle = markNamedPart(makeMesh('lock_release_handle', handleGeo, matGrip));
  handle.position.set(0, 0, L.lockArmLen + 0.062 * S);
  leverOffset.add(handle);
  handleGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lock_handle_stem_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.042 * S, 0, L.lockArmLen + 0.020 * S],
      [sx * 0.042 * S, 0, L.lockArmLen + 0.060 * S],
      0.008 * S, matBronze, { embed: 0.008 * S, radialSeg: 8, parent: leverOffset }
    );
  }

  const lockGem = makeMesh('lock_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0))), matGlow, false);
  lockGem.position.set(0, 0.004 * S, L.lockArmLen + 0.034 * S);
  leverOffset.add(lockGem);

  // 5. Optional Asymmetric Hanging Side Arena Lantern
  if (L.hasSideLantern) {
    const hookBaseX = L.rackW * 0.5 + 0.032 * S;
    const hookY = L.topBeamY - 0.012 * S;
    const hookTipX = hookBaseX + 0.165 * S;
    const hookGeo = makeTaperedTube([
      [hookBaseX - 0.02 * S, hookY, 0],
      [hookBaseX + 0.065 * S, hookY + 0.045 * S, 0],
      [hookTipX, hookY + 0.018 * S, 0],
      [hookTipX, hookY - 0.035 * S, 0]
    ], [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 14, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_hook_arm', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const chainRing = makeMesh('lantern_chain_ring', new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12), matIron);
    chainRing.position.set(hookTipX, hookY - 0.052 * S, 0);
    animGroup.add(chainRing);

    const lanTopY = hookY - 0.072 * S;
    const lanH = 0.21 * S;
    const rLantern = 0.068 * S;

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rLantern * 1.18, 0], [rLantern * 0.92, 0.032 * S], [rLantern * 0.36, 0.062 * S], [0, 0.074 * S]
    ], 8));
    const hood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
    hood.position.set(hookTipX, lanTopY - 0.064 * S, 0);
    animGroup.add(hood);
    hoodGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S], [rLantern * 0.68, -0.020 * S], [rLantern * 1.05, 0], [rLantern * 1.02, 0.022 * S], [0, 0.022 * S]
    ], 8));
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(hookTipX, lanTopY - lanH, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const glassCylGeo = new THREE.CylinderGeometry(rLantern * 0.82, rLantern * 0.72, lanH - 0.065 * S, 8, 1, false);
    const lanGlass = makeMesh('lantern_glass', glassCylGeo, matGlass, false);
    lanGlass.position.set(hookTipX, lanTopY - 0.064 * S - (lanH - 0.065 * S) * 0.5, 0);
    animGroup.add(lanGlass);
    glassCylGeo.dispose();

    const flameCore = makeMesh('lantern_flame_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGlow, false);
    flameCore.scale.set(0.85, 1.35, 0.85);
    flameCore.position.set(hookTipX, lanTopY - 0.064 * S - (lanH - 0.065 * S) * 0.5, 0);
    animGroup.add(flameCore);

    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      makeStrutBetween(
        `lantern_cage_bar_${k + 1}`,
        [hookTipX + Math.cos(a) * rLantern * 0.96, lanTopY - 0.062 * S, Math.sin(a) * rLantern * 0.96],
        [hookTipX + Math.cos(a) * rLantern * 0.88, lanTopY - lanH + 0.015 * S, Math.sin(a) * rLantern * 0.88],
        0.006 * S, matBronze, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  rivetGeo.dispose();

  // 6. Top Stack Socket & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topBeamY + L.topBeamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_shield_rack',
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