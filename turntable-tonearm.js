// Asset: turntable_tonearm | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hi-Fi direct-gimbal turntable tonearm with articulated yaw/pitch bearing, cueing lever, S-curve/straight wand, and target stylus lamp.

export const meta = {
  id: 'turntable_tonearm',
  name: 'Hi-Fi Turntable Tonearm',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_arm', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'audio', 'turntable', 'tonearm', 'vinyl', 'hifi', 'music', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Rear plinth deck mount for record weights, stylus gauges, or small studio accessories',
    slot_1: 'Headshell cartridge bay for swappable phono cartridges or tracking weights',
    slot_2: 'Stylus needle tip anchor for audio sparkle or groove-tracking status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'technics_silver',
      options: ['technics_silver', 'walnut_studio', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.76,
      step: 0.04
    },
    wandStyle: {
      type: 'select',
      group: 'structure',
      default: 's_curved',
      options: ['s_curved', 'straight_carbon']
    },
    hasCueLampAndRest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armPosition: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Classic Silver S-Arm',
      values: {
        colorway: 'technics_silver',
        accentColor: '',
        armLength: 0.62,
        wandStyle: 's_curved',
        hasCueLampAndRest: true,
        armPosition: 0.2,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Obsidian Straight',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '',
        armLength: 0.48,
        wandStyle: 'straight_carbon',
        hasCueLampAndRest: false,
        armPosition: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Studio Walnut Long-Reach',
      values: {
        colorway: 'walnut_studio',
        accentColor: '',
        armLength: 0.76,
        wandStyle: 's_curved',
        hasCueLampAndRest: true,
        armPosition: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Booth Cue Glow',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '#00E5FF',
        armLength: 0.66,
        wandStyle: 's_curved',
        hasCueLampAndRest: true,
        armPosition: 0.8,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Walnut Carbon Straight',
      values: {
        colorway: 'walnut_studio',
        accentColor: '#FF9E2C',
        armLength: 0.62,
        wandStyle: 'straight_carbon',
        hasCueLampAndRest: true,
        armPosition: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'vinyl_turntable_platter',
    'retro_hi_fi_amplifier',
    'vintage_vinyl_record_crate',
    'studio_monitor_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['technics_silver', 'walnut_studio', 'matte_obsidian'], 'technics_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.48, 0.76, 0.62);
  const wandStyle = pick(options.wandStyle, ['s_curved', 'straight_carbon'], 's_curved');
  const hasCueLampAndRest = options.hasCueLampAndRest !== undefined ? Boolean(options.hasCueLampAndRest) : true;
  const armPosition = clamp(options.armPosition, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, armLength, wandStyle, hasCueLampAndRest, armPosition, nightMode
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
    technics_silver: {
      plinth: '#B8C4D0',
      topPlate: '#9AA8B8',
      darkMetal: '#3A414A',
      chrome: '#DCE5EE',
      brass: '#D4A24C',
      cartridge: '#C93B4B',
      led: '#00E5FF',
      plinthRough: 0.36,
      plinthMetal: 0.48,
      plinthHdrMetal: 0.82
    },
    walnut_studio: {
      plinth: '#7C4F2B',
      topPlate: '#4A3828',
      darkMetal: '#2E333B',
      chrome: '#D8DFE6',
      brass: '#E0AE4F',
      cartridge: '#2F6FD6',
      led: '#FF9E2C',
      plinthRough: 0.72,
      plinthMetal: 0.04,
      plinthHdrMetal: 0.08
    },
    matte_obsidian: {
      plinth: '#2E333B',
      topPlate: '#22262C',
      darkMetal: '#48505C',
      chrome: '#C8D3DE',
      brass: '#D4A24C',
      cartridge: '#E07A2E',
      led: '#00E5FF',
      plinthRough: 0.56,
      plinthMetal: 0.24,
      plinthHdrMetal: 0.52
    }
  };
  const pal = PALETTES[colorway] || PALETTES.technics_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const footH = 0.036;
  const plinthW = 0.38;
  const plinthH = 0.072;
  const plinthD = 0.36;
  const plinthY = footH + plinthH * 0.5;
  const deckY = footH + plinthH;
  const topPlateH = 0.012;
  const topSurfaceY = deckY + topPlateH;
  const gimbalZ = -0.025;
  const rVta = 0.118;
  const vtaH = 0.032;
  const rPedestal = 0.074;
  const pedestalH = 0.044;
  const gimbalY = topSurfaceY + vtaH + pedestalH;
  const trunnionLocalY = 0.078;
  const yokeHalfW = 0.056;
  const wandLen = armLength;
  const rWand = 0.0115;
  const cwStubLen = 0.145;
  const rCw = 0.034;
  const rDial = 0.032;
  const rFoot = 0.038;
  const rLamp = 0.024;
  const isStraight = wandStyle === 'straight_carbon';

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthY, deckY, topPlateH, topSurfaceY,
    gimbalZ, rVta, vtaH, rPedestal, pedestalH, gimbalY, trunnionLocalY, yokeHalfW,
    wandLen, rWand, cwStubLen, rCw, rDial, rFoot, rLamp, isStraight,
    hasCueLampAndRest, armPosition
  });

  const matPlinth = makeMat('mat_tonearm_plinth', 'primary_surface', {
    color: pal.plinth,
    roughness: pal.plinthRough,
    metalness: pal.plinthMetal,
    hdrMetalness: pal.plinthHdrMetal,
    microTexture: true,
    microKind: colorway === 'walnut_studio' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTopPlate = makeMat('mat_tonearm_top_plate', 'secondary_trim', {
    color: pal.topPlate,
    roughness: 0.42,
    metalness: 0.42,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_tonearm_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tonearm_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_tonearm_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matCarbon = makeMat('mat_tonearm_carbon', 'metal_hardware', {
    color: '#2B3038',
    roughness: 0.34,
    metalness: 0.38,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'carbon_weave'
  });
  const matBrass = makeMat('mat_tonearm_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCartridge = makeMat('mat_tonearm_cartridge', 'cloth_accent', {
    color: pal.cartridge,
    roughness: 0.28,
    metalness: 0.14
  });
  const matRcaRed = makeMat('mat_tonearm_rca_red', 'cloth_accent', {
    color: '#C93B4B',
    roughness: 0.46,
    metalness: 0.04
  });
  const matRcaWhite = makeMat('mat_tonearm_rca_white', 'secondary_trim', {
    color: '#EEF5FB',
    roughness: 0.48,
    metalness: 0.04
  });
  const matCueLed = makeMat('mat_tonearm_cue_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLensGlass = makeMat('mat_tonearm_lens_glass', 'glass_clear', {
    color: '#A8E6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.technics_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tonearm_plinth) {
      matByName.mat_tonearm_plinth.color.set(p.plinth);
      setBasePbr(matByName.mat_tonearm_plinth, {
        roughness: p.plinthRough,
        metalness: p.plinthMetal,
        hdrMetalness: p.plinthHdrMetal
      });
    }
    if (matByName.mat_tonearm_top_plate) matByName.mat_tonearm_top_plate.color.set(p.topPlate);
    if (matByName.mat_tonearm_chrome) matByName.mat_tonearm_chrome.color.set(p.chrome);
    if (matByName.mat_tonearm_dark_metal) matByName.mat_tonearm_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_tonearm_brass) matByName.mat_tonearm_brass.color.set(p.brass);
    if (matByName.mat_tonearm_cartridge) matByName.mat_tonearm_cartridge.color.set(p.cartridge);
    if (matByName.mat_tonearm_cue_led) {
      matByName.mat_tonearm_cue_led.color.set(lHex);
      setDayEmissive(matByName.mat_tonearm_cue_led, lHex, 0.24);
      setNightEmissive(matByName.mat_tonearm_cue_led, lHex, 1.45);
    }
  });

  // 1. Plinth, Top Armboard Plate & 4 Isolation Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.016, 2, roleProfile.smoothness, 0.96
  ));
  const plinthMesh = markNamedPart(makeMesh('tonearm_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.036, L.topPlateH + 0.008, L.plinthD - 0.036, 0.008, 1, 2.5
  ));
  const topPlateMesh = markNamedPart(makeMesh('tonearm_top_plate', topPlateGeo, matTopPlate));
  topPlateMesh.position.set(0, L.deckY + L.topPlateH * 0.5 - 0.002, 0);
  animGroup.add(topPlateMesh);
  topPlateGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, 0.008],
    [L.rFoot * 0.94, 0.022],
    [L.rFoot * 0.78, L.footH + 0.010],
    [0, L.footH + 0.010]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, 0.010],
    [L.rFoot * 1.03, 0.010],
    [L.rFoot * 1.03, 0.018],
    [0, 0.018]
  ], 16);
  const cornerScrewGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.010, 8);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.060);
      const fz = sz * (L.plinthD * 0.5 - 0.060);
      const foot = makeMesh(`isolation_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const fRing = makeMesh(`isolation_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matBrass);
      fRing.position.set(fx, 0, fz);
      animGroup.add(fRing);

      const screw = makeMesh(`armboard_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerScrewGeo, matChrome);
      screw.position.set(sx * (L.plinthW * 0.5 - 0.036), L.topSurfaceY + 0.003, sz * (L.plinthD * 0.5 - 0.036));
      animGroup.add(screw);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();
  cornerScrewGeo.dispose();

  // Front Nameplate Badge Decal
  const matFrontBadge = makeCanvasDecal('mat_tonearm_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-1200 MKII · GIMBAL', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DIRECT DRIVE PRECISION ARM', w * 0.5, h * 0.74, w - 48);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('tonearm_front_badge', plinthMesh, matFrontBadge, [0.22, 0.048], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Back-3/4 Detail: Recessed RCA Phono Output Panel + Twin Jacks + Ground Thumbscrew
  const rcaPanelGeo = makeRecessedPanel(0.18, 0.044, 0.018, 0.010, 0.008, 0.004, { upAxis: '-z' });
  const rcaPanel = markNamedPart(makeMesh('tonearm_rca_plate', rcaPanelGeo, matDarkMetal));
  rcaPanel.position.set(0, L.plinthY, -L.plinthD * 0.5 - 0.005);
  animGroup.add(rcaPanel);
  rcaPanelGeo.dispose();

  const rcaJackGeo = makeLatheProfile([
    [0, 0],
    [0.014, 0],
    [0.014, 0.008],
    [0.011, 0.010],
    [0.011, 0.022],
    [0.007, 0.024],
    [0, 0.024]
  ], 12);
  const rcaBandGeo = new THREE.CylinderGeometry(0.0145, 0.0145, 0.007, 12);
  for (const [tag, rx, bandMat] of [['l', -0.046, matRcaWhite], ['r', -0.004, matRcaRed]]) {
    const jack = makeMesh(`rca_jack_${tag}`, rcaJackGeo, matBrass);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(rx, L.plinthY, -L.plinthD * 0.5 - 0.008);
    animGroup.add(jack);

    const band = makeMesh(`rca_ring_${tag}`, rcaBandGeo, bandMat);
    band.rotation.x = -Math.PI * 0.5;
    band.position.set(rx, L.plinthY, -L.plinthD * 0.5 - 0.014);
    animGroup.add(band);
  }
  rcaJackGeo.dispose();
  rcaBandGeo.dispose();

  const gndScrewGeo = makeLatheProfile([
    [0, 0],
    [0.007, 0],
    [0.007, 0.012],
    [0.013, 0.014],
    [0.013, 0.024],
    [0.009, 0.027],
    [0, 0.027]
  ], 10);
  const gndScrew = makeMesh('rca_ground_post', gndScrewGeo, matBrass);
  gndScrew.rotation.x = -Math.PI * 0.5;
  gndScrew.position.set(0.052, L.plinthY, -L.plinthD * 0.5 - 0.008);
  animGroup.add(gndScrew);
  gndScrewGeo.dispose();

  // 2. VTA Height Adjustment Ring, Pedestal Collar & Anti-Skate Dial
  const vtaGeo = makeLatheProfile([
    [0, -0.010],
    [L.rVta, -0.010],
    [L.rVta, L.vtaH * 0.55],
    [L.rVta * 0.94, L.vtaH * 0.72],
    [L.rVta * 0.90, L.vtaH],
    [0, L.vtaH]
  ], 24);
  const vtaRing = markNamedPart(makeMesh('vta_height_ring', vtaGeo, matDarkMetal));
  vtaRing.position.set(0, L.topSurfaceY, L.gimbalZ);
  animGroup.add(vtaRing);
  vtaGeo.dispose();

  // Circular VTA Degree Scale Decal on top of VTA ring
  const matVtaScale = makeCanvasDecal('mat_vta_scale_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#262C34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE5EE';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const major = i % 6 === 0;
      const r0 = w * (major ? 0.36 : 0.40);
      const r1 = w * 0.44;
      ctx2d.strokeStyle = major ? '#D4A24C' : '#9AA8B8';
      ctx2d.lineWidth = major ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('vta_scale_ring_decal', vtaRing, matVtaScale, [L.rVta * 1.64, L.rVta * 1.64], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const pedestalGeo = makeLatheProfile([
    [0, -0.010],
    [L.rPedestal, -0.010],
    [L.rPedestal, L.pedestalH * 0.55],
    [L.rPedestal * 0.86, L.pedestalH * 0.85],
    [L.rPedestal * 0.80, L.pedestalH + 0.008],
    [0, L.pedestalH + 0.008]
  ], 20);
  const pedestalMesh = markNamedPart(makeMesh('gimbal_pedestal', pedestalGeo, matChrome));
  pedestalMesh.position.set(0, L.topSurfaceY + L.vtaH, L.gimbalZ);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  // Anti-Skate Dial on +X side of VTA deck
  const dialX = 0.098;
  const dialZ = L.gimbalZ + 0.068;
  const dialGeo = makeLatheProfile([
    [0, -0.010],
    [L.rDial, -0.010],
    [L.rDial, 0.022],
    [L.rDial * 0.88, 0.030],
    [0, 0.030]
  ], 18);
  const antiskateDial = markNamedPart(makeMesh('antiskate_dial', dialGeo, matDarkMetal));
  antiskateDial.position.set(dialX, L.topSurfaceY + L.vtaH * 0.45, dialZ);
  animGroup.add(antiskateDial);
  dialGeo.dispose();

  const matAntiskateDecal = makeCanvasDecal('mat_antiskate_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['0', '1', '2', '3'];
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI * 0.5 + (i / 4) * Math.PI * 2;
      ctx2d.fillText(labels[i], cx + Math.cos(a) * w * 0.27, cy + Math.sin(a) * w * 0.27, 48);
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('antiskate_dial_face', antiskateDial, matAntiskateDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  // 3. Hydraulic Cueing Lever (Mandatory `hinge_mechanism` baseline `lever_pivot`)
  const leverPivotY = L.topSurfaceY + L.vtaH + 0.022;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.068, leverPivotY, L.gimbalZ + 0.015], {
    role: 'cue_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: L.armPosition
  }));
  // When armPosition is near 0 (parked/cued up), lever is tilted up (-0.65 rad); when playing (0.5..1.0), lowered (0 rad)
  const cueUpRatio = L.armPosition < 0.25 ? 1.0 - L.armPosition * 2.5 : 0.0;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_cue_offset', { rot: [-cueUpRatio * 0.65, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.024, 12);
  const leverHub = makeMesh('cue_lever_hub', leverHubGeo, matChrome);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverShaftGeo = makeTaperedTube(
    [[0.008, 0, 0], [0.036, 0.010, 0.048], [0.044, 0.014, 0.095]],
    [0.0065, 0.0055, 0.005], 10, 8
  );
  const leverShaft = makeMesh('cue_lever_arm', leverShaftGeo, matChrome);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.014, 0.032, 0.005, 1, 2.6));
  const leverTip = markNamedPart(makeMesh('cue_lever_paddle', leverTipGeo, matRubber));
  leverTip.position.set(0.044, 0.015, 0.106);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // Hydraulic Lift Arc Bar (stationary damped bar sitting directly beneath wand path)
  const liftPostGeo = new THREE.CylinderGeometry(0.007, 0.009, 0.068, 10);
  const liftPost = makeMesh('cue_lift_plunger', liftPostGeo, matChrome);
  liftPost.position.set(0.022, L.gimbalY + 0.018, L.gimbalZ + 0.088);
  animGroup.add(liftPost);
  liftPostGeo.dispose();

  const liftArcGeo = makeTaperedTube(
    [[-0.065, 0, 0.006], [-0.020, 0, 0], [0.036, 0, 0.008]],
    [0.006, 0.007, 0.006], 12, 8, { profile: 'd_trim', aspect: 1.2 }
  );
  const liftArc = markNamedPart(makeMesh('cue_lift_bar', liftArcGeo, matRubber));
  liftArc.position.set(0.010, L.gimbalY + 0.052 + cueUpRatio * 0.010, L.gimbalZ + 0.088);
  animGroup.add(liftArc);
  liftArcGeo.dispose();

  // 4. Optional Pop-Up Target Cueing Stylus Lamp & Armrest Post (`hasCueLampAndRest`)
  if (L.hasCueLampAndRest) {
    // Armrest Post & U-Cradle at front edge of plinth
    const restX = 0.030;
    const restZ = L.plinthD * 0.5 - 0.052;
    const restH = L.gimbalY + L.trunnionLocalY - L.topSurfaceY - 0.016;
    const restPostGeo = makeLatheProfile([
      [0, -0.010],
      [0.018, -0.010],
      [0.014, 0.012],
      [0.009, restH],
      [0, restH]
    ], 12);
    const restPost = markNamedPart(makeMesh('armrest_post', restPostGeo, matDarkMetal));
    restPost.position.set(restX, L.topSurfaceY, restZ);
    animGroup.add(restPost);
    restPostGeo.dispose();

    const cradleGeo = makeTaperedTube(
      [[-0.018, 0.014, 0], [-0.012, 0, 0], [0, -0.004, 0], [0.012, 0, 0], [0.018, 0.016, 0]],
      0.0055, 12, 8
    );
    const cradle = makeMesh('armrest_cradle', cradleGeo, matRubber);
    cradle.position.set(restX, L.topSurfaceY + restH, restZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    // Pop-Up Target Cueing Stylus Lamp on front-left (+X, +Z) plinth corner
    const lampX = L.plinthW * 0.5 - 0.068;
    const lampZ = L.plinthD * 0.5 - 0.062;
    const lampBaseGeo = makeLatheProfile([
      [0, -0.010],
      [L.rLamp * 1.15, -0.010],
      [L.rLamp * 1.15, 0.014],
      [L.rLamp * 0.92, 0.022],
      [L.rLamp * 0.85, 0.088],
      [L.rLamp * 0.95, 0.098],
      [0, 0.098]
    ], 16);
    const lampTower = markNamedPart(makeMesh('cue_lamp_tower', lampBaseGeo, matChrome));
    lampTower.position.set(lampX, L.topSurfaceY, lampZ);
    animGroup.add(lampTower);
    lampBaseGeo.dispose();

    const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.028, 0.044, 0.007, 1, 2.5));
    const lampHood = makeMesh('cue_lamp_hood', lampHoodGeo, matDarkMetal);
    lampHood.position.set(lampX - 0.004, L.topSurfaceY + 0.096, lampZ + 0.008);
    lampHood.rotation.y = -0.35;
    animGroup.add(lampHood);
    lampHoodGeo.dispose();

    const lampCoreGeo = new THREE.SphereGeometry(0.012, 10, 8);
    const lampCore = markNamedPart(makeMesh('cue_lamp_emitter', lampCoreGeo, matCueLed, false));
    lampCore.position.set(lampX - 0.010, L.topSurfaceY + 0.094, lampZ + 0.022);
    animGroup.add(lampCore);
    lampCoreGeo.dispose();

    const lampLensGeo = new THREE.SphereGeometry(0.015, 12, 8);
    const lampLens = makeMesh('cue_lamp_lens', lampLensGeo, matLensGlass, false);
    lampLens.position.set(lampX - 0.011, L.topSurfaceY + 0.094, lampZ + 0.024);
    animGroup.add(lampLens);
    lampLensGeo.dispose();

    // Asymmetric Rear-Left (-X, -Z) Anti-Static Stylus Brush Dock
    const brushDockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.026, 0.068, 0.008, 1, 2.4));
    const brushDock = markNamedPart(makeMesh('stylus_brush_dock', brushDockGeo, matDarkMetal));
    brushDock.position.set(-L.plinthW * 0.5 + 0.064, L.topSurfaceY + 0.010, -L.plinthD * 0.5 + 0.072);
    animGroup.add(brushDock);
    brushDockGeo.dispose();

    const brushPadGeo = makeRoundedBox(0.034, 0.014, 0.048, 0.004, 1, 2.2);
    const brushPad = makeMesh('stylus_brush_pad', brushPadGeo, matCartridge);
    brushPad.position.set(-L.plinthW * 0.5 + 0.064, L.topSurfaceY + 0.024, -L.plinthD * 0.5 + 0.072);
    animGroup.add(brushPad);
    brushPadGeo.dispose();
  }

  // Tiny localized Power / Lock Status LED Pip on front-left bezel (always present for night affordance)
  const powerPipGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.008, 10);
  const powerPip = makeMesh('plinth_status_led', powerPipGeo, matCueLed, false);
  powerPip.position.set(-L.plinthW * 0.5 + 0.055, L.topSurfaceY + 0.003, L.plinthD * 0.5 - 0.050);
  animGroup.add(powerPip);
  powerPipGeo.dispose();

  // 5. Articulated Gimbal Yaw Pivot (`tonearm_yaw_pivot`)
  const yawPivot = markNamedPart(mountPivotAtLocal('tonearm_yaw_pivot', animGroup, [0, L.gimbalY, L.gimbalZ], {
    role: 'tonearm_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 12] },
    defaultOpenRatio: L.armPosition
  }));
  const yawOffset = makeOffsetGroup(yawPivot, 'tonearm_yaw_offset', { rot: [0, -L.armPosition * 0.44, 0] });

  // Outer Gimbal Yoke Frame (Base Bridge + Left/Right Bearing Cheeks + Top Arch)
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.15, 0.022, 0.062, 0.007, 1, 2.6));
  const yokeBase = makeMesh('gimbal_yoke_base', yokeBaseGeo, matDarkMetal);
  yokeBase.position.set(0, 0.006, 0);
  yawOffset.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.trunnionLocalY + 0.036, 0.048, 0.006, 1, 2.5));
  const bearingCapGeo = makeLatheProfile([
    [0, 0],
    [0.016, 0],
    [0.016, 0.008],
    [0.011, 0.014],
    [0, 0.014]
  ], 14);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`gimbal_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matChrome);
    cheek.position.set(sx * L.yokeHalfW, (L.trunnionLocalY + 0.020) * 0.5, 0);
    yawOffset.add(cheek);

    const bCap = makeMesh(`gimbal_bearing_cap_${sx > 0 ? 'l' : 'r'}`, bearingCapGeo, matBrass);
    bCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bCap.position.set(sx * (L.yokeHalfW + 0.007), L.trunnionLocalY, 0);
    yawOffset.add(bCap);
  }
  cheekGeo.dispose();

  const topArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.18, 0.018, 0.042, 0.006, 1, 2.6));
  const topArch = markNamedPart(makeMesh('gimbal_top_arch', topArchGeo, matDarkMetal));
  topArch.position.set(0, L.trunnionLocalY + 0.042, 0);
  yawOffset.add(topArch);
  topArchGeo.dispose();

  const topCap = makeMesh('gimbal_top_screw', bearingCapGeo, matBrass);
  topCap.position.set(0, L.trunnionLocalY + 0.049, 0);
  yawOffset.add(topCap);
  bearingCapGeo.dispose();

  // 6. Articulated Gimbal Pitch Pivot (`tonearm_pitch_pivot`)
  const pitchPivot = markNamedPart(mountPivotAtLocal('tonearm_pitch_pivot', yawOffset, [0, L.trunnionLocalY, 0], {
    role: 'tonearm_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 8] },
    defaultOpenRatio: cueUpRatio
  }));
  const pitchOffset = makeOffsetGroup(pitchPivot, 'tonearm_pitch_offset', { rot: [-cueUpRatio * 0.09, 0, 0] });

  // Inner Gimbal Block & Horizontal Trunnion Axle
  const innerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.048, 0.056, 0.009, 1, 2.5));
  const innerBlock = markNamedPart(makeMesh('gimbal_inner_block', innerBlockGeo, matDarkMetal));
  pitchOffset.add(innerBlock);
  innerBlockGeo.dispose();

  makeStrutBetween('gimbal_trunnion_axle', [-L.yokeHalfW, 0, 0], [L.yokeHalfW, 0, 0], 0.009, matChrome, {
    embed: 0.008, radialSeg: 10, parent: pitchOffset
  });

  // Rear Counterweight Stub Shaft, Heavy Drum & Calibrated Force Ring
  const stubGeo = makeTaperedTube([[0, 0, -0.018], [0, 0, -L.cwStubLen]], [L.rWand * 1.1, L.rWand * 0.95], 8, 12);
  const stubMesh = makeMesh('counterweight_stub', stubGeo, matChrome);
  pitchOffset.add(stubMesh);
  stubGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, -0.048],
    [L.rCw * 0.88, -0.048],
    [L.rCw, -0.040],
    [L.rCw, 0.036],
    [L.rCw * 0.92, 0.044],
    [0, 0.044]
  ], 22);
  const cwDrum = markNamedPart(makeMesh('counterweight_drum', cwGeo, matChrome));
  cwDrum.rotation.x = Math.PI * 0.5;
  cwDrum.position.set(0, 0, -L.cwStubLen * 0.66);
  pitchOffset.add(cwDrum);
  cwGeo.dispose();

  const cwRingGeo = makeLatheProfile([
    [0, -0.012],
    [L.rCw * 1.04, -0.012],
    [L.rCw * 1.04, 0.012],
    [0, 0.012]
  ], 22);
  const cwDialRing = makeMesh('counterweight_scale_ring', cwRingGeo, matDarkMetal);
  cwDialRing.rotation.x = Math.PI * 0.5;
  cwDialRing.position.set(0, 0, -L.cwStubLen * 0.66 + 0.030);
  pitchOffset.add(cwDialRing);
  cwRingGeo.dispose();

  // Rear end-cap on counterweight stub
  const cwEndGeo = new THREE.SphereGeometry(L.rWand * 1.15, 10, 8);
  const cwEndCap = makeMesh('counterweight_end_cap', cwEndGeo, matBrass);
  cwEndCap.position.set(0, 0, -L.cwStubLen);
  pitchOffset.add(cwEndCap);
  cwEndGeo.dispose();

  // 7. Tonearm Wand (`s_curved` vs `straight_carbon`)
  const wandPts = L.isStraight
    ? [
        [0, 0, 0.016],
        [0, 0, L.wandLen * 0.35],
        [0, 0, L.wandLen * 0.70],
        [0, 0, L.wandLen]
      ]
    : [
        [0, 0, 0.016],
        [0.012, 0, L.wandLen * 0.24],
        [0.034, 0, L.wandLen * 0.48],
        [0.018, 0, L.wandLen * 0.72],
        [-0.016, 0, L.wandLen * 0.88],
        [-0.038, 0, L.wandLen]
      ];
  const wandRadii = L.isStraight
    ? [L.rWand * 1.12, L.rWand * 1.02, L.rWand * 0.90, L.rWand * 0.80]
    : [L.rWand, L.rWand, L.rWand * 0.96, L.rWand * 0.92, L.rWand * 0.88, L.rWand * 0.86];
  const wandGeo = makeTaperedTube(wandPts, wandRadii, 24, 14);
  const wandMesh = markNamedPart(makeMesh('tonearm_wand', wandGeo, L.isStraight ? matCarbon : matChrome));
  pitchOffset.add(wandMesh);
  wandGeo.dispose();

  // Wand Root Collar
  const rootCollarGeo = new THREE.CylinderGeometry(L.rWand * 1.48, L.rWand * 1.62, 0.028, 14);
  const rootCollar = makeMesh('wand_root_collar', rootCollarGeo, matBrass);
  rootCollar.rotation.x = Math.PI * 0.5;
  rootCollar.position.set(0, 0, 0.030);
  pitchOffset.add(rootCollar);
  rootCollarGeo.dispose();

  // 8. Bayonet Locking Collar, Slotted Headshell, Finger Lift & Phono Cartridge
  const tipPt = wandPts[wandPts.length - 1];
  const prevPt = wandPts[wandPts.length - 2];
  const headshellYaw = L.isStraight
    ? -0.36
    : Math.atan2(tipPt[0] - prevPt[0], tipPt[2] - prevPt[2]);

  const headshellGroup = makeOffsetGroup(pitchOffset, 'headshell_mount_offset', {
    pos: [tipPt[0], tipPt[1], tipPt[2]],
    rot: [0, headshellYaw, 0]
  });

  // SME Bayonet Nut
  const bayonetGeo = makeLatheProfile([
    [0, -0.016],
    [L.rWand * 1.42, -0.016],
    [L.rWand * 1.48, -0.008],
    [L.rWand * 1.48, 0.012],
    [L.rWand * 1.25, 0.018],
    [0, 0.018]
  ], 14);
  const bayonetNut = markNamedPart(makeMesh('headshell_bayonet_nut', bayonetGeo, matDarkMetal));
  bayonetNut.rotation.x = Math.PI * 0.5;
  headshellGroup.add(bayonetNut);
  bayonetGeo.dispose();

  // Headshell Tapered Body
  const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016, 0.012],
    [0.016, 0.012],
    [0.024, 0.036],
    [0.022, 0.098],
    [0.012, 0.114],
    [-0.012, 0.114],
    [-0.022, 0.098],
    [-0.024, 0.036]
  ], 0.014, 0.004, { axis: 'y', cornerRadius: 0.005, bevelSegments: 1 }));
  const shellMesh = markNamedPart(makeMesh('headshell_body', shellGeo, matDarkMetal));
  shellMesh.position.set(0, 0.005, 0);
  headshellGroup.add(shellMesh);
  shellGeo.dispose();

  // Top Weight-Reduction Slot Recess & Twin Brass Cartridge Bolts
  const slotPlateGeo = makeRoundedBox(0.028, 0.006, 0.044, 0.002, 1, 2.2);
  const slotPlate = makeMesh('headshell_top_inlay', slotPlateGeo, matChrome);
  slotPlate.position.set(0, 0.014, 0.068);
  headshellGroup.add(slotPlate);
  slotPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.010, 8);
  for (const [sideTag, bx] of [['l', 0.011], ['r', -0.011]]) {
    const bolt = makeMesh(`cartridge_bolt_${sideTag}`, boltGeo, matBrass);
    bolt.position.set(bx, 0.016, 0.072);
    headshellGroup.add(bolt);
  }
  boltGeo.dispose();

  // Curved Finger Lift Hook on outer (+X) edge of headshell
  const liftHookGeo = makeTaperedTube([
    [0.018, 0.008, 0.056],
    [0.042, 0.012, 0.066],
    [0.054, 0.022, 0.088],
    [0.048, 0.030, 0.104]
  ], [0.0038, 0.0035, 0.0032, 0.0028], 12, 8);
  const fingerLift = markNamedPart(makeMesh('headshell_finger_lift', liftHookGeo, matChrome));
  headshellGroup.add(fingerLift);
  liftHookGeo.dispose();

  // Phono Cartridge Housing slung beneath headshell
  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.028, 0.058, 0.006, 1, 2.4, 0.90));
  const cartMesh = markNamedPart(makeMesh('phono_cartridge', cartGeo, matCartridge));
  cartMesh.position.set(0, -0.014, 0.068);
  headshellGroup.add(cartMesh);
  cartGeo.dispose();

  // Tiny Cartridge Tracking Accent Strip (localized emissive)
  const cartLedGeo = makeRoundedBox(0.020, 0.005, 0.006, 0.001, 1, 2.0);
  const cartLed = makeMesh('cartridge_front_led', cartLedGeo, matCueLed, false);
  cartLed.position.set(0, -0.012, 0.098);
  headshellGroup.add(cartLed);
  cartLedGeo.dispose();

  // Cartridge Lead Wire Pin Bridge (embedded cleanly between bayonet and cartridge rear)
  for (const [wTag, wx, wMat] of [['l', 0.007, matBrass], ['r', -0.007, matChrome]]) {
    makeStrutBetween(`cartridge_lead_${wTag}`, [wx, -0.002, 0.018], [wx * 1.2, -0.012, 0.044], 0.0025, wMat, {
      embed: 0.004, radialSeg: 6, parent: headshellGroup
    });
  }

  // Stylus Cantilever & Faceted Diamond Needle Tip
  const stylusTipLocal = [0, -0.040, 0.096];
  makeStrutBetween('stylus_cantilever', [0, -0.024, 0.072], stylusTipLocal, [0.0028, 0.0016], matChrome, {
    embed: 0.004, radialSeg: 6, parent: headshellGroup
  });
  const stylusTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.0042, 0.011, 5)));
  const stylusTip = markNamedPart(makeMesh('stylus_diamond_tip', stylusTipGeo, matBrass));
  stylusTip.rotation.x = Math.PI;
  stylusTip.position.set(stylusTipLocal[0], stylusTipLocal[1] - 0.003, stylusTipLocal[2]);
  headshellGroup.add(stylusTip);
  stylusTipGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, -L.plinthD * 0.5 + 0.055], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', headshellGroup, [0, -0.014, 0.068], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', headshellGroup, [stylusTipLocal[0], stylusTipLocal[1] - 0.008, stylusTipLocal[2]], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, topPlateMesh, vtaRing], {
    name: 'col_tonearm_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cwDrum, wandMesh, shellMesh, cartMesh], {
    name: 'col_tonearm_wand',
    type: 'box',
    parentNode: pitchOffset,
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