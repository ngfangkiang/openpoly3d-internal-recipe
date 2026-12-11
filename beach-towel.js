// Asset: beach_towel | Pack: holiday | OpenPoly3D V1.0 Recipe
// Plush terry-cloth beach towel with woven jacquard motif, braided fringe, solar beach lantern, and optional beach kit.
export const meta = {
  id: 'beach_towel',
  name: 'Beach Towel',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lounge_surface', 'customizable_colorway', 'night_lantern'],
  sceneTags: ['holiday', 'beach', 'towel', 'summer', 'resort', 'prop', 'lounge'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center surface of the beach towel for placing small summer props or pickups',
    tile_center: 'Geometric center anchor on top of the towel mat',
    front_entry: 'Front foot-edge ground approach point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_riviera',
      options: ['coral_riviera', 'lagoon_stripe', 'sunset_palm']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.82,
      min: 1.50,
      max: 2.10,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasFringe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeachKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Coral Riviera Lounger',
      values: { colorway: 'coral_riviera', accentColor: '', towelLength: 1.82, scale: 1.0, hasFringe: true, hasBeachKit: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Travel Mat',
      values: { colorway: 'lagoon_stripe', accentColor: '', towelLength: 1.50, scale: 0.80, hasFringe: false, hasBeachKit: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Resort Cabana Towel',
      values: { colorway: 'sunset_palm', accentColor: '', towelLength: 2.10, scale: 1.25, hasFringe: true, hasBeachKit: true, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Cove Lounge',
      values: { colorway: 'lagoon_stripe', accentColor: '#00E5FF', towelLength: 1.85, scale: 1.0, hasFringe: true, hasBeachKit: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimalist Fringed Throw',
      values: { colorway: 'sunset_palm', accentColor: '#FF9E2C', towelLength: 1.95, scale: 1.05, hasFringe: true, hasBeachKit: false, nightMode: false }
    }
  },
  relatedAssets: [
    'striped_beach_umbrella',
    'wicker_picnic_cooler',
    'wooden_beach_lounger',
    'colorful_beach_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_riviera', 'lagoon_stripe', 'sunset_palm'], 'coral_riviera');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelLength = clamp(options.towelLength, 1.50, 2.10, 1.82);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasFringe = options.hasFringe !== undefined ? Boolean(options.hasFringe) : true;
  const hasBeachKit = options.hasBeachKit !== undefined ? Boolean(options.hasBeachKit) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, towelLength, scale: scaleVal, hasFringe, hasBeachKit, nightMode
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
    coral_riviera: {
      primary: '#E85D5A',
      stripe: '#FFF5E6',
      fringe: '#F6E8D0',
      bolster: '#2E86AB',
      bottle: '#F4A236',
      glasses: '#2D3748',
      starfish: '#F27D52',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    lagoon_stripe: {
      primary: '#2A8FA8',
      stripe: '#F2F9FB',
      fringe: '#E8F0F2',
      bolster: '#F2B84B',
      bottle: '#FF7B54',
      glasses: '#1F2937',
      starfish: '#FF6F61',
      brass: '#C9A25B',
      glow: '#00E5FF'
    },
    sunset_palm: {
      primary: '#E89B3C',
      stripe: '#2E6F5E',
      fringe: '#FAF0DC',
      bolster: '#C94B4B',
      bottle: '#38A3A5',
      glasses: '#3B2F2F',
      starfish: '#E65C4F',
      brass: '#D8A84E',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_riviera;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const towelW = 0.98 * S;
  const towelL = towelLength * S;
  const towelH = 0.026 * S;
  const hemD = 0.044 * S;
  const rPipe = 0.013 * S;
  const rGrommet = 0.017 * S;
  const rLantern = 0.064 * S;
  const lanternH = 0.145 * S;
  const lanternX = -towelW * 0.34;
  const lanternZ = -towelL * 0.36;
  const rRoll = 0.072 * S;
  const rollLen = towelW * 0.52;
  const rollX = 0.075 * S;
  const rollZ = -towelL * 0.36;
  const L = strictLayout({
    S, towelW, towelL, towelH, hemD, rPipe, rGrommet,
    rLantern, lanternH, lanternX, lanternZ,
    rRoll, rollLen, rollX, rollZ
  });

  const matPrimary = makeMat('mat_towel_primary', 'cloth_accent', {
    color: pal.primary,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_towel_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matFringe = makeMat('mat_towel_fringe', 'cloth_accent', {
    color: pal.fringe,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBolster = makeMat('mat_bolster_cloth', 'cloth_accent', {
    color: pal.bolster,
    roughness: 0.85,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_strap_leather', 'primary_surface', {
    color: '#7A4B2A',
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matBottle = makeMat('mat_sunscreen_bottle', 'primary_surface', {
    color: pal.bottle,
    roughness: 0.42,
    metalness: 0.04
  });
  const matGlasses = makeMat('mat_sunglasses_frame', 'secondary_trim', {
    color: pal.glasses,
    roughness: 0.38,
    metalness: 0.08
  });
  const matStarfish = makeMat('mat_starfish_weight', 'organic_skin', {
    color: pal.starfish,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#AEE4F8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLens = makeMat('mat_sunglasses_lens', 'glass_clear', {
    color: '#1E3A5F',
    roughness: 0.10,
    metalness: 0.35,
    transparent: true,
    opacity: 0.72,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_riviera;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_towel_primary) matByName.mat_towel_primary.color.set(p.primary);
    if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(p.stripe);
    if (matByName.mat_towel_fringe) matByName.mat_towel_fringe.color.set(p.fringe);
    if (matByName.mat_bolster_cloth) matByName.mat_bolster_cloth.color.set(p.bolster);
    if (matByName.mat_sunscreen_bottle) matByName.mat_sunscreen_bottle.color.set(p.bottle);
    if (matByName.mat_sunglasses_frame) matByName.mat_sunglasses_frame.color.set(p.glasses);
    if (matByName.mat_starfish_weight) matByName.mat_starfish_weight.color.set(p.starfish);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.15);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // Primary terry-cloth mat body
  const bodyGeo = makeRoundedBox(L.towelW, L.towelH, L.towelL, 0.010 * S, {
    segments: 2,
    smoothness: roleProfile.smoothness || 2.35
  });
  const bodyMesh = markNamedPart(makeMesh('towel_body_main', bodyGeo, matPrimary));
  bodyMesh.position.set(0, L.towelH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Front & back woven terry hem borders (stepped proud >= 0.008*S to prevent coplanar Z-fighting)
  const hemGeo = makeRoundedBox(L.towelW + 0.016 * S, L.towelH + 0.009 * S, L.hemD, 0.011 * S, {
    segments: 2,
    smoothness: 2.4
  });
  for (const [tag, sz] of [['head', -1], ['foot', 1]]) {
    const hem = markNamedPart(makeMesh(`towel_border_${tag}`, hemGeo, matFringe));
    hem.position.set(0, (L.towelH + 0.009 * S) * 0.5, sz * (L.towelL * 0.5 - L.hemD * 0.34));
    animGroup.add(hem);
  }
  hemGeo.dispose();

  // Left & right piped selvedge edges
  const pipeZ = L.towelL * 0.5 - L.hemD * 0.5;
  for (const [tag, sx] of [['left', 1], ['right', -1]]) {
    const pipePts = [
      [sx * (L.towelW * 0.5 + 0.002 * S), L.towelH * 0.54, -pipeZ],
      [sx * (L.towelW * 0.5 + 0.004 * S), L.towelH * 0.58, 0],
      [sx * (L.towelW * 0.5 + 0.002 * S), L.towelH * 0.54, pipeZ]
    ];
    const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 12, 8, { capEnds: true });
    const pipe = markNamedPart(makeMesh(`towel_border_${tag}`, pipeGeo, matStripe));
    animGroup.add(pipe);
    pipeGeo.dispose();
  }

  // Raised plush woven accent stripes (strictly outside central decal zone)
  const stripeW = L.towelW - 0.024 * S;
  const stripeH = 0.015 * S;
  const stripeD = 0.068 * S;
  const stripeGeo = makeRoundedBox(stripeW, stripeH, stripeD, 0.006 * S, { segments: 1, smoothness: 2.4 });
  const stripeFracs = [-0.41, -0.31, 0.31, 0.41];
  for (const [idx, zf] of stripeFracs.entries()) {
    const stripe = makeMesh(`towel_stripe_${idx + 1}`, stripeGeo, matStripe);
    stripe.position.set(0, L.towelH + 0.001 * S, zf * L.towelL);
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  // Thin contrasting double-pin stripes flanking the center jacquard motif
  const pinGeo = makeRoundedBox(stripeW, 0.012 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
  for (const [idx, zf] of [-0.255, 0.255].entries()) {
    const pin = makeMesh(`towel_pinstripe_${idx + 1}`, pinGeo, matFringe);
    pin.position.set(0, L.towelH + 0.0015 * S, zf * L.towelL);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // 4 chunky brass corner grommets (high-contrast metal_hardware)
  const gromGeo = new THREE.TorusGeometry(L.rGrommet, 0.0055 * S, 8, 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const grom = makeMesh(`towel_grommet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gromGeo, matBrass);
      grom.rotation.x = Math.PI / 2;
      grom.position.set(
        sx * (L.towelW * 0.5 - 0.048 * S),
        L.towelH + 0.006 * S,
        sz * (L.towelL * 0.5 - 0.056 * S)
      );
      animGroup.add(grom);
    }
  }
  gromGeo.dispose();

  // Sewn corner woven care/brand label tab + brass rivet
  const tagGeo = makeRoundedBox(0.054 * S, 0.008 * S, 0.072 * S, 0.003 * S, { segments: 1, smoothness: 2.4 });
  const tagMesh = markNamedPart(makeMesh('towel_brand_tag', tagGeo, matLeather));
  tagMesh.position.set(-L.towelW * 0.5 + 0.056 * S, L.towelH + 0.004 * S, L.towelL * 0.5 - 0.115 * S);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const tagRivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const tagRivet = makeMesh('towel_brand_rivet', tagRivetGeo, matBrass);
  tagRivet.position.set(-L.towelW * 0.5 + 0.056 * S, L.towelH + 0.009 * S, L.towelL * 0.5 - 0.115 * S);
  animGroup.add(tagRivet);
  tagRivetGeo.dispose();

  // Central woven jacquard tropical sunburst & wave decal on top surface
  const matJacquard = makeCanvasDecal('mat_towel_jacquard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,248,234,0.88)';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    const cx = w * 0.5;
    const cy = h * 0.48;
    const rSun = Math.min(w, h) * 0.21;
    ctx2d.fillStyle = 'rgba(255,245,222,0.92)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rSun, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(255,245,222,0.85)';
    ctx2d.lineWidth = 7;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rSun + 12), cy + Math.sin(a) * (rSun + 12));
      ctx2d.lineTo(cx + Math.cos(a) * (rSun + 34), cy + Math.sin(a) * (rSun + 34));
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(255,248,234,0.90)';
    ctx2d.lineWidth = 8;
    for (const wy of [h * 0.78, h * 0.85]) {
      ctx2d.beginPath();
      for (let x = 48; x <= w - 48; x += 8) {
        const y = wy + Math.sin((x / w) * Math.PI * 8) * 9;
        if (x === 48) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(255,248,234,0.92)';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUN COVE', cx, h * 0.16, w - 96);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

  mountSurfaceDecal('towel_jacquard_motif', bodyMesh, matJacquard, [L.towelW * 0.76, L.towelL * 0.42], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Portable solar beach lantern (rear-right corner; provides nightMode emissive_core & glass_clear)
  const lanternBaseY = L.towelH - 0.004 * S;
  const lantBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.96, 0],
    [L.rLantern, 0.012 * S],
    [L.rLantern * 0.92, 0.032 * S],
    [L.rLantern * 0.76, 0.036 * S],
    [0, 0.036 * S]
  ], 16));
  const lantBase = markNamedPart(makeMesh('solar_lantern_base', lantBaseGeo, matBrass));
  lantBase.position.set(L.lanternX, lanternBaseY, L.lanternZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = makeLatheProfile([
    [0, 0.032 * S],
    [L.rLantern * 0.76, 0.032 * S],
    [L.rLantern * 0.86, 0.072 * S],
    [L.rLantern * 0.74, 0.114 * S],
    [0, 0.114 * S]
  ], 16);
  const lantGlass = markNamedPart(makeMesh('solar_lantern_glass', lantGlassGeo, matGlass, false));
  lantGlass.position.set(L.lanternX, lanternBaseY, L.lanternZ);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lantCore = markNamedPart(makeMesh('solar_lantern_core', lantCoreGeo, matGlow, false));
  lantCore.position.set(L.lanternX, lanternBaseY + 0.074 * S, L.lanternZ);
  animGroup.add(lantCore);
  lantCoreGeo.dispose();

  const lantCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.108 * S],
    [L.rLantern * 0.88, 0.108 * S],
    [L.rLantern * 0.94, 0.122 * S],
    [L.rLantern * 0.56, L.lanternH],
    [0, L.lanternH]
  ], 16));
  const lantCap = markNamedPart(makeMesh('solar_lantern_cap', lantCapGeo, matBrass));
  lantCap.position.set(L.lanternX, lanternBaseY, L.lanternZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantHandlePts = [
    [-L.rLantern * 0.76, 0.118 * S, 0],
    [-L.rLantern * 0.52, L.lanternH + 0.036 * S, 0],
    [0, L.lanternH + 0.048 * S, 0],
    [L.rLantern * 0.52, L.lanternH + 0.036 * S, 0],
    [L.rLantern * 0.76, 0.118 * S, 0]
  ];
  const lantHandleGeo = makeTaperedTube(lantHandlePts, 0.0055 * S, 12, 6, { capEnds: true });
  const lantHandle = makeMesh('solar_lantern_handle', lantHandleGeo, matBrass);
  lantHandle.position.set(L.lanternX, lanternBaseY, L.lanternZ);
  animGroup.add(lantHandle);
  lantHandleGeo.dispose();

  // Optional braided cotton fringe tassels along both +Z and -Z hems
  if (hasFringe) {
    const tasselCount = 8;
    const spanX = L.towelW * 0.86;
    const tasselLen = 0.078 * S;
    const rTassel = 0.011 * S;
    const tasselGeo = makeLatheProfile([
      [0, 0],
      [rTassel * 0.65, 0.004 * S],
      [rTassel * 0.52, 0.022 * S],
      [rTassel, 0.042 * S],
      [rTassel * 0.88, tasselLen - 0.012 * S],
      [0, tasselLen]
    ], 8);
    for (const [endTag, sz] of [['b', -1], ['f', 1]]) {
      const zAttach = sz * (L.towelL * 0.5 + 0.002 * S);
      for (let i = 0; i < tasselCount; i++) {
        const u = tasselCount > 1 ? i / (tasselCount - 1) : 0.5;
        const tx = (u - 0.5) * spanX;
        const microYaw = (rand() - 0.5) * 0.22;
        const tassel = makeMesh(`fringe_tassel_${endTag}_${i + 1}`, tasselGeo, matFringe);
        tassel.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
        tassel.rotation.z = microYaw;
        tassel.position.set(tx, rTassel * 1.15, zAttach);
        animGroup.add(tassel);
      }
    }
    tasselGeo.dispose();
  }

  // Optional beach kit: rolled terry bolster pillow, sunglasses, sunscreen bottle, and starfish weight
  if (hasBeachKit) {
    // 1. Rolled terry-cloth head bolster pillow + leather cinch straps
    const halfRoll = L.rollLen * 0.5;
    const rollGeo = makeLatheProfile([
      [0, -halfRoll],
      [L.rRoll * 0.86, -halfRoll],
      [L.rRoll, -halfRoll + 0.024 * S],
      [L.rRoll * 0.96, 0],
      [L.rRoll, halfRoll - 0.024 * S],
      [L.rRoll * 0.86, halfRoll],
      [0, halfRoll]
    ], 18);
    const rollMesh = markNamedPart(makeMesh('head_bolster_roll', rollGeo, matBolster));
    rollMesh.rotation.z = -Math.PI / 2;
    rollMesh.position.set(L.rollX, L.towelH + L.rRoll * 0.86, L.rollZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const spiralGeo = new THREE.TorusGeometry(L.rRoll * 0.46, 0.008 * S, 8, 16);
    const strapGeo = new THREE.TorusGeometry(L.rRoll * 1.01, 0.009 * S, 8, 20);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.004 * S, 1, 2.8));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`head_bolster_cap_${tag}`, spiralGeo, matFringe);
      cap.rotation.y = Math.PI / 2;
      cap.position.set(L.rollX + sx * (halfRoll + 0.002 * S), L.towelH + L.rRoll * 0.86, L.rollZ);
      animGroup.add(cap);

      const strap = makeMesh(`head_bolster_strap_${tag}`, strapGeo, matLeather);
      strap.rotation.y = Math.PI / 2;
      strap.position.set(L.rollX + sx * (halfRoll * 0.56), L.towelH + L.rRoll * 0.86, L.rollZ);
      animGroup.add(strap);

      const buckle = makeMesh(`head_bolster_buckle_${tag}`, buckleGeo, matBrass);
      buckle.position.set(L.rollX + sx * (halfRoll * 0.56), L.towelH + L.rRoll * 1.88, L.rollZ + 0.012 * S);
      animGroup.add(buckle);
    }
    spiralGeo.dispose();
    strapGeo.dispose();
    buckleGeo.dispose();

    // 2. Stylized chunky sunglasses resting near front-right
    const sgX = -L.towelW * 0.22;
    const sgZ = L.towelL * 0.24;
    const sgY = L.towelH + 0.018 * S;
    const sgYaw = 0.42;
    const cosSg = Math.cos(sgYaw);
    const sinSg = Math.sin(sgYaw);
    const toSgWorld = (lx, ly, lz) => [
      sgX + lx * cosSg + lz * sinSg,
      sgY + ly,
      sgZ - lx * sinSg + lz * cosSg
    ];

    const rimGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.014 * S, 0.012 * S, { segments: 2, smoothness: 2.3 });
    const lensGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.018 * S, 0.009 * S, { segments: 1, smoothness: 2.4 });
    const templeGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.132 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const rim = makeMesh(`sunglasses_rim_${tag}`, rimGeo, matGlasses);
      const rp = toSgWorld(sx * 0.044 * S, 0, 0);
      rim.position.set(rp[0], rp[1], rp[2]);
      rim.rotation.y = sgYaw;
      animGroup.add(rim);

      const lens = makeMesh(`sunglasses_lens_${tag}`, lensGeo, matLens, false);
      const lp = toSgWorld(sx * 0.044 * S, 0, 0.001 * S);
      lens.position.set(lp[0], lp[1], lp[2]);
      lens.rotation.y = sgYaw;
      animGroup.add(lens);

      const temple = makeMesh(`sunglasses_temple_${tag}`, templeGeo, matGlasses);
      const tp = toSgWorld(sx * 0.074 * S, 0.004 * S, -0.064 * S);
      temple.position.set(tp[0], tp[1], tp[2]);
      temple.rotation.y = sgYaw;
      animGroup.add(temple);
    }
    const bridgeGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
    const bridge = markNamedPart(makeMesh('sunglasses_bridge', bridgeGeo, matGlasses));
    const bp = toSgWorld(0, 0.006 * S, 0);
    bridge.position.set(bp[0], bp[1], bp[2]);
    bridge.rotation.y = sgYaw;
    animGroup.add(bridge);
    rimGeo.dispose();
    lensGeo.dispose();
    templeGeo.dispose();
    bridgeGeo.dispose();

    // 3. Chunky sunscreen bottle standing upright on front-left towel edge
    const btlX = L.towelW * 0.27;
    const btlZ = L.towelL * 0.16;
    const btlBaseY = L.towelH - 0.004 * S;
    const btlGeo = makeRoundedBox(0.072 * S, 0.148 * S, 0.042 * S, 0.014 * S, { segments: 2, smoothness: 2.4, taper: 0.86 });
    const btlMesh = markNamedPart(makeMesh('sunscreen_bottle', btlGeo, matBottle));
    btlMesh.position.set(btlX, btlBaseY + 0.074 * S, btlZ);
    btlMesh.rotation.y = -0.35;
    animGroup.add(btlMesh);
    btlGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.019 * S, 0.028 * S],
      [0.015 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 12);
    const capMesh = makeMesh('sunscreen_cap', capGeo, matFringe);
    capMesh.position.set(btlX, btlBaseY + 0.142 * S, btlZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const matSpfDecal = makeCanvasDecal('mat_spf_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFDF7';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#F28C28';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.30, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1E3A5F';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SPF 50+', w * 0.5, h * 0.72, w - 16);
    }, { width: 128, height: 128, roughness: 0.36, metalness: 0.0 });
    mountSurfaceDecal('sunscreen_label', btlMesh, matSpfDecal, [0.048 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    // 4. Sculpted 5-point starfish paperweight at front-left corner
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 === 0 ? 0.078 * S : 0.032 * S;
      starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.020 * S, 0.008 * S, {
      axis: 'y',
      cornerRadius: 0.008 * S,
      bevelSegments: 2
    });
    const starMesh = markNamedPart(makeMesh('starfish_weight', starGeo, matStarfish));
    starMesh.position.set(L.towelW * 0.32, L.towelH + 0.006 * S, L.towelL * 0.38);
    starMesh.rotation.y = 0.52;
    animGroup.add(starMesh);
    starGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.towelH, L.towelL * 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('tile_center', animGroup, [0, L.towelH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.towelL * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_beach_towel',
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