// Asset: brain_coral_mound | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi brain coral reef mound with sculpted meandroid ridges, porous limestone base,
// optional twin/full reef colony (sister lobe, tube sponges, sea fans), and localized night bioluminescence.

export const meta = {
    id: 'brain_coral_mound',
    name: 'Brain Coral Mound',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_reef', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'brain_coral', 'reef', 'underwater', 'ocean', 'nature', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_gold', options: ['sunburst_gold', 'rose_lagoon', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundWidth: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        colonyCluster: { type: 'select', group: 'structure', default: 'full_reef', options: ['solo_dome', 'twin_mound', 'full_reef'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunburst Reef Mound',
            values: { colorway: 'sunburst_gold', accentColor: '', moundWidth: 1.55, colonyCluster: 'full_reef', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Solo Lagoon Dome',
            values: { colorway: 'rose_lagoon', accentColor: '', moundWidth: 1.25, colonyCluster: 'solo_dome', nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Barrier Colony',
            values: { colorway: 'sunburst_gold', accentColor: '', moundWidth: 1.85, colonyCluster: 'full_reef', nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Abyssal Bioluminescence',
            values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', moundWidth: 1.55, colonyCluster: 'twin_mound', nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Twin Rose Outcrop',
            values: { colorway: 'rose_lagoon', accentColor: '#FF8A80', moundWidth: 1.70, colonyCluster: 'twin_mound', nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['staghorn_coral_cluster', 'giant_clam_pearl', 'sea_anemone_rock', 'sunken_amphora_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        makeLatheProfile, bakeConvexEdgeHighlight, inferWorldTerrainRoleProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_gold', 'rose_lagoon', 'abyssal_teal'], 'sunburst_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundWidth = clamp(options.moundWidth, 1.25, 1.85, 1.55);
    const colonyCluster = pick(options.colonyCluster, ['solo_dome', 'twin_mound', 'full_reef'], 'full_reef');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, moundWidth, colonyCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunburst_gold: {
            ridge: '#E8A848',
            valley: '#7D4B2A',
            sponge: '#D95B6A',
            fan: '#38A38C',
            starfish: '#E85D4A',
            rock: '#82867E',
            sand: '#DFC492',
            glow: '#4CF2E6'
        },
        rose_lagoon: {
            ridge: '#E57A90',
            valley: '#7A304A',
            sponge: '#E8A648',
            fan: '#48A8A0',
            starfish: '#F0B642',
            rock: '#7E8088',
            sand: '#E4CCA0',
            glow: '#FF70B8'
        },
        abyssal_teal: {
            ridge: '#3EB8A8',
            valley: '#1E525E',
            sponge: '#8F5CD6',
            fan: '#52C488',
            starfish: '#F28258',
            rock: '#5D6874',
            sand: '#9CA6A4',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTwin = colonyCluster === 'twin_mound' || colonyCluster === 'full_reef';
    const hasFull = colonyCluster === 'full_reef';

    const L = strictLayout({
        S,
        plinthRx: moundWidth * 0.62 * S,
        plinthRz: moundWidth * 0.54 * S,
        plinthH: 0.24 * S,
        domeRx: moundWidth * 0.36 * S,
        domeRy: moundWidth * 0.30 * S,
        domeRz: moundWidth * 0.34 * S,
        domeCenterX: -0.06 * S,
        domeCenterY: 0.34 * S,
        domeCenterZ: 0.02 * S,
        rRidgeMain: 0.044 * S,
        sisterRx: moundWidth * 0.21 * S,
        sisterRy: moundWidth * 0.18 * S,
        sisterRz: moundWidth * 0.20 * S,
        sisterX: moundWidth * 0.28 * S,
        sisterY: 0.24 * S,
        sisterZ: moundWidth * 0.18 * S,
        budRx: moundWidth * 0.16 * S,
        budRy: moundWidth * 0.14 * S,
        budRz: moundWidth * 0.15 * S,
        budX: moundWidth * 0.24 * S,
        budY: 0.22 * S,
        budZ: -moundWidth * 0.20 * S,
        spongeX: -moundWidth * 0.30 * S,
        spongeZ: -moundWidth * 0.16 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.89,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.56,
        aoTop: 1.0
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.92,
        metalness: 0.0,
        aoBottom: 0.65,
        aoTop: 1.0
    });
    const matValley = makeMat('mat_coral_valley', 'organic_skin', {
        color: pal.valley,
        roughness: 0.68,
        metalness: 0.02,
        aoBottom: 0.52,
        aoTop: 0.96
    });
    const matRidge = makeMat('mat_coral_ridge', 'primary_surface', {
        color: pal.ridge,
        roughness: 0.42,
        metalness: 0.04,
        microKind: 'cork',
        normalScale: 0.45,
        aoBottom: 0.66,
        aoTop: 1.02
    });
    const matSponge = makeMat('mat_sponge_accent', 'cloth_accent', {
        color: pal.sponge,
        roughness: 0.56,
        metalness: 0.03,
        microKind: 'cork',
        normalScale: 0.40,
        aoBottom: 0.58,
        aoTop: 1.0
    });
    const matFan = makeMat('mat_sea_fan', 'cloth_accent', {
        color: pal.fan,
        roughness: 0.48,
        metalness: 0.04,
        aoBottom: 0.60,
        aoTop: 1.0
    });
    const matStarfish = makeMat('mat_reef_starfish', 'secondary_trim', {
        color: pal.starfish,
        roughness: 0.36,
        metalness: 0.05,
        aoBottom: 0.72,
        aoTop: 1.02
    });
    const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
        color: '#E6DFD0',
        roughness: 0.84,
        metalness: 0.02
    });
    const matBiolum = makeMat('mat_biolum_polyp', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matBiolum, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coral_ridge) matByName.mat_coral_ridge.color.set(p.ridge);
        if (matByName.mat_coral_valley) matByName.mat_coral_valley.color.set(p.valley);
        if (matByName.mat_sponge_accent) matByName.mat_sponge_accent.color.set(p.sponge);
        if (matByName.mat_sea_fan) matByName.mat_sea_fan.color.set(p.fan);
        if (matByName.mat_reef_starfish) matByName.mat_reef_starfish.color.set(p.starfish);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_biolum_polyp) {
            matByName.mat_biolum_polyp.color.set(g);
            setDayEmissive(matByName.mat_biolum_polyp, g, 0.18);
            setNightEmissive(matByName.mat_biolum_polyp, g, 1.45);
        }
    });

    // Helper: evaluate a point on an ellipsoidal coral dome surface in local dome space
    function evalDomePt(rx, ry, rz, azRad, elRad, surfOffset) {
        const cEl = Math.cos(elRad);
        const sEl = Math.sin(elRad);
        const cAz = Math.cos(azRad);
        const sAz = Math.sin(azRad);
        const nx = cEl * sAz;
        const ny = sEl;
        const nz = cEl * cAz;
        return [
            nx * (rx + surfOffset),
            ny * (ry + surfOffset),
            nz * (rz + surfOffset)
        ];
    }

    // Helper: build a complete brain coral lobe (core valley dome + sinuous meandroid ridges)
    function buildBrainLobe(prefix, center, rx, ry, rz, rRidge, bandCount, crownRings) {
        const lobeGroup = new THREE.Group();
        lobeGroup.name = `${prefix}_group`;
        lobeGroup.position.set(center[0], center[1], center[2]);
        animGroup.add(lobeGroup);

        const coreGeo = makeSmoothBlob(1.0, {
            wSeg: lodSeg(18, 12),
            hSeg: lodSeg(14, 10),
            amp: 0.045,
            freq: 2.6,
            scaleX: rx,
            scaleY: ry,
            scaleZ: rz,
            seed: Math.floor(rand() * 900) + 17
        });
        const coreMesh = markNamedPart(makeMesh(`${prefix}_core`, coreGeo, matValley));
        lobeGroup.add(coreMesh);

        // Wrap meandering equatorial & mid-latitude labyrinth ridges around all 360 degrees
        const ridgeEmbed = -rRidge * 0.24;
        for (let b = 0; b < bandCount; b++) {
            const azStart = (b / bandCount) * Math.PI * 2 + (b % 2) * 0.22;
            const azSpan = (Math.PI * 2 / bandCount) * 0.92;
            const elBase = b % 2 === 0 ? 0.16 : 0.44;
            const elWaveAmp = 0.19;
            const waveFreq = b % 2 === 0 ? 2.5 : 2.0;
            const sampleN = 11;
            const pts = [];
            const rads = [];
            for (let i = 0; i < sampleN; i++) {
                const t = i / (sampleN - 1);
                const az = azStart + t * azSpan + Math.sin(t * Math.PI * 2.0) * 0.10;
                const el = elBase + Math.sin(t * Math.PI * waveFreq + b * 1.1) * elWaveAmp;
                pts.push(evalDomePt(rx, ry, rz, az, el, ridgeEmbed));
                const endTaper = Math.sin(t * Math.PI);
                rads.push(rRidge * (0.48 + 0.52 * Math.pow(endTaper, 0.45)));
            }
            const tubeGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, rads, lodSeg(16, 10), lodSeg(6, 5), {
                profile: 'round',
                capEnds: true
            }));
            const ridgeMesh = makeMesh(`${prefix}_ridge_${b + 1}`, tubeGeo, matRidge);
            lobeGroup.add(ridgeMesh);
        }

        // Upper crown meandering S-folds for top-down & back-3/4 readability
        for (let c = 0; c < crownRings; c++) {
            const azCenter = (c / crownRings) * Math.PI * 2 + 0.45;
            const sampleN = 10;
            const pts = [];
            const rads = [];
            for (let i = 0; i < sampleN; i++) {
                const t = i / (sampleN - 1);
                const az = azCenter + (t - 0.5) * 1.95 + Math.sin(t * Math.PI * 2.0) * 0.24;
                const el = 0.72 + Math.sin(t * Math.PI * 1.8 + c * 1.4) * 0.28;
                pts.push(evalDomePt(rx, ry, rz, az, Math.min(el, 1.42), ridgeEmbed));
                const endTaper = Math.sin(t * Math.PI);
                rads.push(rRidge * (0.45 + 0.50 * Math.pow(endTaper, 0.45)));
            }
            const crownGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, rads, lodSeg(14, 9), lodSeg(6, 5), {
                profile: 'round',
                capEnds: true
            }));
            const crownMesh = makeMesh(`${prefix}_crown_${c + 1}`, crownGeo, matRidge);
            lobeGroup.add(crownMesh);
        }

        // Central apex brain whorl so the very top cap never looks bald
        const apexPts = [];
        const apexRads = [];
        for (let i = 0; i < 9; i++) {
            const t = i / 8;
            const az = t * Math.PI * 2.6 + 0.3;
            const el = 1.48 - t * 0.34;
            apexPts.push(evalDomePt(rx, ry, rz, az, el, ridgeEmbed));
            const endTaper = Math.sin(t * Math.PI);
            apexRads.push(rRidge * (0.42 + 0.46 * Math.pow(endTaper, 0.45)));
        }
        const apexGeo = bakeConvexEdgeHighlight(makeTaperedTube(apexPts, apexRads, lodSeg(14, 9), lodSeg(6, 5), {
            profile: 'round',
            capEnds: true
        }));
        lobeGroup.add(makeMesh(`${prefix}_apex_whorl`, apexGeo, matRidge));

        return lobeGroup;
    }

    // 1. Grounded Sandy Reef Plinth & Porous Limestone Base Rock (y >= 0)
    const sandBedProfile = [
        [0, 0.0],
        [L.plinthRx * 0.92, 0.0],
        [L.plinthRx * 1.0, 0.05 * S],
        [L.plinthRx * 0.95, 0.13 * S],
        [L.plinthRx * 0.78, L.plinthH * 0.88],
        [0, L.plinthH * 0.92]
    ];
    const sandBedGeo = makeLatheProfile(sandBedProfile, lodSeg(20, 14), [1.0, 1.0, L.plinthRz / L.plinthRx]);
    const sandBed = markNamedPart(makeMesh('reef_sand_plinth', sandBedGeo, matSand));
    animGroup.add(sandBed);

    const reefRockPrims = [
        { op: 'add', pos: [0, 0.18 * S, 0], rx: L.plinthRx * 0.74, ry: 0.18 * S, rz: L.plinthRz * 0.72 },
        { op: 'add', pos: [-L.plinthRx * 0.38, 0.21 * S, -L.plinthRz * 0.18], rx: 0.32 * S, ry: 0.21 * S, rz: 0.28 * S },
        { op: 'add', pos: [L.plinthRx * 0.36, 0.17 * S, L.plinthRz * 0.20], rx: 0.28 * S, ry: 0.16 * S, rz: 0.26 * S },
        { op: 'add', pos: [L.plinthRx * 0.24, 0.19 * S, -L.plinthRz * 0.32], rx: 0.26 * S, ry: 0.18 * S, rz: 0.24 * S },
        { op: 'add', pos: [-L.plinthRx * 0.26, 0.15 * S, L.plinthRz * 0.34], rx: 0.25 * S, ry: 0.14 * S, rz: 0.22 * S },
        { op: 'sub', pos: [-L.plinthRx * 0.12, 0.22 * S, L.plinthRz * 0.42], r: 0.12 * S },
        { op: 'sub', pos: [L.plinthRx * 0.46, 0.24 * S, -L.plinthRz * 0.04], r: 0.11 * S }
    ];
    const porousRockGeo = makeImplicitBlob(reefRockPrims, {
        resolution: lodSeg(22, 15),
        blend: 0.10 * S,
        noiseAmp: 0.025 * S,
        noiseFreq: 3.4,
        creaseAO: 0.22,
        seed: 42
    });
    const porousRock = markNamedPart(makeMesh('reef_limestone_base', porousRockGeo, matRock));
    porousRock.position.set(0, 0.02 * S, 0);
    animGroup.add(porousRock);

    // 2. Primary Hero Brain Coral Mound
    const mainLobe = buildBrainLobe(
        'coral_main',
        [L.domeCenterX, L.domeCenterY, L.domeCenterZ],
        L.domeRx,
        L.domeRy,
        L.domeRz,
        L.rRidgeMain,
        8,
        3
    );

    // 3. Secondary Colony Structures (Twin Mound & Full Reef)
    if (hasTwin) {
        const sisterLobe = buildBrainLobe(
            'coral_sister',
            [L.sisterX, L.sisterY, L.sisterZ],
            L.sisterRx,
            L.sisterRy,
            L.sisterRz,
            L.rRidgeMain * 0.74,
            5,
            2
        );
        sisterLobe.rotation.set(0.08, 0.45, -0.14);

        // Chunky Organ-Pipe Tube Sponge Trio on opposite flank (-X, -Z) for strong silhouette asymmetry
        const spongeConfigs = [
            { dx: 0, dz: 0, h: 0.46 * S, r: 0.088 * S, rx: -0.09, rz: 0.12 },
            { dx: -0.11 * S, dz: 0.09 * S, h: 0.34 * S, r: 0.072 * S, rx: 0.07, rz: 0.20 },
            { dx: 0.09 * S, dz: -0.08 * S, h: 0.28 * S, r: 0.064 * S, rx: -0.14, rz: -0.06 }
        ];
        spongeConfigs.forEach((sc, idx) => {
            const prof = [
                [0, 0],
                [sc.r * 0.92, 0],
                [sc.r * 1.04, sc.h * 0.28],
                [sc.r * 0.90, sc.h * 0.68],
                [sc.r * 1.08, sc.h * 0.94],
                [sc.r * 0.96, sc.h],
                [sc.r * 0.62, sc.h * 0.97],
                [sc.r * 0.48, sc.h * 0.62],
                [0, sc.h * 0.56]
            ];
            const spGeo = bakeConvexEdgeHighlight(makeLatheProfile(prof, lodSeg(14, 10)));
            const spMesh = makeMesh(`tube_sponge_${idx + 1}`, spGeo, matSponge);
            spMesh.position.set(L.spongeX + sc.dx, 0.18 * S, L.spongeZ + sc.dz);
            spMesh.rotation.set(sc.rx, idx * 0.8, sc.rz);
            if (idx === 0) markNamedPart(spMesh);
            animGroup.add(spMesh);

            // Localized glowing polyp bead tucked inside sponge mouth
            const glowBead = makeMesh(`sponge_polyp_${idx + 1}`, makeSmoothBlob(sc.r * 0.28, { wSeg: 8, hSeg: 6, amp: 0.06 }), matBiolum, false);
            glowBead.position.set(L.spongeX + sc.dx, 0.18 * S + sc.h * 0.68, L.spongeZ + sc.dz);
            animGroup.add(glowBead);
        });
    }

    if (hasFull) {
        const budLobe = buildBrainLobe(
            'coral_bud',
            [L.budX, L.budY, L.budZ],
            L.budRx,
            L.budRy,
            L.budRz,
            L.rRidgeMain * 0.64,
            4,
            1
        );
        budLobe.rotation.set(-0.10, -0.6, -0.08);

        // Sculpted Curved Sea Fan / Kelp Fronds emerging from left-rear rock crevice
        const fanConfigs = [
            { base: [-L.plinthRx * 0.52, 0.18 * S, L.plinthRz * 0.14], tip: [-L.plinthRx * 0.72, 0.66 * S, L.plinthRz * 0.24], w: 0.065 * S },
            { base: [-L.plinthRx * 0.44, 0.19 * S, L.plinthRz * 0.24], tip: [-L.plinthRx * 0.56, 0.54 * S, L.plinthRz * 0.42], w: 0.055 * S },
            { base: [-L.plinthRx * 0.48, 0.17 * S, L.plinthRz * 0.02], tip: [-L.plinthRx * 0.66, 0.50 * S, -L.plinthRz * 0.06], w: 0.050 * S }
        ];
        fanConfigs.forEach((fc, idx) => {
            const mid1 = [
                fc.base[0] * 0.62 + fc.tip[0] * 0.38,
                fc.base[1] * 0.55 + fc.tip[1] * 0.45 + 0.04 * S,
                fc.base[2] * 0.65 + fc.tip[2] * 0.35 + (idx % 2 === 0 ? 0.04 : -0.04) * S
            ];
            const mid2 = [
                fc.base[0] * 0.26 + fc.tip[0] * 0.74,
                fc.base[1] * 0.22 + fc.tip[1] * 0.78 + 0.03 * S,
                fc.base[2] * 0.28 + fc.tip[2] * 0.72 - (idx % 2 === 0 ? 0.03 : -0.03) * S
            ];
            const fanGeo = makeTaperedTube([fc.base, mid1, mid2, fc.tip], [fc.w * 0.45, fc.w, fc.w * 0.85, fc.w * 0.24], lodSeg(12, 8), 6, {
                profile: 'ribbon',
                aspect: 0.32,
                capEnds: true,
                normalHint: [0, 0, 1]
            });
            const fanMesh = makeMesh(`reef_sea_fan_${idx + 1}`, fanGeo, matFan);
            if (idx === 0) markNamedPart(fanMesh);
            animGroup.add(fanMesh);
        });
    }

    // 4. Tertiary Storytelling: Stylized Vinyl Starfish, Barnacle Cups, Perimeter Pebbles & Crevice Polyps
    const starGroup = new THREE.Group();
    starGroup.name = 'reef_starfish_group';
    starGroup.position.set(-L.plinthRx * 0.24, 0.23 * S, L.plinthRz * 0.42);
    starGroup.rotation.set(0.32, 0.38, 0.14);
    animGroup.add(starGroup);

    const starHub = markNamedPart(makeMesh('reef_starfish_body', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.55 }), matStarfish));
    starGroup.add(starHub);
    for (let a = 0; a < 5; a++) {
        const ang = (a / 5) * Math.PI * 2;
        const armLen = 0.135 * S;
        const armPts = [
            [Math.cos(ang) * 0.02 * S, 0.008 * S, Math.sin(ang) * 0.02 * S],
            [Math.cos(ang) * armLen * 0.55, 0.002 * S, Math.sin(ang) * armLen * 0.55],
            [Math.cos(ang) * armLen, -0.014 * S, Math.sin(ang) * armLen]
        ];
        const armGeo = makeTaperedTube(armPts, [0.032 * S, 0.024 * S, 0.010 * S], 8, 6, { profile: 'round', capEnds: true });
        starGroup.add(makeMesh(`reef_starfish_arm_${a + 1}`, armGeo, matStarfish));
    }

    // Chunky Barnacle Volcano Cups embedded on the front-right & rear limestone ledges
    const barnacleSpots = [
        [L.plinthRx * 0.52, 0.14 * S, -L.plinthRz * 0.06, 0.048 * S, 0.055 * S],
        [L.plinthRx * 0.58, 0.11 * S, 0.04 * S, 0.036 * S, 0.044 * S],
        [-L.plinthRx * 0.44, 0.14 * S, L.plinthRz * 0.36, 0.042 * S, 0.048 * S],
        [L.plinthRx * 0.08, 0.15 * S, -L.plinthRz * 0.52, 0.045 * S, 0.052 * S]
    ];
    barnacleSpots.forEach(([bx, by, bz, rB, hB], idx) => {
        const bProf = [
            [0, 0],
            [rB, 0],
            [rB * 0.86, hB * 0.55],
            [rB * 0.58, hB],
            [rB * 0.36, hB * 0.94],
            [rB * 0.26, hB * 0.45],
            [0, hB * 0.40]
        ];
        const bMesh = makeMesh(`reef_barnacle_${idx + 1}`, makeLatheProfile(bProf, 8), matBarnacle);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
        animGroup.add(bMesh);
    });

    // Grounded Perimeter Reef Pebbles (strictly inside plinth footprint)
    const pebbleSpots = [
        [L.plinthRx * 0.62, 0.08 * S, L.plinthRz * 0.36, 0.10 * S],
        [-L.plinthRx * 0.60, 0.09 * S, -L.plinthRz * 0.32, 0.11 * S],
        [L.plinthRx * 0.12, 0.08 * S, L.plinthRz * 0.62, 0.09 * S],
        [-L.plinthRx * 0.16, 0.09 * S, -L.plinthRz * 0.58, 0.12 * S]
    ];
    pebbleSpots.forEach(([px, py, pz, rP], idx) => {
        const pGeo = makeSmoothBlob(rP, {
            wSeg: 9,
            hSeg: 7,
            amp: 0.14,
            scaleX: 1.25,
            scaleY: 0.66,
            scaleZ: 1.05,
            seed: 100 + idx * 19
        });
        const pMesh = makeMesh(`reef_pebble_${idx + 1}`, pGeo, matRock);
        pMesh.position.set(px, py, pz);
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
    });

    // Localized Bioluminescent Crevice Polyps (<= 10% surface budget, glowing softly at night)
    const polypGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.85 });
    const polypAngles = [0.45, 1.85, 3.15, 4.55, 5.75];
    polypAngles.forEach((az, idx) => {
        const pt = evalDomePt(L.domeRx, L.domeRy, L.domeRz, az, 0.06 + (idx % 2) * 0.24, -0.004 * S);
        const polyp = makeMesh(`biolum_polyp_${idx + 1}`, polypGeo, matBiolum, false);
        polyp.position.set(L.domeCenterX + pt[0], L.domeCenterY + pt[1], L.domeCenterZ + pt[2]);
        animGroup.add(polyp);
    });
    polypGeo.dispose();

    // 5. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.plinthRz * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.domeCenterX, L.domeCenterY + L.domeRy + 0.03 * S, L.domeCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_brain_coral_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainLobe, { name: 'col_brain_coral_dome', type: 'sphere', parentNode: animGroup, layer: 'terrain' });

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