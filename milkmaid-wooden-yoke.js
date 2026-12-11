// Asset: milkmaid_wooden_yoke | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted wooden shoulder yoke on a rustic dairy cradle stand with swinging iron chains, twin milk pails & brass barn lantern.

export const meta = {
  id: 'milkmaid_wooden_yoke',
  name: 'Milkmaid Wooden Yoke',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'swinging_pails', 'dairy_crafting_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'dairy', 'milkmaid', 'yoke', 'wood', 'buckets', 'rustic', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of carved wooden yoke bridge for resting small cloths or tokens',
    slot_1: 'Left suspended hook or milk pail cavity for dairy pickups or small props',
    slot_2: 'Right suspended hook or milk pail cavity for dairy pickups or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'birch_creamery', 'aged_barnwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    yokeSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.94,
      max: 1.38,
      step: 0.04
    },
    hasMilkPails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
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
      label: 'Warm Oak Dairy Yoke',
      values: { colorway: 'warm_oak', accentColor: '', yokeSpan: 1.16, hasMilkPails: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unloaded Yoke',
      values: { colorway: 'birch_creamery', accentColor: '', yokeSpan: 0.96, hasMilkPails: false, swingAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Barnwood Yoke',
      values: { colorway: 'aged_barnwood', accentColor: '', yokeSpan: 1.36, hasMilkPails: true, swingAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Dawn Yoke',
      values: { colorway: 'aged_barnwood', accentColor: '#FF9E2C', yokeSpan: 1.18, hasMilkPails: true, swingAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Creamery Yoke',
      values: { colorway: 'birch_creamery', accentColor: '#FFD166', yokeSpan: 1.32, hasMilkPails: false, swingAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_butter_churn',
    'three_legged_milking_stool',
    'copper_milk_can',
    'wooden_cheese_press'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'birch_creamery', 'aged_barnwood'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const yokeSpan = clamp(options.yokeSpan, 0.94, 1.38, 1.16);
  const hasMilkPails = options.hasMilkPails !== undefined ? Boolean(options.hasMilkPails) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, yokeSpan, hasMilkPails, swingAmount, nightMode, scale: scaleVal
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
    warm_oak:       { wood: '#A47143', woodDark: '#6D4625', pailWood: '#BA8753', leather: '#5E3820', iron: '#3A4049', brass: '#D4A24C', milk: '#FFF8E8', glow: '#FF9E2C' },
    birch_creamery: { wood: '#C8A276', woodDark: '#876340', pailWood: '#D7B992', leather: '#764B2C', iron: '#4B535E', brass: '#DFB45A', milk: '#FFFBF0', glow: '#FFB84D' },
    aged_barnwood:  { wood: '#7D583B', woodDark: '#4D3422', pailWood: '#8E6748', leather: '#462A19', iron: '#2F343C', brass: '#C79342', milk: '#F8F0DC', glow: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = yokeSpan * S;
  const halfSpan = spanW * 0.5;
  const footH = 0.048 * S;
  const footSpanX = 0.44 * S;
  const footSpanZ = 0.36 * S;
  const yokeY = 0.92 * S;
  const yokeThickY = 0.068 * S;
  const yokeDepthZ = 0.126 * S;
  const postTopY = yokeY - yokeThickY * 0.48;
  const hookSpanX = halfSpan - 0.072 * S;
  const hookY = yokeY - 0.018 * S;
  const chainLen = 0.255 * S;
  const bailDrop = 0.145 * S;
  const pailH = 0.295 * S;
  const rPailTop = 0.142 * S;
  const rPailBot = 0.108 * S;
  const pailTopY = -(chainLen + bailDrop);
  const pailBotY = pailTopY - pailH;
  const pailSlotY = hasMilkPails ? (pailTopY - 0.042 * S) : -(chainLen + 0.045 * S);
  const lanternArmY = 0.64 * S;
  const lanternX = -0.148 * S;
  const dipperPegY = 0.67 * S;
  const dipperX = 0.122 * S;

  const L = strictLayout({
    S, spanW, halfSpan, footH, footSpanX, footSpanZ,
    yokeY, yokeThickY, yokeDepthZ, postTopY,
    hookSpanX, hookY, chainLen, bailDrop,
    pailH, rPailTop, rPailBot, pailTopY, pailBotY, pailSlotY,
    lanternArmY, lanternX, dipperPegY, dipperX,
    hasMilkPails
  });

  const roughWood = clamp(roleProfile.roughnessLadder?.fabricOrWood, 0.68, 0.78, 0.72);
  const matWood = makeMat('mat_yoke_wood', 'wood_natural', {
    color: pal.wood, roughness: roughWood, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_yoke_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matPailWood = makeMat('mat_pail_wood', 'primary_surface', {
    color: pal.pailWood, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_yoke_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_yoke_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_yoke_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMilk = makeMat('mat_fresh_milk', 'cloth_accent', {
    color: pal.milk, roughness: 0.14, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_yoke_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_yoke_wood) matByName.mat_yoke_wood.color.set(p.wood);
    if (matByName.mat_yoke_wood_dark) matByName.mat_yoke_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pail_wood) matByName.mat_pail_wood.color.set(p.pailWood);
    if (matByName.mat_yoke_leather) matByName.mat_yoke_leather.color.set(p.leather);
    if (matByName.mat_yoke_iron) matByName.mat_yoke_iron.color.set(p.iron);
    if (matByName.mat_yoke_brass) matByName.mat_yoke_brass.color.set(p.brass);
    if (matByName.mat_fresh_milk) matByName.mat_fresh_milk.color.set(p.milk);
    if (matByName.mat_yoke_lantern_glow) {
      matByName.mat_yoke_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_yoke_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_yoke_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Rustic Dairy Cradle Stand (grounded base + turned post + knee braces + yoke saddle)
  const standGroup = makeGroup('yoke_stand_group');
  animGroup.add(standGroup);

  const footXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footSpanX, L.footH, 0.088 * S, 0.014 * S, 2, 2.5));
  const footXMesh = markNamedPart(makeMesh('stand_foot_x', footXGeo, matWoodDark));
  footXMesh.position.set(0, L.footH * 0.5, 0);
  standGroup.add(footXMesh);
  footXGeo.dispose();

  const footZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH - 0.008 * S, L.footSpanZ, 0.012 * S, 2, 2.5));
  const footZMesh = makeMesh('stand_foot_z', footZGeo, matWoodDark);
  footZMesh.position.set(0, (L.footH - 0.008 * S) * 0.5, 0);
  standGroup.add(footZMesh);
  footZGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.026 * S, 0.145 * S, 0.008 * S, 2, 2.6, 0.88));
  const plinthCap = makeMesh('stand_plinth_cap', plinthCapGeo, matWood);
  plinthCap.position.set(0, L.footH + 0.008 * S, 0);
  standGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const postPairs = [
    [0, 0],
    [0.056 * S, 0],
    [0.052 * S, 0.05 * S],
    [0.042 * S, 0.14 * S],
    [0.036 * S, L.postTopY * 0.52],
    [0.044 * S, L.postTopY * 0.78],
    [0.038 * S, L.postTopY * 0.88],
    [0.048 * S, L.postTopY - 0.012 * S],
    [0.044 * S, L.postTopY],
    [0, L.postTopY]
  ];
  const postGeo = makeLatheProfile(postPairs, 14);
  const postMesh = markNamedPart(makeMesh('stand_center_post', postGeo, matWoodDark));
  postMesh.position.set(0, L.footH * 0.55, 0);
  standGroup.add(postMesh);
  postGeo.dispose();

  for (const [bIdx, bx, bz] of [[1, 0.155 * S, 0], [2, -0.155 * S, 0], [3, 0, 0.125 * S], [4, 0, -0.125 * S]]) {
    makeStrutBetween(
      `stand_knee_brace_${bIdx}`,
      [bx, L.footH * 0.72, bz],
      [bx * 0.18, 0.24 * S, bz * 0.18],
      [0.017 * S, 0.015 * S],
      matWood,
      { embed: 0.016 * S, radialSeg: 8, parent: standGroup }
    );
  }

  const collarGeo = new THREE.TorusGeometry(0.047 * S, 0.009 * S, 8, 16);
  const postCollar = makeMesh('stand_iron_collar', collarGeo, matIron);
  postCollar.rotation.x = Math.PI * 0.5;
  postCollar.position.set(0, L.postTopY - 0.028 * S, 0);
  standGroup.add(postCollar);
  collarGeo.dispose();

  const cradlePts = [
    [-0.105 * S, 0.052 * S],
    [-0.072 * S, 0.052 * S],
    [-0.058 * S, 0.006 * S],
    [0.058 * S, 0.006 * S],
    [0.072 * S, 0.052 * S],
    [0.105 * S, 0.052 * S],
    [0.088 * S, -0.028 * S],
    [-0.088 * S, -0.028 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.yokeDepthZ + 0.012 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const cradleMesh = markNamedPart(makeMesh('stand_yoke_cradle', cradleGeo, matWoodDark));
  cradleMesh.position.set(0, L.yokeY - L.yokeThickY * 0.52, -0.032 * S);
  standGroup.add(cradleMesh);
  cradleGeo.dispose();

  // 2. Hero Carved Milkmaid Wooden Yoke (sculpted double-arch loft with neck scoop)
  const yokeProfile = [];
  const profN = 16;
  for (let i = 0; i < profN; i++) {
    const a = (i / profN) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * 0.5;
    const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.74) * 0.5;
    yokeProfile.push([px, py]);
  }

  const yokePath = [
    [-L.halfSpan, L.yokeY + 0.024 * S, 0.0],
    [-L.halfSpan * 0.74, L.yokeY + 0.012 * S, 0.008 * S],
    [-L.halfSpan * 0.44, L.yokeY - 0.004 * S, 0.022 * S],
    [-L.halfSpan * 0.21, L.yokeY - 0.010 * S, 0.020 * S],
    [0, L.yokeY + 0.014 * S, -0.044 * S],
    [L.halfSpan * 0.21, L.yokeY - 0.010 * S, 0.020 * S],
    [L.halfSpan * 0.44, L.yokeY - 0.004 * S, 0.022 * S],
    [L.halfSpan * 0.74, L.yokeY + 0.012 * S, 0.008 * S],
    [L.halfSpan, L.yokeY + 0.024 * S, 0.0]
  ];
  const yokeStations = [
    { t: 0.00, profile: yokeProfile, scaleX: 0.042 * S, scaleY: 0.056 * S },
    { t: 0.14, profile: yokeProfile, scaleX: 0.052 * S, scaleY: 0.074 * S },
    { t: 0.28, profile: yokeProfile, scaleX: 0.064 * S, scaleY: 0.112 * S },
    { t: 0.40, profile: yokeProfile, scaleX: 0.070 * S, scaleY: 0.128 * S },
    { t: 0.50, profile: yokeProfile, scaleX: 0.074 * S, scaleY: 0.088 * S },
    { t: 0.60, profile: yokeProfile, scaleX: 0.070 * S, scaleY: 0.128 * S },
    { t: 0.72, profile: yokeProfile, scaleX: 0.064 * S, scaleY: 0.112 * S },
    { t: 0.86, profile: yokeProfile, scaleX: 0.052 * S, scaleY: 0.074 * S },
    { t: 1.00, profile: yokeProfile, scaleX: 0.042 * S, scaleY: 0.056 * S }
  ];
  const yokeGeo = makeLoftSurface(yokePath, yokeStations, {
    tubularSeg: 36, radialSeg: profN, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const yokeMesh = markNamedPart(makeMesh('yoke_wooden_beam', yokeGeo, matWood));
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  // Central front crest plate + painted folk dairy motif decal
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.6));
  const crestPlate = markNamedPart(makeMesh('yoke_center_crest', crestGeo, matWoodDark));
  crestPlate.position.set(0, L.yokeY + 0.016 * S, -0.002 * S);
  animGroup.add(crestPlate);
  crestGeo.dispose();

  const matFolkDecal = makeCanvasDecal('mat_yoke_folk_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B858';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    for (const dx of [-58, 0, 58]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + dx, h * 0.5, dx === 0 ? 18 : 11, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#C94B3B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E4B858';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DAIRY', w * 0.5, h - 16, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('yoke_folk_crest_decal', crestPlate, matFolkDecal, [0.122 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Quilted leather shoulder pads, cinch straps, brass studs, iron end-ferrules & finial knobs
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.032 * S, 0.136 * S, 0.014 * S, 2, 2.3));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.076 * S, 0.010 * S, 2, 2.6));
  const finialPairs = [
    [0, 0],
    [0.024 * S, 0],
    [0.032 * S, 0.016 * S],
    [0.028 * S, 0.036 * S],
    [0.014 * S, 0.050 * S],
    [0, 0.054 * S]
  ];
  const finialGeo = makeLatheProfile(finialPairs, 12);
  const eyeBoltGeo = new THREE.TorusGeometry(0.021 * S, 0.007 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const padX = sx * L.halfSpan * 0.30;
    const pad = markNamedPart(makeMesh(`yoke_shoulder_pad_${tag}`, padGeo, matLeather));
    pad.position.set(padX, L.yokeY - 0.030 * S, 0.020 * S);
    pad.rotation.z = sx * 0.05;
    animGroup.add(pad);

    for (const [sIdx, sOff] of [[1, -0.054 * S], [2, 0.054 * S]]) {
      const strapPts = [];
      for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * Math.PI * 2;
        strapPts.push([
          padX + sOff,
          L.yokeY - 0.004 * S + Math.sin(ang) * 0.044 * S,
          0.020 * S + Math.cos(ang) * 0.072 * S
        ]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.7 });
      const strap = makeMesh(`yoke_pad_strap_${tag}_${sIdx}`, strapGeo, matLeather);
      animGroup.add(strap);
      strapGeo.dispose();

      for (const sz of [-1, 1]) {
        const stud = makeMesh(`yoke_pad_stud_${tag}_${sIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        stud.position.set(padX + sOff, L.yokeY - 0.004 * S, 0.020 * S + sz * 0.074 * S);
        animGroup.add(stud);
      }
    }

    const ferruleX = sx * L.hookSpanX;
    const ferrule = markNamedPart(makeMesh(`yoke_end_ferrule_${tag}`, ferruleGeo, matIron));
    ferrule.position.set(ferruleX, L.yokeY + 0.018 * S, 0.002 * S);
    ferrule.rotation.z = sx * 0.045;
    animGroup.add(ferrule);

    for (const sz of [-1, 1]) {
      const fRivet = makeMesh(`yoke_ferrule_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      fRivet.position.set(ferruleX, L.yokeY + 0.018 * S, 0.002 * S + sz * 0.040 * S);
      animGroup.add(fRivet);
    }

    const finial = makeMesh(`yoke_finial_${tag}`, finialGeo, matWoodDark);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.halfSpan - 0.008 * S), L.yokeY + 0.024 * S, 0);
    animGroup.add(finial);

    const eyeBolt = makeMesh(`yoke_swivel_eye_${tag}`, eyeBoltGeo, matIron);
    eyeBolt.position.set(ferruleX, L.hookY, 0);
    animGroup.add(eyeBolt);
  }
  padGeo.dispose();
  ferruleGeo.dispose();
  finialGeo.dispose();
  eyeBoltGeo.dispose();

  // 3. Asymmetric Storytelling Props on Stand Post: Hanging Brass Barn Lantern (-X) & Wooden Milk Dipper (+X)
  const armPts = [
    [0, L.lanternArmY, 0],
    [-0.068 * S, L.lanternArmY + 0.024 * S, 0],
    [L.lanternX, L.lanternArmY + 0.012 * S, 0],
    [L.lanternX - 0.012 * S, L.lanternArmY - 0.010 * S, 0]
  ];
  const armGeo = makeTaperedTube(armPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8);
  const lanternArm = makeMesh('stand_lantern_arm', armGeo, matIron);
  animGroup.add(lanternArm);
  armGeo.dispose();

  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternArmY - 0.008 * S, 0], {
    role: 'lantern_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] }
  }));
  const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_swing_offset', {
    rot: [swingAmount * 0.16, 0, swingAmount * 0.08]
  });

  const lanRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
  const lanRing = makeMesh('lantern_bail_ring', lanRingGeo, matBrass);
  lanRing.position.set(0, -0.014 * S, 0);
  lanternOffset.add(lanRing);
  lanRingGeo.dispose();

  const lanCapGeo = makeLatheProfile([
    [0, 0.044 * S], [0.016 * S, 0.036 * S], [0.044 * S, 0.012 * S], [0.052 * S, 0], [0, 0]
  ], 12);
  const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
  lanCap.position.set(0, -0.072 * S, 0);
  lanternOffset.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.050 * S, 0.022 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
  lanBase.position.set(0, -0.198 * S, 0);
  lanternOffset.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0.030 * S, 0], [0.039 * S, 0.048 * S], [0.032 * S, 0.096 * S]
  ], 14);
  const lanGlass = makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false);
  lanGlass.position.set(0, -0.168 * S, 0);
  lanternOffset.add(lanGlass);
  lanGlassGeo.dispose();

  const lanFlameGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.014 * S], [0.014 * S, 0.038 * S], [0.005 * S, 0.054 * S], [0, 0.058 * S]
  ], 10);
  const lanFlame = markNamedPart(makeMesh('lantern_flame_core', lanFlameGeo, matLanternGlow, false));
  lanFlame.position.set(0, -0.156 * S, 0);
  lanternOffset.add(lanFlame);
  lanFlameGeo.dispose();

  for (let gi = 0; gi < 4; gi++) {
    const a = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
    const gx = Math.cos(a) * 0.044 * S;
    const gz = Math.sin(a) * 0.044 * S;
    makeStrutBetween(
      `lantern_guard_${gi + 1}`,
      [gx, -0.074 * S, gz],
      [gx, -0.172 * S, gz],
      0.004 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: lanternOffset }
    );
  }

  // Left side wooden milk dipper hanging on iron peg
  makeStrutBetween(
    'stand_dipper_peg',
    [0, L.dipperPegY, 0],
    [L.dipperX + 0.012 * S, L.dipperPegY + 0.010 * S, 0],
    0.008 * S,
    matIron,
    { embed: 0.014 * S, radialSeg: 8, parent: standGroup }
  );
  const dipperGroup = makeGroup('wooden_milk_dipper');
  dipperGroup.position.set(L.dipperX, L.dipperPegY + 0.004 * S, 0);
  dipperGroup.rotation.z = -0.06 + (rand() - 0.5) * 0.04;
  standGroup.add(dipperGroup);

  const dipHandleGeo = makeTaperedTube(
    [[0, 0.008 * S, 0], [0, -0.12 * S, 0], [0, -0.23 * S, 0.006 * S]],
    [0.010 * S, 0.009 * S, 0.012 * S],
    10, 8
  );
  const dipHandle = makeMesh('dipper_handle', dipHandleGeo, matWood);
  dipperGroup.add(dipHandle);
  dipHandleGeo.dispose();

  const dipCupGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.038 * S, 0.056 * S], [0.032 * S, 0.056 * S], [0.026 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const dipCup = makeMesh('dipper_cup', dipCupGeo, matPailWood);
  dipCup.position.set(0, -0.268 * S, 0.028 * S);
  dipperGroup.add(dipCup);
  dipCupGeo.dispose();

  // 4. Hinged Left & Right Iron Chains + Optional Twin Coopered Milk Pails
  const linkGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 12);
  const sHookPts = [
    [0, 0.018 * S, 0],
    [0.015 * S, 0.008 * S, 0],
    [0, -0.008 * S, 0],
    [-0.016 * S, -0.024 * S, 0],
    [0.004 * S, -0.042 * S, 0],
    [0.018 * S, -0.028 * S, 0]
  ];
  const sHookGeo = makeTaperedTube(sHookPts, 0.0065 * S, 16, 8);

  const pailPairs = [
    [0, 0],
    [L.rPailBot, 0],
    [L.rPailBot + 0.004 * S, 0.022 * S],
    [L.rPailTop, L.pailH],
    [L.rPailTop - 0.014 * S, L.pailH],
    [L.rPailBot - 0.012 * S, 0.024 * S],
    [0, 0.024 * S]
  ];
  const pailGeo = makeLatheProfile(pailPairs, 18);
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.052 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const milkGeo = new THREE.CylinderGeometry(L.rPailTop * 0.87, L.rPailTop * 0.84, 0.024 * S, 18);
  const bailGripGeo = makeLatheProfile([
    [0, -0.038 * S], [0.011 * S, -0.034 * S], [0.015 * S, 0], [0.011 * S, 0.034 * S], [0, 0.038 * S]
  ], 10);

  const matMilkFoam = makeCanvasDecal('mat_milk_foam_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.7, '#FFF7E4');
    grad.addColorStop(1, '#EFE2C6');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx - 8, cy - 6, rad * 0.54, 0.3, 4.4);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.02 });

  const bailPts = [];
  for (let bi = 0; bi <= 12; bi++) {
    const u = bi / 12;
    const ang = Math.PI * (1 - u);
    bailPts.push([
      Math.cos(ang) * (L.rPailTop + 0.006 * S),
      L.pailTopY + Math.sin(ang) * (L.bailDrop - 0.016 * S),
      0
    ]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 20, 8);

  const swingHosts = {};
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pailPivot = markNamedPart(mountPivotAtLocal(`pail_${tag}_pivot`, animGroup, [sx * L.hookSpanX, L.hookY, 0], {
      role: 'pendulum_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-28, 28], z: [-18, 18] },
      defaultOpenRatio: swingAmount
    }));
    const swingPitch = swingAmount * (sx > 0 ? 0.36 : -0.28);
    const swingRoll = swingAmount * (sx * 0.10);
    const pailOffset = makeOffsetGroup(pailPivot, `pail_${tag}_swing_offset`, {
      rot: [swingPitch, 0, swingRoll]
    });
    swingHosts[tag] = pailOffset;

    const linkCount = 6;
    const linkStep = (L.chainLen - 0.042 * S) / (linkCount - 1);
    for (let li = 0; li < linkCount; li++) {
      const link = makeMesh(`chain_${tag}_link_${li + 1}`, linkGeo, matIron);
      link.scale.set(0.88, 1.32, 0.88);
      link.rotation.y = (li % 2) * Math.PI * 0.5;
      link.position.set(0, -0.022 * S - li * linkStep, 0);
      pailOffset.add(link);
    }

    const sHook = markNamedPart(makeMesh(`yoke_shook_${tag}`, sHookGeo, matIron));
    sHook.position.set(0, -L.chainLen - 0.006 * S, 0);
    pailOffset.add(sHook);

    if (L.hasMilkPails) {
      const bail = makeMesh(`pail_bail_${tag}`, bailGeo, matIron);
      pailOffset.add(bail);

      const grip = makeMesh(`pail_bail_grip_${tag}`, bailGripGeo, matWood);
      grip.rotation.z = Math.PI * 0.5;
      grip.position.set(0, L.pailTopY + L.bailDrop - 0.016 * S, 0);
      pailOffset.add(grip);

      const pailMesh = markNamedPart(makeMesh(`milk_pail_${tag}`, pailGeo, matPailWood));
      pailMesh.position.set(0, L.pailBotY, 0);
      pailOffset.add(pailMesh);

      for (const [hIdx, hFrac] of [[1, 0.18], [2, 0.54], [3, 0.86]]) {
        const rAtH = L.rPailBot + (L.rPailTop - L.rPailBot) * hFrac;
        const hoopGeo = new THREE.TorusGeometry(rAtH + 0.005 * S, 0.0075 * S, 8, 22);
        const hoop = makeMesh(`pail_hoop_${tag}_${hIdx}`, hoopGeo, matIron);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.position.set(0, L.pailBotY + L.pailH * hFrac, 0);
        pailOffset.add(hoop);
        hoopGeo.dispose();

        const clasp = makeMesh(`pail_hoop_rivet_${tag}_${hIdx}`, rivetGeo, matBrass);
        clasp.position.set(0, L.pailBotY + L.pailH * hFrac, rAtH + 0.011 * S);
        pailOffset.add(clasp);
      }

      for (const ex of [-1, 1]) {
        const ear = makeMesh(`pail_ear_${tag}_${ex > 0 ? 'l' : 'r'}`, earGeo, matIron);
        ear.position.set(ex * (L.rPailTop + 0.003 * S), L.pailTopY - 0.014 * S, 0);
        pailOffset.add(ear);
      }

      const milkMesh = makeMesh(`pail_milk_fill_${tag}`, milkGeo, matMilk, false);
      milkMesh.position.set(0, L.pailTopY - 0.048 * S, 0);
      pailOffset.add(milkMesh);

      mountSurfaceDecal(`pail_milk_foam_${tag}`, milkMesh, matMilkFoam, [L.rPailTop * 1.56, L.rPailTop * 1.56], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035 * S,
        parent: pailOffset
      });
    }
  }

  linkGeo.dispose();
  sHookGeo.dispose();
  pailGeo.dispose();
  earGeo.dispose();
  milkGeo.dispose();
  bailGripGeo.dispose();
  bailGeo.dispose();
  rivetGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.yokeY + 0.056 * S, -0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', swingHosts.l, [0, L.pailSlotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', swingHosts.r, [0, L.pailSlotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(standGroup, {
    name: 'col_yoke_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_yoke_beam',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.yokeY + 0.006 * S, 0],
    halfExtents: [L.halfSpan + 0.03 * S, 0.055 * S, 0.085 * S],
    layer: 'prop'
  });
  if (L.hasMilkPails) {
    addAutoCollider(swingHosts.l, { name: 'col_pail_l', type: 'box', parentNode: swingHosts.l, layer: 'prop' });
    addAutoCollider(swingHosts.r, { name: 'col_pail_r', type: 'box', parentNode: swingHosts.r, layer: 'prop' });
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