// Asset: wooden_fish_trap | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Vaulted slatted cedar/bamboo fish trap with conical funnel entrance, hinged harvest hatch, sea-glass bait lure, and optional catch + tethered marker buoy.
// Rig: hinge_mechanism (lid_pivot on upper-rear hatch rim, -X opening via lid_open_offset).

export const meta = {
  id: 'wooden_fish_trap',
  name: 'Wooden Fish Trap',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_trap', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'wood', 'trap', 'coastal', 'river', 'prop', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside slatted trap cavity for fish catch, bait pouch, or glowing lure pickups',
    top_stack: 'Top center of hinged harvest hatch for stacking tackle, rope coils, or small props',
    slot_1: 'Right-side brass haul ring for attaching lanterns, tag floats, or tether lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_cedar',
      options: ['driftwood_cedar', 'river_bamboo', 'weathered_tar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.06
    },
    hasCatchAndBuoy: {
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
      label: 'Cedar River Trap',
      values: { colorway: 'driftwood_cedar', accentColor: '', trapWidth: 0.92, hasCatchAndBuoy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Creek Pot',
      values: { colorway: 'river_bamboo', accentColor: '', trapWidth: 0.72, hasCatchAndBuoy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Bountiful Harbor Trap',
      values: { colorway: 'weathered_tar', accentColor: '', trapWidth: 1.16, hasCatchAndBuoy: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glow-Lure Night Trap',
      values: { colorway: 'weathered_tar', accentColor: '#00E5FF', trapWidth: 0.96, hasCatchAndBuoy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Bamboo Trap',
      values: { colorway: 'river_bamboo', accentColor: '#FF9E2C', trapWidth: 1.08, hasCatchAndBuoy: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'woven_fishing_creel',
    'wooden_dock_bollard',
    'cozy_bait_tackle_box',
    'bamboo_fishing_rod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile,
    makeLoftSurface, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_cedar', 'river_bamboo', 'weathered_tar'], 'driftwood_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapWidth = clamp(options.trapWidth, 0.72, 1.18, 0.92);
  const hasCatchAndBuoy = options.hasCatchAndBuoy !== undefined ? Boolean(options.hasCatchAndBuoy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapWidth, hasCatchAndBuoy, openAmount, nightMode, scale: scaleVal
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
    driftwood_cedar: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      reed: '#C79B5A',
      rope: '#C9B28B',
      stone: '#7A828E',
      brass: '#D4A24C',
      buoy: '#C93B4B',
      fish: '#4C8FA8',
      lure: '#FF9E2C'
    },
    river_bamboo: {
      wood: '#B89152',
      darkWood: '#7D5C2E',
      reed: '#D9B97A',
      rope: '#D4C39A',
      stone: '#82898F',
      brass: '#CCA049',
      buoy: '#2F6FD6',
      fish: '#E07A4B',
      lure: '#FF9E2C'
    },
    weathered_tar: {
      wood: '#6B5644',
      darkWood: '#46382C',
      reed: '#967B58',
      rope: '#AD9B7C',
      stone: '#5E6670',
      brass: '#B88D44',
      buoy: '#D9534F',
      fish: '#5B9E7E',
      lure: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_cedar;
  const lureHex = resolveHex(accentColor, pal.lure);
  const buoyHex = resolveHex(accentColor, pal.buoy);

  const S = scaleVal;
  const baseW = trapWidth * S;
  const baseD = 0.56 * S;
  const skidH = 0.042 * S;
  const skidW = 0.068 * S;
  const plankT = 0.022 * S;
  const floorTopY = skidH + plankT;
  const sideWallH = 0.14 * S;
  const archR = baseD * 0.5;
  const crownY = floorTopY + sideWallH + archR;
  const rBow = 0.022 * S;
  const slatT = 0.015 * S;
  const slatW = 0.044 * S;
  const hatchW = Math.min(baseW * 0.44, 0.44 * S);
  const hatchD = 0.25 * S;
  const hatchFrameH = 0.024 * S;
  const lidHingeY = crownY - 0.016 * S;
  const lidHingeZ = -hatchD * 0.5;
  const rFunnelOuter = 0.115 * S;
  const rFunnelInner = 0.046 * S;
  const funnelDepth = 0.18 * S;
  const rCoil = 0.11 * S;
  const rBuoy = 0.088 * S;
  const buoyH = 0.28 * S;

  const L = strictLayout({
    S, baseW, baseD, skidH, skidW, plankT, floorTopY, sideWallH, archR, crownY,
    rBow, slatT, slatW, hatchW, hatchD, hatchFrameH, lidHingeY, lidHingeZ,
    rFunnelOuter, rFunnelInner, funnelDepth, rCoil, rBuoy, buoyH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_trap_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matReed = makeMat('mat_trap_reed', 'wood_natural', {
    color: pal.reed, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matRope = makeMat('mat_trap_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBuoy = makeMat('mat_trap_buoy', 'secondary_trim', {
    color: buoyHex, roughness: 0.44, metalness: 0.04
  });
  const matCork = makeMat('mat_trap_cork', 'primary_surface', {
    color: '#C79B68', roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matFish = makeMat('mat_trap_fish', 'organic_skin', {
    color: pal.fish, roughness: 0.34, metalness: 0.06, microTexture: true, microKind: 'scales'
  });
  const matFishBelly = makeMat('mat_trap_fish_belly', 'organic_skin', {
    color: '#E8E4D8', roughness: 0.42, metalness: 0.04
  });
  const matEye = makeMat('mat_trap_fish_eye', 'glass_clear', {
    color: '#1C222B', roughness: 0.10, metalness: 0.12
  });
  const matGlass = makeMat('mat_trap_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matLureGlow = makeMat('mat_trap_lure_glow', 'emissive_core', {
    color: lureHex, roughness: 0.14, metalness: 0.12,
    emissive: lureHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lureHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lureHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_cedar;
    const lHex = rHex(applied.accentColor, p.lure);
    const bHex = rHex(applied.accentColor, p.buoy);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_dark_wood) matByName.mat_trap_dark_wood.color.set(p.darkWood);
    if (matByName.mat_trap_reed) matByName.mat_trap_reed.color.set(p.reed);
    if (matByName.mat_trap_rope) matByName.mat_trap_rope.color.set(p.rope);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_buoy) matByName.mat_trap_buoy.color.set(bHex);
    if (matByName.mat_trap_fish) matByName.mat_trap_fish.color.set(p.fish);
    if (matByName.mat_trap_lure_glow) {
      matByName.mat_trap_lure_glow.color.set(lHex);
      setDayEmissive(matByName.mat_trap_lure_glow, lHex, 0.22);
      setNightEmissive(matByName.mat_trap_lure_glow, lHex, 1.45);
    }
  });

  const cageGroup = makeGroup('trap_cage_group');
  animGroup.add(cageGroup);

  const evalArchY = (zVal) => {
    const clampedZ = Math.max(-L.archR * 0.98, Math.min(L.archR * 0.98, zVal));
    const dz = clampedZ / L.archR;
    return L.floorTopY + L.sideWallH + L.archR * Math.sqrt(Math.max(0, 1 - dz * dz));
  };

  // 1. Floor runner skids & slatted drainage deck
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.baseD + 0.055 * S, 0.010 * S, 1, L.smoothness));
  for (const [si, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`trap_skid_${si === 0 ? 'r' : 'l'}`, skidGeo, matDarkWood));
    skid.position.set(sx * (L.baseW * 0.5 - L.skidW * 0.65), L.skidH * 0.5, 0);
    cageGroup.add(skid);
  }
  skidGeo.dispose();

  const floorPlankCount = 5;
  const floorPlankD = (L.baseD - 0.06 * S) / floorPlankCount * 0.76;
  const floorPlankGeo = makeRoundedBox(L.baseW, L.plankT, floorPlankD, 0.005 * S, 1, L.smoothness);
  for (let i = 0; i < floorPlankCount; i++) {
    const frac = i / (floorPlankCount - 1) - 0.5;
    const plank = makeMesh(`trap_floor_plank_${i + 1}`, floorPlankGeo, i % 2 === 0 ? matWood : matDarkWood);
    plank.position.set(0, L.skidH + L.plankT * 0.5 - 0.004 * S, frac * (L.baseD - floorPlankD - 0.03 * S));
    plank.rotation.y = (rand() - 0.5) * 0.025;
    cageGroup.add(plank);
  }
  floorPlankGeo.dispose();

  // River ballast stones on the rear/side floor
  const stoneSpecs = [
    [-L.baseW * 0.28, -L.baseD * 0.16, 0.058 * S, 1.25, 0.68, 0.95, 11],
    [L.baseW * 0.26, -L.baseD * 0.18, 0.052 * S, 1.15, 0.65, 1.05, 23],
    [L.baseW * 0.30, L.baseD * 0.14, 0.044 * S, 1.10, 0.62, 0.90, 37]
  ];
  for (let i = 0; i < stoneSpecs.length; i++) {
    const [sx, sz, sr, scX, scY, scZ, sd] = stoneSpecs[i];
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sr, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: sd
    })));
    const stone = makeMesh(`trap_ballast_stone_${i + 1}`, sGeo, matStone);
    stone.position.set(sx, L.floorTopY + sr * scY * 0.62, sz);
    stone.rotation.set(0.08 * i, 0.65 * i, -0.05 * i);
    cageGroup.add(stone);
    sGeo.dispose();
  }

  // 2. Arched wooden frame bows (end bows + hatch-framing inner bows)
  const buildBowPoints = () => {
    const pts = [];
    pts.push([0, L.floorTopY - 0.012 * S, L.archR]);
    pts.push([0, L.floorTopY + L.sideWallH * 0.5, L.archR]);
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const ang = (i / steps) * Math.PI;
      pts.push([0, L.floorTopY + L.sideWallH + Math.sin(ang) * L.archR, Math.cos(ang) * L.archR]);
    }
    pts.push([0, L.floorTopY + L.sideWallH * 0.5, -L.archR]);
    pts.push([0, L.floorTopY - 0.012 * S, -L.archR]);
    return pts;
  };
  const bowPts = buildBowPoints();
  const bowGeo = makeTaperedTube(bowPts, L.rBow, 20, 8, { profile: 'd_trim', normalHint: [1, 0, 0], capEnds: true });
  const innerBowGeo = makeTaperedTube(bowPts, L.rBow * 0.86, 20, 8, { profile: 'round', capEnds: true });

  const endBowX = L.baseW * 0.5 - L.rBow * 0.9;
  const innerBowX = L.hatchW * 0.5 + L.rBow * 1.15;

  for (const [bi, sx] of [-1, 1].entries()) {
    const tag = bi === 0 ? 'r' : 'l';
    const endBow = markNamedPart(makeMesh(`trap_end_bow_${tag}`, bowGeo, matDarkWood));
    endBow.position.set(sx * endBowX, 0, 0);
    cageGroup.add(endBow);

    if (innerBowX < endBowX - 0.06 * S) {
      const inBow = makeMesh(`trap_inner_bow_${tag}`, innerBowGeo, matDarkWood);
      inBow.position.set(sx * innerBowX, 0, 0);
      cageGroup.add(inBow);
    }
  }
  bowGeo.dispose();
  innerBowGeo.dispose();

  // Horizontal wooden slats wrapping front, rear, and lower vaulted shoulders
  const slatAnglesDeg = [10, 32, 54, 126, 148, 170];
  const fullSlatGeo = makeRoundedBox(L.baseW + 0.018 * S, L.slatW, L.slatT, 0.004 * S, 1, L.smoothness);
  const splitSpanW = Math.max(0.10 * S, (L.baseW - L.hatchW) * 0.5 - 0.016 * S);
  const splitSlatGeo = makeRoundedBox(splitSpanW, L.slatW, L.slatT, 0.004 * S, 1, L.smoothness);

  for (let i = 0; i < slatAnglesDeg.length; i++) {
    const rad = (slatAnglesDeg[i] * Math.PI) / 180;
    const sy = L.floorTopY + L.sideWallH + Math.sin(rad) * (L.archR + L.rBow * 0.45);
    const sz = Math.cos(rad) * (L.archR + L.rBow * 0.45);
    const tiltX = rad - Math.PI * 0.5;
    const isFrontLower = slatAnglesDeg[i] < 40;

    if (isFrontLower) {
      // Split around front conical funnel collar so funnel sits cleanly unobstructed
      const sideGap = L.rFunnelOuter + 0.016 * S;
      const wingW = Math.max(0.08 * S, L.baseW * 0.5 - sideGap + 0.01 * S);
      const wingGeo = makeRoundedBox(wingW, L.slatW, L.slatT, 0.004 * S, 1, L.smoothness);
      for (const [wi, sx] of [-1, 1].entries()) {
        const wing = makeMesh(`trap_front_slat_${i + 1}_${wi === 0 ? 'r' : 'l'}`, wingGeo, matWood);
        wing.position.set(sx * (sideGap + wingW * 0.5), sy, sz);
        wing.rotation.set(tiltX + (rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.02);
        cageGroup.add(wing);
      }
      wingGeo.dispose();
    } else {
      const slat = makeMesh(`trap_slat_${i + 1}`, fullSlatGeo, i % 2 === 0 ? matWood : matReed);
      slat.position.set(0, sy, sz);
      slat.rotation.set(tiltX + (rand() - 0.5) * 0.025, 0, (rand() - 0.5) * 0.018);
      cageGroup.add(slat);
    }
  }

  // Crown shoulder slats (split cleanly left/right of top harvest hatch aperture)
  for (const crownDeg of [76, 104]) {
    const rad = (crownDeg * Math.PI) / 180;
    const sy = L.floorTopY + L.sideWallH + Math.sin(rad) * (L.archR + L.rBow * 0.42);
    const sz = Math.cos(rad) * (L.archR + L.rBow * 0.42);
    const tiltX = rad - Math.PI * 0.5;
    for (const [si, sx] of [-1, 1].entries()) {
      const cSlat = makeMesh(`trap_crown_slat_${crownDeg}_${si === 0 ? 'r' : 'l'}`, splitSlatGeo, matWood);
      cSlat.position.set(sx * (L.hatchW * 0.5 + splitSpanW * 0.5 + 0.016 * S), sy, sz);
      cSlat.rotation.set(tiltX, 0, 0);
      cageGroup.add(cSlat);
    }
  }

  // Lower vertical side wall stringers (front + rear)
  const lowerRailGeo = makeRoundedBox(L.baseW + 0.016 * S, L.slatW * 1.15, L.slatT * 1.25, 0.005 * S, 1, L.smoothness);
  const rearLowerRail = makeMesh('trap_lower_rail_rear', lowerRailGeo, matDarkWood);
  rearLowerRail.position.set(0, L.floorTopY + L.sideWallH * 0.48, -(L.archR + L.rBow * 0.45));
  cageGroup.add(rearLowerRail);

  const frontSideRailW = Math.max(0.08 * S, L.baseW * 0.5 - L.rFunnelOuter - 0.012 * S);
  const frontSideRailGeo = makeRoundedBox(frontSideRailW, L.slatW * 1.15, L.slatT * 1.25, 0.005 * S, 1, L.smoothness);
  for (const [fi, sx] of [-1, 1].entries()) {
    const fRail = makeMesh(`trap_lower_rail_front_${fi === 0 ? 'r' : 'l'}`, frontSideRailGeo, matDarkWood);
    fRail.position.set(sx * (L.rFunnelOuter + 0.012 * S + frontSideRailW * 0.5), L.floorTopY + L.sideWallH * 0.48, L.archR + L.rBow * 0.45);
    cageGroup.add(fRail);
  }
  fullSlatGeo.dispose();
  splitSlatGeo.dispose();
  lowerRailGeo.dispose();
  frontSideRailGeo.dispose();

  // Vertical end-wall slats on both left (+X) and right (-X) D-shaped ends
  const endZFracs = [-0.66, -0.33, 0, 0.33, 0.66];
  for (const [ei, sx] of [-1, 1].entries()) {
    const tag = ei === 0 ? 'r' : 'l';
    for (let j = 0; j < endZFracs.length; j++) {
      const zPos = endZFracs[j] * (L.archR - 0.025 * S);
      const topY = evalArchY(zPos) - 0.012 * S;
      const barH = Math.max(0.08 * S, topY - L.floorTopY);
      const barGeo = makeRoundedBox(L.slatT, barH, L.slatW * 0.85, 0.004 * S, 1, L.smoothness);
      const bar = makeMesh(`trap_end_slat_${tag}_${j + 1}`, barGeo, j % 2 === 0 ? matReed : matWood);
      bar.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.floorTopY + barH * 0.5, zPos);
      cageGroup.add(bar);
      barGeo.dispose();
    }
  }

  // Rope lashings at the 4 lower bow corners
  const lashGeo = new THREE.TorusGeometry(L.rBow * 1.38, 0.0075 * S, 7, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lash = makeMesh(`trap_lashing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lashGeo, matRope);
      lash.position.set(sx * endBowX, L.floorTopY + L.sideWallH * 0.48, sz * (L.archR + 0.004 * S));
      lash.rotation.set(0.35 * sz, 0.4 * sx, 0.5 * sx);
      cageGroup.add(lash);
    }
  }
  lashGeo.dispose();

  // Side brass haul ring on +X end bow
  const haulBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const haulBracketL = markNamedPart(makeMesh('trap_haul_bracket_l', haulBracketGeo, matBrass));
  haulBracketL.position.set(L.baseW * 0.5 + 0.004 * S, L.floorTopY + L.sideWallH * 0.95, 0);
  cageGroup.add(haulBracketL);

  const haulRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 8, 14);
  const haulRingL = makeMesh('trap_haul_ring_l', haulRingGeo, matBrass);
  haulRingL.rotation.y = Math.PI * 0.5;
  haulRingL.position.set(L.baseW * 0.5 + 0.022 * S, L.floorTopY + L.sideWallH * 0.72, 0);
  cageGroup.add(haulRingL);

  const haulBracketR = makeMesh('trap_haul_bracket_r', haulBracketGeo, matBrass);
  haulBracketR.position.set(-(L.baseW * 0.5 + 0.004 * S), L.floorTopY + L.sideWallH * 0.95, 0);
  cageGroup.add(haulBracketR);

  const haulRingR = makeMesh('trap_haul_ring_r', haulRingGeo, matBrass);
  haulRingR.rotation.y = Math.PI * 0.5;
  haulRingR.position.set(-(L.baseW * 0.5 + 0.022 * S), L.floorTopY + L.sideWallH * 0.72, 0);
  cageGroup.add(haulRingR);
  haulBracketGeo.dispose();
  haulRingGeo.dispose();

  // 3. Signature front conical woven funnel entrance (+Z face)
  const funnelCenterY = L.floorTopY + L.rFunnelOuter + 0.022 * S;
  const funnelFrontZ = L.archR + L.rBow * 0.42;

  const collarGeo = new THREE.TorusGeometry(L.rFunnelOuter, 0.018 * S, 10, 20);
  const funnelCollar = markNamedPart(makeMesh('trap_funnel_collar', collarGeo, matDarkWood));
  funnelCollar.position.set(0, funnelCenterY, funnelFrontZ);
  cageGroup.add(funnelCollar);
  collarGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rFunnelInner + 0.008 * S, 0.009 * S, 8, 16);
  const funnelInnerRing = makeMesh('trap_funnel_inner_ring', innerRingGeo, matRope);
  funnelInnerRing.position.set(0, funnelCenterY, funnelFrontZ - L.funnelDepth * 0.78);
  cageGroup.add(funnelInnerRing);
  innerRingGeo.dispose();

  const tineCount = 12;
  for (let t = 0; t < tineCount; t++) {
    const a = (t / tineCount) * Math.PI * 2;
    const pStart = [
      Math.cos(a) * L.rFunnelOuter,
      funnelCenterY + Math.sin(a) * L.rFunnelOuter,
      funnelFrontZ + 0.006 * S
    ];
    const pMid = [
      Math.cos(a) * ((L.rFunnelOuter + L.rFunnelInner) * 0.52),
      funnelCenterY + Math.sin(a) * ((L.rFunnelOuter + L.rFunnelInner) * 0.52),
      funnelFrontZ - L.funnelDepth * 0.48
    ];
    const pEnd = [
      Math.cos(a) * L.rFunnelInner,
      funnelCenterY + Math.sin(a) * L.rFunnelInner,
      funnelFrontZ - L.funnelDepth
    ];
    const tineGeo = makeTaperedTube([pStart, pMid, pEnd], [0.0085 * S, 0.0065 * S, 0.004 * S], 8, 6, { capEnds: true });
    const tine = makeMesh(`trap_funnel_tine_${t + 1}`, tineGeo, matReed);
    cageGroup.add(tine);
    tineGeo.dispose();
  }

  // Front wooden registration plaque + decal (+Z upper-left shoulder)
  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.072 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const tagPlate = markNamedPart(makeMesh('trap_harbor_tag_plate', tagPlateGeo, matDarkWood));
  tagPlate.position.set(L.baseW * 0.27, L.floorTopY + L.sideWallH + L.archR * 0.62, L.archR * 0.78 + 0.022 * S);
  tagPlate.rotation.x = -0.62;
  cageGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_trap_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2A1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POT-07', w * 0.5, h * 0.54, w - 36);
  }, { width: 256, height: 112, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('trap_tag_decal', tagPlate, matTagDecal, [0.15 * S, 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cageGroup
  });

  // 4. Hanging waterproof sea-glass bait lure lantern (focal affordance + localized night glow)
  const lureX = -L.baseW * 0.24;
  const lureTopY = evalArchY(L.archR * 0.38) - 0.018 * S;
  const lureZ = L.archR * 0.38;
  const lureGroup = makeGroup('trap_lure_group');
  lureGroup.position.set(lureX, lureTopY, lureZ);
  cageGroup.add(lureGroup);

  const lureCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.016 * S], [0.010 * S, 0.024 * S], [0, 0.024 * S]
  ], 12));
  const lureCap = makeMesh('trap_lure_cap', lureCapGeo, matBrass);
  lureCap.position.set(0, -0.028 * S, 0);
  lureGroup.add(lureCap);
  lureCapGeo.dispose();

  const lureBulbGeo = makeLatheProfile([
    [0, -0.064 * S], [0.016 * S, -0.058 * S], [0.028 * S, -0.036 * S], [0.020 * S, -0.012 * S], [0, -0.010 * S]
  ], 12);
  const lureGlass = makeMesh('trap_lure_glass', lureBulbGeo, matGlass, false);
  lureGlass.position.set(0, -0.016 * S, 0);
  lureGroup.add(lureGlass);
  lureBulbGeo.dispose();

  const lureCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const lureCore = markNamedPart(makeMesh('trap_lure_core', lureCoreGeo, matLureGlow, false));
  lureCore.position.set(0, -0.052 * S, 0);
  lureGroup.add(lureCore);
  lureCoreGeo.dispose();

  // 5. Hinged top harvest hatch (Zeroed Rest Pose: lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const railT = 0.032 * S;
  const hFrontRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchFrameH, railT, 0.005 * S, 1, L.smoothness));
  const hRearRail = markNamedPart(makeMesh('hatch_rail_rear', hFrontRearGeo, matDarkWood));
  hRearRail.position.set(0, L.hatchFrameH * 0.5, railT * 0.5);
  lidOffset.add(hRearRail);

  const hFrontRail = makeMesh('hatch_rail_front', hFrontRearGeo, matDarkWood);
  hFrontRail.position.set(0, L.hatchFrameH * 0.5, L.hatchD - railT * 0.5);
  lidOffset.add(hFrontRail);
  hFrontRearGeo.dispose();

  const stileD = Math.max(0.04 * S, L.hatchD - railT * 2);
  const hStileGeo = makeRoundedBox(railT, L.hatchFrameH - 0.002 * S, stileD, 0.005 * S, 1, L.smoothness);
  for (const [hi, sx] of [-1, 1].entries()) {
    const stile = makeMesh(`hatch_stile_${hi === 0 ? 'r' : 'l'}`, hStileGeo, matDarkWood);
    stile.position.set(sx * (L.hatchW * 0.5 - railT * 0.5), L.hatchFrameH * 0.5, L.hatchD * 0.5);
    lidOffset.add(stile);
  }
  hStileGeo.dispose();

  const hSlatCount = 3;
  const hSlatW = (L.hatchW - railT * 2 - 0.02 * S) / hSlatCount * 0.72;
  const hSlatGeo = makeRoundedBox(hSlatW, L.slatT, L.hatchD - railT * 1.4, 0.004 * S, 1, L.smoothness);
  for (let i = 0; i < hSlatCount; i++) {
    const frac = i / (hSlatCount - 1) - 0.5;
    const hslat = makeMesh(`hatch_slat_${i + 1}`, hSlatGeo, matWood);
    hslat.position.set(frac * (L.hatchW - railT * 2 - hSlatW - 0.024 * S), L.hatchFrameH * 0.62, L.hatchD * 0.5);
    lidOffset.add(hslat);
  }
  hSlatGeo.dispose();

  // Forged brass hinges, rivets, latch hasp, and rope pull handle on the hatch
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.010 * S, 0.068 * S, 0.003 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const [hi, sx] of [-1, 1].entries()) {
    const strap = makeMesh(`hatch_hinge_strap_${hi === 0 ? 'r' : 'l'}`, hingeStrapGeo, matBrass);
    strap.position.set(sx * (L.hatchW * 0.32), L.hatchFrameH + 0.004 * S, 0.026 * S);
    lidOffset.add(strap);

    const rivet = makeMesh(`hatch_hinge_rivet_${hi === 0 ? 'r' : 'l'}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.hatchW * 0.32), L.hatchFrameH + 0.009 * S, 0.044 * S);
    lidOffset.add(rivet);
  }
  hingeStrapGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('hatch_front_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, 0.004 * S, L.hatchD + 0.008 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const handlePts = [
    [-0.048 * S, L.hatchFrameH - 0.002 * S, L.hatchD * 0.52],
    [-0.036 * S, L.hatchFrameH + 0.036 * S, L.hatchD * 0.52],
    [0, L.hatchFrameH + 0.048 * S, L.hatchD * 0.52],
    [0.036 * S, L.hatchFrameH + 0.036 * S, L.hatchD * 0.52],
    [0.048 * S, L.hatchFrameH - 0.002 * S, L.hatchD * 0.52]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 6, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('hatch_rope_handle', handleGeo, matRope));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  // 6. Optional catch (stylized fish + bait pouch) & side tethered buoy + coiled haul rope
  let buoyClusterGroup = null;
  if (hasCatchAndBuoy) {
    const buildStylizedFish = (fishName, len, bodyR, pos, yaw) => {
      const fg = makeGroup(fishName);
      fg.position.set(pos[0], pos[1], pos[2]);
      fg.rotation.set(0, yaw, Math.PI * 0.5);
      const fBodyGeo = makeLoftSurface(
        [[0, 0, -len * 0.48], [0, 0, -len * 0.16], [0, 0, len * 0.16], [0, 0, len * 0.48]],
        [
          { t: 0.0, profile: 'circle', scaleX: bodyR * 0.18, scaleY: bodyR * 0.24 },
          { t: 0.34, profile: 'circle', scaleX: bodyR * 0.58, scaleY: bodyR * 0.95 },
          { t: 0.68, profile: 'circle', scaleX: bodyR * 0.68, scaleY: bodyR * 1.05 },
          { t: 1.0, profile: 'circle', scaleX: bodyR * 0.12, scaleY: bodyR * 0.18 }
        ],
        { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
      );
      const fBody = makeMesh(`${fishName}_body`, fBodyGeo, matFish);
      fg.add(fBody);
      fBodyGeo.dispose();

      const tailGeo = makeBeveledExtrude(
        [[0, 0], [-len * 0.22, bodyR * 0.95], [-len * 0.14, 0], [-len * 0.22, -bodyR * 0.95]],
        bodyR * 0.16, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
      );
      const fTail = makeMesh(`${fishName}_tail`, tailGeo, matFishBelly);
      fTail.position.set(0, 0, -len * 0.44);
      fg.add(fTail);
      tailGeo.dispose();

      const eyeGeo = new THREE.SphereGeometry(bodyR * 0.22, 8, 6);
      for (const sx of [-1, 1]) {
        const fEye = makeMesh(`${fishName}_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
        fEye.position.set(sx * bodyR * 0.42, bodyR * 0.22, len * 0.28);
        fg.add(fEye);
      }
      eyeGeo.dispose();
      return fg;
    };

    const fish1 = markNamedPart(buildStylizedFish('trap_catch_fish_1', 0.26 * S, 0.044 * S, [-0.04 * S, L.floorTopY + 0.028 * S, -0.05 * S], 0.42));
    cageGroup.add(fish1);
    const fish2 = buildStylizedFish('trap_catch_fish_2', 0.21 * S, 0.036 * S, [0.09 * S, L.floorTopY + 0.024 * S, 0.04 * S], -1.15);
    cageGroup.add(fish2);

    // Side cluster on -X (sum-of-radii spaced from trap wall, resting cleanly on y = 0)
    buoyClusterGroup = makeGroup('trap_buoy_cluster');
    animGroup.add(buoyClusterGroup);

    const coilX = -(L.baseW * 0.5 + L.rCoil + 0.055 * S);
    const coilZ = 0.06 * S;
    const rRopeTube = 0.015 * S;
    const coilGeo = new THREE.TorusGeometry(L.rCoil * 0.78, rRopeTube, 8, 18);
    for (let c = 0; c < 3; c++) {
      const ring = makeMesh(`trap_rope_coil_${c + 1}`, coilGeo, matRope);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(coilX + (c === 2 ? 0.008 * S : 0), rRopeTube + c * (rRopeTube * 1.65), coilZ);
      ring.scale.set(1 - c * 0.07, 1 - c * 0.07, 1);
      buoyClusterGroup.add(ring);
    }
    coilGeo.dispose();

    // Painted wooden & cork marker buoy (watertight lathe standing upright at y = 0)
    const buoyX = -(L.baseW * 0.5 + L.rBuoy + 0.08 * S);
    const buoyZ = -(L.rCoil + L.rBuoy + 0.015 * S);
    const buoyBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rBuoy * 0.58, 0],
      [L.rBuoy * 0.86, L.buoyH * 0.24],
      [L.rBuoy, L.buoyH * 0.56],
      [L.rBuoy * 0.72, L.buoyH * 0.84],
      [L.rBuoy * 0.36, L.buoyH],
      [0, L.buoyH]
    ], 16);
    const buoyBody = markNamedPart(makeMesh('trap_marker_buoy', buoyBodyGeo, matBuoy));
    buoyBody.position.set(buoyX, 0, buoyZ);
    buoyClusterGroup.add(buoyBody);
    buoyBodyGeo.dispose();

    const corkBandGeo = makeLatheProfile([
      [L.rBuoy * 0.94, L.buoyH * 0.38],
      [L.rBuoy * 1.05, L.buoyH * 0.44],
      [L.rBuoy * 1.05, L.buoyH * 0.64],
      [L.rBuoy * 0.92, L.buoyH * 0.70]
    ], 16);
    const corkBand = makeMesh('trap_buoy_cork_band', corkBandGeo, matCork);
    corkBand.position.set(buoyX, 0, buoyZ);
    buoyClusterGroup.add(corkBand);
    corkBandGeo.dispose();

    const buoyEyeGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 7, 12);
    const buoyEye = makeMesh('trap_buoy_eye', buoyEyeGeo, matBrass);
    buoyEye.position.set(buoyX, L.buoyH + 0.014 * S, buoyZ);
    buoyClusterGroup.add(buoyEye);
    buoyEyeGeo.dispose();

    const tetherPts = [
      [-(L.baseW * 0.5 + 0.022 * S), L.floorTopY + L.sideWallH * 0.68, 0],
      [-(L.baseW * 0.5 + 0.08 * S), 0.08 * S, 0.02 * S],
      [coilX, rRopeTube * 4.2, coilZ],
      [buoyX + L.rBuoy * 0.35, L.buoyH * 0.52, buoyZ * 0.45],
      [buoyX, L.buoyH + 0.014 * S, buoyZ]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.0085 * S, 18, 6, { capEnds: true });
    const tetherMesh = makeMesh('trap_buoy_tether', tetherGeo, matRope);
    buoyClusterGroup.add(tetherMesh);
    tetherGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchFrameH + 0.010 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.032 * S, L.floorTopY + L.sideWallH * 0.72, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cageGroup, {
    name: 'col_trap_cage',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (buoyClusterGroup) {
    addAutoCollider(buoyClusterGroup, {
      name: 'col_buoy_cluster',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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