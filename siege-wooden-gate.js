// Asset: siege_wooden_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Fortified 2.0m modular siege wooden gate with double hinged timber leaves, rear crossbar, spikes & braziers.

export const meta = {
  id: 'siege_wooden_gate',
  name: 'Siege Wooden Gate',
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
  sceneTags: ['siege', 'gate', 'wooden', 'fortification', 'palisade', 'medieval', 'modular', 'door'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall/palisade mating face at X = -1.0m',
    snap_right: 'Right 2.0m modular wall/palisade mating face at X = +1.0m',
    top_stack: 'Top center of the parapet catwalk for banners, archers, or signal braziers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbark_siege',
      options: ['ironbark_siege', 'scorched_oak', 'nordic_pine']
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
    hasDefenseSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTorchBraziers: {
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
      label: 'Ironbark Siege Gate',
      values: {
        colorway: 'ironbark_siege',
        accentColor: '',
        wallHeight: 3.0,
        hasDefenseSpikes: true,
        hasTorchBraziers: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Unarmed Palisade Gate',
      values: {
        colorway: 'nordic_pine',
        accentColor: '',
        wallHeight: 2.6,
        hasDefenseSpikes: false,
        hasTorchBraziers: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Breached Fortress Gate',
      values: {
        colorway: 'ironbark_siege',
        accentColor: '',
        wallHeight: 3.4,
        hasDefenseSpikes: true,
        hasTorchBraziers: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Torch Gate',
      values: {
        colorway: 'scorched_oak',
        accentColor: '#FF9E2C',
        wallHeight: 3.0,
        hasDefenseSpikes: false,
        hasTorchBraziers: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Spiked Nordic Bastion Gate',
      values: {
        colorway: 'nordic_pine',
        accentColor: '#00E5FF',
        wallHeight: 3.2,
        hasDefenseSpikes: true,
        hasTorchBraziers: false,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'timber_palisade_wall',
    'wooden_battering_ram',
    'fortified_watch_tower',
    'iron_spiked_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbark_siege', 'scorched_oak', 'nordic_pine'], 'ironbark_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasDefenseSpikes = options.hasDefenseSpikes !== undefined ? Boolean(options.hasDefenseSpikes) : true;
  const hasTorchBraziers = options.hasTorchBraziers !== undefined ? Boolean(options.hasTorchBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasDefenseSpikes, hasTorchBraziers, openAmount, nightMode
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
    ironbark_siege: {
      woodMain: '#8A5A36',
      woodDark: '#593820',
      stone: '#737B86',
      iron: '#363D47',
      brass: '#D4A24C',
      flame: '#FF9E2C',
      crestBg: '#5C2228'
    },
    scorched_oak: {
      woodMain: '#63432C',
      woodDark: '#3E291B',
      stone: '#5E636B',
      iron: '#2B3038',
      brass: '#C99642',
      flame: '#FF7B29',
      crestBg: '#3D241C'
    },
    nordic_pine: {
      woodMain: '#A6784B',
      woodDark: '#6B4A2B',
      stone: '#828B94',
      iron: '#3E4752',
      brass: '#DDB05A',
      flame: '#FFAE38',
      crestBg: '#284566'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbark_siege;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.36;
  const dadoH = 0.50;
  const corniceH = 0.24;
  const doorW = 1.16;
  const doorH = 2.02;
  const sidePierW = (wallW - doorW) * 0.5;
  const thresholdH = 0.056;
  const doorThick = 0.076;
  const doorZ = wallD * 0.5 - 0.068;
  const leafW = doorW * 0.5 - 0.022;
  const leafH = doorH - thresholdH - 0.024;
  const rKnuckle = 0.024;
  const rRivet = 0.013;
  const rRing = 0.056;
  const rSpike = 0.032;

  const L = strictLayout({
    wallW, wallH, wallD, dadoH, corniceH, doorW, doorH,
    sidePierW, thresholdH, doorThick, doorZ, leafW, leafH,
    rKnuckle, rRivet, rRing, rSpike,
    hasDefenseSpikes, hasTorchBraziers
  });

  const matWoodMain = makeMat('mat_gate_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.75, metalness: 0.03,
    aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_gate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbark_siege;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gate_wood_main) matByName.mat_gate_wood_main.color.set(p.woodMain);
    if (matByName.mat_gate_wood_dark) matByName.mat_gate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_flame) {
      matByName.mat_gate_flame.color.set(fHex);
      setDayEmissive(matByName.mat_gate_flame, fHex, 0.32);
      setNightEmissive(matByName.mat_gate_flame, fHex, 1.55);
    }
  });

  // 1. Flanking Fortified Piers (flush at X = +-1.000m for seamless 2.0m tiling)
  const pierShaftH = L.wallH - L.dadoH - L.corniceH;
  const dadoGeo = makeRoundedBox(L.sidePierW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const shaftGeo = makeRoundedBox(L.sidePierW, pierShaftH, L.wallD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.08, L.wallD + 0.044, 0.014, 1, smooth));
  const pierBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.024, 0.068, L.wallD + 0.028, 0.009, 1, 2.7));
  const stoneQuoinGeo = makeRoundedBox(0.16, 0.14, 0.036, 0.010, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const dado = markNamedPart(makeMesh(`gate_pier_dado_${tag}`, dadoGeo, matStone));
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const shaft = markNamedPart(makeMesh(`gate_pier_shaft_${tag}`, shaftGeo, matWoodDark));
    shaft.position.set(pierX, L.dadoH + pierShaftH * 0.5, 0);
    animGroup.add(shaft);

    const jamb = markNamedPart(makeMesh(`gate_jamb_post_${tag}`, jambGeo, matWoodMain));
    jamb.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.08) * 0.5, 0);
    animGroup.add(jamb);

    for (const [bi, by] of [[1, L.dadoH + 0.04], [2, L.doorH - 0.14]]) {
      const band = makeMesh(`gate_pier_band_${tag}_${bi}`, pierBandGeo, matIron);
      band.position.set(pierX - sgn * 0.008, by, 0);
      animGroup.add(band);
    }

    for (const [qi, qy, qz] of [[1, 0.24, L.wallD * 0.5 + 0.032], [2, 0.88, L.wallD * 0.5 + 0.012], [3, 1.38, -L.wallD * 0.5 - 0.012]]) {
      const quoin = makeMesh(`gate_quoin_${tag}_${qi}`, stoneQuoinGeo, matStone);
      quoin.position.set(pierX - sgn * 0.02, qy, qz);
      animGroup.add(quoin);
    }

    // Interior (-Z) timber diagonal buttress brace for back_34 depth
    makeStrutBetween(
      `gate_rear_brace_${tag}`,
      [pierX - sgn * 0.04, L.dadoH * 0.45, -L.wallD * 0.5 - 0.14],
      [pierX - sgn * 0.04, L.doorH - 0.16, -L.wallD * 0.5 + 0.02],
      [0.052, 0.046],
      matWoodDark,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    const braceFoot = makeMesh(`gate_brace_foot_${tag}`, makeRoundedBox(0.15, 0.16, 0.18, 0.012, 1, 2.5), matStone);
    braceFoot.position.set(pierX - sgn * 0.04, 0.08, -L.wallD * 0.5 - 0.11);
    animGroup.add(braceFoot);
  }
  dadoGeo.dispose(); shaftGeo.dispose(); jambGeo.dispose(); pierBandGeo.dispose(); stoneQuoinGeo.dispose();

  // 2. Stone Threshold Sill
  const threshold = markNamedPart(makeMesh(
    'gate_threshold_sill',
    makeRoundedBox(L.doorW - 0.004, L.thresholdH, L.wallD - 0.02, 0.010, 1, 2.5),
    matStone
  ));
  threshold.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(threshold);

  // 3. Overhead Lintel, Cornice Catwalk, Merlons & Heraldic Shield
  const headerH = L.wallH - L.corniceH - L.doorH;
  const lintel = markNamedPart(makeMesh(
    'gate_header_lintel',
    makeRoundedBox(L.doorW, headerH, L.wallD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
    matWoodDark
  ));
  lintel.position.set(0, L.doorH + headerH * 0.5, 0);
  animGroup.add(lintel);

  const lintelBeam = makeMesh(
    'gate_lintel_crossbeam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.14, L.wallD + 0.068, 0.014, 1, smooth)),
    matWoodMain
  );
  lintelBeam.position.set(0, L.doorH + 0.06, 0);
  animGroup.add(lintelBeam);

  const cornice = markNamedPart(makeMesh(
    'gate_parapet_cornice',
    makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.12, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
    matWoodDark
  ));
  cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(cornice);

  // Top-down catwalk timber deck planks (inset inside +-0.96m)
  const deckSlatGeo = makeRoundedBox(0.28, 0.026, L.wallD + 0.06, 0.006, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const sx = -0.80 + i * 0.32;
    const slat = makeMesh(`gate_catwalk_plank_${i + 1}`, deckSlatGeo, matWoodMain);
    slat.position.set(sx, L.wallH + 0.010, -0.01);
    slat.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(slat);
  }
  deckSlatGeo.dispose();

  // Chunky crenellated parapet merlons (inset strictly inside +-0.94m)
  const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.24, 0.12, 0.014, 1, smooth));
  for (const [mi, mx] of [[1, -0.72], [2, 0.0], [3, 0.72]]) {
    const merlon = makeMesh(`gate_merlon_${mi}`, merlonGeo, matStone);
    merlon.position.set(mx, L.wallH + 0.11, L.wallD * 0.5 + 0.01);
    animGroup.add(merlon);
  }
  merlonGeo.dispose();

  // Heraldic crest shield plaque on front lintel + 256px canvas decal
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.16, 0.16], [0.16, 0.16], [0.14, -0.04], [0, -0.18], [-0.14, -0.04]],
    0.042, 0.008, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
  ));
  const shieldPlaque = markNamedPart(makeMesh('gate_heraldic_shield', shieldGeo, matIron));
  shieldPlaque.position.set(0, L.doorH + Math.min(headerH * 0.45, 0.24), L.wallD * 0.5 + 0.042);
  animGroup.add(shieldPlaque);
  shieldGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('gate_heraldic_decal', shieldPlaque, matCrestDecal, [0.22, 0.24], {
    face: '+z',
    offsetUV: [0, 0.01],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Double Hinged Timber Siege Doors (Zeroed Rest Pose + makeOffsetGroup preview)
  const plankCount = 3;
  const plankW = (L.leafW - 0.016) / plankCount;
  const plankGeo = makeRoundedBox(plankW - 0.005, L.leafH, L.doorThick, 0.010, 2, smooth);
  const railGeo = makeRoundedBox(L.leafW - 0.014, 0.11, L.doorThick + 0.024, 0.010, 1, 2.5);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.86, 0.078, L.doorThick + 0.036, 0.008, 1, 2.7));
  const knuckleGeo = makeLatheProfile([
    [0, -0.06], [L.rKnuckle, -0.06], [L.rKnuckle * 1.12, 0], [L.rKnuckle, 0.06], [0, 0.06]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bossGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.048, 0.018], [0.024, 0.026], [0, 0.026]
  ], 12);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013, 8, 16);
  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));

  for (const sgn of [-1, 1]) {
    const isLeft = sgn < 0;
    const tag = isLeft ? 'l' : 'r';
    const pivotX = sgn * (L.doorW * 0.5 - 0.018);
    const dirX = isLeft ? 1 : -1;
    const openRad = isLeft ? -openAmount * 1.55 : openAmount * 1.55;

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, L.thresholdH + 0.012, L.doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });

    for (let pi = 0; pi < plankCount; pi++) {
      const px = dirX * (0.012 + plankW * (pi + 0.5));
      const plank = makeMesh(`gate_door_${tag}_plank_${pi + 1}`, plankGeo, matWoodMain);
      plank.position.set(px, L.leafH * 0.5, (rand() - 0.5) * 0.006);
      doorOff.add(plank);
    }

    // Horizontal rails & rear diagonal brace
    for (const [ri, ry] of [[1, 0.22], [2, L.leafH - 0.20]]) {
      const rail = makeMesh(`gate_door_${tag}_rail_${ri}`, railGeo, matWoodDark);
      rail.position.set(dirX * (L.leafW * 0.5), ry, -0.006);
      doorOff.add(rail);
    }
    makeStrutBetween(
      `gate_door_${tag}_zbrace`,
      [dirX * 0.06, 0.26, -L.doorThick * 0.5 - 0.006],
      [dirX * (L.leafW - 0.06), L.leafH - 0.24, -L.doorThick * 0.5 - 0.006],
      [0.036, 0.036],
      matWoodDark,
      { embed: 0.015, radialSeg: 8, parent: doorOff }
    );

    // Heavy iron hinge straps, knuckles & domed brass rivets
    for (const [si, sy] of [[1, 0.40], [2, L.leafH - 0.36]]) {
      const strap = markNamedPart(makeMesh(`gate_door_${tag}_strap_${si}`, strapGeo, matIron));
      strap.position.set(dirX * (L.leafW * 0.44), sy, 0);
      doorOff.add(strap);

      const knuckle = makeMesh(`gate_door_${tag}_knuckle_${si}`, knuckleGeo, matIron);
      knuckle.position.set(0, sy, L.doorThick * 0.5 + 0.006);
      doorOff.add(knuckle);

      for (const [vi, vxFrac] of [[1, 0.22], [2, 0.52], [3, 0.78]]) {
        const rivet = makeMesh(`gate_door_${tag}_rivet_${si}_${vi}`, rivetGeo, matBrass);
        rivet.position.set(dirX * (L.leafW * vxFrac), sy, L.doorThick * 0.5 + 0.020);
        doorOff.add(rivet);
      }
    }

    // Front iron knocker boss & heavy ring pull
    const boss = makeMesh(`gate_door_${tag}_boss`, bossGeo, matIron);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(dirX * (L.leafW * 0.76), L.leafH * 0.50, L.doorThick * 0.5 + 0.002);
    doorOff.add(boss);

    const ring = markNamedPart(makeMesh(`gate_door_${tag}_ring`, ringGeo, matBrass));
    ring.position.set(dirX * (L.leafW * 0.76), L.leafH * 0.50 - 0.042, L.doorThick * 0.5 + 0.032);
    ring.rotation.x = 0.22;
    doorOff.add(ring);

    // Optional iron ram-deflector studs on front face
    if (L.hasDefenseSpikes) {
      for (const [di, dy] of [[1, 0.72], [2, 1.24]]) {
        for (const [ci, cxFrac] of [[1, 0.30], [2, 0.62]]) {
          const stud = makeMesh(`gate_door_${tag}_stud_${di}_${ci}`, studGeo, matIron);
          stud.position.set(dirX * (L.leafW * cxFrac), dy, L.doorThick * 0.5 + 0.012);
          stud.scale.set(1.0, 1.0, 1.35);
          doorOff.add(stud);
        }
      }
    }
  }
  plankGeo.dispose(); railGeo.dispose(); strapGeo.dispose(); knuckleGeo.dispose();
  rivetGeo.dispose(); bossGeo.dispose(); ringGeo.dispose(); studGeo.dispose();

  // 5. Rear Prismatic-Slide Timber Locking Crossbar & Iron Cradles (-Z interior)
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.14, 0.12, 0.010, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const cradle = makeMesh(`gate_bar_cradle_${tag}`, cradleGeo, matIron);
    cradle.position.set(sgn * (L.doorW * 0.5 + 0.06), 1.04, -L.wallD * 0.5 - 0.035);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const crossbarPivot = markNamedPart(mountPivotAtLocal('crossbar_pivot', animGroup, [0, 1.08, -L.wallD * 0.5 - 0.052], {
    role: 'lock_bar_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.42] },
    defaultOpenRatio: openAmount
  }));
  const crossbarOff = makeOffsetGroup(crossbarPivot, 'crossbar_slide_offset', { pos: [0, openAmount * 0.38, 0] });
  const crossbarBeam = markNamedPart(makeMesh(
    'gate_locking_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.30, 0.088, 0.072, 0.012, 1, smooth)),
    matWoodDark
  ));
  crossbarOff.add(crossbarBeam);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`gate_crossbar_cap_${sgn < 0 ? 'l' : 'r'}`, makeRoundedBox(0.068, 0.098, 0.082, 0.008, 1, 2.7), matIron);
    cap.position.set(sgn * (L.doorW * 0.5 + 0.11), 0, 0);
    crossbarOff.add(cap);
  }

  // 6. Optional Structure Knob #1: Angled Siege Defense Spikes along Front Parapet
  if (L.hasDefenseSpikes) {
    const spikeGeo = makeLatheProfile([
      [0, 0], [L.rSpike * 1.15, 0], [L.rSpike, 0.14], [L.rSpike * 0.55, 0.28], [0, 0.38]
    ], 8);
    const spikeCollarGeo = makeLatheProfile([
      [0, 0], [L.rSpike * 1.32, 0], [L.rSpike * 1.32, 0.05], [0, 0.05]
    ], 8);
    for (let si = 0; si < 5; si++) {
      const sx = -0.76 + si * 0.38;
      const spike = makeMesh(`gate_parapet_spike_${si + 1}`, spikeGeo, matWoodMain);
      spike.position.set(sx, L.wallH - L.corniceH * 0.35, L.wallD * 0.5 + 0.02);
      spike.rotation.x = 0.92;
      animGroup.add(spike);

      const collar = makeMesh(`gate_spike_collar_${si + 1}`, spikeCollarGeo, matIron);
      collar.position.set(sx, L.wallH - L.corniceH * 0.35, L.wallD * 0.5 + 0.02);
      collar.rotation.x = 0.92;
      animGroup.add(collar);
    }
    spikeGeo.dispose(); spikeCollarGeo.dispose();
  }

  // 7. Optional Structure Knob #2: Flanking Forged-Iron Torch Braziers
  if (L.hasTorchBraziers) {
    const cupGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.062, 0.09], [0.084, 0.14], [0.072, 0.145], [0, 0.12]
    ], 10);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.066, 0)));

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const bx = sgn * 0.80;
      const by = Math.min(L.wallH - 0.58, 2.08);
      const bz = L.wallD * 0.5 + 0.085;

      const mountPlate = makeMesh(`brazier_plate_${tag}`, makeRoundedBox(0.085, 0.18, 0.032, 0.008, 1, 2.6), matIron);
      mountPlate.position.set(bx, by - 0.02, L.wallD * 0.5 + 0.012);
      animGroup.add(mountPlate);

      makeStrutBetween(
        `brazier_arm_${tag}`,
        [bx, by - 0.06, L.wallD * 0.5 + 0.01],
        [bx, by + 0.02, bz],
        [0.018, 0.016],
        matIron,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
      );

      const cup = markNamedPart(makeMesh(`brazier_cup_${tag}`, cupGeo, matIron));
      cup.position.set(bx, by, bz);
      animGroup.add(cup);

      const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false));
      flame.position.set(bx, by + 0.175, bz);
      flame.scale.set(0.86, 1.38, 0.86);
      animGroup.add(flame);
    }
    cupGeo.dispose(); flameGeo.dispose();
  }

  // 8. Modular 2.0m Snap Sockets & Pass-Through Architecture Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.wallH + 0.02, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.55],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.55],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_lintel_top',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
    halfExtents: [L.doorW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.6],
    layer: 'architecture'
  });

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