// Asset: toy_rocking_horse | Pack: holiday | OpenPoly3D V1.0 Recipe
// Heirloom wooden rocking horse with circular-arc runners, sculpted equine body/head, toggleable saddle/bridle & festive bells.

export const meta = {
  id: 'toy_rocking_horse',
  name: 'Toy Rocking Horse',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rocking_toy', 'mountable_seat', 'customizable_colorway'],
  sceneTags: ['holiday', 'toy', 'rocking_horse', 'nursery', 'wooden', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center of the rocking horse saddle for a plushie or child rider',
    top_stack: 'Upper pommel/back mount point for small holiday gifts or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cherry',
      options: ['classic_cherry', 'nordic_birch', 'midnight_carousel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasSaddleAndBridle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFestiveBells: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Classic Cherry Rocking Horse',
      values: {
        colorway: 'classic_cherry',
        accentColor: '',
        scale: 1.0,
        hasSaddleAndBridle: true,
        hasFestiveBells: true,
        rockTilt: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Minimalist Nursery Birch',
      values: {
        colorway: 'nordic_birch',
        accentColor: '',
        scale: 0.75,
        hasSaddleAndBridle: false,
        hasFestiveBells: false,
        rockTilt: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Carousel Steed',
      values: {
        colorway: 'midnight_carousel',
        accentColor: '',
        scale: 1.30,
        hasSaddleAndBridle: true,
        hasFestiveBells: true,
        rockTilt: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Christmas Eve Starlight',
      values: {
        colorway: 'classic_cherry',
        accentColor: '#FF9E2C',
        scale: 1.05,
        hasSaddleAndBridle: true,
        hasFestiveBells: true,
        rockTilt: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Nordic Bareback Festive',
      values: {
        colorway: 'nordic_birch',
        accentColor: '#FFD166',
        scale: 1.0,
        hasSaddleAndBridle: false,
        hasFestiveBells: true,
        rockTilt: -0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'holiday_gift_box_stack',
    'wooden_nutcracker_soldier',
    'cozy_nursery_toy_chest',
    'festive_wooden_train_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
    makeConformedSaddlePad, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cherry', 'nordic_birch', 'midnight_carousel'], 'classic_cherry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasSaddleAndBridle = options.hasSaddleAndBridle !== undefined ? Boolean(options.hasSaddleAndBridle) : true;
  const hasFestiveBells = options.hasFestiveBells !== undefined ? Boolean(options.hasFestiveBells) : true;
  const rockTilt = clamp(options.rockTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasSaddleAndBridle, hasFestiveBells, rockTilt, nightMode
  });

  inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_cherry: {
      rockerWood: '#9E5634',
      horseBody: '#F4EAE0',
      maneWood: '#5E3822',
      saddleCloth: '#C93B4B',
      leather: '#6B3E26',
      brass: '#D4A24C',
      ribbon: '#2E6F40',
      blush: '#FF8A80',
      glow: '#FF9E2C',
      iris: '#3D2719'
    },
    nordic_birch: {
      rockerWood: '#D2B083',
      horseBody: '#FAF5EC',
      maneWood: '#8B5E34',
      saddleCloth: '#3B8C5A',
      leather: '#7A5233',
      brass: '#CFA052',
      ribbon: '#C93B4B',
      blush: '#F4978E',
      glow: '#FFD166',
      iris: '#2E4638'
    },
    midnight_carousel: {
      rockerWood: '#5C3B26',
      horseBody: '#2D4B7A',
      maneWood: '#EFE4D2',
      saddleCloth: '#A82E42',
      leather: '#4A2C1D',
      brass: '#E6B84C',
      ribbon: '#D4A24C',
      blush: '#E07A86',
      glow: '#00E5FF',
      iris: '#1F2A40'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cherry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rArc = 1.48 * S;
  const halfArcZ = 0.51 * S;
  const railH = 0.056 * S;
  const railThick = 0.036 * S;
  const railX = 0.168 * S;
  const bodyLen = 0.50 * S;
  const chestRx = 0.114 * S;
  const chestRy = 0.118 * S;
  const torsoWorldY = 0.435 * S;
  const torsoLocalY = torsoWorldY - rArc;
  const torsoZ = -0.02 * S;
  const headLen = 0.255 * S;
  const rEye = 0.018 * S;
  const L = strictLayout({
    S, rArc, halfArcZ, railH, railThick, railX,
    bodyLen, chestRx, chestRy, torsoWorldY, torsoLocalY, torsoZ,
    headLen, rEye, hasSaddleAndBridle, hasFestiveBells
  });

  const arcBotY = (z) => -Math.sqrt(Math.max(0.01, L.rArc * L.rArc - z * z));

  const matRockerWood = makeMat('mat_rocker_wood', 'wood_natural', {
    color: pal.rockerWood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matHorseBody = makeMat('mat_horse_paint', 'primary_surface', {
    color: pal.horseBody, roughness: 0.44, metalness: 0.03
  });
  const matManeWood = makeMat('mat_mane_wood', 'secondary_trim', {
    color: pal.maneWood, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matSaddleCloth = makeMat('mat_saddle_cloth', 'cloth_accent', {
    color: pal.saddleCloth, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_leather_tack', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_festive_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBlush = makeMat('mat_cheek_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.48, metalness: 0.02
  });
  const matCharmGlow = makeMat('mat_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cherry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rocker_wood) matByName.mat_rocker_wood.color.set(p.rockerWood);
    if (matByName.mat_horse_paint) matByName.mat_horse_paint.color.set(p.horseBody);
    if (matByName.mat_mane_wood) matByName.mat_mane_wood.color.set(p.maneWood);
    if (matByName.mat_saddle_cloth) matByName.mat_saddle_cloth.color.set(p.saddleCloth);
    if (matByName.mat_leather_tack) matByName.mat_leather_tack.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_festive_ribbon) matByName.mat_festive_ribbon.color.set(p.ribbon);
    if (matByName.mat_cheek_blush) matByName.mat_cheek_blush.color.set(p.blush);
    if (matByName.mat_charm_glow) {
      matByName.mat_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_charm_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_charm_glow, gHex, 1.35);
    }
  });

  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.rArc, 0], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] },
    defaultOpenRatio: rockTilt
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [rockTilt * 0.24, 0, 0] });

  // 1. Curved Wooden Runners (exact circular arc centered at rocker_pivot)
  const railPts = [];
  const arcSegs = 14;
  for (let i = 0; i <= arcSegs; i++) {
    const u = -L.halfArcZ + (2 * L.halfArcZ * i) / arcSegs;
    railPts.push([u, arcBotY(u)]);
  }
  const frontEndY = arcBotY(L.halfArcZ);
  railPts.push([L.halfArcZ + 0.036 * S, frontEndY + 0.022 * S]);
  railPts.push([L.halfArcZ + 0.028 * S, frontEndY + L.railH + 0.024 * S]);
  railPts.push([L.halfArcZ - 0.014 * S, frontEndY + L.railH + 0.010 * S]);
  for (let i = arcSegs - 1; i >= 1; i--) {
    const u = -L.halfArcZ + (2 * L.halfArcZ * i) / arcSegs;
    railPts.push([u, arcBotY(u) + L.railH]);
  }
  const rearEndY = arcBotY(-L.halfArcZ);
  railPts.push([-L.halfArcZ + 0.014 * S, rearEndY + L.railH + 0.010 * S]);
  railPts.push([-L.halfArcZ - 0.028 * S, rearEndY + L.railH + 0.024 * S]);
  railPts.push([-L.halfArcZ - 0.036 * S, rearEndY + 0.022 * S]);

  const railGeo = makeBeveledExtrude(railPts, L.railThick, 0.007 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const bossGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.027 * S, 0.005 * S], [0.024 * S, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  const matMedallionDecal = makeCanvasDecal('mat_folk_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#5E3822';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5EBDD';
    ctx2d.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r = i % 2 === 0 ? rad * 0.68 : rad * 0.28;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railMesh = markNamedPart(makeMesh(`rocker_rail_${tag}`, railGeo, matRockerWood));
    railMesh.position.set(sx * L.railX, 0, 0);
    rockerOffset.add(railMesh);

    const boss = makeMesh(`rocker_boss_${tag}`, bossGeo, matRockerWood);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.railX + L.railThick * 0.5 - 0.002 * S), arcBotY(0) + L.railH * 0.5, 0);
    rockerOffset.add(boss);

    mountSurfaceDecal(`rocker_medallion_${tag}`, boss, matMedallionDecal, [0.044 * S, 0.044 * S], {
      face: sx > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: rockerOffset
    });

    for (const [rIdx, rz] of [[1, 0.38 * S], [2, -0.38 * S]]) {
      const bolt = makeMesh(`rocker_bolt_${tag}_${rIdx}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.railX + L.railThick * 0.5 + 0.002 * S), arcBotY(rz) + L.railH * 0.52, rz);
      rockerOffset.add(bolt);
    }
  }
  railGeo.dispose();
  bossGeo.dispose();

  // Cross-Spreader Bars connecting the two runners
  const spreaderGeo = makeRoundedBox(L.railX * 2 + 0.008 * S, 0.032 * S, 0.038 * S, 0.008 * S, 2, 2.4);
  for (const [sName, sz] of [['spreader_front', 0.38 * S], ['spreader_rear', -0.38 * S]]) {
    const sp = markNamedPart(makeMesh(sName, spreaderGeo, matRockerWood));
    sp.position.set(0, arcBotY(sz) + L.railH * 0.52, sz);
    rockerOffset.add(sp);
  }
  spreaderGeo.dispose();

  // 2. Sculpted Horse Torso
  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.90, 0.96, 0.016 * S, {
    proportionMode: 'chibi_steed',
    bellyFlat: 0.08
  });
  const torsoGroup = makeGroup('horse_torso_group');
  torsoGroup.position.set(0, L.torsoLocalY, L.torsoZ);
  rockerOffset.add(torsoGroup);

  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('horse_torso', torsoGeo, matHorseBody));
  torsoGroup.add(torsoMesh);
  torsoGeo.dispose();

  // 3. Four Sculpted Wooden Legs + Painted Hooves + Front Footrest Bar
  const hoofGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.035 * S, 0.012 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const legSpecs = [
    { name: 'fl', sx: 1, zTop: L.torsoZ + 0.145 * S, zBot: 0.285 * S, zMid: 0.205 * S },
    { name: 'fr', sx: -1, zTop: L.torsoZ + 0.145 * S, zBot: 0.285 * S, zMid: 0.205 * S },
    { name: 'bl', sx: 1, zTop: L.torsoZ - 0.155 * S, zBot: -0.305 * S, zMid: -0.245 * S },
    { name: 'br', sx: -1, zTop: L.torsoZ - 0.155 * S, zBot: -0.305 * S, zMid: -0.245 * S }
  ];
  for (const ls of legSpecs) {
    const yTop = L.torsoLocalY - 0.045 * S;
    const yBot = arcBotY(ls.zBot) + L.railH * 0.55;
    const yMid = (yTop + yBot) * 0.50;
    const xTop = ls.sx * 0.072 * S;
    const xMid = ls.sx * (L.railX * 0.72);
    const xBot = ls.sx * L.railX;
    const legGeo = makeTaperedTube(
      [[xTop, yTop, ls.zTop], [xMid, yMid, ls.zMid], [xBot, yBot, ls.zBot]],
      [0.038 * S, 0.028 * S, 0.026 * S],
      12, 12, { capEnds: true }
    );
    const legMesh = markNamedPart(makeMesh(`horse_leg_${ls.name}`, legGeo, matHorseBody));
    rockerOffset.add(legMesh);
    legGeo.dispose();

    const hoof = makeMesh(`horse_hoof_${ls.name}`, hoofGeo, matManeWood);
    hoof.position.set(xBot, arcBotY(ls.zBot) + L.railH - 0.010 * S, ls.zBot);
    rockerOffset.add(hoof);

    const legPin = makeMesh(`leg_pin_${ls.name}`, rivetGeo, matBrass);
    legPin.position.set(ls.sx * (L.railX + L.railThick * 0.5 + 0.001 * S), arcBotY(ls.zBot) + L.railH * 0.52, ls.zBot);
    rockerOffset.add(legPin);
  }
  hoofGeo.dispose();
  rivetGeo.dispose();

  // Turned Footrest Dowel between Front Legs
  const footRestY = (L.torsoLocalY - 0.045 * S + arcBotY(0.285 * S) + L.railH) * 0.48 - 0.03 * S;
  const footRestZ = 0.225 * S;
  const footRestGeo = makeLatheProfile([
    [0, -0.175 * S], [0.015 * S, -0.175 * S], [0.017 * S, -0.155 * S], [0.013 * S, -0.135 * S],
    [0.013 * S, 0.135 * S], [0.017 * S, 0.155 * S], [0.015 * S, 0.175 * S], [0, 0.175 * S]
  ], 12);
  const footRest = markNamedPart(makeMesh('footrest_dowel', footRestGeo, matRockerWood));
  footRest.rotation.z = Math.PI * 0.5;
  footRest.position.set(0, footRestY, footRestZ);
  rockerOffset.add(footRest);
  footRestGeo.dispose();

  // 4. Arched Carved Neck & Stylized Equine Head
  const neckPts = [
    [0, L.torsoLocalY + 0.015 * S, L.torsoZ + 0.155 * S],
    [0, L.torsoLocalY + 0.115 * S, L.torsoZ + 0.215 * S],
    [0, L.torsoLocalY + 0.215 * S, L.torsoZ + 0.250 * S],
    [0, L.torsoLocalY + 0.275 * S, L.torsoZ + 0.268 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.088 * S, 0.072 * S, 0.058 * S, 0.052 * S], 14, 14, {
    aspect: 1.24, normalHint: [0, 0, 1], capEnds: true
  });
  const neckMesh = markNamedPart(makeMesh('horse_neck', neckGeo, matHorseBody));
  rockerOffset.add(neckMesh);
  neckGeo.dispose();

  // Turned Wooden Handlebar Pegs on upper neck
  const handleGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.025 * S], [0.013 * S, 0.068 * S],
    [0.019 * S, 0.085 * S], [0.018 * S, 0.098 * S], [0.010 * S, 0.106 * S], [0, 0.108 * S]
  ], 14);
  const collarRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const peg = markNamedPart(makeMesh(`handle_peg_${tag}`, handleGeo, matRockerWood));
    peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    peg.position.set(sx * 0.044 * S, L.torsoLocalY + 0.222 * S, L.torsoZ + 0.252 * S);
    rockerOffset.add(peg);

    const ring = makeMesh(`handle_collar_${tag}`, collarRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * 0.056 * S, L.torsoLocalY + 0.222 * S, L.torsoZ + 0.252 * S);
    rockerOffset.add(ring);
  }
  handleGeo.dispose();
  collarRingGeo.dispose();

  // Equine Head Group (proud slight downward tuck)
  const headGroup = makeGroup('horse_head_group');
  headGroup.position.set(0, L.torsoLocalY + 0.278 * S, L.torsoZ + 0.268 * S);
  headGroup.rotation.x = 0.36;
  rockerOffset.add(headGroup);

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: 0.118 * S,
    craniumH: 0.124 * S,
    snoutW: 0.068 * S,
    snoutH: 0.072 * S,
    snoutDrop: 0.024 * S,
    browRidge: 0.010 * S,
    cheekboneFlare: 0.012 * S
  };
  const headGeo = makeCreatureHeadLoft({ ...headSpec, tubularSeg: 18, radialSeg: 16 });
  const headMesh = markNamedPart(makeMesh('horse_head', headGeo, matHorseBody));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Glossy Stylized Toy Eyes, Rosy Cheeks, Nostrils & Carved Ears
  const blushGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const nostrilGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const earGeo = makeBeveledExtrude(
    [[-0.014 * S, 0], [0.014 * S, 0], [0.011 * S, 0.038 * S], [0, 0.062 * S], [-0.011 * S, 0.038 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyePos = evalCreatureHeadPoint(headSpec, 0.36, sx * 64, 0.001 * S);
    const eyeRes = buildStylizedEye(`horse_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false
    });
    eyeRes.group.position.set(eyePos[0], eyePos[1], eyePos[2]);
    eyeRes.group.rotation.y = sx * 1.12;
    headGroup.add(eyeRes.group);

    const blushPos = evalCreatureHeadPoint(headSpec, 0.46, sx * 76, 0.001 * S);
    const blush = makeMesh(`horse_blush_${tag}`, blushGeo, matBlush, false);
    blush.scale.set(0.35, 0.85, 1.0);
    blush.position.set(blushPos[0], blushPos[1] - 0.012 * S, blushPos[2]);
    headGroup.add(blush);

    const nosPos = evalCreatureHeadPoint(headSpec, 0.86, sx * 42, 0.001 * S);
    const nostril = makeMesh(`horse_nostril_${tag}`, nostrilGeo, matManeWood, false);
    nostril.scale.set(0.75, 0.9, 1.1);
    nostril.position.set(nosPos[0], nosPos[1] + 0.004 * S, nosPos[2]);
    headGroup.add(nostril);

    const earPos = evalCreatureHeadPoint(headSpec, 0.16, sx * 36, -0.012 * S);
    const ear = markNamedPart(makeMesh(`horse_ear_${tag}`, earGeo, matHorseBody));
    ear.position.set(earPos[0], earPos[1], earPos[2]);
    ear.rotation.set(-0.22, sx * 0.25, -sx * 0.26);
    headGroup.add(ear);
  }
  blushGeo.dispose();
  nostrilGeo.dispose();
  earGeo.dispose();

  // 5. Carved Scalloped Wooden Mane & Forelock + Sweeping Wooden Tail
  const manePts = [
    [L.torsoZ + 0.115 * S, L.torsoLocalY + 0.075 * S],
    [L.torsoZ + 0.158 * S, L.torsoLocalY + 0.175 * S],
    [L.torsoZ + 0.215 * S, L.torsoLocalY + 0.285 * S],
    [L.torsoZ + 0.255 * S, L.torsoLocalY + 0.342 * S],
    [L.torsoZ + 0.228 * S, L.torsoLocalY + 0.362 * S],
    [L.torsoZ + 0.185 * S, L.torsoLocalY + 0.328 * S],
    [L.torsoZ + 0.162 * S, L.torsoLocalY + 0.282 * S],
    [L.torsoZ + 0.125 * S, L.torsoLocalY + 0.242 * S],
    [L.torsoZ + 0.105 * S, L.torsoLocalY + 0.192 * S],
    [L.torsoZ + 0.072 * S, L.torsoLocalY + 0.148 * S],
    [L.torsoZ + 0.068 * S, L.torsoLocalY + 0.098 * S]
  ];
  const maneGeo = makeBeveledExtrude(manePts, 0.032 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const maneMesh = markNamedPart(makeMesh('horse_mane', maneGeo, matManeWood));
  rockerOffset.add(maneMesh);
  maneGeo.dispose();

  const forelockGeo = makeTaperedTube(
    [[0, 0.056 * S, 0.025 * S], [0.006 * S, 0.062 * S, 0.068 * S], [0.010 * S, 0.044 * S, 0.098 * S]],
    [0.018 * S, 0.015 * S, 0.006 * S], 8, 8, { capEnds: true }
  );
  const forelock = makeMesh('horse_forelock', forelockGeo, matManeWood);
  headGroup.add(forelock);
  forelockGeo.dispose();

  const tailPts = [
    [L.torsoZ - 0.215 * S, L.torsoLocalY + 0.035 * S],
    [L.torsoZ - 0.268 * S, L.torsoLocalY + 0.055 * S],
    [L.torsoZ - 0.345 * S, L.torsoLocalY + 0.015 * S],
    [L.torsoZ - 0.388 * S, L.torsoLocalY - 0.088 * S],
    [L.torsoZ - 0.352 * S, L.torsoLocalY - 0.145 * S],
    [L.torsoZ - 0.305 * S, L.torsoLocalY - 0.115 * S],
    [L.torsoZ - 0.312 * S, L.torsoLocalY - 0.035 * S],
    [L.torsoZ - 0.242 * S, L.torsoLocalY - 0.008 * S]
  ];
  const tailGeo = makeBeveledExtrude(tailPts, 0.036 * S, 0.009 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const tailMesh = markNamedPart(makeMesh('horse_tail', tailGeo, matManeWood));
  rockerOffset.add(tailMesh);
  tailGeo.dispose();

  // 6. Structure Knob 1: Quilted Saddle, Girth Strap, Stirrups & Bridle/Reins
  if (hasSaddleAndBridle) {
    const padGeo = makeConformedSaddlePad(torsoSpec, -0.145 * S, 0.125 * S, {
      segZ: 14, segA: 16, spanAngleDeg: 152, thickness: 0.015 * S, clearance: 0.004 * S
    });
    const padMesh = markNamedPart(makeMesh('saddle_blanket', padGeo, matSaddleCloth));
    torsoGroup.add(padMesh);
    padGeo.dispose();

    const seatBaseGeo = makeConformedSaddlePad(torsoSpec, -0.105 * S, 0.088 * S, {
      segZ: 10, segA: 14, spanAngleDeg: 108, thickness: 0.018 * S, clearance: 0.017 * S
    });
    const seatBase = markNamedPart(makeMesh('saddle_seat', seatBaseGeo, matLeather));
    torsoGroup.add(seatBase);
    seatBaseGeo.dispose();

    const midSlice = torsoSpec.evalAtZ(0);
    const frontSlice = torsoSpec.evalAtZ(0.085 * S);
    const rearSlice = torsoSpec.evalAtZ(-0.102 * S);

    const pommelGeo = makeTaperedTube(
      [[-0.075 * S, frontSlice.topY + 0.008 * S, 0.082 * S], [0, frontSlice.topY + 0.048 * S, 0.095 * S], [0.075 * S, frontSlice.topY + 0.008 * S, 0.082 * S]],
      [0.014 * S, 0.019 * S, 0.014 * S], 10, 10, { capEnds: true }
    );
    torsoGroup.add(makeMesh('saddle_pommel', pommelGeo, matLeather));
    pommelGeo.dispose();

    const cantleGeo = makeTaperedTube(
      [[-0.082 * S, rearSlice.topY + 0.008 * S, -0.096 * S], [0, rearSlice.topY + 0.056 * S, -0.114 * S], [0.082 * S, rearSlice.topY + 0.008 * S, -0.096 * S]],
      [0.014 * S, 0.020 * S, 0.014 * S], 10, 10, { capEnds: true }
    );
    torsoGroup.add(makeMesh('saddle_cantle', cantleGeo, matLeather));
    cantleGeo.dispose();

    // Girth strap looping around belly
    const girthPts = [];
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      girthPts.push(torsoSpec.evalSurfaceAt(0.01 * S, ang, 0.012 * S));
    }
    const girthGeo = makeTaperedTube(girthPts, 0.012 * S, 18, 8, { closed: true, profile: 'strap' });
    torsoGroup.add(makeMesh('saddle_girth_strap', girthGeo, matLeather));
    girthGeo.dispose();

    // Twin hanging stirrups
    const stirrupIronGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const stTop = torsoSpec.evalSurfaceAt(0.01 * S, sx * 1.15, 0.016 * S);
      const stGeo = makeTaperedTube(
        [stTop, [sx * (midSlice.rx + 0.022 * S), stTop[1] - 0.085 * S, 0.015 * S], [sx * (midSlice.rx + 0.024 * S), stTop[1] - 0.165 * S, 0.020 * S]],
        0.009 * S, 8, 6, { profile: 'strap', capEnds: true }
      );
      torsoGroup.add(makeMesh(`stirrup_strap_${tag}`, stGeo, matLeather));
      stGeo.dispose();

      const iron = makeMesh(`stirrup_iron_${tag}`, stirrupIronGeo, matBrass);
      iron.rotation.y = Math.PI * 0.5;
      iron.position.set(sx * (midSlice.rx + 0.024 * S), stTop[1] - 0.185 * S, 0.020 * S);
      torsoGroup.add(iron);
    }
    stirrupIronGeo.dispose();

    // Bridle & Reins
    const nosePts = [];
    for (let i = 0; i < 12; i++) {
      const aDeg = (i / 12) * 360 - 180;
      nosePts.push(evalCreatureHeadPoint(headSpec, 0.72, aDeg, 0.006 * S));
    }
    const noseBandGeo = makeTaperedTube(nosePts, 0.007 * S, 14, 6, { closed: true, profile: 'strap' });
    headGroup.add(makeMesh('bridle_noseband', noseBandGeo, matLeather));
    noseBandGeo.dispose();

    const bitRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pBit = evalCreatureHeadPoint(headSpec, 0.76, sx * 92, 0.008 * S);
      const pCrown = evalCreatureHeadPoint(headSpec, 0.14, sx * 55, 0.007 * S);
      const cheekGeo = makeTaperedTube([pBit, evalCreatureHeadPoint(headSpec, 0.45, sx * 85, 0.008 * S), pCrown], 0.006 * S, 8, 6, { profile: 'strap', capEnds: true });
      headGroup.add(makeMesh(`bridle_cheek_${tag}`, cheekGeo, matLeather));
      cheekGeo.dispose();

      const bitRing = makeMesh(`bridle_bit_${tag}`, bitRingGeo, matBrass);
      bitRing.rotation.y = Math.PI * 0.5;
      bitRing.position.set(pBit[0] + sx * 0.005 * S, pBit[1], pBit[2]);
      headGroup.add(bitRing);

      // Reins curving back to saddle pommel in rockerOffset space
      const reinGeo = makeTaperedTube([
        [sx * 0.048 * S, L.torsoLocalY + 0.188 * S, L.torsoZ + 0.415 * S],
        [sx * 0.088 * S, L.torsoLocalY + 0.148 * S, L.torsoZ + 0.245 * S],
        [sx * 0.045 * S, L.torsoLocalY + frontSlice.topY + 0.036 * S, L.torsoZ + 0.090 * S]
      ], 0.0065 * S, 12, 6, { profile: 'strap', capEnds: true });
      rockerOffset.add(makeMesh(`bridle_rein_${tag}`, reinGeo, matLeather));
      reinGeo.dispose();
    }
    bitRingGeo.dispose();
  }

  // 7. Structure Knob 2: Festive Holiday Bell Collar & Asymmetric Glowing Star Charm
  if (hasFestiveBells) {
    const collarPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      collarPts.push([
        Math.sin(a) * 0.086 * S,
        L.torsoLocalY + 0.082 * S - Math.cos(a) * 0.032 * S,
        L.torsoZ + 0.188 * S + Math.cos(a) * 0.078 * S
      ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
    rockerOffset.add(markNamedPart(makeMesh('festive_bell_collar', collarGeo, matRibbon)));
    collarGeo.dispose();

    const bellGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
    const bellRingGeo = new THREE.TorusGeometry(0.0175 * S, 0.003 * S, 6, 12);
    for (const [bIdx, ang] of [[1, -0.58], [2, 0.0], [3, 0.58]]) {
      const bx = Math.sin(ang) * 0.094 * S;
      const by = L.torsoLocalY + 0.040 * S - Math.cos(ang) * 0.012 * S;
      const bz = L.torsoZ + 0.194 * S + Math.cos(ang) * 0.086 * S;
      const bell = makeMesh(`jingle_bell_${bIdx}`, bellGeo, matBrass);
      bell.position.set(bx, by, bz);
      rockerOffset.add(bell);

      const bRing = makeMesh(`jingle_bell_rim_${bIdx}`, bellRingGeo, matBrass);
      bRing.rotation.x = Math.PI * 0.5;
      bRing.position.set(bx, by, bz);
      rockerOffset.add(bRing);
    }
    bellGeo.dispose();
    bellRingGeo.dispose();

    // Hero Asymmetry: Ribbon Bow + Glowing Star Charm on Left Flank of Collar (+X)
    const bowGroup = makeGroup('festive_side_bow');
    bowGroup.position.set(0.088 * S, L.torsoLocalY + 0.095 * S, L.torsoZ + 0.195 * S);
    bowGroup.rotation.set(0.10, 1.32, (rand() - 0.5) * 0.08);
    rockerOffset.add(bowGroup);

    const loopGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.012 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const lp = makeMesh(`bow_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
      lp.position.set(sx * 0.022 * S, 0.004 * S, 0);
      lp.rotation.z = -sx * 0.22;
      bowGroup.add(lp);
    }
    loopGeo.dispose();

    const starBezelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const starCharm = markNamedPart(makeMesh('festive_star_charm', starBezelGeo, matCharmGlow, false));
    starCharm.scale.set(1.0, 1.15, 0.45);
    starCharm.position.set(0, -0.006 * S, 0.012 * S);
    bowGroup.add(starCharm);
    starBezelGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  const seatTopY = L.torsoLocalY + torsoSpec.evalAtZ(0).topY + (hasSaddleAndBridle ? 0.038 * S : 0.008 * S);
  addSocket('seat_point', rockerOffset, [0, seatTopY, L.torsoZ - 0.01 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', rockerOffset, [0, seatTopY + 0.015 * S, L.torsoZ + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(rockerOffset, {
    name: 'col_rocking_horse_body',
    type: 'box',
    parentNode: rockerOffset,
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