// Asset: arena_wood_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m stylized timber arena gate with zeroed double-leaf hinges, hollow passage, and overhead braziers.
// Strict 2.000m X grid lock, seamless flat mating faces, and full-arc overhead clearance.

export const meta = {
  id: 'arena_wood_gate',
  name: 'Arena Wood Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['arena', 'wood', 'gate', 'palisade', 'medieval', 'modular', 'fence', 'gladiator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall/palisade mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular wall/palisade mating anchor at x = +1.0m',
    top_stack: 'Top center of overhead timber lintel for flags, trophies, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'nordic_pine', 'charred_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'spiked_palisade',
      options: ['spiked_palisade', 'crowned_lintel', 'battlement_beam']
    },
    hasBraziersAndCrest: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Gladiator Oak Gate',
      values: {
        colorway: 'gladiator_oak',
        accentColor: '',
        wallHeight: 3.0,
        topTrimStyle: 'spiked_palisade',
        hasBraziersAndCrest: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Timber Battlement Gate',
      values: {
        colorway: 'nordic_pine',
        accentColor: '',
        wallHeight: 2.6,
        topTrimStyle: 'battlement_beam',
        hasBraziersAndCrest: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Open Arena Entry',
      values: {
        colorway: 'gladiator_oak',
        accentColor: '',
        wallHeight: 3.4,
        topTrimStyle: 'crowned_lintel',
        hasBraziersAndCrest: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Siege Arena Gate',
      values: {
        colorway: 'charred_siege',
        accentColor: '#FF9E2C',
        wallHeight: 3.2,
        topTrimStyle: 'spiked_palisade',
        hasBraziersAndCrest: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Nordic Crowned Gate',
      values: {
        colorway: 'nordic_pine',
        accentColor: '#C93B4B',
        wallHeight: 2.8,
        topTrimStyle: 'crowned_lintel',
        hasBraziersAndCrest: false,
        openAmount: 0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arena_palisade_wall',
    'arena_corner_watchtower',
    'gladiator_weapon_rack',
    'arena_iron_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'nordic_pine', 'charred_siege'], 'gladiator_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const topTrimStyle = pick(options.topTrimStyle, ['spiked_palisade', 'crowned_lintel', 'battlement_beam'], 'spiked_palisade');
  const hasBraziersAndCrest = options.hasBraziersAndCrest !== undefined ? Boolean(options.hasBraziersAndCrest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, topTrimStyle, hasBraziersAndCrest, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    gladiator_oak: {
      wood: '#946238',
      woodDark: '#6B4223',
      stone: '#7E848E',
      iron: '#39404A',
      brass: '#D4A24C',
      banner: '#C93B4B',
      flame: '#FF9E2C'
    },
    nordic_pine: {
      wood: '#A97C50',
      woodDark: '#7A5434',
      stone: '#6D7682',
      iron: '#3B4450',
      brass: '#C8A45C',
      banner: '#2F6FD6',
      flame: '#FF9E2C'
    },
    charred_siege: {
      wood: '#5A4333',
      woodDark: '#3E2E24',
      stone: '#585F6B',
      iron: '#2E343D',
      brass: '#C9923E',
      banner: '#A8323E',
      flame: '#FF7B29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
  const accentHex = resolveHex(accentColor, pal.flame);
  const bannerHex = resolveHex(accentColor, pal.banner);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.34;
  const plinthH = 0.36;
  const postW = 0.32;
  const doorW = wallW - postW * 2;
  const doorH = Math.min(2.12, wallH - 0.56);
  const lintelBotY = doorH;
  const lintelH = 0.34;
  const lintelTopY = lintelBotY + lintelH;
  const sillH = 0.048;
  const leafW = doorW * 0.5 - 0.032;
  const leafH = doorH - sillH - 0.032;
  const leafD = 0.068;
  const hingeX = doorW * 0.5 - 0.024;
  const hingeZ = wallD * 0.5 - 0.056;

  const L = strictLayout({
    wallW, wallH, wallD, plinthH, postW, doorW, doorH,
    lintelBotY, lintelH, lintelTopY, sillH, leafW, leafH, leafD,
    hingeX, hingeZ,
    smooth: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matWoodDark = makeMat('mat_arena_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03
  });
  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
    color: bannerHex, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matFlame = makeMat('mat_arena_flame', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.06,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    const bHex = rHex(applied.accentColor, p.banner);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_wood_dark) matByName.mat_arena_wood_dark.color.set(p.woodDark);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(bHex);
    if (matByName.mat_arena_flame) {
      matByName.mat_arena_flame.color.set(fHex);
      setDayEmissive(matByName.mat_arena_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_arena_flame, fHex, 1.50);
    }
  });

  const postH = L.wallH - L.plinthH - 0.10;
  const plinthGeo = makeRoundedBox(L.postW, L.plinthH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const postGeo = makeRoundedBox(L.postW, postH, L.wallD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.016, 0.10, L.wallD + 0.05, 0.016, { segments: 1, smoothness: 2.5, taper: 0.84 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.014, 0.072, L.wallD + 0.028, 0.008, 1, 2.8));
  const studGeo = new THREE.SphereGeometry(0.014, 7, 6);

  const postNodes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const cx = sgn * (L.wallW * 0.5 - L.postW * 0.5);
    const trimCx = cx - sgn * 0.004;

    const plinth = markNamedPart(makeMesh(`gate_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(cx, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matWood));
    post.position.set(cx, L.plinthH + postH * 0.5, 0);
    animGroup.add(post);
    postNodes.push([tag, plinth, post]);

    const cap = markNamedPart(makeMesh(`gate_post_cap_${tag}`, postCapGeo, matIron));
    cap.position.set(trimCx, L.plinthH + postH + 0.05, 0);
    animGroup.add(cap);

    for (const [ci, cy] of [[1, L.plinthH + 0.12], [2, L.doorH - 0.14]]) {
      const collar = makeMesh(`post_iron_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(trimCx, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const stud = makeMesh(`post_stud_${tag}_${ci}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
        stud.position.set(trimCx, cy, sz * (L.wallD * 0.5 + 0.016));
        animGroup.add(stud);
      }
    }

    const braceA = [sgn * (L.doorW * 0.5 - 0.01), L.doorH - 0.28, 0];
    const braceB = [sgn * (L.doorW * 0.5 - 0.28), L.doorH + 0.02, 0];
    makeStrutBetween(`gate_knee_brace_${tag}`, braceA, braceB, [0.042, 0.042], matWoodDark, {
      embed: 0.022, radialSeg: 6, parent: animGroup
    });
  }
  plinthGeo.dispose();
  postGeo.dispose();
  postCapGeo.dispose();
  collarGeo.dispose();

  const sillGeo = makeRoundedBox(L.doorW - 0.004, L.sillH, L.wallD - 0.03, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', sillGeo, matStone));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const lintelGeo = makeRoundedBox(L.doorW, L.lintelH, L.wallD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const lintelMesh = markNamedPart(makeMesh('gate_lintel_beam', lintelGeo, matWood));
  lintelMesh.position.set(0, L.lintelBotY + L.lintelH * 0.5, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const fasciaW = L.wallW - 0.016;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, 0.088, L.wallD + 0.056, 0.012, 1, 2.6));
  const fasciaMesh = markNamedPart(makeMesh('gate_lintel_fascia', fasciaGeo, matWoodDark));
  fasciaMesh.position.set(0, L.lintelTopY + 0.044, 0);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const lintelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.lintelH + 0.02, L.wallD + 0.026, 0.008, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const plate = makeMesh(`lintel_strap_${tag}`, lintelPlateGeo, matIron);
    plate.position.set(sgn * (L.doorW * 0.5 - 0.14), L.lintelBotY + L.lintelH * 0.5, 0);
    animGroup.add(plate);
  }
  lintelPlateGeo.dispose();

  const topBaseY = L.lintelTopY + 0.088;
  const topAvailH = Math.max(0.24, L.wallH - topBaseY);
  if (topTrimStyle === 'spiked_palisade') {
    const stakeCount = 7;
    const spanW = L.doorW - 0.14;
    const rStake = 0.056;
    const stakeH = Math.max(0.32, topAvailH + 0.12);
    const stakeGeo = makeLatheProfile([
      [0, 0],
      [rStake, 0],
      [rStake * 0.96, stakeH * 0.64],
      [rStake * 0.52, stakeH * 0.86],
      [0, stakeH]
    ], 8);
    for (let i = 0; i < stakeCount; i++) {
      const t = i / (stakeCount - 1);
      const sx = -spanW * 0.5 + t * spanW;
      const archBoost = Math.cos((t - 0.5) * Math.PI) * 0.12;
      const stake = makeMesh(`palisade_stake_${i + 1}`, stakeGeo, i % 2 === 0 ? matWood : matWoodDark);
      stake.position.set(sx, topBaseY - 0.02, 0);
      stake.scale.set(1, 1 + archBoost, 1);
      stake.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
      animGroup.add(stake);
    }
    stakeGeo.dispose();

    const tieBeam = makeMesh('palisade_tie_beam', makeRoundedBox(L.doorW - 0.04, 0.064, L.wallD * 0.56, 0.010, 1, 2.6), matIron);
    tieBeam.position.set(0, topBaseY + 0.11, 0);
    animGroup.add(tieBeam);
  } else if (topTrimStyle === 'crowned_lintel') {
    const crownH = Math.max(0.28, topAvailH + 0.08);
    const crownPts = [
      [-L.doorW * 0.48, 0],
      [L.doorW * 0.48, 0],
      [L.doorW * 0.34, crownH * 0.72],
      [0, crownH],
      [-L.doorW * 0.34, crownH * 0.72]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.wallD - 0.04, 0.016, {
      axis: 'z', cornerRadius: 0.016, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('gate_crown_pediment', crownGeo, matWoodDark));
    crownMesh.position.set(0, topBaseY - 0.015, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const apexFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
    const apexFinial = makeMesh('gate_crown_finial', apexFinialGeo, matBrass);
    apexFinial.position.set(0, topBaseY + crownH + 0.03, 0);
    apexFinial.scale.set(0.85, 1.35, 0.85);
    animGroup.add(apexFinial);
    apexFinialGeo.dispose();
  } else {
    const merlonW = 0.24;
    const merlonH = Math.max(0.22, topAvailH + 0.04);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, L.wallD - 0.02, 0.012, 1, 2.6));
    const capSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.03, 0.042, L.wallD + 0.02, 0.008, 1, 2.8));
    for (const [mi, mx] of [[1, -0.46], [2, 0], [3, 0.46]]) {
      const m = makeMesh(`gate_merlon_${mi}`, merlonGeo, matWood);
      m.position.set(mx, topBaseY + merlonH * 0.5 - 0.01, 0);
      animGroup.add(m);
      const mc = makeMesh(`gate_merlon_cap_${mi}`, capSlabGeo, matIron);
      mc.position.set(mx, topBaseY + merlonH + 0.01, 0);
      animGroup.add(mc);
    }
    merlonGeo.dispose();
    capSlabGeo.dispose();
  }

  if (hasBraziersAndCrest) {
    const rShield = 0.20;
    const shieldGeo = makeLatheProfile([
      [0, -0.022],
      [rShield, -0.022],
      [rShield + 0.012, 0.0],
      [rShield * 0.94, 0.024],
      [0, 0.032]
    ], 18);
    shieldGeo.rotateX(Math.PI * 0.5);
    const shieldMesh = markNamedPart(makeMesh('arena_crest_shield', shieldGeo, matWoodDark));
    shieldMesh.position.set(0, L.lintelBotY + L.lintelH * 0.52, L.wallD * 0.5 + 0.024);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(rShield, 0.018, 8, 20);
    const shieldRim = makeMesh('arena_crest_rim', shieldRimGeo, matBrass);
    shieldRim.position.set(0, L.lintelBotY + L.lintelH * 0.52, L.wallD * 0.5 + 0.032);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5A2229';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#E8EEF5';
      ctx2d.lineWidth = 12;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26, h * 0.74);
      ctx2d.lineTo(w * 0.74, h * 0.26);
      ctx2d.moveTo(w * 0.74, h * 0.74);
      ctx2d.lineTo(w * 0.26, h * 0.26);
      ctx2d.stroke();

      ctx2d.fillStyle = '#F2C14E';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    mountSurfaceDecal('arena_crest_emblem', shieldMesh, matCrestDecal, [rShield * 1.78, rShield * 1.78], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005,
      parent: animGroup
    });

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.036, 0],
      [0.088, 0.075],
      [0.098, 0.11],
      [0.078, 0.11],
      [0.056, 0.055],
      [0, 0.048]
    ], 12);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
    const bannerPts = [
      [-0.072, 0.18],
      [0.072, 0.18],
      [0.064, -0.11],
      [0, -0.18],
      [-0.064, -0.11]
    ];
    const bannerGeo = makeBeveledExtrude(bannerPts, 0.014, 0.004, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 });

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const bx = sgn * 0.56;
      const by = L.lintelBotY + L.lintelH * 0.45;
      const bz = L.wallD * 0.5 + 0.13;

      makeStrutBetween(`brazier_arm_${tag}`, [bx, by - 0.06, L.wallD * 0.5 - 0.01], [bx, by + 0.02, bz], [0.016, 0.014], matIron, {
        embed: 0.018, radialSeg: 6, parent: animGroup
      });

      const bowl = markNamedPart(makeMesh(`arena_brazier_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, by, bz);
      animGroup.add(bowl);

      const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matFlame, false);
      flame.position.set(bx, by + 0.125, bz);
      flame.scale.set(0.82, 1.35, 0.82);
      animGroup.add(flame);

      const banner = makeMesh(`arena_lintel_banner_${tag}`, bannerGeo, matBanner);
      banner.position.set(sgn * 0.83, L.lintelBotY + 0.08, L.wallD * 0.5 + 0.024);
      animGroup.add(banner);
    }
    bowlGeo.dispose();
    flameGeo.dispose();
    bannerGeo.dispose();
  }

  const doorLeaves = [];
  const plankCount = 3;
  const plankGap = 0.008;
  const plankW = (L.leafW - plankGap * (plankCount - 1)) / plankCount;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.016, 0.11, L.leafD + 0.024, 0.009, 1, 2.6));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.84, 0.068, L.leafD + 0.036, 0.008, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.056, 0.012, 7, 14);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.058, L.leafD + 0.044, 0.008, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsDeg = sgn < 0 ? { y: [-110, 0] } : { y: [0, 110] };
    const openAngle = sgn < 0 ? -openAmount * 1.55 : openAmount * 1.55;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg,
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });

    const leafCenterX = dir * (L.leafW * 0.5 + 0.008);
    const leafCenterY = L.sillH + 0.012 + L.leafH * 0.5;

    for (let pi = 0; pi < plankCount; pi++) {
      const px = dir * (0.008 + plankW * 0.5 + pi * (plankW + plankGap));
      const pDepth = L.leafD + (pi === 1 ? 0.006 : 0);
      const plankGeo = makeRoundedBox(plankW, L.leafH, pDepth, 0.010, 1, 2.5);
      const plank = makeMesh(`door_${tag}_plank_${pi + 1}`, plankGeo, pi === 1 ? matWood : matWoodDark);
      plank.position.set(px, leafCenterY, 0);
      plank.rotation.z = (rand() - 0.5) * 0.012;
      doorOff.add(plank);
      plankGeo.dispose();
    }

    for (const [ri, ry] of [[1, L.sillH + 0.24], [2, L.sillH + L.leafH * 0.52], [3, L.sillH + L.leafH - 0.20]]) {
      const rail = makeMesh(`door_${tag}_rail_${ri}`, railGeo, matWood);
      rail.position.set(leafCenterX, ry, 0);
      doorOff.add(rail);
    }

    makeStrutBetween(
      `door_${tag}_diag_brace`,
      [dir * 0.06, L.sillH + 0.28, -0.026],
      [dir * (L.leafW - 0.05), L.sillH + L.leafH - 0.24, -0.026],
      [0.032, 0.032],
      matWoodDark,
      { embed: 0.015, radialSeg: 6, parent: doorOff }
    );

    for (const [si, sy] of [[1, L.sillH + 0.38], [2, L.sillH + L.leafH - 0.34]]) {
      const strap = makeMesh(`door_${tag}_strap_${si}`, strapGeo, matIron);
      strap.position.set(dir * (L.leafW * 0.44 + 0.006), sy, 0);
      doorOff.add(strap);

      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`door_${tag}_rivet_${si}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
        rivet.position.set(dir * (L.leafW * 0.72), sy, sz * (L.leafD * 0.5 + 0.022));
        doorOff.add(rivet);
      }

      const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.095, 8);
      const knuckle = makeMesh(`door_${tag}_hinge_knuckle_${si}`, knuckleGeo, matIron);
      knuckle.position.set(0, sy, 0.018);
      doorOff.add(knuckle);
      knuckleGeo.dispose();
    }

    for (const sz of [-1, 1]) {
      const ring = makeMesh(`door_${tag}_handle_${sz > 0 ? 'f' : 'b'}`, handleRingGeo, matBrass);
      ring.position.set(dir * (L.leafW * 0.78), L.sillH + L.leafH * 0.46, sz * (L.leafD * 0.5 + 0.026));
      doorOff.add(ring);
    }

    const latch = makeMesh(`door_${tag}_latch_bracket`, latchGeo, matIron);
    latch.position.set(dir * (L.leafW - 0.045), L.sillH + L.leafH * 0.52, 0);
    doorOff.add(latch);

    doorLeaves.push([tag, doorOff]);
  }
  railGeo.dispose();
  strapGeo.dispose();
  handleRingGeo.dispose();
  latchGeo.dispose();
  studGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  for (const [tag, plinth, post] of postNodes) {
    addAutoCollider([plinth, post], {
      name: `col_gate_post_${tag}`,
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }
  addAutoCollider([lintelMesh, fasciaMesh], {
    name: 'col_gate_lintel',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  for (const [tag, doorOff] of doorLeaves) {
    addAutoCollider(doorOff, {
      name: `col_door_leaf_${tag}`,
      type: 'box',
      parentNode: doorOff,
      layer: 'mechanism'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}