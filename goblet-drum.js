// Asset: goblet_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted goblet drum (darbuka/djembe) with tension lugs, mosaic inlays, circular drumhead decal, and optional stage tripod stand.
// Rig: static_diorama | Archetype: ergonomic_furniture | PBR: unlit_safe + ibl_hdr

export const meta = {
  id: 'goblet_drum',
  name: 'Goblet Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'stage_percussion', 'customizable_colorway'],
  sceneTags: ['drum', 'goblet_drum', 'darbuka', 'djembe', 'percussion', 'music', 'stage', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the stretched drumhead for mallets, drumsticks, or percussion impact VFX',
    top_stack: 'Upper drumhead surface for resting tuning keys or small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_mosaic',
      options: ['copper_mosaic', 'walnut_carved', 'obsidian_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    tuningLugCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasFloorStand: {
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
      label: 'Copper Mosaic Darbuka',
      values: { colorway: 'copper_mosaic', accentColor: '', drumHeight: 0.56, tuningLugCount: 8, hasFloorStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hand Drum',
      values: { colorway: 'walnut_carved', accentColor: '', drumHeight: 0.44, tuningLugCount: 6, hasFloorStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Concert Goblet',
      values: { colorway: 'copper_mosaic', accentColor: '', drumHeight: 0.72, tuningLugCount: 10, hasFloorStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Stage Glow',
      values: { colorway: 'obsidian_stage', accentColor: '#00E5FF', drumHeight: 0.60, tuningLugCount: 8, hasFloorStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Floorless Walnut',
      values: { colorway: 'walnut_carved', accentColor: '#FF9E2C', drumHeight: 0.52, tuningLugCount: 10, hasFloorStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_acoustic_guitar',
    'studio_floor_monitor',
    'percussion_mallet_pair',
    'musician_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_mosaic', 'walnut_carved', 'obsidian_stage'], 'copper_mosaic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.44, 0.72, 0.56);
  const tuningLugCount = clampInt(options.tuningLugCount, 6, 10, 8);
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, tuningLugCount, hasFloorStand, nightMode, scale: scaleVal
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
    copper_mosaic: {
      shell: '#B66A3E', trim: '#D8A954', inlay: '#2E6F7E', skin: '#F4E6CC',
      leather: '#5E3922', rubber: '#2B3038', stand: '#3A414A', glow: '#FF9E2C'
    },
    walnut_carved: {
      shell: '#7A4B2A', trim: '#C89B4B', inlay: '#C93B4B', skin: '#EFE0C4',
      leather: '#4B2D1A', rubber: '#262A30', stand: '#424954', glow: '#FFB84D'
    },
    obsidian_stage: {
      shell: '#2E3440', trim: '#B8C4D0', inlay: '#2F6FD6', skin: '#E6EEF5',
      leather: '#3B3F4A', rubber: '#1F2329', stand: '#292E36', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_mosaic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const standLift = hasFloorStand ? 0.085 * S : 0.0;
  const shellH = drumHeight * S;
  const footRingH = 0.022 * S;
  const shellBaseY = standLift + footRingH * 0.5;
  const headTopY = standLift + shellH + 0.012 * S;
  const rFoot = 0.118 * S;
  const rWaist = 0.070 * S;
  const rBowl = 0.168 * S;
  const rHead = 0.154 * S;
  const rHoop = 0.174 * S;
  const rStandFoot = 0.245 * S;
  const waistY = standLift + shellH * 0.36;
  const bowlY = standLift + shellH * 0.72;
  const hoopY = standLift + shellH - 0.012 * S;

  const L = strictLayout({
    S, standLift, shellH, footRingH, shellBaseY, headTopY,
    rFoot, rWaist, rBowl, rHead, rHoop, rStandFoot, waistY, bowlY, hoopY
  });

  const matShell = makeMat('mat_drum_shell', 'primary_surface', {
    color: pal.shell,
    roughness: colorway === 'walnut_carved' ? 0.66 : 0.44,
    metalness: colorway === 'walnut_carved' ? 0.04 : 0.36,
    hdrMetalness: colorway === 'walnut_carved' ? 0.08 : 0.62,
    microKind: colorway === 'walnut_carved' ? 'wood' : 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_drum_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matInlay = makeMat('mat_drum_inlay', 'secondary_trim', {
    color: pal.inlay, roughness: 0.20, metalness: 0.18, hdrMetalness: 0.32
  });
  const matSkin = makeMat('mat_drum_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matLeather = makeMat('mat_drum_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matStand = makeMat('mat_drum_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_mosaic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_shell) {
      matByName.mat_drum_shell.color.set(p.shell);
      const isWood = applied.colorway === 'walnut_carved';
      setBasePbr(matByName.mat_drum_shell, {
        roughness: isWood ? 0.66 : 0.44,
        metalness: isWood ? 0.04 : 0.36,
        hdrMetalness: isWood ? 0.08 : 0.62
      });
    }
    if (matByName.mat_drum_trim) matByName.mat_drum_trim.color.set(p.trim);
    if (matByName.mat_drum_inlay) matByName.mat_drum_inlay.color.set(p.inlay);
    if (matByName.mat_drum_skin) matByName.mat_drum_skin.color.set(p.skin);
    if (matByName.mat_drum_leather) matByName.mat_drum_leather.color.set(p.leather);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_stand) matByName.mat_drum_stand.color.set(p.stand);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_drum_glow, gHex, 1.45);
    }
  });

  const radialMain = lodSeg(24, 16);
  const radialTrim = lodSeg(20, 14);

  // 1. Primary Goblet Shell (closed watertight lathe profile)
  const shellPts = [
    [0, L.standLift + 0.010 * S],
    [L.rFoot * 0.82, L.standLift + 0.010 * S],
    [L.rFoot, L.standLift + 0.022 * S],
    [L.rFoot * 0.94, L.standLift + L.shellH * 0.10],
    [L.rWaist * 1.18, L.standLift + L.shellH * 0.22],
    [L.rWaist, L.waistY],
    [L.rWaist * 1.08, L.standLift + L.shellH * 0.46],
    [L.rBowl * 0.86, L.standLift + L.shellH * 0.58],
    [L.rBowl, L.bowlY],
    [L.rBowl * 0.985, L.standLift + L.shellH * 0.85],
    [L.rHead * 1.02, L.standLift + L.shellH * 0.96],
    [L.rHead * 0.92, L.standLift + L.shellH - 0.008 * S],
    [0, L.standLift + L.shellH - 0.008 * S]
  ];
  const shellGeo = makeLatheProfile(shellPts, radialMain);
  const shellMesh = markNamedPart(makeMesh('goblet_shell', shellGeo, matShell));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // 2. Sculpted Non-Slip Foot Bumper Ring
  const footGeo = makeLatheProfile([
    [0, L.standLift],
    [L.rFoot * 0.92, L.standLift],
    [L.rFoot + 0.010 * S, L.standLift + 0.008 * S],
    [L.rFoot + 0.010 * S, L.standLift + L.footRingH],
    [L.rFoot - 0.004 * S, L.standLift + L.footRingH + 0.006 * S],
    [0, L.standLift + L.footRingH + 0.006 * S]
  ], radialTrim);
  const footMesh = markNamedPart(makeMesh('drum_foot_bumper', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 3. Stretched Drumhead + Circular Rosette Decal
  const skinGeo = makeLatheProfile([
    [0, L.standLift + L.shellH - 0.016 * S],
    [L.rHead, L.standLift + L.shellH - 0.016 * S],
    [L.rHead, L.standLift + L.shellH + 0.006 * S],
    [L.rHead * 0.65, L.headTopY - 0.002 * S],
    [0, L.headTopY]
  ], radialMain);
  const skinMesh = markNamedPart(makeMesh('drum_head_skin', skinGeo, matSkin));
  animGroup.add(skinMesh);
  skinGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_drumhead_rosette', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(122, 75, 42, 0.55)';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(216, 169, 84, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    // 12-point geometric percussion rosette
    ctx2d.strokeStyle = 'rgba(94, 57, 34, 0.45)';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2;
      const a1 = ((i + 5) / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rOuter * 0.78, cy + Math.sin(a0) * rOuter * 0.78);
      ctx2d.lineTo(cx + Math.cos(a1) * rOuter * 0.78, cy + Math.sin(a1) * rOuter * 0.78);
      ctx2d.stroke();
    }

    // Center strike target subtle shading
    const grad = ctx2d.createRadialGradient(cx, cy, 4, cx, cy, rOuter * 0.34);
    grad.addColorStop(0, 'rgba(130, 88, 52, 0.24)');
    grad.addColorStop(1, 'rgba(130, 88, 52, 0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(94, 57, 34, 0.65)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.70, metalness: 0.04 });

  const decalDiam = L.rHead * 2 * 0.88;
  mountSurfaceDecal('drum_head_rosette', skinMesh, matHeadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Rolled Metallic Counterhoop & Localized Night Accent Ring
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHead - 0.006 * S, L.hoopY + 0.018 * S],
    [L.rHoop, L.hoopY + 0.022 * S],
    [L.rHoop + 0.008 * S, L.hoopY + 0.006 * S],
    [L.rHoop + 0.006 * S, L.hoopY - 0.018 * S],
    [L.rHead + 0.002 * S, L.hoopY - 0.018 * S],
    [L.rHead - 0.006 * S, L.hoopY + 0.018 * S]
  ], radialMain));
  const hoopMesh = markNamedPart(makeMesh('drum_counterhoop', hoopGeo, matTrim));
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  const glowRingGeo = makeLatheProfile([
    [L.rBowl * 0.99, L.hoopY - 0.020 * S],
    [L.rHoop + 0.002 * S, L.hoopY - 0.024 * S],
    [L.rHoop + 0.002 * S, L.hoopY - 0.034 * S],
    [L.rBowl * 0.99, L.hoopY - 0.036 * S]
  ], radialTrim);
  const glowRing = markNamedPart(makeMesh('drum_stage_led_ring', glowRingGeo, matGlow, false));
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 5. Stepped Relief Bands & Waist Leather Grip Collar
  const bandSpecs = [
    ['drum_band_upper', L.standLift + L.shellH * 0.82, L.rBowl * 0.995, 0.012 * S, 0.016 * S],
    ['drum_band_belly', L.standLift + L.shellH * 0.60, L.rBowl * 0.90, 0.010 * S, 0.014 * S],
    ['drum_band_lower', L.standLift + L.shellH * 0.16, L.rFoot * 0.89, 0.010 * S, 0.014 * S]
  ];
  for (const [bName, bY, bRad, bThick, bH] of bandSpecs) {
    const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [bRad - 0.004 * S, bY - bH * 0.5],
      [bRad + bThick, bY - bH * 0.35],
      [bRad + bThick, bY + bH * 0.35],
      [bRad - 0.004 * S, bY + bH * 0.5]
    ], radialTrim));
    const bMesh = markNamedPart(makeMesh(bName, bGeo, matTrim));
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const gripGeo = makeLatheProfile([
    [L.rWaist * 0.96, L.waistY - 0.048 * S],
    [L.rWaist + 0.014 * S, L.waistY - 0.038 * S],
    [L.rWaist + 0.011 * S, L.waistY],
    [L.rWaist + 0.015 * S, L.waistY + 0.038 * S],
    [L.rWaist * 0.98, L.waistY + 0.048 * S]
  ], radialTrim);
  const gripMesh = markNamedPart(makeMesh('drum_waist_collar', gripGeo, matLeather));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 6. Diamond Mosaic Cabochons Around the Bowl Belly (8 sculpted tiles)
  const tilePts = [[0, 0.028 * S], [0.020 * S, 0], [0, -0.028 * S], [-0.020 * S, 0]];
  const tileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tilePts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const tileFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.036 * S], [0.026 * S, 0], [0, -0.036 * S], [-0.026 * S, 0]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rTile = L.rBowl + 0.003 * S;
    const tx = Math.sin(ang) * rTile;
    const tz = Math.cos(ang) * rTile;
    const frame = makeMesh(`drum_mosaic_frame_${i + 1}`, tileFrameGeo, matTrim);
    frame.position.set(tx, L.bowlY, tz);
    frame.rotation.y = ang;
    const tile = makeMesh(`drum_mosaic_tile_${i + 1}`, tileGeo, matInlay);
    tile.position.set(Math.sin(ang) * (rTile + 0.005 * S), L.bowlY, Math.cos(ang) * (rTile + 0.005 * S));
    tile.rotation.y = ang;
    animGroup.add(frame, tile);
  }
  tileGeo.dispose();
  tileFrameGeo.dispose();

  // 7. Front & Rear Waist Strap D-Rings + Asymmetric Hanging Tuning Key & Tassel (Back/Side Focal)
  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12);
  const mountTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const tab = makeMesh(`drum_strap_tab_${tag}`, mountTabGeo, matTrim);
    tab.position.set(0, L.waistY, sz * (L.rWaist + 0.014 * S));
    const ring = makeMesh(`drum_strap_ring_${tag}`, dRingGeo, matTrim);
    ring.position.set(0, L.waistY - 0.014 * S, sz * (L.rWaist + 0.022 * S));
    ring.rotation.x = sz * 0.25;
    animGroup.add(tab, ring);
  }
  dRingGeo.dispose();
  mountTabGeo.dispose();

  // Maker's Brass Crest on Rear Bowl (-Z) for Back-3/4 Polish
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.4));
  const rearCrest = markNamedPart(makeMesh('drum_rear_badge', crestGeo, matTrim));
  rearCrest.position.set(0, L.standLift + L.shellH * 0.50, -(L.rWaist + 0.038 * S));
  rearCrest.rotation.x = 0.24;
  animGroup.add(rearCrest);
  crestGeo.dispose();

  // Asymmetric Hanging Leather Cord + Brass Tuning Key on Right-Rear Waist
  const keyAng = -Math.PI * 0.72;
  const cordX = Math.sin(keyAng) * (L.rWaist + 0.018 * S);
  const cordZ = Math.cos(keyAng) * (L.rWaist + 0.018 * S);
  const cordGeo = makeTaperedTube([
    [cordX, L.waistY + 0.010 * S, cordZ],
    [cordX * 1.18, L.waistY - 0.045 * S, cordZ * 1.18],
    [cordX * 1.24, L.waistY - 0.105 * S, cordZ * 1.24]
  ], [0.005 * S, 0.0045 * S, 0.004 * S], 10, 6);
  const cordMesh = markNamedPart(makeMesh('drum_tuning_key_cord', cordGeo, matLeather));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const keyHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  const keyShaftGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.007 * S, 0.030 * S], [0, 0.030 * S]], 8);
  const keyHead = makeMesh('drum_tuning_key_head', keyHeadGeo, matTrim);
  keyHead.position.set(cordX * 1.24, L.waistY - 0.112 * S, cordZ * 1.24);
  keyHead.rotation.y = keyAng;
  const keyShaft = makeMesh('drum_tuning_key_shaft', keyShaftGeo, matTrim);
  keyShaft.position.set(cordX * 1.24, L.waistY - 0.140 * S, cordZ * 1.24);
  animGroup.add(keyHead, keyShaft);
  keyHeadGeo.dispose();
  keyShaftGeo.dispose();

  // 8. Tuning Lug Casings, Tension Rods & Hex Bolts (Structure Knob: tuningLugCount)
  const lugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const boltHeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.016 * S, 6)));
  const lugY = L.standLift + L.shellH * 0.78;
  const rodTopY = L.hoopY + 0.022 * S;
  const rLug = L.rBowl + 0.006 * S;
  const rRod = L.rHoop + 0.004 * S;

  for (let i = 0; i < tuningLugCount; i++) {
    const ang = (i / tuningLugCount) * Math.PI * 2;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);

    const lug = makeMesh(`drum_lug_${i + 1}`, lugBodyGeo, matStand);
    lug.position.set(sinA * rLug, lugY, cosA * rLug);
    lug.rotation.y = ang;
    animGroup.add(lug);

    makeStrutBetween(
      `drum_tension_rod_${i + 1}`,
      [sinA * rRod, lugY + 0.014 * S, cosA * rRod],
      [sinA * rRod, rodTopY, cosA * rRod],
      0.0045 * S,
      matTrim,
      { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
    );

    const bolt = makeMesh(`drum_tuning_bolt_${i + 1}`, boltHeadGeo, matTrim);
    bolt.position.set(sinA * rRod, rodTopY + 0.008 * S, cosA * rRod);
    animGroup.add(bolt);
  }
  lugBodyGeo.dispose();
  boltHeadGeo.dispose();

  // 9. Optional Stage Tripod Floor Stand (Structure Knob: hasFloorStand)
  if (hasFloorStand) {
    const cradleY = L.standLift + L.shellH * 0.46;
    const rCradle = L.rWaist * 1.48;
    const hubY = L.standLift + 0.055 * S;

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, hubY - 0.024 * S],
      [0.036 * S, hubY - 0.024 * S],
      [0.042 * S, hubY],
      [0.036 * S, hubY + 0.024 * S],
      [0, hubY + 0.024 * S]
    ], 12));
    const hubMesh = markNamedPart(makeMesh('stand_center_hub', hubGeo, matStand));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const hubGem = makeMesh('stand_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matGlow, false);
    hubGem.position.set(0, hubY, 0.042 * S);
    animGroup.add(hubGem);

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCradle - 0.012 * S, cradleY - 0.014 * S],
      [rCradle + 0.012 * S, cradleY - 0.014 * S],
      [rCradle + 0.016 * S, cradleY],
      [rCradle + 0.012 * S, cradleY + 0.014 * S],
      [rCradle - 0.012 * S, cradleY + 0.014 * S]
    ], radialTrim));
    const cradleMesh = markNamedPart(makeMesh('stand_cradle_ring', cradleGeo, matStand));
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const footPadGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.026 * S, 0.018 * S],
      [0.018 * S, 0.030 * S],
      [0, 0.030 * S]
    ], 10);
    const bumperGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.022 * S, 0.008 * S, 1, 2.5);

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const footX = sinA * L.rStandFoot;
      const footZ = cosA * L.rStandFoot;
      const topX = sinA * rCradle;
      const topZ = cosA * rCradle;

      makeStrutBetween(
        `stand_leg_${i + 1}`,
        [footX, 0.018 * S, footZ],
        [topX, cradleY, topZ],
        [0.011 * S, 0.010 * S],
        matStand,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
      );

      makeStrutBetween(
        `stand_brace_${i + 1}`,
        [sinA * 0.032 * S, hubY, cosA * 0.032 * S],
        [footX * 0.64, hubY + 0.032 * S, footZ * 0.64],
        0.008 * S,
        matTrim,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
      );

      const pad = makeMesh(`stand_foot_pad_${i + 1}`, footPadGeo, matRubber);
      pad.position.set(footX, 0, footZ);
      animGroup.add(pad);

      const bumper = makeMesh(`stand_cradle_bumper_${i + 1}`, bumperGeo, matRubber);
      bumper.position.set(sinA * (rCradle - 0.012 * S), cradleY + 0.004 * S, cosA * (rCradle - 0.012 * S));
      bumper.rotation.y = ang;
      animGroup.add(bumper);
    }
    footPadGeo.dispose();
    bumperGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.headTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.headTopY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_goblet_drum',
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