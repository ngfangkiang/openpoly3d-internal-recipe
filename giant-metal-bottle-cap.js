// Asset: giant_metal_bottle_cap | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Oversized crimped tinplate crown bottle cap prop with hollow cork-lined underside, embossed medallion & optional utility lugs.
export const meta = {
  id: 'giant_metal_bottle_cap',
  name: 'Giant Metal Bottle Cap',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'cover_obstacle', 'customizable_colorway'],
  sceneTags: ['debris', 'bottle_cap', 'metal', 'giant', 'retro', 'prop', 'micro_world'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top medallion center for stacking miniature props, crates, or pickups',
    front_entry: 'Front outer rim anchor for attaching hazard tags or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cola',
      options: ['crimson_cola', 'citrus_lime', 'cobalt_spark']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.00,
      max: 1.90,
      step: 0.05
    },
    crimpCount: {
      type: 'number',
      group: 'structure',
      default: 21,
      min: 16,
      max: 24,
      step: 1
    },
    hasUtilityLugs: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Cola Crown',
      values: { colorway: 'crimson_cola', accentColor: '', capDiameter: 1.40, crimpCount: 21, hasUtilityLugs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Citrus Cap',
      values: { colorway: 'citrus_lime', accentColor: '', capDiameter: 1.00, crimpCount: 16, hasUtilityLugs: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Colossal Cobalt Shield Cap',
      values: { colorway: 'cobalt_spark', accentColor: '', capDiameter: 1.90, crimpCount: 24, hasUtilityLugs: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Beacon Soda Cap',
      values: { colorway: 'cobalt_spark', accentColor: '#00E5FF', capDiameter: 1.45, crimpCount: 21, hasUtilityLugs: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Lime Cap',
      values: { colorway: 'citrus_lime', accentColor: '#FF9E2C', capDiameter: 1.65, crimpCount: 18, hasUtilityLugs: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_soda_pull_tab',
    'crushed_tin_can_cover',
    'oversized_brass_paperclip',
    'discarded_matchbox_shelter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cola', 'citrus_lime', 'cobalt_spark'], 'crimson_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capDiameter = clamp(options.capDiameter, 1.00, 1.90, 1.40);
  const crimpCount = clampInt(options.crimpCount, 16, 24, 21);
  const hasUtilityLugs = options.hasUtilityLugs !== undefined ? Boolean(options.hasUtilityLugs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, capDiameter, crimpCount, hasUtilityLugs, nightMode, scale: scaleVal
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
    crimson_cola: { paint: '#C93B4B', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', cork: '#B8895A', glow: '#FF9E2C', decalBg: '#B62D3D', decalRing: '#FFF6E5' },
    citrus_lime:  { paint: '#3B8C5A', steel: '#C2CDD8', iron: '#384048', brass: '#E0AE4F', cork: '#B58657', glow: '#A8FF3E', decalBg: '#2E7549', decalRing: '#FFF6E5' },
    cobalt_spark: { paint: '#2F6FD6', steel: '#B6C4D4', iron: '#343C47', brass: '#D8A852', cork: '#B38558', glow: '#00E5FF', decalBg: '#2359B5', decalRing: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cola;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = capDiameter * 0.5 * S;
  const capH = capDiameter * 0.215 * S;
  const shoulderY = capH * 0.76;
  const rSkirtBot = rOuter * 0.96;
  const rSkirtTop = rOuter * 0.84;
  const rShoulder = rOuter * 0.805;
  const rTopFlat = rOuter * 0.76;
  const rInnerWall = rSkirtTop - 0.042 * S;
  const innerCeilY = capH - 0.048 * S;
  const rEmbossRing = rTopFlat - 0.046 * S;
  const rDecal = rEmbossRing - 0.036 * S;
  const skirtTilt = Math.atan2(rSkirtBot - rSkirtTop, shoulderY - 0.016 * S);

  const L = strictLayout({
    S,
    crimpCount,
    hasUtilityLugs,
    rOuter,
    capH,
    shoulderY,
    rSkirtBot,
    rSkirtTop,
    rShoulder,
    rTopFlat,
    rInnerWall,
    innerCeilY,
    rEmbossRing,
    rDecal,
    skirtTilt
  });

  const matPaint = makeMat('mat_cap_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.28,
    metalness: 0.44,
    hdrMetalness: 0.74,
    clearcoat: 0.42,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_cap_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_cap_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_cap_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_cap_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matRubber = makeMat('mat_cap_rubber', 'secondary_trim', {
    color: '#2E333B',
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_cap_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cola;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cap_paint) matByName.mat_cap_paint.color.set(p.paint);
    if (matByName.mat_cap_steel) matByName.mat_cap_steel.color.set(p.steel);
    if (matByName.mat_cap_iron) matByName.mat_cap_iron.color.set(p.iron);
    if (matByName.mat_cap_brass) matByName.mat_cap_brass.color.set(p.brass);
    if (matByName.mat_cap_cork) matByName.mat_cap_cork.color.set(p.cork);
    if (matByName.mat_cap_emissive) {
      matByName.mat_cap_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_cap_emissive, gHex, 0.18);
      setNightEmissive(matByName.mat_cap_emissive, gHex, 1.35);
    }
  });

  // Primary: Watertight stamped crown dome with hollow underside cavity
  const crownProfile = [
    [0, L.innerCeilY],
    [L.rInnerWall, L.innerCeilY],
    [L.rSkirtBot - 0.038 * S, 0.012 * S],
    [L.rSkirtBot - 0.018 * S, 0],
    [L.rSkirtBot, 0.016 * S],
    [L.rSkirtTop, L.shoulderY],
    [L.rShoulder, L.capH - 0.016 * S],
    [L.rTopFlat, L.capH],
    [0, L.capH]
  ];
  const crownGeo = makeLatheProfile(crownProfile, 36, null, 38);
  const crownMesh = markNamedPart(makeMesh('cap_crown_dome', crownGeo, matPaint));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Underside cork sealing liner + rubber gasket ring (tucked cleanly inside hollow cavity)
  const linerH = 0.026 * S;
  const rLiner = L.rInnerWall - 0.014 * S;
  const linerProfile = [
    [0, L.innerCeilY - linerH],
    [rLiner - 0.012 * S, L.innerCeilY - linerH],
    [rLiner, L.innerCeilY - linerH * 0.45],
    [rLiner, L.innerCeilY - 0.004 * S],
    [0, L.innerCeilY - 0.004 * S]
  ];
  const linerGeo = makeLatheProfile(linerProfile, 28, null, 35);
  const linerMesh = markNamedPart(makeMesh('cap_cork_liner', linerGeo, matCork));
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(rLiner - 0.010 * S, 0.013 * S, 8, 28);
  const gasketMesh = markNamedPart(makeMesh('cap_gasket_ring', gasketGeo, matRubber));
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.innerCeilY - linerH + 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Secondary: Bare steel rolled shoulder bead, bottom lip trim, and top embossed frame ring
  const shoulderBeadGeo = new THREE.TorusGeometry(L.rSkirtTop + 0.003 * S, 0.013 * S, 8, 32);
  const shoulderBead = markNamedPart(makeMesh('cap_shoulder_bead', shoulderBeadGeo, matSteel));
  shoulderBead.rotation.x = Math.PI * 0.5;
  shoulderBead.position.set(0, L.shoulderY, 0);
  animGroup.add(shoulderBead);
  shoulderBeadGeo.dispose();

  const embossRingGeo = new THREE.TorusGeometry(L.rEmbossRing, 0.011 * S, 8, 32);
  const embossRing = markNamedPart(makeMesh('cap_emboss_ring', embossRingGeo, matSteel));
  embossRing.rotation.x = Math.PI * 0.5;
  embossRing.position.set(0, L.capH + 0.002 * S, 0);
  animGroup.add(embossRing);
  embossRingGeo.dispose();

  // Secondary: Crimped corrugated skirt flutes (21-tooth crown silhouette)
  const skirtSlantH = Math.hypot(L.rSkirtBot - L.rSkirtTop, L.shoulderY - 0.014 * S) + 0.010 * S;
  const fluteArcPitch = (2 * Math.PI * L.rSkirtBot) / L.crimpCount;
  const fluteW = fluteArcPitch * 0.44;
  const fluteD = 0.068 * S;
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    fluteW,
    skirtSlantH,
    fluteD,
    Math.min(fluteW * 0.34, 0.018 * S),
    1,
    2.4,
    0.72
  ));
  const rFluteMid = (L.rSkirtTop + L.rSkirtBot) * 0.5 + 0.008 * S;
  const yFluteMid = (L.shoulderY + 0.016 * S) * 0.5;

  for (let i = 0; i < L.crimpCount; i++) {
    const ang = (i / L.crimpCount) * Math.PI * 2;
    const flute = makeMesh(`cap_crimp_flute_${i + 1}`, fluteGeo, i % 2 === 0 ? matSteel : matPaint);
    flute.position.set(Math.sin(ang) * rFluteMid, yFluteMid, Math.cos(ang) * rFluteMid);
    flute.rotation.order = 'YXZ';
    flute.rotation.y = ang;
    flute.rotation.x = -L.skirtTilt;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // Tertiary: High-res circular vintage soda medallion decal mounted cleanly inside the embossed ring
  const matMedallionDecal = makeCanvasDecal('mat_cap_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.49;

    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Sunburst rays
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.14)';
    for (let r = 0; r < 16; r++) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      ctx2d.arc(0, 0, rad * 0.92, (r * Math.PI) / 8, (r * Math.PI) / 8 + Math.PI / 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Double cream vintage border rings
    ctx2d.strokeStyle = pal.decalRing;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.81, 0, Math.PI * 2);
    ctx2d.stroke();

    // Center cream banner ribbon
    ctx2d.fillStyle = pal.decalRing;
    ctx2d.fillRect(cx - rad * 0.72, cy - rad * 0.22, rad * 1.44, rad * 0.44);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(cx - rad * 0.70, cy - rad * 0.20, rad * 1.40, rad * 0.40);

    // Bold retro typography with explicit maxWidth
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.font = '900 76px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIZZ POP', cx, cy + 2, rad * 1.24);

    ctx2d.fillStyle = pal.decalRing;
    ctx2d.font = '700 32px sans-serif';
    ctx2d.fillText('SUPER SPARKLING', cx, cy - rad * 0.42, rad * 1.05);
    ctx2d.fillText('EST. 1954 · CROWN', cx, cy + rad * 0.44, rad * 1.05);

    // Accent stars
    ctx2d.fillStyle = '#D4A24C';
    for (const sy of [-0.62, 0.62]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + rad * sy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.18
  });

  mountSurfaceDecal('cap_top_medallion', crownMesh, matMedallionDecal, [L.rDecal * 2, L.rDecal * 2], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Hero Asymmetry: Opener pry-crease bracket & bent lip tab at +38 deg
  const pryAng = (38 * Math.PI) / 180;
  const pryPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, -0.026 * S], [0.085 * S, -0.026 * S], [0.068 * S, 0.032 * S], [-0.068 * S, 0.032 * S]],
    0.026 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const pryPlate = markNamedPart(makeMesh('cap_pry_bracket', pryPlateGeo, matBrass));
  pryPlate.position.set(
    Math.sin(pryAng) * (L.rSkirtTop + 0.012 * S),
    L.shoulderY + 0.014 * S,
    Math.cos(pryAng) * (L.rSkirtTop + 0.012 * S)
  );
  pryPlate.rotation.order = 'YXZ';
  pryPlate.rotation.y = pryAng;
  pryPlate.rotation.x = -0.35;
  animGroup.add(pryPlate);
  pryPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [rIdx, rxOff] of [[-0.048 * S], [0.048 * S]].entries()) {
    const sign = rIdx === 0 ? -1 : 1;
    const angR = pryAng + (sign * 0.048 * S) / L.rSkirtTop;
    const pryRivet = makeMesh(`cap_pry_rivet_${rIdx + 1}`, rivetGeo, matSteel);
    pryRivet.position.set(
      Math.sin(angR) * (L.rSkirtTop + 0.024 * S),
      L.shoulderY + 0.020 * S,
      Math.cos(angR) * (L.rSkirtTop + 0.024 * S)
    );
    animGroup.add(pryRivet);
    void rxOff;
  }

  // Localized emissive indicator gem on the pry-bracket (ensures crisp night_or_state glow in all presets)
  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const pryPip = markNamedPart(makeMesh('cap_pry_beacon_pip', pipGeo, matEmissive, false));
  pryPip.position.set(
    Math.sin(pryAng) * (L.rSkirtTop + 0.024 * S),
    L.shoulderY + 0.028 * S,
    Math.cos(pryAng) * (L.rSkirtTop + 0.024 * S)
  );
  animGroup.add(pryPip);

  // Structural Knob: Optional 3 bolted heavy iron utility tie-down lugs + D-ring handles
  if (L.hasUtilityLugs) {
    const lugSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.088 * S, 0.014 * S, 1, 2.5));
    const dRingGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 14);
    const lugAngles = [0, (120 * Math.PI) / 180, (240 * Math.PI) / 180];

    for (let li = 0; li < lugAngles.length; li++) {
      const la = lugAngles[li];
      const rLug = L.rSkirtTop + 0.022 * S;
      const yLug = L.shoulderY - 0.016 * S;

      const saddle = markNamedPart(makeMesh(`cap_utility_lug_${li + 1}`, lugSaddleGeo, matIron));
      saddle.position.set(Math.sin(la) * rLug, yLug, Math.cos(la) * rLug);
      saddle.rotation.order = 'YXZ';
      saddle.rotation.y = la;
      saddle.rotation.x = -L.skirtTilt * 0.65;
      animGroup.add(saddle);

      const dRing = makeMesh(`cap_lug_ring_${li + 1}`, dRingGeo, matSteel);
      dRing.position.set(
        Math.sin(la) * (rLug + 0.052 * S),
        yLug - 0.012 * S,
        Math.cos(la) * (rLug + 0.052 * S)
      );
      dRing.rotation.order = 'YXZ';
      dRing.rotation.y = la;
      dRing.rotation.x = Math.PI * 0.32;
      animGroup.add(dRing);

      for (const boltSide of [-1, 1]) {
        const ba = la + (boltSide * 0.052 * S) / rLug;
        const bolt = makeMesh(`cap_lug_bolt_${li + 1}_${boltSide > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        bolt.position.set(
          Math.sin(ba) * (rLug + 0.036 * S),
          yLug + 0.022 * S,
          Math.cos(ba) * (rLug + 0.036 * S)
        );
        animGroup.add(bolt);
      }

      const lugPip = makeMesh(`cap_lug_beacon_${li + 1}`, pipGeo, matEmissive, false);
      lugPip.position.set(
        Math.sin(la) * (rLug + 0.020 * S),
        yLug + 0.048 * S,
        Math.cos(la) * (rLug + 0.020 * S)
      );
      animGroup.add(lugPip);
    }
    lugSaddleGeo.dispose();
    dRingGeo.dispose();
  }

  rivetGeo.dispose();
  pipGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.capH * 0.5, L.rOuter], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bottle_cap_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}