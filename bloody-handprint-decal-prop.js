// Asset: bloody_handprint_decal_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted distressed plaster & iron decal prop with 512px crimson handprint, 3D viscous drips, and forensic UV night glow.
export const meta = {
  id: 'bloody_handprint_decal_prop',
  name: 'Bloody Handprint Decal Prop',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'environmental_storytelling', 'forensic_uv_glow', 'customizable_colorway'],
  sceneTags: ['horror', 'dungeon', 'handprint', 'decal', 'wall_prop', 'mystery', 'evidence'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against vertical wall surfaces',
    top_stack: 'Top rim perch for cobwebs, warning beacons, or small wall-top props',
    slot_1: 'Front focal anchor for UV scan VFX or environmental status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abandoned_plaster',
      options: ['abandoned_plaster', 'rust_bunker', 'forensic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    dripCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasEvidenceFrame: {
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
      label: 'Abandoned Plaster Plaque',
      values: { colorway: 'abandoned_plaster', accentColor: '', panelWidth: 0.76, dripCount: 4, hasEvidenceFrame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Raw Slate Fragment',
      values: { colorway: 'forensic_slate', accentColor: '', panelWidth: 0.56, dripCount: 2, hasEvidenceFrame: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Bunker Warning Panel',
      values: { colorway: 'rust_bunker', accentColor: '', panelWidth: 1.04, dripCount: 6, hasEvidenceFrame: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV Luminol Crime Scene',
      values: { colorway: 'forensic_slate', accentColor: '#00E5FF', panelWidth: 0.80, dripCount: 5, hasEvidenceFrame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unframed Bunker Slab',
      values: { colorway: 'rust_bunker', accentColor: '#FF3B6B', panelWidth: 0.92, dripCount: 3, hasEvidenceFrame: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_caution_barricade',
    'forensic_uv_lantern',
    'wall_mounted_evidence_board',
    'cracked_asylum_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abandoned_plaster', 'rust_bunker', 'forensic_slate'], 'abandoned_plaster');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.56, 1.04, 0.76);
  const dripCount = clampInt(options.dripCount, 2, 6, 4);
  const hasEvidenceFrame = options.hasEvidenceFrame !== undefined ? Boolean(options.hasEvidenceFrame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, dripCount, hasEvidenceFrame, nightMode, scale: scaleVal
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
    abandoned_plaster: {
      slab: '#C9C1B4',
      frame: '#5A554E',
      metal: '#3A414A',
      brass: '#C99B48',
      blood: '#7E121B',
      tag: '#E8DFC8',
      uv: '#00E5FF'
    },
    rust_bunker: {
      slab: '#9C9489',
      frame: '#5B4336',
      metal: '#423934',
      brass: '#C28A3E',
      blood: '#6A0E15',
      tag: '#E2C98F',
      uv: '#FF3B6B'
    },
    forensic_slate: {
      slab: '#88909C',
      frame: '#3F4652',
      metal: '#2E343E',
      brass: '#D4A24C',
      blood: '#8C1420',
      tag: '#F4E59C',
      uv: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.abandoned_plaster;
  const uvHex = resolveHex(accentColor, pal.uv);

  const S = scaleVal;
  const slabW = panelWidth * S;
  const slabH = panelWidth * 1.18 * S;
  const slabD = 0.056 * S;
  const frameBorder = 0.044 * S;
  const recessDepth = 0.018 * S;
  const innerW = slabW - 0.100 * S;
  const innerH = slabH - 0.100 * S;
  const innerD = 0.022 * S;
  const centerY = slabH * 0.5;
  const innerCenterZ = slabD - recessDepth + 0.002 * S;
  const innerFrontZ = innerCenterZ + innerD * 0.5;
  const cleatD = 0.016 * S;
  const rBolt = 0.012 * S;
  const rRing = 0.028 * S;
  const rPin = 0.014 * S;

  const L = strictLayout({
    S, slabW, slabH, slabD, frameBorder, recessDepth,
    innerW, innerH, innerD, centerY, innerCenterZ, innerFrontZ,
    cleatD, rBolt, rRing, rPin, dripCount, hasEvidenceFrame
  });

  const matSlab = makeMat('mat_decal_slab', 'stone_mineral', {
    color: pal.slab, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_decal_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.62, metalness: 0.12,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_decal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_decal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlood = makeMat('mat_decal_blood', 'primary_surface', {
    color: pal.blood, roughness: 0.14, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.12
  });
  const matTag = makeMat('mat_decal_tag', 'cloth_accent', {
    color: pal.tag, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matUvGlow = makeMat('mat_decal_uv_glow', 'emissive_core', {
    color: uvHex, roughness: 0.14, metalness: 0.12,
    emissive: uvHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: uvHex, dayEmissiveIntensity: 0.12,
    nightEmissive: uvHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matHandDecal = makeCanvasDecal('mat_handprint_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    // Subtle distressed plaster grime border vignette
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.46, w * 0.12, w * 0.5, h * 0.5, w * 0.54);
    grad.addColorStop(0, 'rgba(90, 12, 18, 0.14)');
    grad.addColorStop(0.7, 'rgba(60, 10, 14, 0.05)');
    grad.addColorStop(1, 'rgba(20, 16, 14, 0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Downward drag-smear streaks beneath palm and fingers
    const smearSpecs = [
      [0.34, 0.40, 0.036, 0.42],
      [0.44, 0.34, 0.042, 0.50],
      [0.54, 0.36, 0.038, 0.46],
      [0.64, 0.44, 0.030, 0.36],
      [0.24, 0.58, 0.028, 0.28]
    ];
    for (const [sx, sy, sw, sh] of smearSpecs) {
      const sGrad = ctx2d.createLinearGradient(0, sy * h, 0, (sy + sh) * h);
      sGrad.addColorStop(0, 'rgba(128, 16, 24, 0.88)');
      sGrad.addColorStop(0.65, 'rgba(110, 14, 20, 0.52)');
      sGrad.addColorStop(1, 'rgba(92, 10, 16, 0.0)');
      ctx2d.fillStyle = sGrad;
      ctx2d.beginPath();
      ctx2d.roundRect((sx - sw * 0.5) * w, sy * h, sw * w, sh * h, sw * w * 0.45);
      ctx2d.fill();
    }

    // Stylized palm core (slightly rotated for natural urgent press)
    ctx2d.save();
    ctx2d.translate(w * 0.50, h * 0.50);
    ctx2d.rotate(-0.10);

    ctx2d.fillStyle = '#7E111B';
    ctx2d.beginPath();
    ctx2d.ellipse(0, h * 0.04, w * 0.175, h * 0.155, 0.05, 0, Math.PI * 2);
    ctx2d.fill();

    // Inner palm hollow highlight (negative-space palm arch)
    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.beginPath();
    ctx2d.ellipse(-w * 0.01, h * 0.055, w * 0.058, h * 0.048, -0.15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'source-over';

    // Darker crimson heel-of-palm pad
    ctx2d.fillStyle = '#5D0A12';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.055, h * 0.125, w * 0.088, h * 0.068, 0.18, 0, Math.PI * 2);
    ctx2d.fill();

    // 4 splayed fingers + opposable thumb
    const fingers = [
      { x: -0.135, y: -0.195, rx: 0.036, ry: 0.135, rot: -0.20 },
      { x: -0.042, y: -0.255, rx: 0.039, ry: 0.165, rot: -0.06 },
      { x: 0.058,  y: -0.238, rx: 0.037, ry: 0.152, rot: 0.08 },
      { x: 0.148,  y: -0.170, rx: 0.032, ry: 0.118, rot: 0.24 },
      { x: -0.228, y: 0.055,  rx: 0.040, ry: 0.108, rot: -0.92 }
    ];
    for (const f of fingers) {
      ctx2d.save();
      ctx2d.translate(f.x * w, f.y * h);
      ctx2d.rotate(f.rot);
      ctx2d.fillStyle = '#87131E';
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, f.rx * w, f.ry * h, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#5B0B13';
      ctx2d.beginPath();
      ctx2d.ellipse(0, -f.ry * h * 0.56, f.rx * w * 0.72, f.ry * h * 0.34, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.restore();

    // Crisp radial splatter droplets
    const drops = [
      [0.20, 0.24, 9], [0.27, 0.16, 6], [0.76, 0.22, 8], [0.82, 0.35, 5],
      [0.18, 0.74, 7], [0.79, 0.68, 10], [0.72, 0.80, 6], [0.30, 0.86, 5],
      [0.62, 0.14, 5], [0.85, 0.52, 6], [0.14, 0.44, 5], [0.46, 0.89, 7]
    ];
    ctx2d.fillStyle = '#7A1019';
    for (const [dx, dy, dr] of drops) {
      ctx2d.beginPath();
      ctx2d.arc(dx * w, dy * h, dr, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Subtle forensic scale ticks in lower-left corner
    ctx2d.strokeStyle = 'rgba(42, 38, 34, 0.55)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, h - 54, 118, 28);
    ctx2d.fillStyle = 'rgba(42, 38, 34, 0.72)';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAMPLE 04-B', 83, h - 40, 106);
  }, {
    width: 512,
    height: 512,
    roughness: 0.24,
    metalness: 0.04,
    transparent: true,
    alphaTest: 0.04,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: uvHex,
    nightEmissiveIntensity: 0.36,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_header_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let x = -h; x < w + h; x += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#24282E';
    ctx2d.fillRect(34, 10, w - 68, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 12, w - 72, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONTAINMENT SECTOR 04', w * 0.5, h * 0.51, w - 88);
  }, {
    width: 256,
    height: 64,
    roughness: 0.42,
    metalness: 0.16,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abandoned_plaster;
    const uHex = rHex(applied.accentColor, p.uv);
    if (matByName.mat_decal_slab) matByName.mat_decal_slab.color.set(p.slab);
    if (matByName.mat_decal_frame) matByName.mat_decal_frame.color.set(p.frame);
    if (matByName.mat_decal_metal) matByName.mat_decal_metal.color.set(p.metal);
    if (matByName.mat_decal_brass) matByName.mat_decal_brass.color.set(p.brass);
    if (matByName.mat_decal_blood) matByName.mat_decal_blood.color.set(p.blood);
    if (matByName.mat_decal_tag) matByName.mat_decal_tag.color.set(p.tag);
    if (matByName.mat_decal_uv_glow) {
      matByName.mat_decal_uv_glow.color.set(uHex);
      setDayEmissive(matByName.mat_decal_uv_glow, uHex, 0.12);
      setNightEmissive(matByName.mat_decal_uv_glow, uHex, 1.35);
    }
    if (matByName.mat_handprint_decal) {
      setDayEmissive(matByName.mat_handprint_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_handprint_decal, uHex, 0.36);
    }
  });

  // Primary Massing: Recessed wall-mounted backing plaque + inner plaster tablet
  const frameGeo = makeRecessedPanel(L.slabW, L.slabH, L.slabD, L.frameBorder, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const backingFrame = markNamedPart(makeMesh('decal_backing_frame', frameGeo, matFrame));
  backingFrame.position.set(0, L.centerY, L.slabD * 0.5);
  animGroup.add(backingFrame);
  frameGeo.dispose();

  const innerGeo = makeRoundedBox(L.innerW, L.innerH, L.innerD, 0.008 * S, 2, 2.35);
  const innerSlab = markNamedPart(makeMesh('decal_inner_plaster', innerGeo, matSlab));
  innerSlab.position.set(0, L.centerY, L.innerCenterZ);
  animGroup.add(innerSlab);
  innerGeo.dispose();

  mountSurfaceDecal('handprint_decal', innerSlab, matHandDecal, [L.innerW * 0.90, L.innerH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Secondary Massing: Sculpted 3D viscous blood drip trails + teardrop beads
  const dripSpacing = (L.innerW * 0.56) / Math.max(1, L.dripCount - 1);
  const dripStartX = -L.innerW * 0.28;
  for (let i = 0; i < L.dripCount; i++) {
    const dx = L.dripCount === 1 ? 0 : dripStartX + i * dripSpacing + (rand() - 0.5) * 0.018 * S;
    const topY = L.centerY - L.innerH * (0.04 + rand() * 0.14);
    const dripLen = L.innerH * (0.22 + (i % 3) * 0.10 + rand() * 0.06);
    const botY = Math.max(0.025 * S, topY - dripLen);
    const midY = (topY + botY) * 0.5;
    const rTrail = (0.0065 + (i % 2) * 0.0022) * S;
    const zBase = L.innerFrontZ + 0.002 * S;
    const zClear = botY < L.frameBorder + 0.02 * S ? L.slabD + 0.005 * S : zBase + 0.004 * S;

    const trailGeo = makeTaperedTube(
      [
        [dx, topY, zBase - 0.005 * S],
        [dx + (rand() - 0.5) * 0.006 * S, midY, zBase + 0.004 * S],
        [dx, botY, zClear]
      ],
      [rTrail * 0.85, rTrail * 0.72, rTrail * 1.15],
      8, 6, { capEnds: true }
    );
    const trailMesh = makeMesh(`blood_drip_trail_${i + 1}`, trailGeo, matBlood);
    animGroup.add(trailMesh);
    trailGeo.dispose();

    const beadGeo = makeSmoothBlob(rTrail * 1.55, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.4, scaleX: 0.88, scaleY: 1.32, scaleZ: 0.72, seed: 11 + i * 7
    });
    const beadMesh = makeMesh(`blood_drip_bead_${i + 1}`, beadGeo, matBlood);
    beadMesh.position.set(dx, botY - rTrail * 0.45, zClear - 0.002 * S);
    animGroup.add(beadMesh);
    beadGeo.dispose();
  }

  // Secondary Massing: Chipped plaster shards along perimeter for silhouette breakup
  const chipSpecs = [
    [-L.slabW * 0.42, L.slabH * 0.88, 0.036, 0.028, 0.22],
    [L.slabW * 0.44, L.slabH * 0.76, 0.032, 0.024, -0.30],
    [-L.slabW * 0.43, L.slabH * 0.16, 0.038, 0.026, 0.18],
    [L.slabW * 0.36, L.slabH * 0.07, 0.034, 0.022, -0.15]
  ];
  for (let ci = 0; ci < chipSpecs.length; ci++) {
    const [cx, cy, cw, ch, rotZ] = chipSpecs[ci];
    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(cw * S, ch * S, 0.018 * S, 0.004 * S, 1, 2.2)
    ));
    const chipMesh = makeMesh(`plaster_chip_${ci + 1}`, chipGeo, matSlab);
    chipMesh.position.set(cx, cy, L.slabD - 0.002 * S);
    chipMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, rotZ);
    animGroup.add(chipMesh);
    chipGeo.dispose();
  }

  // Top-Down Detail: Heavy forged mounting lugs and hanging rings
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 14);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const lx = sx * (L.slabW * 0.34);
    const lug = makeMesh(`top_hang_lug_${sideTag}`, lugGeo, matMetal);
    lug.position.set(lx, L.slabH + 0.008 * S, L.slabD * 0.5);
    animGroup.add(lug);

    const ring = makeMesh(`top_hang_ring_${sideTag}`, ringGeo, matBrass);
    ring.position.set(lx, L.slabH + 0.032 * S, L.slabD * 0.5);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // Back-3/4 Detail: French-cleat wall mounting bars, anchor bolts, and rear serial plate
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW * 0.78, 0.052 * S, L.cleatD, 0.006 * S, 1, 2.8));
  for (const [cTag, cy] of [['top', L.slabH * 0.76], ['bot', L.slabH * 0.24]]) {
    const cleat = makeMesh(`rear_cleat_${cTag}`, cleatGeo, matMetal);
    cleat.position.set(0, cy, 0);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const cy of [L.slabH * 0.76, L.slabH * 0.24]) {
      const bolt = makeMesh(`rear_anchor_bolt_${boltIdx++}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.slabW * 0.30), cy, -L.cleatD * 0.36);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const serialPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.09 * S, 0.045 * S], [0.09 * S, 0.045 * S], [0.09 * S, -0.045 * S], [-0.09 * S, -0.045 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const serialPlate = makeMesh('rear_serial_plate', serialPlateGeo, matBrass);
  serialPlate.position.set(0, L.centerY, -0.002 * S);
  animGroup.add(serialPlate);
  serialPlateGeo.dispose();

  // Always-present forensic UV trace marker pin (lower-left focal affordance)
  const pinHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const pinHousing = markNamedPart(makeMesh('uv_marker_housing', pinHousingGeo, matMetal));
  pinHousing.position.set(-L.slabW * 0.38, L.frameBorder * 0.62, L.slabD + 0.004 * S);
  animGroup.add(pinHousing);
  pinHousingGeo.dispose();

  const uvPinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPin, 0)));
  const uvPin = markNamedPart(makeMesh('uv_trace_pin', uvPinGeo, matUvGlow, false));
  uvPin.position.set(-L.slabW * 0.38, L.frameBorder * 0.62, L.slabD + 0.018 * S);
  animGroup.add(uvPin);
  uvPinGeo.dispose();

  // Structure Knob: Heavy Iron Corner Brackets, Top Warning Header Bar & Clipped Evidence Tag
  if (L.hasEvidenceFrame) {
    const bracketHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.034 * S, L.slabD + 0.018 * S, 0.007 * S, 1, 2.8));
    const bracketVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.115 * S, L.slabD + 0.018 * S, 0.007 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`;
        const bx = sx * (L.slabW * 0.5 - 0.046 * S);
        const by = L.centerY + sy * (L.slabH * 0.5 - 0.014 * S);
        const brH = makeMesh(`corner_bracket_h_${tag}`, bracketHGeo, matMetal);
        brH.position.set(bx, by, L.slabD * 0.5);
        animGroup.add(brH);

        const vx = sx * (L.slabW * 0.5 - 0.014 * S);
        const vy = L.centerY + sy * (L.slabH * 0.5 - 0.046 * S);
        const brV = makeMesh(`corner_bracket_v_${tag}`, bracketVGeo, matMetal);
        brV.position.set(vx, vy, L.slabD * 0.5);
        animGroup.add(brV);

        const riv1 = makeMesh(`bracket_rivet_a_${tag}`, rivetGeo, matBrass);
        riv1.position.set(sx * (L.slabW * 0.5 - 0.075 * S), by, L.slabD + 0.011 * S);
        animGroup.add(riv1);

        const riv2 = makeMesh(`bracket_rivet_b_${tag}`, rivetGeo, matBrass);
        riv2.position.set(vx, L.centerY + sy * (L.slabH * 0.5 - 0.075 * S), L.slabD + 0.011 * S);
        animGroup.add(riv2);
      }
    }
    bracketHGeo.dispose();
    bracketVGeo.dispose();
    rivetGeo.dispose();

    const headerW = L.slabW * 0.62;
    const headerH = 0.076 * S;
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.026 * S, 0.007 * S, 1, 2.8));
    const headerBar = markNamedPart(makeMesh('warning_header_bar', headerGeo, matMetal));
    headerBar.position.set(0, L.slabH - 0.008 * S, L.slabD + 0.006 * S);
    animGroup.add(headerBar);
    headerGeo.dispose();

    mountSurfaceDecal('warning_header_decal', headerBar, matHeaderDecal, [headerW * 0.90, headerH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric forensic evidence tag clipped to lower-right corner
    const tagPivotX = L.slabW * 0.34;
    const tagPivotY = L.slabH * 0.14;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const clipMesh = markNamedPart(makeMesh('evidence_tag_clip', clipGeo, matBrass));
    clipMesh.position.set(tagPivotX, tagPivotY + 0.068 * S, L.slabD + 0.008 * S);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.052 * S, 0.064 * S], [0.052 * S, 0.064 * S], [0.058 * S, -0.068 * S], [-0.058 * S, -0.068 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('evidence_tag_card', tagGeo, matTag));
    tagMesh.position.set(tagPivotX + 0.006 * S, tagPivotY, L.slabD + 0.011 * S);
    tagMesh.rotation.set(0, 0, -0.14);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const tagLedGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const tagLed = makeMesh('evidence_uv_led', tagLedGeo, matUvGlow, false);
    tagLed.position.set(tagPivotX, tagPivotY + 0.068 * S, L.slabD + 0.022 * S);
    animGroup.add(tagLed);
    tagLedGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.centerY, -L.cleatD * 0.5], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.slabH, L.slabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.centerY, L.slabD + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_handprint_prop',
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