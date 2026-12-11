// Asset: bone_fishing_hook | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Carved Bone J-Hook with Coiled Hemp Line & Feather Lure

export const meta = {
  id: 'bone_fishing_hook',
  name: 'Bone Fishing Hook',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'crafting_material', 'fishing_tackle'],
  sceneTags: ['bone', 'fishing', 'hook', 'tackle', 'loot', 'pickup', 'crafting', 'survival', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for inventory display, character grab, or tackle rack mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bleached_ivory',
      options: ['bleached_ivory', 'aged_amber', 'obsidian_tusk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hookCurvature: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasFeatherLure: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Feather-Lure Hook',
      values: { colorway: 'bleached_ivory', accentColor: '', hookCurvature: 1.0, hasFeatherLure: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Bone Hook',
      values: { colorway: 'aged_amber', accentColor: '', hookCurvature: 0.80, hasFeatherLure: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Trophy Leviathan Hook',
      values: { colorway: 'aged_amber', accentColor: '', hookCurvature: 1.25, hasFeatherLure: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spirit-Runed Abyssal Hook',
      values: { colorway: 'obsidian_tusk', accentColor: '#00E5FF', hookCurvature: 1.05, hasFeatherLure: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Gap Primal Hook',
      values: { colorway: 'bleached_ivory', accentColor: '#FF9E2C', hookCurvature: 1.15, hasFeatherLure: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'carved_cork_bobber',
    'woven_fish_creel',
    'shell_bait_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    makeFaceted, makeFeatherGeo, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bleached_ivory', 'aged_amber', 'obsidian_tusk'], 'bleached_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hookCurvature = clamp(options.hookCurvature, 0.80, 1.25, 1.0);
  const hasFeatherLure = options.hasFeatherLure !== undefined ? Boolean(options.hasFeatherLure) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, hookCurvature, hasFeatherLure, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'obsidian_tusk' ? 'epic' : 'rare'
  });

  const PALETTES = {
    bleached_ivory: {
      bone: '#EFE4CE',
      boneDark: '#D4C2A3',
      hemp: '#B89B6A',
      sinew: '#6B4226',
      bronze: '#C99648',
      featherA: '#C93B4B',
      featherB: '#FFF2DC',
      spirit: '#00D4C8'
    },
    aged_amber: {
      bone: '#DFC18F',
      boneDark: '#B8935E',
      hemp: '#A68552',
      sinew: '#5A341C',
      bronze: '#D4A24C',
      featherA: '#2F6FD6',
      featherB: '#F4C96B',
      spirit: '#FF9E2C'
    },
    obsidian_tusk: {
      bone: '#524E59',
      boneDark: '#38343E',
      hemp: '#8A7960',
      sinew: '#3D2A22',
      bronze: '#9AA6B5',
      featherA: '#3B8C5A',
      featherB: '#A8E6CF',
      spirit: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bleached_ivory;
  const spiritHex = resolveHex(accentColor, pal.spirit);

  const L = strictLayout({
    S,
    curv: hookCurvature,
    hasFeatherLure,
    rCoil: 0.015 * S,
    coilOuterR: 0.138 * S,
    shankX: -0.072 * S * hookCurvature,
    shankTopY: 0.435 * S,
    bendBotY: 0.036 * S,
    pointX: 0.098 * S * hookCurvature,
    pointTipY: 0.278 * S,
    rShank: 0.020 * S,
    rEye: 0.025 * S,
    rBead: 0.024 * S,
    rSwivel: 0.018 * S,
    lureAnchorY: 0.245 * S
  });

  const matBone = makeMat('mat_hook_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matBoneCarved = makeMat('mat_hook_bone_carved', 'secondary_trim', {
    color: pal.boneDark, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matHemp = makeMat('mat_hemp_cord', 'cloth_accent', {
    color: pal.hemp, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matSinew = makeMat('mat_sinew_wrap', 'secondary_trim', {
    color: pal.sinew, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matBronze = makeMat('mat_bronze_hardware', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFeatherA = makeMat('mat_feather_primary', 'cloth_accent', {
    color: pal.featherA, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFeatherB = makeMat('mat_feather_tip', 'cloth_accent', {
    color: pal.featherB, roughness: 0.58, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSpirit = makeMat('mat_spirit_core', 'emissive_core', {
    color: spiritHex, roughness: 0.14, metalness: 0.12,
    emissive: spiritHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: spiritHex, dayEmissiveIntensity: 0.22,
    nightEmissive: spiritHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bleached_ivory;
    const gHex = rHex(applied.accentColor, p.spirit);
    if (matByName.mat_hook_bone) matByName.mat_hook_bone.color.set(p.bone);
    if (matByName.mat_hook_bone_carved) matByName.mat_hook_bone_carved.color.set(p.boneDark);
    if (matByName.mat_hemp_cord) matByName.mat_hemp_cord.color.set(p.hemp);
    if (matByName.mat_sinew_wrap) matByName.mat_sinew_wrap.color.set(p.sinew);
    if (matByName.mat_bronze_hardware) matByName.mat_bronze_hardware.color.set(p.bronze);
    if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.featherA);
    if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.featherB);
    if (matByName.mat_spirit_core) {
      matByName.mat_spirit_core.color.set(gHex);
      setDayEmissive(matByName.mat_spirit_core, gHex, 0.22);
      setNightEmissive(matByName.mat_spirit_core, gHex, 1.35);
    }
  });

  // 1. Grounded Coiled Hemp Fishing Line Base
  const buildCoilPts = (rad, yCenter, wobble, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const rVar = rad * (1.0 + Math.sin(a * 3.0 + wobble) * 0.045);
      pts.push([Math.cos(a) * rVar, yCenter + Math.sin(a * 2.0 + wobble) * 0.003 * S, Math.sin(a) * rVar * 0.86]);
    }
    return pts;
  };

  for (const [idx, rad, yc, wob] of [
    [1, L.coilOuterR, L.rCoil, 0.3],
    [2, L.coilOuterR * 0.78, L.rCoil * 1.15, 1.4],
    [3, L.coilOuterR * 0.90, L.rCoil * 2.55, 2.2]
  ]) {
    const cGeo = makeTaperedTube(buildCoilPts(rad, yc, wob, 20), L.rCoil * (idx === 3 ? 0.92 : 1.0), 28, 8, {
      closed: true, profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh(`hemp_coil_${idx}`, cGeo, matHemp)));
    cGeo.dispose();
  }

  // 2. Hero Carved Bone J-Hook Body
  const hookPts = [
    [L.shankX - 0.004 * S, L.shankTopY, 0.0],
    [L.shankX - 0.008 * S, L.shankTopY * 0.80, 0.004 * S],
    [L.shankX - 0.006 * S, L.shankTopY * 0.56, 0.005 * S],
    [L.shankX + 0.002 * S, L.shankTopY * 0.32, 0.002 * S],
    [L.shankX * 0.55, L.bendBotY + 0.022 * S, -0.002 * S],
    [0.012 * S * L.curv, L.bendBotY, -0.003 * S],
    [L.pointX * 0.78, L.bendBotY + 0.026 * S, 0.0],
    [L.pointX * 1.04, 0.125 * S, 0.004 * S],
    [L.pointX * 1.02, 0.205 * S, 0.004 * S],
    [L.pointX * 0.82, L.pointTipY - 0.022 * S, 0.002 * S],
    [L.pointX * 0.62, L.pointTipY, 0.0]
  ];
  const hookRadii = [
    L.rShank * 0.96, L.rShank * 0.92, L.rShank * 1.04, L.rShank * 1.12,
    L.rShank * 1.24, L.rShank * 1.32, L.rShank * 1.22, L.rShank * 1.04,
    L.rShank * 0.84, L.rShank * 0.52, L.rShank * 0.14
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, hookRadii, 40, 12, {
    profile: 'round', aspect: 1.22, normalHint: [0, 0, 1], capEnds: true
  }));
  const hookMesh = markNamedPart(makeMesh('bone_hook_body', hookGeo, matBone));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // Top Carved Bone Eye Loop
  const eyeGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEye, 0.011 * S, 10, 18));
  const eyeMesh = markNamedPart(makeMesh('bone_hook_eye_ring', eyeGeo, matBone));
  eyeMesh.position.set(L.shankX - 0.006 * S, L.shankTopY + L.rEye * 0.62, 0);
  eyeMesh.rotation.y = 0.16;
  animGroup.add(eyeMesh);
  eyeGeo.dispose();

  // Inner Carved Bone Barb
  const barbPts = [
    [L.pointX * 0.90, L.pointTipY - 0.030 * S, 0.002 * S],
    [L.pointX * 0.68, L.pointTipY - 0.056 * S, 0.001 * S],
    [L.pointX * 0.44, L.pointTipY - 0.088 * S, 0.0]
  ];
  const barbGeo = bakeConvexEdgeHighlight(makeTaperedTube(barbPts, [0.013 * S, 0.009 * S, 0.0025 * S], 10, 8, {
    profile: 'round', aspect: 1.15, normalHint: [0, 0, 1], capEnds: true
  }));
  animGroup.add(markNamedPart(makeMesh('bone_hook_barb', barbGeo, matBone)));
  barbGeo.dispose();

  // Outer Carved Dorsal Heel Spur (back & side silhouette richness)
  const heelPts = [
    [L.pointX * 0.72, L.bendBotY + 0.028 * S, 0.0],
    [L.pointX * 1.02, L.bendBotY + 0.044 * S, -0.002 * S],
    [L.pointX * 1.18, L.bendBotY + 0.068 * S, -0.004 * S]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeTaperedTube(heelPts, [0.016 * S, 0.011 * S, 0.003 * S], 10, 8, {
    profile: 'round', capEnds: true
  }));
  animGroup.add(markNamedPart(makeMesh('bone_outer_heel_spur', heelGeo, matBoneCarved)));
  heelGeo.dispose();

  // Carved Shank Grip Ridges (3 sculpted notches below eye)
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShank * 2.35, 0.014 * S, L.rShank * 2.65, 0.005 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const ridge = makeMesh(`bone_shank_ridge_${i + 1}`, ridgeGeo, matBoneCarved);
    ridge.position.set(L.shankX - 0.007 * S, L.shankTopY - (0.022 + i * 0.022) * S, 0.002 * S);
    ridge.rotation.z = 0.06 + (rand() - 0.5) * 0.04;
    animGroup.add(ridge);
  }
  ridgeGeo.dispose();

  // 3. Sinew Snell Lashing & Composite Bend Whipping
  const makeSpiralWrapPts = (cx, y0, y1, rx, rz, turns, steps) => {
    const pts = [];
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const a = t * turns * Math.PI * 2;
      pts.push([cx + Math.cos(a) * rx, y0 + (y1 - y0) * t, Math.sin(a) * rz]);
    }
    return pts;
  };

  const topWrapGeo = makeTaperedTube(
    makeSpiralWrapPts(L.shankX - 0.007 * S, L.shankTopY - 0.088 * S, L.shankTopY - 0.024 * S, L.rShank * 1.16, L.rShank * 1.36, 4.5, 36),
    0.0055 * S, 36, 6, { profile: 'strap', capEnds: true }
  );
  animGroup.add(markNamedPart(makeMesh('sinew_top_lashing', topWrapGeo, matSinew)));
  topWrapGeo.dispose();

  const bendWrapPts = [];
  for (let k = 0; k <= 28; k++) {
    const t = k / 28;
    const a = t * 3.5 * Math.PI * 2;
    const bx = (-0.015 + t * 0.045) * S * L.curv;
    bendWrapPts.push([bx, L.bendBotY + 0.004 * S + Math.cos(a) * L.rShank * 1.38, Math.sin(a) * L.rShank * 1.56]);
  }
  const bendWrapGeo = makeTaperedTube(bendWrapPts, 0.0055 * S, 28, 6, { profile: 'strap', capEnds: true });
  animGroup.add(markNamedPart(makeMesh('sinew_bend_lashing', bendWrapGeo, matSinew)));
  bendWrapGeo.dispose();

  // Hemp Eye Knot & Connecting Leader Line down to Base Coils
  const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.5, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.05, seed: 11 });
  const eyeKnot = markNamedPart(makeMesh('hemp_eye_knot', knotGeo, matHemp));
  eyeKnot.position.set(L.shankX - L.rEye * 0.95, L.shankTopY + L.rEye * 0.55, -0.006 * S);
  animGroup.add(eyeKnot);
  knotGeo.dispose();

  const leaderPts = [
    [L.shankX - L.rEye * 0.95, L.shankTopY + L.rEye * 0.55, -0.006 * S],
    [L.shankX - 0.068 * S, L.shankTopY * 0.78, -0.032 * S],
    [L.shankX - 0.074 * S, L.shankTopY * 0.45, -0.048 * S],
    [-L.coilOuterR * 0.76, 0.115 * S, -0.056 * S],
    [-L.coilOuterR * 0.84, L.rCoil * 2.4, -0.025 * S]
  ];
  const leaderGeo = makeTaperedTube(leaderPts, 0.0075 * S, 24, 6, { profile: 'round', capEnds: true });
  animGroup.add(markNamedPart(makeMesh('hemp_leader_line', leaderGeo, matHemp)));
  leaderGeo.dispose();

  // 4. Localized Carved Spirit-Rune Inlays (Front & Back Shank)
  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  for (const [ri, ry, rz] of [
    [1, 0.295, 0.024],
    [2, 0.215, 0.025],
    [3, 0.255, -0.024]
  ]) {
    const rune = makeMesh(`bone_rune_inlay_${ri}`, runeGeo, matSpirit, false);
    rune.position.set(L.shankX - 0.005 * S, ry * S, rz * S);
    rune.scale.set(0.75, 1.35, 0.55);
    animGroup.add(rune);
  }
  runeGeo.dispose();

  // 5. Carved Driftwood Fisherman's Tally Tag & Tribal Glyph Decal
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.4));
  const tagMesh = markNamedPart(makeMesh('tackle_tally_tag', tagGeo, matBoneCarved));
  tagMesh.position.set(-0.086 * S, L.rCoil * 2.55, 0.088 * S);
  tagMesh.rotation.set(0.08, 0.42, -0.06);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_tally_glyph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A311D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.beginPath();
    ctx2d.moveTo(40, h * 0.52);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.20, w - 44, h * 0.52);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.84, 40, h * 0.52);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A311D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.50, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('tackle_tally_decal', tagMesh, matTagDecal, [0.068 * S, 0.042 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Toggleable Feather & Spirit-Bead Lure Assembly (structure knob)
  if (L.hasFeatherLure) {
    const collarGeo = makeTaperedTube(
      makeSpiralWrapPts(L.shankX - 0.006 * S, L.lureAnchorY - 0.018 * S, L.lureAnchorY + 0.018 * S, L.rShank * 1.24, L.rShank * 1.44, 3.0, 24),
      0.006 * S, 24, 6, { profile: 'strap', capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh('lure_collar_wrap', collarGeo, matSinew)));
    collarGeo.dispose();

    const swivelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rSwivel, 0.0055 * S, 8, 14));
    const swivel = markNamedPart(makeMesh('lure_swivel_ring', swivelGeo, matBronze));
    swivel.position.set(L.shankX + L.rShank * 1.45, L.lureAnchorY, 0.004 * S);
    swivel.rotation.y = Math.PI * 0.5;
    animGroup.add(swivel);
    swivelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.shankX + L.rShank * 2.15, L.lureAnchorY - 0.024 * S, 0.004 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
    }));

    const beadCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 1)));
    const beadCore = markNamedPart(makeMesh('lure_spirit_bead', beadCoreGeo, matSpirit, false));
    corePivot.add(beadCore);
    beadCoreGeo.dispose();

    const smallBeadGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    for (const [bi, by] of [[1, 0.024 * S], [2, -0.026 * S]]) {
      const sb = makeMesh(`lure_bead_${bi}`, smallBeadGeo, matBronze);
      sb.position.set(0, by, 0);
      corePivot.add(sb);
    }
    smallBeadGeo.dispose();

    const featherConfigs = [
      { idx: 1, len: 0.135 * S, w: 0.044 * S, mat: matFeatherA, rot: [1.18, 0.28, 0.12] },
      { idx: 2, len: 0.122 * S, w: 0.038 * S, mat: matFeatherB, rot: [1.34, -0.34, -0.18] },
      { idx: 3, len: 0.108 * S, w: 0.034 * S, mat: matFeatherA, rot: [1.46, 0.04, 0.28] }
    ];
    for (const fc of featherConfigs) {
      const fGeo = makeFeatherGeo(fc.len, fc.w, 0.007 * S, {
        segL: 5, ringPts: 6, droop: 0.018 * S, curveX: (fc.idx - 2) * 0.012 * S,
        side: fc.idx % 2 === 0 ? 'r' : 'l', style: 'avian_organic'
      });
      const fMesh = markNamedPart(makeMesh(`lure_feather_${fc.idx}`, fGeo, fc.mat));
      fMesh.position.set(0, -0.024 * S, 0);
      fMesh.rotation.set(fc.rot[0], fc.rot[1], fc.rot[2]);
      corePivot.add(fMesh);
      fGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.shankTopY * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, {
    name: 'col_bone_hook_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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