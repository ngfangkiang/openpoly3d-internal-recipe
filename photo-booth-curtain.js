// Asset: photo_booth_curtain | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic retro photo booth featuring an articulated pleated velvet curtain on a brass rod, illuminated marquee, camera flash console, and photo-strip dispenser.

export const meta = {
  id: 'photo_booth_curtain',
  name: 'Photo Booth Curtain',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_curtain', 'interactive_kiosk', 'customizable_colorway'],
  sceneTags: ['retro', 'photo_booth', 'curtain', 'arcade', 'kiosk', 'prop', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Interior swivel stool seat anchor for a seated character or prop',
    interior_socket: 'Inside photo booth alcove for handheld props or flash status VFX',
    slot_1: 'External photo-strip pickup tray for printed photo strips or small pickups',
    top_stack: 'Roof crown center for stacking small decorative props or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_crimson',
      options: ['vintage_crimson', 'arcade_teal', 'noir_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.05,
      max: 1.45,
      step: 0.05
    },
    hasMarqueeAndStrips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Crimson Booth',
      values: { colorway: 'vintage_crimson', accentColor: '', boothWidth: 1.22, hasMarqueeAndStrips: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Closed',
      values: { colorway: 'noir_gold', accentColor: '', boothWidth: 1.05, hasMarqueeAndStrips: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Arcade Open',
      values: { colorway: 'arcade_teal', accentColor: '', boothWidth: 1.45, hasMarqueeAndStrips: true, openAmount: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Neon Booth',
      values: { colorway: 'vintage_crimson', accentColor: '#00E5FF', boothWidth: 1.26, hasMarqueeAndStrips: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Teal Booth',
      values: { colorway: 'arcade_teal', accentColor: '#FF9E2C', boothWidth: 1.35, hasMarqueeAndStrips: false, openAmount: 0.70, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_coin_changer',
    'retro_arcade_cabinet',
    'neon_photo_signboard',
    'velvet_stanchion_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSubdividedSheet, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_crimson', 'arcade_teal', 'noir_gold'], 'vintage_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothWidth = clamp(options.boothWidth, 1.05, 1.45, 1.22);
  const hasMarqueeAndStrips = options.hasMarqueeAndStrips !== undefined ? Boolean(options.hasMarqueeAndStrips) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothWidth, hasMarqueeAndStrips, openAmount, nightMode, scale: scaleVal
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
    vintage_crimson: {
      body: '#EFE5D4',
      trim: '#363C47',
      curtain: '#A82638',
      leather: '#5A3424',
      brass: '#D4A24C',
      iron: '#323842',
      glow: '#FF9E2C'
    },
    arcade_teal: {
      body: '#2C7D87',
      trim: '#F4ECDC',
      curtain: '#C9424B',
      leather: '#4B3228',
      brass: '#C8D2DC',
      iron: '#2E343E',
      glow: '#00E5FF'
    },
    noir_gold: {
      body: '#2F343D',
      trim: '#525A66',
      curtain: '#7A2034',
      leather: '#3B2820',
      brass: '#E0B04E',
      iron: '#232830',
      glow: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const W = boothWidth * S;
  const D = 0.96 * S;
  const H = 1.98 * S;
  const plinthH = 0.08 * S;
  const roofH = 0.09 * S;
  const wallT = 0.075 * S;
  const cabinH = H - plinthH - roofH;
  const sideColW = 0.34 * S;
  const sideColD = 0.42 * S;
  const doorLeftX = -W * 0.5 + wallT;
  const doorRightX = W * 0.5 - sideColW;
  const doorW = doorRightX - doorLeftX;
  const doorZ = D * 0.5 - 0.045 * S;
  const rodY = plinthH + cabinH - 0.14 * S;
  const rRod = 0.014 * S;
  const rRing = 0.024 * S;
  const curtainTopY = rodY - 0.026 * S;
  const curtainH = curtainTopY - (plinthH + 0.055 * S);
  const drawnW = doorW * (0.96 - 0.56 * openAmount);
  const marqueeH = 0.24 * S;
  const marqueeW = W * 0.86;
  const marqueeD = 0.22 * S;
  const topStackY = hasMarqueeAndStrips ? (H + marqueeH + 0.025 * S) : H;

  const L = strictLayout({
    S, W, D, H, plinthH, roofH, wallT, cabinH, sideColW, sideColD,
    doorLeftX, doorRightX, doorW, doorZ, rodY, rRod, rRing,
    curtainTopY, curtainH, drawnW, marqueeH, marqueeW, marqueeD, topStackY
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.10
  });
  const matCurtain = makeMat('mat_booth_curtain', 'cloth_accent', {
    color: pal.curtain, roughness: 0.88, metalness: 0.02,
    microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matLeather = makeMat('mat_stool_leather', 'organic_skin', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_booth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.54, depthWrite: false
  });
  const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.font = 'bold 78px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PHOTOS', w * 0.5, h * 0.46, w - 72);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('4 INSTANT STRIPS', w * 0.5, h * 0.78, w - 80);
  }, {
    width: 512, height: 160, roughness: 0.26, metalness: 0.04, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: '#FFF2D6', dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matStripBoardDecal = makeCanvasDecal('mat_strip_board_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cols = ['#F4C6A8', '#8FD3F4', '#FFD580', '#E8A8B8'];
    for (let s = 0; s < 2; s++) {
      const sx = 28 + s * 108;
      ctx2d.fillStyle = '#FAF6EE';
      ctx2d.fillRect(sx, 26, 90, h - 52);
      for (let f = 0; f < 4; f++) {
        const fy = 36 + f * 80;
        ctx2d.fillStyle = cols[(s + f) % cols.length];
        ctx2d.fillRect(sx + 8, fy, 74, 68);
        ctx2d.fillStyle = '#333A45';
        ctx2d.beginPath();
        ctx2d.arc(sx + 45, fy + 28, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(sx + 45, fy + 64, 22, Math.PI, 0);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 384, roughness: 0.30, metalness: 0.05, transparent: false });

  const matControlDecal = makeCanvasDecal('mat_control_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INSERT COIN', w * 0.5, 64, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('1. DRAW CURTAIN', w * 0.5, 134, w - 40);
    ctx2d.fillText('2. SMILE & FLASH', w * 0.5, 184, w - 40);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_curtain) matByName.mat_booth_curtain.color.set(p.curtain);
    if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
    if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
    if (matByName.mat_booth_iron) matByName.mat_booth_iron.color.set(p.iron);
    if (matByName.mat_booth_glow) {
      matByName.mat_booth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_booth_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_booth_glow, gHex, 1.45);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF2D6', 0.16);
      setNightEmissive(matByName.mat_marquee_decal, gHex, 1.15);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.03 * S, L.plinthH, L.D + 0.03 * S, 0.016 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('booth_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorMatGeo = makeRoundedBox(L.W - L.wallT * 2.2, 0.012 * S, L.D - L.wallT * 2.0, 0.005 * S, 1, 2.4);
  const floorMat = makeMesh('booth_floor_mat', floorMatGeo, matIron);
  floorMat.position.set(-0.08 * S, L.plinthH + 0.005 * S, 0.02 * S);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  const backWallGeo = makeRoundedBox(L.W, L.cabinH, L.wallT, 0.014 * S, 2, smooth);
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.plinthH + L.cabinH * 0.5, -L.D * 0.5 + L.wallT * 0.5);
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  const leftWallD = L.D - L.wallT;
  const leftWallGeo = makeRoundedBox(L.wallT, L.cabinH, leftWallD, 0.014 * S, 2, smooth);
  const leftWall = markNamedPart(makeMesh('booth_left_wall', leftWallGeo, matBody));
  leftWall.position.set(-L.W * 0.5 + L.wallT * 0.5, L.plinthH + L.cabinH * 0.5, L.wallT * 0.5);
  leftWall.userData.aoOccluder = false;
  animGroup.add(leftWall);
  leftWallGeo.dispose();

  const rightBackD = L.D - L.wallT - L.sideColD;
  const rightWallGeo = makeRoundedBox(L.wallT, L.cabinH, rightBackD, 0.014 * S, 2, smooth);
  const rightWall = markNamedPart(makeMesh('booth_right_wall', rightWallGeo, matBody));
  rightWall.position.set(L.W * 0.5 - L.wallT * 0.5, L.plinthH + L.cabinH * 0.5, -L.D * 0.5 + L.wallT + rightBackD * 0.5);
  rightWall.userData.aoOccluder = false;
  animGroup.add(rightWall);
  rightWallGeo.dispose();

  const towerGeo = makeRoundedBox(L.sideColW, L.cabinH, L.sideColD, 0.018 * S, 2, smooth);
  const controlTower = markNamedPart(makeMesh('booth_control_tower', towerGeo, matBody));
  controlTower.position.set(L.W * 0.5 - L.sideColW * 0.5, L.plinthH + L.cabinH * 0.5, L.D * 0.5 - L.sideColD * 0.5);
  controlTower.userData.aoOccluder = false;
  animGroup.add(controlTower);
  towerGeo.dispose();

  const lintelH = 0.14 * S;
  const lintelGeo = makeRoundedBox(L.doorW + 0.01 * S, lintelH, L.wallT - 0.016 * S, 0.012 * S, 2, smooth);
  const lintelMesh = markNamedPart(makeMesh('booth_front_lintel', lintelGeo, matTrim));
  lintelMesh.position.set((L.doorLeftX + L.doorRightX) * 0.5, L.plinthH + L.cabinH - lintelH * 0.5, L.D * 0.5 - L.wallT * 0.5);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.05 * S, L.roofH, L.D + 0.05 * S, 0.022 * S, 2, smooth));
  const roofMesh = markNamedPart(makeMesh('booth_roof_cap', roofGeo, matTrim));
  roofMesh.position.set(0, L.H - L.roofH * 0.5, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const roofVentGeo = makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.15 * S, 0.032 * S], [0.10 * S, 0.048 * S], [0, 0.052 * S]
  ], 18);
  const roofVent = makeMesh('booth_roof_vent', roofVentGeo, matIron);
  roofVent.position.set(-L.W * 0.22, L.H - 0.008 * S, -L.D * 0.22);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  const trimBandGeo = makeRoundedBox(0.018 * S, 0.028 * S, L.D - 0.08 * S, 0.006 * S, 1, 2.4);
  for (const [ti, ty] of [[1, L.plinthH + 0.34 * S], [2, L.plinthH + 1.48 * S]]) {
    const bandR = makeMesh(`booth_side_trim_r_${ti}`, trimBandGeo, matBrass);
    bandR.position.set(L.W * 0.5 + 0.005 * S, ty, 0);
    animGroup.add(bandR);
    const bandL = makeMesh(`booth_side_trim_l_${ti}`, trimBandGeo, matBrass);
    bandL.position.set(-L.W * 0.5 - 0.005 * S, ty, 0);
    animGroup.add(bandL);
  }
  trimBandGeo.dispose();

  const rodLen = L.doorW + 0.024 * S;
  const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, rodLen, 14);
  const rodMesh = markNamedPart(makeMesh('curtain_rod', rodGeo, matBrass));
  rodMesh.rotation.z = Math.PI * 0.5;
  rodMesh.position.set((L.doorLeftX + L.doorRightX) * 0.5, L.rodY, L.doorZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  for (const [tag, fx, rz] of [['l', L.doorLeftX - 0.008 * S, -Math.PI * 0.5], ['r', L.doorRightX + 0.008 * S, Math.PI * 0.5]]) {
    const flange = makeMesh(`curtain_rod_flange_${tag}`, flangeGeo, matBrass);
    flange.rotation.z = rz;
    flange.position.set(fx, L.rodY, L.doorZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const curtainPivot = markNamedPart(mountPivotAtLocal('curtain_pivot', animGroup, [L.doorLeftX + 0.012 * S, L.rodY, L.doorZ], {
    role: 'curtain_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    limitsMeters: { x: [0, L.doorW * 0.44] },
    defaultOpenRatio: openAmount
  }));
  const curtainOffset = makeOffsetGroup(curtainPivot, 'curtain_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const pleatAmp = (0.024 + 0.020 * openAmount) * S;
  const curtainGeo = makeSubdividedSheet(L.drawnW, L.curtainH, 0.014 * S, {
    segX: 22,
    segY: 12,
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.04 - 0.08 * openAmount,
    curveZ: 0.012 * S,
    pleatAmp,
    pleatCount: 6,
    centered: false
  });
  const curtainMesh = markNamedPart(makeMesh('photo_curtain_drape', curtainGeo, matCurtain));
  curtainMesh.position.set(L.drawnW * 0.5, -0.026 * S, 0);
  curtainMesh.receiveShadow = false;
  curtainOffset.add(curtainMesh);
  curtainGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 8, 16);
  const ringCount = 6;
  for (let i = 0; i < ringCount; i++) {
    const u = i / (ringCount - 1);
    const rx = 0.026 * S + u * Math.max(0.06 * S, L.drawnW - 0.052 * S);
    const ring = makeMesh(`curtain_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, -0.004 * S, 0);
    curtainOffset.add(ring);
  }
  ringGeo.dispose();

  const tieBandGeo = makeTaperedTube([
    [-0.01 * S, -L.curtainH * 0.52, -0.028 * S],
    [L.drawnW * 0.45, -L.curtainH * 0.55, 0.044 * S],
    [L.drawnW + 0.01 * S, -L.curtainH * 0.52, -0.018 * S]
  ], 0.012 * S, 12, 8, { profile: 'strap', aspect: 1.8 });
  const tieBand = makeMesh('curtain_tieback_cord', tieBandGeo, matBrass);
  curtainOffset.add(tieBand);
  tieBandGeo.dispose();

  const stoolX = (L.doorLeftX + L.doorRightX) * 0.5 - 0.02 * S;
  const stoolZ = -0.06 * S;
  const stoolBaseGeo = makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.15 * S, 0.028 * S], [0.055 * S, 0.055 * S],
    [0.032 * S, 0.44 * S], [0.065 * S, 0.46 * S], [0, 0.46 * S]
  ], 18);
  const stoolBase = markNamedPart(makeMesh('interior_stool_pedestal', stoolBaseGeo, matIron));
  stoolBase.position.set(stoolX, L.plinthH + 0.006 * S, stoolZ);
  animGroup.add(stoolBase);
  stoolBaseGeo.dispose();

  const footRingGeo = new THREE.TorusGeometry(0.135 * S, 0.011 * S, 8, 18);
  const footRing = makeMesh('interior_stool_footring', footRingGeo, matBrass);
  footRing.rotation.x = Math.PI * 0.5;
  footRing.position.set(stoolX, L.plinthH + 0.17 * S, stoolZ);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const cushionGeo = makeLatheProfile([
    [0, 0], [0.155 * S, 0], [0.175 * S, 0.028 * S], [0.172 * S, 0.064 * S],
    [0.140 * S, 0.088 * S], [0, 0.094 * S]
  ], 20);
  const stoolCushion = markNamedPart(makeMesh('interior_stool_cushion', cushionGeo, matLeather));
  stoolCushion.position.set(stoolX, L.plinthH + 0.45 * S, stoolZ);
  animGroup.add(stoolCushion);
  cushionGeo.dispose();

  const camConsoleX = L.doorRightX + 0.004 * S;
  const camConsoleY = L.plinthH + 1.18 * S;
  const camConsoleZ = -0.04 * S;
  const camBezelGeo = makeRecessedPanel(0.055 * S, 0.42 * S, 0.34 * S, 0.032 * S, 0.032 * S, 0.010 * S, { upAxis: '-x' });
  const camBezel = markNamedPart(makeMesh('interior_camera_console', camBezelGeo, matIron));
  camBezel.position.set(camConsoleX - 0.024 * S, camConsoleY, camConsoleZ);
  animGroup.add(camBezel);
  camBezelGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.066 * S, 0.035 * S], [0.054 * S, 0.062 * S],
    [0.046 * S, 0.062 * S], [0, 0.050 * S]
  ], 18);
  const camLens = makeMesh('interior_camera_lens', lensGeo, matBrass);
  camLens.rotation.z = Math.PI * 0.5;
  camLens.position.set(camConsoleX - 0.038 * S, camConsoleY - 0.04 * S, camConsoleZ);
  animGroup.add(camLens);
  lensGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(0.042 * S, 14, 10);
  const lensGlass = makeMesh('interior_camera_glass', lensGlassGeo, matGlass, false);
  lensGlass.scale.set(0.45, 1, 1);
  lensGlass.position.set(camConsoleX - 0.088 * S, camConsoleY - 0.04 * S, camConsoleZ);
  animGroup.add(lensGlass);
  lensGlassGeo.dispose();

  const flashBarGeo = makeRoundedBox(0.032 * S, 0.068 * S, 0.22 * S, 0.012 * S, 2, 2.4);
  const flashBar = markNamedPart(makeMesh('interior_flash_lamp', flashBarGeo, matGlow, false));
  flashBar.position.set(camConsoleX - 0.042 * S, camConsoleY + 0.11 * S, camConsoleZ);
  animGroup.add(flashBar);
  flashBarGeo.dispose();

  const towerCenterX = L.W * 0.5 - L.sideColW * 0.5;
  const towerFrontZ = L.D * 0.5;

  const coinPanelGeo = makeRecessedPanel(L.sideColW * 0.78, 0.30 * S, 0.045 * S, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const coinPanel = markNamedPart(makeMesh('coin_control_panel', coinPanelGeo, matIron));
  coinPanel.position.set(towerCenterX, L.plinthH + 1.18 * S, towerFrontZ + 0.018 * S);
  animGroup.add(coinPanel);
  coinPanelGeo.dispose();

  mountSurfaceDecal('coin_instruction_decal', coinPanel, matControlDecal, [L.sideColW * 0.56, 0.21 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.020 * S,
    parent: animGroup
  });

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.095 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const coinSlot = makeMesh('coin_slot_bezel', coinSlotGeo, matBrass);
  coinSlot.position.set(towerCenterX, L.plinthH + 0.94 * S, towerFrontZ + 0.012 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const statusLampGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
  const statusLamp = makeMesh('ready_status_lamp', statusLampGeo, matGlow, false);
  statusLamp.position.set(towerCenterX, L.plinthH + 1.44 * S, towerFrontZ + 0.012 * S);
  animGroup.add(statusLamp);
  statusLampGeo.dispose();

  const chuteY = L.plinthH + 0.62 * S;
  const chuteGeo = makeRecessedPanel(L.sideColW * 0.72, 0.24 * S, 0.065 * S, 0.028 * S, 0.044 * S, 0.010 * S, { upAxis: '+z' });
  const chuteBay = markNamedPart(makeMesh('photo_dispenser_bay', chuteGeo, matIron));
  chuteBay.position.set(towerCenterX, chuteY, towerFrontZ + 0.026 * S);
  animGroup.add(chuteBay);
  chuteGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('dispenser_flap_pivot', animGroup, [towerCenterX, chuteY + 0.088 * S, towerFrontZ + 0.046 * S], {
    role: 'dispenser_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: hasMarqueeAndStrips ? 0.22 : 0.0
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'dispenser_flap_offset', { rot: [hasMarqueeAndStrips ? -0.24 : 0.0, 0, 0] });
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideColW * 0.54, 0.14 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const flapMesh = makeMesh('dispenser_flap_door', flapGeo, matBrass);
  flapMesh.position.set(0, -0.070 * S, 0.008 * S);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.W * 0.68, 0.72 * S, 0.042 * S, 0.036 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.plinthH + 0.88 * S, -L.D * 0.5 - 0.016 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const slatGeo = makeRoundedBox(L.W * 0.50, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_vent_slat_${i + 1}`, slatGeo, matIron);
    slat.position.set(0, L.plinthH + 0.68 * S + i * 0.065 * S, -L.D * 0.5 - 0.022 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rearHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.12 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const rearHandle = makeMesh('rear_service_handle', rearHandleGeo, matBrass);
  rearHandle.position.set(L.W * 0.24, L.plinthH + 1.06 * S, -L.D * 0.5 - 0.030 * S);
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  let marqueeBox = null;
  if (hasMarqueeAndStrips) {
    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.028 * S, 2, smooth));
    marqueeBox = markNamedPart(makeMesh('booth_marquee_crown', marqueeGeo, matTrim));
    marqueeBox.position.set(0, L.H + L.marqueeH * 0.5 - 0.010 * S, L.D * 0.5 - L.marqueeD * 0.5 - 0.06 * S);
    animGroup.add(marqueeBox);
    marqueeGeo.dispose();

    mountSurfaceDecal('marquee_front_sign', marqueeBox, matMarqueeDecal, [L.marqueeW * 0.86, L.marqueeH * 0.74], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('marquee_back_sign', marqueeBox, matMarqueeDecal, [L.marqueeW * 0.86, L.marqueeH * 0.74], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const bulbGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const bulbCount = 5;
    for (let i = 0; i < bulbCount; i++) {
      const u = (i / (bulbCount - 1)) - 0.5;
      const bulb = makeMesh(`marquee_bulb_${i + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(u * (L.marqueeW * 0.78), L.H + L.marqueeH + 0.006 * S, L.D * 0.5 - L.marqueeD * 0.5 - 0.06 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();

    const showcaseGeo = makeRecessedPanel(0.044 * S, 0.58 * S, 0.42 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
    const showcase = markNamedPart(makeMesh('side_photo_showcase', showcaseGeo, matBrass));
    showcase.position.set(L.W * 0.5 + 0.016 * S, L.plinthH + 1.06 * S, -0.06 * S);
    animGroup.add(showcase);
    showcaseGeo.dispose();

    mountSurfaceDecal('side_photo_strips_decal', showcase, matStripBoardDecal, [0.34 * S, 0.50 * S], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      insideRecess: true,
      recessDepth: 0.018 * S,
      parent: animGroup
    });

    const printStripGeo = makeRoundedBox(0.068 * S, 0.006 * S, 0.14 * S, 0.002 * S, 1, 2.2);
    const printStrip = makeMesh('dispensed_photo_strip', printStripGeo, matBody);
    printStrip.position.set(towerCenterX, chuteY - 0.072 * S, towerFrontZ + 0.055 * S);
    printStrip.rotation.x = 0.24;
    animGroup.add(printStrip);
    printStripGeo.dispose();
  }

  addSocket('seat_point', animGroup, [stoolX, L.plinthH + 0.545 * S, stoolZ], [0, Math.PI * 0.5, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [stoolX, L.plinthH + 1.05 * S, stoolZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [towerCenterX, chuteY - 0.06 * S, towerFrontZ + 0.07 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, backWall, leftWall, rightWall, controlTower, roofMesh], {
    name: 'col_photo_booth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (marqueeBox) {
    addAutoCollider(marqueeBox, {
      name: 'col_photo_booth_marquee',
      type: 'box',
      parentNode: animGroup,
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}