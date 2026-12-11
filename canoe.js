// Asset: canoe | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow lofted double-ended cedar canoe with upturned stems, cedar ribs, woven seats, portage yoke, bow lantern, paddles & camp gear.

export const meta = {
  id: 'canoe',
  name: 'Wooden Camping Canoe',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seatable', 'watercraft_prop', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'canoe', 'boat', 'watercraft', 'river', 'wood', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Aft paddler woven bench seat for character seating',
    seat_point_2: 'Bow paddler woven bench seat for character seating',
    interior_socket: 'Midship cargo bilge area for packs, tackle boxes, or camp gear',
    bow_lantern_mount: 'Bow stem lanyard hook for hanging camp lanterns or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_classic',
      options: ['cedar_classic', 'birch_bark', 'alpine_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canoeLength: {
      type: 'number',
      group: 'proportion',
      default: 3.40,
      min: 2.70,
      max: 4.10,
      step: 0.10
    },
    hasCampingGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPaddles: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Trail Canoe',
      values: { colorway: 'cedar_classic', accentColor: '', canoeLength: 3.40, hasCampingGear: true, hasPaddles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Pack Canoe',
      values: { colorway: 'birch_bark', accentColor: '', canoeLength: 2.70, hasCampingGear: false, hasPaddles: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Tandem Canoe',
      values: { colorway: 'alpine_teal', accentColor: '', canoeLength: 4.10, hasCampingGear: true, hasPaddles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern River Crossing',
      values: { colorway: 'cedar_classic', accentColor: '#FF9E2C', canoeLength: 3.60, hasCampingGear: true, hasPaddles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Racing Shell',
      values: { colorway: 'alpine_teal', accentColor: '#00E5FF', canoeLength: 3.80, hasCampingGear: false, hasPaddles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'wooden_kayak_paddle',
    'canvas_camp_tent',
    'fishing_tackle_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeFuselageCockpitSection, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_classic', 'birch_bark', 'alpine_teal'], 'cedar_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canoeLength = clamp(options.canoeLength, 2.70, 4.10, 3.40);
  const hasCampingGear = options.hasCampingGear !== undefined ? Boolean(options.hasCampingGear) : true;
  const hasPaddles = options.hasPaddles !== undefined ? Boolean(options.hasPaddles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canoeLength, hasCampingGear, hasPaddles, nightMode, scale: scaleVal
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
      hull: '#9C6238',
      darkWood: '#5E381E',
      lightWood: '#C99663',
      cane: '#D8B784',
      cloth: '#C93B4B',
      packCloth: '#3B8C5A',
      leather: '#5A3A22',
      brass: '#D4A24C',
      iron: '#3A414A',
      stripe: '#FFF6E5',
      ember: '#FF9E2C'
    },
    birch_bark: {
      hull: '#D8C6A8',
      darkWood: '#6E4726',
      lightWood: '#E5D3B3',
      cane: '#C4A26F',
      cloth: '#2F6FD6',
      packCloth: '#8B5A32',
      leather: '#4E311C',
      brass: '#CFA049',
      iron: '#454C56',
      stripe: '#6E4726',
      ember: '#FF9E2C'
    },
    alpine_teal: {
      hull: '#2E767A',
      darkWood: '#5C3A21',
      lightWood: '#B98856',
      cane: '#D6B98C',
      cloth: '#E07A38',
      packCloth: '#D9A74A',
      leather: '#54351F',
      brass: '#D9A84E',
      iron: '#363D47',
      stripe: '#FFF6E5',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_classic;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const hullL = canoeLength * S;
  const halfL = hullL * 0.5;
  const beamHalf = 0.44 * S;
  const midKeelY = 0.014 * S;
  const midGunwaleY = 0.36 * S;
  const midFloorY = 0.064 * S;
  const wallT = 0.032 * S;
  const seatY = 0.255 * S;
  const seatAftZ = -halfL * 0.36;
  const seatBowZ = halfL * 0.36;
  const thwartAftZ = -halfL * 0.65;
  const thwartBowZ = halfL * 0.65;
  const bowHookZ = halfL * 0.87;
  const L = strictLayout({
    S, hullL, halfL, beamHalf, midKeelY, midGunwaleY, midFloorY, wallT,
    seatY, seatAftZ, seatBowZ, thwartAftZ, thwartBowZ, bowHookZ
  });

  const evalHullAtU = (u) => {
    const au = Math.min(1, Math.abs(u));
    const halfW = L.beamHalf * Math.pow(Math.max(0.032, 1 - au * au), 0.62);
    const rocker = 0.095 * S * Math.pow(au, 2.6);
    const sheerLift = 0.155 * S * Math.pow(au, 2.8);
    const keelY = L.midKeelY + rocker;
    const gunwaleY = L.midGunwaleY + sheerLift;
    const floorY = keelY + 0.050 * S;
    const innerHalfW = Math.max(0.022 * S, halfW - L.wallT);
    const z = u * L.halfL;
    return { u, z, halfW, innerHalfW, keelY, gunwaleY, floorY };
  };

  const matHull = makeMat('mat_canoe_hull', 'wood_natural', {
    color: pal.hull, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_canoe_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matLightWood = makeMat('mat_canoe_light_wood', 'wood_natural', {
    color: pal.lightWood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matCane = makeMat('mat_canoe_cane', 'cloth_accent', {
    color: pal.cane, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_canoe_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPackCloth = makeMat('mat_canoe_pack_cloth', 'cloth_accent', {
    color: pal.packCloth, roughness: 0.85, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_canoe_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_canoe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_canoe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85,
    microTexture: true, microKind: 'metal'
  });
  const matGlass = makeMat('mat_canoe_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_canoe_lantern_core', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_canoe_hull) matByName.mat_canoe_hull.color.set(p.hull);
    if (matByName.mat_canoe_dark_wood) matByName.mat_canoe_dark_wood.color.set(p.darkWood);
    if (matByName.mat_canoe_light_wood) matByName.mat_canoe_light_wood.color.set(p.lightWood);
    if (matByName.mat_canoe_cane) matByName.mat_canoe_cane.color.set(p.cane);
    if (matByName.mat_canoe_cloth) matByName.mat_canoe_cloth.color.set(p.cloth);
    if (matByName.mat_canoe_pack_cloth) matByName.mat_canoe_pack_cloth.color.set(p.packCloth);
    if (matByName.mat_canoe_leather) matByName.mat_canoe_leather.color.set(p.leather);
    if (matByName.mat_canoe_brass) matByName.mat_canoe_brass.color.set(p.brass);
    if (matByName.mat_canoe_iron) matByName.mat_canoe_iron.color.set(p.iron);
    if (matByName.mat_canoe_lantern_core) {
      matByName.mat_canoe_lantern_core.color.set(eHex);
      setDayEmissive(matByName.mat_canoe_lantern_core, eHex, 0.18);
      setNightEmissive(matByName.mat_canoe_lantern_core, eHex, 1.65);
    }
  });

  // 1. PRIMARY: Hollow Double-Ended Lofted Hull Shell
  const stationUs = [-1.0, -0.92, -0.85, -0.78, -0.60, -0.35, 0.0, 0.35, 0.60, 0.78, 0.85, 0.92, 1.0];
  const hullStations = stationUs.map((u) => {
    const h = evalHullAtU(u);
    const isStemDeck = Math.abs(u) >= 0.85;
    const chineY = h.keelY + (h.gunwaleY - h.keelY) * 0.38;
    const profile = makeFuselageCockpitSection(
      h.halfW,
      h.gunwaleY,
      isStemDeck ? h.gunwaleY : h.floorY,
      h.keelY,
      h.innerHalfW,
      {
        chineY,
        sillWidth: L.wallT,
        bellyWidthRatio: isStemDeck ? 0.36 : 0.60,
        closed: isStemDeck,
        crownY: h.gunwaleY + (isStemDeck ? 0.012 * S : 0)
      }
    );
    return { t: (u + 1) * 0.5, profile };
  });
  const hullPath = [[0, 0, -L.halfL], [0, 0, 0], [0, 0, L.halfL]];
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: lodSeg(30, 18),
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothStep: false,
    smoothCapNormals: false
  });
  const hullMesh = markNamedPart(makeMesh('canoe_hull', hullGeo, matHull));
  hullMesh.userData.aoOccluder = false;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // 2. SECONDARY: Outer Sheer Gunwales, External Keel Spine, Stem Caps & Mooring Rings
  const sheerSamples = 15;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gunwalePts = [];
    const gunwaleRadii = [];
    for (let i = 0; i <= sheerSamples; i++) {
      const u = -1 + (2 * i) / sheerSamples;
      const h = evalHullAtU(u);
      gunwalePts.push([sx * (h.halfW + 0.008 * S), h.gunwaleY + 0.006 * S, h.z]);
      gunwaleRadii.push(0.019 * S * (0.72 + 0.28 * (1 - u * u)));
    }
    const gwGeo = makeTaperedTube(gunwalePts, gunwaleRadii, {
      tubularSeg: lodSeg(26, 16), radialSeg: 8, profile: 'd_trim', aspect: 0.78, normalHint: [sx, 0, 0]
    });
    const gwMesh = markNamedPart(makeMesh(`canoe_gunwale_${sideTag}`, gwGeo, matDarkWood));
    animGroup.add(gwMesh);
    gwGeo.dispose();
  }

  const keelPts = [];
  const keelRadii = [];
  for (let i = 0; i <= 14; i++) {
    const u = -0.96 + (1.92 * i) / 14;
    const h = evalHullAtU(u);
    keelPts.push([0, h.keelY - 0.004 * S, h.z]);
    keelRadii.push(0.016 * S * (0.70 + 0.30 * (1 - u * u)));
  }
  const keelGeo = makeTaperedTube(keelPts, keelRadii, {
    tubularSeg: lodSeg(24, 14), radialSeg: 8, profile: 'd_trim', aspect: 0.70, normalHint: [0, -1, 0]
  });
  const keelMesh = markNamedPart(makeMesh('canoe_keel_spine', keelGeo, matDarkWood));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const stemCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.14 * S, 0.056 * S, 0.010 * S, 2, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 12);
  for (const [endTag, sz] of [['bow', 1], ['stern', -1]]) {
    const hEnd = evalHullAtU(sz * 0.985);
    const cap = markNamedPart(makeMesh(`canoe_stem_cap_${endTag}`, stemCapGeo, matBrass));
    cap.position.set(0, hEnd.gunwaleY - 0.045 * S, sz * (L.halfL - 0.012 * S));
    cap.rotation.x = sz * 0.24;
    animGroup.add(cap);

    const ring = makeMesh(`canoe_mooring_ring_${endTag}`, ringGeo, matBrass);
    ring.position.set(0, hEnd.gunwaleY - 0.032 * S, sz * (L.halfL + 0.022 * S));
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);
  }
  stemCapGeo.dispose();
  ringGeo.dispose();

  // Hull Flank Trail-Stripe Livery Decals (512x128)
  const matHullDecal = makeCanvasDecal('mat_canoe_livery', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(18, h * 0.34, w - 36, h * 0.14);
    ctx2d.fillRect(42, h * 0.56, w - 84, h * 0.08);
    ctx2d.fillStyle = pal.cloth;
    for (let i = 0; i < 5; i++) {
      const cx = w * (0.22 + i * 0.14);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.20);
      ctx2d.lineTo(cx + 16, h * 0.41);
      ctx2d.lineTo(cx, h * 0.62);
      ctx2d.lineTo(cx - 16, h * 0.41);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 128, roughness: 0.58, metalness: 0.04 });

  for (const [sideTag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`canoe_side_stripe_${sideTag}`, hullMesh, matHullDecal, [L.hullL * 0.46, 0.095 * S], {
      face,
      offsetUV: [0, 0.032 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 3. INTERIOR CRAFTSMANSHIP: Cedar Ribs, Floorboard Duckboards, Portage Yoke, Seats & Thwarts
  const ribUs = [-0.66, -0.44, -0.22, 0.0, 0.22, 0.44, 0.66];
  for (const [ri, ru] of ribUs.entries()) {
    const h = evalHullAtU(ru);
    const rw = Math.max(0.08 * S, h.innerHalfW - 0.004 * S);
    const ribPts = [
      [-rw, h.gunwaleY - 0.022 * S, h.z],
      [-rw * 0.90, h.floorY + 0.065 * S, h.z],
      [-rw * 0.46, h.floorY + 0.006 * S, h.z],
      [0, h.floorY + 0.002 * S, h.z],
      [rw * 0.46, h.floorY + 0.006 * S, h.z],
      [rw * 0.90, h.floorY + 0.065 * S, h.z],
      [rw, h.gunwaleY - 0.022 * S, h.z]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.011 * S, {
      tubularSeg: 14, radialSeg: 6, profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1]
    });
    const ribMesh = makeMesh(`canoe_rib_${ri + 1}`, ribGeo, matLightWood);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Slatted Bilge Floorboard Duckboards (stepped +0.014*S above floor to avoid Z-fighting)
  const slatOffsets = [-0.115 * S, 0, 0.115 * S];
  for (const [si, sx] of slatOffsets.entries()) {
    const slatLen = L.hullL * (si === 1 ? 0.56 : 0.48);
    const slatGeo = makeRoundedBox(0.082 * S, 0.014 * S, slatLen, 0.004 * S, 1, 2.4);
    const slat = makeMesh(`canoe_floor_slat_${si + 1}`, slatGeo, matLightWood);
    slat.position.set(sx, L.midFloorY + 0.016 * S, 0);
    animGroup.add(slat);
    slatGeo.dispose();
  }

  // Center Portage Yoke with Carved Neck Contour & Brass Bolts
  const hMid = evalHullAtU(0);
  const yokeW = hMid.halfW * 2.02;
  const yokePts2D = [
    [-yokeW * 0.5, -0.042 * S],
    [-0.14 * S, -0.048 * S],
    [-0.085 * S, -0.022 * S],
    [0.085 * S, -0.022 * S],
    [0.14 * S, -0.048 * S],
    [yokeW * 0.5, -0.042 * S],
    [yokeW * 0.5, 0.042 * S],
    [0.14 * S, 0.052 * S],
    [0, 0.036 * S],
    [-0.14 * S, 0.052 * S],
    [-yokeW * 0.5, 0.042 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts2D, 0.026 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const yokeMesh = markNamedPart(makeMesh('canoe_portage_yoke', yokeGeo, matDarkWood));
  yokeMesh.position.set(0, hMid.gunwaleY - 0.018 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`canoe_yoke_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (hMid.halfW - 0.014 * S), hMid.gunwaleY + 0.012 * S, sz * 0.020 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Bow & Stern Woven Cane Bench Seats
  for (const [seatTag, sz] of [['aft', L.seatAftZ], ['bow', L.seatBowZ]]) {
    const hSeat = evalHullAtU(sz / L.halfL);
    const seatW = hSeat.innerHalfW * 2.02;
    const seatD = 0.24 * S;
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(seatW, 0.028 * S, seatD, 0.008 * S, 2, 2.4));
    const frame = markNamedPart(makeMesh(`canoe_seat_frame_${seatTag}`, frameGeo, matDarkWood));
    frame.position.set(0, L.seatY, sz);
    animGroup.add(frame);
    frameGeo.dispose();

    const caneGeo = makeRoundedBox(seatW - 0.075 * S, 0.020 * S, seatD - 0.068 * S, 0.005 * S, 1, 2.2);
    const cane = makeMesh(`canoe_seat_cane_${seatTag}`, caneGeo, matCane);
    cane.position.set(0, L.seatY + 0.009 * S, sz);
    animGroup.add(cane);
    caneGeo.dispose();

    const hangerGeo = makeRoundedBox(0.032 * S, hSeat.gunwaleY - L.seatY + 0.014 * S, 0.048 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const hanger = makeMesh(`canoe_seat_hanger_${seatTag}_${sx > 0 ? 'l' : 'r'}`, hangerGeo, matDarkWood);
      hanger.position.set(sx * (hSeat.innerHalfW - 0.020 * S), (hSeat.gunwaleY + L.seatY) * 0.5, sz);
      animGroup.add(hanger);
    }
    hangerGeo.dispose();
  }

  // Fore & Aft Thwarts
  for (const [tTag, tz] of [['aft', L.thwartAftZ], ['bow', L.thwartBowZ]]) {
    const hT = evalHullAtU(tz / L.halfL);
    const tw = hT.innerHalfW + 0.012 * S;
    const thwartGeo = makeTaperedTube(
      [[-tw, hT.gunwaleY - 0.026 * S, tz], [0, hT.gunwaleY - 0.022 * S, tz], [tw, hT.gunwaleY - 0.026 * S, tz]],
      [0.017 * S, 0.020 * S, 0.017 * S],
      { tubularSeg: 10, radialSeg: 8 }
    );
    const thwart = markNamedPart(makeMesh(`canoe_thwart_${tTag}`, thwartGeo, matDarkWood));
    animGroup.add(thwart);
    thwartGeo.dispose();
  }

  // 4. PERMANENT BOW BRASS CAMP LANTERN (Ensures NIGHT_ROUNDTRIP works in every preset)
  const hHook = evalHullAtU(L.bowHookZ / L.halfL);
  const hookBaseY = hHook.gunwaleY + 0.002 * S;
  const hookTipY = hookBaseY + 0.24 * S;
  const hookTipZ = L.bowHookZ + 0.14 * S;
  const hookPts = [
    [0, hookBaseY - 0.028 * S, L.bowHookZ],
    [0, hookBaseY + 0.14 * S, L.bowHookZ - 0.012 * S],
    [0, hookTipY + 0.045 * S, L.bowHookZ + 0.055 * S],
    [0, hookTipY, hookTipZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.013 * S, 0.010 * S, 0.009 * S, 0.008 * S], { tubularSeg: 14, radialSeg: 8 });
  const hookMesh = markNamedPart(makeMesh('canoe_lantern_hook', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternGroup = makeGroup('canoe_bow_lantern_grp');
  lanternGroup.position.set(0, hookTipY - 0.014 * S, hookTipZ);
  animGroup.add(lanternGroup);

  const bailRing = makeMesh('canoe_lantern_bail', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12), matBrass);
  bailRing.position.set(0, -0.008 * S, 0);
  lanternGroup.add(bailRing);

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.054 * S, -0.026 * S], [0.058 * S, -0.042 * S], [0, -0.042 * S]
  ], 14);
  const lanternCap = markNamedPart(makeMesh('canoe_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(0, -0.022 * S, 0);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.060 * S, -0.018 * S], [0.054 * S, -0.046 * S], [0, -0.046 * S]
  ], 14);
  const lanternBase = makeMesh('canoe_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(0, -0.156 * S, 0);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0.036 * S, 0], [0.048 * S, -0.028 * S], [0.048 * S, -0.072 * S], [0.038 * S, -0.098 * S]
  ], 14);
  const glassMesh = makeMesh('canoe_lantern_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, -0.062 * S, 0);
  lanternGroup.add(glassMesh);
  glassGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, 0], [0.012 * S, -0.014 * S], [0.018 * S, -0.036 * S], [0.011 * S, -0.056 * S], [0, -0.056 * S]
  ], 10);
  const coreMesh = markNamedPart(makeMesh('canoe_lantern_core', coreGeo, matLanternCore, false));
  coreMesh.position.set(0, -0.084 * S, 0);
  lanternGroup.add(coreMesh);
  coreGeo.dispose();

  for (let ci = 0; ci < 3; ci++) {
    const ang = (ci * Math.PI * 2) / 3;
    const rx = Math.cos(ang) * 0.050 * S;
    const rz = Math.sin(ang) * 0.050 * S;
    makeStrutBetween(
      `canoe_lantern_guard_${ci + 1}`,
      [rx, -0.060 * S, rz],
      [rx, -0.160 * S, rz],
      0.0045 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup }
    );
  }

  // 5. STRUCTURE TOGGLE 1: Sculpted Wooden Paddles
  if (hasPaddles) {
    const buildPaddle = (tag) => {
      const pGrp = makeGroup(`canoe_paddle_${tag}_grp`);
      const shaftLen = 1.08 * S;
      const shaftGeo = makeTaperedTube(
        [[0, 0, -shaftLen * 0.5], [0, 0, shaftLen * 0.5]],
        [0.015 * S, 0.014 * S],
        { tubularSeg: 8, radialSeg: 8 }
      );
      const shaft = markNamedPart(makeMesh(`canoe_paddle_shaft_${tag}`, shaftGeo, matLightWood));
      pGrp.add(shaft);
      shaftGeo.dispose();

      const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.032 * S, 0.009 * S, 2, 2.4));
      const grip = makeMesh(`canoe_paddle_grip_${tag}`, gripGeo, matDarkWood);
      grip.position.set(0, 0, -shaftLen * 0.5 - 0.010 * S);
      pGrp.add(grip);
      gripGeo.dispose();

      const bladePts = [
        [-0.018 * S, 0],
        [-0.072 * S, 0.16 * S],
        [-0.082 * S, 0.36 * S],
        [-0.048 * S, 0.49 * S],
        [0, 0.52 * S],
        [0.048 * S, 0.49 * S],
        [0.082 * S, 0.36 * S],
        [0.072 * S, 0.16 * S],
        [0.018 * S, 0]
      ];
      const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.014 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
      }));
      const blade = markNamedPart(makeMesh(`canoe_paddle_blade_${tag}`, bladeGeo, matHull));
      blade.position.set(0, 0, shaftLen * 0.5 - 0.025 * S);
      pGrp.add(blade);
      bladeGeo.dispose();

      const tipBandGeo = makeRoundedBox(0.128 * S, 0.018 * S, 0.056 * S, 0.004 * S, 1, 2.2);
      const tipBand = makeMesh(`canoe_paddle_band_${tag}`, tipBandGeo, matCloth);
      tipBand.position.set(0, 0, shaftLen * 0.5 + 0.34 * S);
      pGrp.add(tipBand);
      tipBandGeo.dispose();

      return pGrp;
    };

    const paddleL = buildPaddle('l');
    paddleL.position.set(L.beamHalf * 0.64, L.midGunwaleY + 0.032 * S, -0.06 * L.halfL);
    paddleL.rotation.set(0.015, -0.08 + (rand() - 0.5) * 0.04, 0.08);
    animGroup.add(paddleL);

    const paddleR = buildPaddle('r');
    paddleR.position.set(-L.beamHalf * 0.42, L.seatY + 0.038 * S, -0.10 * L.halfL);
    paddleR.rotation.set(0.04, 0.14 + (rand() - 0.5) * 0.04, -0.22);
    animGroup.add(paddleR);
  }

  // 6. STRUCTURE TOGGLE 2: Cozy Trail Camping Gear (Bedroll, Dry-Pack, Camp Mug, Coiled Rope)
  if (hasCampingGear) {
    const floorTopY = L.midFloorY + 0.022 * S;

    // Rolled Canvas Bedroll with Leather Straps & Brass Buckles
    const rRoll = 0.095 * S;
    const rollLen = 0.42 * S;
    const rollGrp = makeGroup('canoe_bedroll_grp');
    rollGrp.position.set(-0.11 * S, floorTopY + rRoll - 0.006 * S, L.halfL * 0.16);
    rollGrp.rotation.y = 0.14 + (rand() - 0.5) * 0.05;
    animGroup.add(rollGrp);

    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [rRoll * 0.88, -rollLen * 0.5],
      [rRoll, -rollLen * 0.44],
      [rRoll * 1.03, 0],
      [rRoll, rollLen * 0.44],
      [rRoll * 0.88, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 16);
    const rollMesh = markNamedPart(makeMesh('canoe_bedroll', rollGeo, matCloth));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollGrp.add(rollMesh);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(rRoll + 0.004 * S, 0.009 * S, 8, 16);
    const buckleGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    for (const [si, sx] of [[1, -rollLen * 0.28], [2, rollLen * 0.28]]) {
      const strap = makeMesh(`canoe_bedroll_strap_${si}`, strapGeo, matLeather);
      strap.rotation.y = Math.PI * 0.5;
      strap.position.set(sx, 0, 0);
      rollGrp.add(strap);

      const buckle = makeMesh(`canoe_bedroll_buckle_${si}`, buckleGeo, matBrass);
      buckle.position.set(sx, rRoll + 0.008 * S, 0);
      rollGrp.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    // Waxed Canvas Expedition Dry-Pack Satchel
    const packW = 0.28 * S;
    const packH = 0.24 * S;
    const packD = 0.22 * S;
    const packGrp = makeGroup('canoe_pack_grp');
    packGrp.position.set(0.095 * S, floorTopY + packH * 0.5 - 0.005 * S, -L.halfL * 0.15);
    packGrp.rotation.y = -0.22 + (rand() - 0.5) * 0.05;
    animGroup.add(packGrp);

    const packBodyGeo = makeRoundedBox(packW, packH, packD, 0.036 * S, 2, 2.2, 0.94);
    const packBody = markNamedPart(makeMesh('canoe_pack_body', packBodyGeo, matPackCloth));
    packGrp.add(packBody);
    packBodyGeo.dispose();

    const packFlapGeo = makeRoundedBox(packW * 1.03, 0.068 * S, packD * 1.04, 0.022 * S, 2, 2.2);
    const packFlap = makeMesh('canoe_pack_flap', packFlapGeo, matLeather);
    packFlap.position.set(0, packH * 0.42, 0.008 * S);
    packGrp.add(packFlap);
    packFlapGeo.dispose();

    const pStrapGeo = makeRoundedBox(0.024 * S, packH * 0.72, 0.014 * S, 0.004 * S, 1, 2.2);
    for (const [psi, px] of [[1, -0.072 * S], [2, 0.072 * S]]) {
      const pStrap = makeMesh(`canoe_pack_strap_${psi}`, pStrapGeo, matLeather);
      pStrap.position.set(px, 0.012 * S, packD * 0.5 + 0.004 * S);
      packGrp.add(pStrap);
    }
    pStrapGeo.dispose();

    // Brass Camp Mug perched beside the pack
    const rMug = 0.044 * S;
    const mugH = 0.086 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug, 0], [rMug * 1.04, mugH], [rMug * 0.88, mugH], [rMug * 0.84, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const mugMesh = makeMesh('canoe_camp_mug', mugGeo, matBrass);
    mugMesh.position.set(-0.08 * S, floorTopY - 0.002 * S, -L.halfL * 0.16);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugHandle = makeMesh('canoe_camp_mug_handle', new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 6, 10), matBrass);
    mugHandle.position.set(-0.08 * S - rMug - 0.008 * S, floorTopY + mugH * 0.5, -L.halfL * 0.16);
    animGroup.add(mugHandle);

    // Coiled Bow Mooring Rope
    const ropePts = [];
    const ropeTurns = 2.6;
    const ropeSamples = 24;
    const hRope = evalHullAtU(0.56);
    for (let i = 0; i <= ropeSamples; i++) {
      const t = i / ropeSamples;
      const ang = t * Math.PI * 2 * ropeTurns;
      const rad = (0.042 + t * 0.078) * S;
      ropePts.push([Math.cos(ang) * rad, hRope.floorY + 0.012 * S + t * 0.016 * S, hRope.z + Math.sin(ang) * rad]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.013 * S, { tubularSeg: 26, radialSeg: 7 });
    const ropeMesh = markNamedPart(makeMesh('canoe_bow_rope', ropeGeo, matCane));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // 7. SOCKETS & ANALYTICAL COLLIDER
  addSocket('seat_point_1', animGroup, [0, L.seatY + 0.022 * S, L.seatAftZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', animGroup, [0, L.seatY + 0.022 * S, L.seatBowZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.midFloorY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('bow_lantern_mount', animGroup, [0, hookTipY, hookTipZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(hullMesh, {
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