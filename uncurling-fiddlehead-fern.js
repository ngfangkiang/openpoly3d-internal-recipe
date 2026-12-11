// Asset: uncurling_fiddlehead_fern | Pack: nature | OpenPoly3D V1.0 Recipe
// Description: A stylized, uncurling fiddlehead fern emerging from a mossy soil mound, featuring a chunky vinyl look.

export const meta = {
  id: 'uncurling_fiddlehead_fern',
  name: 'Uncurling Fiddlehead Fern',
  pack: 'nature',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'destructible_foliage', 'customizable_colorway'],
  sceneTags: ['nature', 'foliage', 'fern', 'swamp', 'forest', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    base_attachment: 'Socket on the ground plinth for placing minor scatter or VFX spores'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lush_forest',
      options: ['lush_forest', 'autumn_glow', 'arcane_bioluminescence']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fernHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.60,
      max: 1.20,
      step: 0.05
    },
    unfurlRatio: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    hasSporeGlow: {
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
      label: 'Lush Forest Fern',
      values: { colorway: 'lush_forest', accentColor: '', fernHeight: 0.85, unfurlRatio: 0.25, hasSporeGlow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Baby Fiddlehead Sprouts',
      values: { colorway: 'lush_forest', accentColor: '', fernHeight: 0.60, unfurlRatio: 0.0, hasSporeGlow: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Ancient Giant Fiddlehead',
      values: { colorway: 'autumn_glow', accentColor: '', fernHeight: 1.20, unfurlRatio: 0.50, hasSporeGlow: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Spore Fern',
      values: { colorway: 'arcane_bioluminescence', accentColor: '#00E5FF', fernHeight: 0.90, unfurlRatio: 0.35, hasSporeGlow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unfurling Autumn Fern',
      values: { colorway: 'autumn_glow', accentColor: '#FF9E2C', fernHeight: 1.00, unfurlRatio: 0.80, hasSporeGlow: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_mossy_boulder',
    'glowing_spore_cluster',
    'ancient_forest_tree_trunk',
    'shroom_cluster_scatter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lush_forest', 'autumn_glow', 'arcane_bioluminescence'], 'lush_forest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fernHeight = clamp(options.fernHeight, 0.60, 1.20, 0.85);
  const unfurlRatio = clamp(options.unfurlRatio, 0.0, 1.0, 0.25);
  const hasSporeGlow = options.hasSporeGlow !== undefined ? Boolean(options.hasSporeGlow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, fernHeight, unfurlRatio, hasSporeGlow, nightMode, scale: scaleVal
  });

  const PALETTES = {
    lush_forest: {
      frond: '#3B8C5A', 
      stem: '#56A846', 
      soil: '#5A3A22', 
      moss: '#2E6F40', 
      accent: '#EFFF8A', 
      glow: '#FF9E2C'
    },
    autumn_glow: {
      frond: '#D4A24C', 
      stem: '#C93B4B', 
      soil: '#4A3A2E', 
      moss: '#6E4726', 
      accent: '#FFD54F', 
      glow: '#FF9E2C'
    },
    arcane_bioluminescence: {
      frond: '#1F3F6D', 
      stem: '#1A6F8F', 
      soil: '#252B35', 
      moss: '#0D3E4F', 
      accent: '#00E5FF', 
      glow: '#FF3B6B'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.lush_forest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = fernHeight * S;
  const baseRadius = 0.28 * S;
  const L = strictLayout({ S, totalH, baseRadius });

  // 5-Tier PBR Roughness Ladder
  const matFrond = makeMat('mat_frond', 'organic_skin', { color: pal.frond, roughness: 0.42, metalness: 0.05 });
  const matStem = makeMat('mat_stem', 'organic_skin', { color: pal.stem, roughness: 0.48, metalness: 0.05 });
  const matSoil = makeMat('mat_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.01 });
  const matMoss = makeMat('mat_moss', 'organic_skin', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
  const matAccent = makeMat('mat_accent', 'organic_skin', { color: pal.accent, roughness: 0.35, metalness: 0.08 });
  const matGlow = makeMat('mat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.20,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lush_forest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frond) matByName.mat_frond.color.set(p.frond);
    if (matByName.mat_stem) matByName.mat_stem.color.set(p.stem);
    if (matByName.mat_soil) matByName.mat_soil.color.set(p.soil);
    if (matByName.mat_moss) matByName.mat_moss.color.set(p.moss);
    if (matByName.mat_accent) matByName.mat_accent.color.set(p.accent);
    if (matByName.mat_glow) {
      matByName.mat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_glow, gHex, 1.50);
    }
  });

  // Base Diorama Mound (Moss & Soil)
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseRadius * 2.0, 0.06 * S, L.baseRadius * 2.0, 0.02 * S, 1, 3.2));
  const basePlinth = markNamedPart(makeMesh('fern_plinth_soil', baseGeo, matSoil));
  basePlinth.position.set(0, 0.03 * S, 0);
  animGroup.add(basePlinth);
  baseGeo.dispose();

  const mossMoundGeo = makeSmoothBlob(L.baseRadius * 0.85, {
    wSeg: 10, hSeg: 6, amp: 0.02 * S, freq: 2.0, scaleX: 1.0, scaleY: 0.35, scaleZ: 1.0, seed: 42
  });
  const mossMound = markNamedPart(makeMesh('fern_moss_mound', mossMoundGeo, matMoss));
  mossMound.position.set(0, 0.05 * S, 0);
  animGroup.add(mossMound);
  mossMoundGeo.dispose();

  // Decorative Scatter Rocks on Mound
  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.045 * S, 0)));
  for (const [rIdx, rx, rz, ry] of [[1, -0.15, 0.12, 0.045], [2, 0.16, -0.14, 0.04]]) {
    const rock = makeMesh(`fern_scatter_rock_${rIdx}`, rockGeo, matSoil);
    rock.position.set(rx * S, ry * S, rz * S);
    rock.rotation.set(0.5 * rIdx, 1.2 * rIdx, 0.3 * rIdx);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  // Spiral Curl Math generation using makeTaperedTube
  const tubePoints = [];
  const totalPoints = 28;
  const minCurlAngle = Math.PI * 0.8;
  // Dynamic calculation for unrolling: unfurlRatio = 0.0 means tightly curled, 1.0 is mostly straight upright
  const maxCurlAngle = minCurlAngle + (1.0 - unfurlRatio) * Math.PI * 2.4; 
  const stemHeight = L.totalH * (0.35 + unfurlRatio * 0.45);

  for (let i = 0; i < totalPoints; i++) {
    const t = i / (totalPoints - 1);
    let px = 0;
    let py = 0;
    let pz = 0;

    if (t < 0.45) {
      // Lower stem, mostly straight vertical or slightly curving
      const stemT = t / 0.45;
      py = stemHeight * stemT;
      px = Math.sin(stemT * 0.4) * 0.05 * S;
      pz = -Math.cos(stemT * 0.4) * 0.03 * S;
    } else {
      // Upper spiral spiral curl
      const spiralT = (t - 0.45) / 0.55;
      const angle = spiralT * maxCurlAngle;
      // Exponential decay of radius to create a Fibonacci spiral look
      const spiralRadius = 0.14 * S * Math.pow(0.52, spiralT); 

      // Offset the spiral center from the top of the stem
      const centerX = Math.sin(0.4) * 0.05 * S;
      const centerY = stemHeight + Math.sin(angle) * spiralRadius;
      const centerZ = -Math.cos(0.4) * 0.03 * S + (1.0 - Math.cos(angle)) * spiralRadius;

      px = centerX;
      py = centerY;
      pz = centerZ;
    }
    tubePoints.push(new THREE.Vector3(px, py, pz));
  }

  // Tapered Main Fiddlehead Trunk Stem
  const fernStemGeo = makeTaperedTube(tubePoints, 0.065 * S, 0.015 * S, 8, false);
  const fernStem = markNamedPart(makeMesh('fern_main_stem', fernStemGeo, matStem));
  animGroup.add(fernStem);
  fernStemGeo.dispose();

  // Generate stylized leaf/frond segments along the stem curves
  const frondGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.04 * S, 0.11 * S, 0.012 * S, 1, 3.2));
  const sporeGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  // We place leaflets on the curved portion of the stem
  for (let i = 4; i < totalPoints - 4; i += 2) {
    const t = i / (totalPoints - 1);
    const pt = tubePoints[i];
    const prevPt = tubePoints[i - 1];
    const nextPt = tubePoints[i + 1];

    // Compute simple forward tangent and side axes
    const tangent = new THREE.Vector3().subVectors(nextPt, prevPt).normalize();
    const upAxis = new THREE.Vector3(1, 0, 0); // local wing axis
    const side = new THREE.Vector3().crossVectors(tangent, upAxis).normalize();

    // Scale leaflets smaller towards the tip of the spiral
    const leafScale = (1.0 - t * 0.72) * S;

    for (const sideSign of [-1, 1]) {
      const leafOffset = makeOffsetGroup(animGroup, `frond_offset_${i}_${sideSign > 0 ? 'l' : 'r'}`, {
        pos: [
          pt.x + side.x * sideSign * 0.038 * S,
          pt.y + side.y * sideSign * 0.038 * S,
          pt.z + side.z * sideSign * 0.038 * S
        ]
      });

      const leaf = makeMesh(`fern_leaflet_${i}_${sideSign > 0 ? 'l' : 'r'}`, frondGeo, matFrond);
      leaf.scale.set(leafScale, leafScale, leafScale);
      // Orient leaf pointing outwards and slightly upwards
      leaf.lookAt(new THREE.Vector3(pt.x + side.x * sideSign * 5, pt.y + tangent.y * 2, pt.z + side.z * sideSign * 5));
      leafOffset.add(leaf);

      // Glow Accents / Spores on under-side
      if (hasSporeGlow) {
        const spore = makeMesh(`fern_spore_${i}_${sideSign > 0 ? 'l' : 'r'}`, sporeGeo, matGlow);
        spore.position.set(0, -0.014 * S, -0.02 * S);
        leafOffset.add(spore);
      }
    }
  }
  frondGeo.dispose();
  sporeGeo.dispose();

  // Giant main uncurling crown bulb (at the very tip of the spiral)
  const tipPt = tubePoints[tubePoints.length - 1];
  const tipPrevPt = tubePoints[tubePoints.length - 2];
  const tipTangent = new THREE.Vector3().subVectors(tipPt, tipPrevPt).normalize();

  const crownGeo = makeSmoothBlob(0.075 * S, {
    wSeg: 8, hSeg: 6, amp: 0.008 * S, freq: 3.0, scaleX: 1.1, scaleY: 1.1, scaleZ: 1.1, seed: 9
  });
  const crownBulb = makeMesh('fern_spiral_crown', crownGeo, matAccent);
  crownBulb.position.copy(tipPt);
  crownBulb.lookAt(new THREE.Vector3().addVectors(tipPt, tipTangent));
  animGroup.add(crownBulb);
  crownGeo.dispose();

  // Attach standard interactive sockets and colliders
  addSocket('base_attachment', animGroup, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_fern_body',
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