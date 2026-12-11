// Asset: bamboo_strike_training_rack | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Hinged swinging bamboo culm strike target rack with makiwara pad, ballast stones & optional dojo lantern

export const meta = {
  id: 'bamboo_strike_training_rack',
  name: 'Bamboo Strike Training Rack',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'strike_target', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['dojo', 'bamboo', 'training', 'martial_arts', 'target', 'strike', 'rack', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front bullseye impact anchor on the swinging makiwara strike pad for hit VFX',
    top_stack: 'Top center of the timber lintel beam for dojo scrolls, plaques, or status VFX',
    slot_1: 'Side weapon-rest peg on the right upright for hanging practice swords or staffs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_jade',
      options: ['fresh_jade', 'cured_amber', 'charred_dojo']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    stalkCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasDojoLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    strikeRecoil: {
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
      label: 'Fresh Jade Dojo Rack',
      values: { colorway: 'fresh_jade', rackWidth: 1.16, stalkCount: 4, hasDojoLantern: true, strikeRecoil: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Novice Stand',
      values: { colorway: 'cured_amber', rackWidth: 0.90, stalkCount: 3, hasDojoLantern: false, strikeRecoil: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Master Five-Stalk Rack',
      values: { colorway: 'cured_amber', rackWidth: 1.50, stalkCount: 5, hasDojoLantern: true, strikeRecoil: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Sparring Recoil',
      values: { colorway: 'charred_dojo', rackWidth: 1.20, stalkCount: 4, hasDojoLantern: true, strikeRecoil: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Sparring Frame',
      values: { colorway: 'charred_dojo', rackWidth: 1.35, stalkCount: 5, hasDojoLantern: false, strikeRecoil: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_practice_bokken_stand',
    'stone_dojo_lantern_post',
    'straw_makiwara_strike_post',
    'dojo_gong_bell_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_jade', 'cured_amber', 'charred_dojo'], 'fresh_jade');
  const rackWidth = clamp(options.rackWidth, 0.90, 1.50, 1.16);
  const stalkCount = clampInt(options.stalkCount, 3, 5, 4);
  const hasDojoLantern = options.hasDojoLantern !== undefined ? Boolean(options.hasDojoLantern) : true;
  const strikeRecoil = clamp(options.strikeRecoil, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, stalkCount, hasDojoLantern, strikeRecoil, nightMode, scale: scaleVal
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
    fresh_jade: {
      wood: '#7E5332',
      bamboo: '#5B9A4A',
      straw: '#D8B774',
      rope: '#B89158',
      stone: '#737B86',
      iron: '#39404A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      crimson: '#C93B4B'
    },
    cured_amber: {
      wood: '#694124',
      bamboo: '#C59A4B',
      straw: '#DFC58A',
      rope: '#9E7442',
      stone: '#7E7972',
      iron: '#3E3B38',
      brass: '#E2B24E',
      glow: '#FFB347',
      crimson: '#B8333E'
    },
    charred_dojo: {
      wood: '#3E332C',
      bamboo: '#7D8B52',
      straw: '#C8AE76',
      rope: '#A98A5B',
      stone: '#5E6570',
      iron: '#2E343D',
      brass: '#C99642',
      glow: '#00E5FF',
      crimson: '#D64550'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_jade;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.66 * S;
  const runnerL = 0.78 * S;
  const runnerW = 0.115 * S;
  const runnerH = 0.085 * S;
  const postW = 0.095 * S;
  const postX = rackW * 0.5 - postW * 0.5;
  const lintelW = rackW + 0.34 * S;
  const lintelH = 0.115 * S;
  const lintelD = 0.125 * S;
  const lintelY = runnerH + rackH + lintelH * 0.38;
  const hingeY = runnerH + rackH - 0.15 * S;
  const innerSpan = Math.max(0.45 * S, (postX - postW * 0.5) * 2);
  const yokeW = innerSpan - 0.09 * S;
  const yokeDrop = 0.135 * S;
  const stalkLen = 0.94 * S;
  const rStalk = Math.min(0.044 * S, (yokeW - 0.08 * S) / (stalkCount * 2.45));
  const stalkPitch = stalkCount > 1 ? (yokeW - 0.06 * S - rStalk * 2) / (stalkCount - 1) : 0;
  const padLocalY = -yokeDrop - stalkLen * 0.47;
  const padW = (stalkCount - 1) * stalkPitch + rStalk * 2.45;
  const padH = 0.32 * S;
  const padD = rStalk * 2.65;
  const rAxle = 0.020 * S;
  const rRivet = 0.011 * S;
  const rLantern = 0.095 * S;
  const rStaff = 0.017 * S;

  const L = strictLayout({
    S, rackW, rackH, runnerL, runnerW, runnerH, postW, postX,
    lintelW, lintelH, lintelD, lintelY, hingeY, innerSpan,
    yokeW, yokeDrop, stalkLen, rStalk, stalkPitch,
    padLocalY, padW, padH, padD, rAxle, rRivet, rLantern, rStaff,
    stalkCount, hasDojoLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBamboo = makeMat('mat_bamboo_culm', 'primary_surface', {
    color: pal.bamboo, roughness: 0.44, metalness: 0.03, microTexture: true, microKind: 'wood', normalScale: 0.45
  });
  const matStraw = makeMat('mat_straw_pad', 'cloth_accent', {
    color: pal.straw, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.65
  });
  const matRope = makeMat('mat_hemp_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matStone = makeMat('mat_ballast_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCrimson = makeMat('mat_dojo_lacquer', 'cloth_accent', {
    color: pal.crimson, roughness: 0.42, metalness: 0.06
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_jade;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.bamboo);
    if (matByName.mat_straw_pad) matByName.mat_straw_pad.color.set(p.straw);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_ballast_stone) matByName.mat_ballast_stone.color.set(p.stone);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_dojo_lacquer) matByName.mat_dojo_lacquer.color.set(p.crimson);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.45);
    }
  });

  // 1. Primary Structural Frame: Twin Ground Runners, Ballast Stones & Uprights
  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.runnerL, 0.014 * S, 2, smoothVal, 0.94);
  const runnerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.012 * S, L.runnerH + 0.010 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const postGeo = makeRoundedBox(L.postW, L.rackH + 0.03 * S, L.postW, 0.014 * S, 2, smoothVal, 0.96);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.052 * S, L.postW + 0.016 * S, 0.008 * S, 1, 2.8));
  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.runnerW + 0.042 * S, 0.115 * S, 0.175 * S, 0.022 * S, 1, 2.2, 0.84)));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const runner = markNamedPart(makeMesh(`rack_runner_${tag}`, runnerGeo, matWood));
    runner.position.set(px, L.runnerH * 0.5, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`runner_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, runnerCapGeo, matIron);
      cap.position.set(px, L.runnerH * 0.5 + 0.004 * S, sz * (L.runnerL * 0.5 - 0.022 * S));
      animGroup.add(cap);
    }

    const ballast = markNamedPart(makeMesh(`ballast_stone_${tag}`, stoneGeo, matStone));
    ballast.position.set(px, L.runnerH + 0.048 * S, -L.runnerL * 0.30);
    ballast.rotation.y = sx * 0.04;
    animGroup.add(ballast);

    const stoneStrap = makeMesh(`ballast_strap_${tag}`, makeRoundedBox(L.runnerW + 0.052 * S, 0.026 * S, 0.036 * S, 0.005 * S, 1, 2.6), matIron);
    stoneStrap.position.set(px, L.runnerH + 0.092 * S, -L.runnerL * 0.30);
    animGroup.add(stoneStrap);

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.runnerH + L.rackH * 0.5, 0);
    animGroup.add(post);

    for (const [ci, cy] of [[1, L.runnerH + 0.08 * S], [2, L.hingeY], [3, L.runnerH + L.rackH - 0.04 * S]]) {
      const collar = makeMesh(`post_collar_${tag}_${ci}`, collarGeo, ci === 2 ? matIron : matBrass);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);

      const rv = makeMesh(`post_rivet_${tag}_${ci}`, rivetGeo, matBrass);
      rv.position.set(px, cy, L.postW * 0.5 + 0.012 * S);
      animGroup.add(rv);
    }

    // Front and rear diagonal knee braces embedded into runner and upright
    makeStrutBetween(
      `brace_front_${tag}`,
      [px, L.runnerH * 0.65, L.runnerL * 0.36],
      [px, L.runnerH + 0.42 * S, 0],
      0.028 * S, matWood, { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `brace_rear_${tag}`,
      [px, L.runnerH * 0.65, -L.runnerL * 0.24],
      [px, L.runnerH + 0.38 * S, 0],
      0.028 * S, matWood, { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }
  runnerGeo.dispose(); runnerCapGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); stoneGeo.dispose();

  // Lower cross-stretcher beam (inset in Z vs posts to prevent coplanar faces, well below hanging bamboo tips)
  const stretcherGeo = makeRoundedBox(L.rackW - L.postW * 0.4, 0.068 * S, L.postW - 0.024 * S, 0.010 * S, 2, smoothVal);
  const stretcher = markNamedPart(makeMesh('rack_lower_stretcher', stretcherGeo, matWood));
  stretcher.position.set(0, L.runnerH + 0.042 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // Sculpted upturned traditional dojo top lintel beam
  const halfLinW = L.lintelW * 0.5;
  const lintelPts = [
    [-halfLinW, 0.028 * S],
    [-halfLinW + 0.08 * S, -L.lintelH * 0.48],
    [halfLinW - 0.08 * S, -L.lintelH * 0.48],
    [halfLinW, 0.028 * S],
    [halfLinW - 0.05 * S, L.lintelH * 0.54],
    [0, L.lintelH * 0.44],
    [-halfLinW + 0.05 * S, L.lintelH * 0.54]
  ];
  const lintelGeo = makeBeveledExtrude(lintelPts, L.lintelD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const lintelMesh = markNamedPart(makeMesh('rack_top_lintel', lintelGeo, matWood));
  lintelMesh.position.set(0, L.lintelY, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  // Center dojo crest plaque on top lintel (front & rear detail) + glowing impact seal
  const crestFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.145 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const crestFront = markNamedPart(makeMesh('lintel_crest_plaque', crestFrameGeo, matCrimson));
  crestFront.position.set(0, L.lintelY + 0.01 * S, L.lintelD * 0.5 + 0.012 * S);
  animGroup.add(crestFront);

  const crestBack = makeMesh('lintel_back_plaque', crestFrameGeo, matIron);
  crestBack.position.set(0, L.lintelY + 0.01 * S, -L.lintelD * 0.5 - 0.012 * S);
  animGroup.add(crestBack);
  crestFrameGeo.dispose();

  const sealGem = markNamedPart(makeMesh('dojo_seal_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGlow, false));
  sealGem.position.set(0, L.lintelY + 0.01 * S, L.lintelD * 0.5 + 0.032 * S);
  animGroup.add(sealGem);

  const matBackPlaqueDecal = makeCanvasDecal('mat_dojo_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOJO 01', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('lintel_back_decal', crestBack, matBackPlaqueDecal, [0.20 * S, 0.11 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Horizontal forged-iron hinge axle spanning between both uprights
  const axleHalf = L.rackW * 0.5 + 0.042 * S;
  const axleProfile = [
    [0, -axleHalf],
    [L.rAxle * 1.35, -axleHalf],
    [L.rAxle * 1.35, -axleHalf + 0.022 * S],
    [L.rAxle, -axleHalf + 0.026 * S],
    [L.rAxle, axleHalf - 0.026 * S],
    [L.rAxle * 1.35, axleHalf - 0.022 * S],
    [L.rAxle * 1.35, axleHalf],
    [0, axleHalf]
  ];
  const axleGeo = makeLatheProfile(axleProfile, 12);
  const axleMesh = markNamedPart(makeMesh('hinge_axle_rod', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // 2. Kinetic Hinged Bamboo Strike Target Assembly (lever_pivot -> lever_recoil_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'strike_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 65] },
    defaultOpenRatio: strikeRecoil
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_recoil_offset', { rot: [strikeRecoil * 0.92, 0, 0] });

  // Iron yoke bar & twin pivot hanger brackets
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, 0.048 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const yokeMesh = markNamedPart(makeMesh('strike_yoke_bar', yokeGeo, matIron));
  yokeMesh.position.set(0, -L.yokeDrop, 0);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.yokeDrop + 0.036 * S, 0.044 * S, 0.007 * S, 1, 2.8));
  const bushingGeo = new THREE.CylinderGeometry(L.rAxle * 1.65, L.rAxle * 1.65, 0.048 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.yokeW * 0.5 - 0.036 * S);

    const bush = makeMesh(`hinge_bushing_${tag}`, bushingGeo, matBrass);
    bush.rotation.z = Math.PI * 0.5;
    bush.position.set(hx, 0, 0);
    leverOffset.add(bush);

    const hanger = makeMesh(`yoke_hanger_${tag}`, hangerGeo, matIron);
    hanger.position.set(hx, -L.yokeDrop * 0.5, 0);
    leverOffset.add(hanger);
  }
  hangerGeo.dispose(); bushingGeo.dispose();

  // Sculpted segmented bamboo culms with raised internode rings (closed watertight lathe profile)
  const bambooPairs = [[0, -L.stalkLen * 0.5]];
  const nodeSegs = 4;
  for (let n = 0; n < nodeSegs; n++) {
    const y0 = -L.stalkLen * 0.5 + (n / nodeSegs) * L.stalkLen;
    const y1 = -L.stalkLen * 0.5 + ((n + 1) / nodeSegs) * L.stalkLen;
    const yMid = (y0 + y1) * 0.5;
    const r0 = L.rStalk * (1.03 - n * 0.02);
    const rMid = L.rStalk * (0.94 - n * 0.02);
    const r1 = L.rStalk * (1.01 - n * 0.02);
    bambooPairs.push([r0, y0 + 0.006 * S]);
    bambooPairs.push([rMid, yMid]);
    bambooPairs.push([r1, y1 - 0.010 * S]);
    if (n < nodeSegs - 1) {
      bambooPairs.push([r1 * 1.12, y1 - 0.003 * S]);
      bambooPairs.push([r1 * 1.12, y1 + 0.003 * S]);
    }
  }
  bambooPairs.push([0, L.stalkLen * 0.5]);
  const bambooGeo = makeLatheProfile(bambooPairs, 12);

  const lashingLoopPts = [];
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    lashingLoopPts.push([Math.cos(a) * (L.rStalk * 1.18), 0, Math.sin(a) * (L.rStalk * 1.18)]);
  }
  const lashingGeo = makeTaperedTube(lashingLoopPts, 0.011 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.5 });

  const startX = -((L.stalkCount - 1) * L.stalkPitch) * 0.5;
  for (let i = 0; i < L.stalkCount; i++) {
    const sx = startX + i * L.stalkPitch;
    const stalk = markNamedPart(makeMesh(`bamboo_stalk_${i + 1}`, bambooGeo, matBamboo));
    stalk.position.set(sx, -L.yokeDrop - L.stalkLen * 0.5 + 0.02 * S, 0);
    stalk.rotation.set((rand() - 0.5) * 0.025, rand() * Math.PI * 2, (rand() - 0.5) * 0.025);
    leverOffset.add(stalk);

    const lashTop = makeMesh(`stalk_lashing_top_${i + 1}`, lashingGeo, matRope);
    lashTop.position.set(sx, -L.yokeDrop - 0.04 * S, 0);
    leverOffset.add(lashTop);

    const lashBot = makeMesh(`stalk_lashing_bot_${i + 1}`, lashingGeo, matRope);
    lashBot.position.set(sx, -L.yokeDrop - L.stalkLen + 0.10 * S, 0);
    leverOffset.add(lashBot);
  }
  bambooGeo.dispose(); lashingGeo.dispose();

  // Makiwara woven straw strike pad wrapped across center strike zone + bullseye decal
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.026 * S, 2, 2.25);
  const padMesh = markNamedPart(makeMesh('makiwara_strike_pad', padGeo, matStraw));
  padMesh.position.set(0, L.padLocalY, 0);
  leverOffset.add(padMesh);
  padGeo.dispose();

  // Twin perimeter hemp rope straps binding the strike pad
  const padStrapW = L.padW * 0.5 + 0.010 * S;
  const padStrapD = L.padD * 0.5 + 0.010 * S;
  const padStrapPts = [
    [-padStrapW, 0, padStrapD], [padStrapW, 0, padStrapD],
    [padStrapW, 0, -padStrapD], [-padStrapW, 0, -padStrapD]
  ];
  const padStrapGeo = makeTaperedTube(padStrapPts, 0.012 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.7 });
  for (const [si, sy] of [[1, L.padLocalY + L.padH * 0.32], [2, L.padLocalY - L.padH * 0.32]]) {
    const strap = makeMesh(`strike_pad_strap_${si}`, padStrapGeo, matRope);
    strap.position.set(0, sy, 0);
    leverOffset.add(strap);
  }
  padStrapGeo.dispose();

  // Rear timber stiffening battens behind the bamboo stalks (back_34 craftsmanship)
  const battenGeo = makeRoundedBox(L.padW - 0.04 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.6);
  for (const [bi, by] of [[1, -L.yokeDrop - 0.14 * S], [2, -L.yokeDrop - L.stalkLen + 0.16 * S]]) {
    const batten = makeMesh(`stalk_rear_batten_${bi}`, battenGeo, matWood);
    batten.position.set(0, by, -L.rStalk - 0.010 * S);
    leverOffset.add(batten);
  }
  battenGeo.dispose();

  // Circular Dojo Bullseye Strike Target Decal on Front of Makiwara Pad
  const matBullseyeDecal = makeCanvasDecal('mat_strike_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5EBD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B241E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.56, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F5EBD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.28, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.02 });

  const bullseyeDiam = Math.min(L.padW, L.padH) * 0.76;
  mountSurfaceDecal('strike_pad_bullseye', padMesh, matBullseyeDecal, [bullseyeDiam, bullseyeDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: leverOffset
  });

  // 3. Asymmetric Optional Structure: Side Dojo Lantern (+X) & Practice Bo-Staff Peg (-X)
  if (L.hasDojoLantern) {
    const armStartX = L.postX + L.postW * 0.45;
    const armEndX = L.postX + L.postW * 0.5 + 0.24 * S;
    const armY = L.lintelY - 0.16 * S;

    makeStrutBetween('lantern_arm_top', [armStartX, armY, 0], [armEndX, armY + 0.02 * S, 0], 0.015 * S, matIron, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_arm_brace', [armStartX, armY - 0.18 * S, 0], [armEndX - 0.05 * S, armY + 0.01 * S, 0], 0.012 * S, matIron, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_chain', [armEndX - 0.01 * S, armY + 0.01 * S, 0], [armEndX - 0.01 * S, armY - 0.10 * S, 0], 0.009 * S, matBrass, {
      embed: 0.01 * S, radialSeg: 6, parent: animGroup
    });

    const lx = armEndX - 0.01 * S;
    const ly = armY - 0.23 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, -0.02 * S], [L.rLantern * 1.18, -0.02 * S],
      [L.rLantern * 0.92, 0.032 * S], [0.022 * S, 0.055 * S], [0, 0.068 * S]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('dojo_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(lx, ly + 0.115 * S, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternCoreGeo = makeLatheProfile([
      [0, -0.105 * S], [L.rLantern * 0.72, -0.105 * S],
      [L.rLantern * 0.96, 0], [L.rLantern * 0.72, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const lanternCore = markNamedPart(makeMesh('dojo_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(lx, ly, 0);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.032 * S], [L.rLantern * 0.65, -0.032 * S],
      [L.rLantern * 0.98, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const lanternBase = makeMesh('dojo_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(lx, ly - 0.112 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    // Right-side (-X) practice bo-staff peg cradle + leaning practice staff
    const pegX = -L.postX - L.postW * 0.5;
    for (const [pi, py] of [[1, L.runnerH + 0.44 * S], [2, L.runnerH + 1.12 * S]]) {
      makeStrutBetween(`staff_peg_${pi}`, [pegX + 0.02 * S, py, 0], [pegX - 0.085 * S, py + 0.025 * S, 0], 0.013 * S, matBrass, {
        embed: 0.015 * S, radialSeg: 8, parent: animGroup
      });
    }
    const staffGeo = makeLatheProfile([
      [0, -0.66 * S], [L.rStaff, -0.65 * S], [L.rStaff * 1.05, 0], [L.rStaff, 0.65 * S], [0, 0.66 * S]
    ], 10);
    const staffMesh = markNamedPart(makeMesh('practice_bo_staff', staffGeo, matWood));
    staffMesh.position.set(pegX - 0.055 * S, L.runnerH + 0.78 * S, 0);
    staffMesh.rotation.z = 0.02;
    animGroup.add(staffMesh);
    staffGeo.dispose();
  }
  rivetGeo.dispose();

  // 4. Sockets & Colliders
  addSocket('interior_socket', leverOffset, [0, L.padLocalY, L.padD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.lintelY + L.lintelH * 0.5 + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.postX - L.postW * 0.5 - 0.055 * S, L.runnerH + 0.78 * S, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_strike_target',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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