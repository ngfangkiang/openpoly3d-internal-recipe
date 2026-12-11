// Asset: brain_coral | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted meandering gyri brain coral colony on porous limestone reef plinth

export const meta = {
    id: 'brain_coral',
    name: 'Brain Coral',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'brain_coral', 'reef', 'underwater', 'ocean', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reef_sunset', options: ['reef_sunset', 'jade_lagoon', 'abyssal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        colonyTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPolypsAndSponges: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Sunset Reef Colony', values: { colorway: 'reef_sunset', accentColor: '', domeSpread: 1.0, colonyTier: 2, hasPolypsAndSponges: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Lagoon Mound', values: { colorway: 'jade_lagoon', accentColor: '', domeSpread: 0.85, colonyTier: 1, hasPolypsAndSponges: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Atoll Cluster', values: { colorway: 'reef_sunset', accentColor: '#FF9E2C', domeSpread: 1.25, colonyTier: 3, hasPolypsAndSponges: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'abyssal_amethyst', accentColor: '#00E5FF', domeSpread: 1.05, colonyTier: 2, hasPolypsAndSponges: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Jade Reef', values: { colorway: 'jade_lagoon', accentColor: '#3BFFCC', domeSpread: 1.15, colonyTier: 3, hasPolypsAndSponges: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['staghorn_coral_cluster', 'sea_anemone_colony', 'giant_clam_pearl', 'kelp_forest_tuft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reef_sunset', 'jade_lagoon', 'abyssal_amethyst'], 'reef_sunset');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeSpread = clamp(options.domeSpread, 0.85, 1.25, 1.0);
    const colonyTier = clampInt(options.colonyTier, 1, 3, 2);
    const hasPolypsAndSponges = options.hasPolypsAndSponges !== undefined ? Boolean(options.hasPolypsAndSponges) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, domeSpread, colonyTier, hasPolypsAndSponges, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        reef_sunset: {
            ridge: '#E8785A', groove: '#7A3042', rock: '#9E937C', sand: '#DFC797',
            sponge: '#F0AE4A', fan: '#3B9C86', shell: '#F2E5D5', glow: '#00E5FF'
        },
        jade_lagoon: {
            ridge: '#4DB88A', groove: '#1C5654', rock: '#7A888C', sand: '#D7CFAF',
            sponge: '#E8965A', fan: '#2E789C', shell: '#EDE9DF', glow: '#3BFFCC'
        },
        abyssal_amethyst: {
            ridge: '#9D62CC', groove: '#3B2163', rock: '#5C6478', sand: '#8D95A8',
            sponge: '#E85A9C', fan: '#3675B5', shell: '#DCE2F2', glow: '#FF3B8D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reef_sunset;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        domeSpread,
        colonyTier,
        plinthRx: 0.78 * domeSpread * S,
        plinthRy: 0.13 * S,
        plinthRz: 0.72 * domeSpread * S,
        rockBaseY: 0.08 * S,
        domeBaseY: 0.17 * S,
        domeRx: 0.44 * domeSpread * S,
        domeRy: 0.37 * S,
        domeRz: 0.42 * domeSpread * S,
        rRidgeMain: 0.044 * S,
        rRidgeSub: 0.030 * S,
        rPolyp: 0.017 * S
    });

    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.01, weathering: 'subtle'
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGroove = makeMat('mat_coral_groove', 'organic_skin', {
        color: pal.groove, roughness: 0.82, metalness: 0.02, aoMode: 'warm', aoBottom: 0.48
    });
    const matRidge = makeMat('mat_coral_ridge', 'primary_surface', {
        color: pal.ridge, roughness: 0.44, metalness: 0.04,
        microKind: 'hide_wrinkle', normalScale: 0.65,
        clearcoat: 0.20, clearcoatRoughness: 0.36, aoMode: 'warm'
    });
    const matSponge = makeMat('mat_sponge_body', 'secondary_trim', {
        color: pal.sponge, roughness: 0.62, metalness: 0.03, microKind: 'cork', aoMode: 'warm'
    });
    const matFan = makeMat('mat_kelp_fan', 'cloth_accent', {
        color: pal.fan, roughness: 0.42, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_shell_nacre', 'metal_hardware', {
        color: pal.shell, roughness: 0.18, metalness: 0.44, hdrMetalness: 0.72,
        clearcoat: 0.35, clearcoatRoughness: 0.16
    });
    const matGlow = makeMat('mat_polyp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.68, 1.0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reef_sunset;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_coral_groove) matByName.mat_coral_groove.color.set(p.groove);
        if (matByName.mat_coral_ridge) matByName.mat_coral_ridge.color.set(p.ridge);
        if (matByName.mat_sponge_body) matByName.mat_sponge_body.color.set(p.sponge);
        if (matByName.mat_kelp_fan) matByName.mat_kelp_fan.color.set(p.fan);
        if (matByName.mat_shell_nacre) matByName.mat_shell_nacre.color.set(p.shell);
        if (matByName.mat_polyp_glow) {
            matByName.mat_polyp_glow.color.set(g);
            setDayEmissive(matByName.mat_polyp_glow, g, 0.18);
            setNightEmissive(matByName.mat_polyp_glow, g, 1.55);
        }
    });

    const evalDomePt = (cx, cy, cz, rx, ry, rz, az, el, surfaceBias) => {
        const ce = Math.cos(el);
        const se = Math.sin(el);
        return [
            cx + ce * Math.sin(az) * (rx + surfaceBias),
            cy + se * (ry + surfaceBias),
            cz + ce * Math.cos(az) * (rz + surfaceBias)
        ];
    };

    const buildMeanderRidge = (name, host, cx, cy, cz, rx, ry, rz, rTube, azStart, azEnd, elMid, elWaveAmp, waveFreq, phase, samples) => {
        const pts = [];
        const radii = [];
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const az = azStart + (azEnd - azStart) * t;
            const el = clamp(elMid + Math.sin(t * Math.PI * waveFreq + phase) * elWaveAmp, 0.06, Math.PI * 0.485, elMid);
            pts.push(evalDomePt(cx, cy, cz, rx, ry, rz, az, el, rTube * 0.30));
            const endTaper = 0.72 + 0.28 * Math.sin(t * Math.PI);
            radii.push(rTube * endTaper);
        }
        const geo = makeTaperedTube(pts, radii, samples, 6, { profile: 'round', capEnds: true });
        const mesh = makeMesh(name, geo, matRidge);
        host.add(mesh);
        return mesh;
    };

    const buildCrownWave = (name, host, cx, cy, cz, rx, ry, rz, rTube, yawOffset, samples) => {
        const pts = [];
        const radii = [];
        const cosY = Math.cos(yawOffset);
        const sinY = Math.sin(yawOffset);
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const u = (t - 0.5) * 2.0;
            const lx = u * 0.52;
            const lz = Math.sin(u * Math.PI * 1.45) * 0.24;
            const wx = lx * cosY - lz * sinY;
            const wz = lx * sinY + lz * cosY;
            const rNormSq = Math.min(0.86, wx * wx + wz * wz);
            const wy = Math.sqrt(Math.max(0.08, 1.0 - rNormSq));
            pts.push([
                cx + wx * (rx + rTube * 0.30),
                cy + wy * (ry + rTube * 0.30),
                cz + wz * (rz + rTube * 0.30)
            ]);
            radii.push(rTube * (0.74 + 0.26 * Math.sin(t * Math.PI)));
        }
        const geo = makeTaperedTube(pts, radii, samples, 6, { profile: 'round', capEnds: true });
        const mesh = makeMesh(name, geo, matRidge);
        host.add(mesh);
        return mesh;
    };

    const reefPlinth = markNamedPart(makeMesh(
        'reef_sand_plinth',
        makeSmoothBlob(1.0, { wSeg: 18, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: L.plinthRx, scaleY: L.plinthRy, scaleZ: L.plinthRz, seed: 11 }),
        matSand
    ));
    reefPlinth.position.set(0, L.plinthRy * 0.65, 0);
    animGroup.add(reefPlinth);

    const reefRockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], rx: 0.54 * domeSpread * S, ry: 0.16 * S, rz: 0.50 * domeSpread * S },
        { op: 'add', pos: [0.36 * domeSpread * S, 0.13 * S, -0.18 * domeSpread * S], rx: 0.26 * S, ry: 0.15 * S, rz: 0.25 * S },
        { op: 'add', pos: [-0.34 * domeSpread * S, 0.12 * S, 0.20 * domeSpread * S], rx: 0.25 * S, ry: 0.14 * S, rz: 0.24 * S },
        { op: 'add', pos: [-0.26 * domeSpread * S, 0.13 * S, -0.26 * domeSpread * S], rx: 0.24 * S, ry: 0.16 * S, rz: 0.22 * S },
        { op: 'sub', pos: [0.18 * domeSpread * S, 0.14 * S, 0.34 * domeSpread * S], r: 0.10 * S },
        { op: 'sub', pos: [-0.38 * domeSpread * S, 0.15 * S, -0.06 * domeSpread * S], r: 0.09 * S },
        { op: 'sub', pos: [0.06 * domeSpread * S, 0.15 * S, -0.40 * domeSpread * S], r: 0.10 * S }
    ], { resolution: 20, blend: 0.08 * S, noiseAmp: 0.022 * S, noiseFreq: 4.5, creaseAO: 0.32, seed: 23 });
    const reefRockMesh = markNamedPart(makeMesh('reef_limestone_base', reefRockGeo, matRock));
    reefRockMesh.position.set(0, L.rockBaseY, 0);
    animGroup.add(reefRockMesh);

    const boulderCoords = [
        [0.44 * domeSpread * S, 0.13 * S, 0.26 * domeSpread * S, 0.14 * S, 0.10 * S, 0.12 * S, 31],
        [-0.46 * domeSpread * S, 0.14 * S, -0.12 * domeSpread * S, 0.16 * S, 0.12 * S, 0.14 * S, 37],
        [0.08 * domeSpread * S, 0.15 * S, -0.45 * domeSpread * S, 0.18 * S, 0.13 * S, 0.14 * S, 41]
    ];
    for (let i = 0; i < boulderCoords.length; i++) {
        const [bx, by, bz, brx, bry, brz, bSeed] = boulderCoords[i];
        const bGeo = bakeConvexEdgeHighlight(makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: brx, scaleY: bry, scaleZ: brz, seed: bSeed }));
        const bMesh = makeMesh(`reef_boulder_${i + 1}`, bGeo, matRock);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }

    const pebbleCoords = [
        [-0.14 * domeSpread * S, 0.10 * S, 0.48 * domeSpread * S, 0.07 * S],
        [0.28 * domeSpread * S, 0.10 * S, 0.44 * domeSpread * S, 0.06 * S],
        [-0.48 * domeSpread * S, 0.10 * S, 0.26 * domeSpread * S, 0.065 * S]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, py, pz, rPeb] = pebbleCoords[i];
        const pGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 51 + i });
        const pMesh = makeMesh(`reef_pebble_${i + 1}`, pGeo, matSand);
        pMesh.position.set(px, py, pz);
        animGroup.add(pMesh);
    }

    const mainDomeGroup = makeGroup('brain_dome_main_group');
    animGroup.add(mainDomeGroup);

    const mainCoreGeo = makeSmoothBlob(1.0, {
        wSeg: 18, hSeg: 14, amp: 0.035, freq: 2.8,
        scaleX: L.domeRx, scaleY: L.domeRy, scaleZ: L.domeRz, seed: 71
    });
    const mainCore = markNamedPart(makeMesh('brain_dome_core_main', mainCoreGeo, matGroove));
    mainCore.position.set(0, L.domeBaseY, 0);
    mainDomeGroup.add(mainCore);

    const collarGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 8, amp: 0.08, freq: 3.4,
        scaleX: L.domeRx * 1.06, scaleY: 0.08 * S, scaleZ: L.domeRz * 1.06, seed: 73
    });
    const collarMesh = makeMesh('brain_crown_collar', collarGeo, matRidge);
    collarMesh.position.set(0, L.domeBaseY + 0.03 * S, 0);
    mainDomeGroup.add(collarMesh);

    const lowCount = 4;
    for (let i = 0; i < lowCount; i++) {
        const a0 = i * (Math.PI * 2 / lowCount) + 0.12;
        const a1 = a0 + (Math.PI * 2 / lowCount) - 0.26;
        buildMeanderRidge(
            `brain_ridge_low_${i + 1}`, mainDomeGroup,
            0, L.domeBaseY, 0, L.domeRx, L.domeRy, L.domeRz,
            L.rRidgeMain, a0, a1, 0.26, 0.10, 2.5, i * 0.9, 14
        );
    }

    const midCount = 4;
    for (let i = 0; i < midCount; i++) {
        const a0 = i * (Math.PI * 2 / midCount) + Math.PI / midCount + 0.14;
        const a1 = a0 + (Math.PI * 2 / midCount) - 0.28;
        buildMeanderRidge(
            `brain_ridge_mid_${i + 1}`, mainDomeGroup,
            0, L.domeBaseY, 0, L.domeRx, L.domeRy, L.domeRz,
            L.rRidgeMain * 0.96, a0, a1, 0.66, 0.11, 2.2, i * 1.1 + 0.4, 14
        );
    }

    for (let i = 0; i < 2; i++) {
        const a0 = i * Math.PI + 0.22;
        const a1 = a0 + Math.PI - 0.44;
        buildMeanderRidge(
            `brain_ridge_upper_${i + 1}`, mainDomeGroup,
            0, L.domeBaseY, 0, L.domeRx, L.domeRy, L.domeRz,
            L.rRidgeMain * 0.92, a0, a1, 1.06, 0.09, 2.0, i * 1.4, 12
        );
    }

    buildCrownWave('brain_ridge_crown_1', mainDomeGroup, 0, L.domeBaseY, 0, L.domeRx, L.domeRy, L.domeRz, L.rRidgeMain * 0.90, 0.35, 14);

    const buildDaughterDome = (tag, cx, cy, cz, rx, ry, rz, yawSeed) => {
        const dGroup = makeGroup(`brain_dome_sub_${tag}`);
        const dCore = markNamedPart(makeMesh(
            `brain_core_sub_${tag}`,
            makeSmoothBlob(1.0, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 90 + yawSeed }),
            matGroove
        ));
        dCore.position.set(cx, cy, cz);
        dGroup.add(dCore);

        for (let k = 0; k < 3; k++) {
            const a0 = k * (Math.PI * 2 / 3) + yawSeed * 0.5 + 0.15;
            const a1 = a0 + (Math.PI * 2 / 3) - 0.30;
            buildMeanderRidge(
                `brain_ridge_sub_${tag}_low_${k + 1}`, dGroup,
                cx, cy, cz, rx, ry, rz, L.rRidgeSub, a0, a1, 0.36, 0.09, 2.0, k * 1.2, 10
            );
        }
        buildMeanderRidge(
            `brain_ridge_sub_${tag}_hi`, dGroup,
            cx, cy, cz, rx, ry, rz, L.rRidgeSub * 0.92, yawSeed, yawSeed + Math.PI * 1.35, 0.88, 0.08, 2.2, 0.6, 10
        );
        buildCrownWave(`brain_ridge_sub_${tag}_crown`, dGroup, cx, cy, cz, rx, ry, rz, L.rRidgeSub * 0.88, yawSeed + 0.7, 10);
        animGroup.add(dGroup);
    };

    if (colonyTier >= 2) {
        buildDaughterDome('a', 0.39 * domeSpread * S, L.domeBaseY - 0.01 * S, -0.17 * domeSpread * S, 0.23 * S, 0.21 * S, 0.22 * S, 1);
        buildDaughterDome('b', -0.36 * domeSpread * S, L.domeBaseY - 0.02 * S, 0.22 * domeSpread * S, 0.21 * S, 0.19 * S, 0.20 * S, 2);
    }
    if (colonyTier >= 3) {
        buildDaughterDome('c', -0.28 * domeSpread * S, L.domeBaseY, -0.29 * domeSpread * S, 0.22 * S, 0.22 * S, 0.21 * S, 3);
    }

    if (hasPolypsAndSponges) {
        const spongeSpecs = [
            { x: -0.34 * domeSpread * S, y: 0.18 * S, z: -0.06 * domeSpread * S, h: 0.26 * S, r: 0.055 * S, tiltX: 0.12, tiltZ: 0.22 },
            { x: -0.44 * domeSpread * S, y: 0.16 * S, z: 0.04 * domeSpread * S, h: 0.19 * S, r: 0.044 * S, tiltX: 0.18, tiltZ: 0.30 },
            { x: -0.25 * domeSpread * S, y: 0.19 * S, z: -0.14 * domeSpread * S, h: 0.16 * S, r: 0.040 * S, tiltX: -0.10, tiltZ: 0.16 }
        ];
        for (let i = 0; i < spongeSpecs.length; i++) {
            const sp = spongeSpecs[i];
            const lathePts = [
                [0, 0],
                [sp.r * 0.88, 0.01 * S],
                [sp.r * 1.05, sp.h * 0.35],
                [sp.r * 0.92, sp.h * 0.78],
                [sp.r * 1.12, sp.h * 0.96],
                [sp.r * 0.90, sp.h],
                [sp.r * 0.56, sp.h * 0.94],
                [sp.r * 0.44, sp.h * 0.48],
                [0, sp.h * 0.44]
            ];
            const spGeo = makeLatheProfile(lathePts, 12);
            const spMesh = markNamedPart(makeMesh(`reef_tube_sponge_${i + 1}`, spGeo, matSponge));
            spMesh.position.set(sp.x, sp.y, sp.z);
            spMesh.rotation.set(sp.tiltX, i * 1.1, sp.tiltZ);
            animGroup.add(spMesh);
        }

        const fanOrigin = [0.34 * domeSpread * S, 0.19 * S, -0.32 * domeSpread * S];
        const fanBranches = [
            [[0, 0, 0], [0.05 * S, 0.16 * S, -0.04 * S], [0.12 * S, 0.34 * S, -0.08 * S], [0.16 * S, 0.46 * S, -0.05 * S]],
            [[0, 0, 0], [0.02 * S, 0.15 * S, -0.03 * S], [-0.03 * S, 0.30 * S, -0.07 * S], [-0.06 * S, 0.40 * S, -0.04 * S]],
            [[0.04 * S, 0.12 * S, -0.03 * S], [0.13 * S, 0.22 * S, -0.02 * S], [0.22 * S, 0.31 * S, 0.02 * S]]
        ];
        for (let i = 0; i < fanBranches.length; i++) {
            const bPts = fanBranches[i].map(([dx, dy, dz]) => [fanOrigin[0] + dx, fanOrigin[1] + dy, fanOrigin[2] + dz]);
            const bGeo = makeTaperedTube(bPts, [0.026 * S, 0.020 * S, 0.015 * S, 0.010 * S].slice(0, bPts.length), 10, 6, { profile: 'ribbon', aspect: 1.6, capEnds: true });
            const bMesh = makeMesh(`reef_sea_fan_${i + 1}`, bGeo, matFan);
            animGroup.add(bMesh);
        }

        const polypGeo = makeSmoothBlob(L.rPolyp, { wSeg: 8, hSeg: 6, amp: 0.08 });
        const polypSpots = [
            [0.35, 0.46], [1.28, 0.44], [2.42, 0.48], [3.65, 0.42],
            [4.88, 0.46], [0.92, 0.88], [2.85, 0.86], [4.45, 0.92], [1.85, 1.28]
        ];
        for (let i = 0; i < polypSpots.length; i++) {
            const [pAz, pEl] = polypSpots[i];
            const pt = evalDomePt(0, L.domeBaseY, 0, L.domeRx, L.domeRy, L.domeRz, pAz, pEl, L.rPolyp * 0.42);
            const pMesh = makeMesh(`coral_polyp_glow_${i + 1}`, polypGeo, matGlow, false);
            pMesh.position.set(pt[0], pt[1], pt[2]);
            animGroup.add(pMesh);
        }
        polypGeo.dispose();
    }

    if (colonyTier >= 3) {
        const shellPts = [
            [0, 0], [0.032 * S, 0.012 * S], [0.056 * S, 0.040 * S],
            [0.044 * S, 0.074 * S], [0.026 * S, 0.104 * S], [0.012 * S, 0.128 * S], [0, 0.144 * S]
        ];
        const shellMesh = markNamedPart(makeMesh('reef_conch_shell', makeLatheProfile(shellPts, 12), matShell));
        shellMesh.position.set(0.24 * domeSpread * S, 0.13 * S, 0.36 * domeSpread * S);
        shellMesh.rotation.set(1.18, 0.55, -0.42);
        animGroup.add(shellMesh);
    }

    addSocket('front_entry', animGroup, [0, L.plinthRy * 0.65, L.plinthRz * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.domeBaseY + L.domeRy + L.rRidgeMain * 1.15, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(mainDomeGroup, { name: 'col_brain_coral_dome', type: 'sphere', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(reefRockMesh, { name: 'col_reef_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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