// Asset: tribal_fish_drying_rack | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// A-frame lashed timber fish drying rack with sculpted smoked fish, tribal crest plaque,
// hanging bone-amber lantern, feather charm, stone smoking hearth, woven catch basket, and salt mortar.

export const meta = {
  id: 'tribal_fish_drying_rack',
  name: 'Tribal Fish Drying Rack',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['tribal', 'fishing', 'drying_rack', 'camp', 'cozy', 'smokehouse', 'coastal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front hearth tending space facing +Z for placing baskets or camp tools',
    top_stack: 'Center ridge pole crest mount for banners, status icons, or perched birds',
    slot_1: 'Left drying bar hook slot for hanging fish, herbs, or lanterns',
    slot_2: 'Center drying bar hook slot for hanging fish, herbs, or lanterns',
    slot_3: 'Right drying bar hook slot for hanging fish, herbs, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_coastal',
      options: ['driftwood_coastal', 'cedar_smokehouse', 'bamboo_island']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.40,
      step: 0.10
    },
    fishCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasSmokeHearth: {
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
      label: 'Coastal Drying Rack',
      values: { colorway: 'driftwood_coastal', accentColor: '', rackWidth: 1.85, fishCount: 5, hasSmokeHearth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Rack',
      values: { colorway: 'bamboo_island', accentColor: '', rackWidth: 1.40, fishCount: 3, hasSmokeHearth: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Chief Feast Smokehouse',
      values: { colorway: 'cedar_smokehouse', accentColor: '', rackWidth: 2.35, fishCount: 7, hasSmokeHearth: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ember Smoke Night',
      values: { colorway: 'cedar_smokehouse', accentColor: '#FF9E2C', rackWidth: 1.95, fishCount: 6, hasSmokeHearth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Island Sun-Dry Frame',
      values: { colorway: 'bamboo_island', accentColor: '#00E5FF', rackWidth: 2.10, fishCount: 4, hasSmokeHearth: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'woven_fish_trap_basket',
    'tribal_smoke_pit_hearth',
    'carved_wooden_fillet_table',
    'driftwood_fishing_spear_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_coastal', 'cedar_smokehouse', 'bamboo_island'], 'driftwood_coastal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.40, 2.40, 1.85);
  const fishCount = clampInt(options.fishCount, 3, 7, 5);
  const hasSmokeHearth = options.hasSmokeHearth !== undefined ? Boolean(options.hasSmokeHearth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, fishCount, hasSmokeHearth, nightMode, scale: scaleVal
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
    driftwood_coastal: {
      wood: '#9A7856', woodDark: '#6A4E34', rope: '#CBB184', stone: '#7C838B',
      fish: '#C86D4A', fishBelly: '#E8CFA6', fishFin: '#6E412F',
      feather: '#C93B4B', bone: '#EDE2CC', brass: '#D4A24C', ember: '#FF8A2B'
    },
    cedar_smokehouse: {
      wood: '#854E2C', woodDark: '#522E1A', rope: '#B89B6E', stone: '#686D75',
      fish: '#D47B3E', fishBelly: '#F0D59E', fishFin: '#5E3520',
      feather: '#E06D2F', bone: '#E6D6BC', brass: '#C9963E', ember: '#FF9E2C'
    },
    bamboo_island: {
      wood: '#B89756', woodDark: '#826733', rope: '#D6C39A', stone: '#868B82',
      fish: '#5A90A8', fishBelly: '#DFECEF', fishFin: '#355A6B',
      feather: '#2F8F83', bone: '#F2EAD9', brass: '#DEB150', ember: '#FF9436'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_coastal;
  const accentHex = resolveHex(accentColor, pal.feather);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const W = rackWidth * S;
  const halfW = W * 0.5;
  const overhangX = 0.24 * S;
  const apexY = 1.60 * S;
  const postTopY = 1.84 * S;
  const ridgeY = 1.65 * S;
  const legBaseZ = 0.48 * S;
  const rPost = 0.048 * S;
  const rRidge = 0.044 * S;
  const rBrace = 0.032 * S;
  const midRearY = 0.96 * S;
  const lowRearY = 0.36 * S;
  const sideTieY = 0.54 * S;
  const rHearth = Math.min(0.34 * S, halfW * 0.46);
  const rBasket = 0.17 * S;
  const rMortar = 0.12 * S;

  const L = strictLayout({
    S, W, halfW, overhangX, apexY, postTopY, ridgeY, legBaseZ,
    rPost, rRidge, rBrace, midRearY, lowRearY, sideTieY,
    rHearth, rBasket, rMortar, fishCount, hasSmokeHearth
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weatherVal
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: weatherVal
  });
  const matRope = makeMat('mat_rack_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherVal
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: '#3B3938', roughness: 0.92, metalness: 0.0
  });
  const matBasket = makeMat('mat_catch_basket', 'wood_natural', {
    color: '#B88B52', roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
  });
  const matFishBody = makeMat('mat_fish_body', 'organic_skin', {
    color: pal.fish, roughness: 0.42, metalness: 0.08, microKind: 'scales'
  });
  const matFishBelly = makeMat('mat_fish_belly', 'organic_skin', {
    color: pal.fishBelly, roughness: 0.48, metalness: 0.04
  });
  const matFishFin = makeMat('mat_fish_fin', 'secondary_trim', {
    color: pal.fishFin, roughness: 0.56, metalness: 0.03
  });
  const matFeather = makeMat('mat_tribal_feather', 'cloth_accent', {
    color: accentHex, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBone = makeMat('mat_tribal_bone', 'secondary_trim', {
    color: pal.bone, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
  });
  const matSalt = makeMat('mat_sea_salt', 'stone_mineral', {
    color: '#F2EFE9', roughness: 0.86, metalness: 0.0
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE5B4', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.20, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_coastal;
    const fHex = rHex(applied.accentColor, p.feather);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_rope) matByName.mat_rack_rope.color.set(p.rope);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_fish_body) matByName.mat_fish_body.color.set(p.fish);
    if (matByName.mat_fish_belly) matByName.mat_fish_belly.color.set(p.fishBelly);
    if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.fishFin);
    if (matByName.mat_tribal_feather) matByName.mat_tribal_feather.color.set(fHex);
    if (matByName.mat_tribal_bone) matByName.mat_tribal_bone.color.set(p.bone);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.45);
    }
  });

  const evalLegZ = (y, sideSignZ) => sideSignZ * L.legBaseZ * (1 - y / L.apexY);

  const addLashingWrap = (name, center, radius, mat, axis = 'x', parent = animGroup) => {
    const g = makeGroup(name);
    g.position.set(center[0], center[1], center[2]);
    const coils = 3;
    for (let i = 0; i < coils; i++) {
      const off = (i - 1) * (0.016 * L.S);
      const tGeo = new THREE.TorusGeometry(radius, 0.011 * L.S, 6, 12);
      const coil = makeMesh(`${name}_c${i + 1}`, tGeo, mat);
      if (axis === 'x') {
        coil.rotation.y = Math.PI / 2;
        coil.position.x = off;
      } else if (axis === 'y') {
        coil.rotation.x = Math.PI / 2;
        coil.position.y = off;
      } else {
        coil.position.z = off;
      }
      coil.rotation.z += (i - 1) * 0.14;
      g.add(coil);
      tGeo.dispose();
    }
    parent.add(g);
    return g;
  };

  // ---- 1. Primary A-Frame Timber Posts & Base Collar Stones ----
  const frameGroup = markNamedPart(makeGroup('rack_aframe_structure'));
  animGroup.add(frameGroup);

  for (const [si, sx] of [[-1, -1], [1, 1]].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const xBase = sx * L.halfW;

    for (const [zi, sz] of [[0, 1], [1, -1]]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const zBot = sz * L.legBaseZ;
      const zTop = -sz * 0.075 * L.S;
      const xWobble = (rand() - 0.5) * 0.018 * L.S;
      const pts = [
        [xBase, 0.0, zBot],
        [xBase + xWobble, L.apexY * 0.50, zBot * 0.50 + sz * 0.018 * L.S],
        [xBase - xWobble * 0.5, L.apexY, 0.0],
        [xBase + sx * 0.02 * L.S, L.postTopY, zTop]
      ];
      const legGeo = makeTaperedTube(pts, [L.rPost * 1.12, L.rPost * 0.98, L.rPost * 0.88, L.rPost * 0.68], 10, 8, { capEnds: true });
      const legMesh = markNamedPart(makeMesh(`rack_leg_${sideTag}_${zTag}`, legGeo, matWood));
      frameGroup.add(legMesh);
      legGeo.dispose();

      // River-stone base wedge collar planting each leg firmly at y = 0
      const collarGeo = makeSmoothBlob(0.085 * L.S, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.10, seed: 11 + si * 7 + zi * 3
      });
      const collar = makeMesh(`rack_foot_stone_${sideTag}_${zTag}`, collarGeo, matStone);
      collar.position.set(xBase, 0.042 * L.S, zBot);
      frameGroup.add(collar);
      collarGeo.dispose();
    }

    // Side A-frame horizontal tie-bar connecting front and rear legs
    const tieZFront = evalLegZ(L.sideTieY, 1);
    const tieZRear = evalLegZ(L.sideTieY, -1);
    makeStrutBetween(
      `rack_side_tie_${sideTag}`,
      [xBase, L.sideTieY, tieZRear - 0.05 * L.S],
      [xBase, L.sideTieY, tieZFront + 0.05 * L.S],
      [L.rBrace * 0.95, L.rBrace * 0.88],
      matWoodDark,
      { embed: 0.01 * L.S, radialSeg: 8, parent: frameGroup }
    );
    addLashingWrap(`lash_side_f_${sideTag}`, [xBase, L.sideTieY, tieZFront], L.rPost * 1.18, matRope, 'y', frameGroup);
    addLashingWrap(`lash_side_b_${sideTag}`, [xBase, L.sideTieY, tieZRear], L.rPost * 1.18, matRope, 'y', frameGroup);

    // Apex lashing binding A-frame cross & ridge pole
    addLashingWrap(`lash_apex_${sideTag}`, [xBase, L.apexY + 0.02 * L.S, 0], L.rPost * 1.65, matRope, 'z', frameGroup);
  }

  // ---- 2. Main Ridge Pole, Mid Drying Crossbar & Rear Lower Brace ----
  const ridgePts = [
    [-(L.halfW + L.overhangX), L.ridgeY - 0.015 * L.S, 0],
    [-L.halfW * 0.45, L.ridgeY + 0.008 * L.S, 0.006 * L.S],
    [0, L.ridgeY + 0.014 * L.S, 0],
    [L.halfW * 0.45, L.ridgeY + 0.006 * L.S, -0.006 * L.S],
    [L.halfW + L.overhangX, L.ridgeY - 0.015 * L.S, 0]
  ];
  const ridgeGeo = makeTaperedTube(ridgePts, [L.rRidge * 0.78, L.rRidge * 1.04, L.rRidge * 1.08, L.rRidge * 1.04, L.rRidge * 0.78], 14, 10, { capEnds: true });
  const ridgeMesh = markNamedPart(makeMesh('rack_ridge_pole', ridgeGeo, matWood));
  frameGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  // Tribal painted collar bands near ridge pole overhangs
  const bandGeo = new THREE.CylinderGeometry(L.rRidge * 1.10, L.rRidge * 1.10, 0.055 * L.S, 10);
  for (const [bi, bx] of [[1, -(L.halfW + 0.10 * L.S)], [2, L.halfW + 0.10 * L.S]]) {
    const band = makeMesh(`rack_ridge_band_${bi}`, bandGeo, matFeather);
    band.rotation.z = Math.PI / 2;
    band.position.set(bx, L.ridgeY - 0.004 * L.S, 0);
    frameGroup.add(band);
  }
  bandGeo.dispose();

  // Mid rear drying crossbar (gives staggered depth for fish & herbs)
  const midRearZ = evalLegZ(L.midRearY, -1);
  makeStrutBetween(
    'rack_mid_rear_bar',
    [-(L.halfW + 0.09 * L.S), L.midRearY, midRearZ],
    [L.halfW + 0.09 * L.S, L.midRearY, midRearZ],
    [L.rBrace, L.rBrace],
    matWoodDark,
    { embed: 0.01 * L.S, radialSeg: 8, parent: frameGroup }
  );
  addLashingWrap('lash_mid_l', [-L.halfW, L.midRearY, midRearZ], L.rPost * 1.25, matRope, 'z', frameGroup);
  addLashingWrap('lash_mid_r', [L.halfW, L.midRearY, midRearZ], L.rPost * 1.25, matRope, 'z', frameGroup);

  // Lower rear stabilizing brace (back_34 detail & rigidity)
  const lowRearZ = evalLegZ(L.lowRearY, -1);
  makeStrutBetween(
    'rack_low_rear_brace',
    [-(L.halfW + 0.06 * L.S), L.lowRearY, lowRearZ],
    [L.halfW + 0.06 * L.S, L.lowRearY, lowRearZ],
    [L.rBrace * 0.92, L.rBrace * 0.92],
    matWoodDark,
    { embed: 0.01 * L.S, radialSeg: 8, parent: frameGroup }
  );

  // ---- 3. Carved Tribal Totem Crest Plaque with Canvas Decal ----
  const plaqueW = 0.36 * L.S;
  const plaqueH = 0.20 * L.S;
  const plaqueD = 0.036 * L.S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.012 * L.S, 2, smoothVal, 0.92));
  const plaqueMesh = markNamedPart(makeMesh('tribal_crest_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.ridgeY + plaqueH * 0.42, L.rRidge + plaqueD * 0.32);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_tribal_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8CFA6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    // Tribal wave bands
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    for (let x = 28; x <= w - 28; x += 24) {
      ctx2d.arc(x + 12, h - 42, 12, Math.PI, 0, false);
    }
    ctx2d.stroke();
    // Stylized fish totem center icon
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.46, h * 0.44, 64, 28, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.46 + 52, h * 0.44);
    ctx2d.lineTo(w * 0.46 + 96, h * 0.44 - 28);
    ctx2d.lineTo(w * 0.46 + 86, h * 0.44);
    ctx2d.lineTo(w * 0.46 + 96, h * 0.44 + 28);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#4B2E1B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.46 - 32, h * 0.44 - 5, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('tribal_crest_decal_front', plaqueMesh, matCrestDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // ---- 4. Sculpted Hanging Dried Fish ----
  const buildHangingFish = (idx, hangX, hangY, hangZ, cordLen, fishLen, yawRad) => {
    const fGroup = makeGroup(`dried_fish_${idx}`);
    fGroup.position.set(hangX, hangY, hangZ);

    // Rope hanger loop & cord down to fish tail
    const loopGeo = new THREE.TorusGeometry(L.rRidge * 1.15, 0.007 * L.S, 6, 12);
    const loop = makeMesh(`fish_loop_${idx}`, loopGeo, matRope);
    loop.rotation.y = Math.PI / 2;
    fGroup.add(loop);
    loopGeo.dispose();

    makeStrutBetween(
      `fish_cord_${idx}`,
      [0, -L.rRidge * 0.8, 0],
      [0, -cordLen - 0.02 * L.S, 0],
      0.006 * L.S,
      matRope,
      { embed: 0.006 * L.S, radialSeg: 6, parent: fGroup }
    );

    const bodyHost = makeGroup(`fish_body_host_${idx}`);
    bodyHost.position.set(0, -cordLen, 0);
    bodyHost.rotation.y = yawRad;
    bodyHost.rotation.z = (rand() - 0.5) * 0.09;
    fGroup.add(bodyHost);

    // Sculpted vertical fish torso hanging tail-up (y=0 at tail peduncle, y=-fishLen at snout)
    const fishPath = [
      [0, 0.0, 0],
      [0, -fishLen * 0.22, 0],
      [0, -fishLen * 0.52, 0],
      [0, -fishLen * 0.80, 0],
      [0, -fishLen, 0]
    ];
    const fishStations = [
      { t: 0.0, profile: 'circle', scaleX: 0.018 * L.S, scaleY: 0.012 * L.S },
      { t: 0.22, profile: 'circle', scaleX: 0.056 * L.S, scaleY: 0.026 * L.S },
      { t: 0.52, profile: 'circle', scaleX: 0.076 * L.S, scaleY: 0.032 * L.S },
      { t: 0.80, profile: 'circle', scaleX: 0.058 * L.S, scaleY: 0.028 * L.S },
      { t: 1.0, profile: 'circle', scaleX: 0.014 * L.S, scaleY: 0.012 * L.S }
    ];
    const bodyGeo = makeLoftSurface(fishPath, fishStations, {
      tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    });
    const bodyMesh = makeMesh(`fish_torso_${idx}`, bodyGeo, idx % 2 === 0 ? matFishBody : matFishBelly);
    bodyHost.add(bodyMesh);
    bodyGeo.dispose();

    // Forked caudal tail fin at top (y >= 0)
    const tailPts = [
      [0, -0.01 * L.S],
      [0.062 * L.S, 0.078 * L.S],
      [0.014 * L.S, 0.042 * L.S],
      [-0.014 * L.S, 0.042 * L.S],
      [-0.062 * L.S, 0.078 * L.S]
    ];
    const tailGeo = makeBeveledExtrude(tailPts, 0.012 * L.S, 0.003 * L.S, { axis: 'z', bevelSegments: 1 });
    const tailMesh = makeMesh(`fish_tail_${idx}`, tailGeo, matFishFin);
    tailMesh.position.set(0, 0.005 * L.S, 0);
    bodyHost.add(tailMesh);
    tailGeo.dispose();

    // Dorsal ridge fin along +X edge
    const dorsalPts = [
      [0.045 * L.S, -fishLen * 0.28],
      [0.105 * L.S, -fishLen * 0.44],
      [0.088 * L.S, -fishLen * 0.64],
      [0.045 * L.S, -fishLen * 0.68]
    ];
    const dorsalGeo = makeBeveledExtrude(dorsalPts, 0.010 * L.S, 0.0025 * L.S, { axis: 'z', bevelSegments: 1 });
    const dorsalMesh = makeMesh(`fish_dorsal_${idx}`, dorsalGeo, matFishFin);
    bodyHost.add(dorsalMesh);
    dorsalGeo.dispose();

    // Gill collar band & brass hook ring
    const gillGeo = new THREE.TorusGeometry(0.042 * L.S, 0.006 * L.S, 6, 10);
    const gill = makeMesh(`fish_gill_${idx}`, gillGeo, matWoodDark);
    gill.rotation.x = Math.PI / 2;
    gill.scale.set(1.2, 0.55, 1.0);
    gill.position.set(0, -fishLen * 0.74, 0);
    bodyHost.add(gill);
    gillGeo.dispose();

    animGroup.add(fGroup);
    return fGroup;
  };

  const innerSpan = Math.max(0.38 * L.S, L.halfW - 0.18 * L.S);
  for (let i = 0; i < L.fishCount; i++) {
    const u = L.fishCount === 1 ? 0.5 : i / (L.fishCount - 1);
    const fx = -innerSpan + u * (innerSpan * 2);
    const isAlt = i % 2 === 1;
    const cordLen = (isAlt ? 0.28 : 0.18) * L.S;
    const fishLen = (0.36 + (i % 3) * 0.045) * L.S;
    const yaw = ((i % 2 === 0 ? 1 : -1) * 0.34) + (rand() - 0.5) * 0.18;
    buildHangingFish(i + 1, fx, L.ridgeY, 0, cordLen, fishLen, yaw);
  }

  // ---- 5. Asymmetric Hanging Bone-Amber Lantern (Left Overhang) ----
  const lanternX = -(L.halfW + L.overhangX * 0.74);
  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [lanternX, L.ridgeY - 0.01 * L.S, 0], {
    role: 'hanging_lantern',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.48 }
  }));

  makeStrutBetween('lantern_cord', [0, 0, 0], [0, -0.22 * L.S, 0], 0.007 * L.S, matRope, { embed: 0.008 * L.S, radialSeg: 6, parent: lanternPivot });
  const rLantern = 0.088 * L.S;
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.075 * L.S], [0.025 * L.S, 0.068 * L.S], [rLantern * 1.18, 0.015 * L.S], [rLantern * 1.15, 0], [0, 0]
  ], 10));
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(0, -0.22 * L.S, 0);
  lanternPivot.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [rLantern * 0.78, 0.01 * L.S], [rLantern * 0.92, 0.09 * L.S], [rLantern * 0.76, 0.17 * L.S], [0, 0.17 * L.S]
  ], 10);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(0, -0.39 * L.S, 0);
  lanternPivot.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.S, 0));
  const lanternCore = markNamedPart(makeMesh('lantern_ember_core', lanternCoreGeo, matEmber, false));
  lanternCore.position.set(0, -0.31 * L.S, 0);
  lanternPivot.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rLantern * 0.85, 0.008 * L.S], [rLantern * 0.96, 0.032 * L.S], [0, 0.032 * L.S]
  ], 10));
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(0, -0.42 * L.S, 0);
  lanternPivot.add(lanternBase);
  lanternBaseGeo.dispose();

  // ---- 6. Asymmetric Tribal Feather & Shell Charm (Right Overhang) ----
  const charmX = L.halfW + L.overhangX * 0.72;
  const charmPivot = markNamedPart(mountPivotAtLocal('charm_pivot', animGroup, [charmX, L.ridgeY - 0.01 * L.S, 0], {
    role: 'hanging_charm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 5.0, swayHz: 0.62 }
  }));

  makeStrutBetween('charm_cord', [0, 0, 0], [0, -0.18 * L.S, 0], 0.006 * L.S, matRope, { embed: 0.008 * L.S, radialSeg: 6, parent: charmPivot });
  const charmRingGeo = new THREE.TorusGeometry(0.055 * L.S, 0.010 * L.S, 6, 12);
  const charmRing = makeMesh('charm_bone_ring', charmRingGeo, matBone);
  charmRing.position.set(0, -0.23 * L.S, 0);
  charmPivot.add(charmRing);
  charmRingGeo.dispose();

  const featherPts = [
    [0, 0], [0.024 * L.S, -0.05 * L.S], [0.020 * L.S, -0.14 * L.S], [0, -0.19 * L.S],
    [-0.020 * L.S, -0.14 * L.S], [-0.024 * L.S, -0.05 * L.S]
  ];
  const featherGeo = makeBeveledExtrude(featherPts, 0.008 * L.S, 0.002 * L.S, { axis: 'z', bevelSegments: 1 });
  for (const [fi, fx, fy, rotZ] of [[1, -0.042, -0.27, 0.24], [2, 0, -0.285, 0], [3, 0.042, -0.27, -0.24]]) {
    const feather = makeMesh(`charm_feather_${fi}`, featherGeo, fi === 2 ? matBone : matFeather);
    feather.position.set(fx * L.S, fy * L.S, 0);
    feather.rotation.z = rotZ;
    charmPivot.add(feather);
  }
  featherGeo.dispose();

  // ---- 7. Back-3/4 Detail: Carved Fillet Board Leaned on Rear Brace ----
  const boardW = 0.24 * L.S;
  const boardH = 0.44 * L.S;
  const boardD = 0.028 * L.S;
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.008 * L.S, 1, smoothVal));
  const filletBoard = markNamedPart(makeMesh('fillet_cutting_board', boardGeo, matWood));
  const boardTilt = 0.24;
  filletBoard.position.set(L.halfW * 0.48, (boardH * 0.5) * Math.cos(boardTilt), lowRearZ - 0.075 * L.S);
  filletBoard.rotation.x = -boardTilt;
  animGroup.add(filletBoard);
  boardGeo.dispose();

  // ---- 8. Optional Stone Smoking Hearth, Woven Catch Basket & Salt Mortar ----
  const propsGroup = markNamedPart(makeGroup('camp_ground_props'));
  animGroup.add(propsGroup);

  if (L.hasSmokeHearth) {
    const hearthGroup = markNamedPart(makeGroup('stone_smoking_hearth'));
    propsGroup.add(hearthGroup);

    // Ash mound bed at center
    const ashGeo = makeSmoothBlob(L.rHearth * 0.78, {
      wSeg: 10, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 29
    });
    const ashBed = makeMesh('hearth_ash_bed', ashGeo, matAsh);
    ashBed.position.set(0, 0.036 * L.S, 0);
    hearthGroup.add(ashBed);
    ashGeo.dispose();

    // Ring of 9 river stones planted cleanly on y = 0
    const stoneCount = 9;
    for (let i = 0; i < stoneCount; i++) {
      const ang = (i / stoneCount) * Math.PI * 2 + 0.18;
      const sx = Math.cos(ang) * L.rHearth;
      const sz = Math.sin(ang) * L.rHearth;
      const rStone = (0.075 + (i % 3) * 0.012) * L.S;
      const stGeo = makeSmoothBlob(rStone, {
        wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.8, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.05, seed: 40 + i * 5
      });
      const stMesh = makeMesh(`hearth_stone_${i + 1}`, stGeo, matStone);
      stMesh.position.set(sx, rStone * 0.56, sz);
      stMesh.rotation.y = ang + (rand() - 0.5) * 0.4;
      hearthGroup.add(stMesh);
      stGeo.dispose();
    }

    // 3 crossed charred firewood logs
    for (let li = 0; li < 3; li++) {
      const a = (li / 3) * Math.PI * 2 + 0.35;
      const logLen = L.rHearth * 0.64;
      makeStrutBetween(
        `hearth_log_${li + 1}`,
        [Math.cos(a) * logLen, 0.055 * L.S, Math.sin(a) * logLen],
        [-Math.cos(a) * logLen * 0.45, 0.14 * L.S, -Math.sin(a) * logLen * 0.45],
        [0.034 * L.S, 0.026 * L.S],
        matWoodDark,
        { embed: 0.005 * L.S, radialSeg: 7, parent: hearthGroup }
      );
    }

    // Glowing charcoal ember chunks
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * L.S, 0)));
    const emberOffsets = [
      [0.0, 0.09, 0.0], [0.08, 0.075, 0.05], [-0.07, 0.08, 0.06],
      [0.05, 0.07, -0.07], [-0.08, 0.072, -0.05], [0.02, 0.11, 0.02]
    ];
    for (const [ei, [ex, ey, ez]] of emberOffsets.entries()) {
      const em = makeMesh(`hearth_ember_${ei + 1}`, emberGeo, matEmber, false);
      em.position.set(ex * L.S, ey * L.S, ez * L.S);
      em.rotation.set(ei * 0.6, ei * 0.9, ei * 0.4);
      hearthGroup.add(em);
    }
    emberGeo.dispose();

    // Woven Catch Basket positioned outside right A-frame with sum-of-radii clearance
    const basketX = L.halfW + 0.22 * L.S;
    const basketZ = 0.14 * L.S;
    const basketH = 0.28 * L.S;
    const basketGeo = makeLatheProfile([
      [0, 0], [L.rBasket * 0.72, 0], [L.rBasket * 0.96, basketH * 0.55],
      [L.rBasket, basketH], [L.rBasket * 0.86, basketH],
      [L.rBasket * 0.78, basketH * 0.22], [0, basketH * 0.22]
    ], 14);
    const basketMesh = markNamedPart(makeMesh('woven_catch_basket', basketGeo, matBasket));
    basketMesh.position.set(basketX, 0, basketZ);
    propsGroup.add(basketMesh);
    basketGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rBasket * 0.95, 0.016 * L.S, 7, 16);
    const rimMesh = makeMesh('basket_rim_coil', rimGeo, matRope);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.set(basketX, basketH, basketZ);
    propsGroup.add(rimMesh);
    rimGeo.dispose();

    // 2 fresh fish tucked inside the basket
    const bFishGeo = makeSmoothBlob(0.068 * L.S, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.85, scaleY: 0.55, scaleZ: 0.65, seed: 71
    });
    for (const [bfi, ox, oz, rotY] of [[1, -0.02, 0.03, 0.45], [2, 0.03, -0.03, -0.65]]) {
      const bf = makeMesh(`basket_fish_${bfi}`, bFishGeo, bfi === 1 ? matFishBody : matFishBelly);
      bf.position.set(basketX + ox * L.S, basketH * 0.84, basketZ + oz * L.S);
      bf.rotation.set(0.32, rotY, 0.18);
      propsGroup.add(bf);
    }
    bFishGeo.dispose();

    // Stone Salt Mortar & Wooden Pestle on left side (sum-of-radii clear)
    const mortarX = -(L.halfW + 0.19 * L.S);
    const mortarZ = 0.18 * L.S;
    const mortarH = 0.15 * L.S;
    const mortarGeo = makeLatheProfile([
      [0, 0], [L.rMortar * 0.78, 0], [L.rMortar, mortarH * 0.65],
      [L.rMortar * 0.96, mortarH], [L.rMortar * 0.76, mortarH],
      [L.rMortar * 0.64, mortarH * 0.35], [0, mortarH * 0.35]
    ], 12);
    const mortarMesh = markNamedPart(makeMesh('stone_salt_mortar', mortarGeo, matStone));
    mortarMesh.position.set(mortarX, 0, mortarZ);
    propsGroup.add(mortarMesh);
    mortarGeo.dispose();

    const saltGeo = makeSmoothBlob(L.rMortar * 0.68, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.0, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 83
    });
    const saltMound = makeMesh('mortar_sea_salt', saltGeo, matSalt);
    saltMound.position.set(mortarX, mortarH * 0.80, mortarZ);
    propsGroup.add(saltMound);
    saltGeo.dispose();

    makeStrutBetween(
      'salt_wooden_pestle',
      [mortarX - 0.02 * L.S, mortarH * 0.70, mortarZ],
      [mortarX + 0.07 * L.S, mortarH + 0.13 * L.S, mortarZ + 0.04 * L.S],
      [0.022 * L.S, 0.015 * L.S],
      matWood,
      { embed: 0.005 * L.S, radialSeg: 7, parent: propsGroup }
    );
  }

  // ---- 9. Standard Sockets & Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.legBaseZ + 0.22 * L.S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.ridgeY + plaqueH * 0.92, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerSpan * 0.72, L.ridgeY - L.rRidge, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.ridgeY - L.rRidge, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [innerSpan * 0.72, L.ridgeY - L.rRidge, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(frameGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasSmokeHearth) {
    addAutoCollider(propsGroup, {
      name: 'col_camp_props',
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