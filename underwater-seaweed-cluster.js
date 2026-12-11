// Asset: underwater_seaweed_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Underwater vinyl-chibi kelp & reef diorama cluster with porous rock, holdfast roots, wavy ribbon fronds, and bioluminescent air-bladders.
export const meta = {
    id: 'underwater_seaweed_cluster',
    name: 'Underwater Seaweed Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cluster', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'seaweed', 'kelp', 'reef', 'flora', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_kelp', options: ['emerald_kelp', 'amber_sargassum', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kelpHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.1, max: 2.3, step: 0.2 },
        frondCount: { type: 'number', group: 'structure', default: 7, min: 4, max: 10, step: 1 },
        hasCoralAndShells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Reef Kelp', values: { colorway: 'emerald_kelp', accentColor: '', kelpHeight: 1.65, frondCount: 7, hasCoralAndShells: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Kelp Sprout', values: { colorway: 'emerald_kelp', accentColor: '', kelpHeight: 1.1, frondCount: 4, hasCoralAndShells: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Golden Sargassum Grove', values: { colorway: 'amber_sargassum', accentColor: '', kelpHeight: 2.3, frondCount: 10, hasCoralAndShells: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', kelpHeight: 1.85, frondCount: 8, hasCoralAndShells: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Amber Drift', values: { colorway: 'amber_sargassum', accentColor: '#FF9E2C', kelpHeight: 1.45, frondCount: 6, hasCoralAndShells: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coral_reef_arch', 'glowing_sea_anemone', 'sunken_treasure_chest', 'deep_sea_anglerfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeLatheProfile, makeGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_kelp', 'amber_sargassum', 'abyssal_teal'], 'emerald_kelp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kelpHeight = clamp(options.kelpHeight, 1.1, 2.3, 1.65);
    const frondCount = clampInt(options.frondCount, 4, 10, 7);
    const hasCoralAndShells = options.hasCoralAndShells !== undefined ? Boolean(options.hasCoralAndShells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, kelpHeight, frondCount, hasCoralAndShells, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_kelp: {
            kelpMain: '#2E8B57', kelpLight: '#56B868', stem: '#256143',
            rock: '#5A6872', sand: '#D8BE8B', coral: '#E86A58',
            shell: '#F2E4CE', glass: '#6AD2E8', glow: '#7CFFB2'
        },
        amber_sargassum: {
            kelpMain: '#9A7828', kelpLight: '#C99E38', stem: '#6B521D',
            rock: '#635F5A', sand: '#DFC58F', coral: '#D95368',
            shell: '#F4E8D4', glass: '#76D4C2', glow: '#FFBE42'
        },
        abyssal_teal: {
            kelpMain: '#1D6B78', kelpLight: '#339DA8', stem: '#164954',
            rock: '#434E5E', sand: '#9BA9B5', coral: '#B85AE0',
            shell: '#DCE8F0', glass: '#52C8FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_kelp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        kelpH: kelpHeight * S,
        frondCount,
        hasCoralAndShells: hasCoralAndShells ? 1 : 0,
        rSandBase: 0.72 * S,
        sandH: 0.16 * S,
        rHeroRock: 0.34 * S,
        rockCenterX: -0.10 * S,
        rockCenterY: 0.24 * S,
        rockCenterZ: -0.08 * S,
        rStalkBase: 0.036 * S,
        rBulbBase: 0.042 * S,
        rCoralBase: 0.048 * S,
        currentDriftX: 0.16 * S,
        currentDriftZ: 0.10 * S
    });

    const matSand = makeMat('mat_seaweed_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01,
        aoMode: 'warm', aoBottom: 0.58, weathering: 'subtle'
    });
    const matRock = makeMat('mat_seaweed_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.87, metalness: 0.03,
        aoMode: 'cool', aoBottom: 0.50, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStem = makeMat('mat_seaweed_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.62, metalness: 0.03,
        microKind: 'bark', aoBottom: 0.52
    });
    const matKelpMain = makeMat('mat_seaweed_frond_main', 'primary_surface', {
        color: pal.kelpMain, roughness: 0.44, metalness: 0.04,
        clearcoat: 0.28, clearcoatRoughness: 0.32, microKind: 'hide_wrinkle',
        aoBottom: 0.56
    });
    const matKelpLight = makeMat('mat_seaweed_frond_light', 'secondary_trim', {
        color: pal.kelpLight, roughness: 0.40, metalness: 0.04,
        clearcoat: 0.32, clearcoatRoughness: 0.28, aoBottom: 0.62
    });
    const matCoral = makeMat('mat_seaweed_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.74, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.54
    });
    const matShell = makeMat('mat_seaweed_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.32, metalness: 0.06,
        clearcoat: 0.46, clearcoatRoughness: 0.20, aoMode: 'warm'
    });
    const matSeaGlass = makeMat('mat_seaweed_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.80, depthWrite: false
    });
    const matBioBulb = makeMat('mat_seaweed_bio_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_kelp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seaweed_sand) matByName.mat_seaweed_sand.color.set(p.sand);
        if (matByName.mat_seaweed_rock) matByName.mat_seaweed_rock.color.set(p.rock);
        if (matByName.mat_seaweed_stem) matByName.mat_seaweed_stem.color.set(p.stem);
        if (matByName.mat_seaweed_frond_main) matByName.mat_seaweed_frond_main.color.set(p.kelpMain);
        if (matByName.mat_seaweed_frond_light) matByName.mat_seaweed_frond_light.color.set(p.kelpLight);
        if (matByName.mat_seaweed_coral) matByName.mat_seaweed_coral.color.set(p.coral);
        if (matByName.mat_seaweed_shell) matByName.mat_seaweed_shell.color.set(p.shell);
        if (matByName.mat_seaweed_glass) matByName.mat_seaweed_glass.color.set(p.glass);
        if (matByName.mat_seaweed_bio_bulb) {
            matByName.mat_seaweed_bio_bulb.color.set(g);
            setDayEmissive(matByName.mat_seaweed_bio_bulb, g, 0.24);
            setNightEmissive(matByName.mat_seaweed_bio_bulb, g, 1.55);
        }
    });

    const reefBaseGroup = makeGroup('reef_base_group');
    const foliageGroup = makeGroup('kelp_foliage_group');
    animGroup.add(reefBaseGroup, foliageGroup);

    const sandGeo = makeSmoothBlob(L.rSandBase, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
        amp: 0.07, freq: 2.2, scaleX: 1.08, scaleY: 0.22, scaleZ: 0.96, seed: 11
    });
    const sandBase = markNamedPart(makeMesh('seabed_sand_mound', sandGeo, matSand));
    sandBase.position.set(0, L.sandH * 0.68, 0);
    reefBaseGroup.add(sandBase);

    const heroRockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.02 * S, 0], r: L.rHeroRock },
        { op: 'add', pos: [-0.18 * S, -0.04 * S, 0.12 * S], r: L.rHeroRock * 0.72 },
        { op: 'add', pos: [0.16 * S, -0.06 * S, -0.10 * S], r: L.rHeroRock * 0.68 },
        { op: 'add', pos: [0.02 * S, 0.16 * S, -0.05 * S], r: L.rHeroRock * 0.56 },
        { op: 'sub', pos: [0.12 * S, 0.08 * S, 0.20 * S], r: L.rHeroRock * 0.36 },
        { op: 'sub', pos: [-0.16 * S, 0.12 * S, -0.14 * S], r: L.rHeroRock * 0.30 }
    ], { resolution: lodSeg(18, 12), blend: 0.08 * S, noiseAmp: 0.024 * S, noiseFreq: 4.2, seed: 23 });
    const heroRock = markNamedPart(makeMesh('reef_hero_boulder', heroRockGeo, matRock));
    heroRock.position.set(L.rockCenterX, L.rockCenterY, L.rockCenterZ);
    reefBaseGroup.add(heroRock);

    const sideRocks = [
        { name: 'reef_side_stone_l', pos: [0.34 * S, 0.14 * S, 0.18 * S], r: 0.17 * S, sx: 1.2, sy: 0.72, sz: 0.95, ry: 0.5, seed: 31 },
        { name: 'reef_side_stone_b', pos: [-0.24 * S, 0.15 * S, -0.34 * S], r: 0.19 * S, sx: 1.05, sy: 0.85, sz: 1.18, ry: -0.7, seed: 37 }
    ];
    for (const sr of sideRocks) {
        const sGeo = makeSmoothBlob(sr.r, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: sr.sx, scaleY: sr.sy, scaleZ: sr.sz, seed: sr.seed });
        const sMesh = makeMesh(sr.name, sGeo, matRock);
        sMesh.position.set(sr.pos[0], sr.pos[1], sr.pos[2]);
        sMesh.rotation.y = sr.ry;
        reefBaseGroup.add(sMesh);
    }

    const holdfastCount = 5;
    for (let h = 0; h < holdfastCount; h++) {
        const ang = (h / holdfastCount) * Math.PI * 2 + 0.35;
        const rStart = 0.08 * S;
        const rMid = 0.24 * S + (h % 2) * 0.05 * S;
        const rEnd = 0.42 * S + (h % 3) * 0.04 * S;
        const rootPts = [
            [L.rockCenterX + Math.cos(ang) * rStart, L.rockCenterY + 0.14 * S, L.rockCenterZ + Math.sin(ang) * rStart],
            [L.rockCenterX + Math.cos(ang + 0.12) * rMid, L.rockCenterY + 0.04 * S, L.rockCenterZ + Math.sin(ang + 0.12) * rMid],
            [L.rockCenterX + Math.cos(ang - 0.08) * rEnd, L.sandH * 0.42, L.rockCenterZ + Math.sin(ang - 0.08) * rEnd]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.040 * S, 0.026 * S, 0.012 * S], lodSeg(8, 6), lodSeg(6, 5), { profile: 'round' });
        const rootMesh = makeMesh(`kelp_holdfast_root_${h + 1}`, rootGeo, matStem);
        reefBaseGroup.add(rootMesh);
    }

    const bulbGeo = makeSmoothBlob(L.rBulbBase, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.06, scaleX: 0.88, scaleY: 1.18, scaleZ: 0.88, seed: 53 });
    const pebbleGeo = makeSmoothBlob(0.065 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 61 });

    for (let i = 0; i < L.frondCount; i++) {
        const frac = i / Math.max(1, L.frondCount);
        const goldenAng = i * 2.39996 + 0.4;
        const ringR = (i === 0 ? 0.04 : (0.14 + Math.sqrt(frac) * 0.26)) * S;
        const baseX = L.rockCenterX + Math.cos(goldenAng) * ringR;
        const baseZ = L.rockCenterZ + Math.sin(goldenAng) * ringR;
        const baseY = (i < 3 ? L.rockCenterY + 0.10 * S : L.sandH * 0.72);

        const heightFactor = i === 0 ? 1.04 : (0.58 + 0.42 * (1 - frac * 0.65) + (rand() - 0.5) * 0.12);
        const fH = L.kelpH * heightFactor;
        const swayPhase = goldenAng + rand() * 0.8;
        const swayAmp = (0.09 + (i % 3) * 0.03) * S;
        const leanX = L.currentDriftX * heightFactor + Math.cos(goldenAng) * 0.08 * S;
        const leanZ = L.currentDriftZ * heightFactor + Math.sin(goldenAng) * 0.08 * S;

        const stalkPts = [];
        const stalkRadii = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const waveX = Math.sin(u * Math.PI * 1.85 + swayPhase) * swayAmp * u;
            const waveZ = Math.cos(u * Math.PI * 1.55 + swayPhase) * swayAmp * 0.72 * u;
            const px = baseX + leanX * u * u + waveX;
            const py = baseY + fH * u;
            const pz = baseZ + leanZ * u * u + waveZ;
            stalkPts.push([px, py, pz]);
            const rVal = L.rStalkBase * (1.05 - 0.68 * u) * (0.85 + 0.18 * Math.sin(u * Math.PI));
            stalkRadii.push(Math.max(0.010 * S, rVal));
        }

        const useLight = (i % 3 === 1);
        const stalkMat = useLight ? matKelpLight : matKelpMain;
        const stalkGeo = makeTaperedTube(stalkPts, stalkRadii, lodSeg(14, 10), lodSeg(7, 5), {
            profile: 'ribbon', aspect: 2.35, edgePinch: 0.42,
            twistDeg: (i % 2 === 0 ? 1 : -1) * (45 + (i % 3) * 18),
            normalHint: [Math.cos(goldenAng + 1.2), 0.15, Math.sin(goldenAng + 1.2)]
        });
        const stalkMesh = makeMesh(`kelp_frond_${i + 1}`, stalkGeo, stalkMat);
        if (i === 0 || i === 1) markNamedPart(stalkMesh);
        foliageGroup.add(stalkMesh);

        const leafCount = i < 4 ? 2 : 1;
        for (let lb = 0; lb < leafCount; lb++) {
            const anchorIdx = lb === 0 ? 2 : 4;
            const anchor = stalkPts[anchorIdx];
            const sideAng = goldenAng + (lb === 0 ? 1.15 : -1.25) + (i % 2) * 0.4;
            const bladeLen = (0.34 + 0.10 * heightFactor) * S;
            const dx = Math.cos(sideAng);
            const dz = Math.sin(sideAng);
            const bladePts = [
                [anchor[0] - dx * 0.012 * S, anchor[1] - 0.01 * S, anchor[2] - dz * 0.012 * S],
                [anchor[0] + dx * bladeLen * 0.48 + L.currentDriftX * 0.25, anchor[1] + bladeLen * 0.34, anchor[2] + dz * bladeLen * 0.48 + L.currentDriftZ * 0.25],
                [anchor[0] + dx * bladeLen * 0.92 + L.currentDriftX * 0.55, anchor[1] + bladeLen * 0.62, anchor[2] + dz * bladeLen * 0.92 + L.currentDriftZ * 0.55]
            ];
            const bladeGeo = makeTaperedTube(bladePts, [0.024 * S, 0.034 * S, 0.008 * S], lodSeg(8, 6), lodSeg(6, 5), {
                profile: 'ribbon', aspect: 2.7, edgePinch: 0.48,
                twistDeg: (lb === 0 ? 26 : -28), normalHint: [0, 1, 0]
            });
            const bladeMesh = makeMesh(`kelp_blade_${i + 1}_${lb + 1}`, bladeGeo, lb === 0 ? matKelpLight : matKelpMain);
            foliageGroup.add(bladeMesh);

            if (lb === 0 && i < 6) {
                const bulb = makeMesh(`kelp_air_bulb_${i + 1}`, bulbGeo, (i % 2 === 0) ? matBioBulb : matKelpLight);
                bulb.position.set(
                    anchor[0] + dx * 0.042 * S,
                    anchor[1] + 0.036 * S,
                    anchor[2] + dz * 0.042 * S
                );
                bulb.rotation.set(dz * 0.35, sideAng, -dx * 0.35);
                if (i === 0) markNamedPart(bulb);
                foliageGroup.add(bulb);
            }
        }
    }

    const pebbleCoords = [
        [0.44 * S, 0.08 * S, -0.14 * S, 0.85, 0.3],
        [-0.46 * S, 0.08 * S, 0.24 * S, 1.05, 1.4],
        [0.12 * S, 0.09 * S, 0.46 * S, 0.92, 2.2]
    ];
    for (const [pi, [px, py, pz, ps, pry]] of pebbleCoords.entries()) {
        const peb = makeMesh(`seabed_pebble_${pi + 1}`, pebbleGeo, pi === 2 ? matSeaGlass : matRock);
        peb.position.set(px, py, pz);
        peb.scale.setScalar(ps);
        peb.rotation.y = pry;
        reefBaseGroup.add(peb);
    }

    if (hasCoralAndShells) {
        const coralOrigin = [0.32 * S, 0.16 * S, 0.14 * S];
        const coralBranches = [
            {
                pts: [
                    [coralOrigin[0], coralOrigin[1] - 0.04 * S, coralOrigin[2]],
                    [coralOrigin[0] + 0.08 * S, coralOrigin[1] + 0.16 * S, coralOrigin[2] + 0.06 * S],
                    [coralOrigin[0] + 0.18 * S, coralOrigin[1] + 0.34 * S, coralOrigin[2] + 0.12 * S]
                ],
                radii: [L.rCoralBase, L.rCoralBase * 0.78, L.rCoralBase * 0.56]
            },
            {
                pts: [
                    [coralOrigin[0] + 0.04 * S, coralOrigin[1] + 0.08 * S, coralOrigin[2] + 0.03 * S],
                    [coralOrigin[0] - 0.04 * S, coralOrigin[1] + 0.26 * S, coralOrigin[2] + 0.14 * S],
                    [coralOrigin[0] - 0.08 * S, coralOrigin[1] + 0.40 * S, coralOrigin[2] + 0.20 * S]
                ],
                radii: [L.rCoralBase * 0.82, L.rCoralBase * 0.65, L.rCoralBase * 0.48]
            },
            {
                pts: [
                    [coralOrigin[0] + 0.06 * S, coralOrigin[1] + 0.10 * S, coralOrigin[2] + 0.02 * S],
                    [coralOrigin[0] + 0.18 * S, coralOrigin[1] + 0.22 * S, coralOrigin[2] - 0.08 * S],
                    [coralOrigin[0] + 0.24 * S, coralOrigin[1] + 0.32 * S, coralOrigin[2] - 0.14 * S]
                ],
                radii: [L.rCoralBase * 0.78, L.rCoralBase * 0.60, L.rCoralBase * 0.44]
            }
        ];
        for (const [ci, br] of coralBranches.entries()) {
            const cGeo = makeTaperedTube(br.pts, br.radii, lodSeg(10, 7), lodSeg(8, 6), { profile: 'round' });
            const cMesh = makeMesh(`staghorn_coral_branch_${ci + 1}`, cGeo, matCoral);
            if (ci === 0) markNamedPart(cMesh);
            reefBaseGroup.add(cMesh);
        }

        const conchGeo = makeLatheProfile([
            [0, 0],
            [0.035 * S, 0.02 * S],
            [0.088 * S, 0.07 * S],
            [0.102 * S, 0.14 * S],
            [0.078 * S, 0.21 * S],
            [0.046 * S, 0.27 * S],
            [0.018 * S, 0.32 * S],
            [0, 0.35 * S]
        ], lodSeg(12, 8));
        const conchMesh = markNamedPart(makeMesh('asymmetric_conch_shell', conchGeo, matShell));
        conchMesh.position.set(0.18 * S, 0.13 * S, 0.38 * S);
        conchMesh.rotation.set(1.18, -0.65, 0.42);
        reefBaseGroup.add(conchMesh);

        const pearlGeo = makeSmoothBlob(0.042 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.02, seed: 71 });
        const pearlMesh = markNamedPart(makeMesh('conch_glow_pearl', pearlGeo, matBioBulb));
        pearlMesh.position.set(0.14 * S, 0.15 * S, 0.42 * S);
        reefBaseGroup.add(pearlMesh);

        const barnacleGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.048 * S, 0.036 * S],
            [0.030 * S, 0.062 * S],
            [0.020 * S, 0.060 * S],
            [0.014 * S, 0.038 * S],
            [0, 0.034 * S]
        ], lodSeg(9, 7));
        const barnacleSpots = [
            [-0.28 * S, 0.22 * S, -0.26 * S, 1.0, -0.35, 0.4, 0.2],
            [-0.18 * S, 0.26 * S, -0.34 * S, 0.78, -0.45, 0.1, -0.15],
            [-0.36 * S, 0.18 * S, 0.04 * S, 0.85, 0.2, 0.5, 0.35]
        ];
        for (const [bi, [bx, by, bz, bs, rx, ry, rz]] of barnacleSpots.entries()) {
            const bMesh = makeMesh(`reef_barnacle_${bi + 1}`, barnacleGeo, matShell);
            bMesh.position.set(bx, by, bz);
            bMesh.scale.setScalar(bs);
            bMesh.rotation.set(rx, ry, rz);
            reefBaseGroup.add(bMesh);
        }
        barnacleGeo.dispose();
    }

    bulbGeo.dispose();
    pebbleGeo.dispose();

    addSocket('tile_center', animGroup, [L.rockCenterX, L.rockCenterY + L.rHeroRock * 0.92, L.rockCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('front_entry', animGroup, [0.16 * S, L.sandH * 0.95, 0.48 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(reefBaseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(foliageGroup, { name: 'col_kelp_canopy', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}