// Asset: wooden_canoe | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Double-walled lofted cedar canoe with steam-bent ash ribs, cane seats, portage yoke, paddles, bow lantern & stowed expedition gear.

export const meta = {
  id: 'wooden_canoe',
  name: 'Wooden Canoe',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'watercraft_prop', 'seatable', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'canoe', 'boat', 'wooden', 'river', 'fishing', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_bow: 'Forward woven cane seat for a bow paddler',
    seat_stern: 'Aft woven cane seat for a stern paddler',
    interior_socket: 'Center floorboard cargo bay for backpacks or fish baskets',
    top_stack: 'Top of center portage yoke for resting maps or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_classic',
      options: ['cedar_classic', 'birchbark_heritage', 'forest_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canoeLength: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    hasPaddles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasExpeditionGear: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Touring Canoe',
      values: { colorway: 'cedar_classic', accentColor: '', canoeLength: 3.4, hasPaddles: true, hasExpeditionGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Pack Canoe',
      values: { colorway: 'birchbark_heritage', accentColor: '', canoeLength: 2.6, hasPaddles: true, hasExpeditionGear: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Expedition Canoe',
      values: { colorway: 'forest_expedition', accentColor: '', canoeLength: 4.2, hasPaddles: true, hasExpeditionGear: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Moonlit River Canoe',
      values: { colorway: 'cedar_classic', accentColor: '#FF9E2C', canoeLength: 3.6, hasPaddles: true, hasExpeditionGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Heritage Hull',
      values: { colorway: 'birchbark_heritage', accentColor: '#C93B4B', canoeLength: 3.2, hasPaddles: false, hasExpeditionGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dock_pier',
    'camp_brass_lantern',
    'canvas_expedition_tent',
    'wooden_fishing_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_classic', 'birchbark_heritage', 'forest_expedition'], 'cedar_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canoeLength = clamp(options.canoeLength, 2.6, 4.2, 3.4);
  const hasPaddles = options.hasPaddles !== undefined ? Boolean(options.hasPaddles) : true;
  const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, canoeLength, hasPaddles, hasExpeditionGear, nightMode, scale: scaleVal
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
      hull: '#9C5E35',
      trim: '#5E381E',
      rib: '#C49A6C',
      cane: '#D8B982',
      canvas: '#C94B3B',
      leather: '#5A3A22',
      rope: '#CBB184',
      brass: '#D4A24C',
      iron: '#3A414A',
      flame: '#FF9E2C'
    },
    birchbark_heritage: {
      hull: '#C9A87C',
      trim: '#6B4426',
      rib: '#B5895A',
      cane: '#DEC496',
      canvas: '#2F6FD6',
      leather: '#4E321C',
      rope: '#D4BE94',
      brass: '#C9963E',
      iron: '#424852',
      flame: '#FFB347'
    },
    forest_expedition: {
      hull: '#3B6E4C',
      trim: '#5A3820',
      rib: '#B88D5E',
      cane: '#D2B37C',
      canvas: '#D98B2B',
      leather: '#4A2F1B',
      rope: '#C8B082',
      brass: '#D4A24C',
      iron: '#353C44',
      flame: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_classic;
  const flameHex = resolveHex(accentColor, pal.flame);
  const canvasHex = resolveHex(accentColor, pal.canvas);

  const S = scaleVal;
  const length = canoeLength * S;
  const halfL = length * 0.5;
  const halfBeam = 0.44 * S;
  const keelBaseY = 0.024 * S;
  const rockerRise = 0.075 * S;
  const midGunwaleY = 0.43 * S;
  const sheerRise = 0.145 * S;
  const wallThick = 0.032 * S;
  const bowSeatZ = 0.47 * halfL;
  const sternSeatZ = -0.47 * halfL;
  const floorTopY = keelBaseY + wallThick * 1.15 + 0.028 * S;
  const yokeY = midGunwaleY - 0.022 * S;

  const L = strictLayout({
    S, length, halfL, halfBeam, keelBaseY, rockerRise, midGunwaleY, sheerRise,
    wallThick, bowSeatZ, sternSeatZ, floorTopY, yokeY
  });

  const evalHull = (zVal) => {
    const t = clamp((zVal + L.halfL) / L.length, 0, 1, 0.5);
    const edge = Math.abs(2 * t - 1);
    const beamFactor = Math.pow(Math.max(0, Math.sin(Math.PI * t)), 0.72);
    const w = Math.max(0.034 * S, L.halfBeam * beamFactor);
    const wt = Math.min(L.wallThick, w * 0.44);
    const iw = Math.max(0.008 * S, w - wt);
    const keelY = L.keelBaseY + L.rockerRise * Math.pow(edge, 2.4);
    const gunwaleY = L.midGunwaleY + L.sheerRise * Math.pow(edge, 2.2);
    const tipFill = Math.pow(edge, 6.0);
    const innerFloorY = keelY + wt * 1.15 + (gunwaleY - keelY - wt * 1.6) * tipFill * 0.75;
    return { t, edge, w, iw, wt, keelY, gunwaleY, innerFloorY };
  };

  const buildHullStationProfile = (zVal) => {
    const h = evalHull(zVal);
    const hOut = Math.max(0.04 * S, h.gunwaleY - h.keelY);
    const hIn = Math.max(0.02 * S, h.gunwaleY - h.innerFloorY);
    return [
      [h.w * 0.96, h.gunwaleY],
      [h.w * 1.00, h.keelY + hOut * 0.56],
      [h.w * 0.76, h.keelY + hOut * 0.16],
      [0, h.keelY],
      [-h.w * 0.76, h.keelY + hOut * 0.16],
      [-h.w * 1.00, h.keelY + hOut * 0.56],
      [-h.w * 0.96, h.gunwaleY],
      [-h.iw * 0.95, h.gunwaleY],
      [-h.iw * 0.97, h.innerFloorY + hIn * 0.54],
      [-h.iw * 0.70, h.innerFloorY + hIn * 0.14],
      [0, h.innerFloorY],
      [h.iw * 0.70, h.innerFloorY + hIn * 0.14],
      [h.iw * 0.97, h.innerFloorY + hIn * 0.54],
      [h.iw * 0.95, h.gunwaleY]
    ];
  };

  const matHull = makeMat('mat_hull_wood', 'wood_natural', {
    color: pal.hull, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_trim_wood', 'wood_natural', {
    color: pal.trim, roughness: 0.74, metalness: 0.02
  });
  const matRibWood = makeMat('mat_rib_wood', 'wood_natural', {
    color: pal.rib, roughness: 0.78, metalness: 0.02
  });
  const matCane = makeMat('mat_woven_cane', 'cloth_accent', {
    color: pal.cane, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCanvas = makeMat('mat_canvas_gear', 'cloth_accent', {
    color: canvasHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.18,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
    const fHex = rHex(applied.accentColor, p.flame);
    const cHex = rHex(applied.accentColor, p.canvas);
    if (matByName.mat_hull_wood) matByName.mat_hull_wood.color.set(p.hull);
    if (matByName.mat_trim_wood) matByName.mat_trim_wood.color.set(p.trim);
    if (matByName.mat_rib_wood) matByName.mat_rib_wood.color.set(p.rib);
    if (matByName.mat_woven_cane) matByName.mat_woven_cane.color.set(p.cane);
    if (matByName.mat_canvas_gear) matByName.mat_canvas_gear.color.set(cHex);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.18);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.45);
    }
  });

  // 1. Primary Hollow Double-Walled Lofted Hull
  const stationCount = 15;
  const hullPath = [];
  const hullStations = [];
  for (let i = 0; i < stationCount; i++) {
    const t = i / (stationCount - 1);
    const zVal = -L.halfL + t * L.length;
    hullPath.push([0, 0, zVal]);
    hullStations.push({ t, profile: buildHullStationProfile(zVal) });
  }
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 26,
    radialSeg: 14,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothStep: false,
    smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('canoe_hull', hullGeo, matHull));
  hullMesh.userData.aoOccluder = false;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // 2. Outer Keel Strip & Bow/Stern Brass Bang-Plates
  const keelPts = [];
  const keelRadii = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const zVal = -L.halfL * 0.96 + t * L.length * 0.92;
    const h = evalHull(zVal);
    keelPts.push([0, h.keelY - 0.008 * S, zVal]);
    keelRadii.push(0.017 * S);
  }
  const keelGeo = makeTaperedTube(keelPts, keelRadii, 22, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] });
  const keelMesh = markNamedPart(makeMesh('canoe_keel_strip', keelGeo, matTrimWood));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  for (const [endTag, sgn] of [['bow', 1], ['stern', -1]]) {
    const hTip = evalHull(sgn * L.halfL);
    const hNear = evalHull(sgn * L.halfL * 0.93);
    const stemPts = [
      [0, hNear.keelY - 0.006 * S, sgn * L.halfL * 0.93],
      [0, hTip.keelY + 0.02 * S, sgn * L.halfL * 0.995],
      [0, (hTip.keelY + hTip.gunwaleY) * 0.54, sgn * (L.halfL + 0.014 * S)],
      [0, hTip.gunwaleY + 0.016 * S, sgn * (L.halfL + 0.004 * S)]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.016 * S, 0.018 * S, 0.017 * S, 0.014 * S], 10, 6, {
      profile: 'd_trim', aspect: 0.75, normalHint: [0, 0, sgn]
    });
    const stemMesh = markNamedPart(makeMesh(`stem_bang_plate_${endTag}`, stemGeo, matBrass));
    animGroup.add(stemMesh);
    stemGeo.dispose();
  }

  // 3. Continuous Port & Starboard Gunwale Trim Rails
  const rGunwale = 0.022 * S;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gunPts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const zVal = -L.halfL * 0.995 + t * L.length * 0.99;
      const h = evalHull(zVal);
      gunPts.push([sx * (h.w * 0.94), h.gunwaleY + 0.006 * S, zVal]);
    }
    const gunGeo = makeTaperedTube(gunPts, rGunwale, 22, 8, { profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0] });
    const gunMesh = markNamedPart(makeMesh(`canoe_gunwale_${sideTag}`, gunGeo, matTrimWood));
    animGroup.add(gunMesh);
    gunGeo.dispose();
  }

  // 4. Bow & Stern Breasthook Deck Caps, Grab Handles & Brass Mooring Rings
  const rRing = 0.026 * S;
  for (const [endTag, sgn] of [['bow', 1], ['stern', -1]]) {
    const zInner = sgn * L.halfL * 0.78;
    const zOuter = sgn * L.halfL * 0.985;
    const hIn = evalHull(zInner);
    const hMid = evalHull((zInner + zOuter) * 0.5);
    const deckLen = Math.abs(zOuter - zInner);
    const deckPts = [
      [-hIn.w * 0.92, 0],
      [hIn.w * 0.92, 0],
      [hMid.w * 0.72, sgn * deckLen * 0.55],
      [0.022 * S, sgn * deckLen],
      [-0.022 * S, sgn * deckLen],
      [-hMid.w * 0.72, sgn * deckLen * 0.55]
    ];
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, 0.026 * S, 0.006 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const deckMesh = markNamedPart(makeMesh(`deck_cap_${endTag}`, deckGeo, matTrimWood));
    deckMesh.position.set(0, hMid.gunwaleY - 0.006 * S, zInner);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const zHandle = sgn * L.halfL * 0.73;
    const hHandle = evalHull(zHandle);
    const handleMesh = makeStrutBetween(
      `carry_handle_${endTag}`,
      [-hHandle.w * 0.88, hHandle.gunwaleY - 0.032 * S, zHandle],
      [hHandle.w * 0.88, hHandle.gunwaleY - 0.032 * S, zHandle],
      0.015 * S,
      matTrimWood,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(handleMesh);

    const ringGeo = new THREE.TorusGeometry(rRing, 0.006 * S, 8, 14);
    const ringMesh = makeMesh(`mooring_ring_${endTag}`, ringGeo, matBrass);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, hMid.gunwaleY + 0.014 * S, sgn * L.halfL * 0.91);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // 5. Steam-Bent Interior Ash Ribs (7 Curved Frames)
  const ribCount = 7;
  const rRib = 0.012 * S;
  for (let i = 0; i < ribCount; i++) {
    const u = ribCount > 1 ? i / (ribCount - 1) : 0.5;
    const zRib = (-0.64 + u * 1.28) * L.halfL;
    const h = evalHull(zRib);
    const hIn = Math.max(0.04 * S, h.gunwaleY - h.innerFloorY);
    const ribPts = [
      [-h.iw * 0.94, h.gunwaleY - 0.016 * S, zRib],
      [-h.iw * 0.95, h.innerFloorY + hIn * 0.52, zRib],
      [-h.iw * 0.68, h.innerFloorY + hIn * 0.13, zRib],
      [0, h.innerFloorY + 0.006 * S, zRib],
      [h.iw * 0.68, h.innerFloorY + hIn * 0.13, zRib],
      [h.iw * 0.95, h.innerFloorY + hIn * 0.52, zRib],
      [h.iw * 0.94, h.gunwaleY - 0.016 * S, zRib]
    ];
    const ribGeo = makeTaperedTube(ribPts, rRib, 12, 6, { profile: 'rect', aspect: 0.55, normalHint: [0, 0, 1] });
    const ribMesh = makeMesh(`hull_rib_${i + 1}`, ribGeo, matRibWood);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 6. Slatted Wooden Floorboards (Duckboards) + Cross Cleats
  const floorLen = L.length * 0.44;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, floorLen, 0.004 * S, 1, 2.4));
  for (const [sTag, sx] of [['l', 0.115 * S], ['c', 0], ['r', -0.115 * S]]) {
    const slat = makeMesh(`floor_slat_${sTag}`, slatGeo, matRibWood);
    slat.position.set(sx, L.floorTopY - 0.009 * S, 0);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const cleatGeo = makeRoundedBox(0.32 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  for (const [cIdx, cz] of [[1, -floorLen * 0.34], [2, floorLen * 0.34]]) {
    const cleat = makeMesh(`floor_cleat_${cIdx}`, cleatGeo, matTrimWood);
    cleat.position.set(0, L.floorTopY - 0.022 * S, cz);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // 7. Bow & Stern Woven Cane Bench Seats + Hanger Bolts
  const seatPositions = {};
  for (const [seatTag, zSeat] of [['bow', L.bowSeatZ], ['stern', L.sternSeatZ]]) {
    const h = evalHull(zSeat);
    const seatW = h.iw * 1.88;
    const seatD = 0.25 * S;
    const seatY = h.gunwaleY - 0.072 * S;
    seatPositions[seatTag] = seatY;

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(seatW, 0.028 * S, seatD, 0.006 * S, 1, 2.5));
    const frameMesh = markNamedPart(makeMesh(`seat_frame_${seatTag}`, frameGeo, matTrimWood));
    frameMesh.position.set(0, seatY, zSeat);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const caneGeo = makeRoundedBox(seatW - 0.075 * S, 0.012 * S, seatD - 0.068 * S, 0.003 * S, 1, 2.2);
    const caneMesh = makeMesh(`seat_cane_${seatTag}`, caneGeo, matCane);
    caneMesh.position.set(0, seatY + 0.011 * S, zSeat);
    animGroup.add(caneMesh);
    caneGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bx = sx * (seatW * 0.45);
        const bz = zSeat + sz * (seatD * 0.34);
        makeStrutBetween(
          `seat_bolt_${seatTag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [bx, seatY + 0.008 * S, bz],
          [bx, h.gunwaleY - 0.002 * S, bz],
          0.006 * S,
          matBrass,
          { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  // 8. Center Contoured Portage Yoke
  const hMid = evalHull(0);
  const yokeW = hMid.iw * 1.98;
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, 0.032 * S, 0.095 * S, 0.008 * S, 2, 2.4));
  const yokeMesh = markNamedPart(makeMesh('center_portage_yoke', yokeGeo, matTrimWood));
  yokeMesh.position.set(0, L.yokeY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const yokeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.038 * S, 0.104 * S, 0.006 * S, 1, 2.8));
  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const brk = makeMesh(`yoke_bracket_${bTag}`, yokeBracketGeo, matBrass);
    brk.position.set(sx * (yokeW * 0.46), L.yokeY + 0.002 * S, 0);
    animGroup.add(brk);
  }
  yokeBracketGeo.dispose();

  // 9. Bow Brass Camp Lantern on Wrought-Iron Shepherd Bracket
  const zLanternBase = L.halfL * 0.85;
  const hLanternDeck = evalHull(zLanternBase);
  const bracketPts = [
    [0, hLanternDeck.gunwaleY - 0.006 * S, zLanternBase],
    [0, hLanternDeck.gunwaleY + 0.16 * S, zLanternBase + 0.02 * S],
    [0, hLanternDeck.gunwaleY + 0.28 * S, zLanternBase + 0.08 * S],
    [0, hLanternDeck.gunwaleY + 0.25 * S, zLanternBase + 0.15 * S]
  ];
  const bracketGeo = makeTaperedTube(bracketPts, 0.011 * S, 12, 8, { profile: 'round' });
  const bracketMesh = markNamedPart(makeMesh('bow_lantern_bracket', bracketGeo, matIron));
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const lx = 0;
  const lz = zLanternBase + 0.15 * S;
  const lyTop = hLanternDeck.gunwaleY + 0.242 * S;
  const rLantern = 0.052 * S;
  const lanternBodyH = 0.115 * S;
  const lyBot = lyTop - lanternBodyH - 0.042 * S;

  const capGeo = makeLatheProfile([
    [0, 0.044 * S],
    [0.016 * S, 0.040 * S],
    [0.022 * S, 0.026 * S],
    [rLantern * 1.16, 0.006 * S],
    [rLantern * 1.16, 0],
    [0, 0]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('bow_lantern_cap', capGeo, matBrass));
  lanternCap.position.set(lx, lyTop - 0.040 * S, lz);
  animGroup.add(lanternCap);
  capGeo.dispose();

  const baseLanternGeo = makeLatheProfile([
    [0, 0.036 * S],
    [rLantern * 1.12, 0.036 * S],
    [rLantern * 1.18, 0.014 * S],
    [rLantern * 1.02, 0],
    [0, 0]
  ], 12);
  const lanternBase = makeMesh('bow_lantern_base', baseLanternGeo, matBrass);
  lanternBase.position.set(lx, lyBot - 0.032 * S, lz);
  animGroup.add(lanternBase);
  baseLanternGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, lanternBodyH],
    [rLantern * 0.86, lanternBodyH],
    [rLantern * 0.98, lanternBodyH * 0.52],
    [rLantern * 0.84, 0],
    [0, 0]
  ], 12);
  const lanternGlass = makeMesh('bow_lantern_glass', glassGeo, matGlass, false);
  lanternGlass.position.set(lx, lyBot, lz);
  animGroup.add(lanternGlass);
  glassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0.052 * S],
    [0.015 * S, 0.030 * S],
    [0.020 * S, 0.014 * S],
    [0.012 * S, 0],
    [0, 0]
  ], 10);
  const lanternFlame = markNamedPart(makeMesh('bow_lantern_flame', flameGeo, matFlame, false));
  lanternFlame.position.set(lx, lyBot + 0.022 * S, lz);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
    const cx = lx + Math.cos(ang) * rLantern * 1.06;
    const cz = lz + Math.sin(ang) * rLantern * 1.06;
    makeStrutBetween(
      `lantern_cage_post_${ci + 1}`,
      [cx, lyBot - 0.006 * S, cz],
      [cx, lyTop - 0.036 * S, cz],
      0.0045 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 10. Optional Twin Sculpted Wooden Paddles (Structure Knob)
  if (hasPaddles) {
    const buildPaddle = (prefix, pos, rot) => {
      const pGrp = new THREE.Group();
      pGrp.name = `${prefix}_group`;
      pGrp.position.set(pos[0], pos[1], pos[2]);
      pGrp.rotation.set(rot[0], rot[1], rot[2]);

      const shaftLen = 1.18 * S;
      const rShaft = 0.016 * S;
      const shaftGeo = makeTaperedTube(
        [[0, 0, -shaftLen * 0.5], [0, 0, shaftLen * 0.5]],
        [rShaft * 0.92, rShaft * 1.05],
        8, 8, { profile: 'round' }
      );
      const shaft = markNamedPart(makeMesh(`${prefix}_shaft`, shaftGeo, matRibWood));
      pGrp.add(shaft);
      shaftGeo.dispose();

      const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.032 * S, 0.009 * S, 1, 2.4));
      const grip = makeMesh(`${prefix}_grip`, gripGeo, matTrimWood);
      grip.position.set(0, 0, -shaftLen * 0.5 - 0.008 * S);
      pGrp.add(grip);
      gripGeo.dispose();

      const bladePts = [
        [-0.022 * S, 0],
        [0.022 * S, 0],
        [0.088 * S, 0.14 * S],
        [0.082 * S, 0.36 * S],
        [0.044 * S, 0.48 * S],
        [0, 0.50 * S],
        [-0.044 * S, 0.48 * S],
        [-0.082 * S, 0.36 * S],
        [-0.088 * S, 0.14 * S]
      ];
      const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.016 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
      }));
      const blade = markNamedPart(makeMesh(`${prefix}_blade`, bladeGeo, matHull));
      blade.position.set(0, -0.008 * S, shaftLen * 0.44);
      pGrp.add(blade);
      bladeGeo.dispose();

      animGroup.add(pGrp);
    };

    // Port paddle resting diagonally across center yoke and port gunwale
    buildPaddle('paddle_port', [L.halfBeam * 0.44, L.yokeY + 0.032 * S, 0.12 * L.halfL], [0.02, -0.18, 0.04]);
    // Starboard paddle stowed cleanly along starboard gunwale & stern seat
    buildPaddle('paddle_starboard', [-L.halfBeam * 0.54, L.yokeY - 0.055 * S, -0.14 * L.halfL], [-0.04, 0.08, -0.18]);
  }

  // 11. Optional Stowed Expedition Gear (Asymmetric Storytelling Structure Knob)
  if (hasExpeditionGear) {
    // Rolled Canvas Bedroll with Leather Straps & Brass Buckles
    const rBedroll = 0.095 * S;
    const rollLen = 0.46 * S;
    const rollX = -0.11 * S;
    const rollZ = -0.22 * L.halfL;
    const rollY = L.floorTopY + rBedroll - 0.008 * S;
    const rollTiltY = 0.14 + (rand() - 0.5) * 0.05;

    const rollGrp = new THREE.Group();
    rollGrp.name = 'expedition_bedroll_group';
    rollGrp.position.set(rollX, rollY, rollZ);
    rollGrp.rotation.y = rollTiltY;

    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [rBedroll * 0.92, -rollLen * 0.5],
      [rBedroll, -rollLen * 0.42],
      [rBedroll * 0.97, 0],
      [rBedroll, rollLen * 0.42],
      [rBedroll * 0.92, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 14);
    rollGeo.rotateX(Math.PI * 0.5);
    const rollMesh = markNamedPart(makeMesh('gear_bedroll', rollGeo, matCanvas));
    rollGrp.add(rollMesh);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(rBedroll + 0.005 * S, 0.009 * S, 8, 16);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.024 * S, 0.003 * S, 1, 2.8));
    for (const [sIdx, sz] of [[1, -rollLen * 0.28], [2, rollLen * 0.28]]) {
      const strap = makeMesh(`bedroll_strap_${sIdx}`, strapGeo, matLeather);
      strap.position.set(0, 0, sz);
      rollGrp.add(strap);

      const buckle = makeMesh(`bedroll_buckle_${sIdx}`, buckleGeo, matBrass);
      buckle.position.set(0, rBedroll + 0.008 * S, sz);
      rollGrp.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();
    animGroup.add(rollGrp);

    // Wooden Provision / Tackle Crate tucked beside bedroll
    const crateW = 0.24 * S;
    const crateH = 0.19 * S;
    const crateD = 0.30 * S;
    const crateX = 0.13 * S;
    const crateZ = -0.18 * L.halfL;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.010 * S, 1, 2.6));
    const crateMesh = markNamedPart(makeMesh('gear_provision_crate', crateGeo, matTrimWood));
    crateMesh.position.set(crateX, L.floorTopY + crateH * 0.5 - 0.006 * S, crateZ);
    crateMesh.rotation.y = -0.09 + (rand() - 0.5) * 0.05;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const crateBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.014 * S, 0.024 * S, crateD + 0.014 * S, 0.004 * S, 1, 2.8));
    for (const [bIdx, by] of [[1, -crateH * 0.32], [2, crateH * 0.32]]) {
      const band = makeMesh(`crate_band_${bIdx}`, crateBandGeo, matIron);
      band.position.set(crateX, L.floorTopY + crateH * 0.5 - 0.006 * S + by, crateZ);
      band.rotation.y = crateMesh.rotation.y;
      animGroup.add(band);
    }
    crateBandGeo.dispose();

    // Coiled Hemp Mooring Rope on Forward Floorboards
    const rRope = 0.015 * S;
    const ropeX = 0.07 * S;
    const ropeZ = 0.24 * L.halfL;
    for (let ri = 0; ri < 3; ri++) {
      const coilGeo = new THREE.TorusGeometry((0.098 - ri * 0.012) * S, rRope, 8, 16);
      const coil = makeMesh(`gear_rope_coil_${ri + 1}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(ropeX, L.floorTopY + rRope * (0.85 + ri * 1.65), ropeZ);
      if (ri === 0) markNamedPart(coil);
      animGroup.add(coil);
      coilGeo.dispose();
    }
  }

  // 12. Painted Hull Heritage Emblem Decals (Port & Starboard Midship)
  const matHullBadge = makeCanvasDecal('mat_canoe_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(14, 18, w - 28, h - 36);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 24, w - 40, h - 48);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RIVER CRAFT', w * 0.5, h * 0.5, w - 72);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.14 });

  for (const [sideTag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`canoe_side_badge_${sideTag}`, hullMesh, matHullBadge, [0.42 * S, 0.105 * S], {
      face,
      offsetUV: [0, 0.04 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 13. Standard Sockets & Analytical Collider
  addSocket('seat_bow', animGroup, [0, seatPositions.bow + 0.02 * S, L.bowSeatZ], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('seat_stern', animGroup, [0, seatPositions.stern + 0.02 * S, L.sternSeatZ], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.01 * S, 0.10 * L.halfL], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.yokeY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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