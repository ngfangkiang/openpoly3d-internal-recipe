// Asset: cozy_landing_net | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cozy_landing_net',
  name: 'Cozy Fishing Landing Net',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_hoop', 'fishing_gear', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'landing_net', 'outdoor', 'wood', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the woven net basket for caught fish or small glowing pickups',
    top_stack: 'Crown of the landing net hoop for small charms or floating indicators',
    slot_1: 'Handle bolster clip mount for fishing lures, bobbers, or small tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_brass',
      options: ['cedar_brass', 'bamboo_emerald', 'marine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.04
    },
    hasDockClipAndLure: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Stream Net',
      values: { colorway: 'cedar_brass', accentColor: '', hoopWidth: 0.42, hasDockClipAndLure: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Creek Net',
      values: { colorway: 'bamboo_emerald', accentColor: '', hoopWidth: 0.34, hasDockClipAndLure: false, foldAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Trophy River Net',
      values: { colorway: 'marine_slate', accentColor: '', hoopWidth: 0.54, hasDockClipAndLure: true, foldAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Angler Net',
      values: { colorway: 'marine_slate', accentColor: '#00E5FF', hoopWidth: 0.46, hasDockClipAndLure: true, foldAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Folded Pack Net',
      values: { colorway: 'bamboo_emerald', accentColor: '#FF9E2C', hoopWidth: 0.38, hasDockClipAndLure: false, foldAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cozy_bamboo_fishing_rod',
    'wooden_tackle_box',
    'wicker_fish_creel',
    'pier_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_brass', 'bamboo_emerald', 'marine_slate'], 'cedar_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopWidth = clamp(options.hoopWidth, 0.34, 0.54, 0.42);
  const hasDockClipAndLure = options.hasDockClipAndLure !== undefined ? Boolean(options.hasDockClipAndLure) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopWidth, hasDockClipAndLure, foldAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_brass: {
      wood: '#9C6B3F', hoop: '#7C4F2B', cork: '#D2A679', leather: '#5A3A22',
      brass: '#D4A24C', darkMetal: '#3A414A', rubber: '#2E333B',
      net: '#3B6E5C', bobber: '#C93B4B', cream: '#FFF6E5', glow: '#FF9E2C'
    },
    bamboo_emerald: {
      wood: '#C29A52', hoop: '#8F6A34', cork: '#DEC08E', leather: '#4D3624',
      brass: '#C8A458', darkMetal: '#36413C', rubber: '#2B3130',
      net: '#2E6F40', bobber: '#E66A2C', cream: '#F7F2E2', glow: '#56E39F'
    },
    marine_slate: {
      wood: '#5E6D7E', hoop: '#455466', cork: '#B89B7A', leather: '#333C48',
      brass: '#B8C4D0', darkMetal: '#2B323C', rubber: '#232830',
      net: '#2F6FD6', bobber: '#FF5C5C', cream: '#EEF5FB', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    rButt: 0.044 * S,
    buttH: 0.058 * S,
    ferruleY: 0.052 * S,
    gripBotY: 0.072 * S,
    gripTopY: 0.365 * S,
    rGrip: 0.029 * S,
    bolsterY: 0.378 * S,
    shaftTopY: 0.775 * S,
    rShaft: 0.021 * S,
    collarY: 0.585 * S,
    hingeY: 0.822 * S,
    hoopHalfW: hoopWidth * 0.5 * S,
    hoopH: (hoopWidth * 1.32) * S,
    rHoopTube: 0.017 * S,
    bagDepth: (hoopWidth * 0.80) * S,
    rCord: 0.0055 * S,
    rBobber: 0.028 * S
  });

  const matWood = makeMat('mat_net_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset });
  const matHoop = makeMat('mat_net_hoop', 'wood_natural', { color: pal.hoop, roughness: 0.68, metalness: 0.04, weathering: roleProfile.weatheringPreset });
  const matCork = makeMat('mat_net_cork', 'primary_surface', { color: pal.cork, roughness: 0.78, metalness: 0.02, microKind: 'cork' });
  const matLeather = makeMat('mat_net_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
  const matBrass = makeMat('mat_net_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matDarkMetal = makeMat('mat_net_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matRubber = makeMat('mat_net_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matNetCord = makeMat('mat_net_cord', 'cloth_accent', { color: pal.net, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
  const matBobber = makeMat('mat_net_bobber', 'primary_surface', { color: pal.bobber, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy' });
  const matCream = makeMat('mat_net_cream', 'secondary_trim', { color: pal.cream, roughness: 0.22, metalness: 0.04, surfaceFinish: 'glossy' });
  const matGlow = makeMat('mat_net_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_wood) matByName.mat_net_wood.color.set(p.wood);
    if (matByName.mat_net_hoop) matByName.mat_net_hoop.color.set(p.hoop);
    if (matByName.mat_net_cork) matByName.mat_net_cork.color.set(p.cork);
    if (matByName.mat_net_leather) matByName.mat_net_leather.color.set(p.leather);
    if (matByName.mat_net_brass) matByName.mat_net_brass.color.set(p.brass);
    if (matByName.mat_net_dark_metal) matByName.mat_net_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_net_rubber) matByName.mat_net_rubber.color.set(p.rubber);
    if (matByName.mat_net_cord) matByName.mat_net_cord.color.set(p.net);
    if (matByName.mat_net_bobber) matByName.mat_net_bobber.color.set(p.bobber);
    if (matByName.mat_net_cream) matByName.mat_net_cream.color.set(p.cream);
    if (matByName.mat_net_glow) {
      matByName.mat_net_glow.color.set(gHex);
      setDayEmissive(matByName.mat_net_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_net_glow, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(18, 10);

  // 1. Weighted rubber butt cap & brass ferrule (grounded at y = 0)
  const buttGeo = makeLatheProfile([
    [0, 0], [L.rButt * 0.92, 0], [L.rButt, 0.010 * S],
    [L.rButt * 0.96, 0.028 * S], [L.rGrip * 1.12, L.buttH], [0, L.buttH]
  ], segLathe);
  const buttMesh = markNamedPart(makeMesh('net_butt_cap', buttGeo, matRubber));
  animGroup.add(buttMesh);
  buttGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.ferruleY], [L.rGrip * 1.16, L.ferruleY], [L.rGrip * 1.18, L.ferruleY + 0.014 * S],
    [L.rGrip * 1.06, L.ferruleY + 0.030 * S], [0, L.ferruleY + 0.030 * S]
  ], segLathe));
  animGroup.add(markNamedPart(makeMesh('net_butt_ferrule', ferruleGeo, matBrass)));
  ferruleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const riv = makeMesh(`net_butt_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matDarkMetal);
    riv.position.set(sx * (L.rGrip * 1.15), L.ferruleY + 0.015 * S, 0);
    animGroup.add(riv);
  }

  // 2. Sculpted cork grip & spiral leather wrap
  const evalGripRadius = (y) => {
    const t = clamp((y - L.gripBotY) / (L.gripTopY - L.gripBotY), 0, 1, 0.5);
    return L.rGrip * (0.94 + 0.14 * Math.sin(t * Math.PI) - 0.08 * t);
  };
  const gripProfile = [[0, L.gripBotY]];
  for (let i = 0; i <= 8; i++) {
    const y = L.gripBotY + (L.gripTopY - L.gripBotY) * (i / 8);
    gripProfile.push([evalGripRadius(y), y]);
  }
  gripProfile.push([0, L.gripTopY]);
  const gripGeo = makeLatheProfile(gripProfile, segLathe);
  animGroup.add(markNamedPart(makeMesh('net_cork_grip', gripGeo, matCork)));
  gripGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface((y) => evalGripRadius(y), L.gripBotY + 0.025 * S, L.gripTopY - 0.025 * S, {
    turns: 4.5, samples: 40, thickness: 0.0045 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap'
  });
  animGroup.add(markNamedPart(makeMesh('net_leather_wrap', wrapGeo, matLeather)));
  wrapGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.gripTopY - 0.008 * S], [L.rGrip * 1.12, L.gripTopY - 0.008 * S],
    [L.rGrip * 1.16, L.bolsterY + 0.008 * S], [L.rShaft * 1.24, L.bolsterY + 0.032 * S],
    [0, L.bolsterY + 0.032 * S]
  ], segLathe));
  animGroup.add(markNamedPart(makeMesh('net_upper_bolster', bolsterGeo, matBrass)));
  bolsterGeo.dispose();

  // 3. Tapered wood shaft, whipping bands, twist-lock collar & maker plaque
  const shaftGeo = makeLatheProfile([
    [0, L.bolsterY + 0.020 * S], [L.rShaft * 1.05, L.bolsterY + 0.020 * S],
    [L.rShaft * 0.96, L.collarY], [L.rShaft * 0.90, L.shaftTopY], [0, L.shaftTopY]
  ], segLathe);
  animGroup.add(markNamedPart(makeMesh('net_main_shaft', shaftGeo, matWood)));
  shaftGeo.dispose();

  for (const [idx, wy] of [[1, 0.455 * S], [2, 0.695 * S]]) {
    const bandGeo = makeLatheProfile([
      [0, wy - 0.012 * S], [L.rShaft * 1.12, wy - 0.012 * S],
      [L.rShaft * 1.14, wy], [L.rShaft * 1.12, wy + 0.012 * S], [0, wy + 0.012 * S]
    ], segLathe);
    animGroup.add(makeMesh(`net_whipping_band_${idx}`, bandGeo, matLeather));
    bandGeo.dispose();
  }

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.collarY - 0.036 * S], [L.rShaft * 1.36, L.collarY - 0.032 * S],
    [L.rShaft * 1.44, L.collarY], [L.rShaft * 1.36, L.collarY + 0.032 * S],
    [0, L.collarY + 0.036 * S]
  ], segLathe));
  animGroup.add(markNamedPart(makeMesh('net_lock_collar', collarGeo, matDarkMetal)));
  collarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rib = makeMesh(`net_lock_rib_${i + 1}`, ribGeo, matBrass);
    rib.position.set(Math.sin(ang) * (L.rShaft * 1.36), L.collarY, Math.cos(ang) * (L.rShaft * 1.36));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.016 * S, 0.004 * S, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('net_maker_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, 0.508 * S, L.rShaft * 0.72);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_net_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A281A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.2, h * 0.42);
    ctx2d.quadraticCurveTo(w * 0.35, h * 0.30, w * 0.5, h * 0.42);
    ctx2d.quadraticCurveTo(w * 0.65, h * 0.54, w * 0.8, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COZY', w * 0.5, h * 0.78, w - 24);
  }, { width: 128, height: 256, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('net_maker_decal', plaqueMesh, matBadgeDecal, [0.024 * S, 0.058 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Brass Yoke & Folding Hinge Block
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, -0.028 * S], [0.026 * S, -0.028 * S],
    [0.044 * S, 0.036 * S], [0.024 * S, 0.052 * S],
    [-0.024 * S, 0.052 * S], [-0.044 * S, 0.036 * S]
  ], 0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
  const yokeMesh = markNamedPart(makeMesh('net_yoke_block', yokeGeo, matBrass));
  yokeMesh.position.set(0, L.shaftTopY + 0.016 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.044 * S, 0.005 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`net_yoke_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matDarkMetal);
    ear.position.set(sx * 0.026 * S, L.hingeY - 0.006 * S, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const latchMesh = markNamedPart(makeMesh('net_yoke_latch', latchGeo, matDarkMetal));
  latchMesh.position.set(0, L.shaftTopY + 0.024 * S, 0.024 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const yokeBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const yokeBeacon = makeMesh('net_yoke_beacon', yokeBeaconGeo, matGlow, false);
  yokeBeacon.position.set(0, L.shaftTopY + 0.024 * S, 0.035 * S);
  animGroup.add(yokeBeacon);
  yokeBeaconGeo.dispose();

  // 5. Articulated Hoop Pivot (Zeroed Rest Pose) -> Fold Offset -> Hoop + Woven Net Bag
  const hoopPivot = markNamedPart(mountPivotAtLocal('hoop_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: foldAmount
  }));
  const hoopOffset = makeOffsetGroup(hoopPivot, 'hoop_fold_offset', { rot: [foldAmount * 2.25, 0, 0] });

  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.022 * S], [0.018 * S, -0.022 * S],
    [0.048 * S, 0.046 * S], [0.018 * S, 0.056 * S],
    [-0.018 * S, 0.056 * S], [-0.048 * S, 0.046 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
  hoopOffset.add(markNamedPart(makeMesh('net_hoop_clevis', clevisGeo, matBrass)));
  clevisGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.038 * S], [0.012 * S, -0.038 * S], [0.012 * S, -0.030 * S],
    [0.008 * S, -0.028 * S], [0.008 * S, 0.028 * S],
    [0.012 * S, 0.030 * S], [0.012 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const pinMesh = makeMesh('net_hinge_pin', pinGeo, matDarkMetal);
  pinMesh.rotation.z = Math.PI / 2;
  hoopOffset.add(pinMesh);
  pinGeo.dispose();

  // Smooth C-infinity teardrop hoop curve
  const evalHoopPoint = (theta) => {
    const s = 0.5 * (1 - Math.cos(theta));
    const x = L.hoopHalfW * Math.sin(theta) * (0.78 + 0.28 * s);
    const y = 0.018 * S + L.hoopH * s;
    return [x, y, 0];
  };

  const hoopPts = [];
  const hoopSamples = 24;
  for (let i = 0; i < hoopSamples; i++) {
    hoopPts.push(evalHoopPoint((i / hoopSamples) * Math.PI * 2));
  }
  const hoopGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(hoopPts, L.rHoopTube, lodSeg(36, 20), lodSeg(10, 6), { closed: true, profile: 'round' }),
    0.10
  );
  hoopOffset.add(markNamedPart(makeMesh('net_hoop_frame', hoopGeo, matHoop)));
  hoopGeo.dispose();

  // Twin brass spreader sleeves & 6 lashing clips around hoop
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.040 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const pS = evalHoopPoint(sx > 0 ? 0.36 : Math.PI * 2 - 0.36);
    const sleeve = makeMesh(`net_hoop_sleeve_${sx > 0 ? 'l' : 'r'}`, sleeveGeo, matBrass);
    sleeve.position.set(pS[0], pS[1], 0);
    sleeve.rotation.z = -sx * 0.42;
    hoopOffset.add(sleeve);
  }
  sleeveGeo.dispose();

  const clipGeo = new THREE.TorusGeometry(L.rHoopTube * 1.08, 0.0055 * S, 6, 10);
  for (let i = 0; i < 6; i++) {
    const theta = ((i + 0.5) / 6) * Math.PI * 2;
    const pC = evalHoopPoint(theta);
    const pNext = evalHoopPoint(theta + 0.05);
    const clip = makeMesh(`net_lashing_clip_${i + 1}`, clipGeo, matLeather);
    clip.position.set(pC[0], pC[1], 0);
    clip.rotation.z = Math.atan2(pNext[1] - pC[1], pNext[0] - pC[0]) + Math.PI * 0.5;
    clip.rotation.x = Math.PI * 0.5;
    hoopOffset.add(clip);
  }
  clipGeo.dispose();

  // True 3D open-mesh woven net bag (10 longitudinal cords + 3 concentric depth rings + bottom gather knot)
  const apexY = 0.018 * S + L.hoopH * 0.44;
  const evalBagPoint = (theta, t, zBias = 0) => {
    const [hx, hy] = evalHoopPoint(theta);
    const rScale = Math.pow(Math.max(0, 1 - t), 0.68);
    const x = hx * rScale;
    const y = apexY + (hy - apexY) * rScale - Math.sin(t * Math.PI) * 0.024 * S;
    const z = -L.bagDepth * Math.sin(t * Math.PI * 0.5) - zBias;
    return [x, y, z];
  };

  const cordCount = 10;
  for (let i = 0; i < cordCount; i++) {
    const theta = ((i + 0.5) / cordCount) * Math.PI * 2;
    const pts = [];
    for (let k = 0; k <= 5; k++) {
      pts.push(evalBagPoint(theta, k / 5, 0));
    }
    const cordGeo = makeTaperedTube(pts, [L.rCord * 1.15, L.rCord, L.rCord * 0.92], lodSeg(8, 5), 5, { profile: 'round' });
    hoopOffset.add(makeMesh(`net_bag_cord_${i + 1}`, cordGeo, matNetCord));
    cordGeo.dispose();
  }

  for (const [rIdx, tRing] of [[1, 0.28], [2, 0.56], [3, 0.80]]) {
    const ringPts = [];
    const rSamples = 18;
    for (let j = 0; j < rSamples; j++) {
      ringPts.push(evalBagPoint((j / rSamples) * Math.PI * 2, tRing, 0.0045 * S));
    }
    const ringGeo = makeTaperedTube(ringPts, L.rCord * 0.95, lodSeg(20, 12), 5, { closed: true, profile: 'round' });
    hoopOffset.add(makeMesh(`net_bag_ring_${rIdx}`, ringGeo, matNetCord));
    ringGeo.dispose();
  }

  const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.85, seed: 11 });
  const knotMesh = markNamedPart(makeMesh('net_bag_knot', knotGeo, matLeather));
  knotMesh.position.set(0, apexY, -L.bagDepth);
  hoopOffset.add(knotMesh);
  knotGeo.dispose();

  // 6. Optional Structure: Wrist Lanyard & Clip-On Fishing Bobber/Lure (Asymmetric Accent)
  if (hasDockClipAndLure) {
    const lRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const lRing = makeMesh('net_lanyard_ring', lRingGeo, matBrass);
    lRing.position.set(L.rGrip * 1.25, L.ferruleY + 0.014 * S, 0);
    animGroup.add(lRing);
    lRingGeo.dispose();

    const lanyardPts = [
      [L.rGrip * 1.32, L.ferruleY + 0.018 * S, 0],
      [L.rGrip * 2.20, L.ferruleY + 0.085 * S, -0.014 * S],
      [L.rGrip * 2.35, L.ferruleY + 0.165 * S, 0.012 * S],
      [L.rGrip * 1.45, L.ferruleY + 0.120 * S, 0.022 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.0055 * S, lodSeg(14, 8), 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('net_lanyard_cord', lanyardGeo, matLeather)));
    lanyardGeo.dispose();

    const clipBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.009 * S, 0.022 * S], [0.009 * S, 0.022 * S],
      [0.012 * S, -0.022 * S], [-0.012 * S, -0.022 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const dockClip = markNamedPart(makeMesh('net_dock_clip', clipBodyGeo, matBrass));
    dockClip.position.set(L.rGrip * 1.32, L.bolsterY + 0.004 * S, 0);
    dockClip.rotation.z = -0.18;
    animGroup.add(dockClip);
    clipBodyGeo.dispose();

    const bobberY = L.bolsterY - 0.056 * S;
    const bobberX = L.rGrip * 1.42;
    const bobberBotGeo = makeLatheProfile([
      [0, -L.rBobber * 1.05], [L.rBobber * 0.68, -L.rBobber * 0.80],
      [L.rBobber, 0], [0, 0]
    ], 14);
    const bobberBot = makeMesh('net_bobber_body', bobberBotGeo, matCream);
    bobberBot.position.set(bobberX, bobberY, 0);
    animGroup.add(bobberBot);
    bobberBotGeo.dispose();

    const bobberTopGeo = makeLatheProfile([
      [0, 0], [L.rBobber, 0], [L.rBobber * 0.72, L.rBobber * 0.80],
      [L.rBobber * 0.28, L.rBobber * 1.15], [0, L.rBobber * 1.15]
    ], 14);
    const bobberTop = markNamedPart(makeMesh('net_bobber_cap', bobberTopGeo, matBobber));
    bobberTop.position.set(bobberX, bobberY, 0);
    animGroup.add(bobberTop);
    bobberTopGeo.dispose();

    const bobberGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
    const bobberGlow = makeMesh('net_bobber_beacon', bobberGlowGeo, matGlow, false);
    bobberGlow.position.set(bobberX, bobberY + L.rBobber * 1.25, 0);
    animGroup.add(bobberGlow);
    bobberGlowGeo.dispose();
  }
  rivetGeo.dispose();

  // Sockets & Colliders
  addSocket('interior_socket', hoopOffset, [0, 0.018 * S + L.hoopH * 0.52, -L.bagDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', hoopOffset, [0, 0.018 * S + L.hoopH + L.rHoopTube, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rGrip * 1.32, L.bolsterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([buttMesh, yokeMesh], {
    name: 'col_net_handle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(hoopOffset, {
    name: 'col_net_hoop', type: 'box', parentNode: hoopOffset, layer: 'prop'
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