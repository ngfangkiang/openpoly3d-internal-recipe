// Asset: carved_squirrel_totem | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted woodland cedar squirrel totem with sweeping carved tail, held acorn, hanging charm lantern & offering ledge.
// Supports cedar/birch/redwood colorways, acorn crown, offering shrine, height/scale knobs, and localized night runes.

export const meta = {
  id: 'carved_squirrel_totem',
  name: 'Carved Squirrel Totem',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_waypoint', 'illuminated_shrine', 'customizable_colorway'],
  sceneTags: ['totem', 'squirrel', 'carved', 'wood', 'camping', 'outdoor', 'forest', 'shrine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown top of the totem for perching birds, spirit wisps, or small props',
    offering_ledge: 'Front timber offering shelf at the totem base for acorns, lanterns, or pickups',
    side_lantern_hook: 'Carved side branch peg for hanging camp lanterns or woodland charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_forest',
      options: ['cedar_forest', 'mossy_birch', 'redwood_spirit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.05
    },
    hasOfferingShrine: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAcornCrown: {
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
      label: 'Cedar Forest Totem',
      values: { colorway: 'cedar_forest', accentColor: '', totemHeight: 1.85, hasOfferingShrine: true, hasAcornCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trail Marker Post',
      values: { colorway: 'mossy_birch', accentColor: '', totemHeight: 1.45, hasOfferingShrine: false, hasAcornCrown: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Elder Redwood Shrine',
      values: { colorway: 'redwood_spirit', accentColor: '', totemHeight: 2.35, hasOfferingShrine: true, hasAcornCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spirit Grove Totem',
      values: { colorway: 'redwood_spirit', accentColor: '#00E5FF', totemHeight: 1.95, hasOfferingShrine: true, hasAcornCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crowned Birch Totem',
      values: { colorway: 'mossy_birch', accentColor: '#FF9E2C', totemHeight: 1.70, hasOfferingShrine: false, hasAcornCrown: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_lantern_post',
    'carved_owl_signpost',
    'wooden_trail_bench',
    'stone_campfire_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_forest', 'mossy_birch', 'redwood_spirit'], 'cedar_forest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.45, 2.35, 1.85);
  const hasOfferingShrine = options.hasOfferingShrine !== undefined ? Boolean(options.hasOfferingShrine) : true;
  const hasAcornCrown = options.hasAcornCrown !== undefined ? Boolean(options.hasAcornCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasOfferingShrine, hasAcornCrown, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_forest:   { wood: '#9C683D', light: '#D8B185', dark: '#5E3B20', stone: '#767E87', moss: '#4C8F44', brass: '#D4A24C', eye: '#1F1A17', glow: '#FF9E2C' },
    mossy_birch:    { wood: '#C4A882', light: '#EADBC5', dark: '#6B5842', stone: '#838C94', moss: '#5BA34F', brass: '#C79B4B', eye: '#24211E', glow: '#78E88A' },
    redwood_spirit: { wood: '#8A462C', light: '#CE926B', dark: '#4B2416', stone: '#68707A', moss: '#3B7A4A', brass: '#DFAB4B', eye: '#1B1615', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_forest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = totemHeight * S;
  const plinthH = 0.16 * S;
  const collarH = 0.08 * S;
  const trunkBaseY = plinthH + collarH;
  const trunkH = H * 0.44;
  const rPlinth = 0.34 * S;
  const rTrunkBase = 0.225 * S;
  const rTrunkTop = 0.185 * S;
  const squirrelBaseY = trunkBaseY + trunkH - 0.03 * S;
  const torsoH = H * 0.25;
  const rTorso = 0.195 * S;
  const headCenterY = squirrelBaseY + torsoH + 0.135 * S;
  const rHead = 0.178 * S;
  const rEye = 0.030 * S;
  const rAcorn = 0.072 * S;
  const pegY = trunkBaseY + trunkH * 0.68;
  const pegTipX = rTrunkTop + 0.19 * S;
  const rLantern = 0.052 * S;
  const ledgeY = trunkBaseY + 0.16 * S;
  const ledgeZ = rTrunkBase + 0.115 * S;
  const crownBaseY = headCenterY + rHead * 0.90;

  const L = strictLayout({
    S, H, plinthH, collarH, trunkBaseY, trunkH, rPlinth, rTrunkBase, rTrunkTop,
    squirrelBaseY, torsoH, rTorso, headCenterY, rHead, rEye, rAcorn,
    pegY, pegTipX, rLantern, ledgeY, ledgeZ, crownBaseY
  });

  const matWoodMain = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodLight = makeMat('mat_totem_wood_light', 'wood_natural', {
    color: pal.light, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_totem_bark', 'wood_natural', {
    color: pal.dark, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_totem_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEye = makeMat('mat_totem_eye', 'glass_clear', {
    color: pal.eye, roughness: 0.10, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matEyeSpec = makeMat('mat_totem_eye_spec', 'glass_clear', {
    color: '#FFF8EE', roughness: 0.08, metalness: 0.05
  });
  const matGlow = makeMat('mat_totem_rune_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_forest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_light) matByName.mat_totem_wood_light.color.set(p.light);
    if (matByName.mat_totem_bark) matByName.mat_totem_bark.color.set(p.dark);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_eye) matByName.mat_totem_eye.color.set(p.eye);
    if (matByName.mat_totem_rune_glow) {
      matByName.mat_totem_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_totem_rune_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_totem_rune_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Stone & Bark Plinth Base
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.05, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.58],
    [L.rPlinth * 0.90, L.plinthH * 0.92],
    [L.rPlinth * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunkBase * 1.18, 0],
    [L.rTrunkBase * 1.22, L.collarH * 0.45],
    [L.rTrunkBase * 1.10, L.collarH],
    [0, L.collarH]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('totem_bark_collar', collarGeo, matWoodDark));
  collarMesh.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Perimeter mossy stones around plinth
  for (const [idx, ang, dist, rad] of [
    [1, 0.72, 0.30, 0.072],
    [2, 2.38, 0.29, 0.082],
    [3, 3.85, 0.31, 0.068],
    [4, 5.45, 0.28, 0.076]
  ]) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.95, seed: idx * 17
    })));
    const rock = makeMesh(`totem_base_rock_${idx}`, rockGeo, matStone);
    rock.position.set(Math.sin(ang) * dist * S, rad * 0.48 * S, Math.cos(ang) * dist * S);
    rock.rotation.set((rand() - 0.5) * 0.14, ang + 0.4, (rand() - 0.5) * 0.14);
    animGroup.add(rock);
    rockGeo.dispose();

    const mossGeo = makeSmoothBlob(rad * 0.62 * S, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.8, scaleX: 1.15, scaleY: 0.34, scaleZ: 0.95, seed: idx * 31
    });
    const mossCap = makeMesh(`totem_base_moss_${idx}`, mossGeo, matMoss);
    mossCap.position.set(rock.position.x, rock.position.y + rad * 0.46 * S, rock.position.z);
    mossCap.rotation.y = ang;
    animGroup.add(mossCap);
    mossGeo.dispose();
  }

  // 2. Carved Wooden Totem Trunk Column
  const trunkGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunkBase, 0],
    [L.rTrunkBase * 0.97, L.trunkH * 0.20],
    [L.rTrunkBase * 0.92, L.trunkH * 0.24],
    [L.rTrunkBase * 0.96, L.trunkH * 0.28],
    [L.rTrunkTop * 1.05, L.trunkH * 0.72],
    [L.rTrunkTop * 0.94, L.trunkH * 0.76],
    [L.rTrunkTop * 1.02, L.trunkH * 0.80],
    [L.rTrunkTop, L.trunkH],
    [0, L.trunkH]
  ], 16);
  const trunkMesh = markNamedPart(makeMesh('totem_carved_trunk', trunkGeo, matWoodMain));
  trunkMesh.position.set(0, L.trunkBaseY - 0.015 * S, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  // Twin brass binding bands + chunky rivets on the trunk
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTrunkBase * 0.94, 0],
    [L.rTrunkBase * 1.02, 0.005 * S],
    [L.rTrunkBase * 1.02, 0.032 * S],
    [L.rTrunkBase * 0.94, 0.037 * S]
  ], 16));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bIdx, yFrac, rScale] of [[1, 0.22, 0.99], [2, 0.74, 0.90]]) {
    const band = makeMesh(`totem_brass_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(0, L.trunkBaseY + L.trunkH * yFrac, 0);
    band.scale.set(rScale, 1, rScale);
    animGroup.add(band);

    for (let ri = 0; ri < 6; ri++) {
      const a = (ri / 6) * Math.PI * 2 + 0.26;
      const rr = L.rTrunkBase * rScale * 1.025;
      const riv = makeMesh(`totem_band_rivet_${bIdx}_${ri}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * rr, L.trunkBaseY + L.trunkH * yFrac + 0.018 * S, Math.cos(a) * rr);
      animGroup.add(riv);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Front recessed carved rune tablet + 256px woodland crest decal
  const plaqueW = 0.22 * S;
  const plaqueH = L.trunkH * 0.42;
  const plaqueD = 0.044 * S;
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.024 * S, 0.014 * S, 0.008 * S, { face: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('totem_rune_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.trunkBaseY + L.trunkH * 0.50, L.rTrunkBase * 0.92);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_totem_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#9C683D';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    // Stylized carved acorn & pine chevron emblem
    ctx2d.fillStyle = '#E8C593';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.56, w * 0.19, h * 0.21, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, w * 0.21, Math.PI, Math.PI * 2);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.5, h * 0.16);
    ctx2d.stroke();
    // Bottom chevron runes
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    for (const cy of [0.80, 0.88]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.28, h * cy);
      ctx2d.lineTo(w * 0.50, h * (cy - 0.06));
      ctx2d.lineTo(w * 0.72, h * cy);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, roughness: 0.48, metalness: 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_front_crest', plaqueMesh, matCrestDecal, [plaqueW * 0.76, plaqueH * 0.78], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side & back carved chevron wood reliefs for 360-degree richness
  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.065 * S, -0.025 * S], [0, 0.032 * S], [0.065 * S, -0.025 * S],
    [0.048 * S, -0.042 * S], [0, 0.004 * S], [-0.048 * S, -0.042 * S]
  ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [sideName, angY] of [['l', Math.PI * 0.5], ['r', -Math.PI * 0.5], ['b', Math.PI]]) {
    for (const [ci, yFrac] of [[1, 0.39], [2, 0.52], [3, 0.64]]) {
      const chev = makeMesh(`totem_relief_${sideName}_${ci}`, chevronGeo, ci === 2 ? matWoodLight : matWoodDark);
      const rMid = L.rTrunkBase * (1 - yFrac * 0.14);
      chev.position.set(Math.sin(angY) * (rMid - 0.005 * S), L.trunkBaseY + L.trunkH * yFrac, Math.cos(angY) * (rMid - 0.005 * S));
      chev.rotation.y = angY;
      animGroup.add(chev);
    }
  }
  chevronGeo.dispose();

  // Localized glowing rune gems inset into left & right trunk flanks
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (const sx of [-1, 1]) {
    const rg = makeMesh(`totem_flank_rune_${sx > 0 ? 'l' : 'r'}`, runeGemGeo, matGlow, false);
    rg.position.set(sx * (L.rTrunkBase * 0.96), L.trunkBaseY + L.trunkH * 0.50, 0.04 * S);
    rg.scale.set(0.65, 1.35, 0.65);
    animGroup.add(rg);
  }
  runeGemGeo.dispose();

  // 3. Hero Carved Squirrel Torso, Belly, Arms & Held Acorn
  const torsoGeo = makeLatheProfile([
    [0, 0],
    [L.rTorso * 0.88, 0],
    [L.rTorso * 1.06, L.torsoH * 0.34],
    [L.rTorso * 0.98, L.torsoH * 0.68],
    [L.rTorso * 0.72, L.torsoH * 0.96],
    [0, L.torsoH]
  ], 18, [1.0, 1.0, 0.94]);
  const torsoMesh = markNamedPart(makeMesh('squirrel_torso', torsoGeo, matWoodMain));
  torsoMesh.position.set(0, L.squirrelBaseY, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const bellyGeo = makeSmoothBlob(L.rTorso * 0.74, {
    wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.56, seed: 11
  });
  const bellyMesh = makeMesh('squirrel_belly_patch', bellyGeo, matWoodLight);
  bellyMesh.position.set(0, L.squirrelBaseY + L.torsoH * 0.48, L.rTorso * 0.58);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Sculpted tucked hind haunches at base of squirrel torso
  const haunchGeo = makeSmoothBlob(0.092 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.82, scaleY: 0.76, scaleZ: 1.18, seed: 23
  });
  const footGeo = makeRoundedBox(0.064 * S, 0.042 * S, 0.095 * S, 0.016 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const haunch = makeMesh(`squirrel_haunch_${sx > 0 ? 'l' : 'r'}`, haunchGeo, matWoodMain);
    haunch.position.set(sx * (L.rTorso * 0.74), L.squirrelBaseY + 0.068 * S, 0.025 * S);
    animGroup.add(haunch);

    const foot = makeMesh(`squirrel_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matWoodLight);
    foot.position.set(sx * (L.rTorso * 0.58), L.squirrelBaseY + 0.022 * S, L.rTorso * 0.78);
    foot.rotation.y = sx * 0.22;
    animGroup.add(foot);
  }
  haunchGeo.dispose();
  footGeo.dispose();

  // Forearms wrapping forward to cradle the hero carved acorn
  const acornCenterY = L.squirrelBaseY + L.torsoH * 0.62;
  const acornCenterZ = L.rTorso * 1.12;
  const pawGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 0.92, scaleY: 0.78, scaleZ: 1.15, seed: 41
  });
  for (const sx of [-1, 1]) {
    const armGeo = makeTaperedTube([
      [sx * (L.rTorso * 0.78), L.squirrelBaseY + L.torsoH * 0.80, 0.01 * S],
      [sx * (L.rTorso * 0.95), L.squirrelBaseY + L.torsoH * 0.68, L.rTorso * 0.66],
      [sx * (L.rAcorn * 0.95), acornCenterY, acornCenterZ - 0.015 * S]
    ], [0.052 * S, 0.044 * S, 0.036 * S], 12, 10, { capEnds: true });
    const arm = makeMesh(`squirrel_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matWoodMain);
    animGroup.add(arm);
    armGeo.dispose();

    const paw = makeMesh(`squirrel_paw_${sx > 0 ? 'l' : 'r'}`, pawGeo, matWoodLight);
    paw.position.set(sx * (L.rAcorn * 0.92), acornCenterY, acornCenterZ + 0.008 * S);
    paw.rotation.y = -sx * 0.35;
    animGroup.add(paw);
  }
  pawGeo.dispose();

  // Hero Carved Acorn held in paws
  const acornNutGeo = makeLatheProfile([
    [0, -L.rAcorn * 1.25],
    [L.rAcorn * 0.32, -L.rAcorn * 1.05],
    [L.rAcorn * 0.92, -L.rAcorn * 0.30],
    [L.rAcorn * 0.96, L.rAcorn * 0.32],
    [0, L.rAcorn * 0.40]
  ], 14);
  const acornNut = markNamedPart(makeMesh('squirrel_held_acorn_nut', acornNutGeo, matWoodLight));
  acornNut.position.set(0, acornCenterY, acornCenterZ);
  acornNut.rotation.x = 0.14;
  animGroup.add(acornNut);
  acornNutGeo.dispose();

  const acornCapGeo = makeLatheProfile([
    [0, L.rAcorn * 0.12],
    [L.rAcorn * 1.08, L.rAcorn * 0.16],
    [L.rAcorn * 1.04, L.rAcorn * 0.56],
    [L.rAcorn * 0.55, L.rAcorn * 0.88],
    [0, L.rAcorn * 0.96]
  ], 14);
  const acornCap = makeMesh('squirrel_held_acorn_cap', acornCapGeo, matWoodDark);
  acornCap.position.set(0, acornCenterY, acornCenterZ);
  acornCap.rotation.x = 0.14;
  animGroup.add(acornCap);
  acornCapGeo.dispose();

  const acornRingGeo = new THREE.TorusGeometry(L.rAcorn * 0.98, 0.008 * S, 8, 16);
  const acornRing = makeMesh('squirrel_held_acorn_rune', acornRingGeo, matGlow, false);
  acornRing.position.set(0, acornCenterY + L.rAcorn * 0.18, acornCenterZ + 0.004 * S);
  acornRing.rotation.x = Math.PI * 0.5 + 0.14;
  animGroup.add(acornRing);
  acornRingGeo.dispose();

  const acornStemGeo = makeTaperedTube([
    [0, acornCenterY + L.rAcorn * 0.86, acornCenterZ + 0.012 * S],
    [0.008 * S, acornCenterY + L.rAcorn * 1.24, acornCenterZ + 0.025 * S]
  ], [0.013 * S, 0.008 * S], 6, 8, { capEnds: true });
  const acornStem = makeMesh('squirrel_held_acorn_stem', acornStemGeo, matWoodDark);
  animGroup.add(acornStem);
  acornStemGeo.dispose();

  // 4. Expressive Carved Squirrel Head, Cheeks, Snout, Buck Teeth, Eyes & Ears
  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 18, hSeg: 14, amp: 0.035, freq: 2.0, scaleX: 1.08, scaleY: 0.94, scaleZ: 1.02, seed: 53
  });
  const headMesh = markNamedPart(makeMesh('squirrel_head', headGeo, matWoodMain));
  headMesh.position.set(0, L.headCenterY, 0.012 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Puffy chubby squirrel cheeks
  const cheekGeo = makeSmoothBlob(L.rHead * 0.44, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.06, scaleY: 0.86, scaleZ: 0.95, seed: 67
  });
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`squirrel_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWoodLight);
    cheek.position.set(sx * (L.rHead * 0.62), L.headCenterY - L.rHead * 0.24, L.rHead * 0.64);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Sculpted snout + dark carved nose + cute buck teeth
  const snoutGeo = makeSmoothBlob(L.rHead * 0.34, {
    wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.12, seed: 73
  });
  const snoutMesh = makeMesh('squirrel_snout', snoutGeo, matWoodLight);
  snoutMesh.position.set(0, L.headCenterY - L.rHead * 0.14, L.rHead * 0.94);
  animGroup.add(snoutMesh);
  snoutGeo.dispose();

  const noseGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.95, seed: 79
  });
  const noseMesh = makeMesh('squirrel_nose', noseGeo, matWoodDark);
  noseMesh.position.set(0, L.headCenterY - L.rHead * 0.05, L.rHead * 1.22);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const toothGeo = makeRoundedBox(0.021 * S, 0.032 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tooth = makeMesh(`squirrel_tooth_${sx > 0 ? 'l' : 'r'}`, toothGeo, matEyeSpec);
    tooth.position.set(sx * 0.013 * S, L.headCenterY - L.rHead * 0.32, L.rHead * 1.05);
    tooth.rotation.x = 0.08;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Glossy inlaid cabochon eyes with brass bezels, catchlights & carved brows
  const eyeBallGeo = new THREE.SphereGeometry(L.rEye, 14, 12);
  const eyeSpecGeo = new THREE.SphereGeometry(L.rEye * 0.32, 8, 6);
  const eyeBezelGeo = new THREE.TorusGeometry(L.rEye * 1.06, 0.006 * S, 8, 16);
  const browGeo = makeTaperedTube([
    [-0.036 * S, 0, 0],
    [0, 0.012 * S, 0.006 * S],
    [0.036 * S, 0.004 * S, 0]
  ], [0.010 * S, 0.014 * S, 0.009 * S], 8, 8, { capEnds: true });

  for (const sx of [-1, 1]) {
    const ex = sx * (L.rHead * 0.46);
    const ey = L.headCenterY + L.rHead * 0.14;
    const ez = L.rHead * 0.84;

    const eye = makeMesh(`squirrel_eye_${sx > 0 ? 'l' : 'r'}`, eyeBallGeo, matEye);
    eye.position.set(ex, ey, ez);
    eye.scale.set(0.96, 1.08, 0.78);
    animGroup.add(eye);

    const spec = makeMesh(`squirrel_eye_spec_${sx > 0 ? 'l' : 'r'}`, eyeSpecGeo, matEyeSpec, false);
    spec.position.set(ex + sx * 0.008 * S, ey + 0.010 * S, ez + L.rEye * 0.68);
    animGroup.add(spec);

    const bezel = makeMesh(`squirrel_eye_bezel_${sx > 0 ? 'l' : 'r'}`, eyeBezelGeo, matBrass);
    bezel.position.set(ex, ey, ez - 0.003 * S);
    bezel.rotation.y = sx * 0.32;
    animGroup.add(bezel);

    const brow = makeMesh(`squirrel_brow_${sx > 0 ? 'l' : 'r'}`, browGeo, matWoodDark);
    brow.position.set(ex, ey + L.rEye * 1.38, ez + 0.006 * S);
    brow.rotation.y = sx * 0.30;
    brow.rotation.z = -sx * 0.12;
    animGroup.add(brow);
  }
  eyeBallGeo.dispose();
  eyeSpecGeo.dispose();
  eyeBezelGeo.dispose();
  browGeo.dispose();

  // Tall sculpted squirrel ears with light inner scoops & ear tufts
  const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.046 * S, 0], [0.046 * S, 0], [0.036 * S, 0.095 * S], [0, 0.145 * S], [-0.036 * S, 0.095 * S]
  ], 0.034 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const earInnerGeo = makeBeveledExtrude([
    [-0.024 * S, 0.014 * S], [0.024 * S, 0.014 * S], [0.018 * S, 0.074 * S], [0, 0.106 * S], [-0.018 * S, 0.074 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const tuftGeo = makeTaperedTube([
    [0, 0, 0], [0.006 * S, 0.042 * S, -0.008 * S]
  ], [0.014 * S, 0.004 * S], 6, 8, { capEnds: true });

  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`squirrel_ear_${sx > 0 ? 'l' : 'r'}`, earOuterGeo, matWoodMain));
    ear.position.set(sx * (L.rHead * 0.56), L.headCenterY + L.rHead * 0.66, -0.010 * S);
    ear.rotation.set(-0.08, sx * 0.18, -sx * 0.24);
    animGroup.add(ear);

    const earIn = makeMesh(`squirrel_ear_inner_${sx > 0 ? 'l' : 'r'}`, earInnerGeo, matWoodLight);
    earIn.position.set(sx * (L.rHead * 0.56), L.headCenterY + L.rHead * 0.66, 0.008 * S);
    earIn.rotation.set(-0.08, sx * 0.18, -sx * 0.24);
    animGroup.add(earIn);

    const tuft = makeMesh(`squirrel_ear_tuft_${sx > 0 ? 'l' : 'r'}`, tuftGeo, matWoodDark);
    tuft.position.set(sx * (L.rHead * 0.72), L.headCenterY + L.rHead * 1.40, -0.024 * S);
    tuft.rotation.z = -sx * 0.28;
    animGroup.add(tuft);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();
  tuftGeo.dispose();

  // 5. Sweeping Carved Bushy Squirrel Tail (Back 3/4 Showstopper!)
  const tailPts = [
    [0, L.squirrelBaseY + 0.05 * S, -L.rTorso * 0.62],
    [0, L.squirrelBaseY + L.torsoH * 0.28, -L.rTorso * 1.48],
    [0, L.squirrelBaseY + L.torsoH * 0.85, -L.rTorso * 1.78],
    [0, L.headCenterY + L.rHead * 0.25, -L.rTorso * 1.56],
    [0, L.headCenterY + L.rHead * 0.88, -L.rTorso * 1.15],
    [0, L.headCenterY + L.rHead * 0.62, -L.rTorso * 1.42]
  ];
  const tailRadii = [0.068 * S, 0.112 * S, 0.148 * S, 0.152 * S, 0.118 * S, 0.056 * S];
  const tailGeo = makeTaperedTube(tailPts, tailRadii, 22, 14, {
    profile: 'round', aspect: 1.18, normalHint: [0, 0, -1], capEnds: true
  });
  const tailMesh = markNamedPart(makeMesh('squirrel_bushy_tail', tailGeo, matWoodMain));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // Layered carved fur-curl ridge fins along the outer spine of the tail
  const curlFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.042 * S, -0.055 * S], [0.042 * S, -0.055 * S], [0.055 * S, 0.020 * S],
    [0, 0.068 * S], [-0.055 * S, 0.020 * S]
  ], 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  for (const [fi, fy, fz, rotX, matRef] of [
    [1, L.squirrelBaseY + L.torsoH * 0.56, -L.rTorso * 2.16, -0.22, matWoodDark],
    [2, L.squirrelBaseY + L.torsoH * 1.05, -L.rTorso * 2.26, 0.08, matWoodLight],
    [3, L.headCenterY + L.rHead * 0.45, -L.rTorso * 2.08, 0.42, matWoodDark]
  ]) {
    const fin = makeMesh(`squirrel_tail_curl_${fi}`, curlFinGeo, matRef);
    fin.position.set(0, fy, fz);
    fin.rotation.x = rotX;
    animGroup.add(fin);
  }
  curlFinGeo.dispose();

  // 6. Asymmetric Carved Branch Peg & Hanging Miniature Acorn Lantern (Right Flank, -X)
  const pegGeo = makeTaperedTube([
    [-L.rTrunkTop * 0.72, L.pegY - 0.025 * S, 0],
    [-L.rTrunkTop * 1.25, L.pegY + 0.010 * S, 0.012 * S],
    [-L.pegTipX, L.pegY + 0.022 * S, 0.015 * S],
    [-L.pegTipX - 0.028 * S, L.pegY + 0.056 * S, 0.015 * S]
  ], [0.034 * S, 0.026 * S, 0.020 * S, 0.012 * S], 12, 10, { capEnds: true });
  const pegMesh = markNamedPart(makeMesh('totem_branch_peg', pegGeo, matWoodDark));
  animGroup.add(pegMesh);
  pegGeo.dispose();

  const pegRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
  const pegRing = makeMesh('totem_lantern_ring', pegRingGeo, matBrass);
  pegRing.position.set(-L.pegTipX + 0.012 * S, L.pegY - 0.002 * S, 0.015 * S);
  pegRing.rotation.y = Math.PI * 0.5;
  animGroup.add(pegRing);
  pegRingGeo.dispose();

  const lanternTopY = L.pegY - 0.115 * S;
  const chainStrut = makeStrutBetween(
    'totem_lantern_chain',
    [-L.pegTipX + 0.012 * S, L.pegY - 0.018 * S, 0.015 * S],
    [-L.pegTipX + 0.012 * S, lanternTopY + 0.012 * S, 0.015 * S],
    0.006 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  chainStrut.castShadow = true;

  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.18, 0],
    [L.rLantern * 0.92, 0.038 * S],
    [L.rLantern * 0.36, 0.062 * S],
    [0, 0.068 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('totem_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(-L.pegTipX + 0.012 * S, lanternTopY - 0.048 * S, 0.015 * S);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, -0.095 * S],
    [L.rLantern * 0.55, -0.082 * S],
    [L.rLantern * 0.88, -0.038 * S],
    [L.rLantern * 0.82, 0.012 * S],
    [0, 0.018 * S]
  ], 12);
  const lanternCore = makeMesh('totem_lantern_glow_core', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(-L.pegTipX + 0.012 * S, lanternTopY - 0.056 * S, 0.015 * S);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternFinialGeo = makeLatheProfile([
    [0, -0.038 * S],
    [0.016 * S, -0.015 * S],
    [0.034 * S, 0.008 * S],
    [0, 0.012 * S]
  ], 10);
  const lanternFinial = makeMesh('totem_lantern_finial', lanternFinialGeo, matBrass);
  lanternFinial.position.set(-L.pegTipX + 0.012 * S, lanternTopY - 0.148 * S, 0.015 * S);
  animGroup.add(lanternFinial);
  lanternFinialGeo.dispose();

  // 7. Optional Structural Knob: Carved Acorn & Twin Oak-Leaf Crown
  let topStackY = L.headCenterY + L.rHead * 0.96;
  if (hasAcornCrown) {
    const circletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHead * 0.52, 0],
      [L.rHead * 0.64, 0.008 * S],
      [L.rHead * 0.62, 0.034 * S],
      [L.rHead * 0.48, 0.042 * S],
      [0, 0.042 * S]
    ], 14));
    const circlet = markNamedPart(makeMesh('totem_crown_circlet', circletGeo, matBrass));
    circlet.position.set(0, L.crownBaseY - 0.012 * S, 0.006 * S);
    animGroup.add(circlet);
    circletGeo.dispose();

    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.038 * S, 0.028 * S], [0.026 * S, 0.056 * S],
      [0.046 * S, 0.088 * S], [0, 0.132 * S],
      [-0.046 * S, 0.088 * S], [-0.026 * S, 0.056 * S], [-0.038 * S, 0.028 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const leaf = makeMesh(`totem_crown_leaf_${sx > 0 ? 'l' : 'r'}`, leafGeo, matMoss);
      leaf.position.set(sx * 0.055 * S, L.crownBaseY + 0.012 * S, 0.018 * S);
      leaf.rotation.set(0.18, sx * 0.25, -sx * 0.62);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.054 * S, 0.018 * S],
      [0.058 * S, 0.068 * S],
      [0.034 * S, 0.118 * S],
      [0.012 * S, 0.145 * S],
      [0, 0.152 * S]
    ], 14);
    const crownAcorn = markNamedPart(makeMesh('totem_crown_acorn', finialGeo, matWoodLight));
    crownAcorn.position.set(0, L.crownBaseY + 0.024 * S, 0.006 * S);
    animGroup.add(crownAcorn);
    finialGeo.dispose();

    const crownGlowRing = makeMesh('totem_crown_rune_ring', new THREE.TorusGeometry(0.056 * S, 0.008 * S, 8, 16), matGlow, false);
    crownGlowRing.position.set(0, L.crownBaseY + 0.056 * S, 0.006 * S);
    crownGlowRing.rotation.x = Math.PI * 0.5;
    animGroup.add(crownGlowRing);

    topStackY = L.crownBaseY + 0.176 * S;
  }

  // 8. Optional Structural Knob: Front Timber Offering Shrine & Bowl
  if (hasOfferingShrine) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.046 * S, 0.18 * S, 0.012 * S, 2, 2.3));
    const shelfMesh = markNamedPart(makeMesh('totem_offering_shelf', shelfGeo, matWoodDark));
    shelfMesh.position.set(0, L.ledgeY, L.ledgeZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `totem_shelf_corbel_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.105 * S, L.ledgeY - 0.115 * S, L.rTrunkBase * 0.85],
        [sx * 0.105 * S, L.ledgeY - 0.012 * S, L.ledgeZ + 0.048 * S],
        [0.022 * S, 0.018 * S], matWoodDark, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.072 * S, 0.036 * S],
      [0.064 * S, 0.042 * S],
      [0.044 * S, 0.014 * S],
      [0, 0.012 * S]
    ], 14);
    const bowlMesh = markNamedPart(makeMesh('totem_offering_bowl', bowlGeo, matStone));
    bowlMesh.position.set(-0.045 * S, L.ledgeY + 0.020 * S, L.ledgeZ + 0.008 * S);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const orbMesh = makeMesh('totem_offering_crystal', orbGeo, matGlow, false);
    orbMesh.position.set(-0.045 * S, L.ledgeY + 0.052 * S, L.ledgeZ + 0.008 * S);
    orbMesh.rotation.set(0.3, 0.6, 0.2);
    animGroup.add(orbMesh);
    orbGeo.dispose();

    const miniNutGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: 89
    });
    for (const [mi, mx, mz, rz] of [[1, 0.078, 0.012, 0.35], [2, 0.112, -0.024, -0.45]]) {
      const nut = makeMesh(`totem_offering_acorn_${mi}`, miniNutGeo, matWoodLight);
      nut.position.set(mx * S, L.ledgeY + 0.036 * S, L.ledgeZ + mz * S);
      nut.rotation.z = rz;
      animGroup.add(nut);
    }
    miniNutGeo.dispose();
  }

  // 9. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('offering_ledge', animGroup, [0, L.ledgeY + 0.024 * S, L.ledgeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('side_lantern_hook', animGroup, [-L.pegTipX, L.pegY, 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_totem_body',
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