// Asset: heavy_jumper_cables | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Mit License

export const meta = {
  id: 'heavy_jumper_cables',
  name: 'Heavy Jumper Cables',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_resource', 'electrical_hardware', 'customizable_colorway'],
  sceneTags: ['garage', 'tool', 'automotive', 'electric', 'hardware', 'cable'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    clamp_l_socket: 'Tip of the red (positive) clamp jaws',
    clamp_r_socket: 'Tip of the black (negative) clamp jaws'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heavy_duty',
      options: ['heavy_duty', 'survival_orange', 'industrial_yellow']
    },
    cableLength: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.80,
      max: 1.80,
      step: 0.10
    },
    coilCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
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
      label: 'Standard Garage Cables',
      values: { colorway: 'heavy_duty', cableLength: 1.20, coilCount: 3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Roadside Pack',
      values: { colorway: 'survival_orange', cableLength: 0.80, coilCount: 2, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Industrial Booster Set',
      values: { colorway: 'industrial_yellow', cableLength: 1.80, coilCount: 5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Energy Cables',
      values: { colorway: 'heavy_duty', cableLength: 1.30, coilCount: 3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Workstation Harness',
      values: { colorway: 'industrial_yellow', cableLength: 1.50, coilCount: 4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lead_acid_battery',
    'mechanic_toolbox',
    'automotive_alternator',
    'garage_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset, inferSpatialPropRoleProfile
  } = K;

  const colorway = pick(options.colorway, ['heavy_duty', 'survival_orange', 'industrial_yellow'], 'heavy_duty');
  const cableLength = clamp(options.cableLength, 0.80, 1.80, 1.20);
  const coilCount = clamp(options.coilCount, 2, 5, 3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, cableLength, coilCount, nightMode, scale: scaleVal
  });

  const profile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: 'interactive_prop', colorway
  });

  const PALETTES = {
    heavy_duty:        { primary: '#C93B4B', secondary: '#2E333B', copper: '#D4A24C', trim: '#7A828E', glow: '#FF3B6B' },
    survival_orange:   { primary: '#FF9E2C', secondary: '#3E4652', copper: '#D4A24C', trim: '#525964', glow: '#FF9E2C' },
    industrial_yellow: { primary: '#FFCA3A', secondary: '#2E333B', copper: '#B8C4D0', trim: '#3A414A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heavy_duty;
  const glowHex = pal.glow;

  const S = scaleVal;
  const coilRadius = 0.22 * S;
  const wireThickness = 0.024 * S;
  const clampLen = 0.18 * S;
  const clampWidth = 0.05 * S;
  const clampHeight = 0.035 * S;
  
  const L = strictLayout({
    S, coilRadius, wireThickness, clampLen, clampWidth, clampHeight, coilCount, cableLength
  });

  const matRedJacket = makeMat('mat_cable_red', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.05, microKind: 'rubber' });
  const matBlackJacket = makeMat('mat_cable_black', 'secondary_trim', { color: pal.secondary, roughness: 0.46, metalness: 0.04, microKind: 'rubber' });
  const matCopper = makeMat('mat_cable_copper', 'metal_hardware', { color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
  const matMetal = makeMat('mat_cable_metal', 'metal_hardware', { color: pal.trim, roughness: 0.32, metalness: 0.54 });
  const matGlow = makeMat('mat_cable_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.0,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heavy_duty;
    if (matByName.mat_cable_red) matByName.mat_cable_red.color.set(p.primary);
    if (matByName.mat_cable_black) matByName.mat_cable_black.color.set(p.secondary);
    if (matByName.mat_cable_copper) matByName.mat_cable_copper.color.set(p.copper);
    if (matByName.mat_cable_metal) matByName.mat_cable_metal.color.set(p.trim);
    if (matByName.mat_cable_glow) {
      matByName.mat_cable_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_cable_glow, p.glow, 0.0);
      setNightEmissive(matByName.mat_cable_glow, p.glow, 1.5);
    }
  });

  const generateCoiledSpline = (r, count, turns, sign) => {
    const points = [];
    const totalPoints = 48 + count * 16;
    for (let i = 0; i <= totalPoints; i++) {
      const t = i / totalPoints;
      const angle = t * Math.PI * 2 * turns;
      const x = r * Math.cos(angle) + (sign * 0.04 * S * t);
      const z = r * Math.sin(angle) + (sign * 0.03 * S * t);
      const y = L.wireThickness * 0.5 + (0.015 * S * angle);
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  };

  const redCoilPts = generateCoiledSpline(L.coilRadius, L.coilCount, L.coilCount + 0.5, 1);
  const blackCoilPts = generateCoiledSpline(L.coilRadius * 0.94, L.coilCount, L.coilCount + 0.4, -1);

  const redCableGeo = makeTaperedTube(redCoilPts, L.wireThickness, 128, 8, { profile: 'round' });
  const redCableMesh = markNamedPart(makeMesh('red_jumper_cable', redCableGeo, matRedJacket));
  animGroup.add(redCableMesh);

  const blackCableGeo = makeTaperedTube(blackCoilPts, L.wireThickness, 128, 8, { profile: 'round' });
  const blackCableMesh = markNamedPart(makeMesh('black_jumper_cable', blackCableGeo, matBlackJacket));
  animGroup.add(blackCableMesh);

  const buildClamp = (namePrefix, matJacket) => {
    const clampGroup = makeOffsetGroup(animGroup, `${namePrefix}_group`);

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampLen, L.clampHeight, L.clampWidth, 0.012 * S, 1, 2.5));
    const bodyMesh = makeMesh(`${namePrefix}_body`, bodyGeo, matJacket);
    bodyMesh.position.set(0, L.clampHeight * 0.5, 0);
    clampGroup.add(bodyMesh);
    bodyGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampLen * 0.4, L.clampHeight * 0.9, L.clampWidth * 0.8, 0.008 * S, 1, 2.5));
    const jawMesh = makeMesh(`${namePrefix}_jaw`, jawGeo, matCopper);
    jawMesh.position.set(L.clampLen * 0.4, L.clampHeight * 0.5, 0);
    clampGroup.add(jawMesh);
    jawGeo.dispose();

    const teethGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampLen * 0.1, L.clampHeight * 0.6, L.clampWidth * 0.9, 0.004 * S, 1, 2.0));
    const teethMesh = makeMesh(`${namePrefix}_teeth`, teethGeo, matCopper);
    teethMesh.position.set(L.clampLen * 0.52, L.clampHeight * 0.5, 0);
    clampGroup.add(teethMesh);
    teethGeo.dispose();

    const handleLGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampLen * 0.5, L.clampHeight * 0.5, L.clampWidth * 0.35, 0.006 * S, 1, 2.2));
    const handleL = makeMesh(`${namePrefix}_handle_l`, handleLGeo, matJacket);
    handleL.position.set(-L.clampLen * 0.42, L.clampHeight * 0.7, -L.clampWidth * 0.28);
    handleL.rotation.z = 0.12;
    clampGroup.add(handleL);

    const handleR = makeMesh(`${namePrefix}_handle_r`, handleLGeo, matJacket);
    handleR.position.set(-L.clampLen * 0.42, L.clampHeight * 0.7, L.clampWidth * 0.28);
    handleR.rotation.z = -0.12;
    clampGroup.add(handleR);
    handleLGeo.dispose();

    const springGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const springMesh = makeMesh(`${namePrefix}_spring`, springGeo, matMetal);
    springMesh.rotation.y = Math.PI / 2;
    springMesh.position.set(-L.clampLen * 0.1, L.clampHeight * 0.5, 0);
    clampGroup.add(springMesh);

    if (nightMode) {
      const indicatorGeo = new THREE.SphereGeometry(0.01 * S, 6, 6);
      const indicator = makeMesh(`${namePrefix}_indicator`, indicatorGeo, matGlow, false);
      indicator.position.set(0, L.clampHeight + 0.005 * S, 0);
      clampGroup.add(indicator);
    }

    return clampGroup;
  };

  const redClamp = buildClamp('red_clamp', matRedJacket);
  const lastRedPt = redCoilPts[redCoilPts.length - 1];
  redClamp.position.set(lastRedPt.x + 0.12 * S, lastRedPt.y, lastRedPt.z + 0.05 * S);
  redClamp.rotation.set(0.15, -0.4, 0.1);

  const blackClamp = buildClamp('black_clamp', matBlackJacket);
  const lastBlackPt = blackCoilPts[blackCoilPts.length - 1];
  blackClamp.position.set(lastBlackPt.x - 0.12 * S, lastBlackPt.y, lastBlackPt.z - 0.05 * S);
  blackClamp.rotation.set(-0.15, 0.4, -0.1);

  const decalMat = makeCanvasDecal('mat_cable_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.lineWidth = 12;
    for (let i = -w; i < w; i += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 32, h);
      ctx2d.lineTo(i + 48, h);
      ctx2d.lineTo(i + 16, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 128, height: 32, roughness: 0.5, metalness: 0.1 });

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.02 * S, 0.03 * S, 0.08 * S, 0.006 * S, 1, 2.0));
  const bandMesh = makeMesh('cable_tie_band', bandGeo, matMetal);
  bandMesh.position.set(0, 0.02 * S, 0);
  animGroup.add(bandMesh);

  mountSurfaceDecal('cable_hazard_stripe', bandMesh, decalMat, [0.08 * S, 0.03 * S], {
    face: '+y',
    parent: animGroup
  });

  addSocket('clamp_l_socket', redClamp, [L.clampLen * 0.55, L.clampHeight * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });
  addSocket('clamp_r_socket', blackClamp, [L.clampLen * 0.55, L.clampHeight * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_cable_body',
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