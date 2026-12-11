// Asset: urban_street_bollard | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Illuminated civic street bollard with granite curb plinth, cast base flange, rubber impact collar,
// reflective bands, caged LED beacon gallery, municipal plaque, rear service hatch, and optional chain lugs.

export const meta = {
  id: 'urban_street_bollard',
  name: 'Urban Street Bollard',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'boundary_marker', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'bollard', 'city', 'lamp', 'sidewalk', 'civic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat crown of the bollard cap for small markers or perched props',
    slot_1: 'Left cast chain lug (+X) for connecting barrier chains or guide ropes',
    slot_2: 'Right cast chain lug (-X) for connecting barrier chains or guide ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_charcoal',
      options: ['civic_charcoal', 'heritage_bronze', 'safety_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    bandCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasChainLugs: {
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
      label: 'Civic Charcoal Bollard',
      values: { colorway: 'civic_charcoal', accentColor: '', bollardHeight: 0.96, bandCount: 2, hasChainLugs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Pedestrian Post',
      values: { colorway: 'civic_charcoal', accentColor: '', bollardHeight: 0.75, bandCount: 1, hasChainLugs: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heritage Boulevard Bollard',
      values: { colorway: 'heritage_bronze', accentColor: '', bollardHeight: 1.20, bandCount: 3, hasChainLugs: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Bollard',
      values: { colorway: 'civic_charcoal', accentColor: '#00E5FF', bollardHeight: 1.05, bandCount: 2, hasChainLugs: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Safety Zone Bollard',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', bollardHeight: 0.90, bandCount: 3, hasChainLugs: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'city_pedestrian_sign',
    'sidewalk_trash_bin',
    'cast_iron_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_charcoal', 'heritage_bronze', 'safety_yellow'], 'civic_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.75, 1.25, 0.96);
  const bandCount = clampInt(options.bandCount, 1, 3, 2);
  const hasChainLugs = options.hasChainLugs !== undefined ? Boolean(options.hasChainLugs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, bandCount, hasChainLugs, nightMode, scale: scaleVal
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
    civic_charcoal:  { body: '#3A414A', plinth: '#7A828E', trim: '#B8C4D0', reflective: '#E8EFF7', rubber: '#2E333B', led: '#00E5FF' },
    heritage_bronze: { body: '#4A3A2E', plinth: '#7A828E', trim: '#D4A24C', reflective: '#FFF6E5', rubber: '#332A24', led: '#FF9E2C' },
    safety_yellow:   { body: '#E6A825', plinth: '#525964', trim: '#3A414A', reflective: '#FFF6E5', rubber: '#2E333B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_charcoal;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = bollardHeight * S;
  const plinthW = 0.42 * S;
  const plinthH = 0.072 * S;
  const flangeH = 0.056 * S;
  const flangeTopY = plinthH + flangeH;
  const rBaseFlange = 0.152 * S;
  const rShaft = 0.095 * S;
  const bumperH = 0.078 * S;
  const capH = 0.088 * S;
  const lensH = Math.max(0.095 * S, totalH * 0.125);
  const lensTopY = totalH - capH;
  const lensBotY = lensTopY - lensH;
  const rLensCore = rShaft * 0.74;
  const rLensGlass = rShaft * 0.92;
  const rCapFlat = rShaft * 0.56;
  const plaqueY = flangeTopY + (lensBotY - flangeTopY) * 0.52;
  const hatchY = flangeTopY + (lensBotY - flangeTopY) * 0.36;
  const lugY = lensBotY - 0.075 * S;
  const rLugRing = 0.032 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, flangeH, flangeTopY,
    rBaseFlange, rShaft, bumperH, capH, lensH, lensTopY, lensBotY,
    rLensCore, rLensGlass, rCapFlat, plaqueY, hatchY, lugY, rLugRing,
    bandCount, hasChainLugs
  });

  const matPlinth = makeMat('mat_bollard_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_bollard_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matBody = makeMat('mat_bollard_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.70,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bollard_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matReflective = makeMat('mat_bollard_reflective', 'secondary_trim', {
    color: pal.reflective, roughness: 0.20, metalness: 0.16,
    emissive: pal.reflective, emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: pal.reflective, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.reflective, nightEmissiveIntensity: 0.42
  });
  const matGlass = makeMat('mat_bollard_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_bollard_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_charcoal;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bollard_plinth) matByName.mat_bollard_plinth.color.set(p.plinth);
    if (matByName.mat_bollard_rubber) matByName.mat_bollard_rubber.color.set(p.rubber);
    if (matByName.mat_bollard_body) matByName.mat_bollard_body.color.set(p.body);
    if (matByName.mat_bollard_trim) matByName.mat_bollard_trim.color.set(p.trim);
    if (matByName.mat_bollard_reflective) {
      matByName.mat_bollard_reflective.color.set(p.reflective);
      setDayEmissive(matByName.mat_bollard_reflective, p.reflective, 0.04);
      setNightEmissive(matByName.mat_bollard_reflective, p.reflective, 0.42);
    }
    if (matByName.mat_bollard_led) {
      matByName.mat_bollard_led.color.set(gHex);
      setDayEmissive(matByName.mat_bollard_led, gHex, 0.20);
      setNightEmissive(matByName.mat_bollard_led, gHex, 1.55);
    }
  });

  const latheSeg = lodSeg(24, 16);

  // 1. Granite curb plinth & 4 corner anchor bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('bollard_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 6);
  const plinthCorner = L.plinthW * 0.36;
  let pbIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pBolt = makeMesh(`plinth_bolt_${pbIdx++}`, plinthBoltGeo, matTrim);
      pBolt.position.set(sx * plinthCorner, L.plinthH + 0.002 * S, sz * plinthCorner);
      animGroup.add(pBolt);
    }
  }
  plinthBoltGeo.dispose();

  // 2. Stepped cast base flange & 6 hex anchor bolts
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.010 * S],
    [L.rBaseFlange, L.plinthH - 0.010 * S],
    [L.rBaseFlange, L.plinthH + L.flangeH * 0.42],
    [L.rBaseFlange * 0.92, L.plinthH + L.flangeH * 0.62],
    [L.rShaft * 1.24, L.plinthH + L.flangeH * 0.72],
    [L.rShaft * 1.18, L.flangeTopY + 0.008 * S],
    [0, L.flangeTopY + 0.008 * S]
  ], latheSeg));
  const flangeMesh = markNamedPart(makeMesh('bollard_flange', flangeGeo, matTrim));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 6);
  const anchorRingR = L.rBaseFlange * 0.80;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const aBolt = makeMesh(`flange_bolt_${i + 1}`, anchorBoltGeo, matBody);
    aBolt.position.set(Math.cos(ang) * anchorRingR, L.plinthH + L.flangeH * 0.64, Math.sin(ang) * anchorRingR);
    animGroup.add(aBolt);
  }
  anchorBoltGeo.dispose();

  // 3. Ribbed rubber impact bumper skirt
  const bumperY0 = L.flangeTopY - 0.006 * S;
  const bumperY1 = bumperY0 + L.bumperH;
  const bumperGeo = makeLatheProfile([
    [0, bumperY0],
    [L.rShaft * 1.18, bumperY0],
    [L.rShaft * 1.21, bumperY0 + L.bumperH * 0.28],
    [L.rShaft * 1.14, bumperY0 + L.bumperH * 0.50],
    [L.rShaft * 1.19, bumperY0 + L.bumperH * 0.72],
    [L.rShaft * 1.07, bumperY1],
    [0, bumperY1]
  ], latheSeg);
  const bumperMesh = markNamedPart(makeMesh('bollard_bumper_skirt', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 4. Sculpted primary bollard column with subtle entasis & lower lamp bezel
  const colY0 = bumperY1 - 0.015 * S;
  const colMidY = colY0 + (L.lensBotY - colY0) * 0.55;
  const columnGeo = makeLatheProfile([
    [0, colY0],
    [L.rShaft * 1.04, colY0],
    [L.rShaft * 1.02, colY0 + 0.04 * S],
    [L.rShaft, colMidY],
    [L.rShaft * 0.97, L.lensBotY - 0.028 * S],
    [L.rShaft * 1.05, L.lensBotY - 0.014 * S],
    [L.rShaft * 1.03, L.lensBotY + 0.006 * S],
    [0, L.lensBotY + 0.006 * S]
  ], latheSeg);
  const columnMesh = markNamedPart(makeMesh('bollard_column', columnGeo, matBody));
  animGroup.add(columnMesh);
  columnGeo.dispose();

  // 5. Reflective & trim collar bands (controlled by bandCount: 1..3)
  const bandZoneBot = bumperY1 + 0.065 * S;
  const bandZoneTop = L.lensBotY - 0.065 * S;
  const bandH = 0.036 * S;
  for (let b = 0; b < L.bandCount; b++) {
    const frac = L.bandCount === 1 ? 0.76 : (0.78 - b * 0.24);
    const by = bandZoneBot + (bandZoneTop - bandZoneBot) * frac;
    const isReflective = b % 2 === 0;
    const bandR = L.rShaft + (isReflective ? 0.009 : 0.011) * S;
    const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, by - bandH * 0.5],
      [L.rShaft * 0.94, by - bandH * 0.5],
      [bandR, by - bandH * 0.34],
      [bandR, by + bandH * 0.34],
      [L.rShaft * 0.94, by + bandH * 0.5],
      [0, by + bandH * 0.5]
    ], latheSeg));
    const bandMesh = markNamedPart(makeMesh(`bollard_band_${b + 1}`, bGeo, isReflective ? matReflective : matTrim));
    animGroup.add(bandMesh);
    bGeo.dispose();
  }

  // 6. Illuminated LED beacon gallery (emissive core + clear lens + 4 protective cage ribs)
  const ledCoreGeo = makeLatheProfile([
    [0, L.lensBotY - 0.006 * S],
    [L.rLensCore, L.lensBotY - 0.006 * S],
    [L.rLensCore * 1.04, L.lensBotY + L.lensH * 0.5],
    [L.rLensCore, L.lensTopY + 0.006 * S],
    [0, L.lensTopY + 0.006 * S]
  ], lodSeg(18, 12));
  const ledCoreMesh = markNamedPart(makeMesh('bollard_lens_core', ledCoreGeo, matLed, false));
  animGroup.add(ledCoreMesh);
  ledCoreGeo.dispose();

  const lensGlassGeo = makeLatheProfile([
    [0, L.lensBotY - 0.004 * S],
    [L.rLensGlass, L.lensBotY - 0.004 * S],
    [L.rLensGlass, L.lensTopY + 0.004 * S],
    [0, L.lensTopY + 0.004 * S]
  ], latheSeg);
  const lensGlassMesh = markNamedPart(makeMesh('bollard_lens_glass', lensGlassGeo, matGlass, false));
  animGroup.add(lensGlassMesh);
  lensGlassGeo.dispose();

  const rCage = L.rShaft * 0.99;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rx = Math.cos(ang) * rCage;
    const rz = Math.sin(ang) * rCage;
    makeStrutBetween(
      `bollard_cage_rib_${i + 1}`,
      [rx, L.lensBotY - 0.012 * S, rz],
      [rx, L.lensTopY + 0.012 * S, rz],
      [0.011 * S, 0.010 * S],
      matTrim,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 7. Domed protective crown cap & top-down circular civic emblem
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lensTopY - 0.008 * S],
    [L.rShaft * 1.04, L.lensTopY - 0.008 * S],
    [L.rShaft * 1.08, L.lensTopY + L.capH * 0.24],
    [L.rShaft * 1.02, L.lensTopY + L.capH * 0.52],
    [L.rShaft * 0.84, L.lensTopY + L.capH * 0.80],
    [L.rCapFlat, L.totalH],
    [0, L.totalH]
  ], latheSeg));
  const capMesh = markNamedPart(makeMesh('bollard_cap', capGeo, matBody));
  animGroup.add(capMesh);
  capGeo.dispose();

  const matTopEmblem = makeCanvasDecal('mat_bollard_top_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8EFF7';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx, cy + w * 0.24);
    ctx2d.moveTo(cx - w * 0.24, cy);
    ctx2d.lineTo(cx + w * 0.24, cy);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.30 });

  mountSurfaceDecal('bollard_top_emblem', capMesh, matTopEmblem, [L.rCapFlat * 1.72, L.rCapFlat * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Front municipal plaque & crisp civic zone stencil (+Z face)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108 * S, 0.064 * S, 0.036 * S, 0.008 * S, {
    segments: 2, smoothness: 2.4
  }));
  const frontPlaque = markNamedPart(makeMesh('bollard_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.plaqueY, L.rShaft - 0.008 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bollard_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EFF7';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE 04', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CIVIC WALK', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('bollard_front_decal', frontPlaque, matPlaqueDecal, [0.092 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Rear recessed maintenance hatch & diagnostic status dot (-Z face, back_34 detail)
  const hatchGeo = makeRecessedPanel(0.088 * S, 0.135 * S, 0.034 * S, 0.012 * S, 0.008 * S, 0.004 * S, {
    upAxis: '-z'
  });
  const rearHatch = markNamedPart(makeMesh('bollard_rear_hatch', hatchGeo, matTrim));
  rearHatch.position.set(0, L.hatchY, -(L.rShaft - 0.006 * S));
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  const lockGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  const rearLock = makeMesh('bollard_rear_lock', lockGeo, matBody);
  rearLock.rotation.x = Math.PI / 2;
  rearLock.position.set(0, L.hatchY + 0.032 * S, -(L.rShaft + 0.004 * S));
  animGroup.add(rearLock);
  lockGeo.dispose();

  const statusDotGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const rearStatus = makeMesh('bollard_rear_status', statusDotGeo, matLed, false);
  rearStatus.position.set(0, L.hatchY - 0.032 * S, -(L.rShaft + 0.004 * S));
  animGroup.add(rearStatus);
  statusDotGeo.dispose();

  // 10. Optional cast chain lugs & hanging barrier rings (±X)
  if (L.hasChainLugs) {
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.044 * S, 0.009 * S, 1, 2.5));
    const eyeletGeo = new THREE.TorusGeometry(0.020 * S, 0.007 * S, 8, 14);
    const dropRingGeo = new THREE.TorusGeometry(L.rLugRing, 0.0075 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const boss = markNamedPart(makeMesh(`bollard_lug_boss_${sideTag}`, bossGeo, matTrim));
      boss.position.set(sx * (L.rShaft + 0.004 * S), L.lugY, 0);
      animGroup.add(boss);

      const eyelet = makeMesh(`bollard_lug_eyelet_${sideTag}`, eyeletGeo, matTrim);
      eyelet.position.set(sx * (L.rShaft + 0.032 * S), L.lugY, 0);
      animGroup.add(eyelet);

      const dropRing = makeMesh(`bollard_chain_ring_${sideTag}`, dropRingGeo, matBody);
      dropRing.rotation.y = Math.PI / 2;
      dropRing.rotation.z = sx * 0.14;
      dropRing.position.set(sx * (L.rShaft + 0.042 * S), L.lugY - L.rLugRing * 0.92, 0);
      animGroup.add(dropRing);
    }
    bossGeo.dispose();
    eyeletGeo.dispose();
    dropRingGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rShaft + 0.052 * S, L.lugY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [-(L.rShaft + 0.052 * S), L.lugY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_bollard_body',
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