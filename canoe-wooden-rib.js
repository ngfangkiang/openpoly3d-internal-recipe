// Asset: canoe_wooden_rib | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted hollow wooden ribbed canoe with bentwood cedar ribs, woven cane seats, portage yoke, and optional camp gear.
export const meta = {
  id: 'canoe_wooden_rib',
  name: 'Wooden Ribbed Canoe',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'watercraft_prop', 'camp_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'canoe', 'boat', 'wooden', 'ribbed', 'river', 'lake', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Bow woven cane seat for a forward paddler or small camp prop',
    seat_point_2: 'Stern woven cane seat for a rear paddler or small camp prop',
    interior_socket: 'Midship ribbed floor bay for packs, lanterns, or fishing gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_classic',
      options: ['cedar_classic', 'birchbark_cream', 'forest_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullLength: {
      type: 'number',
      group: 'proportion',
      default: 3.80,
      min: 3.00,
      max: 4.40,
      step: 0.20
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 11,
      min: 7,
      max: 15,
      step: 2
    },
    hasCampGear: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cedar Canoe',
      values: { colorway: 'cedar_classic', accentColor: '', hullLength: 3.80, ribCount: 11, hasCampGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Solo',
      values: { colorway: 'birchbark_cream', accentColor: '', hullLength: 3.00, ribCount: 7, hasCampGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Expedition Canoe',
      values: { colorway: 'forest_expedition', accentColor: '', hullLength: 4.40, ribCount: 15, hasCampGear: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern-Lit Dusk Canoe',
      values: { colorway: 'cedar_classic', accentColor: '#FF9E2C', hullLength: 3.80, ribCount: 13, hasCampGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unladen Birchbark Hull',
      values: { colorway: 'birchbark_cream', accentColor: '#C93B4B', hullLength: 3.60, ribCount: 9, hasCampGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_canoe_paddle',
    'camp_brass_lantern',
    'river_wooden_dock',
    'waterproof_camp_drypack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_classic', 'birchbark_cream', 'forest_expedition'], 'cedar_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullLength = clamp(options.hullLength, 3.00, 4.40, 3.80);
  const ribCount = clampInt(options.ribCount, 7, 15, 11);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullLength, ribCount, hasCampGear, nightMode, scale: scaleVal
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
    cedar_classic:     { hull: '#9C6238', rib: '#C68B53', trim: '#5C371C', cane: '#CCA668', pack: '#3B6E4C', leather: '#5A3A22', brass: '#D4A24C', stripe: '#C93B4B', flame: '#FF9E2C' },
    birchbark_cream:   { hull: '#D8C39E', rib: '#A87446', trim: '#634024', cane: '#BFA06B', pack: '#8C3B3B', leather: '#4F331E', brass: '#CFA049', stripe: '#2F5E4E', flame: '#FFB347' },
    forest_expedition: { hull: '#355E44', rib: '#BA834E', trim: '#54351E', cane: '#C9A46A', pack: '#B87333', leather: '#4D321D', brass: '#D8A952', stripe: '#E2C285', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_classic;
  const flameHex = resolveHex(accentColor, pal.flame);
  const stripeHex = resolveHex(accentColor, pal.stripe);

  const S = scaleVal;
  const halfL = hullLength * 0.5 * S;
  const halfBeam = 0.43 * S;
  const stemHalfW = 0.020 * S;
  const wallT = 0.022 * S;
  const keelThick = 0.024 * S;
  const midDepth = 0.36 * S;
  const sheerRise = 0.145 * S;
  const rocker = 0.055 * S;
  const rGunwale = 0.017 * S;
  const rKeel = 0.016 * S;
  const rRib = 0.016 * S;
  const seatDrop = 0.088 * S;
  const uSeatBow = 0.46;
  const uSeatStern = -0.46;

  const L = strictLayout({
    S, halfL, halfBeam, stemHalfW, wallT, keelThick, midDepth, sheerRise, rocker,
    rGunwale, rKeel, rRib, seatDrop, uSeatBow, uSeatStern, ribCount, hasCampGear
  });

  const matHull = makeMat('mat_canoe_hull', 'wood_natural', {
    color: pal.hull, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matRib = makeMat('mat_canoe_rib', 'wood_natural', {
    color: pal.rib, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_canoe_trim', 'wood_natural', {
    color: pal.trim, roughness: 0.70, metalness: 0.03
  });
  const matCane = makeMat('mat_canoe_cane', 'secondary_trim', {
    color: pal.cane, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matPack = makeMat('mat_canoe_pack', 'cloth_accent', {
    color: pal.pack, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_canoe_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matStripe = makeMat('mat_canoe_stripe', 'primary_surface', {
    color: stripeHex, roughness: 0.50, metalness: 0.04
  });
  const matBrass = makeMat('mat_canoe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.06,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
    const fHex = rHex(applied.accentColor, p.flame);
    const sHex = rHex(applied.accentColor, p.stripe);
    if (matByName.mat_canoe_hull) matByName.mat_canoe_hull.color.set(p.hull);
    if (matByName.mat_canoe_rib) matByName.mat_canoe_rib.color.set(p.rib);
    if (matByName.mat_canoe_trim) matByName.mat_canoe_trim.color.set(p.trim);
    if (matByName.mat_canoe_cane) matByName.mat_canoe_cane.color.set(p.cane);
    if (matByName.mat_canoe_pack) matByName.mat_canoe_pack.color.set(p.pack);
    if (matByName.mat_canoe_leather) matByName.mat_canoe_leather.color.set(p.leather);
    if (matByName.mat_canoe_stripe) matByName.mat_canoe_stripe.color.set(sHex);
    if (matByName.mat_canoe_brass) matByName.mat_canoe_brass.color.set(p.brass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
    }
  });

  function evalHull(u) {
    const au = Math.min(1, Math.abs(u));
    const wCurve = Math.pow(Math.max(0, 1 - au * au), 0.62);
    const hw = L.stemHalfW + (L.halfBeam - L.stemHalfW) * wCurve;
    const ky = L.keelThick + L.rocker * Math.pow(au, 3.4);
    const gy = ky + L.midDepth + L.sheerRise * Math.pow(au, 2.35);
    const innerPinch = Math.max(0.004 * L.S, hw - L.wallT);
    const kyIn = ky + L.wallT * (1.0 + 1.6 * Math.pow(au, 6.0));
    const z = u * L.halfL;
    return { u, z, hw, hwIn: innerPinch, ky, kyIn, gy };
  }

  function makeHullProfile(u) {
    const h = evalHull(u);
    const pts = [];
    const steps = 5;
    pts.push([0, h.ky]);
    for (let i = 1; i <= steps; i++) {
      const a = (i / steps) * (Math.PI * 0.5);
      const sx = Math.sin(a);
      const cy = Math.pow(1 - Math.cos(a), 1.12);
      pts.push([h.hw * sx, h.ky + (h.gy - h.ky) * cy]);
    }
    const gyInner = h.gy - 0.002 * L.S;
    const hInSpan = Math.max(0.015 * L.S, gyInner - h.kyIn);
    for (let i = steps; i >= 1; i--) {
      const a = (i / steps) * (Math.PI * 0.5);
      const sx = Math.sin(a);
      const cy = Math.pow(1 - Math.cos(a), 1.12);
      pts.push([h.hwIn * sx, h.kyIn + hInSpan * cy]);
    }
    pts.push([0, h.kyIn]);
    for (let i = 1; i <= steps; i++) {
      const a = (i / steps) * (Math.PI * 0.5);
      const sx = Math.sin(a);
      const cy = Math.pow(1 - Math.cos(a), 1.12);
      pts.push([-h.hwIn * sx, h.kyIn + hInSpan * cy]);
    }
    for (let i = steps; i >= 1; i--) {
      const a = (i / steps) * (Math.PI * 0.5);
      const sx = Math.sin(a);
      const cy = Math.pow(1 - Math.cos(a), 1.12);
      pts.push([-h.hw * sx, h.ky + (h.gy - h.ky) * cy]);
    }
    return pts;
  }

  const uSamples = [-0.99, -0.94, -0.84, -0.68, -0.48, -0.24, 0, 0.24, 0.48, 0.68, 0.84, 0.94, 0.99];
  const hullPath = uSamples.map((u) => [0, 0, u * L.halfL]);
  const hullStations = uSamples.map((u, idx) => ({
    t: idx / (uSamples.length - 1),
    profile: makeHullProfile(u),
    scaleX: 1,
    scaleY: 1
  }));
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 32,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('canoe_hull', hullGeo, matHull));
  hullMesh.userData.aoOccluder = false;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const keelPts = [];
  for (let i = 0; i <= 14; i++) {
    const u = -0.985 + (i / 14) * 1.97;
    const h = evalHull(u);
    keelPts.push([0, h.ky - 0.005 * L.S, h.z]);
  }
  const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, L.rKeel, 22, 6, {
    profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
  }));
  const keelMesh = markNamedPart(makeMesh('canoe_keel', keelGeo, matTrim));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const gunwalePts = [];
    for (let i = 0; i <= 16; i++) {
      const u = -0.985 + (i / 16) * 1.97;
      const h = evalHull(u);
      gunwalePts.push([sx * (h.hw - L.wallT * 0.35), h.gy + 0.004 * L.S, h.z]);
    }
    const gGeo = bakeConvexEdgeHighlight(makeTaperedTube(gunwalePts, L.rGunwale, 26, 6, {
      profile: 'rect', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true
    }));
    const gMesh = markNamedPart(makeMesh(`canoe_gunwale_${side}`, gGeo, matTrim));
    animGroup.add(gMesh);
    gGeo.dispose();
  }

  for (let ri = 0; ri < L.ribCount; ri++) {
    const frac = L.ribCount > 1 ? ri / (L.ribCount - 1) : 0.5;
    const u = -0.76 + frac * 1.52;
    const h = evalHull(u);
    const ribPts = [];
    const ribSeg = 10;
    const hSpan = Math.max(0.04 * L.S, h.gy - 0.014 * L.S - h.kyIn);
    for (let k = 0; k <= ribSeg; k++) {
      const s = -1 + (k / ribSeg) * 2;
      const a = Math.abs(s) * (Math.PI * 0.5);
      const sx = Math.sign(s) * Math.sin(a);
      const cy = Math.pow(1 - Math.cos(a), 1.12);
      const rx = (h.hwIn + 0.002 * L.S) * sx;
      const ry = h.kyIn + 0.004 * L.S + hSpan * cy;
      ribPts.push([rx, ry, h.z]);
    }
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, L.rRib, 14, 6, {
      profile: 'rect', aspect: 0.38, normalHint: [0, 0, 1], capEnds: true
    }));
    const ribMesh = makeMesh(`canoe_rib_${ri + 1}`, ribGeo, matRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  for (const [sIdx, xFrac] of [[1, -0.26], [2, 0], [3, 0.26]]) {
    const slatPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = -0.54 + (i / 8) * 1.08;
      const h = evalHull(u);
      const xPos = xFrac * h.hwIn;
      const yLift = (xFrac * xFrac) * 0.06 * L.S;
      slatPts.push([xPos, h.kyIn + L.rRib * 0.65 + yLift, h.z]);
    }
    const slatGeo = makeTaperedTube(slatPts, 0.022 * L.S, 12, 6, {
      profile: 'rect', aspect: 0.24, normalHint: [0, 1, 0], capEnds: true
    });
    const slat = makeMesh(`canoe_floor_slat_${sIdx}`, slatGeo, matTrim);
    animGroup.add(slat);
    slatGeo.dispose();
  }

  let deckBowMesh = null;
  for (const [tag, u0, u1] of [['bow', 0.77, 0.96], ['stern', -0.96, -0.77]]) {
    const uList = [u0, (u0 + u1) * 0.5, u1];
    const dPath = uList.map((u) => [0, 0, u * L.halfL]);
    const dStations = uList.map((u, idx) => {
      const h = evalHull(u);
      const w = Math.max(0.012 * L.S, h.hwIn + 0.004 * L.S);
      const yTop = h.gy - 0.008 * L.S;
      const yBot = yTop - 0.022 * L.S;
      return {
        t: idx / (uList.length - 1),
        profile: [[-w, yBot], [w, yBot], [w, yTop], [-w, yTop]],
        scaleX: 1,
        scaleY: 1
      };
    });
    const deckGeo = bakeConvexEdgeHighlight(makeLoftSurface(dPath, dStations, {
      tubularSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    const deckMesh = markNamedPart(makeMesh(`canoe_deck_${tag}`, deckGeo, matTrim));
    animGroup.add(deckMesh);
    deckGeo.dispose();
    if (tag === 'bow') deckBowMesh = deckMesh;

    const uTip = tag === 'bow' ? 0.992 : -0.992;
    const hTip = evalHull(uTip);
    const hLow = evalHull(tag === 'bow' ? 0.91 : -0.91);
    const stemPts = [
      [0, hLow.ky - 0.006 * L.S, hLow.z],
      [0, (hLow.ky + hTip.gy) * 0.48, hTip.z + (tag === 'bow' ? 0.010 : -0.010) * L.S],
      [0, hTip.gy + 0.010 * L.S, hTip.z]
    ];
    const stemGeo = bakeConvexEdgeHighlight(makeTaperedTube(stemPts, 0.013 * L.S, 10, 6, {
      profile: 'rect', aspect: 0.65, normalHint: [0, 0, 1], capEnds: true
    }));
    const stemBand = markNamedPart(makeMesh(`canoe_stem_band_${tag}`, stemGeo, matBrass));
    animGroup.add(stemBand);
    stemGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.026 * L.S, 0.006 * L.S, 8, 14);
    const ring = makeMesh(`canoe_mooring_ring_${tag}`, ringGeo, matBrass);
    ring.position.set(0, hTip.gy - 0.042 * L.S, hTip.z + (tag === 'bow' ? 0.018 : -0.018) * L.S);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);
    ringGeo.dispose();
  }

  const rivetGeo = new THREE.SphereGeometry(0.008 * L.S, 8, 6);
  for (const [tag, uR] of [['bow', 0.82], ['stern', -0.82]]) {
    const h = evalHull(uR);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`canoe_deck_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * (h.hwIn - 0.014 * L.S), h.gy - 0.004 * L.S, h.z);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  for (const [seatTag, uSeat] of [['bow', L.uSeatBow], ['stern', L.uSeatStern]]) {
    const h = evalHull(uSeat);
    const seatW = h.hwIn * 1.94;
    const seatD = 0.24 * L.S;
    const seatH = 0.024 * L.S;
    const seatY = h.gy - L.seatDrop;

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(seatW, seatH, seatD, 0.007 * L.S, 1, 2.8));
    const frameMesh = markNamedPart(makeMesh(`canoe_seat_${seatTag}_frame`, frameGeo, matTrim));
    frameMesh.position.set(0, seatY, h.z);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const caneGeo = makeRoundedBox(seatW - 0.072 * L.S, seatH + 0.006 * L.S, seatD - 0.068 * L.S, 0.006 * L.S, 1, 2.6);
    const caneMesh = makeMesh(`canoe_seat_${seatTag}_cane`, caneGeo, matCane);
    caneMesh.position.set(0, seatY + 0.002 * L.S, h.z);
    animGroup.add(caneMesh);
    caneGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `canoe_seat_${seatTag}_hanger_${sx > 0 ? 'l' : 'r'}`,
        [sx * (seatW * 0.44), seatY, h.z],
        [sx * (h.hw - L.wallT * 0.35), h.gy - 0.006 * L.S, h.z],
        0.011 * L.S, matTrim, { embed: 0.010 * L.S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const hMid = evalHull(0);
  const yokeY = hMid.gy - 0.022 * L.S;
  const yokePts = [];
  const yokeRadii = [];
  for (let i = 0; i <= 10; i++) {
    const t = -1 + (i / 10) * 2;
    const x = t * (hMid.hwIn + 0.006 * L.S);
    const neckDip = Math.exp(-t * t * 14.0) * 0.028 * L.S;
    const zCurve = -neckDip;
    yokePts.push([x, yokeY, zCurve]);
    const r = (0.024 + 0.012 * Math.exp(-Math.pow(Math.abs(t) - 0.35, 2) * 12.0)) * L.S;
    yokeRadii.push(r);
  }
  const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(yokePts, yokeRadii, 16, 6, {
    profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
  }));
  const yokeMesh = markNamedPart(makeMesh('canoe_portage_yoke', yokeGeo, matTrim));
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * L.S, 0.009 * L.S, 0.010 * L.S, 8);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`canoe_yoke_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(sx * (hMid.hw - L.wallT * 0.35), hMid.gy + 0.014 * L.S, 0);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  if (deckBowMesh) {
    const matCrest = makeCanvasDecal('mat_canoe_bow_crest', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B4A37';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.18);
      ctx2d.lineTo(w * 0.66, h * 0.56);
      ctx2d.lineTo(w * 0.34, h * 0.56);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CAMP', w * 0.5, h * 0.80, w * 0.64);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('canoe_bow_emblem', deckBowMesh, matCrest, [0.115 * L.S, 0.115 * L.S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0, 0.025 * L.S],
      surfaceOffset: 0.0045 * L.S,
      parent: animGroup
    });
  }

  if (L.hasCampGear) {
    const buildPaddle = (tag, posXYZ, rotXYZ) => {
      const pGroup = new THREE.Group();
      pGroup.name = `canoe_paddle_${tag}`;
      const shaftLen = 0.86 * L.S;
      const bladeLen = 0.48 * L.S;
      const rShaft = 0.014 * L.S;

      const shaftGeo = makeTaperedTube(
        [[0, 0, -shaftLen * 0.5], [0, 0, shaftLen * 0.5]],
        [rShaft * 0.95, rShaft], 8, 8, { capEnds: true }
      );
      pGroup.add(makeMesh(`paddle_${tag}_shaft`, shaftGeo, matRib));
      shaftGeo.dispose();

      const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * L.S, 0.026 * L.S, 0.032 * L.S, 0.009 * L.S, 1, 2.4));
      const grip = makeMesh(`paddle_${tag}_grip`, gripGeo, matTrim);
      grip.position.set(0, 0, -shaftLen * 0.5 - 0.008 * L.S);
      pGroup.add(grip);
      gripGeo.dispose();

      const bPath = [
        [0, 0, shaftLen * 0.5 - 0.02 * L.S],
        [0, 0, shaftLen * 0.5 + bladeLen * 0.25],
        [0, 0, shaftLen * 0.5 + bladeLen * 0.72],
        [0, 0, shaftLen * 0.5 + bladeLen]
      ];
      const bStations = [
        { t: 0.0, profile: 'rect', scaleX: rShaft * 1.1, scaleY: rShaft * 0.9 },
        { t: 0.25, profile: 'rect', scaleX: 0.068 * L.S, scaleY: 0.009 * L.S },
        { t: 0.72, profile: 'rect', scaleX: 0.078 * L.S, scaleY: 0.008 * L.S },
        { t: 1.0, profile: 'rect', scaleX: 0.042 * L.S, scaleY: 0.006 * L.S }
      ];
      const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(bPath, bStations, {
        tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
      }));
      pGroup.add(makeMesh(`paddle_${tag}_blade`, bladeGeo, matTrim));
      bladeGeo.dispose();

      const bandGeo = makeRoundedBox(0.148 * L.S, 0.019 * L.S, 0.055 * L.S, 0.004 * L.S, 1, 2.6);
      const band = makeMesh(`paddle_${tag}_stripe`, bandGeo, matStripe);
      band.position.set(0, 0, shaftLen * 0.5 + bladeLen * 0.62);
      pGroup.add(band);
      bandGeo.dispose();

      pGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
      pGroup.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
      markNamedPart(pGroup);
      animGroup.add(pGroup);
    };

    const hSeatB = evalHull(L.uSeatBow);
    const paddleRestY = hSeatB.gy - L.seatDrop + 0.026 * L.S;
    buildPaddle('l', [0.15 * L.S, paddleRestY + 0.012 * L.S, 0.22 * L.S], [0.04, -0.07, 0.06]);
    buildPaddle('r', [-0.14 * L.S, hMid.kyIn + 0.055 * L.S, 0.16 * L.S], [0.02, 0.06, -0.04]);

    const packH = 0.22 * L.S;
    const packW = 0.38 * L.S;
    const packD = 0.26 * L.S;
    const packZ = -0.34 * L.S;
    const packX = 0.04 * L.S;
    const packY = hMid.kyIn + L.rRib * 0.72 + packH * 0.5;
    const packGeo = makeRoundedBox(packW, packH, packD, 0.055 * L.S, 2, 2.3);
    const packMesh = markNamedPart(makeMesh('canoe_camp_drypack', packGeo, matPack));
    packMesh.position.set(packX, packY, packZ);
    packMesh.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(packMesh);
    packGeo.dispose();

    const strapGeo = makeRoundedBox(0.036 * L.S, packH + 0.014 * L.S, packD + 0.014 * L.S, 0.010 * L.S, 1, 2.6);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * L.S, 0.022 * L.S, 0.036 * L.S, 0.005 * L.S, 1, 3.0));
    for (const [stIdx, sx] of [[1, -0.10], [2, 0.10]]) {
      const strap = makeMesh(`drypack_strap_${stIdx}`, strapGeo, matLeather);
      strap.position.set(packX + sx * L.S, packY, packZ);
      strap.rotation.y = packMesh.rotation.y;
      animGroup.add(strap);

      const bkl = makeMesh(`drypack_buckle_${stIdx}`, buckleGeo, matBrass);
      bkl.position.set(packX + sx * L.S, packY + packH * 0.5 + 0.006 * L.S, packZ);
      bkl.rotation.y = packMesh.rotation.y;
      animGroup.add(bkl);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    const hSternDeck = evalHull(-0.84);
    const ropeY = hSternDeck.gy - 0.004 * L.S;
    const ropePts = [];
    const rRope = 0.012 * L.S;
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const ang = t * Math.PI * 4.5;
      const rad = (0.035 + t * 0.052) * L.S;
      ropePts.push([Math.cos(ang) * rad, ropeY + rRope * (1.0 + 0.35 * Math.sin(t * Math.PI)), hSternDeck.z + Math.sin(ang) * rad]);
    }
    const ropeGeo = makeTaperedTube(ropePts, rRope, 26, 6, { capEnds: true });
    const ropeMesh = markNamedPart(makeMesh('canoe_mooring_rope', ropeGeo, matCane));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const hLantern = evalHull(0.86);
    const lBaseY = hLantern.gy - 0.008 * L.S;
    const lZ = hLantern.z;
    const lGroup = new THREE.Group();
    lGroup.name = 'canoe_bow_lantern';
    lGroup.position.set(0, lBaseY, lZ);

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * L.S, 0], [0.072 * L.S, 0.018 * L.S], [0.056 * L.S, 0.042 * L.S], [0, 0.042 * L.S]
    ], 14));
    lGroup.add(makeMesh('lantern_base', lBaseGeo, matBrass));
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0.040 * L.S], [0.048 * L.S, 0.042 * L.S], [0.056 * L.S, 0.105 * L.S], [0.046 * L.S, 0.165 * L.S], [0, 0.168 * L.S]
    ], 14);
    const lGlass = makeMesh('lantern_globe', lGlassGeo, matGlass, false);
    lGroup.add(lGlass);
    lGlassGeo.dispose();

    const lFlameGeo = makeLatheProfile([
      [0, 0.058 * L.S], [0.022 * L.S, 0.082 * L.S], [0.014 * L.S, 0.125 * L.S], [0, 0.145 * L.S]
    ], 10);
    lGroup.add(makeMesh('lantern_flame_core', lFlameGeo, matFlame, false));
    lFlameGeo.dispose();

    const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.162 * L.S], [0.068 * L.S, 0.164 * L.S], [0.058 * L.S, 0.184 * L.S], [0.028 * L.S, 0.212 * L.S], [0, 0.218 * L.S]
    ], 14));
    lGroup.add(makeMesh('lantern_cap', lCapGeo, matBrass));
    lCapGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const a = (ci / 3) * Math.PI * 2;
      const cx = Math.cos(a) * 0.060 * L.S;
      const cz = Math.sin(a) * 0.060 * L.S;
      makeStrutBetween(
        `lantern_cage_strut_${ci + 1}`,
        [cx, 0.036 * L.S, cz],
        [cx * 0.92, 0.172 * L.S, cz * 0.92],
        0.005 * L.S, matBrass, { embed: 0.008 * L.S, radialSeg: 6, parent: lGroup }
      );
    }

    const bailGeo = new THREE.TorusGeometry(0.024 * L.S, 0.005 * L.S, 6, 12);
    const bail = makeMesh('lantern_bail_ring', bailGeo, matBrass);
    bail.position.set(0, 0.232 * L.S, 0);
    lGroup.add(bail);
    bailGeo.dispose();

    markNamedPart(lGroup);
    animGroup.add(lGroup);
  }

  const hBowSeat = evalHull(L.uSeatBow);
  const hSternSeat = evalHull(L.uSeatStern);
  addSocket('seat_point_1', animGroup, [0, hBowSeat.gy - L.seatDrop + 0.016 * L.S, hBowSeat.z], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', animGroup, [0, hSternSeat.gy - L.seatDrop + 0.016 * L.S, hSternSeat.z], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, hMid.kyIn + 0.022 * L.S, 0.20 * L.S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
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