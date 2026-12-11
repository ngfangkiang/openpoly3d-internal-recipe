// Asset: fine_mesh_strainer | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Culinary fine-mesh kitchen strainer with rolled rim, crossed wire ribs, resting pot hook,
// interchangeable artisan hardwood or twin-wire loop handle, and optional sifted contents.

export const meta = {
  id: 'fine_mesh_strainer',
  name: 'Fine Mesh Strainer',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'strainer', 'sieve', 'culinary', 'utensil', 'baking', 'food_pack', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup and grip center for culinary interaction',
    interior_socket: 'Inside strainer basket for sifted ingredients or garnish pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_patisserie', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.085,
      max: 0.135,
      step: 0.01
    },
    handleStyle: {
      type: 'select',
      group: 'structure',
      default: 'artisan_wood',
      options: ['artisan_wood', 'wire_loop']
    },
    hasSiftedContents: {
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
      label: 'Artisan Patisserie Strainer',
      values: {
        colorway: 'brushed_steel',
        accentColor: '',
        bowlRadius: 0.11,
        handleStyle: 'artisan_wood',
        hasSiftedContents: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Tea Infuser Sieve',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '',
        bowlRadius: 0.085,
        handleStyle: 'wire_loop',
        hasSiftedContents: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Copper Bouillon Sieve',
      values: {
        colorway: 'copper_patisserie',
        accentColor: '',
        bowlRadius: 0.135,
        handleStyle: 'artisan_wood',
        hasSiftedContents: true,
        nightMode: false,
        scale: 1.22
      }
    },
    night_or_state: {
      label: 'Luminous Baker Dusting Sieve',
      values: {
        colorway: 'copper_patisserie',
        accentColor: '#FF9E2C',
        bowlRadius: 0.115,
        handleStyle: 'artisan_wood',
        hasSiftedContents: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Wire Mesh Colander',
      values: {
        colorway: 'brushed_steel',
        accentColor: '#00E5FF',
        bowlRadius: 0.125,
        handleStyle: 'wire_loop',
        hasSiftedContents: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'stainless_mixing_bowl',
    'wooden_rolling_pin',
    'wire_balloon_whisk',
    'ceramic_measuring_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    makeCurvedPatch, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_patisserie', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.085, 0.135, 0.11);
  const handleStyle = pick(options.handleStyle, ['artisan_wood', 'wire_loop'], 'artisan_wood');
  const hasSiftedContents = options.hasSiftedContents !== undefined ? Boolean(options.hasSiftedContents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, handleStyle, hasSiftedContents, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C4CED8',
      mesh: '#9EAAB6',
      brass: '#D4A24C',
      wood: '#8E5B32',
      rubber: '#2F3640',
      powder: '#FFF6E5',
      berry: '#C93B4B',
      leaf: '#3B8C5A',
      accent: '#FF9E2C'
    },
    copper_patisserie: {
      metal: '#C97B53',
      mesh: '#B4886E',
      brass: '#E2B45A',
      wood: '#6E4226',
      rubber: '#3B2F2A',
      powder: '#FFF2DC',
      berry: '#B83248',
      leaf: '#458B54',
      accent: '#FF9E2C'
    },
    matte_obsidian: {
      metal: '#444C56',
      mesh: '#76818E',
      brass: '#C99A49',
      wood: '#5A3A22',
      rubber: '#242930',
      powder: '#F4F1EA',
      berry: '#D64550',
      leaf: '#3E8E5E',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rBowl = bowlRadius * S;
  const rBase = rBowl * 0.34;
  const bowlH = rBowl * 0.72;
  const wallT = 0.0055 * S;
  const rimH = 0.015 * S;
  const rWire = 0.0036 * S;
  const bowlZ = 0.068 * S;
  const yokeLen = 0.048 * S;
  const handleLen = 0.165 * S;
  const rHandle = 0.0145 * S;
  const hookExt = 0.036 * S;

  const L = strictLayout({
    S, rBowl, rBase, bowlH, wallT, rimH, rWire,
    bowlZ, yokeLen, handleLen, rHandle, hookExt,
    isArtisanWood: handleStyle === 'artisan_wood',
    hasSiftedContents
  });

  const matMetal = makeMat('mat_strainer_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matMesh = makeMat('mat_strainer_mesh', 'metal_hardware', {
    color: pal.mesh,
    roughness: 0.34,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microKind: 'woven_basket',
    normalScale: 1.35
  });
  const matBrass = makeMat('mat_strainer_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_strainer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_strainer_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matPowder = makeMat('mat_strainer_powder', 'organic_skin', {
    color: pal.powder,
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matBerry = makeMat('mat_strainer_berry', 'organic_skin', {
    color: pal.berry,
    roughness: 0.16,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_strainer_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.62,
    metalness: 0.02
  });
  const matAccent = makeMat('mat_strainer_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.30 : 0.10,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_strainer_metal) matByName.mat_strainer_metal.color.set(p.metal);
    if (matByName.mat_strainer_mesh) matByName.mat_strainer_mesh.color.set(p.mesh);
    if (matByName.mat_strainer_brass) matByName.mat_strainer_brass.color.set(p.brass);
    if (matByName.mat_strainer_wood) matByName.mat_strainer_wood.color.set(p.wood);
    if (matByName.mat_strainer_rubber) matByName.mat_strainer_rubber.color.set(p.rubber);
    if (matByName.mat_strainer_powder) matByName.mat_strainer_powder.color.set(p.powder);
    if (matByName.mat_strainer_berry) matByName.mat_strainer_berry.color.set(p.berry);
    if (matByName.mat_strainer_leaf) matByName.mat_strainer_leaf.color.set(p.leaf);
    if (matByName.mat_strainer_accent) {
      matByName.mat_strainer_accent.color.set(aHex);
      setDayEmissive(matByName.mat_strainer_accent, aHex, 0.10);
      setNightEmissive(matByName.mat_strainer_accent, aHex, 1.30);
    }
  });

  const evalBowlR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.bowlH));
    return L.rBase + (L.rBowl - L.rBase) * Math.pow(Math.sin(u * Math.PI * 0.5), 0.78);
  };

  const bowlGroup = makeGroup('strainer_bowl_group');
  bowlGroup.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlGroup);

  const bowlPairs = [[0, 0]];
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const y = (i / steps) * L.bowlH;
    bowlPairs.push([evalBowlR(y), y]);
  }
  for (let i = steps; i >= 1; i--) {
    const y = (i / steps) * L.bowlH;
    const rIn = Math.max(0.004 * S, evalBowlR(y) - L.wallT);
    const yIn = Math.max(L.wallT * 1.1, y);
    bowlPairs.push([rIn, yIn]);
  }
  bowlPairs.push([0, L.wallT * 1.1]);

  const bowlGeo = makeLatheProfile(bowlPairs, lodSeg(24, 14));
  const bowlMesh = markNamedPart(makeMesh('strainer_mesh_bowl', bowlGeo, matMesh));
  bowlGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowl - L.wallT * 0.8, L.bowlH - L.rimH * 0.45],
    [L.rBowl + 0.0065 * S, L.bowlH - L.rimH * 0.45],
    [L.rBowl + 0.0085 * S, L.bowlH + L.rimH * 0.15],
    [L.rBowl + 0.0055 * S, L.bowlH + L.rimH * 0.55],
    [L.rBowl - L.wallT * 1.1, L.bowlH + L.rimH * 0.55],
    [L.rBowl - L.wallT * 1.25, L.bowlH + L.rimH * 0.10],
    [L.rBowl - L.wallT * 0.8, L.bowlH - L.rimH * 0.45]
  ], lodSeg(24, 14)));
  const rimMesh = markNamedPart(makeMesh('strainer_rim_collar', rimGeo, matMetal));
  bowlGroup.add(rimMesh);
  rimGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowl - 0.003 * S, L.bowlH - L.rimH * 1.15],
    [L.rBowl + 0.0052 * S, L.bowlH - L.rimH * 1.10],
    [L.rBowl + 0.0052 * S, L.bowlH - L.rimH * 0.50],
    [L.rBowl - 0.003 * S, L.bowlH - L.rimH * 0.50]
  ], lodSeg(24, 14)));
  bowlGroup.add(makeMesh('strainer_rim_band', rimBandGeo, matBrass));
  rimBandGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase + 0.004 * S, 0],
    [L.rBase + 0.0055 * S, 0.0065 * S],
    [L.rBase - 0.0035 * S, 0.0065 * S],
    [0, 0.002 * S]
  ], lodSeg(18, 12)));
  bowlGroup.add(markNamedPart(makeMesh('strainer_base_ring', baseRingGeo, matMetal)));
  baseRingGeo.dispose();

  for (const [axisTag, isX] of [['x', true], ['z', false]]) {
    const ribPts = [];
    for (let k = -6; k <= 6; k++) {
      const t = k / 6;
      const absT = Math.abs(t);
      const y = absT * absT * L.bowlH * 0.96 + 0.0025 * S;
      const r = evalBowlR(y) + 0.0028 * S;
      const s = t === 0 ? 0 : Math.sign(t) * r * Math.min(1, absT * 1.35);
      const coord = k === 0 ? 0 : Math.sign(t) * r;
      if (isX) {
        ribPts.push([k === 0 ? 0 : coord, y, 0]);
      } else {
        ribPts.push([0, y, k === 0 ? 0 : coord]);
      }
      void s;
    }
    const ribGeo = makeTaperedTube(ribPts, L.rWire, lodSeg(16, 10), 6, { profile: 'strap', aspect: 1.35 });
    bowlGroup.add(makeMesh(`strainer_rib_${axisTag}`, ribGeo, matMetal));
    ribGeo.dispose();
  }

  for (const [hi, frac] of [[1, 0.28], [2, 0.56], [3, 0.80]]) {
    const y = L.bowlH * frac;
    const r = evalBowlR(y) + 0.0014 * S;
    const hoopGeo = new THREE.TorusGeometry(r, 0.0020 * S, 6, lodSeg(22, 14));
    const hoop = makeMesh(`strainer_weave_hoop_${hi}`, hoopGeo, matMetal);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.y = y;
    bowlGroup.add(hoop);
    hoopGeo.dispose();
  }

  const hookPts = [
    [-0.020 * S, L.bowlH - 0.004 * S, L.rBowl - 0.004 * S],
    [-0.020 * S, L.bowlH - 0.002 * S, L.rBowl + L.hookExt * 0.55],
    [-0.015 * S, L.bowlH - 0.011 * S, L.rBowl + L.hookExt],
    [0, L.bowlH - 0.012 * S, L.rBowl + L.hookExt + 0.004 * S],
    [0.015 * S, L.bowlH - 0.011 * S, L.rBowl + L.hookExt],
    [0.020 * S, L.bowlH - 0.002 * S, L.rBowl + L.hookExt * 0.55],
    [0.020 * S, L.bowlH - 0.004 * S, L.rBowl - 0.004 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, L.rWire * 1.18, lodSeg(16, 10), 7, { profile: 'round' });
  bowlGroup.add(markNamedPart(makeMesh('strainer_front_hook_loop', hookGeo, matMetal)));
  hookGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.5));
  const frontBracket = makeMesh('strainer_hook_bracket', bracketGeo, matBrass);
  frontBracket.position.set(0, L.bowlH - 0.005 * S, L.rBowl + 0.004 * S);
  bowlGroup.add(frontBracket);

  const rearGusset = makeMesh('strainer_rear_gusset', bracketGeo, matBrass);
  rearGusset.position.set(0, L.bowlH - 0.005 * S, -L.rBowl - 0.004 * S);
  bowlGroup.add(rearGusset);
  bracketGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const fRiv = makeMesh(`strainer_hook_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    fRiv.position.set(sx * 0.018 * S, L.bowlH - 0.004 * S, L.rBowl + 0.011 * S);
    bowlGroup.add(fRiv);

    const rRiv = makeMesh(`strainer_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rRiv.position.set(sx * 0.018 * S, L.bowlH - 0.004 * S, -L.rBowl - 0.011 * S);
    bowlGroup.add(rRiv);
  }
  rivetGeo.dispose();

  const handleGroup = makeGroup('strainer_handle_group');
  animGroup.add(handleGroup);

  const yokeStartZ = L.bowlZ - L.rBowl + 0.004 * S;
  const yokeEndZ = yokeStartZ - L.yokeLen;
  const handleY = L.bowlH - 0.003 * S;

  for (const sx of [-1, 1]) {
    const yokePts = [
      [sx * 0.020 * S, handleY - 0.001 * S, yokeStartZ],
      [sx * 0.015 * S, handleY, yokeStartZ - L.yokeLen * 0.45],
      [sx * 0.009 * S, handleY, yokeEndZ - 0.008 * S]
    ];
    const yokeGeo = makeTaperedTube(yokePts, L.rWire * 1.25, lodSeg(10, 6), 7, { profile: 'round' });
    handleGroup.add(makeMesh(`strainer_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matMetal));
    yokeGeo.dispose();
  }

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.008 * S, 0.026 * S, 0.003 * S, 2, 2.5));
  const badgePlate = markNamedPart(makeMesh('strainer_badge_plate', badgePlateGeo, matMetal));
  badgePlate.position.set(0, handleY + 0.005 * S, yokeStartZ - L.yokeLen * 0.48);
  handleGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_strainer_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262D36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('304', w * 0.5, h * 0.52, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('strainer_badge_decal', badgePlate, matBadgeDecal, [0.020 * S, 0.020 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: handleGroup
  });

  if (L.isArtisanWood) {
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.86, 0],
      [L.rHandle * 1.04, 0.012 * S],
      [L.rHandle * 0.96, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(16, 10)));
    const bolster = markNamedPart(makeMesh('strainer_bolster', bolsterGeo, matBrass));
    bolster.rotation.x = -Math.PI * 0.5;
    bolster.position.set(0, handleY, yokeEndZ);
    handleGroup.add(bolster);
    bolsterGeo.dispose();

    const gripStartZ = yokeEndZ - 0.020 * S;
    const gripLen = L.handleLen - 0.036 * S;
    const woodGeo = makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.90, 0],
      [L.rHandle * 0.84, gripLen * 0.16],
      [L.rHandle * 1.08, gripLen * 0.52],
      [L.rHandle * 1.15, gripLen * 0.80],
      [L.rHandle * 0.94, gripLen],
      [0, gripLen]
    ], lodSeg(18, 12));
    const woodHandle = markNamedPart(makeMesh('strainer_wood_handle', woodGeo, matWood));
    woodHandle.rotation.x = -Math.PI * 0.5;
    woodHandle.position.set(0, handleY, gripStartZ);
    handleGroup.add(woodHandle);
    woodGeo.dispose();

    const accentRingGeo = new THREE.TorusGeometry(L.rHandle * 0.96, 0.0030 * S, 8, lodSeg(16, 10));
    const accentBand = makeMesh('strainer_accent_band', accentRingGeo, matAccent, false);
    accentBand.position.set(0, handleY, gripStartZ - gripLen * 0.12);
    handleGroup.add(accentBand);
    accentRingGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
    for (const [pi, frac] of [[1, 0.38], [2, 0.68]]) {
      const pin = makeMesh(`strainer_handle_pin_${pi}`, pinGeo, matBrass);
      pin.position.set(0, handleY + L.rHandle * 1.05, gripStartZ - gripLen * frac);
      handleGroup.add(pin);
    }
    pinGeo.dispose();

    const pommelZ = gripStartZ - gripLen + 0.003 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.96, 0],
      [L.rHandle * 0.88, 0.014 * S],
      [L.rHandle * 0.52, 0.022 * S],
      [0, 0.023 * S]
    ], lodSeg(16, 10)));
    const pommel = markNamedPart(makeMesh('strainer_pommel_cap', pommelGeo, matBrass));
    pommel.rotation.x = -Math.PI * 0.5;
    pommel.position.set(0, handleY, pommelZ);
    handleGroup.add(pommel);
    pommelGeo.dispose();

    const hangPts = [
      [-0.006 * S, handleY, pommelZ - 0.016 * S],
      [-0.012 * S, handleY, pommelZ - 0.032 * S],
      [0, handleY, pommelZ - 0.042 * S],
      [0.012 * S, handleY, pommelZ - 0.032 * S],
      [0.006 * S, handleY, pommelZ - 0.016 * S]
    ];
    const hangGeo = makeTaperedTube(hangPts, 0.0032 * S, lodSeg(12, 8), 6, { profile: 'round' });
    handleGroup.add(markNamedPart(makeMesh('strainer_hang_loop', hangGeo, matMetal)));
    hangGeo.dispose();
  } else {
    const tailZ = yokeEndZ - L.handleLen;
    const loopPts = [
      [-0.009 * S, handleY, yokeEndZ + 0.004 * S],
      [-0.013 * S, handleY, yokeEndZ - L.handleLen * 0.35],
      [-0.017 * S, handleY, yokeEndZ - L.handleLen * 0.78],
      [-0.011 * S, handleY, tailZ + 0.006 * S],
      [0, handleY, tailZ],
      [0.011 * S, handleY, tailZ + 0.006 * S],
      [0.017 * S, handleY, yokeEndZ - L.handleLen * 0.78],
      [0.013 * S, handleY, yokeEndZ - L.handleLen * 0.35],
      [0.009 * S, handleY, yokeEndZ + 0.004 * S]
    ];
    const wireLoopGeo = makeTaperedTube(loopPts, 0.0048 * S, lodSeg(20, 12), 7, { profile: 'round' });
    handleGroup.add(markNamedPart(makeMesh('strainer_wire_loop', wireLoopGeo, matMetal)));
    wireLoopGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.5));
    const brace = makeMesh('strainer_wire_brace', braceGeo, matBrass);
    brace.position.set(0, handleY, yokeEndZ - 0.012 * S);
    handleGroup.add(brace);
    braceGeo.dispose();

    const sleeveGeo = makeRoundedBox(0.011 * S, 0.014 * S, L.handleLen * 0.46, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const sleeve = makeMesh(`strainer_rubber_sleeve_${sx > 0 ? 'l' : 'r'}`, sleeveGeo, matRubber);
      sleeve.position.set(sx * 0.0145 * S, handleY, yokeEndZ - L.handleLen * 0.48);
      handleGroup.add(sleeve);
    }
    sleeveGeo.dispose();

    const accentBarGeo = makeRoundedBox(0.030 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const accentBand = makeMesh('strainer_accent_band', accentBarGeo, matAccent, false);
    accentBand.position.set(0, handleY, yokeEndZ - L.handleLen * 0.22);
    handleGroup.add(accentBand);
    accentBarGeo.dispose();
  }

  if (L.hasSiftedContents) {
    const moundGeo = makeSmoothBlob(L.rBowl * 0.72, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2,
      scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 19
    });
    const mound = markNamedPart(makeMesh('strainer_sifted_mound', moundGeo, matPowder));
    mound.position.set(0, L.bowlH * 0.44, 0);
    bowlGroup.add(mound);
    moundGeo.dispose();

    const berryGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 4.0,
      scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 31
    });
    for (const [bi, bx, by, bz, bs] of [
      [1, -0.024, 0.66, 0.018, 1.05],
      [2, 0.022, 0.64, 0.014, 0.95],
      [3, -0.004, 0.70, -0.020, 1.00],
      [4, 0.026, 0.60, -0.022, 0.85]
    ]) {
      const berry = makeMesh(`strainer_berry_${bi}`, berryGeo, matBerry);
      berry.position.set(bx * S, L.bowlH * by, bz * S);
      berry.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      berry.scale.setScalar(bs);
      bowlGroup.add(berry);
    }
    berryGeo.dispose();

    const leafGeo = makeCurvedPatch(0.036 * S, 0.020 * S, 0.003 * S, 0.6, 0.8, { segX: 6, segY: 4, oval: 0.85 });
    for (const [li, lx, lz, ry, rz] of [
      [1, -0.018, 0.004, 0.45, 0.25],
      [2, 0.016, -0.006, -2.35, -0.20]
    ]) {
      const leaf = makeMesh(`strainer_mint_leaf_${li}`, leafGeo, matLeaf);
      leaf.position.set(lx * S, L.bowlH * 0.76, lz * S);
      leaf.rotation.set(-Math.PI * 0.38, ry, rz);
      bowlGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bowlH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.bowlH * 0.62, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(bowlGroup, {
    name: 'col_strainer_bowl',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });
  addAutoCollider(handleGroup, {
    name: 'col_strainer_handle',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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