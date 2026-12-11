// Asset: ribbed_wooden_canoe | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow double-walled cedar hull with bentwood interior ribs, gunwales, cane seats, hinged dry-box, paddle & bow lantern.
// Rig: hinge_mechanism (lid_pivot at dry-box rear rim) | Pivot: bottom-center (bottom-only) | Forward: +Z.

export const meta = {
  id: 'ribbed_wooden_canoe',
  name: 'Ribbed Wooden Canoe',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'seatable', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'canoe', 'boat', 'wood', 'river', 'lake', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Bow woven cane seat for front paddler or seated prop',
    seat_point_2: 'Stern woven cane seat for rear paddler or seated prop',
    interior_socket: 'Inside dry-storage locker cavity for camp supplies or pickups',
    top_stack: 'Top surface of dry-storage locker lid for maps, lanterns, or small packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_classic',
      options: ['cedar_classic', 'birchbark_cream', 'emerald_expedition']
    },
    canoeLength: {
      type: 'number',
      group: 'proportion',
      default: 3.40,
      min: 2.60,
      max: 4.20,
      step: 0.20
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 5,
      max: 13,
      step: 2
    },
    hasExpeditionGear: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cedar Expedition Canoe',
      values: { colorway: 'cedar_classic', canoeLength: 3.40, ribCount: 9, hasExpeditionGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Birch Canoe',
      values: { colorway: 'birchbark_cream', canoeLength: 2.60, ribCount: 5, hasExpeditionGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Expedition Tandem Canoe',
      values: { colorway: 'emerald_expedition', canoeLength: 4.20, ribCount: 13, hasExpeditionGear: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Crossing',
      values: { colorway: 'cedar_classic', canoeLength: 3.40, ribCount: 11, hasExpeditionGear: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Hull Birch Skiff',
      values: { colorway: 'birchbark_cream', canoeLength: 3.80, ribCount: 7, hasExpeditionGear: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_wooden_canoe_paddle',
    'lakeside_timber_boat_dock',
    'brass_camp_hurricane_lantern',
    'canvas_expedition_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_classic', 'birchbark_cream', 'emerald_expedition'], 'cedar_classic');
  const canoeLength = clamp(options.canoeLength, 2.60, 4.20, 3.40);
  const ribCount = clampInt(options.ribCount, 5, 13, 9);
  const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, canoeLength, ribCount, hasExpeditionGear, openAmount, nightMode, scale: scaleVal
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
    cedar_classic: {
      hull: '#9C6B3F',
      rib: '#C89862',
      darkWood: '#633F20',
      cane: '#D8BA82',
      brass: '#D4A24C',
      accent: '#C93B4B',
      lantern: '#FF9E2C'
    },
    birchbark_cream: {
      hull: '#DEC89C',
      rib: '#B58450',
      darkWood: '#6E4726',
      cane: '#C9A86C',
      brass: '#C9973E',
      accent: '#2F6FD6',
      lantern: '#FFAE42'
    },
    emerald_expedition: {
      hull: '#2E6F40',
      rib: '#C4955C',
      darkWood: '#52341B',
      cane: '#D6B87E',
      brass: '#DBA94E',
      accent: '#E2C285',
      lantern: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_classic;

  const S = scaleVal;
  const totalLen = canoeLength * S;
  const halfL = totalLen * 0.5;
  const beamW = 0.88 * S;
  const halfW = beamW * 0.5;
  const hullDepth = 0.40 * S;
  const keelBaseY = 0.022 * S;
  const keelRocker = 0.095 * S;
  const sheerRise = 0.175 * S;
  const wallT = 0.028 * S;
  const lockerW = 0.34 * S;
  const lockerH = 0.19 * S;
  const lockerD = 0.24 * S;
  const lockerZ = -0.24 * S;
  const lockerBaseY = keelBaseY + wallT + 0.026 * S;
  const lidH = 0.044 * S;
  const lidHingeY = lockerBaseY + lockerH;
  const lidHingeZ = lockerZ - lockerD * 0.5;

  const L = strictLayout({
    S, totalLen, halfL, beamW, halfW, hullDepth, keelBaseY, keelRocker, sheerRise, wallT,
    lockerW, lockerH, lockerD, lockerZ, lockerBaseY, lidH, lidHingeY, lidHingeZ,
    ribCount, hasExpeditionGear: hasExpeditionGear ? 1 : 0
  });

  const evalStation = (u) => {
    const au = Math.min(1, Math.abs(u));
    const beamFactor = Math.pow(Math.max(0.0, 1 - au * au), 0.62);
    const hw = Math.max(0.032 * S, L.halfW * beamFactor);
    const keelY = L.keelBaseY + L.keelRocker * Math.pow(au, 2.35);
    const sheerY = L.hullDepth + L.sheerRise * Math.pow(au, 2.15);
    const depth = Math.max(0.095 * S, sheerY - keelY);
    const z = u * L.halfL;
    return { u, z, hw, keelY, sheerY, depth };
  };

  const makeHullProfile = (st) => {
    const { hw, keelY, sheerY, depth } = st;
    const t = Math.min(L.wallT, hw * 0.42);
    const ox1 = hw * 0.54;
    const oy1 = keelY + depth * 0.05;
    const ox2 = hw * 0.92;
    const oy2 = keelY + depth * 0.36;
    const ox3 = hw * 1.00;
    const oy3 = keelY + depth * 0.74;
    const ox4 = hw * 0.95;
    const oy4 = sheerY;

    const ix4 = Math.max(0.004 * S, ox4 - t);
    const iy4 = sheerY;
    const ix3 = Math.max(0.004 * S, ox3 - t);
    const iy3 = oy3;
    const ix2 = Math.max(0.004 * S, ox2 - t);
    const iy2 = oy2 + t * 0.35;
    const ix1 = Math.max(0.003 * S, ox1 - t * 0.65);
    const iy1 = Math.min(sheerY - 0.02 * S, oy1 + t * 0.92);
    const iy0 = Math.min(sheerY - 0.025 * S, keelY + t);

    return [
      [0, keelY],
      [ox1, oy1],
      [ox2, oy2],
      [ox3, oy3],
      [ox4, oy4],
      [ix4, iy4],
      [ix3, iy3],
      [ix2, iy2],
      [ix1, iy1],
      [0, iy0],
      [-ix1, iy1],
      [-ix2, iy2],
      [-ix3, iy3],
      [-ix4, iy4],
      [-ox4, oy4],
      [-ox3, oy3],
      [-ox2, oy2],
      [-ox1, oy1]
    ];
  };

  const matHull = makeMat('mat_canoe_hull', 'wood_natural', {
    color: pal.hull,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matRib = makeMat('mat_canoe_rib', 'wood_natural', {
    color: pal.rib,
    roughness: 0.76,
    metalness: 0.02
  });
  const matDarkWood = makeMat('mat_canoe_dark_wood', 'secondary_trim', {
    color: pal.darkWood,
    roughness: 0.68,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matCane = makeMat('mat_canoe_cane', 'cloth_accent', {
    color: pal.cane,
    roughness: 0.86,
    metalness: 0.01,
    microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_canoe_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_canoe_accent', 'primary_surface', {
    color: pal.accent,
    roughness: 0.50,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.lantern,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.lantern,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.lantern,
    dayEmissiveIntensity: 0.18,
    nightEmissive: pal.lantern,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
    if (matByName.mat_canoe_hull) matByName.mat_canoe_hull.color.set(p.hull);
    if (matByName.mat_canoe_rib) matByName.mat_canoe_rib.color.set(p.rib);
    if (matByName.mat_canoe_dark_wood) matByName.mat_canoe_dark_wood.color.set(p.darkWood);
    if (matByName.mat_canoe_cane) matByName.mat_canoe_cane.color.set(p.cane);
    if (matByName.mat_canoe_brass) matByName.mat_canoe_brass.color.set(p.brass);
    if (matByName.mat_canoe_accent) matByName.mat_canoe_accent.color.set(p.accent);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.lantern);
      setDayEmissive(matByName.mat_lantern_core, p.lantern, 0.18);
      setNightEmissive(matByName.mat_lantern_core, p.lantern, 1.45);
    }
  });

  const uList = [-0.99, -0.94, -0.84, -0.70, -0.52, -0.32, -0.14, 0.0, 0.14, 0.32, 0.52, 0.70, 0.84, 0.94, 0.99];
  const hullPath = uList.map((u) => [0, 0, u * L.halfL]);
  const hullStations = uList.map((u, idx) => ({
    t: idx / (uList.length - 1),
    profile: makeHullProfile(evalStation(u))
  }));
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 32,
    closed: false,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('canoe_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const keelPts = [];
  const keelRadii = [];
  for (let i = 0; i <= 16; i++) {
    const u = -0.985 + (i / 16) * 1.97;
    const st = evalStation(u);
    keelPts.push([0, st.keelY - 0.008 * S, st.z]);
    keelRadii.push((0.022 - 0.006 * Math.abs(u)) * S);
  }
  const keelGeo = makeTaperedTube(keelPts, keelRadii, 28, 8, {
    profile: 'rect',
    aspect: 0.72,
    normalHint: [0, 1, 0]
  });
  const keelMesh = markNamedPart(makeMesh('canoe_keel_spine', keelGeo, matDarkWood));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const gunwalePts = [];
    for (let i = 0; i <= 18; i++) {
      const u = -0.98 + (i / 18) * 1.96;
      const st = evalStation(u);
      gunwalePts.push([sgn * (st.hw * 0.95 - L.wallT * 0.42), st.sheerY + 0.006 * S, st.z]);
    }
    const gunwaleGeo = makeTaperedTube(gunwalePts, 0.022 * S, 32, 8, {
      profile: 'd_trim',
      aspect: 0.82,
      normalHint: [0, 1, 0]
    });
    const gunwaleMesh = markNamedPart(makeMesh(`canoe_gunwale_${sideTag}`, gunwaleGeo, matDarkWood));
    animGroup.add(gunwaleMesh);
    gunwaleGeo.dispose();
  }

  for (const endSgn of [-1, 1]) {
    const endTag = endSgn > 0 ? 'bow' : 'stern';
    const stTip = evalStation(endSgn * 0.99);
    const stMid = evalStation(endSgn * 0.94);
    const stLow = evalStation(endSgn * 0.87);
    const stemPts = [
      [0, stLow.keelY - 0.010 * S, stLow.z],
      [0, stMid.keelY + stMid.depth * 0.25, stMid.z + endSgn * 0.012 * S],
      [0, stTip.keelY + stTip.depth * 0.68, stTip.z + endSgn * 0.018 * S],
      [0, stTip.sheerY + 0.016 * S, stTip.z + endSgn * 0.006 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.014 * S, 0.016 * S, 0.016 * S, 0.015 * S], 12, 8, {
      profile: 'd_trim',
      aspect: 0.78,
      normalHint: [0, 0, endSgn]
    });
    const stemMesh = markNamedPart(makeMesh(`canoe_stem_band_${endTag}`, stemGeo, matBrass));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const rRing = 0.032 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.008 * S, 8, 14);
    const ringMesh = makeMesh(`canoe_painter_ring_${endTag}`, ringGeo, matBrass);
    ringMesh.position.set(0, stTip.sheerY - 0.045 * S, stTip.z + endSgn * (0.022 * S));
    ringMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const uDeckInner = endSgn * 0.74;
    const uDeckOuter = endSgn * 0.96;
    const stInner = evalStation(uDeckInner);
    const stOuter = evalStation(uDeckOuter);
    const deckLen = Math.abs(stOuter.z - stInner.z);
    const deckHalfW = Math.max(0.06 * S, stInner.hw * 0.90);
    const deckPts = endSgn > 0
      ? [[-deckHalfW, -deckLen * 0.5], [deckHalfW, -deckLen * 0.5], [0.024 * S, deckLen * 0.5], [-0.024 * S, deckLen * 0.5]]
      : [[-0.024 * S, -deckLen * 0.5], [0.024 * S, -deckLen * 0.5], [deckHalfW, deckLen * 0.5], [-deckHalfW, deckLen * 0.5]];
    const deckGeo = makeBeveledExtrude(deckPts, 0.024 * S, 0.006 * S, {
      axis: 'y',
      cornerRadius: 0.010 * S,
      bevelSegments: 1
    });
    const deckY = (stInner.sheerY + stOuter.sheerY) * 0.5 - 0.018 * S;
    const deckZ = (stInner.z + stOuter.z) * 0.5;
    const deckMesh = markNamedPart(makeMesh(`canoe_deck_${endTag}`, deckGeo, matDarkWood));
    deckMesh.position.set(0, deckY, deckZ);
    deckMesh.rotation.x = -endSgn * Math.atan2(stOuter.sheerY - stInner.sheerY, deckLen);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    if (endSgn > 0) {
      const matCrest = makeCanvasDecal('mat_canoe_bow_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3E2511';
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2D694';
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PINE CREEK', w * 0.5, h * 0.36, w - 64);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.56);
        ctx2d.lineTo(w * 0.76, h * 0.56);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('NO. 07', w * 0.5, h * 0.74, w - 80);
      }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16 });
      mountSurfaceDecal('canoe_bow_nameplate', deckMesh, matCrest, [deckHalfW * 0.92, deckLen * 0.46], {
        face: '+y',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
      });
    }
  }

  for (let i = 0; i < L.ribCount; i++) {
    const frac = L.ribCount > 1 ? i / (L.ribCount - 1) : 0.5;
    const u = -0.68 + frac * 1.36;
    const st = evalStation(u);
    const t = Math.min(L.wallT, st.hw * 0.42);
    const inset = 0.005 * S;
    const rx3 = Math.max(0.02 * S, st.hw * 0.95 - t - inset);
    const rx2 = Math.max(0.02 * S, st.hw * 0.90 - t - inset);
    const rx1 = Math.max(0.015 * S, st.hw * 0.52 - t * 0.65 - inset);
    const ry0 = st.keelY + t + 0.008 * S;
    const ry1 = st.keelY + st.depth * 0.05 + t + 0.006 * S;
    const ry2 = st.keelY + st.depth * 0.36 + t * 0.45;
    const ry3 = st.sheerY - 0.016 * S;

    const ribPts = [
      [-rx3, ry3, st.z],
      [-rx2, ry2, st.z],
      [-rx1, ry1, st.z],
      [0, ry0, st.z],
      [rx1, ry1, st.z],
      [rx2, ry2, st.z],
      [rx3, ry3, st.z]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.014 * S, 18, 6, {
      profile: 'rect',
      aspect: 0.52,
      normalHint: [0, 0, 1]
    });
    const ribMesh = makeMesh(`canoe_rib_${i + 1}`, ribGeo, matRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const slatLen = L.totalLen * 0.54;
  const slatGeo = makeRoundedBox(0.072 * S, 0.016 * S, slatLen, 0.005 * S, 1, 2.4);
  for (const [si, sx] of [-0.068 * S, 0.068 * S].entries()) {
    const slat = makeMesh(`canoe_floor_slat_${si + 1}`, slatGeo, matRib);
    slat.position.set(sx, L.keelBaseY + L.wallT + 0.018 * S, 0);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const stYoke = evalStation(0.06);
  const yokeW = stYoke.hw * 0.93;
  const yokePts = [
    [-yokeW, stYoke.sheerY - 0.022 * S, stYoke.z],
    [-yokeW * 0.42, stYoke.sheerY - 0.018 * S, stYoke.z - 0.018 * S],
    [0, stYoke.sheerY - 0.016 * S, stYoke.z - 0.032 * S],
    [yokeW * 0.42, stYoke.sheerY - 0.018 * S, stYoke.z - 0.018 * S],
    [yokeW, stYoke.sheerY - 0.022 * S, stYoke.z]
  ];
  const yokeGeo = makeTaperedTube(yokePts, [0.022 * S, 0.028 * S, 0.032 * S, 0.028 * S, 0.022 * S], 16, 8, {
    profile: 'rect',
    aspect: 0.45,
    normalHint: [0, 1, 0]
  });
  const yokeMesh = markNamedPart(makeMesh('canoe_center_yoke', yokeGeo, matDarkWood));
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`canoe_yoke_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(sx * (stYoke.hw * 0.94 - L.wallT * 0.35), stYoke.sheerY + 0.016 * S, stYoke.z);
    animGroup.add(bolt);
  }

  const seatDefs = [
    { tag: 'bow', u: 0.48, sock: 'seat_point_1' },
    { tag: 'stern', u: -0.52, sock: 'seat_point_2' }
  ];
  for (const sDef of seatDefs) {
    const stS = evalStation(sDef.u);
    const seatW = stS.hw * 1.72;
    const seatD = 0.25 * S;
    const seatY = stS.sheerY - 0.088 * S;
    const frameGeo = makeRoundedBox(seatW, 0.026 * S, seatD, 0.007 * S, 1, 2.6);
    const seatFrame = markNamedPart(makeMesh(`canoe_seat_${sDef.tag}`, frameGeo, matDarkWood));
    seatFrame.position.set(0, seatY, stS.z);
    animGroup.add(seatFrame);
    frameGeo.dispose();

    const caneGeo = makeRoundedBox(seatW * 0.80, 0.016 * S, seatD * 0.72, 0.005 * S, 1, 2.4);
    const canePad = makeMesh(`canoe_seat_cane_${sDef.tag}`, caneGeo, matCane);
    canePad.position.set(0, seatY + 0.012 * S, stS.z);
    animGroup.add(canePad);
    caneGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rodX = sx * (seatW * 0.44);
        const rodZ = stS.z + sz * (seatD * 0.34);
        makeStrutBetween(
          `canoe_seat_hanger_${sDef.tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [rodX, seatY + 0.004 * S, rodZ],
          [sx * (stS.hw * 0.91), stS.sheerY - 0.004 * S, rodZ],
          0.007 * S,
          matBrass,
          { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    addSocket(sDef.sock, animGroup, [0, seatY + 0.022 * S, stS.z], [0, 0, 0], {
      accepts: ['character_rider', 'prop_small']
    });
  }
  boltGeo.dispose();

  const lockerBaseGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.028 * S, L.lockerH * 0.72, 0.010 * S, { upAxis: '+y' });
  const lockerBase = markNamedPart(makeMesh('canoe_drybox_base', lockerBaseGeo, matDarkWood));
  lockerBase.position.set(0, L.lockerBaseY + L.lockerH * 0.5, L.lockerZ);
  animGroup.add(lockerBase);
  lockerBaseGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.058 * S, 0.018 * S, 8, 16);
  const ropeCoil = makeMesh('canoe_drybox_rope', ropeCoilGeo, matCane);
  ropeCoil.rotation.x = Math.PI * 0.5;
  ropeCoil.position.set(-0.045 * S, L.lockerBaseY + 0.068 * S, L.lockerZ);
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  const flaskProfile = [
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.055 * S], [0.022 * S, 0.088 * S],
    [0.014 * S, 0.095 * S], [0.016 * S, 0.112 * S], [0, 0.112 * S]
  ];
  const flaskGeo = makeLatheProfile(flaskProfile, 12);
  const flaskMesh = makeMesh('canoe_drybox_flask', flaskGeo, matBrass);
  flaskMesh.position.set(0.065 * S, L.lockerBaseY + 0.052 * S, L.lockerZ + 0.012 * S);
  animGroup.add(flaskMesh);
  flaskGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeRoundedBox(L.lockerW + 0.014 * S, L.lidH, L.lockerD + 0.014 * S, 0.010 * S, 2, 2.5);
  const lidMesh = markNamedPart(makeMesh('canoe_drybox_lid', lidGeo, matRib));
  lidMesh.position.set(0, L.lidH * 0.5, L.lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.lidH + 0.010 * S, L.lockerD + 0.024 * S, 0.005 * S, 1, 2.8));
  for (const [bi, bx] of [-L.lockerW * 0.30, L.lockerW * 0.30].entries()) {
    const strap = makeMesh(`canoe_drybox_strap_${bi + 1}`, strapGeo, matBrass);
    strap.position.set(bx, L.lidH * 0.5, L.lockerD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const clasp = makeMesh('canoe_drybox_clasp', claspGeo, matBrass);
  clasp.position.set(0, -0.004 * S, L.lockerD + 0.012 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  if (hasExpeditionGear) {
    const paddleGroup = markNamedPart(new THREE.Group());
    paddleGroup.name = 'canoe_stowed_paddle';
    const stYokeP = evalStation(0.06);
    const stBowP = evalStation(0.48);
    const padY = stYokeP.sheerY + 0.016 * S;
    const padX = stYokeP.hw * 0.58;
    const padLen = 1.48 * S;
    const rShaft = 0.015 * S;

    const shaftGeo = makeTaperedTube([[0, 0, -padLen * 0.42], [0, 0, padLen * 0.24]], [rShaft, rShaft * 0.92], 12, 8);
    const shaftMesh = makeMesh('canoe_paddle_shaft', shaftGeo, matRib);
    paddleGroup.add(shaftMesh);
    shaftGeo.dispose();

    const tGripGeo = makeRoundedBox(0.115 * S, 0.028 * S, 0.030 * S, 0.009 * S, 1, 2.4);
    const tGrip = makeMesh('canoe_paddle_grip', tGripGeo, matDarkWood);
    tGrip.position.set(0, 0, -padLen * 0.43);
    paddleGroup.add(tGrip);
    tGripGeo.dispose();

    const bladePts = [
      [-0.018 * S, 0], [0.018 * S, 0],
      [0.088 * S, 0.14 * S], [0.082 * S, 0.46 * S],
      [0.042 * S, 0.54 * S], [-0.042 * S, 0.54 * S],
      [-0.082 * S, 0.46 * S], [-0.088 * S, 0.14 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, {
      axis: 'y',
      cornerRadius: 0.012 * S,
      bevelSegments: 1
    });
    const bladeMesh = makeMesh('canoe_paddle_blade', bladeGeo, matAccent);
    bladeMesh.position.set(0, 0, padLen * 0.20);
    paddleGroup.add(bladeMesh);
    bladeGeo.dispose();

    const tiltY = Math.atan2(stBowP.sheerY - stYokeP.sheerY, stBowP.z - stYokeP.z);
    paddleGroup.position.set(-padX, padY + 0.014 * S, stYokeP.z + 0.18 * S);
    paddleGroup.rotation.set(-tiltY * 0.85, 0.11 + (rand() - 0.5) * 0.03, 0.08);
    animGroup.add(paddleGroup);

    const stLantern = evalStation(0.84);
    const lanternBaseY = stLantern.sheerY - 0.006 * S;
    const lanternX = 0.055 * S;
    const lanternZ = stLantern.z;

    const postBaseGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.042 * S, 0.028 * S], [0.030 * S, 0.040 * S], [0, 0.040 * S]
    ], 12);
    const lanternBase = markNamedPart(makeMesh('canoe_lantern_base', postBaseGeo, matBrass));
    lanternBase.position.set(lanternX, lanternBaseY, lanternZ);
    animGroup.add(lanternBase);
    postBaseGeo.dispose();

    const glassProfile = [
      [0, 0], [0.034 * S, 0.004 * S], [0.044 * S, 0.048 * S], [0.036 * S, 0.095 * S], [0, 0.098 * S]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 12);
    const lanternGlass = makeMesh('canoe_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternBaseY + 0.036 * S, lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.012 * S], [0.012 * S, 0.036 * S], [0, 0.058 * S]
    ], 10);
    const lanternFlame = makeMesh('canoe_lantern_flame', flameGeo, matLanternCore, false);
    lanternFlame.position.set(lanternX, lanternBaseY + 0.050 * S, lanternZ);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.036 * S, 0.022 * S], [0.018 * S, 0.040 * S], [0, 0.046 * S]
    ], 12);
    const lanternCap = makeMesh('canoe_lantern_cap', capGeo, matBrass);
    lanternCap.position.set(lanternX, lanternBaseY + 0.130 * S, lanternZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `canoe_lantern_guard_${sx > 0 ? 'l' : 'r'}`,
        [lanternX + sx * 0.044 * S, lanternBaseY + 0.024 * S, lanternZ],
        [lanternX + sx * 0.042 * S, lanternBaseY + 0.134 * S, lanternZ],
        0.005 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const stSternRope = evalStation(-0.84);
    const sternRopeGeo = new THREE.TorusGeometry(0.068 * S, 0.020 * S, 8, 16);
    const sternRope = markNamedPart(makeMesh('canoe_stern_mooring_rope', sternRopeGeo, matCane));
    sternRope.rotation.x = Math.PI * 0.5 + 0.14;
    sternRope.position.set(-0.02 * S, stSternRope.sheerY + 0.002 * S, stSternRope.z);
    animGroup.add(sternRope);
    sternRopeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.lockerBaseY + L.lockerH * 0.58, L.lockerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_canoe_hull',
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