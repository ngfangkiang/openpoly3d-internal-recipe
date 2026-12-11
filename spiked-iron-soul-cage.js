// Asset: spiked_iron_soul_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic forged-iron soul cage with faceted runic plinth, curved iron ribs, hinged front bar gate, radial spikes, and levitating soul core.

export const meta = {
  id: 'spiked_iron_soul_cage',
  name: 'Spiked Iron Soul Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'arcane_containment', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'soul', 'iron', 'spikes', 'gothic', 'trap', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of iron cage interior for trapped soul orbs, relics, or status VFX',
    slot_1: 'Runic iron floor plate inside the cage for placing small offerings or pickups',
    top_stack: 'Crown apex above the forged bail ring for stacking small props or hanging chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'abyssal_bronze', 'blood_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasSoulCore: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownSpikes: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Iron Soul Cage',
      values: {
        colorway: 'crypt_iron',
        accentColor: '',
        cageHeight: 1.28,
        hasSoulCore: true,
        hasCrownSpikes: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Cell',
      values: {
        colorway: 'crypt_iron',
        accentColor: '',
        cageHeight: 0.95,
        hasSoulCore: false,
        hasCrownSpikes: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Abyssal Reliquary',
      values: {
        colorway: 'abyssal_bronze',
        accentColor: '',
        cageHeight: 1.65,
        hasSoulCore: true,
        hasCrownSpikes: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Awakened Blood-Forge Cage',
      values: {
        colorway: 'blood_forge',
        accentColor: '#00E5FF',
        cageHeight: 1.35,
        hasSoulCore: true,
        hasCrownSpikes: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Breached Spiked Cage',
      values: {
        colorway: 'abyssal_bronze',
        accentColor: '#FF3B6B',
        cageHeight: 1.15,
        hasSoulCore: false,
        hasCrownSpikes: true,
        openAmount: 0.8,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'iron_dungeon_shackles',
    'necromancer_soul_lantern',
    'runed_stone_pedestal',
    'spiked_iron_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'abyssal_bronze', 'blood_forge'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageHeight = clamp(options.cageHeight, 0.95, 1.65, 1.28);
  const hasSoulCore = options.hasSoulCore !== undefined ? Boolean(options.hasSoulCore) : true;
  const hasCrownSpikes = options.hasCrownSpikes !== undefined ? Boolean(options.hasCrownSpikes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cageHeight, hasSoulCore, hasCrownSpikes, openAmount, nightMode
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
    crypt_iron: {
      iron: '#38404A',
      ironDark: '#262C34',
      trim: '#A88952',
      stone: '#666E78',
      soul: '#00E5FF',
      halo: '#6EF2FF'
    },
    abyssal_bronze: {
      iron: '#3E3A36',
      ironDark: '#2A2623',
      trim: '#C99646',
      stone: '#5E626A',
      soul: '#38F29A',
      halo: '#88FFD0'
    },
    blood_forge: {
      iron: '#362D32',
      ironDark: '#231C20',
      trim: '#C4684B',
      stone: '#58535B',
      soul: '#FF3B6B',
      halo: '#FF8AA8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const soulHex = resolveHex(accentColor, pal.soul);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = cageHeight / 1.28;
  const plinthH = 0.14 * S;
  const floorPanH = 0.032 * S;
  const floorTopY = plinthH + floorPanH;
  const cageInnerH = 0.82 * S;
  const crownBaseY = floorTopY + cageInnerH;
  const crownCapH = 0.14 * S;
  const crownTopY = crownBaseY + crownCapH + 0.14 * S;
  const rPlinth = 0.42 * S;
  const rBase = 0.33 * S;
  const rMid = 0.375 * S;
  const rTop = 0.255 * S;
  const rCore = 0.115 * S;
  const doorHalfAng = 0.62;
  const L = strictLayout({
    S,
    plinthH,
    floorPanH,
    floorTopY,
    cageInnerH,
    crownBaseY,
    crownCapH,
    crownTopY,
    rPlinth,
    rBase,
    rMid,
    rTop,
    rCore,
    doorHalfAng
  });

  const matIron = makeMat('mat_cage_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matIronDark = makeMat('mat_cage_iron_dark', 'metal_hardware', {
    color: pal.ironDark,
    roughness: 0.42,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_cage_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_cage_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matSoulCore = makeMat('mat_soul_core', 'emissive_core', {
    color: soulHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: soulHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: soulHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: soulHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSoulHalo = makeMat('mat_soul_halo', 'glass_clear', {
    color: haloHex,
    roughness: 0.10,
    metalness: 0.05,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 0.95 : 0.20,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matSealDecal = makeCanvasDecal('mat_cage_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = soulHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * w * 0.38;
      const py = cy + Math.sin(a) * h * 0.38;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = soulHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.15,
    emissive: soulHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: soulHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: soulHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matWardDecal = makeCanvasDecal('mat_cage_ward_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD IX', w * 0.5, h * 0.36, w - 36);
    ctx2d.strokeStyle = soulHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.68);
    ctx2d.lineTo(w * 0.5, h * 0.56);
    ctx2d.lineTo(w * 0.78, h * 0.68);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 192,
    height: 128,
    roughness: 0.36,
    metalness: 0.28,
    emissive: soulHex,
    emissiveIntensity: nightMode ? 0.75 : 0.10,
    dayEmissive: soulHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: soulHex,
    nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const sHex = rHex(applied.accentColor, p.soul);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_iron_dark) matByName.mat_cage_iron_dark.color.set(p.ironDark);
    if (matByName.mat_cage_trim) matByName.mat_cage_trim.color.set(p.trim);
    if (matByName.mat_cage_stone) matByName.mat_cage_stone.color.set(p.stone);
    if (matByName.mat_soul_core) {
      matByName.mat_soul_core.color.set(sHex);
      setDayEmissive(matByName.mat_soul_core, sHex, 0.35);
      setNightEmissive(matByName.mat_soul_core, sHex, 1.55);
    }
    if (matByName.mat_soul_halo) {
      matByName.mat_soul_halo.color.set(hHex);
      setDayEmissive(matByName.mat_soul_halo, hHex, 0.20);
      setNightEmissive(matByName.mat_soul_halo, hHex, 0.95);
    }
    if (matByName.mat_cage_seal_decal) {
      setDayEmissive(matByName.mat_cage_seal_decal, sHex, 0.22);
      setNightEmissive(matByName.mat_cage_seal_decal, sHex, 1.15);
    }
    if (matByName.mat_cage_ward_decal) {
      setDayEmissive(matByName.mat_cage_ward_decal, sHex, 0.10);
      setNightEmissive(matByName.mat_cage_ward_decal, sHex, 0.75);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.28],
    [L.rPlinth * 0.94, L.plinthH * 0.62],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('cage_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorPanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 1.06, 0],
    [L.rBase * 1.04, L.floorPanH * 0.72],
    [L.rBase * 0.96, L.floorPanH],
    [0, L.floorPanH]
  ], lodSeg(16, 12)));
  const floorPanMesh = markNamedPart(makeMesh('cage_floor_pan', floorPanGeo, matIronDark));
  floorPanMesh.position.set(0, L.plinthH - 0.004 * L.S, 0);
  animGroup.add(floorPanMesh);
  floorPanGeo.dispose();

  mountSurfaceDecal('cage_floor_binding_seal', floorPanMesh, matSealDecal, [L.rBase * 1.48, L.rBase * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  const evalCageRadius = (u) => {
    const bulge = Math.sin(u * Math.PI) * (L.rMid - L.rBase);
    const topTaper = Math.pow(u, 1.65) * (L.rTop - L.rBase);
    return L.rBase + bulge + topTaper;
  };

  const buildRingArc = (name, yVal, radiusVal, startAng, endAng, thick, mat, isClosed) => {
    const segs = isClosed ? lodSeg(24, 16) : lodSeg(18, 12);
    const pts = [];
    for (let i = 0; i <= (isClosed ? segs - 1 : segs); i++) {
      const t = i / segs;
      const a = startAng + t * (endAng - startAng);
      pts.push([Math.sin(a) * radiusVal, yVal, Math.cos(a) * radiusVal]);
    }
    const geo = bakeConvexEdgeHighlight(makeTaperedTube(pts, thick, {
      closed: isClosed,
      profile: 'rect',
      aspect: 1.55,
      normalHint: [0, 1, 0],
      tubularSeg: isClosed ? lodSeg(28, 18) : lodSeg(20, 14),
      radialSeg: 6
    }));
    const mesh = makeMesh(name, geo, mat);
    animGroup.add(mesh);
    geo.dispose();
    return mesh;
  };

  markNamedPart(buildRingArc('cage_ring_bot', L.floorTopY + 0.022 * L.S, L.rBase + 0.012 * L.S, 0, Math.PI * 2, 0.024 * L.S, matIron, true));
  markNamedPart(buildRingArc('cage_ring_mid', L.floorTopY + L.cageInnerH * 0.48, evalCageRadius(0.48) + 0.012 * L.S, L.doorHalfAng, Math.PI * 2 - L.doorHalfAng, 0.024 * L.S, matIron, false));
  markNamedPart(buildRingArc('cage_ring_top', L.crownBaseY - 0.015 * L.S, L.rTop + 0.014 * L.S, 0, Math.PI * 2, 0.026 * L.S, matIron, true));

  const ribCount = 7;
  const rivetGeo = new THREE.SphereGeometry(0.012 * L.S, 8, 6);
  for (let i = 0; i < ribCount; i++) {
    const t = i / (ribCount - 1);
    const ang = L.doorHalfAng + t * (Math.PI * 2 - 2 * L.doorHalfAng);
    const isJamb = i === 0 || i === ribCount - 1;
    const pts = [];
    const steps = 8;
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const rr = evalCageRadius(u);
      const yy = L.floorTopY - 0.014 * L.S + u * (L.cageInnerH + 0.032 * L.S);
      pts.push([Math.sin(ang) * rr, yy, Math.cos(ang) * rr]);
    }
    const rBar = (isJamb ? 0.022 : 0.016) * L.S;
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, rBar, {
      profile: 'rect',
      aspect: 1.25,
      tubularSeg: 12,
      radialSeg: 6
    }));
    const ribMesh = makeMesh(`cage_rib_${i + 1}`, ribGeo, isJamb ? matIron : matIronDark);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const rMidVal = evalCageRadius(0.48) + 0.024 * L.S;
    const rivet = makeMesh(`cage_rivet_mid_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.sin(ang) * rMidVal, L.floorTopY + L.cageInnerH * 0.48, Math.cos(ang) * rMidVal);
    animGroup.add(rivet);

    const rivetBot = makeMesh(`cage_rivet_bot_${i + 1}`, rivetGeo, matTrim);
    rivetBot.position.set(Math.sin(ang) * (L.rBase + 0.026 * L.S), L.floorTopY + 0.022 * L.S, Math.cos(ang) * (L.rBase + 0.026 * L.S));
    animGroup.add(rivetBot);
  }
  rivetGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rTop * 1.06, 0],
    [L.rTop * 0.96, L.crownCapH * 0.35],
    [L.rTop * 0.54, L.crownCapH * 0.78],
    [L.rTop * 0.24, L.crownCapH],
    [0, L.crownCapH]
  ], 8)));
  const crownMesh = markNamedPart(makeMesh('cage_crown_cap', crownGeo, matIron));
  crownMesh.position.set(0, L.crownBaseY - 0.012 * L.S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.062 * L.S, 0],
    [0.048 * L.S, 0.042 * L.S],
    [0.032 * L.S, 0.072 * L.S],
    [0, 0.078 * L.S]
  ], 8));
  const finialMesh = markNamedPart(makeMesh('cage_crown_finial', finialGeo, matTrim));
  finialMesh.position.set(0, L.crownBaseY + L.crownCapH - 0.018 * L.S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const bailRingGeo = new THREE.TorusGeometry(0.064 * L.S, 0.015 * L.S, 8, 16);
  const bailRing = markNamedPart(makeMesh('cage_hanging_bail', bailRingGeo, matIronDark));
  bailRing.position.set(0, L.crownBaseY + L.crownCapH + 0.088 * L.S, 0);
  animGroup.add(bailRing);
  bailRingGeo.dispose();

  const wardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * L.S, 0.145 * L.S, 0.022 * L.S, 0.008 * L.S, 1, 2.8));
  const wardPlate = markNamedPart(makeMesh('cage_back_ward_plate', wardPlateGeo, matIron));
  wardPlate.position.set(0, L.floorTopY + L.cageInnerH * 0.48, -(evalCageRadius(0.48) + 0.022 * L.S));
  animGroup.add(wardPlate);
  wardPlateGeo.dispose();

  mountSurfaceDecal('cage_back_ward_emblem', wardPlate, matWardDecal, [0.18 * L.S, 0.115 * L.S], {
    face: '-z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  const hingeAng = -L.doorHalfAng;
  const hingeX = Math.sin(hingeAng) * L.rBase;
  const hingeZ = Math.cos(hingeAng) * L.rBase;
  const doorBaseY = L.floorTopY + 0.045 * L.S;
  const doorH = L.cageInnerH - 0.085 * L.S;
  const doorW = Math.abs(hingeX) * 2;

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, doorBaseY + doorH * 0.5, hingeZ], {
    role: 'cage_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, 0.032 * L.S, 0.028 * L.S, 0.007 * L.S, 1, 2.8));
  for (const [rTag, ry] of [['top', doorH * 0.5 - 0.016 * L.S], ['mid', 0], ['bot', -doorH * 0.5 + 0.016 * L.S]]) {
    const rail = makeMesh(`cage_door_rail_${rTag}`, railGeo, matIron);
    rail.position.set(doorW * 0.5, ry, 0.014 * L.S);
    doorOffset.add(rail);
  }
  railGeo.dispose();

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * L.S, doorH, 0.028 * L.S, 0.007 * L.S, 1, 2.8));
  for (const [sTag, sx] of [['hinge', 0.014 * L.S], ['latch', doorW - 0.014 * L.S]]) {
    const stile = makeMesh(`cage_door_stile_${sTag}`, stileGeo, matIron);
    stile.position.set(sx, 0, 0.014 * L.S);
    doorOffset.add(stile);
  }
  stileGeo.dispose();

  for (let bi = 1; bi <= 2; bi++) {
    const bx = (bi / 3) * doorW;
    const barPts = [
      [bx, -doorH * 0.48, 0.014 * L.S],
      [bx, 0, 0.044 * L.S],
      [bx, doorH * 0.48, 0.014 * L.S]
    ];
    const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPts, 0.013 * L.S, {
      profile: 'rect',
      aspect: 1.2,
      tubularSeg: 10,
      radialSeg: 6
    }));
    const barMesh = makeMesh(`cage_door_bar_${bi}`, barGeo, matIronDark);
    doorOffset.add(barMesh);
    barGeo.dispose();
  }

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.020 * L.S, 0.020 * L.S, 0.056 * L.S, 8);
  for (const [hTag, hy] of [['top', doorH * 0.34], ['bot', -doorH * 0.34]]) {
    const knuckle = makeMesh(`cage_door_hinge_${hTag}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(0, hy, 0.006 * L.S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * L.S, 0.064 * L.S], [0.052 * L.S, 0.064 * L.S], [0.044 * L.S, -0.052 * L.S], [0, -0.084 * L.S], [-0.044 * L.S, -0.052 * L.S]],
    0.022 * L.S, 0.006 * L.S, { axis: 'z', cornerRadius: 0.007 * L.S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('cage_door_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(doorW - 0.032 * L.S, 0, 0.030 * L.S);
  doorOffset.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * L.S, 0)));
  const lockGem = markNamedPart(makeMesh('cage_door_lock_gem', lockGemGeo, matSoulCore, false));
  lockGem.position.set(doorW - 0.032 * L.S, 0.006 * L.S, 0.048 * L.S);
  doorOffset.add(lockGem);
  lockGemGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.032 * L.S, 0.008 * L.S, 8, 12);
  const pullRing = makeMesh('cage_door_pull_ring', pullRingGeo, matIronDark);
  pullRing.position.set(doorW - 0.032 * L.S, -0.058 * L.S, 0.042 * L.S);
  pullRing.rotation.x = 0.25;
  doorOffset.add(pullRing);
  pullRingGeo.dispose();

  if (hasCrownSpikes) {
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.026 * L.S, 0],
      [0.022 * L.S, 0.024 * L.S],
      [0.014 * L.S, 0.068 * L.S],
      [0.004 * L.S, 0.145 * L.S],
      [0, 0.165 * L.S]
    ], 6)));

    for (let si = 0; si < 8; si++) {
      const a = (si / 8) * Math.PI * 2 + Math.PI / 8;
      const spike = makeMesh(`cage_crown_spike_${si + 1}`, spikeGeo, matIron);
      const sr = L.rTop + 0.008 * L.S;
      spike.position.set(Math.sin(a) * sr, L.crownBaseY - 0.012 * L.S, Math.cos(a) * sr);
      spike.rotation.order = 'YXZ';
      spike.rotation.y = a;
      spike.rotation.x = 0.68 + (rand() - 0.5) * 0.08;
      animGroup.add(spike);
    }

    for (let bi = 1; bi < ribCount - 1; bi++) {
      const t = bi / (ribCount - 1);
      const a = L.doorHalfAng + t * (Math.PI * 2 - 2 * L.doorHalfAng);
      const spike = makeMesh(`cage_mid_spike_${bi}`, spikeGeo, matIronDark);
      const sr = evalCageRadius(0.48) + 0.010 * L.S;
      spike.position.set(Math.sin(a) * sr, L.floorTopY + L.cageInnerH * 0.48, Math.cos(a) * sr);
      spike.rotation.order = 'YXZ';
      spike.rotation.y = a;
      spike.rotation.x = 1.28 + (rand() - 0.5) * 0.08;
      animGroup.add(spike);
    }
    spikeGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.026 * L.S, 0.008 * L.S, 6, 12);
    const shackleAng = L.doorHalfAng + 0.36;
    const shackleR = evalCageRadius(0.48) + 0.032 * L.S;
    const sx0 = Math.sin(shackleAng) * shackleR;
    const sz0 = Math.cos(shackleAng) * shackleR;
    const sy0 = L.floorTopY + L.cageInnerH * 0.48;
    for (let li = 0; li < 4; li++) {
      const link = makeMesh(`cage_side_chain_${li + 1}`, linkGeo, matIronDark);
      link.position.set(sx0 + li * 0.006 * L.S, sy0 - li * 0.038 * L.S, sz0 + li * 0.004 * L.S);
      link.rotation.y = li % 2 === 0 ? shackleAng : shackleAng + Math.PI * 0.5;
      animGroup.add(link);
    }
    linkGeo.dispose();

    const cuffGeo = new THREE.TorusGeometry(0.044 * L.S, 0.012 * L.S, 8, 14);
    const cuff = markNamedPart(makeMesh('cage_side_shackle', cuffGeo, matTrim));
    cuff.position.set(sx0 + 0.022 * L.S, sy0 - 0.175 * L.S, sz0 + 0.014 * L.S);
    cuff.rotation.set(0.18, shackleAng, 0.35);
    animGroup.add(cuff);
    cuffGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.floorTopY + L.cageInnerH * 0.48, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.035 * L.S, bobHz: 0.85 }
  }));

  if (hasSoulCore) {
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const shellPair = makeVolumetricShellPair('soul_core_orb', coreGeo, matSoulCore, matSoulHalo, {
      coreScale: 0.72,
      gltfSafeOpaqueCore: true
    });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreGeo.dispose();

    for (let wi = 0; wi < 2; wi++) {
      const phase = wi * Math.PI;
      const wispPts = [];
      for (let k = 0; k <= 10; k++) {
        const u = k / 10;
        const a = phase + u * Math.PI * 1.65;
        const wr = L.rCore * (1.28 + 0.25 * Math.sin(u * Math.PI));
        const wy = (u - 0.5) * L.cageInnerH * 0.44;
        wispPts.push([Math.cos(a) * wr, wy, Math.sin(a) * wr]);
      }
      const wispGeo = makeTaperedTube(wispPts, [0.005 * L.S, 0.018 * L.S, 0.004 * L.S], {
        profile: 'ribbon',
        aspect: 1.6,
        vfxFadeEnds: true,
        tubularSeg: 16,
        radialSeg: 6
      });
      const wispMesh = makeMesh(`soul_wisp_${wi + 1}`, wispGeo, matSoulHalo, false);
      wispMesh.userData.allowFloat = true;
      corePivot.add(wispMesh);
      wispGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.floorTopY + L.cageInnerH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.floorTopY + 0.008 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cage_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_cage_door',
    type: 'box',
    parentNode: doorPivot,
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