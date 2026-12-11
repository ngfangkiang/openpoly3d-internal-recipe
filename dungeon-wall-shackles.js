// Asset: dungeon_wall_shackles | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted forged iron dungeon shackles with hinged cuffs, interlocking chains, and release lever
// Rig: hinge_mechanism | Pivot: wall-back | Align: wall-back (+Z forward)

export const meta = {
  id: 'dungeon_wall_shackles',
  name: 'Dungeon Wall Shackles',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hinged_cuffs', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shackles', 'chains', 'manacles', 'wall_prop', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left shackle cuff interior anchor for keys, talismans, or status VFX',
    slot_2: 'Right shackle cuff interior anchor for keys, talismans, or status VFX',
    wall_mount: 'Rear wall-anchor reference point behind the central iron crossbar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_inquisitor', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainLinks: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasStoneBackplate: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Dungeon Shackles',
      values: { colorway: 'forged_iron', accentColor: '', chainLinks: 4, hasStoneBackplate: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Iron Wall Manacles',
      values: { colorway: 'forged_iron', accentColor: '', chainLinks: 2, hasStoneBackplate: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Inquisitor Restraints',
      values: { colorway: 'gilded_inquisitor', accentColor: '', chainLinks: 6, hasStoneBackplate: true, openAmount: 0.4, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Binding Shackles',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', chainLinks: 5, hasStoneBackplate: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Gilded Chain Mount',
      values: { colorway: 'gilded_inquisitor', accentColor: '#FF9E2C', chainLinks: 3, hasStoneBackplate: false, openAmount: 0.85, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_key',
    'hanging_iron_cage',
    'dungeon_lever_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_inquisitor', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainLinks = clampInt(options.chainLinks, 2, 6, 4);
  const hasStoneBackplate = options.hasStoneBackplate !== undefined ? Boolean(options.hasStoneBackplate) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainLinks, hasStoneBackplate, openAmount, nightMode, scale: scaleVal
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
    forged_iron:       { stone: '#6D7480', iron: '#3A414A', trim: '#C89B4B', grip: '#6E4726', rune: '#FF9E2C' },
    gilded_inquisitor: { stone: '#7C756A', iron: '#434A54', trim: '#E0B24C', grip: '#7A3E24', rune: '#FF3B6B' },
    arcane_obsidian:   { stone: '#4B505E', iron: '#2C323C', trim: '#8FA0B5', grip: '#4A344E', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const slabW = 0.96 * S;
  const slabH = 0.34 * S;
  const slabD = hasStoneBackplate ? 0.068 * S : 0.0;
  const barW = 0.84 * S;
  const barH = 0.105 * S;
  const barD = 0.036 * S;
  const barY = 0.62 * S;
  const barCenterZ = slabD + barD * 0.5 + (hasStoneBackplate ? 0.008 * S : 0.012 * S);
  const barFrontZ = barCenterZ + barD * 0.5;
  const mountSpanX = 0.305 * S;
  const rRosette = 0.088 * S;
  const rosetteD = 0.032 * S;
  const stapleZ = barFrontZ + rosetteD + 0.022 * S;
  const stapleBotY = barY - 0.028 * S;
  const linkH = 0.078 * S;
  const linkW = 0.044 * S;
  const rLinkWire = 0.0115 * S;
  const linkPitch = linkH - rLinkWire * 2.55;
  const rCuff = 0.072 * S;
  const cuffThick = 0.020 * S;
  const cuffDepth = 0.056 * S;
  const lockW = 0.165 * S;
  const lockH = 0.215 * S;
  const lockD = 0.042 * S;
  const lockFrontZ = barFrontZ + lockD;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, slabW, slabH, slabD, barW, barH, barD, barY, barCenterZ, barFrontZ,
    mountSpanX, rRosette, rosetteD, stapleZ, stapleBotY,
    linkH, linkW, rLinkWire, linkPitch, rCuff, cuffThick, cuffDepth,
    lockW, lockH, lockD, lockFrontZ, smooth, chainLinks, hasStoneBackplate
  });

  const matStone = makeMat('mat_shackle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_shackle_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_shackle_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matGrip = makeMat('mat_shackle_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matRune = makeMat('mat_shackle_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_shackle_stone) matByName.mat_shackle_stone.color.set(p.stone);
    if (matByName.mat_shackle_iron) matByName.mat_shackle_iron.color.set(p.iron);
    if (matByName.mat_shackle_trim) matByName.mat_shackle_trim.color.set(p.trim);
    if (matByName.mat_shackle_grip) matByName.mat_shackle_grip.color.set(p.grip);
    if (matByName.mat_shackle_rune) {
      matByName.mat_shackle_rune.color.set(rColor);
      setDayEmissive(matByName.mat_shackle_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_shackle_rune, rColor, 1.45);
    }
  });

  // 1. Optional Chiseled Stone Wall Backplate
  if (L.hasStoneBackplate) {
    const slabGeo = makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.016 * S, {
      segments: 2, smoothness: L.smooth, taper: 0.97, taperAnchor: 'center'
    });
    const slabMesh = markNamedPart(makeMesh('shackle_stone_backplate', slabGeo, matStone));
    slabMesh.position.set(0, L.barY, L.slabD * 0.5);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    const frameGeo = makeRecessedPanel(L.slabW * 0.90, L.slabH * 0.78, 0.022 * S, 0.036 * S, 0.012 * S, 0.008 * S, { face: '+z' });
    const frameMesh = makeMesh('shackle_stone_recess', frameGeo, matStone);
    frameMesh.position.set(0, L.barY, L.slabD + 0.006 * S);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const cornerStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.125 * S, 0.092 * S, 0.032 * S, 0.012 * S, 2, 2.4)));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        const ashlar = makeMesh(`shackle_stone_corner_${tag}`, cornerStoneGeo, matStone);
        ashlar.position.set(sx * (L.slabW * 0.5 - 0.072 * S), L.barY + sy * (L.slabH * 0.5 - 0.056 * S), L.slabD + 0.004 * S);
        ashlar.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05);
        animGroup.add(ashlar);
      }
    }
    cornerStoneGeo.dispose();

    const tieStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.slabH + 0.018 * S, 0.030 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`shackle_stone_strap_${sx > 0 ? 'l' : 'r'}`, tieStrapGeo, matIron);
      strap.position.set(sx * (L.slabW * 0.38), L.barY, L.slabD * 0.5 + 0.018 * S);
      animGroup.add(strap);
    }
    tieStrapGeo.dispose();
  }

  // 2. Heavy Forged Iron Crossbar & Wall-Anchor Rosettes
  const halfBarW = L.barW * 0.5;
  const halfBarH = L.barH * 0.5;
  const barProfile = [
    [-halfBarW, halfBarH * 0.58],
    [-halfBarW + 0.045 * S, halfBarH],
    [halfBarW - 0.045 * S, halfBarH],
    [halfBarW, halfBarH * 0.58],
    [halfBarW, -halfBarH * 0.58],
    [halfBarW - 0.045 * S, -halfBarH],
    [-halfBarW + 0.045 * S, -halfBarH],
    [-halfBarW, -halfBarH * 0.58]
  ];
  const crossbarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barProfile, L.barD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const crossbarMesh = markNamedPart(makeMesh('shackle_iron_crossbar', crossbarGeo, matIron));
  crossbarMesh.position.set(0, L.barY, L.barCenterZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const rearLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`shackle_rear_anchor_${sx > 0 ? 'l' : 'r'}`, rearLugGeo, matIron);
    lug.position.set(sx * L.mountSpanX, L.barY, L.hasStoneBackplate ? 0.012 * S : 0.014 * S);
    animGroup.add(lug);
  }
  rearLugGeo.dispose();

  // 3. Central Warden Escutcheon, Binding Crystal & Release Lever
  const lockProfile = [
    [-L.lockW * 0.48, L.lockH * 0.44],
    [0, L.lockH * 0.54],
    [L.lockW * 0.48, L.lockH * 0.44],
    [L.lockW * 0.44, -L.lockH * 0.24],
    [0, -L.lockH * 0.52],
    [-L.lockW * 0.44, -L.lockH * 0.24]
  ];
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockProfile, L.lockD, 0.009 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const lockMesh = markNamedPart(makeMesh('shackle_center_escutcheon', lockGeo, matIron));
  lockMesh.position.set(0, L.barY, L.barFrontZ + L.lockD * 0.42);
  animGroup.add(lockMesh);
  lockGeo.dispose();

  const lockBezelGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.058 * S, 0.012 * S],
    [0.048 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const lockBezel = makeMesh('shackle_seal_bezel', lockBezelGeo, matTrim);
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(0, L.barY + 0.036 * S, L.lockFrontZ - 0.004 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_shackle_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6C270';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.lineTo(cx + w * 0.22, cy);
    ctx2d.lineTo(cx, cy + w * 0.28);
    ctx2d.lineTo(cx - w * 0.22, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('shackle_warden_seal', lockBezel, matSealDecal, [0.084 * S, 0.084 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const runeGem = markNamedPart(makeMesh('shackle_binding_gem', runeGemGeo, matRune, false));
  runeGem.position.set(0, L.barY + 0.036 * S, L.lockFrontZ + 0.022 * S);
  runeGem.scale.set(0.92, 1.15, 0.65);
  animGroup.add(runeGem);
  runeGemGeo.dispose();

  // Release Lever (Zeroed Rest Pose hinge_mechanism baseline)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.barY - 0.048 * S, L.lockFrontZ + 0.002 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.12, 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.046 * S, 0.036 * S, 0.010 * S, 2, 2.4));
  const leverHub = makeMesh('shackle_lever_hub', leverHubGeo, matTrim);
  leverHub.position.set(0, 0, 0.012 * S);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverShaftGeo = makeTaperedTube(
    [[0, 0, 0.014 * S], [0, -0.055 * S, 0.058 * S], [0, -0.105 * S, 0.088 * S]],
    [0.012 * S, 0.010 * S, 0.011 * S],
    10, 10, { capEnds: true }
  );
  const leverShaft = makeMesh('shackle_lever_shaft', leverShaftGeo, matIron);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.016 * S, -0.024 * S],
    [0.022 * S, 0],
    [0.017 * S, 0.026 * S],
    [0, 0.030 * S]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('shackle_lever_grip', leverGripGeo, matGrip));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(0, -0.112 * S, 0.092 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverCapGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`shackle_lever_cap_${sx > 0 ? 'l' : 'r'}`, leverCapGeo, matTrim);
    cap.position.set(sx * 0.030 * S, -0.112 * S, 0.092 * S);
    leverOffset.add(cap);
  }
  leverCapGeo.dispose();

  // 4. Shared Geometries for Rosettes, Chain Links, and Hinged Shackle Cuffs
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRosette, 0],
    [L.rRosette * 0.96, L.rosetteD * 0.45],
    [L.rRosette * 0.72, L.rosetteD * 0.88],
    [L.rRosette * 0.42, L.rosetteD],
    [0, L.rosetteD]
  ], 16));
  const rivetGeo = new THREE.SphereGeometry(0.0125 * S, 8, 6);

  const staplePts = [];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    staplePts.push([Math.cos(a) * 0.032 * S, -Math.sin(a) * 0.036 * S, Math.sin(a) * 0.044 * S - 0.014 * S]);
  }
  const stapleGeo = makeTaperedTube(staplePts, 0.012 * S, 14, 10, { capEnds: true });

  const linkPts = [];
  const halfLH = L.linkH * 0.5 - L.rLinkWire;
  const halfLW = L.linkW * 0.5 - L.rLinkWire;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const x = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * halfLW;
    const y = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * halfLH;
    linkPts.push([x, y, 0]);
  }
  const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, L.rLinkWire, 20, 10, { closed: true }));

  const swivelCollarGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.022 * S, 0.036 * S],
    [0.016 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 12);

  // Build C-shaped Upper Cuff Arc (0..PI in XY plane, extruded along Z)
  const rInner = L.rCuff - L.cuffThick * 0.5;
  const rOuter = L.rCuff + L.cuffThick * 0.5;
  const upperArcPts = [];
  const arcSteps = 14;
  for (let i = 0; i <= arcSteps; i++) {
    const a = (i / arcSteps) * Math.PI;
    upperArcPts.push([Math.cos(a) * rOuter, Math.sin(a) * rOuter]);
  }
  for (let i = arcSteps; i >= 0; i--) {
    const a = (i / arcSteps) * Math.PI;
    upperArcPts.push([Math.cos(a) * rInner, Math.sin(a) * rInner]);
  }
  const upperCuffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperArcPts, L.cuffDepth, 0.005 * S, {
    axis: 'z', bevelSegments: 2
  }));

  // Lower Cuff Jaw Arc (PI..2*PI in XY plane, authored relative to center [0,0,0] then shifted to hinge)
  const lowerArcPts = [];
  for (let i = 0; i <= arcSteps; i++) {
    const a = Math.PI + (i / arcSteps) * Math.PI;
    lowerArcPts.push([Math.cos(a) * rOuter, Math.sin(a) * rOuter]);
  }
  for (let i = arcSteps; i >= 0; i--) {
    const a = Math.PI + (i / arcSteps) * Math.PI;
    lowerArcPts.push([Math.cos(a) * rInner, Math.sin(a) * rInner]);
  }
  const lowerCuffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerArcPts, L.cuffDepth, 0.005 * S, {
    axis: 'z', bevelSegments: 2
  }));

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.cuffDepth + 0.014 * S, 10);
  const claspTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, L.cuffDepth * 0.82, 0.006 * S, 1, 2.4));
  const wardStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));

  // 5. Left (+X) & Right (-X) Articulated Chains and Hinged Shackle Cuffs
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const mountX = sx * L.mountSpanX;

    const rosette = markNamedPart(makeMesh(`shackle_rosette_${sideTag}`, rosetteGeo, matIron));
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(mountX, L.barY, L.barFrontZ - 0.006 * S);
    animGroup.add(rosette);

    for (let ri = 0; ri < 4; ri++) {
      const a = (ri * Math.PI * 0.5) + Math.PI * 0.25;
      const rv = makeMesh(`shackle_rosette_rivet_${sideTag}_${ri + 1}`, rivetGeo, matTrim);
      rv.position.set(
        mountX + Math.cos(a) * L.rRosette * 0.68,
        L.barY + Math.sin(a) * L.rRosette * 0.68,
        L.barFrontZ + L.rosetteD * 0.65
      );
      animGroup.add(rv);
    }

    const staple = makeMesh(`shackle_staple_${sideTag}`, stapleGeo, matTrim);
    staple.position.set(mountX, L.barY - 0.006 * S, L.barFrontZ + L.rosetteD - 0.006 * S);
    animGroup.add(staple);

    const chainPivot = markNamedPart(mountPivotAtLocal(`chain_${sideTag}_pivot`, animGroup, [mountX, L.stapleBotY, L.stapleZ], {
      role: 'chain_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 35], z: [-25, 25] }
    }));
    const chainOffset = makeOffsetGroup(chainPivot, `chain_${sideTag}_rest_offset`, {
      rot: [0.05, 0, sx * 0.045]
    });

    for (let li = 0; li < L.chainLinks; li++) {
      const linkMesh = makeMesh(`shackle_chain_${sideTag}_link_${li + 1}`, linkGeo, matIron);
      linkMesh.position.set(0, -(li + 0.5) * L.linkPitch, 0);
      linkMesh.rotation.y = (li % 2 === 0) ? 0 : Math.PI * 0.5;
      chainOffset.add(linkMesh);
    }

    const chainEndY = -L.chainLinks * L.linkPitch - 0.012 * S;
    const swivel = makeMesh(`shackle_swivel_${sideTag}`, swivelCollarGeo, matTrim);
    swivel.position.set(0, chainEndY - 0.036 * S, 0);
    chainOffset.add(swivel);

    const cuffCenterY = chainEndY - 0.036 * S - L.rCuff;
    const upperCuff = markNamedPart(makeMesh(`shackle_cuff_upper_${sideTag}`, upperCuffGeo, matIron));
    upperCuff.position.set(0, cuffCenterY, 0);
    chainOffset.add(upperCuff);

    const wardStud = makeMesh(`shackle_cuff_ward_${sideTag}`, wardStudGeo, matRune, false);
    wardStud.position.set(0, cuffCenterY + rOuter + 0.002 * S, L.cuffDepth * 0.34);
    chainOffset.add(wardStud);

    for (const rAng of [Math.PI * 0.28, Math.PI * 0.72]) {
      const cuffRivet = makeMesh(`shackle_cuff_rivet_${sideTag}_${rAng > 1.5 ? 'a' : 'b'}`, rivetGeo, matTrim);
      cuffRivet.position.set(Math.cos(rAng) * (rOuter + 0.002 * S), cuffCenterY + Math.sin(rAng) * (rOuter + 0.002 * S), 0);
      chainOffset.add(cuffRivet);
    }

    const upperClasp = makeMesh(`shackle_clasp_upper_${sideTag}`, claspTabGeo, matTrim);
    upperClasp.position.set(-sx * (L.rCuff + 0.014 * S), cuffCenterY + 0.014 * S, 0);
    chainOffset.add(upperClasp);

    // Hinged Lower Cuff Jaw Pivot (at outer edge x = sx * rCuff)
    const hingeX = sx * L.rCuff;
    const cuffPivot = markNamedPart(mountPivotAtLocal(`cuff_${sideTag}_pivot`, chainOffset, [hingeX, cuffCenterY, 0], {
      role: 'cuff_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: sx > 0 ? [0, 95] : [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const cuffOffset = makeOffsetGroup(cuffPivot, `cuff_${sideTag}_open_offset`, {
      rot: [0, 0, sx * openAmount * 1.25]
    });

    const hingeKnuckle = makeMesh(`shackle_hinge_pin_${sideTag}`, hingeKnuckleGeo, matTrim);
    hingeKnuckle.rotation.x = Math.PI * 0.5;
    cuffOffset.add(hingeKnuckle);

    const lowerCuff = markNamedPart(makeMesh(`shackle_cuff_lower_${sideTag}`, lowerCuffGeo, matIron));
    lowerCuff.position.set(-hingeX, 0, 0);
    cuffOffset.add(lowerCuff);

    const lowerClasp = makeMesh(`shackle_clasp_lower_${sideTag}`, claspTabGeo, matTrim);
    lowerClasp.position.set(-hingeX - sx * (L.rCuff + 0.014 * S), -0.014 * S, 0);
    cuffOffset.add(lowerClasp);

    addSocket(sideTag === 'l' ? 'slot_1' : 'slot_2', chainOffset, [0, cuffCenterY, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
  }

  rosetteGeo.dispose();
  rivetGeo.dispose();
  stapleGeo.dispose();
  linkGeo.dispose();
  swivelCollarGeo.dispose();
  upperCuffGeo.dispose();
  lowerCuffGeo.dispose();
  hingeKnuckleGeo.dispose();
  claspTabGeo.dispose();
  wardStudGeo.dispose();

  addSocket('wall_mount', animGroup, [0, L.barY, 0], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_shackles_assembly',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}