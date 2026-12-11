// Asset: magnetic_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted C-frame electromagnetic levitation stand with 23.4° tilted 3D-relief Earth globe and orbital telemetry ring.
export const meta = {
  id: 'magnetic_globe',
  name: 'Magnetic Levitating Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'scientific_model', 'customizable_colorway'],
  sceneTags: ['science', 'education', 'globe', 'magnetic', 'levitating', 'earth', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top electromagnetic arch for floating telemetry callouts or status labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_lab',
      options: ['cobalt_lab', 'vintage_brass', 'obsidian_holo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.40,
      step: 0.02
    },
    hasOrbitRing: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Lab Mag-Lev',
      values: { colorway: 'cobalt_lab', accentColor: '', globeRadius: 0.32, hasOrbitRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Desk Globe',
      values: { colorway: 'vintage_brass', accentColor: '', globeRadius: 0.24, hasOrbitRing: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Observatory Globe',
      values: { colorway: 'cobalt_lab', accentColor: '', globeRadius: 0.40, hasOrbitRing: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Holo Night Mode',
      values: { colorway: 'obsidian_holo', accentColor: '#00E5FF', globeRadius: 0.34, hasOrbitRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Vintage Meridian',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', globeRadius: 0.30, hasOrbitRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'atom_orbital_model',
    'prism_optics_stand',
    'solar_orrery_showcase',
    'dna_helix_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
    mountPivotAtLocal, mountOnBounds, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_lab', 'vintage_brass', 'obsidian_holo'], 'cobalt_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.24, 0.40, 0.32);
  const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, globeRadius, hasOrbitRing, nightMode, scale: S });

  const PALETTES = {
    cobalt_lab: {
      arch: '#DCE4EC',
      plinth: '#262D38',
      metal: '#B8C4D0',
      ocean: '#2563C4',
      land: '#4FA85A',
      ice: '#EEF5FB',
      glow: '#00E5FF'
    },
    vintage_brass: {
      arch: '#6E4726',
      plinth: '#2E231C',
      metal: '#D4A24C',
      ocean: '#2D6B7A',
      land: '#C9A86A',
      ice: '#F2E8D5',
      glow: '#FF9E2C'
    },
    obsidian_holo: {
      arch: '#2C333F',
      plinth: '#181C24',
      metal: '#6A7688',
      ocean: '#183C6E',
      land: '#2D8A7B',
      ice: '#CFE8F7',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_lab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rGlobe = globeRadius * S;
  const rOrbit = rGlobe + 0.075 * S;
  const footH = 0.026 * S;
  const plinthH = 0.115 * S;
  const deckH = 0.032 * S;
  const plinthW = Math.max(0.62 * S, rGlobe * 2.10);
  const plinthD = Math.max(0.56 * S, rGlobe * 1.95);
  const lowerPadTopY = footH + plinthH + deckH + 0.032 * S;
  const levGap = 0.072 * S;
  const globeCenterY = lowerPadTopY + levGap + rGlobe;
  const upperHeadBotY = globeCenterY + rGlobe + levGap;
  const archBackZ = -(rGlobe + 0.175 * S);
  const archTopY = upperHeadBotY + 0.115 * S;

  const L = strictLayout({
    S, rGlobe, rOrbit, footH, plinthH, deckH, plinthW, plinthD,
    lowerPadTopY, levGap, globeCenterY, upperHeadBotY, archBackZ, archTopY
  });

  const matArch = makeMat('mat_globe_arch', 'primary_surface', {
    color: pal.arch, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.55
  });
  const matPlinth = makeMat('mat_globe_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_globe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matOcean = makeMat('mat_globe_ocean', 'glass_clear', {
    color: pal.ocean, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.80
  });
  const matLand = makeMat('mat_globe_land', 'wood_natural', {
    color: pal.land, roughness: 0.68, metalness: 0.04
  });
  const matIce = makeMat('mat_globe_ice', 'cloth_accent', {
    color: pal.ice, roughness: 0.52, metalness: 0.04
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAG-LEV EARTH', 32, h * 0.38, w - 120);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TILT 23.4 DEG  //  FLUX LOCK', 32, h * 0.72, w - 64);
    ctx2d.beginPath();
    ctx2d.arc(w - 52, h * 0.38, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.15,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_lab;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_arch) matByName.mat_globe_arch.color.set(p.arch);
    if (matByName.mat_globe_plinth) matByName.mat_globe_plinth.color.set(p.plinth);
    if (matByName.mat_globe_metal) matByName.mat_globe_metal.color.set(p.metal);
    if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
    if (matByName.mat_globe_land) matByName.mat_globe_land.color.set(p.land);
    if (matByName.mat_globe_ice) matByName.mat_globe_ice.color.set(p.ice);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(g);
      setDayEmissive(matByName.mat_globe_glow, g, 0.40);
      setNightEmissive(matByName.mat_globe_glow, g, 1.55);
    }
    if (matByName.mat_globe_plaque_decal) {
      setDayEmissive(matByName.mat_globe_plaque_decal, g, 0.28);
      setNightEmissive(matByName.mat_globe_plaque_decal, g, 1.30);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('globe_plinth_base', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW - 0.048 * S, L.deckH, L.plinthD - 0.048 * S, 0.014 * S, 2, roleProfile.smoothness)
  );
  const deck = markNamedPart(makeMesh('globe_plinth_deck', deckGeo, matArch));
  deck.position.set(0, L.footH + L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(deck);
  deckGeo.dispose();

  const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`globe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.39), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('globe_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  mountSurfaceDecal('globe_plaque_screen', plaqueBezel, matPlaque, [0.255 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.58, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S);
  const rearVent = makeMesh('globe_rear_vent', rearVentGeo, matMetal);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 + 0.010 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const powerPortGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const powerPort = makeMesh('globe_power_port', powerPortGeo, matMetal);
  powerPort.rotation.x = -Math.PI * 0.5;
  powerPort.position.set(L.plinthW * 0.30, L.footH + L.plinthH * 0.42, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(powerPort);
  powerPortGeo.dispose();

  const rCoil = Math.min(L.plinthD * 0.32, L.rGlobe * 0.62);
  const lowerPadGeo = makeLatheProfile([
    [0, 0],
    [rCoil * 1.12, 0],
    [rCoil * 1.06, 0.016 * S],
    [rCoil * 0.88, 0.032 * S],
    [rCoil * 0.62, 0.036 * S],
    [0, 0.032 * S]
  ], 24);
  const lowerPad = markNamedPart(makeMesh('globe_lower_coil_pad', lowerPadGeo, matMetal));
  lowerPad.position.set(0, L.footH + L.plinthH + L.deckH - 0.006 * S, 0);
  animGroup.add(lowerPad);
  lowerPadGeo.dispose();

  const lowerRingGeo = new THREE.TorusGeometry(rCoil * 0.74, 0.010 * S, 8, 28);
  const lowerRing = markNamedPart(makeMesh('globe_lower_flux_ring', lowerRingGeo, matGlow, false));
  lowerRing.rotation.x = Math.PI * 0.5;
  lowerRing.position.set(0, L.lowerPadTopY - 0.002 * S, 0);
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  const archBaseY = L.footH + L.plinthH + L.deckH - 0.012 * S;
  const archBaseZ = -L.plinthD * 0.34;
  const archPts = [
    [0, archBaseY - 0.015 * S, archBaseZ],
    [0, archBaseY + 0.08 * S, archBaseZ - 0.06 * S],
    [0, L.globeCenterY - L.rGlobe * 0.52, L.archBackZ],
    [0, L.globeCenterY, L.archBackZ - 0.018 * S],
    [0, L.globeCenterY + L.rGlobe * 0.58, L.archBackZ],
    [0, L.archTopY - 0.025 * S, L.archBackZ * 0.56],
    [0, L.archTopY, -0.065 * S],
    [0, L.archTopY - 0.016 * S, 0]
  ];
  const archRadii = [
    0.056 * S, 0.052 * S, 0.046 * S, 0.044 * S,
    0.044 * S, 0.042 * S, 0.038 * S, 0.036 * S
  ];
  const archGeo = makeTaperedTube(archPts, archRadii, 30, 14, {
    profile: 'd_trim', aspect: 1.55, widthHint: [1, 0, 0]
  });
  const archMesh = markNamedPart(makeMesh('globe_c_arch', archGeo, matArch));
  animGroup.add(archMesh);
  archGeo.dispose();

  const archSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.056 * S, 0.16 * S, 0.014 * S, 2, roleProfile.smoothness));
  const archSocket = markNamedPart(makeMesh('globe_arch_socket', archSocketGeo, matMetal));
  archSocket.position.set(0, archBaseY + 0.018 * S, archBaseZ - 0.008 * S);
  animGroup.add(archSocket);
  archSocketGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `globe_arch_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.085 * S, archBaseY + 0.012 * S, archBaseZ + 0.025 * S],
      [sx * 0.052 * S, archBaseY + 0.15 * S, archBaseZ - 0.075 * S],
      [0.016 * S, 0.012 * S],
      matMetal,
      { embed: 0.016 * S, parent: animGroup }
    );
  }

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.8));
  for (const [fIdx, fy] of [
    [1, L.globeCenterY - 0.07 * S],
    [2, L.globeCenterY],
    [3, L.globeCenterY + 0.07 * S]
  ]) {
    const fin = makeMesh(`globe_spine_fin_${fIdx}`, finGeo, matMetal);
    fin.position.set(0, fy, L.archBackZ - 0.044 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rBot = makeMesh(`globe_arch_rivet_bot_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rBot.position.set(sx * 0.072 * S, archBaseY + 0.028 * S, archBaseZ + 0.068 * S);
    animGroup.add(rBot);

    const rTop = makeMesh(`globe_arch_rivet_top_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rTop.position.set(sx * 0.052 * S, L.archTopY - 0.010 * S, -0.022 * S);
    animGroup.add(rTop);
  }
  rivetGeo.dispose();

  const headH = L.archTopY - L.upperHeadBotY;
  const upperHeadGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.078 * S, headH * 0.24],
    [0.072 * S, headH * 0.72],
    [0.054 * S, headH * 0.96],
    [0, headH]
  ], 22);
  const upperHead = markNamedPart(makeMesh('globe_upper_emitter_head', upperHeadGeo, matMetal));
  upperHead.position.set(0, L.upperHeadBotY, 0);
  animGroup.add(upperHead);
  upperHeadGeo.dispose();

  const upperRingGeo = new THREE.TorusGeometry(0.052 * S, 0.009 * S, 8, 24);
  const upperRing = markNamedPart(makeMesh('globe_upper_flux_ring', upperRingGeo, matGlow, false));
  upperRing.rotation.x = Math.PI * 0.5;
  upperRing.position.set(0, L.upperHeadBotY + 0.002 * S, 0);
  animGroup.add(upperRing);
  upperRingGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.036 * S, 0.018 * S], [0, 0.024 * S]
  ], 16);
  const topCap = makeMesh('globe_arch_top_sensor', topCapGeo, matGlow, false);
  topCap.position.set(0, L.archTopY + 0.018 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
  }));
  const globeTilt = makeOffsetGroup(corePivot, 'globe_axial_tilt_offset', { rot: [0, 0, 0.408] });

  const oceanGeo = new THREE.SphereGeometry(L.rGlobe, 32, 22);
  const oceanMesh = markNamedPart(makeMesh('globe_earth_ocean', oceanGeo, matOcean));
  oceanMesh.userData.allowFloat = true;
  globeTilt.add(oceanMesh);
  oceanGeo.dispose();

  const continents = [
    { name: 'continent_americas_n', az: -1.15, el: 0.55, rad: 0.34, sx: 1.15, sy: 0.85, sz: 0.42, seed: 11 },
    { name: 'continent_americas_s', az: -0.78, el: -0.34, rad: 0.27, sx: 0.72, sy: 1.25, sz: 0.42, seed: 17 },
    { name: 'continent_eurasia',    az: 0.95,  el: 0.62, rad: 0.40, sx: 1.45, sy: 0.80, sz: 0.42, seed: 23 },
    { name: 'continent_africa',     az: 0.36,  el: 0.06, rad: 0.32, sx: 0.95, sy: 1.18, sz: 0.42, seed: 31 },
    { name: 'continent_australia',  az: 2.18,  el: -0.44, rad: 0.22, sx: 1.12, sy: 0.82, sz: 0.42, seed: 41 },
    { name: 'continent_pacific_isl', az: 2.68, el: 0.14, rad: 0.16, sx: 1.20, sy: 0.70, sz: 0.40, seed: 53 }
  ];
  for (const c of continents) {
    const cGeo = makeSmoothBlob(L.rGlobe * c.rad, {
      wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.6,
      scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
    });
    const cMesh = makeMesh(`globe_${c.name}`, cGeo, matLand);
    const cosEl = Math.cos(c.el);
    const nx = Math.sin(c.az) * cosEl;
    const ny = Math.sin(c.el);
    const nz = Math.cos(c.az) * cosEl;
    const dist = L.rGlobe * 0.94;
    cMesh.position.set(nx * dist, ny * dist, nz * dist);
    cMesh.lookAt(nx * (L.rGlobe * 2.0), ny * (L.rGlobe * 2.0), nz * (L.rGlobe * 2.0));
    cMesh.userData.allowFloat = true;
    globeTilt.add(cMesh);
    cGeo.dispose();
  }

  const iceGeo = makeSmoothBlob(L.rGlobe * 0.28, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.38, scaleZ: 1.15, seed: 67
  });
  for (const sy of [-1, 1]) {
    const iceCap = makeMesh(`globe_polar_cap_${sy > 0 ? 'n' : 's'}`, iceGeo, matIce);
    iceCap.position.set(0, sy * L.rGlobe * 0.94, 0);
    iceCap.userData.allowFloat = true;
    globeTilt.add(iceCap);
  }
  iceGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.005 * S, 0.0055 * S, 8, 36);
  const eqBand = makeMesh('globe_equator_band', eqBandGeo, matMetal);
  eqBand.rotation.x = Math.PI * 0.5;
  eqBand.userData.allowFloat = true;
  globeTilt.add(eqBand);
  eqBandGeo.dispose();

  const polePinGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, 0.014 * S], [0.008 * S, 0.026 * S], [0, 0.028 * S]
  ], 12);
  for (const sy of [-1, 1]) {
    const pin = makeMesh(`globe_pole_cap_${sy > 0 ? 'n' : 's'}`, polePinGeo, matMetal);
    pin.position.set(0, sy * (L.rGlobe - 0.004 * S), 0);
    if (sy < 0) pin.rotation.x = Math.PI;
    pin.userData.allowFloat = true;
    globeTilt.add(pin);
  }
  polePinGeo.dispose();

  if (hasOrbitRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeCenterY, 0], {
      role: 'vfx_spinner',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitTilt = makeOffsetGroup(ringPivot, 'globe_orbit_tilt_offset', { rot: [0.30, 0, -0.24] });

    const orbitRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.009 * S, 8, 36);
    const orbitRing = markNamedPart(makeMesh('globe_orbit_track', orbitRingGeo, matMetal));
    orbitRing.rotation.x = Math.PI * 0.5;
    orbitRing.userData.allowFloat = true;
    orbitTilt.add(orbitRing);
    orbitRingGeo.dispose();

    const satBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.8));
    const satBody = markNamedPart(makeMesh('globe_orbit_satellite', satBodyGeo, matMetal));
    satBody.position.set(L.rOrbit, 0, 0);
    satBody.userData.allowFloat = true;
    orbitTilt.add(satBody);
    satBodyGeo.dispose();

    const wingGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.048 * S, 0.0015 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const solarWing = makeMesh(`globe_sat_panel_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGlow, false);
      solarWing.position.set(L.rOrbit, 0, sz * 0.034 * S);
      solarWing.userData.allowFloat = true;
      orbitTilt.add(solarWing);
    }
    wingGeo.dispose();

    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (const [bIdx, ang] of [[1, Math.PI * 0.66], [2, Math.PI * 1.33]]) {
      const beacon = makeMesh(`globe_orbit_beacon_${bIdx}`, beaconGeo, matGlow, false);
      beacon.position.set(Math.cos(ang) * L.rOrbit, 0, Math.sin(ang) * L.rOrbit);
      beacon.userData.allowFloat = true;
      orbitTilt.add(beacon);
    }
    beaconGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.archTopY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_magnetic_globe_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}