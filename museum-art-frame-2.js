// Asset: museum_art_frame | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Ornate Baroque museum gallery frame with hinged conservation cavity, 512px canvas artwork, brass plaque & optional picture light.
export const meta = {
  id: 'museum_art_frame',
  name: 'Museum Art Frame',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'gallery_display', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'frame', 'painting', 'art', 'gilded', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed velvet wall-safe cavity behind the hinged painting frame for hidden keys or artifacts',
    top_stack: 'Top center of frame crown for small gallery sensors or decorative toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_gilded',
      options: ['royal_gilded', 'ebony_gallery', 'antique_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    hasPictureLight: {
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
      label: 'Royal Gilded Masterpiece',
      values: { colorway: 'royal_gilded', accentColor: '', frameWidth: 1.06, hasPictureLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ebony Portrait',
      values: { colorway: 'ebony_gallery', accentColor: '', frameWidth: 0.75, hasPictureLight: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gallery Vault Frame',
      values: { colorway: 'royal_gilded', accentColor: '', frameWidth: 1.45, hasPictureLight: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'After-Hours Spotlight',
      values: { colorway: 'antique_bronze', accentColor: '#FF9E2C', frameWidth: 1.10, hasPictureLight: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Ebony Secret Safe',
      values: { colorway: 'ebony_gallery', accentColor: '#00E5FF', frameWidth: 1.25, hasPictureLight: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_display_pedestal',
    'velvet_stanchion_barrier',
    'gallery_viewing_bench',
    'antique_marble_bust'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_gilded', 'ebony_gallery', 'antique_bronze'], 'royal_gilded');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.75, 1.45, 1.06);
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasPictureLight, openAmount, nightMode, scale: S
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
    royal_gilded: {
      frame: '#D4A24C', wood: '#6A3E24', velvet: '#7E2430', brass: '#E2B456',
      iron: '#363D47', glow: '#FFAE42', skyTop: '#263B6A', skyMid: '#D97B48',
      skyBot: '#F7C97E', mtnFar: '#4C567A', mtnNear: '#2E3B4E', sun: '#FFF2B2'
    },
    ebony_gallery: {
      frame: '#2D3138', wood: '#3A3E46', velvet: '#243A52', brass: '#C8A55C',
      iron: '#242930', glow: '#FFE2A8', skyTop: '#1A2438', skyMid: '#3B5C7A',
      skyBot: '#8CB4C9', mtnFar: '#283A4E', mtnNear: '#192634', sun: '#EBF6FF'
    },
    antique_bronze: {
      frame: '#8A6B45', wood: '#4E3626', velvet: '#234D3C', brass: '#C79B50',
      iron: '#32383D', glow: '#FF9E2C', skyTop: '#1D3338', skyMid: '#48736B',
      skyBot: '#C9B382', mtnFar: '#2F4D4A', mtnNear: '#1F3330', sun: '#FFE7A3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_gilded;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = frameWidth * S;
  const frameH = frameWidth * 1.24 * S;
  const frameD = 0.088 * S;
  const moldingW = 0.115 * S;
  const innerW = frameW - moldingW * 2;
  const innerH = frameH - moldingW * 2;
  const artW = innerW - 0.040 * S;
  const artH = innerH - 0.040 * S;
  const backBoxW = frameW - 0.060 * S;
  const backBoxH = frameH - 0.060 * S;
  const backBoxD = 0.084 * S;
  const centerY = frameH * 0.5 + 0.012 * S;
  const hingeX = -frameW * 0.5 + 0.014 * S;
  const hingeZ = 0.004 * S;
  const doorCx = frameW * 0.5 - 0.014 * S;
  const doorCz = frameD * 0.5 - 0.004 * S;

  const L = strictLayout({
    S, frameW, frameH, frameD, moldingW, innerW, innerH, artW, artH,
    backBoxW, backBoxH, backBoxD, centerY, hingeX, hingeZ, doorCx, doorCz
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matFrameGold = makeMat('mat_frame_gold', 'metal_hardware', {
    color: pal.frame, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_frame_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_frame_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_frame_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_frame_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.18, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_frame_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_gilded;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_gold) matByName.mat_frame_gold.color.set(p.frame);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_velvet) matByName.mat_frame_velvet.color.set(p.velvet);
    if (matByName.mat_frame_brass) matByName.mat_frame_brass.color.set(p.brass);
    if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
    if (matByName.mat_frame_lamp_glow) {
      matByName.mat_frame_lamp_glow.color.set(g);
      setDayEmissive(matByName.mat_frame_lamp_glow, g, 0.22);
      setNightEmissive(matByName.mat_frame_lamp_glow, g, 1.55);
    }
  });

  // --- Static Wall-Mount Conservation Housing & Hidden Safe Cavity ---
  const backHousingGeo = makeRecessedPanel(L.backBoxW, L.backBoxH, L.backBoxD, 0.048 * S, L.backBoxD * 0.68, 0.010 * S, { upAxis: '+z' });
  const backHousing = markNamedPart(makeMesh('frame_back_housing', backHousingGeo, matWood));
  backHousing.position.set(0, L.centerY, -L.backBoxD * 0.5);
  animGroup.add(backHousing);
  backHousingGeo.dispose();

  const safeVelvetGeo = makeRoundedBox(L.backBoxW - 0.104 * S, L.backBoxH - 0.104 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const safeVelvet = markNamedPart(makeMesh('safe_velvet_liner', safeVelvetGeo, matVelvet));
  safeVelvet.position.set(0, L.centerY, -L.backBoxD + 0.032 * S);
  animGroup.add(safeVelvet);
  safeVelvetGeo.dispose();

  const safeShelfGeo = makeRoundedBox(L.backBoxW - 0.12 * S, 0.018 * S, L.backBoxD * 0.56, 0.004 * S, 1, 2.5);
  const safeShelf = makeMesh('safe_interior_shelf', safeShelfGeo, matWood);
  safeShelf.position.set(0, L.centerY - L.backBoxH * 0.18, -L.backBoxD * 0.42);
  animGroup.add(safeShelf);
  safeShelfGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`safe_shelf_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
    clip.position.set(sx * (L.backBoxW * 0.28), L.centerY - L.backBoxH * 0.18 - 0.018 * S, -L.backBoxD * 0.56);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.078 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const latchCatch = makeMesh('frame_security_latch', latchGeo, matBrass);
  latchCatch.position.set(L.backBoxW * 0.5 - 0.022 * S, L.centerY, -0.006 * S);
  animGroup.add(latchCatch);
  latchGeo.dispose();

  const statusLed = makeMesh('frame_security_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
  statusLed.position.set(L.backBoxW * 0.5 - 0.022 * S, L.centerY + 0.024 * S, 0.008 * S);
  animGroup.add(statusLed);

  // --- Back 3/4 Gallery Mounting Hardware (French Cleat, D-Rings, Wire, Corner Braces, Archive Tag) ---
  const cleatW = L.backBoxW * 0.72;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(cleatW, 0.052 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const cleatBar = markNamedPart(makeMesh('rear_french_cleat', cleatGeo, matIron));
  cleatBar.position.set(0, L.centerY + L.backBoxH * 0.28, -L.backBoxD - 0.006 * S);
  animGroup.add(cleatBar);
  cleatGeo.dispose();

  const bumperGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = makeMesh(`rear_wall_bumper_${tag}`, bumperGeo, matIron);
    bumper.position.set(sx * (L.backBoxW * 0.34), L.centerY - L.backBoxH * 0.36, -L.backBoxD - 0.005 * S);
    animGroup.add(bumper);

    const dRing = makeMesh(`rear_wire_ring_${tag}`, dRingGeo, matBrass);
    dRing.position.set(sx * (L.backBoxW * 0.38), L.centerY + L.backBoxH * 0.14, -L.backBoxD - 0.006 * S);
    animGroup.add(dRing);

    for (const sy of [-1, 1]) {
      const brace = makeMesh(`rear_corner_brace_${tag}_${sy > 0 ? 't' : 'b'}`, braceGeo, matIron);
      brace.position.set(sx * (L.backBoxW * 0.5 - 0.044 * S), L.centerY + sy * (L.backBoxH * 0.5 - 0.044 * S), -L.backBoxD - 0.003 * S);
      animGroup.add(brace);
    }
  }
  bumperGeo.dispose(); braceGeo.dispose(); dRingGeo.dispose();

  makeStrutBetween(
    'rear_hanging_wire_l',
    [L.backBoxW * 0.38, L.centerY + L.backBoxH * 0.14, -L.backBoxD - 0.008 * S],
    [0, L.centerY + L.backBoxH * 0.22, -L.backBoxD - 0.010 * S],
    0.0035 * S, matBrass, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
  );
  makeStrutBetween(
    'rear_hanging_wire_r',
    [-L.backBoxW * 0.38, L.centerY + L.backBoxH * 0.14, -L.backBoxD - 0.008 * S],
    [0, L.centerY + L.backBoxH * 0.22, -L.backBoxD - 0.010 * S],
    0.0035 * S, matBrass, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
  );

  const matArchiveLabel = makeCanvasDecal('mat_archive_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3EAD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E5A44';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2A221B';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MUSEUM ARCHIVE', w * 0.5, 44, w - 28);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('CAT. NO. MG-042-A', w * 0.5, 76, w - 28);
    ctx2d.fillStyle = '#8C2D2D';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('CONSERVATION CERTIFIED', w * 0.5, 104, w - 28);
  }, { width: 256, height: 128, roughness: 0.82, metalness: 0.0, transparent: false });
  mountSurfaceDecal('rear_archive_tag', backHousing, matArchiveLabel, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- Twin Sculpted Brass Barrel Hinges on Left Edge (-X) ---
  const hingeGeo = makeLatheProfile([
    [0, -0.042 * S], [0.010 * S, -0.042 * S], [0.014 * S, -0.032 * S],
    [0.014 * S, 0.032 * S], [0.010 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const [hi, hy] of [[1, L.centerY + L.frameH * 0.30], [2, L.centerY - L.frameH * 0.30]]) {
    const knuckle = makeMesh(`frame_hinge_barrel_${hi}`, hingeGeo, matBrass);
    knuckle.position.set(L.hingeX, hy, L.hingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // --- Articulated Hinged Art Frame (Zeroed Rest Pose) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.centerY, L.hingeZ], {
    role: 'frame_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const outerFrameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.moldingW, L.frameD * 0.56, 0.018 * S, { upAxis: '+z' })
  );
  const outerFrame = markNamedPart(makeMesh('frame_outer_molding', outerFrameGeo, matFrameGold));
  outerFrame.position.set(L.doorCx, 0, L.doorCz);
  doorOff.add(outerFrame);
  outerFrameGeo.dispose();

  const innerLinerGeo = makeRecessedPanel(
    L.innerW + 0.044 * S, L.innerH + 0.044 * S, L.frameD * 0.42, 0.022 * S, L.frameD * 0.34, 0.006 * S, { upAxis: '+z' }
  );
  const innerLiner = markNamedPart(makeMesh('frame_velvet_fillet', innerLinerGeo, matVelvet));
  innerLiner.position.set(L.doorCx, 0, L.doorCz + L.frameD * 0.16);
  doorOff.add(innerLiner);
  innerLinerGeo.dispose();

  const doorBackGeo = makeRoundedBox(L.frameW - 0.056 * S, L.frameH - 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const doorBack = makeMesh('frame_door_backing', doorBackGeo, matWood);
  doorBack.position.set(L.doorCx, 0, L.doorCz - L.frameD * 0.5 + 0.008 * S);
  doorOff.add(doorBack);
  doorBackGeo.dispose();

  // Inner gilded bead trim around artwork aperture
  const beadThick = 0.014 * S;
  const beadZ = L.doorCz + L.frameD * 0.39;
  const beadHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.artW + beadThick * 2, beadThick, 0.016 * S, 0.004 * S, 1, smoothVal));
  const beadVGeo = bakeConvexEdgeHighlight(makeRoundedBox(beadThick, L.artH, 0.016 * S, 0.004 * S, 1, smoothVal));
  for (const sy of [-1, 1]) {
    const bH = makeMesh(`frame_inner_bead_${sy > 0 ? 't' : 'b'}`, beadHGeo, matBrass);
    bH.position.set(L.doorCx, sy * (L.artH * 0.5 + beadThick * 0.5), beadZ);
    doorOff.add(bH);
  }
  for (const sx of [-1, 1]) {
    const bV = makeMesh(`frame_inner_bead_${sx > 0 ? 'l' : 'r'}`, beadVGeo, matBrass);
    bV.position.set(L.doorCx + sx * (L.artW * 0.5 + beadThick * 0.5), 0, beadZ);
    doorOff.add(bV);
  }
  beadHGeo.dispose(); beadVGeo.dispose();

  // Sculpted Baroque Top Crown Pediment & Corner Rosettes
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.17 * S, -0.024 * S], [0.17 * S, -0.024 * S], [0.14 * S, 0.016 * S],
      [0.075 * S, 0.044 * S], [0, 0.068 * S], [-0.075 * S, 0.044 * S], [-0.14 * S, 0.016 * S]
    ],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const crownCrest = markNamedPart(makeMesh('frame_crown_crest', crownGeo, matBrass));
  crownCrest.position.set(L.doorCx, L.frameH * 0.5 + 0.012 * S, L.doorCz + L.frameD * 0.16);
  doorOff.add(crownCrest);
  crownGeo.dispose();

  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0.056 * S], [0.036 * S, 0.036 * S], [0.056 * S, 0],
      [0.036 * S, -0.036 * S], [0, -0.056 * S], [-0.036 * S, -0.036 * S],
      [-0.056 * S, 0], [-0.036 * S, 0.036 * S]
    ],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const bossGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`;
      const rx = L.doorCx + sx * (L.frameW * 0.5 - L.moldingW * 0.5);
      const ry = sy * (L.frameH * 0.5 - L.moldingW * 0.5);
      const ros = makeMesh(`frame_corner_rosette_${tag}`, rosetteGeo, matBrass);
      ros.position.set(rx, ry, L.doorCz + L.frameD * 0.5 + 0.006 * S);
      const boss = makeMesh(`frame_corner_boss_${tag}`, bossGeo, matFrameGold);
      boss.position.set(rx, ry, L.doorCz + L.frameD * 0.5 + 0.016 * S);
      doorOff.add(ros, boss);
    }
    const clasp = makeMesh(`frame_side_clasp_${sx > 0 ? 'r' : 'l'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.092 * S, 0.022 * S, 0.007 * S, 2, smoothVal)), matBrass);
    clasp.position.set(L.doorCx + sx * (L.frameW * 0.5 - L.moldingW * 0.5), 0, L.doorCz + L.frameD * 0.5 + 0.007 * S);
    doorOff.add(clasp);
  }
  rosetteGeo.dispose(); bossGeo.dispose();

  // --- 512px Procedural Museum Canvas Painting & Protective Glass ---
  const canvasGeo = makeRoundedBox(L.artW, L.artH, 0.016 * S, 0.003 * S, 1, 2.5);
  const canvasBoard = markNamedPart(makeMesh('frame_canvas_board', canvasGeo, matWood));
  canvasBoard.position.set(L.doorCx, 0, L.doorCz - L.frameD * 0.02);
  doorOff.add(canvasBoard);
  canvasGeo.dispose();

  const matArtwork = makeCanvasDecal('mat_gallery_artwork', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h * 0.64);
    grad.addColorStop(0, pal.skyTop);
    grad.addColorStop(0.55, pal.skyMid);
    grad.addColorStop(1, pal.skyBot);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Sun / moon glow disk
    ctx2d.fillStyle = pal.sun;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.64, h * 0.34, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();

    // Soft stylized clouds
    ctx2d.fillStyle = 'rgba(255, 248, 232, 0.28)';
    for (const [cx, cy, rx, ry] of [[0.28, 0.24, 0.18, 0.045], [0.76, 0.20, 0.14, 0.036], [0.46, 0.38, 0.22, 0.032]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * cx, h * cy, w * rx, h * ry, 0, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Distant mountain range
    ctx2d.fillStyle = pal.mtnFar;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.64);
    ctx2d.lineTo(w * 0.20, h * 0.44);
    ctx2d.lineTo(w * 0.42, h * 0.56);
    ctx2d.lineTo(w * 0.66, h * 0.40);
    ctx2d.lineTo(w * 0.88, h * 0.52);
    ctx2d.lineTo(w, h * 0.47);
    ctx2d.lineTo(w, h * 0.66);
    ctx2d.lineTo(0, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();

    // Foreground hills
    ctx2d.fillStyle = pal.mtnNear;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.25, h * 0.53, w * 0.52, h * 0.65);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.55, w, h * 0.66);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Lake reflection band
    const lakeGrad = ctx2d.createLinearGradient(0, h * 0.66, 0, h);
    lakeGrad.addColorStop(0, pal.skyMid);
    lakeGrad.addColorStop(0.45, pal.mtnFar);
    lakeGrad.addColorStop(1, pal.mtnNear);
    ctx2d.fillStyle = lakeGrad;
    ctx2d.fillRect(0, h * 0.66, w, h * 0.34);

    // Sun shimmer ripples on water
    ctx2d.fillStyle = pal.sun;
    for (let i = 0; i < 9; i++) {
      const ry = h * (0.69 + i * 0.032);
      const rw = w * (0.16 - i * 0.011);
      ctx2d.globalAlpha = 0.62 - i * 0.05;
      ctx2d.fillRect(w * 0.64 - rw * 0.5, ry, rw, 5);
    }
    ctx2d.globalAlpha = 1.0;

    // Stylized sailboat silhouette
    ctx2d.fillStyle = '#1B2028';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.77);
    ctx2d.lineTo(w * 0.44, h * 0.77);
    ctx2d.lineTo(w * 0.41, h * 0.80);
    ctx2d.lineTo(w * 0.32, h * 0.80);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.37, h * 0.58);
    ctx2d.lineTo(w * 0.43, h * 0.75);
    ctx2d.lineTo(w * 0.37, h * 0.75);
    ctx2d.closePath();
    ctx2d.fill();

    // Subtle canvas weave & vignette border
    ctx2d.strokeStyle = 'rgba(30, 20, 12, 0.32)';
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(0, 0, w, h);
  }, { width: 512, height: 512, roughness: 0.56, metalness: 0.02, transparent: false });

  mountSurfaceDecal('frame_artwork_decal', canvasBoard, matArtwork, [L.artW * 0.985, L.artH * 0.985], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: doorOff
  });

  const glassGeo = makeRoundedBox(L.artW + 0.010 * S, L.artH + 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const glassPane = markNamedPart(makeMesh('frame_glazing_pane', glassGeo, matGlass, false));
  glassPane.position.set(L.doorCx, 0, L.doorCz + L.frameD * 0.24);
  doorOff.add(glassPane);
  glassGeo.dispose();

  // --- Brass Museum Nameplate Plaque on Lower Frame Rail ---
  const plaqueW = Math.min(0.28 * S, L.frameW * 0.42);
  const plaqueH = 0.062 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.005 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('frame_museum_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(L.doorCx, -L.frameH * 0.5 + L.moldingW * 0.5, L.doorCz + L.frameD * 0.5 + 0.009 * S);
  doorOff.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C99B44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B3314';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2A1B0A';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SOLSTICE HARBOR', w * 0.5, 52, w - 32);
    ctx2d.font = '16px serif';
    ctx2d.fillText('OIL ON CANVAS · 1892', w * 0.5, 88, w - 32);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

  mountSurfaceDecal('frame_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: doorOff
  });

  // --- Optional Brass Museum Picture Light (Mounted on Top Rail, Swings Cleanly with Frame) ---
  if (hasPictureLight) {
    const lampSpan = Math.min(0.42 * S, L.frameW * 0.52);
    const armHalfX = lampSpan * 0.34;
    const mountY = L.frameH * 0.5 - 0.018 * S;
    const hoodY = L.frameH * 0.5 + 0.105 * S;
    const hoodZ = L.doorCz + L.frameD * 0.5 + 0.165 * S;

    const mountBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampSpan * 0.82, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.6));
    const mountBar = makeMesh('lamp_mount_bar', mountBarGeo, matBrass);
    mountBar.position.set(L.doorCx, mountY, L.doorCz - L.frameD * 0.12);
    doorOff.add(mountBar);
    mountBarGeo.dispose();

    for (const sx of [-1, 1]) {
      const ax = L.doorCx + sx * armHalfX;
      const armGeo = makeTaperedTube(
        [
          [ax, mountY, L.doorCz - L.frameD * 0.12],
          [ax, mountY + 0.10 * S, L.doorCz - 0.01 * S],
          [ax, hoodY + 0.038 * S, L.doorCz + L.frameD * 0.5 + 0.06 * S],
          [ax, hoodY + 0.008 * S, hoodZ - 0.016 * S]
        ],
        [0.009 * S, 0.008 * S, 0.0075 * S, 0.008 * S],
        12, 8
      );
      const arm = makeMesh(`lamp_swan_arm_${sx > 0 ? 'r' : 'l'}`, armGeo, matBrass);
      doorOff.add(arm);
      armGeo.dispose();
    }

    const hoodGeo = makeLatheProfile([
      [0, -lampSpan * 0.5], [0.026 * S, -lampSpan * 0.5], [0.032 * S, -lampSpan * 0.44],
      [0.032 * S, lampSpan * 0.44], [0.026 * S, lampSpan * 0.5], [0, lampSpan * 0.5]
    ], 12);
    const hoodMesh = markNamedPart(makeMesh('lamp_reflector_hood', hoodGeo, matBrass));
    hoodMesh.rotation.z = Math.PI * 0.5;
    hoodMesh.position.set(L.doorCx, hoodY, hoodZ);
    doorOff.add(hoodMesh);
    hoodGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`lamp_finial_${sx > 0 ? 'r' : 'l'}`, finialGeo, matFrameGold);
      fin.position.set(L.doorCx + sx * (lampSpan * 0.5 + 0.008 * S), hoodY, hoodZ);
      doorOff.add(fin);
    }
    finialGeo.dispose();

    const bulbGeo = makeRoundedBox(lampSpan * 0.84, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const bulbBar = markNamedPart(makeMesh('lamp_diffuser_bar', bulbGeo, matGlow, false));
    bulbBar.position.set(L.doorCx, hoodY - 0.024 * S, hoodZ - 0.008 * S);
    bulbBar.rotation.x = 0.38;
    doorOff.add(bulbBar);
    bulbGeo.dispose();
  }

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.centerY - L.backBoxH * 0.16, -L.backBoxD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', doorOff, [L.doorCx, L.frameH * 0.5 + 0.08 * S, L.doorCz], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(backHousing, {
    name: 'col_frame_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOff, {
    name: 'col_frame_door',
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