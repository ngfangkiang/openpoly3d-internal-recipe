// Asset: underwater_giant_clam | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted fluted giant clam (Tridacna) on a porous coral reef plinth with hinged upper valve & bioluminescent pearl.
// Rig: static_diorama + autonomous lid_pivot (-X open) & core_pivot (giant pearl).

export const meta = {
  id: 'underwater_giant_clam',
  name: 'Underwater Giant Clam',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'bioluminescent_core', 'customizable_colorway'],
  sceneTags: ['underwater', 'reef', 'clam', 'pearl', 'coral', 'ocean', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower clam cavity cradling the giant pearl or underwater loot pickup',
    top_stack: 'Crown of upper clam shell for small barnacles, sea stars, or status VFX',
    front_entry: 'Front reef threshold facing the open clam mouth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'azure_reef',
      options: ['azure_reef', 'abyssal_royal', 'sunlit_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    hasReefCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Azure Reef Giant Clam',
      values: { colorway: 'azure_reef', accentColor: '', shellWidth: 1.35, hasReefCluster: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Sunlit Clam',
      values: { colorway: 'sunlit_coral', accentColor: '', shellWidth: 1.05, hasReefCluster: false, openAmount: 0.25, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Abyssal Monarch Clam',
      values: { colorway: 'abyssal_royal', accentColor: '', shellWidth: 1.75, hasReefCluster: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyss Clam',
      values: { colorway: 'abyssal_royal', accentColor: '#00E5FF', shellWidth: 1.45, hasReefCluster: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sealed Coral Reef Clam',
      values: { colorway: 'sunlit_coral', accentColor: '#FF9E2C', shellWidth: 1.55, hasReefCluster: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'underwater_coral_arch',
    'underwater_glowing_anemone',
    'underwater_sea_turtle',
    'underwater_sunken_anchor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeImplicitBlob,
    makeSmoothBlob, makeLatheProfile, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['azure_reef', 'abyssal_royal', 'sunlit_coral'], 'azure_reef');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellWidth = clamp(options.shellWidth, 1.05, 1.75, 1.35);
  const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellWidth, hasReefCluster, openAmount, nightMode, scale: S
  });

  inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    azure_reef: {
      shell: '#E8DFD0',
      nacre: '#DCEEF5',
      mantle: '#1EA6B8',
      stone: '#5B707B',
      sand: '#D9C49B',
      coral: '#E86A78',
      kelp: '#2E8A62',
      pearl: '#E6FAFF',
      glow: '#00E5FF'
    },
    abyssal_royal: {
      shell: '#CBC4DA',
      nacre: '#E5D8F5',
      mantle: '#6E3FA8',
      stone: '#474B5E',
      sand: '#9B92A8',
      coral: '#E09638',
      kelp: '#296E78',
      pearl: '#FFE8F4',
      glow: '#FF3B6B'
    },
    sunlit_coral: {
      shell: '#F2E0CA',
      nacre: '#FFF0DC',
      mantle: '#2D9E76',
      stone: '#877865',
      sand: '#E4C992',
      coral: '#EB7844',
      kelp: '#499E4E',
      pearl: '#FFF5D6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.azure_reef;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    shellW: shellWidth * S,
    shellHalfW: shellWidth * 0.5 * S,
    shellD: shellWidth * 0.78 * S,
    shellH: 0.34 * S,
    plinthW: (shellWidth + 0.54) * S,
    plinthD: (shellWidth * 0.78 + 0.50) * S,
    plinthH: 0.24 * S,
    hingeY: 0.50 * S,
    hingeZ: -(shellWidth * 0.78 * 0.46) * S,
    rPearl: 0.145 * S,
    hasReefCluster
  });

  // 5-tier PBR roughness ladder (>= 0.22 spread: stone 0.88 -> shell 0.62 -> mantle 0.44 -> nacre 0.22 -> pearl 0.10)
  const matStone = makeMat('mat_reef_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone'
  });
  const matShell = makeMat('mat_clam_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone', weathering: 'subtle'
  });
  const matNacre = makeMat('mat_clam_nacre', 'secondary_trim', {
    color: pal.nacre, roughness: 0.22, metalness: 0.34, hdrMetalness: 0.68, clearcoat: 0.65, clearcoatRoughness: 0.16
  });
  const matMantle = makeMat('mat_clam_mantle', 'organic_skin', {
    color: pal.mantle, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
  });
  const matCoral = makeMat('mat_reef_coral', 'cloth_accent', {
    color: pal.coral, roughness: 0.56, metalness: 0.02, microKind: 'cork'
  });
  const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', {
    color: pal.kelp, roughness: 0.52, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPearl = makeMat('mat_clam_pearl', 'emissive_core', {
    color: pal.pearl, roughness: 0.10, metalness: 0.16, clearcoat: 1.0, clearcoatRoughness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBioSpot = makeMat('mat_clam_biospot', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  registerMaterialEffect(matPearl, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.azure_reef;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reef_stone) matByName.mat_reef_stone.color.set(p.stone);
    if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
    if (matByName.mat_clam_shell) matByName.mat_clam_shell.color.set(p.shell);
    if (matByName.mat_clam_nacre) matByName.mat_clam_nacre.color.set(p.nacre);
    if (matByName.mat_clam_mantle) matByName.mat_clam_mantle.color.set(p.mantle);
    if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
    if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
    if (matByName.mat_clam_pearl) {
      matByName.mat_clam_pearl.color.set(p.pearl);
      setDayEmissive(matByName.mat_clam_pearl, gHex, 0.24);
      setNightEmissive(matByName.mat_clam_pearl, gHex, 1.35);
    }
    if (matByName.mat_clam_biospot) {
      matByName.mat_clam_biospot.color.set(gHex);
      setDayEmissive(matByName.mat_clam_biospot, gHex, 0.20);
      setNightEmissive(matByName.mat_clam_biospot, gHex, 1.40);
    }
  });

  // Shared 2D CCW thick crescent cross-sections for hollow lower bowl and upper dome
  const lowerProfile = [];
  const upperProfile = [];
  const arcSteps = 8;
  for (let i = 0; i <= arcSteps; i++) {
    const aL = Math.PI + (i / arcSteps) * Math.PI;
    lowerProfile.push([Math.cos(aL), Math.sin(aL)]);
    const aU = (i / arcSteps) * Math.PI;
    upperProfile.push([Math.cos(aU), Math.sin(aU)]);
  }
  for (let i = arcSteps; i >= 0; i--) {
    const aL = Math.PI + (i / arcSteps) * Math.PI;
    lowerProfile.push([Math.cos(aL) * 0.80, Math.sin(aL) * 0.72 + 0.04]);
    const aU = (i / arcSteps) * Math.PI;
    upperProfile.push([Math.cos(aU) * 0.80, Math.sin(aU) * 0.72 - 0.04]);
  }

  const shellPath = [
    [0, 0, 0],
    [0, 0, L.shellD * 0.26],
    [0, 0, L.shellD * 0.58],
    [0, 0, L.shellD * 0.86],
    [0, 0, L.shellD]
  ];
  const shellScales = [
    { t: 0.0, sx: L.shellHalfW * 0.22, sy: L.shellH * 0.28 },
    { t: 0.25, sx: L.shellHalfW * 0.68, sy: L.shellH * 0.82 },
    { t: 0.60, sx: L.shellHalfW * 1.00, sy: L.shellH * 1.00 },
    { t: 0.88, sx: L.shellHalfW * 0.96, sy: L.shellH * 0.86 },
    { t: 1.0, sx: L.shellHalfW * 0.84, sy: L.shellH * 0.52 }
  ];

  // 1. Porous Coral Reef Plinth & Seabed Cushion
  const plinthGeo = makeImplicitBlob([
    { op: 'add', pos: [0, L.plinthH * 0.46, 0], rx: L.plinthW * 0.48, ry: L.plinthH * 0.56, rz: L.plinthD * 0.48 },
    { op: 'add', pos: [L.plinthW * 0.26, L.plinthH * 0.52, -L.plinthD * 0.16], rx: 0.34 * S, ry: 0.20 * S, rz: 0.28 * S },
    { op: 'add', pos: [-L.plinthW * 0.24, L.plinthH * 0.44, L.plinthD * 0.16], rx: 0.30 * S, ry: 0.16 * S, rz: 0.26 * S },
    { op: 'sub', pos: [L.plinthW * 0.34, L.plinthH * 0.30, L.plinthD * 0.22], r: 0.14 * S },
    { op: 'sub', pos: [-L.plinthW * 0.32, L.plinthH * 0.32, -L.plinthD * 0.22], r: 0.13 * S }
  ], { resolution: lodSeg(22, 16), blend: 0.12, noiseAmp: 0.022 * S, noiseFreq: 3.2, seed: 17 });
  const plinthMesh = markNamedPart(makeMesh('clam_reef_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sandGeo = makeSmoothBlob(L.shellHalfW * 0.86, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.05, freq: 2.6,
    scaleX: 1.18, scaleY: 0.22, scaleZ: 0.92, seed: 31
  });
  const sandMesh = makeMesh('clam_sand_bed', sandGeo, matSand);
  sandMesh.position.set(0, L.plinthH * 0.86, 0.02 * S);
  animGroup.add(sandMesh);
  sandGeo.dispose();

  // 2. Lower Clam Valve (Hollow Thick Cup + Nacre Liner + 7 Radial Flutes + Rear Umbo)
  const lowerShellGeo = makeLoftSurface(
    shellPath,
    shellScales.map((st) => ({ t: st.t, profile: lowerProfile, scaleX: st.sx, scaleY: st.sy })),
    { tubularSeg: lodSeg(18, 12), radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const lowerShell = markNamedPart(makeMesh('clam_lower_shell', lowerShellGeo, matShell));
  lowerShell.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(lowerShell);
  lowerShellGeo.dispose();

  const nacreBedGeo = makeSmoothBlob(L.shellHalfW * 0.66, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.02, freq: 2.0,
    scaleX: 1.05, scaleY: 0.22, scaleZ: 0.78, seed: 5
  });
  const nacreBed = markNamedPart(makeMesh('clam_lower_nacre_bed', nacreBedGeo, matNacre));
  nacreBed.position.set(0, L.hingeY - L.shellH * 0.56, L.hingeZ + L.shellD * 0.50);
  animGroup.add(nacreBed);
  nacreBedGeo.dispose();

  // Circular iridescent nacre shimmer decal mounted inside the lower nacre bed
  const matNacreDecal = makeCanvasDecal('mat_clam_nacre_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
    const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.45, '#B6F2FF');
    grad.addColorStop(0.78, '#D8C8FF');
    grad.addColorStop(1, 'rgba(220,238,245,0)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 12; k++) {
      const ang = (k / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rMax * 0.25, cy + Math.sin(ang) * rMax * 0.25);
      ctx2d.lineTo(cx + Math.cos(ang) * rMax * 0.88, cy + Math.sin(ang) * rMax * 0.88);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('clam_nacre_shimmer', nacreBed, matNacreDecal, [L.shellHalfW * 0.72, L.shellHalfW * 0.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7 Radial Scallop Flutes on Lower Valve
  const fluteAngles = [-1.14, -0.76, -0.38, 0, 0.38, 0.76, 1.14];
  for (const [fIdx, fAng] of fluteAngles.entries()) {
    const cosA = Math.cos(fAng), sinA = Math.sin(fAng);
    const pts = [];
    const rads = [];
    for (let k = 0; k <= 5; k++) {
      const u = k / 5;
      const spreadX = sinA * L.shellHalfW * (0.20 + 0.78 * Math.sin(u * Math.PI * 0.62));
      const fwdZ = L.hingeZ + u * L.shellD * (0.94 + 0.06 * cosA);
      const dropY = L.hingeY - L.shellH * (0.22 + 0.76 * Math.sin(u * Math.PI * 0.72)) * (0.72 + 0.28 * cosA);
      pts.push([spreadX, dropY, fwdZ]);
      rads.push((0.022 + 0.044 * u) * S);
    }
    const ribGeo = makeTaperedTube(pts, rads, lodSeg(10, 6), lodSeg(7, 6), { profile: 'd_trim', aspect: 0.85 });
    animGroup.add(makeMesh(`clam_lower_rib_${fIdx + 1}`, ribGeo, matShell));
    ribGeo.dispose();
  }

  // Rear Hinge Umbo & Calcified Ligament (back_34 detail)
  const umboGeo = makeSmoothBlob(0.14 * S, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 3.0,
    scaleX: 1.85, scaleY: 0.95, scaleZ: 1.05, seed: 42
  });
  const umboLower = markNamedPart(makeMesh('clam_rear_umbo', umboGeo, matShell));
  umboLower.position.set(0, L.hingeY - 0.05 * S, L.hingeZ - 0.04 * S);
  animGroup.add(umboLower);
  umboGeo.dispose();

  const ligGeo = makeTaperedTube(
    [[-L.shellHalfW * 0.34, L.hingeY, L.hingeZ - 0.015 * S], [0, L.hingeY + 0.01 * S, L.hingeZ - 0.03 * S], [L.shellHalfW * 0.34, L.hingeY, L.hingeZ - 0.015 * S]],
    [0.028 * S, 0.042 * S, 0.028 * S],
    lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' }
  );
  animGroup.add(makeMesh('clam_hinge_ligament', ligGeo, matStone));
  ligGeo.dispose();

  // 3. Wavy Bioluminescent Mantle Rim & Glowing Spots
  for (const sgn of [-1, 1]) {
    const mantlePts = [];
    const mantleRads = [];
    for (let k = 0; k <= 10; k++) {
      const u = k / 10;
      const theta = -0.18 + u * 1.48;
      const mx = sgn * Math.sin(theta) * L.shellHalfW * (0.76 + 0.06 * Math.sin(u * Math.PI * 5));
      const mz = L.hingeZ + L.shellD * (0.18 + 0.74 * Math.sin(u * Math.PI * 0.62));
      const my = L.hingeY - L.shellH * 0.24 + Math.sin(u * Math.PI * 6) * 0.026 * S;
      mantlePts.push([mx, my, mz]);
      mantleRads.push((0.038 + 0.022 * Math.sin(u * Math.PI)) * S);
    }
    const mantleGeo = makeTaperedTube(mantlePts, mantleRads, lodSeg(16, 10), lodSeg(8, 6), { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`clam_mantle_${sgn > 0 ? 'l' : 'r'}`, mantleGeo, matMantle)));
    mantleGeo.dispose();
  }

  const spotGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const t = (i / 5) * 2 - 1;
    const sx = t * L.shellHalfW * 0.66;
    const sz = L.hingeZ + L.shellD * (0.86 - 0.20 * t * t);
    const sy = L.hingeY - L.shellH * 0.18 + (i % 2 === 0 ? 0.014 : -0.010) * S;
    const spot = makeMesh(`clam_biospot_${i + 1}`, spotGeo, matBioSpot, false);
    spot.position.set(sx, sy, sz);
    animGroup.add(spot);
  }
  spotGeo.dispose();

  // 4. Autonomous Energy Core: Giant Iridescent Pearl (`core_pivot`)
  const pearlCenterZ = L.hingeZ + L.shellD * 0.52;
  const pearlCenterY = L.hingeY - 0.02 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, pearlCenterY, pearlCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.65 }
  }));

  const pearlGeo = new THREE.SphereGeometry(L.rPearl, lodSeg(20, 14), lodSeg(14, 10));
  const pearlMesh = markNamedPart(makeMesh('clam_giant_pearl', pearlGeo, matPearl));
  corePivot.add(pearlMesh);
  pearlGeo.dispose();

  const cushionGeo = makeSmoothBlob(L.rPearl * 1.15, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 3.2,
    scaleX: 1.35, scaleY: 0.34, scaleZ: 1.25, seed: 19
  });
  const cushion = makeMesh('clam_pearl_cushion', cushionGeo, matMantle);
  cushion.position.set(0, L.hingeY - L.rPearl - 0.01 * S, pearlCenterZ);
  animGroup.add(cushion);
  cushionGeo.dispose();

  // 5. Autonomous Hinged Upper Valve (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const upperShellGeo = makeLoftSurface(
    shellPath,
    shellScales.map((st) => ({ t: st.t, profile: upperProfile, scaleX: st.sx, scaleY: st.sy })),
    { tubularSeg: lodSeg(18, 12), radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const upperShell = markNamedPart(makeMesh('clam_upper_shell', upperShellGeo, matShell));
  lidOffset.add(upperShell);
  upperShellGeo.dispose();

  // 7 Matching Upper Radial Flutes
  for (const [fIdx, fAng] of fluteAngles.entries()) {
    const cosA = Math.cos(fAng), sinA = Math.sin(fAng);
    const pts = [];
    const rads = [];
    for (let k = 0; k <= 5; k++) {
      const u = k / 5;
      const spreadX = sinA * L.shellHalfW * (0.20 + 0.78 * Math.sin(u * Math.PI * 0.62));
      const fwdZ = u * L.shellD * (0.94 + 0.06 * cosA);
      const archY = L.shellH * (0.22 + 0.78 * Math.sin(u * Math.PI * 0.72)) * (0.72 + 0.28 * cosA);
      pts.push([spreadX, archY, fwdZ]);
      rads.push((0.022 + 0.044 * u) * S);
    }
    const ribGeo = makeTaperedTube(pts, rads, lodSeg(10, 6), lodSeg(7, 6), { profile: 'd_trim', aspect: 0.85 });
    lidOffset.add(makeMesh(`clam_upper_rib_${fIdx + 1}`, ribGeo, matShell));
    ribGeo.dispose();
  }

  // Concentric Stepped Growth Frills (Scutes) on Dorsal Shell for top_down & back_34 richness
  for (const [frIdx, uFrac] of [[1, 0.34], [2, 0.56], [3, 0.76], [4, 0.90]]) {
    const frPts = [];
    const frRads = [];
    const span = L.shellHalfW * (0.58 + 0.36 * Math.sin(uFrac * Math.PI * 0.72));
    for (let k = 0; k <= 8; k++) {
      const s = (k / 8) * 2 - 1;
      const fx = s * span;
      const fz = L.shellD * (uFrac - 0.08 * s * s);
      const fy = L.shellH * (0.98 * Math.sin(uFrac * Math.PI * 0.78) * Math.sqrt(Math.max(0.12, 1 - 0.76 * s * s))) + 0.025 * S;
      frPts.push([fx, fy, fz]);
      frRads.push((0.018 + 0.014 * (1 - Math.abs(s))) * S);
    }
    const frGeo = bakeConvexEdgeHighlight(makeTaperedTube(frPts, frRads, lodSeg(12, 8), lodSeg(6, 6), { profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0] }));
    lidOffset.add(makeMesh(`clam_upper_frill_${frIdx}`, frGeo, matNacre));
    frGeo.dispose();
  }

  // 6. Optional Reef Flora, Coral Branches, Barnacles & Kelp (`hasReefCluster` structure knob + Hero Asymmetry)
  if (L.hasReefCluster) {
    // Hero Asymmetric Staghorn Coral Cluster on Left-Rear Plinth (+X, -Z)
    const coralBaseX = L.plinthW * 0.34;
    const coralBaseZ = -L.plinthD * 0.22;
    const coralBaseY = L.plinthH * 0.62;
    const coralBranches = [
      [[coralBaseX, coralBaseY, coralBaseZ], [coralBaseX + 0.06 * S, coralBaseY + 0.24 * S, coralBaseZ - 0.04 * S], [coralBaseX + 0.14 * S, coralBaseY + 0.44 * S, coralBaseZ - 0.08 * S]],
      [[coralBaseX + 0.02 * S, coralBaseY + 0.12 * S, coralBaseZ], [coralBaseX - 0.08 * S, coralBaseY + 0.28 * S, coralBaseZ - 0.12 * S], [coralBaseX - 0.12 * S, coralBaseY + 0.42 * S, coralBaseZ - 0.18 * S]],
      [[coralBaseX + 0.05 * S, coralBaseY + 0.16 * S, coralBaseZ + 0.02 * S], [coralBaseX + 0.16 * S, coralBaseY + 0.28 * S, coralBaseZ + 0.10 * S], [coralBaseX + 0.20 * S, coralBaseY + 0.38 * S, coralBaseZ + 0.14 * S]]
    ];
    for (const [cIdx, cPts] of coralBranches.entries()) {
      const cGeo = makeTaperedTube(cPts, [0.048 * S, 0.036 * S, 0.024 * S], lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`reef_coral_branch_${cIdx + 1}`, cGeo, matCoral)));
      cGeo.dispose();
    }

    // Swaying Kelp Fronds on Right-Rear Plinth (-X, -Z)
    const kelpGeo = makeSubdividedSheet(0.14 * S, 0.58 * S, 0.014 * S, {
      segX: 4, segY: 8, topWidthRatio: 0.28, bottomWidthRatio: 0.72,
      curveZ: 0.08 * S, wrapCurvX: 1.2, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    for (const [kIdx, kx, kz, kyRot] of [
      [1, -L.plinthW * 0.33, -L.plinthD * 0.18, 0.42],
      [2, -L.plinthW * 0.26, -L.plinthD * 0.26, -0.35]
    ]) {
      const kelp = makeMesh(`reef_kelp_frond_${kIdx}`, kelpGeo, matKelp);
      kelp.position.set(kx, L.plinthH * 0.56, kz);
      kelp.rotation.set(0.08 * (rand() - 0.5), kyRot, -0.14);
      animGroup.add(kelp);
    }
    kelpGeo.dispose();

    // Calcified Reef Barnacles (Watertight Lathe Cones) on Front-Right Plinth
    const rBarnacle = 0.055 * S;
    const barnacleGeo = makeLatheProfile([
      [0, 0],
      [rBarnacle, 0],
      [rBarnacle * 0.88, 0.045 * S],
      [rBarnacle * 0.56, 0.085 * S],
      [rBarnacle * 0.38, 0.068 * S],
      [0, 0.062 * S]
    ], lodSeg(10, 8));
    for (const [bIdx, bx, bz, bScale] of [
      [1, -L.plinthW * 0.30, L.plinthD * 0.18, 1.0],
      [2, -L.plinthW * 0.22, L.plinthD * 0.26, 0.78],
      [3, L.plinthW * 0.28, L.plinthD * 0.22, 0.85]
    ]) {
      const b = makeMesh(`reef_barnacle_${bIdx}`, barnacleGeo, matShell);
      b.position.set(bx, L.plinthH * 0.64, bz);
      b.scale.setScalar(bScale);
      b.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      animGroup.add(b);
    }
    barnacleGeo.dispose();

    // Sea-Worn Pebbles Clamped Inside Plinth Footprint
    const rPebble = 0.075 * S;
    const pebbleGeo = makeSmoothBlob(rPebble, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.4, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.0, seed: 53
    });
    for (const [pIdx, px, pz] of [
      [1, L.plinthW * 0.18, L.plinthD * 0.30],
      [2, -L.plinthW * 0.12, L.plinthD * 0.32]
    ]) {
      const peb = makeMesh(`reef_pebble_${pIdx}`, pebbleGeo, matStone);
      peb.position.set(px, L.plinthH * 0.76, pz);
      peb.rotation.y = rand() * Math.PI;
      animGroup.add(peb);
    }
    pebbleGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, pearlCenterY, pearlCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.shellH + 0.04 * S, L.shellD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_clam_reef_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(lidOffset, {
    name: 'col_clam_upper_shell',
    type: 'box',
    parentNode: lidOffset,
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