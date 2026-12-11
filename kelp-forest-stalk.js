// Asset: kelp_forest_stalk | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi underwater kelp forest cluster on a porous reef plinth with holdfast roots, pneumatocyst bladders, undulating ribbon fronds, and optional asymmetric coral & bioluminescent anemone outcrop.
export const meta = {
    id: 'kelp_forest_stalk',
    name: 'Kelp Forest Stalk',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_flora', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['kelp', 'underwater', 'seaweed', 'ocean', 'reef', 'flora', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_reef', options: ['emerald_reef', 'golden_giant', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.4, max: 6.4, step: 0.4 },
        stalkCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasReefCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Kelp Cluster', values: { colorway: 'emerald_reef', accentColor: '', stalkHeight: 4.8, stalkCount: 3, hasReefCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Solo Stalk', values: { colorway: 'emerald_reef', accentColor: '', stalkHeight: 3.4, stalkCount: 1, hasReefCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Golden Canopy', values: { colorway: 'golden_giant', accentColor: '', stalkHeight: 6.4, stalkCount: 4, hasReefCluster: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolume Kelp', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', stalkHeight: 5.2, stalkCount: 3, hasReefCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin Golden Fronds', values: { colorway: 'golden_giant', accentColor: '#FF9E2C', stalkHeight: 4.4, stalkCount: 2, hasReefCluster: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brain_coral_reef_mound', 'bioluminescent_jellyfish', 'sunken_ship_anchor', 'giant_clam_pearl_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_reef', 'golden_giant', 'abyssal_teal'], 'emerald_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 3.4, 6.4, 4.8);
    const stalkCount = clampInt(options.stalkCount, 1, 4, 3);
    const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkHeight, stalkCount, hasReefCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_reef: {
            frond: '#2E8B57', stipe: '#4A6B3E', bladder: '#68B86A',
            stone: '#6B7782', sand: '#D8C39A', coral: '#E86A58', shell: '#E9DFC8', glow: '#38F2C2'
        },
        golden_giant: {
            frond: '#9E8A2E', stipe: '#755B28', bladder: '#CFA93E',
            stone: '#6F7278', sand: '#DEC79C', coral: '#D95763', shell: '#F0E4CC', glow: '#FFB838'
        },
        abyssal_teal: {
            frond: '#1F6E7A', stipe: '#274E5A', bladder: '#3CA4B0',
            stone: '#4D5B6B', sand: '#8DA2AD', coral: '#C84B8C', shell: '#C5D4DB', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stalkH: stalkHeight * S,
        stalkCount,
        hasReefCluster,
        rPlinth: 1.18 * S,
        plinthH: 0.42 * S,
        rHoldfast: 0.34 * S,
        rStipeBase: 0.095 * S,
        rStipeTip: 0.032 * S,
        rBladder: 0.072 * S,
        frondLen: 0.72 * S,
        frondW: 0.145 * S
    });

    const matStone = makeMat('mat_kelp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoMode: 'cool'
    });
    const matSand = makeMat('mat_kelp_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matStipe = makeMat('mat_kelp_stipe', 'wood_natural', {
        color: pal.stipe, roughness: 0.64, metalness: 0.02, microKind: 'bark', aoMode: 'cool'
    });
    const matFrond = makeMat('mat_kelp_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.42, metalness: 0.04,
        clearcoat: 0.24, clearcoatRoughness: 0.34, aoMode: 'cool'
    });
    const matBladder = makeMat('mat_kelp_bladder', 'organic_skin', {
        color: pal.bladder, roughness: 0.24, metalness: 0.06,
        clearcoat: 0.48, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matCoral = makeMat('mat_kelp_coral', 'secondary_trim', {
        color: pal.coral, roughness: 0.58, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matShell = makeMat('mat_kelp_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.50, metalness: 0.04, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_kelp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kelp_stone) matByName.mat_kelp_stone.color.set(p.stone);
        if (matByName.mat_kelp_sand) matByName.mat_kelp_sand.color.set(p.sand);
        if (matByName.mat_kelp_stipe) matByName.mat_kelp_stipe.color.set(p.stipe);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.frond);
        if (matByName.mat_kelp_bladder) matByName.mat_kelp_bladder.color.set(p.bladder);
        if (matByName.mat_kelp_coral) matByName.mat_kelp_coral.color.set(p.coral);
        if (matByName.mat_kelp_shell) matByName.mat_kelp_shell.color.set(p.shell);
        if (matByName.mat_kelp_glow) {
            matByName.mat_kelp_glow.color.set(g);
            setDayEmissive(matByName.mat_kelp_glow, g, 0.18);
            setNightEmissive(matByName.mat_kelp_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('kelp_seabed_base');
    const canopyGroup = makeGroup('kelp_canopy_group');
    animGroup.add(baseGroup, canopyGroup);

    const reefGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], rx: L.rPlinth * 0.96, ry: 0.24 * S, rz: L.rPlinth * 0.92 },
        { op: 'add', pos: [-0.34 * S, 0.28 * S, -0.18 * S], rx: 0.54 * S, ry: 0.26 * S, rz: 0.50 * S },
        { op: 'add', pos: [0.40 * S, 0.24 * S, 0.24 * S], rx: 0.48 * S, ry: 0.22 * S, rz: 0.46 * S },
        { op: 'add', pos: [-0.14 * S, 0.34 * S, 0.32 * S], rx: 0.38 * S, ry: 0.18 * S, rz: 0.36 * S },
        { op: 'sub', pos: [0.22 * S, 0.36 * S, -0.34 * S], r: 0.18 * S },
        { op: 'sub', pos: [-0.48 * S, 0.30 * S, 0.20 * S], r: 0.15 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 2.6, seed: 41 });
    const reefMesh = markNamedPart(makeMesh('kelp_reef_plinth', reefGeo, matStone));
    reefMesh.position.set(0, 0.04 * S, 0);
    baseGroup.add(reefMesh);

    const sandPad = markNamedPart(makeMesh('kelp_sand_mound', makeSmoothBlob(L.rPlinth * 0.88, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.06, scaleX: 1.04, scaleY: 0.16, scaleZ: 0.98, seed: 12
    }), matSand));
    sandPad.position.set(0.04 * S, 0.12 * S, 0.06 * S);
    baseGroup.add(sandPad);

    const pebbleCoords = [
        [-0.64 * S, 0.20 * S, 0.42 * S, 0.13 * S, 0.72],
        [0.68 * S, 0.18 * S, -0.36 * S, 0.15 * S, 0.65],
        [-0.58 * S, 0.22 * S, -0.48 * S, 0.12 * S, 0.78],
        [0.18 * S, 0.20 * S, 0.74 * S, 0.11 * S, 0.68]
    ];
    for (const [idx, [px, py, pz, rPebble, sy]] of pebbleCoords.entries()) {
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: sy, scaleZ: 0.92, seed: 20 + idx * 7
        })));
        const peb = makeMesh(`seabed_pebble_${idx + 1}`, pebGeo, idx % 2 === 0 ? matStone : matSand);
        peb.position.set(px, py, pz);
        peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        baseGroup.add(peb);
    }

    const markerStone = markNamedPart(makeMesh('sunken_waystone', bakeConvexEdgeHighlight(
        makeRoundedBox(0.38 * S, 0.42 * S, 0.22 * S, 0.05 * S, 2, 2.35, 0.88)
    ), matStone));
    markerStone.position.set(-0.46 * S, 0.34 * S, 0.50 * S);
    markerStone.rotation.set(-0.10, -0.38, 0.06);
    baseGroup.add(markerStone);

    const compassDecalMat = makeCanvasDecal('mat_kelp_compass_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.stone, primaryColor: pal.sand, accentColor: glowHex, transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('waystone_compass_emblem', markerStone, compassDecalMat, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: baseGroup
    });

    const holdfastDome = markNamedPart(makeMesh('kelp_holdfast_crown', makeSmoothBlob(L.rHoldfast, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.15, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.10, seed: 73
    }), matStipe));
    holdfastDome.position.set(-0.04 * S, L.plinthH * 0.92, -0.02 * S);
    baseGroup.add(holdfastDome);

    const rootCount = 6;
    for (let i = 0; i < rootCount; i++) {
        const ang = (i / rootCount) * Math.PI * 2 + 0.22;
        const rReach = (0.54 + (i % 2) * 0.14) * S;
        const rootPts = [
            [-0.04 * S + Math.cos(ang) * 0.12 * S, L.plinthH * 1.12, -0.02 * S + Math.sin(ang) * 0.12 * S],
            [-0.04 * S + Math.cos(ang + 0.12) * rReach * 0.52, L.plinthH * 0.94, -0.02 * S + Math.sin(ang + 0.12) * rReach * 0.52],
            [-0.04 * S + Math.cos(ang - 0.06) * rReach * 0.86, L.plinthH * 0.58, -0.02 * S + Math.sin(ang - 0.06) * rReach * 0.86],
            [-0.04 * S + Math.cos(ang) * rReach, L.plinthH * 0.30, -0.02 * S + Math.sin(ang) * rReach]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.062 * S, 0.048 * S, 0.032 * S, 0.018 * S], lodSeg(8, 6), lodSeg(6, 5));
        const rootMesh = makeMesh(`holdfast_root_${i + 1}`, rootGeo, matStipe);
        baseGroup.add(rootMesh);
    }

    const bladderProfile = [
        [0, -0.068 * S],
        [0.032 * S, -0.056 * S],
        [0.066 * S, -0.014 * S],
        [L.rBladder, 0.026 * S],
        [0.052 * S, 0.068 * S],
        [0.024 * S, 0.094 * S],
        [0, 0.104 * S]
    ];
    const bladderGeo = makeLatheProfile(bladderProfile, lodSeg(10, 7));

    const stalkSpecs = [
        { bx: -0.04 * S, bz: -0.02 * S, hMul: 1.00, rMul: 1.00, swayX: 0.28 * S, swayZ: 0.18 * S, phase: 0.0, fronds: 8 },
        { bx: 0.22 * S, bz: -0.18 * S, hMul: 0.78, rMul: 0.82, swayX: 0.36 * S, swayZ: -0.22 * S, phase: 1.4, fronds: 6 },
        { bx: -0.26 * S, bz: 0.14 * S, hMul: 0.66, rMul: 0.74, swayX: -0.32 * S, swayZ: 0.24 * S, phase: 2.9, fronds: 6 },
        { bx: 0.08 * S, bz: 0.24 * S, hMul: 0.54, rMul: 0.68, swayX: -0.18 * S, swayZ: 0.32 * S, phase: 4.3, fronds: 5 }
    ];

    let mainTipPos = [0, L.stalkH + L.plinthH, 0];
    const activeCount = Math.min(L.stalkCount, stalkSpecs.length);

    for (let si = 0; si < activeCount; si++) {
        const sp = stalkSpecs[si];
        const totalH = L.stalkH * sp.hMul;
        const baseY = L.plinthH * 0.86;
        const segs = 7;
        const curvePts = [];
        const radii = [];

        for (let k = 0; k <= segs; k++) {
            const u = k / segs;
            const px = sp.bx + Math.sin(u * Math.PI * 1.45 + sp.phase) * sp.swayX * u + sp.swayX * 0.25 * u * u;
            const py = baseY + u * totalH;
            const pz = sp.bz + Math.cos(u * Math.PI * 1.25 + sp.phase) * sp.swayZ * u * 0.85;
            curvePts.push([px, py, pz]);
            const rVal = (L.rStipeBase * (1 - u) + L.rStipeTip * u) * sp.rMul;
            radii.push(rVal);
        }

        const curveObj = new THREE.CatmullRomCurve3(curvePts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
        const stipeGeo = makeTaperedTube(curvePts, radii, lodSeg(18, 12), lodSeg(8, 6));
        const stipeMesh = markNamedPart(makeMesh(`kelp_stalk_${si + 1}`, stipeGeo, matStipe));
        canopyGroup.add(stipeMesh);

        if (si === 0) {
            const topP = curveObj.getPoint(1.0);
            mainTipPos = [topP.x, topP.y + 0.14 * S, topP.z];
        }

        const frondTotal = sp.fronds;
        for (let fi = 0; fi < frondTotal; fi++) {
            const u = 0.22 + (fi / Math.max(1, frondTotal - 1)) * 0.72;
            const pt = curveObj.getPoint(u);
            const rHere = (L.rStipeBase * (1 - u) + L.rStipeTip * u) * sp.rMul;
            const az = fi * 2.39996 + si * 1.15;
            const dirX = Math.cos(az);
            const dirZ = Math.sin(az);
            const perpX = -dirZ;
            const perpZ = dirX;
            const fScale = (0.72 + Math.sin(u * Math.PI) * 0.42) * sp.rMul;
            const fLen = L.frondLen * fScale;
            const isGlowBladder = (fi === frondTotal - 1) || (si === 0 && fi === frondTotal - 3);

            const bMesh = makeMesh(`kelp_bladder_${si + 1}_${fi + 1}`, bladderGeo, isGlowBladder ? matGlow : matBladder);
            const bScale = 0.78 + fScale * 0.34;
            bMesh.scale.set(bScale, bScale, bScale);
            bMesh.position.set(pt.x + dirX * (rHere * 0.85 + 0.03 * S), pt.y + 0.02 * S, pt.z + dirZ * (rHere * 0.85 + 0.03 * S));
            bMesh.rotation.set(dirZ * 0.55, -az, -dirX * 0.55);
            canopyGroup.add(bMesh);

            const bStart = [
                pt.x + dirX * (rHere * 0.9 + 0.04 * S),
                pt.y + 0.04 * S,
                pt.z + dirZ * (rHere * 0.9 + 0.04 * S)
            ];
            const waveAmp = 0.055 * S * fScale;
            const frondPts = [];
            for (let j = 0; j <= 5; j++) {
                const v = j / 5;
                const reach = v * fLen;
                const archY = Math.sin(v * Math.PI * 0.85) * 0.14 * S * fScale - v * v * 0.20 * S * fScale;
                const wave = Math.sin(v * Math.PI * 2.0 + fi) * waveAmp * v;
                frondPts.push([
                    bStart[0] + dirX * reach + perpX * wave,
                    bStart[1] + archY,
                    bStart[2] + dirZ * reach + perpZ * wave
                ]);
            }
            const frondRadii = [
                0.022 * S * fScale,
                L.frondW * 0.58 * fScale,
                L.frondW * 0.72 * fScale,
                L.frondW * 0.60 * fScale,
                L.frondW * 0.34 * fScale,
                0.012 * S * fScale
            ];
            const frondGeo = makeTaperedTube(frondPts, frondRadii, lodSeg(8, 6), lodSeg(6, 5), {
                profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
            });
            const frondMesh = makeMesh(`kelp_frond_${si + 1}_${fi + 1}`, frondGeo, matFrond);
            canopyGroup.add(frondMesh);
        }

        const crownPt = curveObj.getPoint(0.99);
        const crownBladder = makeMesh(`kelp_crown_bulb_${si + 1}`, bladderGeo, si === 0 ? matGlow : matBladder);
        crownBladder.position.set(crownPt.x, crownPt.y + 0.03 * S, crownPt.z);
        crownBladder.scale.setScalar(0.85 * sp.rMul);
        canopyGroup.add(crownBladder);

        for (let ci = 0; ci < 3; ci++) {
            const cAng = (ci / 3) * Math.PI * 2 + si * 0.7;
            const cLen = 0.36 * S * sp.rMul;
            const cPts = [
                [crownPt.x, crownPt.y - 0.02 * S, crownPt.z],
                [crownPt.x + Math.cos(cAng) * cLen * 0.45, crownPt.y + cLen * 0.52, crownPt.z + Math.sin(cAng) * cLen * 0.45],
                [crownPt.x + Math.cos(cAng) * cLen * 0.92, crownPt.y + cLen * 0.76, crownPt.z + Math.sin(cAng) * cLen * 0.92]
            ];
            const cGeo = makeTaperedTube(cPts, [0.018 * S, 0.068 * S * sp.rMul, 0.014 * S], 6, 5, {
                profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0]
            });
            canopyGroup.add(makeMesh(`kelp_crown_bud_${si + 1}_${ci + 1}`, cGeo, matFrond));
        }
    }
    bladderGeo.dispose();

    if (L.hasReefCluster) {
        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.02 * S, 0.38 * S, 0.02 * S], r: [0.12 * S, 0.095 * S] },
            { op: 'add', a: [0.02 * S, 0.16 * S, 0], b: [0.22 * S, 0.46 * S, 0.10 * S], r: [0.09 * S, 0.075 * S] },
            { op: 'add', a: [-0.02 * S, 0.18 * S, 0], b: [-0.18 * S, 0.44 * S, -0.10 * S], r: [0.085 * S, 0.07 * S] },
            { op: 'add', a: [0, 0.14 * S, 0.04 * S], b: [0.04 * S, 0.36 * S, 0.24 * S], r: [0.08 * S, 0.065 * S] },
            { op: 'sub', pos: [0.02 * S, 0.38 * S, 0.02 * S], r: 0.042 * S },
            { op: 'sub', pos: [0.22 * S, 0.46 * S, 0.10 * S], r: 0.036 * S }
        ], { resolution: lodSeg(14, 10), blend: 0.06 * S, noiseAmp: 0.012 * S, seed: 88 });
        const coralMesh = markNamedPart(makeMesh('reef_tube_coral', coralGeo, matCoral));
        coralMesh.position.set(0.54 * S, L.plinthH * 0.66, 0.34 * S);
        coralMesh.rotation.set(0.08, -0.45, -0.12);
        baseGroup.add(coralMesh);

        const anemBaseX = 0.44 * S;
        const anemBaseY = L.plinthH * 0.68;
        const anemBaseZ = -0.34 * S;
        const anemBodyGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.01 * S], [0.19 * S, 0.08 * S], [0.15 * S, 0.16 * S], [0, 0.17 * S]
        ], lodSeg(10, 7));
        const anemBody = markNamedPart(makeMesh('sea_anemone_base', anemBodyGeo, matCoral));
        anemBody.position.set(anemBaseX, anemBaseY, anemBaseZ);
        baseGroup.add(anemBody);
        anemBodyGeo.dispose();

        const tipBulbGeo = makeSmoothBlob(0.026 * S, { wSeg: 6, hSeg: 5, amp: 0.06, seed: 91 });
        for (let ti = 0; ti < 7; ti++) {
            const tang = (ti / 7) * Math.PI * 2 + 0.3;
            const rSpread = (0.14 + (ti % 2) * 0.05) * S;
            const tH = (0.24 + (ti % 3) * 0.04) * S;
            const tPts = [
                [anemBaseX + Math.cos(tang) * 0.05 * S, anemBaseY + 0.12 * S, anemBaseZ + Math.sin(tang) * 0.05 * S],
                [anemBaseX + Math.cos(tang) * rSpread * 0.65, anemBaseY + 0.12 * S + tH * 0.65, anemBaseZ + Math.sin(tang) * rSpread * 0.65],
                [anemBaseX + Math.cos(tang) * rSpread, anemBaseY + 0.12 * S + tH, anemBaseZ + Math.sin(tang) * rSpread]
            ];
            const tGeo = makeTaperedTube(tPts, [0.028 * S, 0.022 * S, 0.016 * S], 6, 5);
            baseGroup.add(makeMesh(`anemone_tentacle_${ti + 1}`, tGeo, matCoral));
            const tipMesh = makeMesh(`anemone_glow_tip_${ti + 1}`, tipBulbGeo, matGlow);
            tipMesh.position.set(tPts[2][0], tPts[2][1], tPts[2][2]);
            baseGroup.add(tipMesh);
        }
        tipBulbGeo.dispose();

        const shellGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.16 * S, {
            wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.05, seed: 55
        }));
        const shellLower = markNamedPart(makeMesh('reef_clam_lower', shellGeo, matShell));
        shellLower.position.set(-0.22 * S, L.plinthH * 0.72, 0.64 * S);
        shellLower.rotation.set(0.12, 0.42, 0.04);
        const shellUpper = makeMesh('reef_clam_upper', shellGeo, matShell);
        shellUpper.position.set(-0.24 * S, L.plinthH * 0.84, 0.60 * S);
        shellUpper.rotation.set(-0.46, 0.42, 0.04);
        baseGroup.add(shellLower, shellUpper);
        shellGeo.dispose();

        const barnacleGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.005 * S], [0.046 * S, 0.048 * S], [0.026 * S, 0.072 * S], [0, 0.062 * S]
        ], 7);
        const barnacleCoords = [
            [-0.58 * S, L.plinthH * 0.80, -0.18 * S, 1.0],
            [-0.48 * S, L.plinthH * 0.86, -0.26 * S, 0.82],
            [-0.52 * S, L.plinthH * 0.78, -0.08 * S, 0.74]
        ];
        for (const [bi, [bx, by, bz, bSc]] of barnacleCoords.entries()) {
            const bm = makeMesh(`reef_barnacle_${bi + 1}`, barnacleGeo, matShell);
            bm.position.set(bx, by, bz);
            bm.scale.setScalar(bSc);
            bm.rotation.set(0.18, bi * 1.4, 0.24);
            baseGroup.add(bm);
        }
        barnacleGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH * 0.62, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, mainTipPos, [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_kelp_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_kelp_stalk_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}