// Asset: wooden_training_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_training_dummy',
  name: 'Wooden Training Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'recoil_hinge', 'customizable_colorway'],
  sceneTags: ['dungeon', 'training', 'dummy', 'wood', 'medieval', 'combat', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front chest bullseye impact anchor for hit sparks or status icons',
    top_stack: 'Crown of dummy head for hats, helmets, or overhead status markers',
    slot_1: 'Left crossbar arm tip (+X) for practice shields or parry targets',
    slot_2: 'Right crossbar arm tip (-X) for sparring weapons or hanging props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_guild',
      options: ['oak_guild', 'ironwood_barracks', 'sakura_dojo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.45,
      max: 2.05,
      step: 0.05
    },
    hasArmorAndShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    recoilAmount: {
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
      label: 'Oak Guild Dummy',
      values: { colorway: 'oak_guild', accentColor: '', dummyHeight: 1.72, hasArmorAndShield: true, recoilAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dojo Post',
      values: { colorway: 'sakura_dojo', accentColor: '', dummyHeight: 1.48, hasArmorAndShield: false, recoilAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Barracks Knight Dummy',
      values: { colorway: 'ironwood_barracks', accentColor: '', dummyHeight: 2.00, hasArmorAndShield: true, recoilAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Recoil Dummy',
      values: { colorway: 'ironwood_barracks', accentColor: '#FF9E2C', dummyHeight: 1.76, hasArmorAndShield: true, recoilAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unarmored Sparring Post',
      values: { colorway: 'sakura_dojo', accentColor: '#2F6FD6', dummyHeight: 1.68, hasArmorAndShield: false, recoilAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_weapon_rack',
    'straw_archery_target',
    'practice_wooden_sword',
    'barracks_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCurvedPatch,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_guild', 'ironwood_barracks', 'sakura_dojo'], 'oak_guild');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.45, 2.05, 1.72);
  const hasArmorAndShield = options.hasArmorAndShield !== undefined ? Boolean(options.hasArmorAndShield) : true;
  const recoilAmount = clamp(options.recoilAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasArmorAndShield, recoilAmount, nightMode, scale: scaleVal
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
    oak_guild: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      straw: '#D8BC84',
      leather: '#5A3A22',
      cloth: '#C93B4B',
      iron: '#3A414A',
      brass: '#D4A24C',
      stone: '#7A828E',
      glow: '#FF9E2C'
    },
    ironwood_barracks: {
      wood: '#6B523E',
      woodDark: '#47362A',
      straw: '#C5B084',
      leather: '#3E2A1E',
      cloth: '#2F6FD6',
      iron: '#2E343D',
      brass: '#B8C4D0',
      stone: '#666E7A',
      glow: '#00E5FF'
    },
    sakura_dojo: {
      wood: '#B47B4E',
      woodDark: '#7C4D2D',
      straw: '#E4CE9C',
      leather: '#6A4429',
      cloth: '#3B8C5A',
      iron: '#434A54',
      brass: '#DFB154',
      stone: '#848B96',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_guild;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = dummyHeight * S;
  const baseSpan = 0.76 * S;
  const baseBeamW = 0.115 * S;
  const baseBeamH = 0.088 * S;
  const baseSubBeamH = 0.076 * S;
  const hingeY = 0.24 * S;
  const rPostBot = 0.064 * S;
  const rPostTop = 0.052 * S;
  const torsoBotRelY = Math.max(0.30 * S, totalH * 0.34 - hingeY);
  const torsoH = totalH * 0.35;
  const torsoTopRelY = torsoBotRelY + torsoH;
  const torsoMidRelY = torsoBotRelY + torsoH * 0.5;
  const rTorsoBot = 0.168 * S;
  const rTorsoMid = 0.205 * S;
  const rTorsoTop = 0.184 * S;
  const armRelY = torsoBotRelY + torsoH * 0.72;
  const armHalfSpan = 0.52 * S;
  const rArm = 0.044 * S;
  const headRelY = torsoTopRelY + 0.165 * S;
  const rHead = 0.132 * S;
  const rTargetDisc = 0.138 * S;
  const rShield = 0.195 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, totalH, baseSpan, baseBeamW, baseBeamH, baseSubBeamH, hingeY,
    rPostBot, rPostTop, torsoBotRelY, torsoH, torsoTopRelY, torsoMidRelY,
    rTorsoBot, rTorsoMid, rTorsoTop, armRelY, armHalfSpan, rArm,
    headRelY, rHead, rTargetDisc, rShield, smoothVal
  });

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matStraw = makeMat('mat_dummy_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_dummy_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_dummy_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matGlow = makeMat('mat_dummy_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_guild;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_cloth) matByName.mat_dummy_cloth.color.set(cHex);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_stone) matByName.mat_dummy_stone.color.set(p.stone);
    if (matByName.mat_dummy_lantern_core) {
      matByName.mat_dummy_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_dummy_lantern_core, gHex, 1.45);
    }
  });

  // ---- 1. Static Cross-Timber Base Plinth ----
  const baseGroup = makeGroup('dummy_base_group');
  animGroup.add(baseGroup);

  const mainBeamGeo = makeRoundedBox(L.baseSpan, L.baseBeamH, L.baseBeamW, 0.014 * S, 2, L.smoothVal);
  const mainBeam = markNamedPart(makeMesh('base_beam_x', mainBeamGeo, matWoodDark));
  mainBeam.position.set(0, L.baseBeamH * 0.5, 0);
  baseGroup.add(mainBeam);
  mainBeamGeo.dispose();

  const subArmLen = (L.baseSpan - L.baseBeamW) * 0.5 + 0.014 * S;
  const subBeamGeo = makeRoundedBox(L.baseBeamW - 0.014 * S, L.baseSubBeamH, subArmLen, 0.012 * S, 2, L.smoothVal);
  for (const sz of [-1, 1]) {
    const subBeam = makeMesh(`base_beam_z_${sz > 0 ? 'f' : 'b'}`, subBeamGeo, matWoodDark);
    subBeam.position.set(0, L.baseSubBeamH * 0.5, sz * (L.baseBeamW * 0.5 + subArmLen * 0.5 - 0.014 * S));
    baseGroup.add(subBeam);
  }
  subBeamGeo.dispose();

  const capXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseBeamH + 0.012 * S, L.baseBeamW + 0.016 * S, 0.009 * S, 1, 3.0));
  const capZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW + 0.002 * S, L.baseSubBeamH + 0.012 * S, 0.056 * S, 0.009 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const capX = makeMesh(`base_cap_x_${sx > 0 ? 'l' : 'r'}`, capXGeo, matIron);
    capX.position.set(sx * (L.baseSpan * 0.5 - 0.022 * S), L.baseBeamH * 0.5 + 0.004 * S, 0);
    baseGroup.add(capX);
    const rv = makeMesh(`base_rivet_x_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx * (L.baseSpan * 0.5 - 0.022 * S), L.baseBeamH + 0.010 * S, 0);
    baseGroup.add(rv);
  }
  for (const sz of [-1, 1]) {
    const capZ = makeMesh(`base_cap_z_${sz > 0 ? 'f' : 'b'}`, capZGeo, matIron);
    capZ.position.set(0, L.baseSubBeamH * 0.5 + 0.004 * S, sz * (L.baseSpan * 0.5 - 0.022 * S));
    baseGroup.add(capZ);
    const rv = makeMesh(`base_rivet_z_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
    rv.position.set(0, L.baseSubBeamH + 0.010 * S, sz * (L.baseSpan * 0.5 - 0.022 * S));
    baseGroup.add(rv);
  }
  capXGeo.dispose();
  capZGeo.dispose();

  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.125 * S, 0],
    [0.125 * S, 0.032 * S],
    [0.105 * S, 0.055 * S],
    [0.092 * S, 0.155 * S],
    [0.104 * S, 0.175 * S],
    [0.088 * S, 0.195 * S],
    [0, 0.195 * S]
  ], 14));
  const pedestalMesh = markNamedPart(makeMesh('base_iron_pedestal', pedestalGeo, matIron));
  pedestalMesh.position.set(0, L.baseBeamH - 0.015 * S, 0);
  baseGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const braceAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  for (const [bi, ang] of braceAngles.entries()) {
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const pA = [cx * (L.baseSpan * 0.36), L.baseSubBeamH * 0.72, cz * (L.baseSpan * 0.36)];
    const pB = [cx * (0.082 * S), L.hingeY - 0.035 * S, cz * (0.082 * S)];
    makeStrutBetween(`base_brace_${bi + 1}`, pA, pB, [0.024 * S, 0.021 * S], matWood, {
      embed: 0.020 * S, radialSeg: 8, parent: baseGroup
    });
  }

  const springRingGeo = new THREE.TorusGeometry(0.082 * S, 0.014 * S, 8, 16);
  for (const [si, sy] of [[1, L.hingeY - 0.026 * S], [2, L.hingeY], [3, L.hingeY + 0.026 * S]]) {
    const ring = makeMesh(`recoil_spring_ring_${si}`, springRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, sy, 0);
    baseGroup.add(ring);
  }
  springRingGeo.dispose();

  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.105 * S, 0.14 * S, 0.018 * S, 1, 2.2)));
  const stoneWeight = makeMesh('base_counterweight_stone', stoneGeo, matStone);
  stoneWeight.position.set(-0.22 * S, 0.052 * S, -0.22 * S);
  stoneWeight.rotation.y = 0.42;
  baseGroup.add(stoneWeight);
  stoneGeo.dispose();

  // ---- 2. Articulated Recoil Hinge (`lever_pivot` -> `leverOffset`) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-34, 34], z: [-22, 22] },
    defaultOpenRatio: recoilAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_recoil_offset', {
    rot: [-recoilAmount * 0.44, 0, recoilAmount * 0.08]
  });

  const postTopRelY = L.headRelY + 0.02 * S;
  const postGeo = makeLatheProfile([
    [0, -0.04 * S],
    [L.rPostBot, -0.04 * S],
    [L.rPostBot, L.torsoBotRelY],
    [L.rPostTop, L.torsoTopRelY],
    [L.rPostTop * 0.92, postTopRelY],
    [0, postTopRelY]
  ], 12);
  const postMesh = markNamedPart(makeMesh('dummy_center_post', postGeo, matWoodDark));
  leverOffset.add(postMesh);
  postGeo.dispose();

  // ---- 3. Sculpted Barrel Torso & Iron Hoops ----
  const torsoGeo = makeLatheProfile([
    [0, L.torsoBotRelY],
    [L.rTorsoBot * 0.86, L.torsoBotRelY],
    [L.rTorsoBot, L.torsoBotRelY + L.torsoH * 0.08],
    [L.rTorsoMid, L.torsoBotRelY + L.torsoH * 0.46],
    [L.rTorsoMid * 0.98, L.torsoBotRelY + L.torsoH * 0.72],
    [L.rTorsoTop, L.torsoTopRelY - L.torsoH * 0.06],
    [L.rTorsoTop * 0.82, L.torsoTopRelY],
    [0, L.torsoTopRelY]
  ], 18);
  const torsoMesh = markNamedPart(makeMesh('dummy_torso_barrel', torsoGeo, matWood));
  leverOffset.add(torsoMesh);
  torsoGeo.dispose();

  const evalTorsoR = (y) => {
    const t = clamp((y - L.torsoBotRelY) / L.torsoH, 0, 1, 0.5);
    return L.rTorsoBot + Math.sin(t * Math.PI) * (L.rTorsoMid - L.rTorsoBot) + t * (L.rTorsoTop - L.rTorsoBot) * 0.6;
  };

  for (const [hi, hyFrac] of [[1, 0.14], [2, 0.86]]) {
    const hy = L.torsoBotRelY + L.torsoH * hyFrac;
    const rHoop = evalTorsoR(hy) + 0.006 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rHoop - 0.008 * S, -0.022 * S],
      [rHoop + 0.009 * S, -0.020 * S],
      [rHoop + 0.009 * S, 0.020 * S],
      [rHoop - 0.008 * S, 0.022 * S]
    ], 18));
    const hoop = makeMesh(`torso_iron_hoop_${hi}`, hoopGeo, matIron);
    hoop.position.set(0, hy, 0);
    leverOffset.add(hoop);
    hoopGeo.dispose();

    for (const [ri, rAng] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const rv = makeMesh(`torso_hoop_${hi}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(rAng) * (rHoop + 0.011 * S), hy, Math.cos(rAng) * (rHoop + 0.011 * S));
      leverOffset.add(rv);
    }
  }

  const ropeWrapGeo = wrapRibbonOnSurface(
    (y) => evalTorsoR(y) + 0.004 * S,
    L.torsoBotRelY + L.torsoH * 0.18,
    L.torsoBotRelY + L.torsoH * 0.34,
    { turns: 3.5, samples: 44, thickness: 0.014 * S, width: 0.016 * S, embed: 0.003 * S, profile: 'round' }
  );
  const ropeWrapMesh = markNamedPart(makeMesh('torso_waist_rope', ropeWrapGeo, matStraw));
  leverOffset.add(ropeWrapMesh);
  ropeWrapGeo.dispose();

  const strawCuffGeo = makeSmoothBlob(L.rTorsoBot * 0.92, {
    wSeg: 14, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.08, scaleY: 0.34, scaleZ: 1.04, seed: 11
  });
  const strawCuff = makeMesh('torso_straw_padding', strawCuffGeo, matStraw);
  strawCuff.position.set(0, L.torsoBotRelY + 0.018 * S, 0);
  leverOffset.add(strawCuff);
  strawCuffGeo.dispose();

  // ---- 4. Front Target Plaque + Bullseye Decal & Rear Leather Harness ----
  const discPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    discPts.push([Math.cos(a) * L.rTargetDisc, Math.sin(a) * L.rTargetDisc]);
  }
  const targetDiscGeo = makeBeveledExtrude(discPts, 0.026 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
  const targetDisc = markNamedPart(makeMesh('chest_target_plaque', targetDiscGeo, matWoodDark));
  targetDisc.position.set(0, L.torsoMidRelY + 0.015 * S, L.rTorsoMid + 0.002 * S);
  leverOffset.add(targetDisc);
  targetDiscGeo.dispose();

  const matBullseyeDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    const rings = [
      [1.00, '#FFF6E5'],
      [0.78, '#C93B4B'],
      [0.56, '#FFF6E5'],
      [0.34, '#C93B4B'],
      [0.16, '#D4A24C']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(58, 36, 18, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.72, cy - rMax * 0.18);
    ctx2d.lineTo(cx + rMax * 0.55, cy + rMax * 0.24);
    ctx2d.moveTo(cx - rMax * 0.32, cy + rMax * 0.44);
    ctx2d.lineTo(cx + rMax * 0.42, cy - rMax * 0.38);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('chest_bullseye_decal', targetDisc, matBullseyeDecal, [L.rTargetDisc * 1.78, L.rTargetDisc * 1.78], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.17 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const rearPlate = makeMesh('torso_rear_harness_plate', rearPlateGeo, matLeather);
  rearPlate.position.set(0, L.torsoMidRelY + 0.02 * S, -(L.rTorsoMid - 0.004 * S));
  leverOffset.add(rearPlate);
  rearPlateGeo.dispose();

  const rearBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const rearBuckle = makeMesh('torso_rear_buckle', rearBuckleGeo, matBrass);
  rearBuckle.position.set(0, L.torsoMidRelY + 0.02 * S, -(L.rTorsoMid + 0.012 * S));
  leverOffset.add(rearBuckle);
  rearBuckleGeo.dispose();

  // ---- 5. Side Rune Lantern Bracket (Night Mode Accent <= 5%) ----
  const lanternBracketX = -(L.rTorsoMid + 0.085 * S);
  const lanternY = L.torsoBotRelY + L.torsoH * 0.38;
  makeStrutBetween(
    'lantern_iron_bracket',
    [-(L.rTorsoMid - 0.015 * S), lanternY + 0.075 * S, 0.02 * S],
    [lanternBracketX, lanternY + 0.075 * S, 0.02 * S],
    0.011 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.036 * S, 0.024 * S],
    [0.014 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 10));
  const lanternTop = makeMesh('lantern_cap_top', lanternCapGeo, matIron);
  lanternTop.position.set(lanternBracketX, lanternY + 0.036 * S, 0.02 * S);
  leverOffset.add(lanternTop);
  const lanternBot = makeMesh('lantern_cap_bot', lanternCapGeo, matIron);
  lanternBot.rotation.x = Math.PI;
  lanternBot.position.set(lanternBracketX, lanternY - 0.036 * S, 0.02 * S);
  leverOffset.add(lanternBot);
  lanternCapGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lanternCore = markNamedPart(makeMesh('lantern_rune_core', lanternCoreGeo, matGlow, false));
  lanternCore.scale.set(0.85, 1.18, 0.85);
  lanternCore.position.set(lanternBracketX, lanternY, 0.02 * S);
  leverOffset.add(lanternCore);
  lanternCoreGeo.dispose();

  // ---- 6. Articulated Crossbar Arms (`arm_bar_pivot`) ----
  const armBarPivot = markNamedPart(mountPivotAtLocal('arm_bar_pivot', leverOffset, [0, L.armRelY, 0], {
    role: 'crossbar_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const armGeo = makeLatheProfile([
    [0, -L.armHalfSpan],
    [L.rArm * 0.88, -L.armHalfSpan],
    [L.rArm * 1.06, -L.armHalfSpan + 0.04 * S],
    [L.rArm, -L.armHalfSpan * 0.55],
    [L.rArm * 1.08, 0],
    [L.rArm, L.armHalfSpan * 0.55],
    [L.rArm * 1.06, L.armHalfSpan - 0.04 * S],
    [L.rArm * 0.88, L.armHalfSpan],
    [0, L.armHalfSpan]
  ], 12);
  const armBarMesh = markNamedPart(makeMesh('dummy_arm_crossbar', armGeo, matWood));
  armBarMesh.rotation.z = -Math.PI * 0.5;
  armBarPivot.add(armBarMesh);
  armGeo.dispose();

  const armCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rArm * 0.92, -0.024 * S],
    [L.rArm * 1.38, -0.022 * S],
    [L.rArm * 1.38, 0.022 * S],
    [L.rArm * 0.92, 0.024 * S]
  ], 12));
  const armCuffGeo = makeLatheProfile([
    [0, -0.068 * S],
    [L.rArm * 1.24, -0.062 * S],
    [L.rArm * 1.32, 0],
    [L.rArm * 1.24, 0.062 * S],
    [0, 0.068 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`arm_shoulder_collar_${sx > 0 ? 'l' : 'r'}`, armCollarGeo, matIron);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(sx * (L.rTorsoTop + 0.010 * S), 0, 0);
    armBarPivot.add(collar);

    const cuff = makeMesh(`arm_strike_cuff_${sx > 0 ? 'l' : 'r'}`, armCuffGeo, matStraw);
    cuff.rotation.z = -Math.PI * 0.5;
    cuff.position.set(sx * (L.armHalfSpan - 0.115 * S), 0, 0);
    armBarPivot.add(cuff);
  }
  armCollarGeo.dispose();
  armCuffGeo.dispose();

  // ---- 7. Stylized Dummy Head, Neck Scarf & Stitched Face ----
  const headGeo = makeLatheProfile([
    [0, -L.rHead * 0.96],
    [L.rHead * 0.62, -L.rHead * 0.92],
    [L.rHead * 0.96, -L.rHead * 0.45],
    [L.rHead * 1.02, 0.05 * L.rHead],
    [L.rHead * 0.94, 0.58 * L.rHead],
    [L.rHead * 0.55, 0.94 * L.rHead],
    [0, 1.04 * L.rHead]
  ], 16);
  const headMesh = markNamedPart(makeMesh('dummy_head', headGeo, matStraw));
  headMesh.position.set(0, L.headRelY, 0);
  headMesh.rotation.z = (rand() - 0.5) * 0.08;
  leverOffset.add(headMesh);
  headGeo.dispose();

  const matFaceDecal = makeCanvasDecal('mat_dummy_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2414';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    const drawX = (cx, cy, r) => {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - r, cy - r);
      ctx2d.lineTo(cx + r, cy + r);
      ctx2d.moveTo(cx + r, cy - r);
      ctx2d.lineTo(cx - r, cy + r);
      ctx2d.stroke();
    };
    drawX(w * 0.34, h * 0.42, 18);
    drawX(w * 0.66, h * 0.42, 18);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.75, w * 0.66, h * 0.68);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    for (const sx of [0.42, 0.50, 0.58]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * sx, h * 0.65);
      ctx2d.lineTo(w * sx, h * 0.76);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.85, metalness: 0.0 });
  mountSurfaceDecal('dummy_stitched_face', headMesh, matFaceDecal, [L.rHead * 1.25, L.rHead * 1.15], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: leverOffset
  });

  const scarfRingGeo = new THREE.TorusGeometry(L.rHead * 0.68, 0.026 * S, 10, 18);
  const scarfRing = markNamedPart(makeMesh('dummy_neck_scarf', scarfRingGeo, matCloth));
  scarfRing.rotation.x = Math.PI * 0.5;
  scarfRing.position.set(0, L.torsoTopRelY + 0.038 * S, 0);
  leverOffset.add(scarfRing);
  scarfRingGeo.dispose();

  for (const [ti, tx, tz, len] of [[1, 0.036 * S, -0.08 * S, 0.19 * S], [2, -0.028 * S, -0.085 * S, 0.15 * S]]) {
    const tailGeo = makeTaperedTube(
      [[tx, L.torsoTopRelY + 0.032 * S, tz], [tx * 1.3, L.torsoTopRelY - len * 0.45, tz - 0.04 * S], [tx * 1.6, L.torsoTopRelY - len, tz - 0.06 * S]],
      [0.024 * S, 0.032 * S, 0.018 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] }
    );
    const tail = makeMesh(`dummy_scarf_tail_${ti}`, tailGeo, matCloth);
    leverOffset.add(tail);
    tailGeo.dispose();
  }

  // ---- 8. Optional Armor, Buckler Shield, Sparring Baton & Embedded Arrow ----
  let headTopY = L.headRelY + L.rHead * 1.05;
  if (hasArmorAndShield) {
    const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.018 * S],
      [L.rHead * 1.04, 0.015 * S],
      [L.rHead * 1.22, -0.008 * S],
      [L.rHead * 1.22, -0.024 * S],
      [L.rHead * 1.08, -0.022 * S],
      [L.rHead * 1.02, 0.048 * S],
      [L.rHead * 0.72, 0.102 * S],
      [0.018 * S, 0.125 * S],
      [0, 0.125 * S]
    ], 16));
    const helmMesh = markNamedPart(makeMesh('dummy_pot_helmet', helmGeo, matIron));
    helmMesh.position.set(0, L.headRelY + L.rHead * 0.36, 0);
    helmMesh.rotation.set(-0.08, 0, 0.11);
    leverOffset.add(helmMesh);
    helmGeo.dispose();

    const helmSpike = makeMesh('dummy_helmet_finial', rivetGeo, matBrass);
    helmSpike.scale.set(1.5, 2.2, 1.5);
    helmSpike.position.set(-0.015 * S, L.headRelY + L.rHead * 0.36 + 0.132 * S, -0.010 * S);
    leverOffset.add(helmSpike);
    headTopY = L.headRelY + L.rHead * 0.36 + 0.155 * S;

    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.14 * S, 0.018 * S, 0.045 * S, 0.032 * S, { segX: 8, segY: 6, oval: 0.75 }));
    const pauldronMesh = markNamedPart(makeMesh('dummy_shoulder_pauldron', pauldronGeo, matLeather));
    pauldronMesh.position.set(-(L.rTorsoTop + 0.035 * S), L.armRelY + 0.048 * S, 0);
    pauldronMesh.rotation.set(0, -Math.PI * 0.5, 0.42);
    leverOffset.add(pauldronMesh);
    pauldronGeo.dispose();

    const shieldPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      shieldPts.push([Math.cos(a) * L.rShield, Math.sin(a) * L.rShield]);
    }
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.028 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 });
    const shieldMesh = markNamedPart(makeMesh('arm_practice_buckler', shieldGeo, matWoodDark));
    shieldMesh.position.set(L.armHalfSpan - 0.115 * S, 0, L.rArm + 0.028 * S);
    armBarPivot.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield - 0.006 * S, 0.015 * S, 8, 20);
    const shieldRim = makeMesh('arm_buckler_rim', shieldRimGeo, matIron);
    shieldRim.position.set(L.armHalfSpan - 0.115 * S, 0, L.rArm + 0.032 * S);
    armBarPivot.add(shieldRim);
    shieldRimGeo.dispose();

    const shieldBossGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.044 * S, 12, 8));
    const shieldBoss = makeMesh('arm_buckler_boss', shieldBossGeo, matBrass);
    shieldBoss.scale.set(1, 1, 0.55);
    shieldBoss.position.set(L.armHalfSpan - 0.115 * S, 0, L.rArm + 0.048 * S);
    armBarPivot.add(shieldBoss);
    shieldBossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_buckler_heraldry', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5B3A1E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = clothHex;
      ctx2d.fillRect(w * 0.42, 0, w * 0.16, h);
      ctx2d.fillRect(0, h * 0.42, w, h * 0.16);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.68, metalness: 0.05 });
    mountSurfaceDecal('arm_buckler_emblem', shieldMesh, matShieldDecal, [L.rShield * 1.72, L.rShield * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: armBarPivot
    });

    const batonX = -(L.armHalfSpan - 0.05 * S);
    const batonGeo = makeRoundedBox(0.036 * S, 0.46 * S, 0.022 * S, 0.007 * S, 1, 2.4, 0.82);
    const batonMesh = markNamedPart(makeMesh('arm_sparring_baton', batonGeo, matWood));
    batonMesh.position.set(batonX, 0.14 * S, 0.065 * S);
    batonMesh.rotation.set(0.32, 0, 0.14);
    armBarPivot.add(batonMesh);
    batonGeo.dispose();

    const batonGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.8));
    const batonGuard = makeMesh('arm_baton_guard', batonGuardGeo, matIron);
    batonGuard.position.set(batonX + 0.02 * S, -0.02 * S, 0.015 * S);
    batonGuard.rotation.set(0.32, 0, 0.14);
    armBarPivot.add(batonGuard);
    batonGuardGeo.dispose();

    makeStrutBetween(
      'embedded_practice_arrow',
      [0.095 * S, L.torsoTopRelY - 0.075 * S, L.rTorsoMid * 0.72],
      [0.245 * S, L.torsoTopRelY + 0.065 * S, L.rTorsoMid + 0.145 * S],
      0.008 * S, matWoodDark, { embed: 0.025 * S, radialSeg: 6, parent: leverOffset }
    );
    const fletchGeo = makeRoundedBox(0.032 * S, 0.065 * S, 0.005 * S, 0.002 * S, 1, 2.2);
    const fletchMesh = makeMesh('practice_arrow_fletching', fletchGeo, matCloth);
    fletchMesh.position.set(0.232 * S, L.torsoTopRelY + 0.052 * S, L.rTorsoMid + 0.132 * S);
    fletchMesh.rotation.set(0.58, 0.42, -0.64);
    leverOffset.add(fletchMesh);
    fletchGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', leverOffset, [0, L.torsoMidRelY + 0.015 * S, L.rTorsoMid + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'pickup']
  });
  addSocket('top_stack', leverOffset, [0, headTopY, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', armBarPivot, [L.armHalfSpan, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['shield', 'prop_small', 'vfx_impact']
  });
  addSocket('slot_2', armBarPivot, [-L.armHalfSpan, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['weapon_melee', 'prop_small', 'vfx_impact']
  });

  addAutoCollider(baseGroup, {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_dummy_body',
    type: 'capsule',
    parentNode: leverOffset,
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