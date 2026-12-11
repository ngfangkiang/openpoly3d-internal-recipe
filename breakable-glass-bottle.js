// Asset: breakable_glass_bottle | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | States: intact / cracked / shattered

export const meta = {
  id: 'breakable_glass_bottle',
  name: 'Breakable Glass Bottle',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'physics_breakable', 'customizable_colorway'],
  sceneTags: ['destructible', 'debris', 'bottle', 'glass', 'breakable', 'prop', 'tavern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of bottle cork or neck rim for attaching candles, wick flames, or status icons',
    vfx_impact: 'Center-mass impact point for glass shatter bursts, spark VFX, or splash emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_tavern',
      options: ['emerald_tavern', 'amber_brew', 'cobalt_elixir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    fractureState: {
      type: 'select',
      group: 'structure',
      default: 'intact',
      options: ['intact', 'cracked', 'shattered']
    },
    hasProtectiveCage: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Tavern Bottle',
      values: { colorway: 'emerald_tavern', accentColor: '', bottleHeight: 0.42, fractureState: 'intact', hasProtectiveCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Amber Bottle',
      values: { colorway: 'amber_brew', accentColor: '', bottleHeight: 0.34, fractureState: 'intact', hasProtectiveCage: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Cracked Reserve',
      values: { colorway: 'amber_brew', accentColor: '', bottleHeight: 0.54, fractureState: 'cracked', hasProtectiveCage: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Glowing Cracked Elixir',
      values: { colorway: 'cobalt_elixir', accentColor: '#00E5FF', bottleHeight: 0.44, fractureState: 'cracked', hasProtectiveCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Shattered Glass Debris',
      values: { colorway: 'emerald_tavern', accentColor: '#FF9E2C', bottleHeight: 0.42, fractureState: 'shattered', hasProtectiveCage: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'breakable_wooden_crate',
    'shattered_ceramic_vase',
    'explosive_powder_keg',
    'tavern_glass_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_tavern', 'amber_brew', 'cobalt_elixir'], 'emerald_tavern');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.32, 0.56, 0.42);
  const fractureState = pick(options.fractureState, ['intact', 'cracked', 'shattered'], 'intact');
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, fractureState, hasProtectiveCage, nightMode, scale: scaleVal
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
    emerald_tavern: {
      glass: '#3E9E68', shard: '#58BA82', liquid: '#2D8A4E', liquidGlow: '#52FF8F',
      wax: '#B8333D', cork: '#B88D5E', cage: '#8A633C', metal: '#3E4652', brass: '#D4A24C',
      labelBg: '#F4E8CE', labelInk: '#3A2818', labelAccent: '#B8333D', labelTitle: 'TAVERN'
    },
    amber_brew: {
      glass: '#B86E28', shard: '#D48B3E', liquid: '#D97B1E', liquidGlow: '#FF9E2C',
      wax: '#8C2D2D', cork: '#C29A6A', cage: '#6E4C2C', metal: '#453E3A', brass: '#E0AE4A',
      labelBg: '#F6E6C6', labelInk: '#3D2412', labelAccent: '#C25A1A', labelTitle: 'RESERVE'
    },
    cobalt_elixir: {
      glass: '#3A7CD6', shard: '#62A4F5', liquid: '#1E64D8', liquidGlow: '#00E5FF',
      wax: '#6E3296', cork: '#AD865C', cage: '#4E5868', metal: '#343C4A', brass: '#C4CCD8',
      labelBg: '#E6EEF8', labelInk: '#1D2940', labelAccent: '#2563EB', labelTitle: 'ELIXIR'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_tavern;
  const glowHex = resolveHex(accentColor, pal.liquidGlow);

  const S = scaleVal;
  const totalH = bottleHeight * S;
  const rBase = 0.088 * S;
  const rBelly = 0.098 * S;
  const rShoulder = 0.092 * S;
  const rNeck = 0.032 * S;
  const rLip = 0.040 * S;
  const rCork = 0.029 * S;
  const rWax = 0.043 * S;
  const puntH = 0.032 * S;
  const bellyBotY = 0.022 * S;
  const bellyTopY = totalH * 0.56;
  const shoulderTopY = totalH * 0.72;
  const neckTopY = totalH * 0.93;
  const lipTopY = totalH;
  const corkH = 0.056 * S;
  const breakH = totalH * 0.38;

  const L = strictLayout({
    S, totalH, rBase, rBelly, rShoulder, rNeck, rLip, rCork, rWax,
    puntH, bellyBotY, bellyTopY, shoulderTopY, neckTopY, lipTopY, corkH, breakH,
    isIntact: fractureState === 'intact',
    isCracked: fractureState === 'cracked',
    isShattered: fractureState === 'shattered',
    hasProtectiveCage
  });

  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matShard = makeMat('mat_bottle_shard', 'glass_clear', {
    color: pal.shard,
    roughness: 0.12,
    metalness: 0.16,
    transparent: true,
    opacity: 0.68,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matLiquid = makeMat('mat_bottle_liquid', 'emissive_core', {
    color: pal.liquid,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_bottle_bubble', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    weathering: roleProfile.weatheringPreset
  });
  const matWax = makeMat('mat_bottle_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.42,
    metalness: 0.04
  });
  const matCage = makeMat('mat_bottle_cage', 'wood_natural', {
    color: pal.cage,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_bottle_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_bottle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });

  const matFrontLabel = makeCanvasDecal('mat_bottle_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelBg;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.57, h * 0.34);
    ctx2d.lineTo(w * 0.5, h * 0.46);
    ctx2d.lineTo(w * 0.43, h * 0.34);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.64, w - 56);

    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillText('NO. 07 · FRAGILE', w * 0.5, h * 0.81, w - 56);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });

  const matBackLabel = makeCanvasDecal('mat_bottle_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.34, w - 44);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillRect(36, h * 0.52, w - 72, 6);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BATCH 1894 · GLASS', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 160, roughness: 0.74, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_tavern;
    const gHex = rHex(applied.accentColor, p.liquidGlow);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_bottle_shard) matByName.mat_bottle_shard.color.set(p.shard);
    if (matByName.mat_bottle_cork) matByName.mat_bottle_cork.color.set(p.cork);
    if (matByName.mat_bottle_wax) matByName.mat_bottle_wax.color.set(p.wax);
    if (matByName.mat_bottle_cage) matByName.mat_bottle_cage.color.set(p.cage);
    if (matByName.mat_bottle_metal) matByName.mat_bottle_metal.color.set(p.metal);
    if (matByName.mat_bottle_brass) matByName.mat_bottle_brass.color.set(p.brass);
    if (matByName.mat_bottle_liquid) {
      matByName.mat_bottle_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_bottle_liquid, gHex, 0.10);
      setNightEmissive(matByName.mat_bottle_liquid, gHex, 1.15);
    }
    if (matByName.mat_bottle_bubble) {
      matByName.mat_bottle_bubble.color.set(gHex);
      setDayEmissive(matByName.mat_bottle_bubble, gHex, 0.22);
      setNightEmissive(matByName.mat_bottle_bubble, gHex, 1.35);
    }
  });

  // Inner glass punt heel (shared across all fracture states)
  const puntGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rBase * 0.90, 0.002 * S],
    [L.rBase * 0.94, 0.016 * S],
    [L.rBase * 0.72, L.puntH],
    [0, L.puntH * 0.85]
  ], 18);
  const puntMesh = markNamedPart(makeMesh('bottle_glass_punt', puntGeo, matShard, false));
  animGroup.add(puntMesh);
  puntGeo.dispose();

  // Molded heel grip bumps around bottom rim (4x)
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const stud = makeMesh(`bottle_base_rim_stud_${i + 1}`, studGeo, matShard, false);
    stud.position.set(Math.sin(ang) * (L.rBase * 0.98), 0.014 * S, Math.cos(ang) * (L.rBase * 0.98));
    stud.rotation.y = ang;
    animGroup.add(stud);
  }
  studGeo.dispose();

  if (!L.isShattered) {
    // Full outer stylized glass bottle profile (closed watertight)
    const bodyGeo = makeLatheProfile([
      [0, 0],
      [L.rBase * 0.86, 0],
      [L.rBase, 0.014 * S],
      [L.rBelly * 0.98, L.bellyBotY + 0.025 * S],
      [L.rBelly, L.bellyTopY * 0.55],
      [L.rShoulder, L.bellyTopY],
      [L.rShoulder * 0.74, L.bellyTopY + (L.shoulderTopY - L.bellyTopY) * 0.52],
      [L.rNeck * 1.18, L.shoulderTopY],
      [L.rNeck, L.shoulderTopY + (L.neckTopY - L.shoulderTopY) * 0.45],
      [L.rNeck * 1.04, L.neckTopY],
      [L.rLip, L.neckTopY + (L.lipTopY - L.neckTopY) * 0.35],
      [L.rLip * 0.96, L.lipTopY],
      [0, L.lipTopY]
    ], 24);
    const bodyMesh = markNamedPart(makeMesh('bottle_glass_body', bodyGeo, matGlass));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Chunky glass collar lip ring
    const neckRingGeo = new THREE.TorusGeometry(L.rLip * 0.94, 0.009 * S, 10, 20);
    const neckRing = markNamedPart(makeMesh('bottle_neck_ring', neckRingGeo, matShard, false));
    neckRing.rotation.x = Math.PI * 0.5;
    neckRing.position.set(0, L.neckTopY + (L.lipTopY - L.neckTopY) * 0.52, 0);
    animGroup.add(neckRing);
    neckRingGeo.dispose();

    // Inner opaque glossy liquid core
    const liqTopY = L.isCracked ? L.bellyTopY * 0.76 : L.bellyTopY * 0.96;
    const liqGeo = makeLatheProfile([
      [0, L.puntH * 0.92],
      [L.rBase * 0.84, L.puntH * 0.92],
      [L.rBelly * 0.87, L.bellyBotY + 0.03 * S],
      [L.rBelly * 0.88, liqTopY * 0.65],
      [L.rShoulder * 0.84, liqTopY],
      [0, liqTopY - 0.006 * S]
    ], 20);
    const liqMesh = markNamedPart(makeMesh('bottle_liquid_core', liqGeo, matLiquid, false));
    animGroup.add(liqMesh);
    liqGeo.dispose();

    // Liquid top meniscus highlight collar
    const menGeo = new THREE.TorusGeometry(L.rShoulder * 0.76, 0.008 * S, 8, 18);
    const menMesh = makeMesh('bottle_liquid_meniscus', menGeo, matBubble, false);
    menMesh.rotation.x = Math.PI * 0.5;
    menMesh.position.set(0, liqTopY - 0.004 * S, 0);
    animGroup.add(menMesh);
    menGeo.dispose();

    // 3 suspended glowing elixir/fizz bubbles inside liquid
    const bubGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const bubbleCoords = [
      [-0.034 * S, L.puntH + 0.055 * S, 0.026 * S, 1.0],
      [0.028 * S, L.puntH + 0.105 * S, -0.022 * S, 0.82],
      [0.014 * S, liqTopY - 0.032 * S, 0.036 * S, 0.72]
    ];
    for (let bi = 0; bi < bubbleCoords.length; bi++) {
      const [bx, by, bz, bSc] = bubbleCoords[bi];
      const bub = makeMesh(`bottle_bubble_${bi + 1}`, bubGeo, matBubble, false);
      bub.position.set(bx, by, bz);
      bub.scale.setScalar(bSc);
      animGroup.add(bub);
    }
    bubGeo.dispose();

    // Tapered cork stopper seated in neck
    const corkGeo = makeLatheProfile([
      [0, L.lipTopY - 0.022 * S],
      [L.rCork * 0.82, L.lipTopY - 0.022 * S],
      [L.rCork * 0.94, L.lipTopY],
      [L.rCork * 1.08, L.lipTopY + L.corkH * 0.82],
      [L.rCork * 0.96, L.lipTopY + L.corkH],
      [0, L.lipTopY + L.corkH]
    ], 16);
    const corkMesh = markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork));
    animGroup.add(corkMesh);
    corkGeo.dispose();

    // Molded wax seal collar over lip & lower cork
    const waxGeo = makeLatheProfile([
      [0, L.neckTopY - 0.014 * S],
      [L.rNeck * 1.06, L.neckTopY - 0.014 * S],
      [L.rWax, L.neckTopY + 0.008 * S],
      [L.rWax * 0.96, L.lipTopY + 0.010 * S],
      [L.rCork * 1.02, L.lipTopY + 0.018 * S],
      [0, L.lipTopY + 0.018 * S]
    ], 18);
    const waxCollar = markNamedPart(makeMesh('bottle_wax_collar', waxGeo, matWax));
    animGroup.add(waxCollar);
    waxGeo.dispose();

    // 4 sculpted wax drips around front, back, left, right neck
    const dripAngles = [0.18, Math.PI * 0.54, Math.PI - 0.14, -Math.PI * 0.48];
    const dripDrops = [0.052 * S, 0.038 * S, 0.046 * S, 0.034 * S];
    for (let di = 0; di < dripAngles.length; di++) {
      const ang = dripAngles[di];
      const dropLen = dripDrops[di];
      const rTop = L.rWax * 0.92;
      const rMid = L.rNeck * 1.08;
      const dripGeo = makeTaperedTube([
        [Math.sin(ang) * rTop, L.lipTopY + 0.002 * S, Math.cos(ang) * rTop],
        [Math.sin(ang) * rMid, L.neckTopY - dropLen * 0.45, Math.cos(ang) * rMid],
        [Math.sin(ang) * (rMid + 0.003 * S), L.neckTopY - dropLen, Math.cos(ang) * (rMid + 0.003 * S)]
      ], [0.008 * S, 0.006 * S, 0.009 * S], 8, 8);
      const drip = makeMesh(`bottle_wax_drip_${di + 1}`, dripGeo, matWax);
      animGroup.add(drip);
      dripGeo.dispose();
    }

    // Metal wire neck collar + twin wire bail struts + front clasp + rear hinge
    const wireCollarY = L.shoulderTopY + (L.neckTopY - L.shoulderTopY) * 0.46;
    const wireCollarGeo = new THREE.TorusGeometry(L.rNeck * 1.12, 0.0055 * S, 8, 18);
    const wireCollar = markNamedPart(makeMesh('bottle_wire_collar', wireCollarGeo, matMetal));
    wireCollar.rotation.x = Math.PI * 0.5;
    wireCollar.position.set(0, wireCollarY, 0);
    animGroup.add(wireCollar);
    wireCollarGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bailStrut = makeStrutBetween(
        `bottle_wire_bail_${sideTag}`,
        [sx * L.rNeck * 1.12, wireCollarY, 0],
        [sx * L.rCork * 1.04, L.lipTopY + L.corkH * 0.58, 0.004 * S],
        0.0045 * S,
        matBrass,
        { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
      markNamedPart(bailStrut);
    }

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const clasp = markNamedPart(makeMesh('bottle_wire_clasp', claspGeo, matBrass));
    clasp.position.set(0, wireCollarY - 0.006 * S, L.rNeck * 1.18);
    animGroup.add(clasp);
    claspGeo.dispose();

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const hinge = makeMesh('bottle_wire_hinge', hingeGeo, matMetal);
    hinge.position.set(0, wireCollarY, -L.rNeck * 1.14);
    animGroup.add(hinge);
    hingeGeo.dispose();

    // Front embossed shoulder medallion (+Z) & rear batch stamp (-Z)
    const sealPts = [
      [-0.022 * S, 0.012 * S], [0, 0.026 * S], [0.022 * S, 0.012 * S],
      [0.018 * S, -0.018 * S], [0, -0.028 * S], [-0.018 * S, -0.018 * S]
    ];
    const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, 0.010 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const shoulderY = L.bellyTopY + (L.shoulderTopY - L.bellyTopY) * 0.42;
    const shoulderR = L.rShoulder * 0.80;
    const frontSeal = markNamedPart(makeMesh('bottle_shoulder_seal', sealGeo, matWax));
    frontSeal.position.set(0, shoulderY, shoulderR);
    frontSeal.rotation.x = -0.44;
    animGroup.add(frontSeal);

    const rearStamp = makeMesh('bottle_rear_stamp', sealGeo, matBrass);
    rearStamp.position.set(0, shoulderY, -shoulderR);
    rearStamp.rotation.set(0.44, Math.PI, 0);
    rearStamp.scale.set(0.85, 0.72, 0.85);
    animGroup.add(rearStamp);
    sealGeo.dispose();

    // Front & back vintage paper decals conformed onto curved bottle body
    mountSurfaceDecal('bottle_front_label', bodyMesh, matFrontLabel, [0.118 * S, 0.118 * S], {
      face: '+z',
      offsetUV: [0, -L.totalH * 0.16],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
    mountSurfaceDecal('bottle_back_label', bodyMesh, matBackLabel, [0.102 * S, 0.068 * S], {
      face: '-z',
      offsetUV: [0, -L.totalH * 0.15],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Cracked state: sculpted stress fracture ribs + impact chip flecks on floor
    if (L.isCracked) {
      const crackPaths = [
        [[0.026 * S, L.bellyTopY * 0.84, L.rBelly * 0.96], [0.056 * S, L.bellyTopY * 0.62, L.rBelly * 0.84], [0.072 * S, L.bellyTopY * 0.36, L.rBelly * 0.68]],
        [[0.056 * S, L.bellyTopY * 0.62, L.rBelly * 0.84], [0.032 * S, L.bellyTopY * 0.46, L.rBelly * 0.96], [0.012 * S, L.bellyTopY * 0.24, L.rBelly * 0.99]],
        [[-0.048 * S, L.bellyTopY * 0.78, -L.rBelly * 0.87], [-0.074 * S, L.bellyTopY * 0.52, -L.rBelly * 0.66], [-0.052 * S, L.bellyTopY * 0.26, -L.rBelly * 0.84]]
      ];
      for (let ci = 0; ci < crackPaths.length; ci++) {
        const cGeo = makeTaperedTube(crackPaths[ci], [0.0028 * S, 0.0042 * S, 0.0024 * S], 8, 5, { profile: 'ribbon', aspect: 1.6 });
        const crackMesh = makeMesh(`bottle_crack_vein_${ci + 1}`, cGeo, matShard, false);
        animGroup.add(crackMesh);
        cGeo.dispose();
      }

      const chipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
      const chipLocs = [
        [0.125 * S, 0.006 * S, 0.075 * S, 0.55],
        [-0.118 * S, 0.005 * S, 0.088 * S, 0.42],
        [0.095 * S, 0.005 * S, -0.105 * S, 0.48]
      ];
      for (let ki = 0; ki < chipLocs.length; ki++) {
        const [kx, ky, kz, kSy] = chipLocs[ki];
        const chip = makeMesh(`bottle_crack_chip_${ki + 1}`, chipGeo, matShard, false);
        chip.position.set(kx, ky, kz);
        chip.scale.set(1.25, kSy, 0.85);
        chip.rotation.set(0.12 * ki, 1.1 * ki, 0.08 * ki);
        animGroup.add(chip);
      }
      chipGeo.dispose();
    }
  } else {
    // SHATTERED STATE: jagged broken bottle base + spilled puddle + scattered shards + popped cork & neck chunk
    const brokenBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBase * 0.86, 0],
      [L.rBase, 0.014 * S],
      [L.rBelly * 0.99, L.breakH * 0.55],
      [L.rBelly * 0.97, L.breakH],
      [L.rBelly * 0.86, L.breakH],
      [L.rBelly * 0.84, L.puntH],
      [0, L.puntH]
    ], 22);
    const brokenBase = markNamedPart(makeMesh('bottle_broken_base', brokenBaseGeo, matGlass));
    animGroup.add(brokenBase);
    brokenBaseGeo.dispose();

    // Residual jagged front label on lower broken base
    mountSurfaceDecal('bottle_front_label', brokenBase, matFrontLabel, [0.110 * S, 0.078 * S], {
      face: '+z',
      offsetUV: [0, -0.004 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // 6 jagged faceted glass rim teeth embedded along broken rim
    const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      [[-0.026 * S, -0.012 * S], [0.026 * S, -0.012 * S], [0.004 * S, 0.056 * S]],
      0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    )));
    for (let ti = 0; ti < 6; ti++) {
      const ang = (ti / 6) * Math.PI * 2 + 0.25;
      const tooth = makeMesh(`bottle_rim_jagged_${ti + 1}`, toothGeo, matShard, false);
      const rRim = L.rBelly * 0.92;
      tooth.position.set(Math.sin(ang) * rRim, L.breakH - 0.004 * S, Math.cos(ang) * rRim);
      tooth.rotation.set(0.08 * (ti % 2 === 0 ? 1 : -1), ang, (rand() - 0.5) * 0.14);
      tooth.scale.set(0.85 + (ti % 3) * 0.16, 0.72 + ((ti + 1) % 3) * 0.24, 1.0);
      animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Spilled glossy liquid puddle on floor (y >= 0)
    const puddleGeo = makeSmoothBlob(0.185 * S, {
      wSeg: 18, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.28, scaleY: 0.06, scaleZ: 1.12, seed: 11
    });
    const puddle = markNamedPart(makeMesh('bottle_spilled_puddle', puddleGeo, matLiquid, false));
    puddle.position.set(0.035 * S, 0.008 * S, 0.045 * S);
    animGroup.add(puddle);
    puddleGeo.dispose();

    const puddleCoreGeo = makeSmoothBlob(0.085 * S, {
      wSeg: 12, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.08, scaleZ: 0.95, seed: 23
    });
    const puddleCore = makeMesh('bottle_puddle_highlight', puddleCoreGeo, matBubble, false);
    puddleCore.position.set(0.065 * S, 0.011 * S, 0.072 * S);
    animGroup.add(puddleCore);
    puddleCoreGeo.dispose();

    // 8 scattered faceted glass shards resting on floor around base
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      [[-0.032 * S, -0.018 * S], [0.038 * S, -0.010 * S], [0.014 * S, 0.034 * S], [-0.024 * S, 0.022 * S]],
      0.009 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
    )));
    const shardLayout = [
      [0.165, 0.110, 0.4, 1.15],
      [-0.175, 0.095, 1.9, 1.05],
      [0.195, -0.065, 2.7, 0.92],
      [-0.145, -0.135, 0.9, 1.20],
      [0.045, 0.205, 1.3, 0.88],
      [-0.055, -0.195, 2.2, 0.96],
      [0.115, -0.175, 0.6, 0.78],
      [-0.210, -0.025, 1.5, 0.84]
    ];
    for (let si = 0; si < shardLayout.length; si++) {
      const [sx, sz, sRot, sSc] = shardLayout[si];
      const shard = makeMesh(`bottle_floor_shard_${si + 1}`, shardGeo, matShard, false);
      shard.position.set(sx * S, 0.006 * S, sz * S);
      shard.rotation.set(0, sRot, 0);
      shard.scale.set(sSc, 1.0, sSc * 0.9);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    // Popped cork + wax cap lying flat on floor (lifted by rCork so y >= 0)
    const poppedCorkGeo = makeLatheProfile([
      [0, -L.corkH * 0.5],
      [L.rCork * 0.84, -L.corkH * 0.5],
      [L.rCork * 1.06, L.corkH * 0.42],
      [L.rCork * 0.94, L.corkH * 0.5],
      [0, L.corkH * 0.5]
    ], 14);
    const poppedCork = markNamedPart(makeMesh('bottle_popped_cork', poppedCorkGeo, matCork));
    poppedCork.position.set(-0.145 * S, L.rCork * 1.02, 0.155 * S);
    poppedCork.rotation.set(0, 0.65, Math.PI * 0.5);
    animGroup.add(poppedCork);
    poppedCorkGeo.dispose();

    const poppedWaxGeo = makeLatheProfile([
      [0, 0],
      [L.rWax * 0.85, 0],
      [L.rCork * 1.04, 0.018 * S],
      [0, 0.018 * S]
    ], 14);
    const poppedWax = makeMesh('bottle_popped_wax', poppedWaxGeo, matWax);
    poppedWax.position.set(-0.126 * S, L.rCork * 1.02, 0.170 * S);
    poppedWax.rotation.set(0, 0.65, Math.PI * 0.5);
    animGroup.add(poppedWax);
    poppedWaxGeo.dispose();

    // Severed bottle neck/lip chunk + wire collar resting on floor
    const neckChunkLen = 0.088 * S;
    const neckChunkGeo = makeLatheProfile([
      [0, -neckChunkLen * 0.5],
      [L.rNeck * 1.10, -neckChunkLen * 0.5],
      [L.rNeck, neckChunkLen * 0.20],
      [L.rLip, neckChunkLen * 0.36],
      [L.rLip * 0.95, neckChunkLen * 0.5],
      [0, neckChunkLen * 0.5]
    ], 18);
    const neckChunk = markNamedPart(makeMesh('bottle_broken_neck_chunk', neckChunkGeo, matGlass));
    neckChunk.position.set(0.155 * S, L.rLip * 1.02, 0.140 * S);
    neckChunk.rotation.set(0, -0.52, Math.PI * 0.5);
    animGroup.add(neckChunk);
    neckChunkGeo.dispose();

    const brokenCollarGeo = new THREE.TorusGeometry(L.rNeck * 1.12, 0.0055 * S, 8, 16);
    const brokenCollar = makeMesh('bottle_broken_wire_collar', brokenCollarGeo, matMetal);
    brokenCollar.position.set(0.155 * S, L.rLip * 1.02, 0.140 * S);
    brokenCollar.rotation.set(0, -0.52 + Math.PI * 0.5, 0);
    animGroup.add(brokenCollar);
    brokenCollarGeo.dispose();
  }

  // Optional protective woven basket / impact harness around lower belly (structure knob)
  if (L.hasProtectiveCage) {
    const cageBotY = 0.026 * S;
    const cageTopY = L.isShattered ? L.breakH * 0.88 : L.bellyTopY * 0.52;
    const rCage = L.rBelly + 0.007 * S;

    const ringGeo = new THREE.TorusGeometry(rCage, 0.0075 * S, 8, 22);
    for (const [rIdx, ry] of [[1, cageBotY + 0.012 * S], [2, cageTopY]]) {
      const cageRing = markNamedPart(makeMesh(`bottle_cage_ring_${rIdx}`, ringGeo, matCage));
      cageRing.rotation.x = Math.PI * 0.5;
      cageRing.position.set(0, ry, 0);
      animGroup.add(cageRing);
    }
    ringGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let vi = 0; vi < 4; vi++) {
      const ang = (vi * Math.PI) * 0.5 + Math.PI * 0.25;
      const sx = Math.sin(ang) * rCage;
      const sz = Math.cos(ang) * rCage;
      const ribGeo = makeTaperedTube([
        [sx * 0.96, cageBotY, sz * 0.96],
        [sx * 1.02, (cageBotY + cageTopY) * 0.5, sz * 1.02],
        [sx, cageTopY + 0.004 * S, sz]
      ], [0.007 * S, 0.0075 * S, 0.007 * S], 6, 8, { profile: 'strap', aspect: 1.4 });
      const rib = makeMesh(`bottle_cage_rib_${vi + 1}`, ribGeo, matCage);
      animGroup.add(rib);
      ribGeo.dispose();

      const rivet = makeMesh(`bottle_cage_rivet_${vi + 1}`, rivetGeo, matBrass);
      rivet.position.set(sx * 1.04, cageTopY, sz * 1.04);
      animGroup.add(rivet);
    }
    rivetGeo.dispose();
  }

  // Standard sockets & analytical collider
  const topSocketY = L.isShattered ? L.breakH : L.lipTopY + L.corkH;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_impact', animGroup, [0, L.isShattered ? L.breakH * 0.5 : L.bellyTopY * 0.72, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bottle_body',
    type: L.isShattered ? 'box' : 'capsule',
    axis: 'y',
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