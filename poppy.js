// Asset: poppy | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi meadow poppy botanical cluster with cupped layered petals, fluted seed pod, stamens & nodding bud.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'poppy',
    name: 'Meadow Poppy',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_scatter', 'night_glow_pollen', 'equippable_sockets'],
    sceneTags: ['poppy', 'flower', 'botanical', 'meadow', 'flora', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scarlet_field', options: ['scarlet_field', 'california_gold', 'iceland_ivory', 'midnight_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.66, min: 0.48, max: 0.84, step: 0.06 },
        bloomCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBudAndDew: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scarlet Field Poppy', values: { colorway: 'scarlet_field', accentColor: '', stemHeight: 0.66, bloomCount: 2, hasBudAndDew: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Golden Sprout', values: { colorway: 'california_gold', accentColor: '', stemHeight: 0.48, bloomCount: 1, hasBudAndDew: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Meadow Trio', values: { colorway: 'scarlet_field', accentColor: '', stemHeight: 0.84, bloomCount: 3, hasBudAndDew: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Plum Poppy', values: { colorway: 'midnight_plum', accentColor: '#FF9E2C', stemHeight: 0.72, bloomCount: 2, hasBudAndDew: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ivory Alpine Cluster', values: { colorway: 'iceland_ivory', accentColor: '#FF5A79', stemHeight: 0.60, bloomCount: 3, hasBudAndDew: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['meadow_sunflower', 'forest_wild_mushroom', 'mossy_garden_boulder', 'meadow_lavender_tuft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scarlet_field', 'california_gold', 'iceland_ivory', 'midnight_plum'], 'scarlet_field');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.48, 0.84, 0.66);
    const bloomCount = clampInt(options.bloomCount, 1, 3, 2);
    const hasBudAndDew = options.hasBudAndDew !== undefined ? Boolean(options.hasBudAndDew) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomCount, hasBudAndDew, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scarlet_field: { petal: '#D9323B', petalInner: '#B81F2C', stem: '#4B8B46', leaf: '#3D7A3C', moss: '#56A846', soil: '#5E4634', pebble: '#7A828E', pod: '#6B9952', stigma: '#251F24', pollen: '#F5B82E' },
        california_gold: { petal: '#F28F27', petalInner: '#D96B16', stem: '#548F44', leaf: '#427D3B', moss: '#64AD47', soil: '#6B4E35', pebble: '#8A8478', pod: '#76A154', stigma: '#2E2219', pollen: '#FFE05C' },
        iceland_ivory: { petal: '#F7EFE2', petalInner: '#EBD9C3', stem: '#5C9456', leaf: '#498249', moss: '#69B05B', soil: '#5A4A3E', pebble: '#848C96', pod: '#78A665', stigma: '#332B29', pollen: '#FFB636' },
        midnight_plum: { petal: '#7A2E6B', petalInner: '#591D4F', stem: '#3B6E52', leaf: '#2E5C45', moss: '#3E7D5A', soil: '#463A38', pebble: '#636A75', pod: '#528062', stigma: '#1A151E', pollen: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.scarlet_field;
    const pollenHex = resolveHex(accentColor, pal.pollen);

    const L = strictLayout({
        S,
        bloomCount,
        hasBudAndDew,
        rPlinth: 0.21 * S,
        plinthH: 0.085 * S,
        stemH: stemHeight * S,
        rStemBase: 0.017 * S,
        rStemTop: 0.011 * S,
        petalW: 0.145 * S,
        petalH: 0.135 * S,
        petalThick: 0.008 * S,
        rPod: 0.036 * S,
        podH: 0.048 * S,
        rBud: 0.032 * S,
        leafW: 0.072 * S,
        leafH: 0.175 * S
    });

    const matSoil = makeMat('mat_poppy_soil', 'stone_mineral', { color: pal.soil, roughness: 0.91, metalness: 0.02, aoBottom: 0.56 });
    const matPebble = makeMat('mat_poppy_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.86, metalness: 0.03 });
    const matMoss = makeMat('mat_poppy_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.62 });
    const matStem = makeMat('mat_poppy_stem', 'wood_natural', { color: pal.stem, roughness: 0.72, metalness: 0.02 });
    const matLeaf = makeMat('mat_poppy_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide });
    const matPetal = makeMat('mat_poppy_petal', 'cloth_accent', { color: pal.petal, roughness: 0.42, metalness: 0.04, side: THREE.DoubleSide, aoBottom: 0.74 });
    const matPetalInner = makeMat('mat_poppy_petal_inner', 'cloth_accent', { color: pal.petalInner, roughness: 0.40, metalness: 0.04, side: THREE.DoubleSide, aoBottom: 0.70 });
    const matPod = makeMat('mat_poppy_pod', 'organic_skin', { color: pal.pod, roughness: 0.54, metalness: 0.03 });
    const matStigma = makeMat('mat_poppy_stigma', 'secondary_trim', { color: pal.stigma, roughness: 0.58, metalness: 0.06 });
    const matPollen = makeMat('mat_poppy_pollen', 'emissive_core', {
        color: pollenHex, roughness: 0.24, metalness: 0.12,
        emissive: pollenHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pollenHex, dayEmissiveIntensity: 0.14,
        nightEmissive: pollenHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matDew = makeMat('mat_poppy_dew', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false
    });

    const stigmaDecalMat = makeCanvasDecal('mat_poppy_stigma_star', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx2d.fillStyle = '#241D22';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#6E8F52';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.lineCap = 'round';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.16, cy + Math.sin(a) * rOuter * 0.16);
            ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.84, cy + Math.sin(a) * rOuter * 0.84);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#B8C97E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scarlet_field;
        const g = rHex(applied.accentColor, p.pollen);
        if (matByName.mat_poppy_petal) matByName.mat_poppy_petal.color.set(p.petal);
        if (matByName.mat_poppy_petal_inner) matByName.mat_poppy_petal_inner.color.set(p.petalInner);
        if (matByName.mat_poppy_stem) matByName.mat_poppy_stem.color.set(p.stem);
        if (matByName.mat_poppy_leaf) matByName.mat_poppy_leaf.color.set(p.leaf);
        if (matByName.mat_poppy_moss) matByName.mat_poppy_moss.color.set(p.moss);
        if (matByName.mat_poppy_soil) matByName.mat_poppy_soil.color.set(p.soil);
        if (matByName.mat_poppy_pebble) matByName.mat_poppy_pebble.color.set(p.pebble);
        if (matByName.mat_poppy_pod) matByName.mat_poppy_pod.color.set(p.pod);
        if (matByName.mat_poppy_stigma) matByName.mat_poppy_stigma.color.set(p.stigma);
        if (matByName.mat_poppy_pollen) {
            matByName.mat_poppy_pollen.color.set(g);
            setDayEmissive(matByName.mat_poppy_pollen, g, 0.14);
            setNightEmissive(matByName.mat_poppy_pollen, g, 1.35);
        }
    });

    // ---- 1. Grounded Miniature Soil Plinth & Moss Cushions ----
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.94, L.plinthH * 0.68],
        [L.rPlinth * 0.68, L.plinthH * 0.94],
        [0, L.plinthH]
    ], 18);
    const soilPlinth = markNamedPart(makeMesh('poppy_soil_plinth', soilGeo, matSoil));
    animGroup.add(soilPlinth);

    const mossOffsets = [
        [0.065 * S, L.plinthH * 0.72, 0.055 * S, 0.088 * S, 1.25, 0.52, 1.1],
        [-0.072 * S, L.plinthH * 0.68, 0.042 * S, 0.082 * S, 1.15, 0.48, 1.22],
        [-0.015 * S, L.plinthH * 0.74, -0.078 * S, 0.094 * S, 1.30, 0.50, 1.05]
    ];
    for (let i = 0; i < mossOffsets.length; i++) {
        const [mx, my, mz, rM, sx, sy, sz] = mossOffsets[i];
        const mGeo = makeSmoothBlob(rM, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + i * 7 });
        const moss = makeMesh(`poppy_moss_tuft_${i + 1}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(moss);
    }

    // ---- 2. Basal Rosette of Sculpted Vinyl Poppy Leaves ----
    const leafGeo = makeCurvedPatch(L.leafW, L.leafH, 0.009 * S, 0.36, 0.52, { segX: 6, segY: 7, oval: 0.82 });
    const leafCount = 6;
    const leafMeshes = [];
    for (let i = 0; i < leafCount; i++) {
        const ang = (i / leafCount) * Math.PI * 2 + 0.28 + (rand() - 0.5) * 0.18;
        const leafHolder = makeGroup(`poppy_leaf_holder_${i + 1}`);
        leafHolder.position.set(Math.sin(ang) * 0.025 * S, L.plinthH * 0.82, Math.cos(ang) * 0.025 * S);
        leafHolder.rotation.y = ang;
        const leafMesh = makeMesh(`poppy_basal_leaf_${i + 1}`, leafGeo, matLeaf);
        const tilt = 0.88 + (i % 2) * 0.18 + (rand() - 0.5) * 0.08;
        leafMesh.position.set(0, L.leafH * 0.34, L.leafH * 0.36);
        leafMesh.rotation.set(tilt, 0, (rand() - 0.5) * 0.12);
        leafHolder.add(leafMesh);
        animGroup.add(leafHolder);
        leafMeshes.push(leafMesh);
    }

    // ---- 3. Reusable Poppy Bloom Builder ----
    const calyxGeo = makeLatheProfile([
        [0, 0],
        [L.rStemTop * 1.15, 0.002 * S],
        [L.rPod * 0.92, 0.016 * S],
        [L.rPod * 0.78, 0.024 * S],
        [0, 0.018 * S]
    ], 12);

    const podGeo = makeLatheProfile([
        [0, 0],
        [L.rPod * 0.56, 0.004 * S],
        [L.rPod * 0.98, L.podH * 0.42],
        [L.rPod * 0.92, L.podH * 0.78],
        [L.rPod * 1.04, L.podH * 0.92],
        [L.rPod * 0.88, L.podH],
        [0, L.podH * 0.98]
    ], 14);

    const stigmaCrownGeo = makeLatheProfile([
        [0, 0],
        [L.rPod * 0.94, 0.002 * S],
        [L.rPod * 0.96, 0.009 * S],
        [L.rPod * 0.72, 0.013 * S],
        [0, 0.011 * S]
    ], 14);

    const outerPetalGeo = makeCurvedPatch(L.petalW, L.petalH, L.petalThick, 0.72, 0.62, { segX: 8, segY: 8, oval: 0.86 });
    const innerPetalGeo = makeCurvedPatch(L.petalW * 0.88, L.petalH * 0.90, L.petalThick, 0.82, 0.70, { segX: 8, segY: 8, oval: 0.88 });
    const antherGeo = makeSmoothBlob(0.0075 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.95 });

    const buildPoppyBloom = (idx, spec) => {
        const { basePos, midPos, tipPos, headTiltX, headTiltZ, headYaw, bloomScale } = spec;
        const bS = bloomScale;

        const stemPts = [
            [basePos[0], basePos[1] - 0.018 * S, basePos[2]],
            [basePos[0] + (midPos[0] - basePos[0]) * 0.45, basePos[1] + (midPos[1] - basePos[1]) * 0.45, basePos[2] + (midPos[2] - basePos[2]) * 0.45],
            midPos,
            [tipPos[0] - (tipPos[0] - midPos[0]) * 0.15, tipPos[1] - 0.025 * S * bS, tipPos[2] - (tipPos[2] - midPos[2]) * 0.15],
            [tipPos[0], tipPos[1] + 0.008 * S * bS, tipPos[2]]
        ];
        const stemGeo = makeTaperedTube(
            stemPts,
            [L.rStemBase * bS, L.rStemBase * 0.86 * bS, L.rStemTop * 1.12 * bS, L.rStemTop * 0.96 * bS, L.rStemTop * 1.05 * bS],
            14, 8, { capEnds: true }
        );
        const stemMesh = markNamedPart(makeMesh(`poppy_stem_${idx}`, stemGeo, matStem));
        animGroup.add(stemMesh);

        const headGroup = makeGroup(`poppy_bloom_${idx}`);
        headGroup.position.set(tipPos[0], tipPos[1], tipPos[2]);
        headGroup.rotation.set(headTiltX, headYaw, headTiltZ);
        animGroup.add(headGroup);

        const calyx = makeMesh(`poppy_calyx_${idx}`, calyxGeo, matStem);
        calyx.scale.set(bS, bS, bS);
        headGroup.add(calyx);

        const pod = markNamedPart(makeMesh(`poppy_seed_pod_${idx}`, podGeo, matPod));
        pod.position.set(0, 0.012 * S * bS, 0);
        pod.scale.set(bS, bS, bS);
        headGroup.add(pod);

        const stigma = makeMesh(`poppy_stigma_cap_${idx}`, stigmaCrownGeo, matStigma);
        stigma.position.set(0, (0.012 * S + L.podH - 0.002 * S) * bS, 0);
        stigma.scale.set(bS, bS, bS);
        headGroup.add(stigma);

        mountSurfaceDecal(
            `poppy_stigma_star_${idx}`,
            stigma,
            stigmaDecalMat,
            [L.rPod * 1.62 * bS, L.rPod * 1.62 * bS],
            { face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: headGroup }
        );

        // 2 Inner + 2 Outer staggered cupped poppy petals
        const petalConfigs = [
            { ang: 0.15, inner: true, tilt: 0.62, rOff: 0.044 * S },
            { ang: Math.PI + 0.15, inner: true, tilt: 0.65, rOff: 0.044 * S },
            { ang: Math.PI * 0.5 + 0.15, inner: false, tilt: 0.84, rOff: 0.056 * S },
            { ang: Math.PI * 1.5 + 0.15, inner: false, tilt: 0.80, rOff: 0.056 * S }
        ];
        for (let p = 0; p < petalConfigs.length; p++) {
            const cfg = petalConfigs[p];
            const pPivot = makeGroup(`poppy_petal_arm_${idx}_${p + 1}`);
            pPivot.position.set(0, (cfg.inner ? 0.018 : 0.014) * S * bS, 0);
            pPivot.rotation.y = cfg.ang + (rand() - 0.5) * 0.10;

            const petal = makeMesh(
                `poppy_petal_${idx}_${p + 1}`,
                cfg.inner ? innerPetalGeo : outerPetalGeo,
                cfg.inner ? matPetalInner : matPetal
            );
            petal.scale.set(bS, bS, bS);
            petal.position.set(0, L.petalH * (cfg.inner ? 0.34 : 0.30) * bS, cfg.rOff * bS);
            petal.rotation.set(cfg.tilt + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.08);
            pPivot.add(petal);
            headGroup.add(pPivot);
        }

        // Ring of sculpted stamens with glowing pollen anthers
        const stamenCount = idx === 1 ? 10 : 8;
        for (let st = 0; st < stamenCount; st++) {
            const sa = (st / stamenCount) * Math.PI * 2 + idx * 0.3;
            const rBase = L.rPod * 0.82 * bS;
            const rTip = L.rPod * (1.38 + (st % 2) * 0.14) * bS;
            const yTip = (0.016 * S + L.podH * (0.95 + (st % 2) * 0.14)) * bS;
            const pA = [Math.cos(sa) * rBase, 0.014 * S * bS, Math.sin(sa) * rBase];
            const pB = [Math.cos(sa) * rTip, yTip, Math.sin(sa) * rTip];
            makeStrutBetween(`poppy_filament_${idx}_${st + 1}`, pA, pB, [0.0032 * S * bS, 0.0024 * S * bS], matStigma, {
                embed: 0.004 * S * bS, radialSeg: 5, shadow: false, parent: headGroup
            });
            const anther = makeMesh(`poppy_anther_${idx}_${st + 1}`, antherGeo, matPollen, false);
            anther.position.set(pB[0], pB[1] + 0.003 * S * bS, pB[2]);
            anther.rotation.y = -sa;
            anther.scale.set(bS, bS, bS);
            headGroup.add(anther);
        }
    };

    const bloomSpecs = [
        {
            basePos: [0.01 * S, L.plinthH * 0.85, 0.01 * S],
            midPos: [0.045 * S, L.plinthH + L.stemH * 0.52, 0.025 * S],
            tipPos: [0.015 * S, L.plinthH + L.stemH, 0.032 * S],
            headTiltX: 0.24, headTiltZ: -0.08, headYaw: 0.18, bloomScale: 1.0
        },
        {
            basePos: [-0.038 * S, L.plinthH * 0.82, -0.022 * S],
            midPos: [-0.105 * S, L.plinthH + L.stemH * 0.44, -0.055 * S],
            tipPos: [-0.138 * S, L.plinthH + L.stemH * 0.74, -0.068 * S],
            headTiltX: 0.18, headTiltZ: 0.34, headYaw: -0.75, bloomScale: 0.80
        },
        {
            basePos: [0.042 * S, L.plinthH * 0.82, -0.035 * S],
            midPos: [0.118 * S, L.plinthH + L.stemH * 0.38, -0.065 * S],
            tipPos: [0.148 * S, L.plinthH + L.stemH * 0.64, -0.048 * S],
            headTiltX: -0.14, headTiltZ: -0.36, headYaw: 1.15, bloomScale: 0.74
        }
    ];

    for (let b = 0; b < L.bloomCount; b++) {
        buildPoppyBloom(b + 1, bloomSpecs[b]);
    }

    // ---- 4. Optional Structure: Nodding Shepherd's-Crook Bud, River Pebbles & Dewdrops ----
    if (L.hasBudAndDew) {
        const budStemPts = [
            [-0.022 * S, L.plinthH * 0.78, 0.045 * S],
            [-0.055 * S, L.plinthH + L.stemH * 0.28, 0.095 * S],
            [-0.068 * S, L.plinthH + L.stemH * 0.48, 0.118 * S],
            [-0.058 * S, L.plinthH + L.stemH * 0.54, 0.148 * S],
            [-0.048 * S, L.plinthH + L.stemH * 0.49, 0.165 * S]
        ];
        const budStemGeo = makeTaperedTube(budStemPts, [0.012 * S, 0.010 * S, 0.0085 * S, 0.0075 * S, 0.007 * S], 14, 7, { capEnds: true });
        const budStem = markNamedPart(makeMesh('poppy_bud_stem', budStemGeo, matStem));
        animGroup.add(budStem);

        const budGroup = makeGroup('poppy_nodding_bud');
        budGroup.position.set(-0.048 * S, L.plinthH + L.stemH * 0.49, 0.165 * S);
        budGroup.rotation.set(2.45, -0.32, 0.18);
        animGroup.add(budGroup);

        const budPodGeo = makeLatheProfile([
            [0, 0],
            [L.rBud * 0.65, 0.008 * S],
            [L.rBud, 0.028 * S],
            [L.rBud * 0.74, 0.054 * S],
            [0, 0.068 * S]
        ], 12);
        const budPod = markNamedPart(makeMesh('poppy_bud_sepal', budPodGeo, matStem));
        budGroup.add(budPod);

        const budPeekGeo = makeSmoothBlob(L.rBud * 0.62, { wSeg: 8, hSeg: 7, amp: 0.08, scaleX: 0.65, scaleY: 1.25, scaleZ: 0.92, seed: 31 });
        const budPeek = makeMesh('poppy_bud_petal_peek', budPeekGeo, matPetal);
        budPeek.position.set(0, 0.036 * S, L.rBud * 0.48);
        budGroup.add(budPeek);

        // Asymmetric mossy river pebbles embedded into plinth
        const pebbleSpecs = [
            [0.115 * S, L.plinthH * 0.58, 0.092 * S, 0.036 * S, 1.35, 0.65, 1.05, 41],
            [0.072 * S, L.plinthH * 0.62, 0.128 * S, 0.024 * S, 1.15, 0.72, 1.20, 47],
            [-0.122 * S, L.plinthH * 0.54, -0.085 * S, 0.032 * S, 1.28, 0.62, 0.95, 53]
        ];
        for (let k = 0; k < pebbleSpecs.length; k++) {
            const [px, py, pz, rP, sx, sy, sz, pSeed] = pebbleSpecs[k];
            const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rP, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed })));
            const peb = makeMesh(`poppy_pebble_${k + 1}`, pGeo, matPebble);
            peb.position.set(px, py, pz);
            peb.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
            animGroup.add(peb);
        }

        // Glossy crystal dewdrops seated on basal leaves
        const dewGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1, seed: 61 });
        for (let d = 0; d < 2; d++) {
            const targetLeaf = leafMeshes[d * 2];
            if (targetLeaf) {
                const dew = makeMesh(`poppy_dewdrop_${d + 1}`, dewGeo, matDew, false);
                dew.position.set((d === 0 ? 0.008 : -0.006) * S, 0.012 * S, -0.006 * S);
                targetLeaf.add(dew);
            }
        }
        dewGeo.dispose();
    }

    leafGeo.dispose();
    calyxGeo.dispose();
    podGeo.dispose();
    stigmaCrownGeo.dispose();
    outerPetalGeo.dispose();
    innerPetalGeo.dispose();
    antherGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_status', animGroup, [0.015 * S, L.plinthH + L.stemH + L.podH * 1.4, 0.032 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_poppy_cluster', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}