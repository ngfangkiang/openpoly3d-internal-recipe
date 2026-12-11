// Asset: ceramic_fermentation_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan glazed stoneware fermentation crock with water-seal moat, hinged bail-wire lid, and harvest interior.

export const meta = {
  id: 'ceramic_fermentation_jar',
  name: 'Ceramic Fermentation Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['ceramic', 'fermentation', 'jar', 'crock', 'crafting', 'artisan', 'kitchen', 'pottery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ceramic crock cavity for fermentation ingredients, brine, or craft drops',
    top_stack: 'Top crown of closed ceramic lid for stacking small bowls, towels, or spice jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amber_stoneware',
      options: ['amber_stoneware', 'celadon_jade', 'cobalt_kiln']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.82,
      max: 1.22,
      step: 0.05
    },
    hasSideAccessories: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Amber Crock',
      values: {
        colorway: 'amber_stoneware',
        accentColor: '',
        bellyRatio: 1.0,
        hasSideAccessories: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Countertop Jar',
      values: {
        colorway: 'celadon_jade',
        accentColor: '',
        bellyRatio: 0.85,
        hasSideAccessories: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Cellar Crock',
      values: {
        colorway: 'cobalt_kiln',
        accentColor: '',
        bellyRatio: 1.20,
        hasSideAccessories: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Moonlit Herbal Ferment',
      values: {
        colorway: 'celadon_jade',
        accentColor: '#40E0D0',
        bellyRatio: 1.05,
        hasSideAccessories: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Slim Pantry Jar',
      values: {
        colorway: 'cobalt_kiln',
        accentColor: '#FF9E2C',
        bellyRatio: 0.82,
        hasSideAccessories: false,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.15
      }
    }
  },
  relatedAssets: [
    'wooden_spice_rack',
    'stone_mortar_pestle',
    'clay_olive_amphora',
    'copper_brewing_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amber_stoneware', 'celadon_jade', 'cobalt_kiln'], 'amber_stoneware');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyRatio = clamp(options.bellyRatio, 0.82, 1.22, 1.0);
  const hasSideAccessories = options.hasSideAccessories !== undefined ? Boolean(options.hasSideAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyRatio, hasSideAccessories, openAmount, nightMode, scale: scaleVal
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
    amber_stoneware: {
      glaze: '#9E5B34',
      glazeBand: '#6F3A1E',
      clay: '#D9C3A3',
      wood: '#8C5E35',
      rope: '#C9B18A',
      hardware: '#D4A24C',
      brine: '#D99B38',
      harvest: '#7A9E48',
      seal: '#FF9E2C',
      pouch: '#D8C9AE'
    },
    celadon_jade: {
      glaze: '#6B9E8E',
      glazeBand: '#436E63',
      clay: '#D7CEC0',
      wood: '#634329',
      rope: '#C4B69C',
      hardware: '#8B98A6',
      brine: '#94B878',
      harvest: '#5D8A46',
      seal: '#40E0D0',
      pouch: '#CFC7B6'
    },
    cobalt_kiln: {
      glaze: '#3B567D',
      glazeBand: '#233552',
      clay: '#DEC9AD',
      wood: '#A87942',
      rope: '#CEB894',
      hardware: '#D69448',
      brine: '#CFA042',
      harvest: '#849C45',
      seal: '#FF9E2C',
      pouch: '#D6C4A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.amber_stoneware;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const trivetH = hasSideAccessories ? 0.036 * S : 0;
  const jarBaseY = hasSideAccessories ? trivetH - 0.004 * S : 0;
  const bodyH = 0.44 * S;
  const rFoot = 0.140 * S;
  const rBelly = 0.215 * bellyRatio * S;
  const rShoulder = 0.192 * bellyRatio * S;
  const rNeck = 0.136 * S;
  const rMoatOuter = 0.168 * S;
  const rMoatInner = 0.128 * S;
  const rInnerOpen = 0.112 * S;
  const moatBotY = jarBaseY + bodyH * 0.86;
  const moatFloorY = jarBaseY + bodyH * 0.90;
  const moatTopY = jarBaseY + bodyH;
  const cavityFloorY = jarBaseY + bodyH * 0.24;
  const brineY = jarBaseY + bodyH * 0.72;
  const lidHingeY = moatTopY + 0.004 * S;
  const lidHingeZ = -rMoatOuter;
  const rLidOuter = rMoatOuter - 0.012 * S;
  const rLidSkirt = (rMoatOuter + rMoatInner) * 0.5;
  const lidDomeH = 0.072 * S;
  const knobH = 0.056 * S;
  const rTrivet = rFoot + 0.045 * S;
  const rTamper = 0.036 * S;
  const rPouch = 0.052 * S;

  const L = strictLayout({
    S,
    trivetH,
    jarBaseY,
    bodyH,
    rFoot,
    rBelly,
    rShoulder,
    rNeck,
    rMoatOuter,
    rMoatInner,
    rInnerOpen,
    moatBotY,
    moatFloorY,
    moatTopY,
    cavityFloorY,
    brineY,
    lidHingeY,
    lidHingeZ,
    rLidOuter,
    rLidSkirt,
    lidDomeH,
    knobH,
    rTrivet,
    rTamper,
    rPouch
  });

  const matGlaze = makeMat('mat_jar_glaze', 'primary_surface', {
    color: pal.glaze,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matGlazeBand = makeMat('mat_jar_band', 'secondary_trim', {
    color: pal.glazeBand,
    roughness: 0.30,
    metalness: 0.06,
    clearcoat: 0.52,
    clearcoatRoughness: 0.18
  });
  const matClay = makeMat('mat_jar_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matRope = makeMat('mat_jar_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matPouch = makeMat('mat_jar_pouch', 'cloth_accent', {
    color: pal.pouch,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_jar_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrine = makeMat('mat_jar_brine', 'glass_clear', {
    color: pal.brine,
    roughness: 0.12,
    metalness: 0.05,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const matHarvest = makeMat('mat_jar_harvest', 'organic_skin', {
    color: pal.harvest,
    roughness: 0.48,
    metalness: 0.02
  });
  const matSeal = makeMat('mat_jar_seal', 'emissive_core', {
    color: sealHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: sealHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: sealHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: sealHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amber_stoneware;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_jar_glaze) matByName.mat_jar_glaze.color.set(p.glaze);
    if (matByName.mat_jar_band) matByName.mat_jar_band.color.set(p.glazeBand);
    if (matByName.mat_jar_clay) matByName.mat_jar_clay.color.set(p.clay);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_rope) matByName.mat_jar_rope.color.set(p.rope);
    if (matByName.mat_jar_pouch) matByName.mat_jar_pouch.color.set(p.pouch);
    if (matByName.mat_jar_hardware) matByName.mat_jar_hardware.color.set(p.hardware);
    if (matByName.mat_jar_brine) matByName.mat_jar_brine.color.set(p.brine);
    if (matByName.mat_jar_harvest) matByName.mat_jar_harvest.color.set(p.harvest);
    if (matByName.mat_jar_seal) {
      matByName.mat_jar_seal.color.set(sHex);
      setDayEmissive(matByName.mat_jar_seal, sHex, 0.14);
      setNightEmissive(matByName.mat_jar_seal, sHex, 1.35);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Watertight Hollow Stoneware Crock with Water-Seal Moat Rim
  const bodyProfile = [
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, 0.018 * S],
    [L.rFoot * 1.04, L.bodyH * 0.08],
    [L.rBelly * 0.88, L.bodyH * 0.24],
    [L.rBelly * 0.99, L.bodyH * 0.42],
    [L.rBelly, L.bodyH * 0.56],
    [L.rShoulder, L.bodyH * 0.72],
    [L.rNeck * 1.12, L.bodyH * 0.82],
    [L.rNeck, L.bodyH * 0.86],
    [L.rMoatOuter, L.bodyH * 0.89],
    [L.rMoatOuter, L.bodyH * 0.985],
    [L.rMoatOuter - 0.006 * S, L.bodyH],
    [L.rMoatOuter - 0.014 * S, L.bodyH],
    [L.rMoatOuter - 0.016 * S, L.bodyH * 0.905],
    [L.rMoatInner + 0.010 * S, L.bodyH * 0.905],
    [L.rMoatInner + 0.008 * S, L.bodyH * 0.975],
    [L.rInnerOpen + 0.008 * S, L.bodyH * 0.985],
    [L.rInnerOpen, L.bodyH * 0.965],
    [L.rInnerOpen * 1.06, L.bodyH * 0.78],
    [L.rBelly * 0.78, L.bodyH * 0.52],
    [L.rFoot * 0.78, L.bodyH * 0.24],
    [0, L.bodyH * 0.24]
  ];
  const jarBodyGeo = makeLatheProfile(bodyProfile, radialSeg, null, 38);
  const jarBodyMesh = markNamedPart(makeMesh('jar_body', jarBodyGeo, matGlaze));
  jarBodyMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(jarBodyMesh);
  jarBodyGeo.dispose();

  // Unglazed stoneware foot-ring transition
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.98, 0],
    [L.rFoot + 0.005 * S, 0.016 * S],
    [L.rFoot * 1.05 + 0.005 * S, L.bodyH * 0.095],
    [L.rFoot * 1.02, L.bodyH * 0.115],
    [0, L.bodyH * 0.115]
  ], radialSeg, null, 35);
  const footRingMesh = markNamedPart(makeMesh('jar_foot_ring', footRingGeo, matClay));
  footRingMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  // Contrasting dipped-glaze decorative shoulder collar band
  const bandGeo = makeLatheProfile([
    [L.rShoulder * 0.96, L.bodyH * 0.67],
    [L.rShoulder + 0.007 * S, L.bodyH * 0.69],
    [L.rShoulder + 0.008 * S, L.bodyH * 0.74],
    [L.rNeck * 1.15 + 0.007 * S, L.bodyH * 0.81],
    [L.rNeck + 0.006 * S, L.bodyH * 0.845],
    [L.rNeck * 0.96, L.bodyH * 0.85]
  ], radialSeg, null, 40);
  const bandMesh = markNamedPart(makeMesh('jar_shoulder_band', bandGeo, matGlazeBand));
  bandMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // 2. Sculpted Twin Ceramic Ear Handles & Thumb-Pressed Clay Bosses
  const bossGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.65, scaleY: 1.15, scaleZ: 1.15, seed: 3 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const topX = sx * (L.rShoulder * 0.92);
    const botX = sx * (L.rBelly * 0.94);
    const outX = sx * (L.rBelly + 0.048 * S);
    const yTop = L.jarBaseY + L.bodyH * 0.74;
    const yMid = L.jarBaseY + L.bodyH * 0.64;
    const yBot = L.jarBaseY + L.bodyH * 0.54;
    const handlePts = [
      [topX, yTop, 0],
      [sx * (L.rShoulder + 0.036 * S), yTop + 0.008 * S, 0],
      [outX, yMid, 0],
      [sx * (L.rBelly + 0.032 * S), yBot - 0.006 * S, 0],
      [botX, yBot, 0]
    ];
    const handleGeo = makeTaperedTube(
      handlePts,
      [0.016 * S, 0.019 * S, 0.017 * S, 0.019 * S, 0.016 * S],
      lodSeg(16, 10),
      lodSeg(10, 6),
      { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
    );
    const handleMesh = markNamedPart(makeMesh(`jar_handle_${tag}`, handleGeo, matGlazeBand));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const bossTop = makeMesh(`jar_handle_boss_${tag}_top`, bossGeo, matGlazeBand);
    bossTop.position.set(sx * (L.rShoulder + 0.002 * S), yTop, 0);
    animGroup.add(bossTop);

    const bossBot = makeMesh(`jar_handle_boss_${tag}_bot`, bossGeo, matGlazeBand);
    bossBot.position.set(sx * (L.rBelly - 0.004 * S), yBot, 0);
    animGroup.add(bossBot);
  }
  bossGeo.dispose();

  // 3. Braided Hemp Neck Collar, Knot, Hanging Tails & Focal Kiln Seal Medallion
  const ropeY = L.jarBaseY + L.bodyH * 0.845;
  const rRopeLoop = L.rNeck + 0.012 * S;
  const ropePts = [];
  const ropeSteps = 20;
  for (let i = 0; i < ropeSteps; i++) {
    const a = (i / ropeSteps) * Math.PI * 2;
    ropePts.push([Math.sin(a) * rRopeLoop, ropeY + Math.sin(a * 3) * 0.002 * S, Math.cos(a) * rRopeLoop]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.011 * S, lodSeg(24, 14), lodSeg(8, 6), { closed: true, profile: 'round' });
  const ropeMesh = markNamedPart(makeMesh('jar_rope_collar', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  const knotGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.85, seed: 11 });
  const knotMesh = makeMesh('jar_rope_knot', knotGeo, matRope);
  knotMesh.position.set(0, ropeY - 0.004 * S, rRopeLoop + 0.008 * S);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const sx of [-1, 1]) {
    const tailGeo = makeTaperedTube([
      [sx * 0.008 * S, ropeY - 0.006 * S, rRopeLoop + 0.008 * S],
      [sx * 0.024 * S, ropeY - 0.036 * S, rRopeLoop + 0.022 * S],
      [sx * 0.034 * S, ropeY - 0.068 * S, rRopeLoop + 0.030 * S]
    ], [0.007 * S, 0.006 * S, 0.005 * S], 10, 6);
    animGroup.add(makeMesh(`jar_rope_tail_${sx > 0 ? 'l' : 'r'}`, tailGeo, matRope));
    tailGeo.dispose();
  }

  // Faceted octagonal kiln wax/jade seal charm (high-contrast focal affordance + night glow)
  const sealPts = [];
  const rSeal = 0.026 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    sealPts.push([Math.cos(a) * rSeal, Math.sin(a) * rSeal]);
  }
  const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const sealMesh = markNamedPart(makeMesh('jar_kiln_seal', sealGeo, matSeal, false));
  sealMesh.position.set(0, ropeY - 0.044 * S, rRopeLoop + 0.026 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // 4. Front Artisan Batch Label & Rear Kiln Maker Stamp Decals
  const matFrontLabel = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B8894A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN CROCK', w * 0.5, h * 0.34, w - 56);
    ctx2d.fillStyle = '#8C4B28';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FERMENT NO. 08', w * 0.5, h * 0.58, w - 60);
    ctx2d.fillStyle = '#4B7B42';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.78, 18, 7, -0.35, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.56, h * 0.78, 18, 7, 0.35, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 192, roughness: 0.76, metalness: 0.02 });

  mountSurfaceDecal('jar_front_label', jarBodyMesh, matFrontLabel, [0.145 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStamp = makeCanvasDecal('mat_jar_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F5ECD8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5ECD8';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN', w * 0.5, h * 0.52, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.65, metalness: 0.04 });

  mountSurfaceDecal('jar_rear_stamp', jarBodyMesh, matRearStamp, [0.058 * S, 0.058 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Water-Seal Moat Liquid, Brine, Pickled Harvest & Stoneware Fermentation Weights
  const moatWaterGeo = makeLatheProfile([
    [L.rMoatInner + 0.012 * S, L.moatFloorY + 0.004 * S],
    [L.rMoatOuter - 0.018 * S, L.moatFloorY + 0.004 * S],
    [L.rMoatOuter - 0.018 * S, L.moatFloorY + 0.022 * S],
    [L.rMoatInner + 0.012 * S, L.moatFloorY + 0.022 * S]
  ], radialSeg, null, 30);
  const moatWaterMesh = makeMesh('jar_moat_water', moatWaterGeo, matBrine, false);
  animGroup.add(moatWaterMesh);
  moatWaterGeo.dispose();

  const harvestGeo = makeSmoothBlob(L.rInnerOpen * 0.82, {
    wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
  });
  const harvestMesh = markNamedPart(makeMesh('jar_pickled_harvest', harvestGeo, matHarvest));
  harvestMesh.position.set(0, L.brineY - 0.036 * S, 0);
  animGroup.add(harvestMesh);
  harvestGeo.dispose();

  // Twin semi-circular unglazed stoneware fermentation weights inside cavity
  const weightPts = [];
  const rWeight = L.rInnerOpen * 0.80;
  for (let i = 0; i <= 10; i++) {
    const a = -Math.PI * 0.44 + (i / 10) * Math.PI * 0.88;
    weightPts.push([Math.cos(a) * rWeight, Math.sin(a) * rWeight]);
  }
  weightPts.push([0.010 * S, rWeight * 0.92]);
  weightPts.push([0.010 * S, -rWeight * 0.92]);
  const weightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(weightPts, 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  for (const [wIdx, ry] of [[1, 0], [2, Math.PI]]) {
    const wMesh = makeMesh(`jar_ferment_weight_${wIdx}`, weightGeo, matClay);
    wMesh.position.set(0, L.brineY - 0.014 * S, 0);
    wMesh.rotation.y = ry;
    animGroup.add(wMesh);
  }
  weightGeo.dispose();

  const brineDiskGeo = makeLatheProfile([
    [0, 0],
    [L.rInnerOpen * 0.96, 0],
    [L.rInnerOpen * 0.96, 0.012 * S],
    [0, 0.012 * S]
  ], radialSeg, null, 25);
  const brineMesh = markNamedPart(makeMesh('jar_brine_surface', brineDiskGeo, matBrine, false));
  brineMesh.position.set(0, L.brineY, 0);
  animGroup.add(brineMesh);
  brineDiskGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [[1, -0.035, 0.028, 1.0], [2, 0.042, -0.022, 0.85], [3, 0.008, 0.048, 0.72]]) {
    const bMesh = makeMesh(`jar_ferment_bubble_${bi}`, bubbleGeo, matSeal, false);
    bMesh.position.set(bx * S, L.brineY + 0.011 * S, bz * S);
    bMesh.scale.set(bs, bs * 0.65, bs);
    animGroup.add(bMesh);
  }
  bubbleGeo.dispose();

  // 6. Forged Brass Rear Hinge Bracket & Front Bail-Wire Clasp Catch
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const hingeBracket = markNamedPart(makeMesh('jar_rear_hinge_bracket', hingeBracketGeo, matHardware));
  hingeBracket.position.set(0, L.moatTopY - 0.016 * S, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const frontCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const frontCatch = markNamedPart(makeMesh('jar_front_clasp_catch', frontCatchGeo, matHardware));
  frontCatch.position.set(0, L.moatTopY - 0.018 * S, L.rMoatOuter + 0.004 * S);
  animGroup.add(frontCatch);
  frontCatchGeo.dispose();

  const toggleLeverGeo = makeTaperedTube([
    [-0.016 * S, L.moatTopY - 0.018 * S, L.rMoatOuter + 0.012 * S],
    [-0.018 * S, L.moatTopY - 0.048 * S, L.rMoatOuter + 0.024 * S],
    [0, L.moatTopY - 0.056 * S, L.rMoatOuter + 0.028 * S],
    [0.018 * S, L.moatTopY - 0.048 * S, L.rMoatOuter + 0.024 * S],
    [0.016 * S, L.moatTopY - 0.018 * S, L.rMoatOuter + 0.012 * S]
  ], 0.0045 * S, 14, 6);
  animGroup.add(makeMesh('jar_front_toggle_wire', toggleLeverGeo, matHardware));
  toggleLeverGeo.dispose();

  // 7. Zeroed Hinge Mechanism (`lid_pivot` at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Watertight domed ceramic lid with downward water-seal moat flange skirt
  const lidProfile = [
    [0, -0.012 * S],
    [L.rLidSkirt - 0.007 * S, -0.012 * S],
    [L.rLidSkirt - 0.007 * S, -0.032 * S],
    [L.rLidSkirt + 0.006 * S, -0.032 * S],
    [L.rLidSkirt + 0.006 * S, 0.002 * S],
    [L.rLidOuter, 0.006 * S],
    [L.rLidOuter, 0.018 * S],
    [L.rLidOuter * 0.88, L.lidDomeH * 0.55],
    [L.rLidOuter * 0.52, L.lidDomeH * 0.90],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg, null, 38);
  const lidMesh = markNamedPart(makeMesh('jar_lid_dome', lidGeo, matGlaze));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Contrasting dipped-glaze lid trim ring
  const lidRingGeo = makeLatheProfile([
    [L.rLidOuter * 0.94, 0.010 * S],
    [L.rLidOuter + 0.004 * S, 0.014 * S],
    [L.rLidOuter + 0.004 * S, 0.022 * S],
    [L.rLidOuter * 0.92, 0.028 * S]
  ], radialSeg, null, 35);
  const lidRingMesh = makeMesh('jar_lid_glaze_ring', lidRingGeo, matGlazeBand);
  lidRingMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRingMesh);
  lidRingGeo.dispose();

  // Chunky lotus-bud ceramic lid finial knob
  const knobGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.028 * S, -0.008 * S],
    [0.020 * S, L.knobH * 0.28],
    [0.036 * S, L.knobH * 0.62],
    [0.032 * S, L.knobH * 0.86],
    [0.014 * S, L.knobH * 0.98],
    [0, L.knobH]
  ], lodSeg(18, 12), null, 35);
  const knobMesh = markNamedPart(makeMesh('jar_lid_knob', knobGeo, matGlazeBand));
  knobMesh.position.set(0, L.lidDomeH - 0.004 * S, lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  // Rear hinge strap + arched brass bail wire bridging lid to rear pivot
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  const hingeStrap = makeMesh('lid_hinge_strap', hingeStrapGeo, matHardware);
  hingeStrap.position.set(0, 0.006 * S, 0.012 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  const bailWireGeo = makeTaperedTube([
    [0, 0.008 * S, 0.004 * S],
    [0, L.lidDomeH * 0.68, lidCenterZ * 0.34],
    [0, L.lidDomeH + 0.006 * S, lidCenterZ * 0.68],
    [0, L.lidDomeH + 0.006 * S, lidCenterZ * 1.32],
    [0, L.lidDomeH * 0.68, lidCenterZ * 1.66],
    [0, -0.004 * S, lidCenterZ * 2.02]
  ], 0.0055 * S, 18, 6);
  const bailWire = markNamedPart(makeMesh('lid_bail_wire', bailWireGeo, matHardware));
  lidOffset.add(bailWire);
  bailWireGeo.dispose();

  // 8. Conditional Side Accessories (Slatted Oak Trivet, Wooden Kraut Tamper, Linen Spice Pouch)
  if (hasSideAccessories) {
    // Circular slatted oak trivet coaster under the jar
    const trivetRingGeo = makeLatheProfile([
      [0, 0.014 * S],
      [L.rTrivet, 0.014 * S],
      [L.rTrivet + 0.004 * S, 0.020 * S],
      [L.rTrivet + 0.004 * S, L.trivetH - 0.004 * S],
      [L.rTrivet - 0.004 * S, L.trivetH],
      [0, L.trivetH]
    ], radialSeg, null, 30);
    const trivetMesh = markNamedPart(makeMesh('wood_trivet_base', trivetRingGeo, matWood));
    animGroup.add(trivetMesh);
    trivetRingGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.020 * S, 0.034 * S, 0.006 * S, 1, 2.8));
    for (let fi = 0; fi < 4; fi++) {
      const a = (fi / 4) * Math.PI * 2 + Math.PI / 4;
      const fMesh = makeMesh(`wood_trivet_foot_${fi + 1}`, footGeo, matWood);
      fMesh.position.set(Math.cos(a) * (L.rTrivet * 0.72), 0.010 * S, Math.sin(a) * (L.rTrivet * 0.72));
      fMesh.rotation.y = -a;
      animGroup.add(fMesh);
    }
    footGeo.dispose();

    // Turned wooden fermentation tamper standing cleanly beside the jar (sum-of-radii spaced, y = 0)
    const tamperDist = Math.max(L.rBelly, L.rTrivet) + L.rTamper + 0.032 * S;
    const tamperAng = -0.62;
    const tamperX = Math.sin(tamperAng) * tamperDist;
    const tamperZ = Math.cos(tamperAng) * tamperDist;
    const tamperGeo = makeLatheProfile([
      [0, 0],
      [L.rTamper, 0],
      [L.rTamper, 0.048 * S],
      [L.rTamper * 0.62, 0.115 * S],
      [L.rTamper * 0.46, 0.210 * S],
      [L.rTamper * 0.68, 0.285 * S],
      [L.rTamper * 0.56, 0.315 * S],
      [0, 0.324 * S]
    ], lodSeg(16, 10), null, 35);
    const tamperMesh = markNamedPart(makeMesh('wooden_tamper', tamperGeo, matWood));
    tamperMesh.position.set(tamperX, 0, tamperZ);
    animGroup.add(tamperMesh);
    tamperGeo.dispose();

    const tamperLoopGeo = new THREE.TorusGeometry(0.013 * S, 0.003 * S, 6, 12);
    const tamperLoop = makeMesh('wooden_tamper_ring', tamperLoopGeo, matHardware);
    tamperLoop.position.set(tamperX, 0.332 * S, tamperZ);
    tamperLoop.rotation.y = tamperAng;
    animGroup.add(tamperLoop);
    tamperLoopGeo.dispose();

    // Small tied linen herb/salt pouch resting beside the trivet on opposite front-left side
    const pouchDist = Math.max(L.rBelly, L.rTrivet) + L.rPouch + 0.028 * S;
    const pouchAng = 0.68;
    const pouchX = Math.sin(pouchAng) * pouchDist;
    const pouchZ = Math.cos(pouchAng) * pouchDist;
    const pouchBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rPouch * 0.78, 0],
      [L.rPouch, 0.034 * S],
      [L.rPouch * 0.88, 0.068 * S],
      [L.rPouch * 0.34, 0.088 * S],
      [L.rPouch * 0.54, 0.116 * S],
      [L.rPouch * 0.26, 0.122 * S],
      [0, 0.114 * S]
    ], lodSeg(16, 10), null, 35);
    const pouchMesh = markNamedPart(makeMesh('linen_spice_pouch', pouchBodyGeo, matPouch));
    pouchMesh.position.set(pouchX, 0, pouchZ);
    pouchMesh.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(pouchMesh);
    pouchBodyGeo.dispose();

    const pouchTieGeo = new THREE.TorusGeometry(L.rPouch * 0.38, 0.005 * S, 6, 14);
    const pouchTie = makeMesh('linen_pouch_tie', pouchTieGeo, matRope);
    pouchTie.rotation.x = Math.PI / 2;
    pouchTie.position.set(pouchX, 0.088 * S, pouchZ);
    animGroup.add(pouchTie);
    pouchTieGeo.dispose();
  }

  // Rear hinge pin bridge ensuring watertight visual coupling at all open angles
  makeStrutBetween(
    'rear_hinge_pin',
    [-0.024 * S, L.lidHingeY, L.lidHingeZ],
    [0.024 * S, L.lidHingeY, L.lidHingeZ],
    0.006 * S,
    matHardware,
    { parent: animGroup }
  );

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.brineY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ceramic_fermentation_jar',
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