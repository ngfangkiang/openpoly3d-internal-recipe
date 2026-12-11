// Asset: neon_storefront_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized neon storefront marquee with recessed display bay, 3D neon tubing,
// optional ribbed rain canopy with twin sconces, and optional chain-hung OPEN sub-sign.

export const meta = {
  id: 'neon_storefront_sign',
  name: 'Neon Storefront Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_emitter', 'urban_signage', 'customizable_colorway'],
  sceneTags: ['neon', 'sign', 'storefront', 'marquee', 'city', 'cyberpunk', 'billboard', 'shop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush at Z=0 facing outward along +Z',
    top_stack: 'Upper cabinet or canopy perch for pigeons, cameras, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_ramen',
      options: ['cyber_ramen', 'retro_diner', 'arcade_synth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.60,
      max: 2.80,
      step: 0.10
    },
    hasRainCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingSubSign: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Ramen Marquee',
      values: { colorway: 'cyber_ramen', accentColor: '', signWidth: 2.20, hasRainCanopy: true, hasHangingSubSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Sign',
      values: { colorway: 'retro_diner', accentColor: '', signWidth: 1.60, hasRainCanopy: false, hasHangingSubSign: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcade Marquee',
      values: { colorway: 'arcade_synth', accentColor: '', signWidth: 2.80, hasRainCanopy: true, hasHangingSubSign: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_ramen', accentColor: '#FF3B6B', signWidth: 2.40, hasRainCanopy: true, hasHangingSubSign: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Canopy Diner Board',
      values: { colorway: 'retro_diner', accentColor: '#00E5FF', signWidth: 2.00, hasRainCanopy: true, hasHangingSubSign: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_neon_lantern_post',
    'cyberpunk_vending_machine',
    'storefront_metal_awning',
    'rooftop_ac_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_ramen', 'retro_diner', 'arcade_synth'], 'cyber_ramen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.60, 2.80, 2.20);
  const hasRainCanopy = options.hasRainCanopy !== undefined ? Boolean(options.hasRainCanopy) : true;
  const hasHangingSubSign = options.hasHangingSubSign !== undefined ? Boolean(options.hasHangingSubSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasRainCanopy, hasHangingSubSign, nightMode, scale: scaleVal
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
    cyber_ramen: {
      housing: '#232A38',
      trim: '#C8D3E0',
      iron: '#343B46',
      neonPrimary: '#00E5FF',
      neonSecondary: '#FF3B6B',
      panelBg: '#121826',
      title: 'NEO RAMEN',
      subtitle: '24H NOODLE BAR · NO.08'
    },
    retro_diner: {
      housing: '#B8343E',
      trim: '#E4C37A',
      iron: '#383A40',
      neonPrimary: '#FF9E2C',
      neonSecondary: '#00E5FF',
      panelBg: '#1E1A22',
      title: 'STAR DINER',
      subtitle: 'COFFEE · BURGERS · SHAKES'
    },
    arcade_synth: {
      housing: '#2C214A',
      trim: '#B8C4D0',
      iron: '#2B2F3A',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#00E5FF',
      panelBg: '#141028',
      title: 'PIXEL ZONE',
      subtitle: 'ARCADE · GAMES · PRIZES'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_ramen;
  const neonPrimaryHex = resolveHex(accentColor, pal.neonPrimary);
  const neonSecondaryHex = pal.neonSecondary;

  const S = scaleVal;
  const cabW = signWidth * S;
  const cabH = 0.78 * S;
  const cabD = 0.24 * S;
  const borderW = 0.068 * S;
  const recessDepth = 0.056 * S;
  const standoffD = 0.14 * S;
  const cabZ = standoffD + cabD * 0.5;
  const cabFrontZ = standoffD + cabD;
  const innerW = cabW - borderW * 2;
  const innerH = cabH - borderW * 2;
  const subW = Math.min(cabW * 0.44, 0.92 * S);
  const subH = 0.28 * S;
  const subD = 0.11 * S;
  const subGap = 0.13 * S;
  const subY = -cabH * 0.5 - subGap - subH * 0.5;
  const canopyOverhang = 0.20 * S;
  const canopyY = cabH * 0.5 + 0.016 * S;
  const rNeon = 0.011 * S;
  const rPipe = 0.018 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, borderW, recessDepth, standoffD, cabZ, cabFrontZ,
    innerW, innerH, subW, subH, subD, subGap, subY, canopyOverhang, canopyY,
    rNeon, rPipe, rRivet
  });

  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.26,
    hdrMetalness: 0.54,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.72,
    metalness: 0.28,
    hdrMetalness: 0.58,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matNeonPrimary = makeMat('mat_sign_neon_primary', 'emissive_core', {
    color: neonPrimaryHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: neonPrimaryHex,
    emissiveIntensity: nightMode ? 1.85 : 0.36,
    dayEmissive: neonPrimaryHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: neonPrimaryHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_sign_neon_secondary', 'emissive_core', {
    color: neonSecondaryHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: neonSecondaryHex,
    emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: neonSecondaryHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: neonSecondaryHex,
    nightEmissiveIntensity: 1.65
  });

  const matMainFace = makeCanvasDecal('mat_sign_main_face', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx2d.lineWidth = 2;
    for (let y = 16; y < h; y += 16) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = neonPrimaryHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = neonSecondaryHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.44, w - 96);

    ctx2d.fillStyle = neonSecondaryHex;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(pal.subtitle, w * 0.5, h * 0.74, w - 104);
  }, {
    width: 512,
    height: 256,
    roughness: 0.32,
    metalness: 0.08,
    transparent: false,
    dayEmissive: neonPrimaryHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: neonPrimaryHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matSubFace = makeCanvasDecal('mat_sign_sub_face', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonSecondaryHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 256,
    height: 128,
    roughness: 0.30,
    metalness: 0.08,
    transparent: false,
    dayEmissive: neonSecondaryHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: neonSecondaryHex,
    nightEmissiveIntensity: 0.65
  });

  const matServicePlate = makeCanvasDecal('mat_sign_service_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8B23A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#D0D8E2';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('240V AC · NEON BALLAST', w * 0.5, h * 0.68, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.48,
    metalness: 0.18,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_ramen;
    const n1 = rHex(applied.accentColor, p.neonPrimary);
    const n2 = p.neonSecondary;
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_neon_primary) {
      matByName.mat_sign_neon_primary.color.set(n1);
      setDayEmissive(matByName.mat_sign_neon_primary, n1, 0.36);
      setNightEmissive(matByName.mat_sign_neon_primary, n1, 1.85);
    }
    if (matByName.mat_sign_neon_secondary) {
      matByName.mat_sign_neon_secondary.color.set(n2);
      setDayEmissive(matByName.mat_sign_neon_secondary, n2, 0.30);
      setNightEmissive(matByName.mat_sign_neon_secondary, n2, 1.65);
    }
    if (matByName.mat_sign_main_face) {
      setDayEmissive(matByName.mat_sign_main_face, n1, 0.14);
      setNightEmissive(matByName.mat_sign_main_face, n1, 0.65);
    }
    if (matByName.mat_sign_sub_face) {
      setDayEmissive(matByName.mat_sign_sub_face, n2, 0.14);
      setNightEmissive(matByName.mat_sign_sub_face, n2, 0.65);
    }
  });

  // 1. Primary Massing: Main Recessed Marquee Cabinet
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.borderW, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sign_main_cabinet', cabGeo, matHousing));
  cabMesh.position.set(0, 0, L.cabZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Inner backing board + opaque 512x256 signboard graphic
  const backplateThick = 0.016 * S;
  const backplateGeo = makeRoundedBox(L.innerW - 0.014 * S, L.innerH - 0.014 * S, backplateThick, 0.004 * S, 1, 2.4);
  const backplateMesh = markNamedPart(makeMesh('sign_face_backplate', backplateGeo, matIron));
  const backplateZ = L.cabFrontZ - L.recessDepth + backplateThick * 0.5;
  backplateMesh.position.set(0, 0, backplateZ);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  mountSurfaceDecal('sign_main_graphic', backplateMesh, matMainFace, [L.innerW - 0.028 * S, L.innerH - 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3D Neon Tubing Border inside recessed bay
  const neonZ = L.cabFrontZ - L.recessDepth + 0.036 * S;
  const nw = L.innerW * 0.5 - 0.034 * S;
  const nh = L.innerH * 0.5 - 0.034 * S;
  const nr = 0.028 * S;
  const borderPts = [
    [-nw + nr, nh, neonZ],
    [nw - nr, nh, neonZ],
    [nw, nh - nr, neonZ],
    [nw, -nh + nr, neonZ],
    [nw - nr, -nh, neonZ],
    [-nw + nr, -nh, neonZ],
    [-nw, -nh + nr, neonZ],
    [-nw, nh - nr, neonZ]
  ];
  const neonLoopGeo = makeTaperedTube(borderPts, L.rNeon, 44, 8, { closed: true });
  const neonLoopMesh = markNamedPart(makeMesh('sign_neon_border_tube', neonLoopGeo, matNeonPrimary, false));
  animGroup.add(neonLoopMesh);
  neonLoopGeo.dispose();

  // Secondary neon side accent bars inside the recess
  const barLen = L.innerH * 0.54;
  const accentBarGeo = makeTaperedTube(
    [[0, -barLen * 0.5, 0], [0, barLen * 0.5, 0]],
    L.rNeon * 0.85, 8, 8, { capEnds: true }
  );
  for (const sx of [-1, 1]) {
    const bar = makeMesh(`sign_neon_accent_${sx > 0 ? 'l' : 'r'}`, accentBarGeo, matNeonSecondary, false);
    bar.position.set(sx * (nw - 0.045 * S), 0, neonZ);
    animGroup.add(bar);
  }
  accentBarGeo.dispose();

  // Insulator standoffs clamping neon tubes to backplate
  const standoffBootGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.032 * S, 0.004 * S, 1, 2.4);
  for (const [idx, bx, by] of [
    [1, -nw * 0.65, nh], [2, nw * 0.65, nh],
    [3, -nw * 0.65, -nh], [4, nw * 0.65, -nh],
    [5, -nw, 0], [6, nw, 0]
  ]) {
    const boot = makeMesh(`sign_neon_standoff_${idx}`, standoffBootGeo, matRubber);
    boot.position.set(bx, by, neonZ - 0.016 * S);
    animGroup.add(boot);
  }
  standoffBootGeo.dispose();

  // Protective clear acrylic front lens
  const glassGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.cabFrontZ - 0.008 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 2. Secondary Hardware: Corner Bumper Caps, Rivets & Side Cooling Louvers
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, L.cabD + 0.022 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cap = makeMesh(`sign_corner_cap_${tag}`, cornerCapGeo, matTrim);
      cap.position.set(sx * (L.cabW * 0.5 - 0.036 * S), sy * (L.cabH * 0.5 - 0.036 * S), L.cabZ);
      animGroup.add(cap);

      const rivet = makeMesh(`sign_corner_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.cabW * 0.5 - 0.030 * S), sy * (L.cabH * 0.5 - 0.030 * S), L.cabFrontZ + 0.010 * S);
      animGroup.add(rivet);
    }
  }
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  const ventPlateGeo = makeRoundedBox(0.018 * S, L.cabH * 0.52, L.cabD * 0.58, 0.004 * S, 1, 2.4);
  const louverGeo = makeRoundedBox(0.016 * S, 0.018 * S, L.cabD * 0.44, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ventPlate = makeMesh(`sign_side_vent_${sideTag}`, ventPlateGeo, matIron);
    ventPlate.position.set(sx * (L.cabW * 0.5 + 0.004 * S), 0, L.cabZ);
    animGroup.add(ventPlate);

    for (let li = -1; li <= 1; li++) {
      const slat = makeMesh(`sign_louver_${sideTag}_${li + 2}`, louverGeo, matTrim);
      slat.position.set(sx * (L.cabW * 0.5 + 0.012 * S), li * 0.075 * S, L.cabZ);
      slat.rotation.z = sx * -0.35;
      animGroup.add(slat);
    }
  }
  ventPlateGeo.dispose();
  louverGeo.dispose();

  // 3. Rear Wall-Mount Flanges, Structural Standoffs, Service Box & Asymmetric Conduit
  const wallPlateThick = 0.022 * S;
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.cabH * 0.72, wallPlateThick, 0.006 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  const mountSpanX = L.cabW * 0.34;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const mx = sx * mountSpanX;
    const plate = markNamedPart(makeMesh(`sign_wall_plate_${sideTag}`, wallPlateGeo, matIron));
    plate.position.set(mx, 0, wallPlateThick * 0.5);
    animGroup.add(plate);

    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`sign_wall_bolt_${sideTag}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(mx, sy * (L.cabH * 0.28), wallPlateThick + 0.006 * S);
      animGroup.add(bolt);

      const arm = makeStrutBetween(
        `sign_standoff_arm_${sideTag}_${sy > 0 ? 't' : 'b'}`,
        [mx, sy * (L.cabH * 0.22), wallPlateThick * 0.5],
        [mx, sy * (L.cabH * 0.22), L.standoffD + 0.02 * S],
        0.020 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      arm.castShadow = true;
    }

    makeStrutBetween(
      `sign_standoff_brace_${sideTag}`,
      [mx, -L.cabH * 0.22, wallPlateThick * 0.5],
      [mx, L.cabH * 0.16, L.standoffD + 0.018 * S],
      0.013 * S, matIron, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }
  wallPlateGeo.dispose();
  boltGeo.dispose();

  // Rear ballast transformer housing + warning plate (back_34 detail)
  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.26 * S, 0.085 * S, 0.010 * S, 1, 2.6));
  const ballastMesh = markNamedPart(makeMesh('sign_rear_ballast', ballastGeo, matIron));
  ballastMesh.position.set(-L.cabW * 0.08, -0.02 * S, L.standoffD - 0.032 * S);
  animGroup.add(ballastMesh);
  ballastGeo.dispose();

  mountSurfaceDecal('sign_rear_spec_plate', ballastMesh, matServicePlate, [0.24 * S, 0.12 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric top-right electrical junction box + curved conduit to wall (top_down & hero asymmetry)
  const jboxX = L.cabW * 0.26;
  const jboxY = L.cabH * 0.5 + 0.044 * S;
  const jboxZ = L.cabZ - 0.025 * S;
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.095 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  const jboxMesh = markNamedPart(makeMesh('sign_junction_box', jboxGeo, matIron));
  jboxMesh.position.set(jboxX, jboxY, jboxZ);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const conduitPts = [
    [jboxX, jboxY + 0.010 * S, jboxZ - 0.055 * S],
    [jboxX + 0.04 * S, jboxY + 0.018 * S, L.standoffD * 0.65],
    [jboxX + 0.08 * S, jboxY - 0.010 * S, 0.016 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rPipe, 14, 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('sign_power_conduit', conduitGeo, matIron));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const wallFlangeGeo = new THREE.CylinderGeometry(0.038 * S, 0.042 * S, 0.020 * S, 10);
  wallFlangeGeo.rotateX(Math.PI * 0.5);
  const wallFlange = makeMesh('sign_conduit_wall_flange', wallFlangeGeo, matTrim);
  wallFlange.position.set(jboxX + 0.08 * S, jboxY - 0.010 * S, 0.010 * S);
  animGroup.add(wallFlange);
  wallFlangeGeo.dispose();

  const cableLoopPts = [
    [jboxX - 0.08 * S, jboxY, jboxZ],
    [jboxX - 0.16 * S, jboxY + 0.035 * S, jboxZ - 0.015 * S],
    [jboxX - 0.22 * S, L.cabH * 0.5 - 0.012 * S, jboxZ - 0.010 * S]
  ];
  const cableGeo = makeTaperedTube(cableLoopPts, 0.009 * S, 12, 8, { capEnds: true });
  const cableMesh = makeMesh('sign_rubber_cable', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 4. Conditional Structure: Ribbed Rain Canopy & Twin Gooseneck Sconces
  if (hasRainCanopy) {
    const canopyDepth = L.cabD + L.canopyOverhang;
    const canopyBackZ = L.standoffD - 0.010 * S;
    const canopyProfile = [
      [canopyBackZ, 0.075 * S],
      [canopyBackZ + canopyDepth, 0.018 * S],
      [canopyBackZ + canopyDepth, -0.024 * S],
      [canopyBackZ + canopyDepth - 0.032 * S, -0.024 * S],
      [canopyBackZ + canopyDepth - 0.032 * S, -0.002 * S],
      [canopyBackZ, 0.048 * S]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      canopyProfile, L.cabW + 0.08 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const canopyMesh = markNamedPart(makeMesh('sign_rain_canopy', canopyGeo, matHousing));
    canopyMesh.position.set(0, L.canopyY + 0.018 * S, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const dripLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.095 * S, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.5));
    const dripLip = makeMesh('sign_canopy_drip_lip', dripLipGeo, matTrim);
    dripLip.position.set(0, L.canopyY + 0.006 * S, canopyBackZ + canopyDepth + 0.002 * S);
    animGroup.add(dripLip);
    dripLipGeo.dispose();

    const ribGeo = makeRoundedBox(0.020 * S, 0.018 * S, canopyDepth - 0.04 * S, 0.004 * S, 1, 2.4);
    const ribCount = 5;
    for (let ri = 0; ri < ribCount; ri++) {
      const rx = -L.cabW * 0.42 + (ri / (ribCount - 1)) * (L.cabW * 0.84);
      const rib = makeMesh(`sign_canopy_rib_${ri + 1}`, ribGeo, matIron);
      rib.position.set(rx, L.canopyY + 0.068 * S, canopyBackZ + canopyDepth * 0.5);
      rib.rotation.x = 0.13;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const shadeProfile = [
      [0, 0.055 * S],
      [0.022 * S, 0.052 * S],
      [0.036 * S, 0.028 * S],
      [0.064 * S, 0],
      [0.056 * S, 0],
      [0.026 * S, 0.026 * S],
      [0, 0.038 * S]
    ];
    const shadeGeo = makeLatheProfile(shadeProfile, 14);
    const bulbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const sconceSpanX = L.cabW * 0.28;
    const sconceBaseY = L.canopyY + 0.058 * S;
    const sconceTipZ = L.cabFrontZ + L.canopyOverhang + 0.08 * S;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lx = sx * sconceSpanX;
      const neckPts = [
        [lx, sconceBaseY - 0.010 * S, L.cabZ + 0.04 * S],
        [lx, sconceBaseY + 0.085 * S, L.cabFrontZ + 0.08 * S],
        [lx, sconceBaseY + 0.045 * S, sconceTipZ]
      ];
      const neckGeo = makeTaperedTube(neckPts, 0.011 * S, 12, 8, { capEnds: true });
      const neck = makeMesh(`sign_sconce_arm_${sideTag}`, neckGeo, matIron);
      animGroup.add(neck);
      neckGeo.dispose();

      const shade = markNamedPart(makeMesh(`sign_sconce_shade_${sideTag}`, shadeGeo, matIron));
      shade.position.set(lx, sconceBaseY - 0.008 * S, sconceTipZ);
      shade.rotation.x = -0.32;
      animGroup.add(shade);

      const bulb = makeMesh(`sign_sconce_bulb_${sideTag}`, bulbGeo, matNeonSecondary, false);
      bulb.position.set(lx, sconceBaseY - 0.002 * S, sconceTipZ - 0.006 * S);
      animGroup.add(bulb);
    }
    shadeGeo.dispose();
    bulbGeo.dispose();
  }

  // 5. Conditional Structure: Chain-Hung "OPEN" Sub-Sign
  let subCabMesh = null;
  if (hasHangingSubSign) {
    const subCabGeo = makeRecessedPanel(L.subW, L.subH, L.subD, 0.028 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' });
    subCabMesh = markNamedPart(makeMesh('sign_hanging_sub_cabinet', subCabGeo, matHousing));
    subCabMesh.position.set(0, L.subY, L.cabZ);
    animGroup.add(subCabMesh);
    subCabGeo.dispose();

    const subInnerW = L.subW - 0.056 * S;
    const subInnerH = L.subH - 0.056 * S;
    const subFrontZ = L.cabZ + L.subD * 0.5;

    const subBackGeo = makeRoundedBox(subInnerW - 0.010 * S, subInnerH - 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const subBackMesh = makeMesh('sign_sub_backplate', subBackGeo, matIron);
    subBackMesh.position.set(0, L.subY, subFrontZ - 0.026 * S + 0.006 * S);
    animGroup.add(subBackMesh);
    subBackGeo.dispose();

    mountSurfaceDecal('sign_sub_open_graphic', subBackMesh, matSubFace, [subInnerW - 0.018 * S, subInnerH - 0.018 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const snw = subInnerW * 0.5 - 0.018 * S;
    const snh = subInnerH * 0.5 - 0.018 * S;
    const snz = subFrontZ - 0.009 * S;
    const subNeonGeo = makeTaperedTube([
      [-snw, L.subY + snh, snz],
      [snw, L.subY + snh, snz],
      [snw, L.subY - snh, snz],
      [-snw, L.subY - snh, snz]
    ], L.rNeon * 0.72, 24, 8, { closed: true });
    const subNeonMesh = makeMesh('sign_sub_neon_tube', subNeonGeo, matNeonSecondary, false);
    animGroup.add(subNeonMesh);
    subNeonGeo.dispose();

    const subGlassGeo = makeRoundedBox(subInnerW - 0.006 * S, subInnerH - 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const subGlassMesh = makeMesh('sign_sub_glass', subGlassGeo, matGlass, false);
    subGlassMesh.position.set(0, L.subY, subFrontZ - 0.004 * S);
    animGroup.add(subGlassMesh);
    subGlassGeo.dispose();

    const rEyelet = 0.018 * S;
    const eyeletGeo = new THREE.TorusGeometry(rEyelet, 0.006 * S, 8, 12);
    const chainSpanX = L.subW * 0.34;
    const chainTopY = -L.cabH * 0.5;
    const chainBotY = L.subY + L.subH * 0.5;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * chainSpanX;

      makeStrutBetween(
        `sign_sub_chain_${sideTag}`,
        [cx, chainTopY + 0.014 * S, L.cabZ],
        [cx, chainBotY - 0.014 * S, L.cabZ],
        0.008 * S, matIron, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );

      const topEye = makeMesh(`sign_sub_eye_top_${sideTag}`, eyeletGeo, matTrim);
      topEye.position.set(cx, chainTopY - 0.008 * S, L.cabZ);
      animGroup.add(topEye);

      const botEye = makeMesh(`sign_sub_eye_bot_${sideTag}`, eyeletGeo, matTrim);
      botEye.position.set(cx, chainBotY + 0.008 * S, L.cabZ);
      animGroup.add(botEye);
    }
    eyeletGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  const topPerchY = hasRainCanopy ? (L.canopyY + 0.095 * S) : (L.cabH * 0.5 + 0.008 * S);
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topPerchY, L.cabZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(cabMesh, {
    name: 'col_sign_cabinet',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  if (subCabMesh) {
    addAutoCollider(subCabMesh, {
      name: 'col_sign_sub',
      type: 'box',
      parentNode: animGroup,
      pad: 0.015 * S,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}