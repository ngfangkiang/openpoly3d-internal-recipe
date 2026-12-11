// Asset: bioluminescent_fern | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi exoplanet bioluminescent fern with layered pinnate fronds,
// coiled fiddlehead croziers, mossy basalt rhizome mound, and asymmetric spore-lantern stalks.

export const meta = {
    id: 'bioluminescent_fern',
    name: 'Bioluminescent Fern',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'bioluminescent_glow', 'ground_scatter'],
    sceneTags: ['fern', 'bioluminescent', 'flora', 'alien', 'glow', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyan_abyss', options: ['cyan_abyss', 'violet_nebula', 'emerald_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frondCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        frondSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.11 },
        hasSporeCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyan Abyss Fern', values: { colorway: 'cyan_abyss', accentColor: '', frondCount: 7, frondSpread: 1.0, hasSporeCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Forest Sprout', values: { colorway: 'emerald_spore', accentColor: '', frondCount: 5, frondSpread: 0.78, hasSporeCluster: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Nebula Rosette', values: { colorway: 'violet_nebula', accentColor: '', frondCount: 9, frondSpread: 1.24, hasSporeCluster: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Midnight Bioluminescence', values: { colorway: 'cyan_abyss', accentColor: '#00E5FF', frondCount: 7, frondSpread: 1.05, hasSporeCluster: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dense Upright Fronds', values: { colorway: 'violet_nebula', accentColor: '#FF3B6B', frondCount: 9, frondSpread: 0.89, hasSporeCluster: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['luminous_spore_mushroom', 'alien_crystal_cluster', 'glowing_moss_boulder', 'exoplanet_vine_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeMat, makeMesh, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyan_abyss', 'violet_nebula', 'emerald_spore'], 'cyan_abyss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frondCount = clampInt(options.frondCount, 5, 9, 7);
    const frondSpread = clamp(options.frondSpread, 0.78, 1.24, 1.0);
    const hasSporeCluster = options.hasSporeCluster !== undefined ? Boolean(options.hasSporeCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, frondCount, frondSpread, hasSporeCluster, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cyan_abyss: {
            frond: '#1E6B68', frondInner: '#2F9E8F', bark: '#3E3348',
            soil: '#2D2A38', rock: '#485063', moss: '#2E7D6F',
            shell: '#7CEEFF', glow: '#00E5FF'
        },
        violet_nebula: {
            frond: '#4A3170', frondInner: '#7B4FA8', bark: '#3A2842',
            soil: '#2B2336', rock: '#514A66', moss: '#5A438A',
            shell: '#FFA6D6', glow: '#FF3B9A'
        },
        emerald_spore: {
            frond: '#256B43', frondInner: '#48A868', bark: '#4B3A2A',
            soil: '#332C26', rock: '#545E5A', moss: '#4C9A52',
            shell: '#B8FF9E', glow: '#6BFF5C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyan_abyss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frondCount,
        frondSpread,
        hasSporeCluster,
        rMound: 0.42 * S,
        moundH: 0.14 * S,
        rCrown: 0.14 * S,
        crownY: 0.14 * S,
        crownH: 0.16 * S,
        outerReach: 0.68 * frondSpread * S,
        outerHeight: 0.58 * S,
        outerDroop: 0.24 * S,
        innerReach: 0.36 * frondSpread * S,
        innerHeight: 0.62 * S,
        innerDroop: 0.10 * S,
        rStemBase: 0.022 * S,
        rStemTip: 0.006 * S,
        rPearl: 0.024 * S,
        rSori: 0.013 * S,
        rBulb: 0.056 * S
    });

    const matSoil = makeMat('mat_fern_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoBottom: 0.46
    });
    const matRock = makeMat('mat_fern_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.85, metalness: 0.04, microKind: 'stone', aoBottom: 0.52
    });
    const matBark = makeMat('mat_fern_rhizome', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.02, microKind: 'bark', aoBottom: 0.54
    });
    const matMoss = makeMat('mat_fern_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.64, metalness: 0.02, aoBottom: 0.56
    });
    const matFrond = makeMat('mat_fern_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.44, metalness: 0.04, aoAxis: 'y', aoBottom: 0.58
    });
    const matFrondInner = makeMat('mat_fern_frond_inner', 'secondary_trim', {
        color: pal.frondInner, roughness: 0.40, metalness: 0.04, aoAxis: 'y', aoBottom: 0.62
    });
    const matSporeShell = makeMat('mat_fern_spore_shell', 'glass_clear', {
        color: pal.shell, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fern_biolum_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.52,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.52,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.68, pulseAmpRange: [0.80, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyan_abyss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fern_soil) matByName.mat_fern_soil.color.set(p.soil);
        if (matByName.mat_fern_rock) matByName.mat_fern_rock.color.set(p.rock);
        if (matByName.mat_fern_rhizome) matByName.mat_fern_rhizome.color.set(p.bark);
        if (matByName.mat_fern_moss) matByName.mat_fern_moss.color.set(p.moss);
        if (matByName.mat_fern_frond) matByName.mat_fern_frond.color.set(p.frond);
        if (matByName.mat_fern_frond_inner) matByName.mat_fern_frond_inner.color.set(p.frondInner);
        if (matByName.mat_fern_spore_shell) matByName.mat_fern_spore_shell.color.set(p.shell);
        if (matByName.mat_fern_biolum_core) {
            matByName.mat_fern_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_fern_biolum_core, g, 0.52);
            setNightEmissive(matByName.mat_fern_biolum_core, g, 1.65);
        }
    });

    const baseGroup = new THREE.Group();
    baseGroup.name = 'fern_ground_cluster';
    animGroup.add(baseGroup);

    const moundMesh = markNamedPart(makeMesh(
        'fern_soil_mound',
        makeSmoothBlob(L.rMound, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.3, scaleX: 1.12, scaleY: 0.34, scaleZ: 1.06, seed: 11 }),
        matSoil
    ));
    moundMesh.position.set(0, L.moundH * 0.52, 0);
    baseGroup.add(moundMesh);

    const crownPts = [
        [0, 0],
        [L.rCrown * 1.38, 0.005 * S],
        [L.rCrown * 1.18, L.crownH * 0.32],
        [L.rCrown * 0.92, L.crownH * 0.68],
        [L.rCrown * 0.74, L.crownH * 0.95],
        [0, L.crownH * 1.04]
    ];
    const crownMesh = markNamedPart(makeMesh('fern_rhizome_crown', makeLatheProfile(crownPts, 14), matBark));
    crownMesh.position.set(0, L.moundH * 0.45, 0);
    baseGroup.add(crownMesh);

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.08 * S, 0], r: 0.14 * S },
        { op: 'add', pos: [0.09 * S, 0.06 * S, 0.04 * S], r: 0.10 * S },
        { op: 'add', pos: [-0.07 * S, 0.13 * S, -0.03 * S], r: 0.09 * S },
        { op: 'sub', pos: [0.04 * S, 0.15 * S, 0.08 * S], r: 0.06 * S }
    ], { resolution: 18, blend: 0.045 * S, noiseAmp: 0.015 * S, seed: 37 })));
    const heroRock = markNamedPart(makeMesh('fern_basalt_boulder', rockGeo, matRock));
    heroRock.position.set(-0.22 * S, L.moundH * 0.35, -0.16 * S);
    heroRock.rotation.set(0.05, 0.55, -0.06);
    baseGroup.add(heroRock);

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 19 })));
    const pebbleMesh = makeMesh('fern_flank_pebble', pebbleGeo, matRock);
    pebbleMesh.position.set(0.24 * S, L.moundH * 0.48, 0.15 * S);
    pebbleMesh.rotation.set(-0.04, 1.2, 0.05);
    baseGroup.add(pebbleMesh);

    const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.56, scaleZ: 1.15, seed: 29 });
    for (const [mi, mx, my, mz, ms, mry] of [
        [1, 0.20 * S, L.moundH * 0.76, -0.18 * S, 1.05, 0.4],
        [2, -0.18 * S, L.moundH * 0.80, 0.20 * S, 0.92, 1.7],
        [3, 0.02 * S, L.moundH * 0.82, -0.26 * S, 0.84, 2.5],
        [4, -0.24 * S, L.moundH * 1.12, -0.14 * S, 0.72, 0.9]
    ]) {
        const moss = makeMesh(`fern_moss_cushion_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.scale.setScalar(ms);
        moss.rotation.y = mry;
        baseGroup.add(moss);
    }
    mossGeo.dispose();

    const canopyCrownPivot = mountPivotAtLocal('canopy_crown_pivot', animGroup, [0, L.crownY, 0], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
    });

    const evalFrondPt = (u, reach, height, droop) => [
        0,
        Math.sin(u * Math.PI * 0.72) * height - Math.pow(u, 2.35) * droop,
        u * reach
    ];

    const pinnaOutline = [
        [0, -0.012 * S],
        [0.024 * S, 0.018 * S],
        [0.032 * S, 0.068 * S],
        [0.022 * S, 0.125 * S],
        [0, 0.168 * S],
        [-0.022 * S, 0.125 * S],
        [-0.032 * S, 0.068 * S],
        [-0.024 * S, 0.018 * S]
    ];
    const pinnaGeo = makeBeveledExtrude(pinnaOutline, 0.014 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 1, bevelSegments: 1
    });
    const soriGeo = makeSmoothBlob(L.rSori, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });
    const pearlGeo = makeSmoothBlob(L.rPearl, { wSeg: 8, hSeg: 6, amp: 0.06 });

    const buildFrond = (tag, azRad, reach, height, droop, leafScale, matLeaf, isInner) => {
        const frondGrp = new THREE.Group();
        frondGrp.name = `fern_frond_${tag}`;
        frondGrp.rotation.set((rand() - 0.5) * 0.06, azRad, (rand() - 0.5) * 0.07);
        canopyCrownPivot.add(frondGrp);

        const spinePts = [[0, -0.045 * S, 0]];
        const spineRads = [L.rStemBase * (isInner ? 0.84 : 1.08)];
        const segN = 6;
        for (let k = 0; k <= segN; k++) {
            const u = k / segN;
            spinePts.push(evalFrondPt(u, reach, height, droop));
            spineRads.push(L.rStemBase * (isInner ? 0.80 : 1.0) * (1 - u * 0.72) + L.rStemTip * u);
        }
        const stemGeo = makeTaperedTube(spinePts, spineRads, 9, 6, { capEnds: true });
        const stemMesh = makeMesh(`fern_rachis_${tag}`, stemGeo, matBark);
        frondGrp.add(stemMesh);

        const pairUs = isInner ? [0.28, 0.50, 0.72] : [0.22, 0.36, 0.50, 0.64, 0.78];
        for (let pi = 0; pi < pairUs.length; pi++) {
            const u = pairUs[pi];
            const p0 = evalFrondPt(u, reach, height, droop);
            const p1 = evalFrondPt(Math.min(1, u + 0.04), reach, height, droop);
            const dy = p1[1] - p0[1];
            const dz = p1[2] - p0[2];
            const pitch = Math.atan2(-dy, dz);
            const sizeFactor = leafScale * (1.08 - Math.abs(u - 0.42) * 0.92);

            const pairNode = new THREE.Group();
            pairNode.position.set(0, p0[1], p0[2]);
            pairNode.rotation.x = pitch;
            frondGrp.add(pairNode);

            for (const sgn of [-1, 1]) {
                const leaf = makeMesh(`fern_pinna_${tag}_${pi}_${sgn > 0 ? 'l' : 'r'}`, pinnaGeo, matLeaf);
                leaf.rotation.order = 'YXZ';
                leaf.position.set(sgn * 0.005 * S, 0, 0);
                leaf.rotation.set(Math.PI * 0.5 - 0.16, sgn * 1.04, 0);
                leaf.scale.set(sizeFactor * 0.95, sizeFactor, sizeFactor);
                pairNode.add(leaf);
            }

            if (!isInner && (pi === 1 || pi === 3)) {
                const sori = makeMesh(`fern_sori_${tag}_${pi}`, soriGeo, matGlow, false);
                sori.position.set(0, 0.016 * S, 0);
                pairNode.add(sori);
            }
        }

        const pEnd = evalFrondPt(0.94, reach, height, droop);
        const pTip = evalFrondPt(1.0, reach, height, droop);
        const tipPitch = Math.atan2(-(pTip[1] - pEnd[1]), pTip[2] - pEnd[2]);
        const tipLeaf = makeMesh(`fern_tip_pinna_${tag}`, pinnaGeo, matLeaf);
        tipLeaf.position.set(0, pEnd[1], pEnd[2]);
        tipLeaf.rotation.set(tipPitch + Math.PI * 0.5 - 0.08, 0, 0);
        tipLeaf.scale.setScalar(leafScale * 0.56);
        frondGrp.add(tipLeaf);

        const tipGlow = makeMesh(`fern_tip_node_${tag}`, soriGeo, matGlow, false);
        tipGlow.position.set(0, pTip[1] + 0.008 * S, pTip[2]);
        tipGlow.scale.setScalar(isInner ? 1.15 : 0.95);
        frondGrp.add(tipGlow);
    };

    for (let i = 0; i < L.frondCount; i++) {
        const az = (i / L.frondCount) * Math.PI * 2 + (rand() - 0.5) * 0.22;
        const vReach = L.outerReach * (0.90 + rand() * 0.20);
        const vHeight = L.outerHeight * (0.88 + rand() * 0.22);
        const vDroop = L.outerDroop * (0.85 + rand() * 0.28);
        buildFrond(`outer_${i + 1}`, az, vReach, vHeight, vDroop, 1.05 * (0.92 + rand() * 0.16), matFrond, false);
    }

    const innerCount = Math.max(3, Math.floor(L.frondCount * 0.55));
    for (let j = 0; j < innerCount; j++) {
        const az = ((j + 0.5) / innerCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.25;
        const vReach = L.innerReach * (0.88 + rand() * 0.22);
        const vHeight = L.innerHeight * (0.90 + rand() * 0.18);
        buildFrond(`inner_${j + 1}`, az, vReach, vHeight, L.innerDroop, 0.78, matFrondInner, true);
    }

    const buildFiddlehead = (idx, azRad, stalkH, rCoil) => {
        const fGrp = new THREE.Group();
        fGrp.name = `fern_fiddlehead_${idx}`;
        fGrp.rotation.y = azRad;
        canopyCrownPivot.add(fGrp);

        const pts = [[0, -0.04 * S, 0], [0, stalkH * 0.35, 0.03 * S], [0, stalkH * 0.72, 0.05 * S]];
        const rads = [L.rStemBase * 0.95, L.rStemBase * 0.85, L.rStemBase * 0.74];
        const turns = 1.35;
        const steps = 11;
        const cy = stalkH * 0.86;
        const cz = 0.05 * S + rCoil;
        let lastPt = pts[pts.length - 1];
        for (let k = 1; k <= steps; k++) {
            const t = k / steps;
            const ang = Math.PI + t * turns * Math.PI * 2;
            const rr = rCoil * (1 - t * 0.66);
            lastPt = [0, cy + Math.sin(ang) * rr, cz + Math.cos(ang) * rr];
            pts.push(lastPt);
            rads.push(L.rStemBase * (0.72 - t * 0.44));
        }
        const coilMesh = markNamedPart(makeMesh(`fern_crozier_${idx}`, makeTaperedTube(pts, rads, 14, 6, { capEnds: true }), matFrondInner));
        const pearl = makeMesh(`fern_crozier_pearl_${idx}`, pearlGeo, matGlow, false);
        pearl.position.set(lastPt[0], lastPt[1], lastPt[2]);
        fGrp.add(coilMesh, pearl);
    };

    buildFiddlehead(1, 0.45, 0.34 * S, 0.068 * S);
    buildFiddlehead(2, 2.55, 0.28 * S, 0.056 * S);
    buildFiddlehead(3, 4.65, 0.24 * S, 0.048 * S);

    if (L.hasSporeCluster) {
        const bulbOuterPts = [
            [0, 0],
            [L.rBulb * 0.45, L.rBulb * 0.16],
            [L.rBulb * 1.0, L.rBulb * 0.78],
            [L.rBulb * 0.88, L.rBulb * 1.48],
            [L.rBulb * 0.34, L.rBulb * 1.92],
            [0, L.rBulb * 2.04]
        ];
        const bulbShellGeo = makeLatheProfile(bulbOuterPts, 12);
        const bulbCoreGeo = makeSmoothBlob(L.rBulb * 0.56, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.92 });
        const calyxGeo = makeBeveledExtrude([
            [0, -0.008 * S], [0.018 * S, 0.02 * S], [0, 0.068 * S], [-0.018 * S, 0.02 * S]
        ], 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, cornerSegments: 1, bevelSegments: 1 });

        const sporeSpecs = [
            [1, 0.22 * S, 0.76 * S, 0.26 * S, 1.0],
            [2, 0.34 * S, 0.58 * S, 0.14 * S, 0.82],
            [3, 0.14 * S, 0.64 * S, 0.35 * S, 0.76]
        ];
        for (const [si, tx, ty, tz, sc] of sporeSpecs) {
            const stalkPts = [
                [0.04 * S, -0.04 * S, 0.04 * S],
                [tx * 0.42, ty * 0.46, tz * 0.38],
                [tx * 0.86, ty * 0.88, tz * 0.84],
                [tx, ty, tz]
            ];
            const stalkMesh = markNamedPart(makeMesh(
                `fern_spore_stalk_${si}`,
                makeTaperedTube(stalkPts, [0.015 * S, 0.012 * S, 0.009 * S, 0.008 * S], 10, 6, { capEnds: true }),
                matBark
            ));
            canopyCrownPivot.add(stalkMesh);

            const lanternGrp = new THREE.Group();
            lanternGrp.name = `fern_spore_lantern_${si}`;
            lanternGrp.position.set(tx, ty - 0.01 * S, tz);
            lanternGrp.rotation.set(0.28, Math.atan2(tx, tz), -0.14);
            lanternGrp.scale.setScalar(sc);
            canopyCrownPivot.add(lanternGrp);

            const core = makeMesh(`fern_spore_core_${si}`, bulbCoreGeo, matGlow, false);
            core.position.set(0, L.rBulb * 0.96, 0);
            const shell = makeMesh(`fern_spore_shell_${si}`, bulbShellGeo, matSporeShell, false);
            lanternGrp.add(core, shell);

            for (let ci = 0; ci < 3; ci++) {
                const cAng = (ci / 3) * Math.PI * 2;
                const calyx = makeMesh(`fern_spore_calyx_${si}_${ci + 1}`, calyxGeo, matFrondInner);
                calyx.rotation.order = 'YXZ';
                calyx.position.set(Math.sin(cAng) * 0.014 * S, 0.004 * S, Math.cos(cAng) * 0.014 * S);
                calyx.rotation.set(0.46, cAng, 0);
                lanternGrp.add(calyx);
            }
        }
        bulbShellGeo.dispose();
        bulbCoreGeo.dispose();
        calyxGeo.dispose();
    }

    pinnaGeo.dispose();
    soriGeo.dispose();
    pearlGeo.dispose();

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', canopyCrownPivot, [0, L.outerHeight * 0.68, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(baseGroup, { name: 'col_fern_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyCrownPivot, { name: 'col_fern_canopy', type: 'sphere', parentNode: canopyCrownPivot, layer: 'foliage' });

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