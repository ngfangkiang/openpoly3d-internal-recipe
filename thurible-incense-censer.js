// Asset: thurible_incense_censer | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted gilded ritual thurible with hollow ember bowl, pierced hinged dome lid, and clearance-safe suspension chains.
export const meta = {
  id: 'thurible_incense_censer',
  name: 'Thurible Incense Censer',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'emissive_light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'sanctuary', 'thurible', 'censer', 'incense', 'ritual', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow ember bowl for incense resin, glowing charcoal, or smoke VFX',
    top_stack: 'Top finial apex of hinged dome lid for ritual ribbons or small status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_sanctuary',
      options: ['gilded_sanctuary', 'oxidized_temple', 'obsidian_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vesselWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.13,
      max: 0.20,
      step: 0.01
    },
    hasSuspensionChains: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Sanctuary Thurible',
      values: { colorway: 'gilded_sanctuary', accentColor: '', vesselWidth: 0.16, hasSuspensionChains: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Altar Censer',
      values: { colorway: 'oxidized_temple', accentColor: '', vesselWidth: 0.13, hasSuspensionChains: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Censer',
      values: { colorway: 'gilded_sanctuary', accentColor: '', vesselWidth: 0.20, hasSuspensionChains: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Vigil Ember Thurible',
      values: { colorway: 'obsidian_reliquary', accentColor: '#FF9E2C', vesselWidth: 0.17, hasSuspensionChains: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tabletop Ritual Brazier',
      values: { colorway: 'obsidian_reliquary', accentColor: '#00E5FF', vesselWidth: 0.19, hasSuspensionChains: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sanctuary_incense_boat',
    'ornate_altar_candelabra',
    'brass_sanctuary_bell',
    'ritual_offering_chalice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_sanctuary', 'oxidized_temple', 'obsidian_reliquary'], 'gilded_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vesselWidth = clamp(options.vesselWidth, 0.13, 0.20, 0.16);
  const hasSuspensionChains = options.hasSuspensionChains !== undefined ? Boolean(options.hasSuspensionChains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vesselWidth, hasSuspensionChains, openAmount, nightMode, scale: scaleVal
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
    gilded_sanctuary:   { primary: '#D4A24C', trim: '#5B4634', iron: '#3A414A', velvet: '#7E2432', ember: '#FF9E2C', gem: '#C93B4B', smoke: '#EAE4D8' },
    oxidized_temple:    { primary: '#8A9A86', trim: '#4F5D52', iron: '#323A3B', velvet: '#2E5A68', ember: '#FF8A3D', gem: '#3FB950', smoke: '#DCEAE6' },
    obsidian_reliquary: { primary: '#49505C', trim: '#C9A255', iron: '#2A2F38', velvet: '#4A2B5E', ember: '#FF6B2C', gem: '#00E5FF', smoke: '#D8E4F2' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_sanctuary;
  const emberHex = resolveHex(accentColor, pal.ember);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rBowl = vesselWidth * S;
  const rFoot = rBowl * 0.82;
  const footPadH = 0.014 * S;
  const footH = 0.118 * S;
  const bowlH = 0.168 * S;
  const rimY = footPadH + footH + bowlH;
  const rRim = rBowl * 1.02;
  const innerFloorY = footPadH + footH + bowlH * 0.36;
  const lidH = rBowl * 1.18;
  const finialH = 0.072 * S;
  const lugX = rBowl * 1.13;
  const lugY = rimY - 0.036 * S;
  const lidSweepDist = Math.max(2 * rRim, Math.hypot(rRim, lidH + finialH));
  const yokeY = rimY + lidSweepDist + 0.045 * S;
  const yokeHalfW = lugX + 0.012 * S;
  const yokeApexY = yokeY + 0.088 * S;
  const rRing = 0.048 * S;
  const L = strictLayout({
    S, rBowl, rFoot, footPadH, footH, bowlH, rimY, rRim, innerFloorY,
    lidH, finialH, lugX, lugY, yokeY, yokeHalfW, yokeApexY, rRing
  });

  const matMetal = makeMat('mat_thurible_metal', 'metal_hardware', {
    color: pal.primary,
    roughness: 0.27,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_thurible_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.82
  });
  const matIron = makeMat('mat_thurible_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.50,
    metalness: 0.44,
    hdrMetalness: 0.78
  });
  const matVelvet = makeMat('mat_thurible_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCharcoal = makeMat('mat_thurible_charcoal', 'stone_mineral', {
    color: '#2B2B30',
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_thurible_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_thurible_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matSmoke = makeMat('mat_thurible_smoke', 'glass_clear', {
    color: pal.smoke,
    roughness: 0.26,
    metalness: 0.0,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    renderOrder: 6
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_sanctuary;
    const eHex = rHex(applied.accentColor, p.ember);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_thurible_metal) matByName.mat_thurible_metal.color.set(p.primary);
    if (matByName.mat_thurible_trim) matByName.mat_thurible_trim.color.set(p.trim);
    if (matByName.mat_thurible_iron) matByName.mat_thurible_iron.color.set(p.iron);
    if (matByName.mat_thurible_velvet) matByName.mat_thurible_velvet.color.set(p.velvet);
    if (matByName.mat_thurible_smoke) matByName.mat_thurible_smoke.color.set(p.smoke);
    if (matByName.mat_thurible_ember) {
      matByName.mat_thurible_ember.color.set(eHex);
      setDayEmissive(matByName.mat_thurible_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_thurible_ember, eHex, 1.55);
    }
    if (matByName.mat_thurible_gem) {
      matByName.mat_thurible_gem.color.set(gHex);
      setDayEmissive(matByName.mat_thurible_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_thurible_gem, gHex, 1.25);
    }
  });

  // Base velvet plinth pad
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot * 0.98, L.footPadH * 0.55],
    [L.rFoot * 0.92, L.footPadH],
    [0, L.footPadH]
  ], lodSeg(24, 16));
  const padMesh = markNamedPart(makeMesh('thurible_foot_pad', padGeo, matVelvet));
  animGroup.add(padMesh);
  padGeo.dispose();

  // Hollow watertight lathed pedestal + stem knop + chalice bowl
  const y0 = L.footPadH - 0.004 * S;
  const yStemBot = y0 + L.footH * 0.42;
  const yKnop = y0 + L.footH * 0.72;
  const yNeck = y0 + L.footH;
  const vesselGeo = makeLatheProfile([
    [0, y0],
    [L.rFoot, y0],
    [L.rFoot * 1.02, y0 + L.footH * 0.16],
    [L.rFoot * 0.86, y0 + L.footH * 0.28],
    [L.rBowl * 0.32, yStemBot],
    [L.rBowl * 0.26, y0 + L.footH * 0.56],
    [L.rBowl * 0.44, yKnop],
    [L.rBowl * 0.28, y0 + L.footH * 0.88],
    [L.rBowl * 0.36, yNeck],
    [L.rBowl * 0.84, yNeck + L.bowlH * 0.28],
    [L.rBowl * 1.04, yNeck + L.bowlH * 0.58],
    [L.rBowl * 1.06, yNeck + L.bowlH * 0.84],
    [L.rRim * 1.04, L.rimY - 0.012 * S],
    [L.rRim, L.rimY],
    [L.rRim * 0.86, L.rimY],
    [L.rRim * 0.82, yNeck + L.bowlH * 0.52],
    [L.rBowl * 0.62, L.innerFloorY],
    [0, L.innerFloorY]
  ], lodSeg(28, 18), null, 38);
  const vesselMesh = markNamedPart(makeMesh('thurible_vessel_body', vesselGeo, matMetal));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Equatorial collar ring & stem trim band
  const collarGeo = new THREE.TorusGeometry(L.rBowl * 1.045, 0.013 * S, 8, lodSeg(24, 16));
  const collarMesh = markNamedPart(makeMesh('thurible_belly_collar', collarGeo, matTrim));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.rimY - 0.036 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const knopRingGeo = new THREE.TorusGeometry(L.rBowl * 0.435, 0.011 * S, 8, lodSeg(18, 12));
  const knopRing = makeMesh('thurible_knop_ring', knopRingGeo, matTrim);
  knopRing.rotation.x = Math.PI / 2;
  knopRing.position.set(0, yKnop, 0);
  animGroup.add(knopRing);
  knopRingGeo.dispose();

  // 8 sculpted gadroon fluting ribs + 8 domed rivets
  const flutePts = [
    [0, yNeck + L.bowlH * 0.06, L.rBowl * 0.42],
    [0, yNeck + L.bowlH * 0.30, L.rBowl * 0.88],
    [0, yNeck + L.bowlH * 0.58, L.rBowl * 1.06],
    [0, L.rimY - 0.044 * S, L.rBowl * 1.05]
  ];
  const fluteGeo = makeTaperedTube(flutePts, [0.008 * S, 0.015 * S, 0.017 * S, 0.010 * S], lodSeg(10, 8), 6, {
    profile: 'd_trim',
    normalHint: [0, 0, 1]
  });
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const flute = makeMesh(`thurible_flute_${i + 1}`, fluteGeo, matTrim);
    flute.rotation.y = ang;
    animGroup.add(flute);

    const rivet = makeMesh(`thurible_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.sin(ang) * (L.rBowl * 1.065), L.rimY - 0.036 * S, Math.cos(ang) * (L.rBowl * 1.065));
    animGroup.add(rivet);
  }
  fluteGeo.dispose();
  rivetGeo.dispose();

  // Front & back heraldic medallion bosses + cabochon gems + circular decals
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.042 * S, -0.012 * S],
    [0.045 * S, 0.006 * S],
    [0.036 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 16));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const matCrestDecal = makeCanvasDecal('mat_thurible_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A18';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B85C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7D070';
    ctx2d.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const rad = k % 2 === 0 ? w * 0.28 : w * 0.11;
      const px = w * 0.5 + Math.cos(a) * rad;
      const py = h * 0.5 + Math.sin(a) * rad;
      if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

  for (const [tag, sz, faceName] of [['f', 1, '+z'], ['b', -1, '-z']]) {
    const boss = markNamedPart(makeMesh(`thurible_boss_${tag}`, bossGeo, matTrim));
    boss.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
    boss.position.set(0, yNeck + L.bowlH * 0.48, sz * (L.rBowl * 1.01));
    animGroup.add(boss);

    mountSurfaceDecal(`thurible_crest_${tag}`, boss, matCrestDecal, [0.062 * S, 0.062 * S], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const gem = makeMesh(`thurible_gem_${tag}`, gemGeo, matGem, false);
    gem.position.set(0, L.rimY - 0.036 * S, sz * (L.rBowl * 1.07));
    gem.rotation.set(0, Math.PI / 4, 0);
    animGroup.add(gem);
  }
  bossGeo.dispose();
  gemGeo.dispose();

  // Interior iron grate + charcoal mound + glowing embers
  const grateGeo = new THREE.TorusGeometry(L.rBowl * 0.56, 0.009 * S, 6, 16);
  const grateMesh = makeMesh('thurible_ash_grate', grateGeo, matIron);
  grateMesh.rotation.x = Math.PI / 2;
  grateMesh.position.set(0, L.innerFloorY + 0.010 * S, 0);
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const coalMoundGeo = makeSmoothBlob(L.rBowl * 0.54, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('thurible_charcoal_bed', coalMoundGeo, matCharcoal));
  coalMound.position.set(0, L.innerFloorY + 0.022 * S, 0);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const emberCoords = [
    [0.0, 0.044, 0.0],
    [-0.042, 0.034, 0.028],
    [0.045, 0.036, 0.018],
    [-0.022, 0.032, -0.044],
    [0.034, 0.030, -0.036]
  ];
  for (let ei = 0; ei < emberCoords.length; ei++) {
    const [ex, ey, ez] = emberCoords[ei];
    const ember = makeMesh(`thurible_ember_${ei + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, L.innerFloorY + ey * S, ez * S);
    ember.rotation.set(0.4 * ei, 0.9 * ei, 0.25 * ei);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // Rear hinge lug mounted on bowl rim
  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.034 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const hingeLug = makeMesh('thurible_hinge_lug', hingeLugGeo, matTrim);
  hingeLug.position.set(0, L.rimY - 0.014 * S, -L.rRim - 0.004 * S);
  animGroup.add(hingeLug);
  hingeLugGeo.dispose();

  // Hinged pierced gothic dome lid (Zeroed Rest Pose at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.43, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.064 * S, 10);
  const hingePin = makeMesh('lid_hinge_barrel', hingePinGeo, matIron);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, 0, 0);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  // Lid lower skirt collar (centered at z = +L.rRim)
  const skirtGeo = makeLatheProfile([
    [L.rRim * 0.85, 0],
    [L.rRim * 1.03, 0],
    [L.rRim * 1.05, 0.018 * S],
    [L.rRim * 0.96, 0.032 * S],
    [L.rRim * 0.84, 0.032 * S],
    [L.rRim * 0.85, 0]
  ], lodSeg(26, 16));
  const skirtMesh = markNamedPart(makeMesh('lid_skirt_ring', skirtGeo, matMetal));
  skirtMesh.position.set(0, 0, L.rRim);
  lidOffset.add(skirtMesh);
  skirtGeo.dispose();

  // Recessed glowing inner vent lantern core (visible through pierced gothic arch ribs)
  const ventCoreGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rRim * 0.72, 0.022 * S],
    [L.rRim * 0.68, L.lidH * 0.42],
    [L.rRim * 0.44, L.lidH * 0.76],
    [L.rRim * 0.24, L.lidH * 0.94],
    [0, L.lidH * 0.94]
  ], lodSeg(18, 12));
  const ventCore = markNamedPart(makeMesh('lid_inner_vent_core', ventCoreGeo, matEmber, false));
  ventCore.position.set(0, 0, L.rRim);
  lidOffset.add(ventCore);
  ventCoreGeo.dispose();

  // Perforated bronze mid-gallery ring + 6 gothic arch ribs
  const galleryGeo = new THREE.TorusGeometry(L.rRim * 0.74, 0.012 * S, 8, lodSeg(22, 14));
  const galleryRing = makeMesh('lid_gallery_ring', galleryGeo, matTrim);
  galleryRing.rotation.x = Math.PI / 2;
  galleryRing.position.set(0, L.lidH * 0.50, L.rRim);
  lidOffset.add(galleryRing);
  galleryGeo.dispose();

  const archPts = [
    [0, 0.018 * S, L.rRim * 0.95],
    [0, L.lidH * 0.36, L.rRim * 0.90],
    [0, L.lidH * 0.68, L.rRim * 0.64],
    [0, L.lidH * 0.96, L.rRim * 0.30]
  ];
  const archGeo = makeTaperedTube(archPts, [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], lodSeg(12, 8), 6, {
    profile: 'd_trim',
    normalHint: [0, 0, 1]
  });
  for (let ri = 0; ri < 6; ri++) {
    const rib = makeMesh(`lid_arch_rib_${ri + 1}`, archGeo, matMetal);
    rib.position.set(0, 0, L.rRim);
    rib.rotation.y = (ri * Math.PI) / 3;
    lidOffset.add(rib);
  }
  archGeo.dispose();

  // Upper cupola crown + finial orb
  const cupolaGeo = makeLatheProfile([
    [0, L.lidH * 0.88],
    [L.rRim * 0.36, L.lidH * 0.88],
    [L.rRim * 0.40, L.lidH * 0.96],
    [L.rRim * 0.24, L.lidH + L.finialH * 0.28],
    [L.rRim * 0.12, L.lidH + L.finialH * 0.55],
    [0, L.lidH + L.finialH * 0.60]
  ], lodSeg(18, 12));
  const cupolaMesh = markNamedPart(makeMesh('lid_cupola', cupolaGeo, matMetal));
  cupolaMesh.position.set(0, 0, L.rRim);
  lidOffset.add(cupolaMesh);
  cupolaGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const finialOrb = markNamedPart(makeMesh('lid_finial_orb', finialGeo, matGem, false));
  finialOrb.position.set(0, L.lidH + L.finialH * 0.78, L.rRim);
  lidOffset.add(finialOrb);
  finialGeo.dispose();

  // Front lid thumb-clasp affordance (+Z)
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.022 * S], [0.024 * S, 0.022 * S], [0.018 * S, -0.028 * S], [0, -0.040 * S], [-0.018 * S, -0.028 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const frontClasp = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matTrim));
  frontClasp.position.set(0, 0.012 * S, L.rRim * 2.02);
  lidOffset.add(frontClasp);
  claspGeo.dispose();

  // Curling incense smoke wisps anchored into the cupola vents
  const smokePts1 = [
    [0.014 * S, L.lidH * 0.86, L.rRim + 0.012 * S],
    [0.034 * S, L.lidH + 0.055 * S, L.rRim + 0.020 * S],
    [0.012 * S, L.lidH + 0.125 * S, L.rRim - 0.014 * S],
    [0.042 * S, L.lidH + 0.195 * S, L.rRim + 0.016 * S]
  ];
  const smokePts2 = [
    [-0.016 * S, L.lidH * 0.86, L.rRim - 0.010 * S],
    [-0.036 * S, L.lidH + 0.062 * S, L.rRim - 0.018 * S],
    [-0.014 * S, L.lidH + 0.135 * S, L.rRim + 0.016 * S]
  ];
  const smokeGeo1 = makeTaperedTube(smokePts1, [0.006 * S, 0.013 * S, 0.016 * S, 0.005 * S], 12, 6, { vfxFadeEnds: true });
  const smokeGeo2 = makeTaperedTube(smokePts2, [0.005 * S, 0.012 * S, 0.004 * S], 10, 6, { vfxFadeEnds: true });
  const smoke1 = makeMesh('lid_smoke_wisp_1', smokeGeo1, matSmoke, false);
  const smoke2 = makeMesh('lid_smoke_wisp_2', smokeGeo2, matSmoke, false);
  smoke1.userData.ignoreGroundAlign = true;
  smoke2.userData.ignoreGroundAlign = true;
  lidOffset.add(smoke1);
  lidOffset.add(smoke2);
  smokeGeo1.dispose();
  smokeGeo2.dispose();

  // Optional twin suspension chains, clearance-safe gothic arch yoke & finger ring
  if (hasSuspensionChains) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.034 * S, 0.007 * S, 1, 2.8));
    const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 10);
    const capGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    const linkCount = 8;

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const lug = markNamedPart(makeMesh(`thurible_lug_${sideTag}`, lugGeo, matTrim));
      lug.position.set(sx * (L.rBowl * 1.07), L.lugY, 0);
      animGroup.add(lug);

      const pBot = [sx * L.lugX, L.lugY, 0];
      const pTop = [sx * L.yokeHalfW, L.yokeY, 0];
      makeStrutBetween(`thurible_chain_core_${sideTag}`, pBot, pTop, [0.0045 * S, 0.0045 * S], matIron, {
        embed: 0.012 * S,
        radialSeg: 6,
        parent: animGroup
      });

      for (let li = 0; li < linkCount; li++) {
        const t = (li + 0.5) / linkCount;
        const lx = pBot[0] + (pTop[0] - pBot[0]) * t;
        const ly = pBot[1] + (pTop[1] - pBot[1]) * t;
        const link = makeMesh(`thurible_chain_link_${sideTag}_${li + 1}`, linkGeo, matMetal);
        link.position.set(lx, ly, 0);
        link.rotation.y = li % 2 === 0 ? 0 : Math.PI / 2;
        animGroup.add(link);
      }

      const yokeCap = makeMesh(`thurible_yoke_cap_${sideTag}`, capGeo, matTrim);
      yokeCap.position.set(sx * L.yokeHalfW, L.yokeY, 0);
      animGroup.add(yokeCap);
    }
    lugGeo.dispose();
    linkGeo.dispose();
    capGeo.dispose();

    // Overhead gothic arch yoke strictly above lid sweep arc
    const yokePts = [
      [-L.yokeHalfW, L.yokeY, 0],
      [-L.yokeHalfW * 0.68, L.yokeY + 0.062 * S, 0],
      [0, L.yokeApexY, 0],
      [L.yokeHalfW * 0.68, L.yokeY + 0.062 * S, 0],
      [L.yokeHalfW, L.yokeY, 0]
    ];
    const yokeGeo = makeTaperedTube(yokePts, [0.011 * S, 0.013 * S, 0.016 * S, 0.013 * S, 0.011 * S], lodSeg(16, 12), 8, {
      profile: 'round'
    });
    const yokeMesh = markNamedPart(makeMesh('thurible_yoke_arch', yokeGeo, matMetal));
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const crownCapGeo = makeLatheProfile([
      [0, L.yokeApexY - 0.012 * S],
      [0.032 * S, L.yokeApexY - 0.012 * S],
      [0.036 * S, L.yokeApexY + 0.008 * S],
      [0.022 * S, L.yokeApexY + 0.026 * S],
      [0, L.yokeApexY + 0.026 * S]
    ], 16);
    const crownCap = markNamedPart(makeMesh('thurible_crown_cap', crownCapGeo, matTrim));
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 18);
    const fingerRing = markNamedPart(makeMesh('thurible_finger_ring', ringGeo, matMetal));
    fingerRing.position.set(0, L.yokeApexY + L.rRing + 0.014 * S, 0);
    animGroup.add(fingerRing);
    ringGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.finialH, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_thurible_body',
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