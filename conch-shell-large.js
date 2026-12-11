// Asset: conch_shell_large | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant Queen Conch shell on a sandy reef plinth with flared nacreous lip,
// crown shoulder spines, spiral growth ribs, rear barnacles, starfish, coral sprigs, and luminous pearl.

export const meta = {
    id: 'conch_shell_large',
    name: 'Large Conch Shell',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coastal_landmark', 'underwater_reef', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['conch', 'shell', 'underwater', 'reef', 'beach', 'coral', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'queen_coral', options: ['queen_coral', 'triton_cream', 'abyssal_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lipFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        spineCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPearlAndCoral: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Queen Coral Conch', values: { colorway: 'queen_coral', accentColor: '', lipFlare: 1.0, spineCount: 6, hasPearlAndCoral: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Beach Shell', values: { colorway: 'triton_cream', accentColor: '', lipFlare: 0.8, spineCount: 4, hasPearlAndCoral: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Monarch Conch', values: { colorway: 'queen_coral', accentColor: '', lipFlare: 1.3, spineCount: 8, hasPearlAndCoral: true, nightMode: false, scale: 1.3 } },
        night_or_state: { label: 'Abyssal Biolume Conch', values: { colorway: 'abyssal_pearl', accentColor: '#00E5FF', lipFlare: 1.1, spineCount: 6, hasPearlAndCoral: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spired Triton Horn', values: { colorway: 'triton_cream', accentColor: '#FF9E2C', lipFlare: 1.2, spineCount: 8, hasPearlAndCoral: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['giant_clam_pearl', 'coral_reef_arch', 'sunken_anchor_barnacle', 'sea_anemone_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['queen_coral', 'triton_cream', 'abyssal_pearl'], 'queen_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lipFlare = clamp(options.lipFlare, 0.8, 1.3, 1.0);
    const spineCount = clampInt(options.spineCount, 4, 8, 6);
    const hasPearlAndCoral = options.hasPearlAndCoral !== undefined ? Boolean(options.hasPearlAndCoral) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, lipFlare, spineCount, hasPearlAndCoral, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        queen_coral: {
            shellOuter: '#F1DFC8', shellRidge: '#D9B693', nacreLip: '#F79D92',
            sand: '#E2C285', pebble: '#8E8B82', coral: '#E8635A',
            starfish: '#F28B3C', barnacle: '#C7BFB0', glow: '#FFF0C2'
        },
        triton_cream: {
            shellOuter: '#F4ECDC', shellRidge: '#B67A4B', nacreLip: '#F2B89B',
            sand: '#DFC796', pebble: '#7D848D', coral: '#48A88A',
            starfish: '#E36B52', barnacle: '#BFB9AC', glow: '#FF9E2C'
        },
        abyssal_pearl: {
            shellOuter: '#CBD8E6', shellRidge: '#7B93B2', nacreLip: '#8CD4E8',
            sand: '#6E8296', pebble: '#4D5C6E', coral: '#9A6CE0',
            starfish: '#E86CA8', barnacle: '#8B9AA8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.queen_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        lipFlare,
        spineCount,
        plinthRadius: 0.56 * S,
        plinthY: 0.09 * S,
        shellAxisY: 0.34 * S,
        rBodyMax: 0.235 * S,
        rSpireJoin: 0.145 * S,
        rSpoutBase: 0.068 * S,
        lipSpreadZ: 0.28 * S * lipFlare,
        lipLiftY: 0.19 * S * lipFlare,
        pearlRadius: 0.068 * S
    });

    const matShellOuter = makeMat('mat_conch_shell_outer', 'primary_surface', {
        color: pal.shellOuter, roughness: 0.54, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.03
    });
    const matShellRidge = makeMat('mat_conch_shell_ridge', 'secondary_trim', {
        color: pal.shellRidge, roughness: 0.64, metalness: 0.03,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matNacreLip = makeMat('mat_conch_nacre_lip', 'organic_skin', {
        color: pal.nacreLip, roughness: 0.15, metalness: 0.16, hdrMetalness: 0.36,
        clearcoat: 0.68, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matSand = makeMat('mat_conch_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matPebble = makeMat('mat_conch_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matCoral = makeMat('mat_conch_coral', 'cloth_accent', {
        color: pal.coral, roughness: 0.48, metalness: 0.04, microKind: 'cork', aoMode: 'warm'
    });
    const matStarfish = makeMat('mat_conch_starfish', 'cloth_accent', {
        color: pal.starfish, roughness: 0.52, metalness: 0.03, microKind: 'cork'
    });
    const matBarnacle = makeMat('mat_conch_barnacle', 'secondary_trim', {
        color: pal.barnacle, roughness: 0.82, metalness: 0.02, microKind: 'stone'
    });
    const matPearlGlow = makeMat('mat_conch_pearl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14, hdrMetalness: 0.35,
        clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.queen_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conch_shell_outer) matByName.mat_conch_shell_outer.color.set(p.shellOuter);
        if (matByName.mat_conch_shell_ridge) matByName.mat_conch_shell_ridge.color.set(p.shellRidge);
        if (matByName.mat_conch_nacre_lip) matByName.mat_conch_nacre_lip.color.set(p.nacreLip);
        if (matByName.mat_conch_sand) matByName.mat_conch_sand.color.set(p.sand);
        if (matByName.mat_conch_pebble) matByName.mat_conch_pebble.color.set(p.pebble);
        if (matByName.mat_conch_coral) matByName.mat_conch_coral.color.set(p.coral);
        if (matByName.mat_conch_starfish) matByName.mat_conch_starfish.color.set(p.starfish);
        if (matByName.mat_conch_barnacle) matByName.mat_conch_barnacle.color.set(p.barnacle);
        if (matByName.mat_conch_pearl_glow) {
            matByName.mat_conch_pearl_glow.color.set(g);
            setDayEmissive(matByName.mat_conch_pearl_glow, g, 0.28);
            setNightEmissive(matByName.mat_conch_pearl_glow, g, 1.55);
        }
    });

    // 1. Grounded Sandy Reef Plinth & Cradle Ridge
    const sandPlinth = markNamedPart(makeMesh('conch_sand_plinth', makeSmoothBlob(L.plinthRadius, {
        wSeg: lodSeg(20, 12), hSeg: lodSeg(12, 8), amp: 0.055, freq: 2.3,
        scaleX: 1.28, scaleY: 0.24, scaleZ: 1.06, seed: 17
    }), matSand));
    sandPlinth.position.set(0, L.plinthY, 0.02 * S);
    animGroup.add(sandPlinth);

    const sandCradle = makeMesh('conch_sand_cradle', makeSmoothBlob(0.36 * S, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.07, freq: 2.8,
        scaleX: 1.32, scaleY: 0.30, scaleZ: 0.92, seed: 29
    }), matSand);
    sandCradle.position.set(0.04 * S, L.plinthY + 0.055 * S, 0.01 * S);
    animGroup.add(sandCradle);

    // 2. Primary Sculpted Conch Body Whorl (Lofted Spiral Chamber)
    const bodyPath = [
        [-0.24 * S, L.shellAxisY + 0.035 * S, -0.065 * S],
        [-0.08 * S, L.shellAxisY + 0.045 * S, -0.045 * S],
        [0.09 * S, L.shellAxisY + 0.015 * S, -0.005 * S],
        [0.24 * S, L.shellAxisY - 0.035 * S, 0.055 * S],
        [0.37 * S, L.shellAxisY - 0.085 * S, 0.115 * S]
    ];
    const bodyStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rSpireJoin, scaleY: L.rSpireJoin * 0.96 },
        { t: 0.26, profile: 'circle', scaleX: L.rBodyMax * 0.96, scaleY: L.rBodyMax * 0.92 },
        { t: 0.54, profile: 'circle', scaleX: L.rBodyMax, scaleY: L.rBodyMax * 1.06 },
        { t: 0.80, profile: 'circle', scaleX: L.rBodyMax * 0.68, scaleY: L.rBodyMax * 0.72 },
        { t: 1.0, profile: 'circle', scaleX: L.rSpoutBase, scaleY: L.rSpoutBase * 0.95 }
    ];
    const bodyWhorl = markNamedPart(makeMesh('conch_body_whorl', makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: lodSeg(24, 14), radialSeg: lodSeg(18, 12), smoothCapNormals: true, normalHint: [0, 1, 0]
    }), matShellOuter));
    animGroup.add(bodyWhorl);

    // 3. Stepped Turreted Spire Whorls (Watertight Lathe Tiers tapering toward -X, -Z, +Y)
    const spireTiltZ = Math.PI * 0.5 + 0.14;
    const spireYawY = 0.20;
    const spireWhorl1Geo = makeLatheProfile([
        [0, 0],
        [L.rSpireJoin * 1.06, 0.012 * S],
        [L.rSpireJoin * 1.10, 0.055 * S],
        [L.rSpireJoin * 0.82, 0.135 * S],
        [L.rSpireJoin * 0.68, 0.175 * S],
        [0, 0.185 * S]
    ], lodSeg(18, 12));
    const spireWhorl1 = markNamedPart(makeMesh('conch_spire_whorl_1', spireWhorl1Geo, matShellOuter));
    spireWhorl1.position.set(-0.20 * S, L.shellAxisY + 0.032 * S, -0.058 * S);
    spireWhorl1.rotation.set(0, spireYawY, spireTiltZ);
    animGroup.add(spireWhorl1);

    const spireWhorl2Geo = makeLatheProfile([
        [0, 0],
        [L.rSpireJoin * 0.74, 0.01 * S],
        [L.rSpireJoin * 0.78, 0.045 * S],
        [L.rSpireJoin * 0.50, 0.12 * S],
        [L.rSpireJoin * 0.36, 0.155 * S],
        [0, 0.165 * S]
    ], lodSeg(16, 10));
    const spireWhorl2 = makeMesh('conch_spire_whorl_2', spireWhorl2Geo, matShellRidge);
    spireWhorl2.position.set(-0.34 * S, L.shellAxisY + 0.052 * S, -0.088 * S);
    spireWhorl2.rotation.set(0, spireYawY, spireTiltZ);
    animGroup.add(spireWhorl2);

    const spireApexGeo = makeLatheProfile([
        [0, 0],
        [L.rSpireJoin * 0.40, 0.008 * S],
        [L.rSpireJoin * 0.42, 0.032 * S],
        [L.rSpireJoin * 0.18, 0.105 * S],
        [L.rSpireJoin * 0.06, 0.142 * S],
        [0, 0.152 * S]
    ], lodSeg(14, 10));
    const spireApex = markNamedPart(makeMesh('conch_spire_apex', spireApexGeo, matShellOuter));
    spireApex.position.set(-0.46 * S, L.shellAxisY + 0.070 * S, -0.112 * S);
    spireApex.rotation.set(0, spireYawY, spireTiltZ);
    animGroup.add(spireApex);

    // 4. Sweeping Flared Winged Aperture Lip & Glossy Inner Throat
    const lipPath = [
        [-0.07 * S, L.shellAxisY + 0.18 * S, 0.06 * S],
        [0.04 * S, L.shellAxisY + L.lipLiftY * 0.96, L.lipSpreadZ * 0.88],
        [0.17 * S, L.shellAxisY + L.lipLiftY * 0.44, L.lipSpreadZ],
        [0.29 * S, L.shellAxisY - 0.06 * S, L.lipSpreadZ * 0.78],
        [0.37 * S, L.shellAxisY - 0.115 * S, 0.13 * S]
    ];
    const lipStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.095 * S * lipFlare },
        { t: 0.25, profile: 'd_trim', scaleX: 0.052 * S, scaleY: 0.155 * S * lipFlare },
        { t: 0.55, profile: 'd_trim', scaleX: 0.054 * S, scaleY: 0.165 * S * lipFlare },
        { t: 0.82, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.125 * S * lipFlare },
        { t: 1.0, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.068 * S }
    ];
    const flaredLip = markNamedPart(makeMesh('conch_flared_lip', makeLoftSurface(lipPath, lipStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(14, 10), smoothCapNormals: true, normalHint: [0, 0, 1]
    }), matNacreLip));
    animGroup.add(flaredLip);

    // Rolled outer lip rim bead (gives chunky vinyl highlight framing the wing)
    const rimPath = [
        [-0.05 * S, L.shellAxisY + 0.20 * S, 0.09 * S],
        [0.05 * S, L.shellAxisY + L.lipLiftY * 1.05, L.lipSpreadZ * 0.98],
        [0.18 * S, L.shellAxisY + L.lipLiftY * 0.48, L.lipSpreadZ * 1.08],
        [0.30 * S, L.shellAxisY - 0.065 * S, L.lipSpreadZ * 0.86],
        [0.38 * S, L.shellAxisY - 0.12 * S, 0.15 * S]
    ];
    const lipRimBead = makeMesh('conch_lip_rim_bead', makeTaperedTube(rimPath, [0.024 * S, 0.032 * S, 0.034 * S, 0.028 * S, 0.020 * S], {
        tubularSeg: lodSeg(18, 10), radialSeg: lodSeg(10, 6), capEnds: true
    }), matShellOuter);
    animGroup.add(lipRimBead);

    // Glossy inner nacreous throat cup & columella pillar
    const innerThroat = markNamedPart(makeMesh('conch_inner_throat', makeSmoothBlob(0.165 * S, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8), amp: 0.035, freq: 2.0,
        scaleX: 1.32, scaleY: 0.92, scaleZ: 0.72 * lipFlare, seed: 41
    }), matNacreLip));
    innerThroat.position.set(0.11 * S, L.shellAxisY - 0.015 * S, 0.135 * S);
    innerThroat.rotation.set(0.14, 0.24, -0.18);
    animGroup.add(innerThroat);

    const columellaPts = [
        [-0.04 * S, L.shellAxisY - 0.08 * S, 0.14 * S],
        [0.09 * S, L.shellAxisY - 0.125 * S, 0.195 * S],
        [0.24 * S, L.shellAxisY - 0.135 * S, 0.185 * S],
        [0.36 * S, L.shellAxisY - 0.125 * S, 0.145 * S]
    ];
    const columella = makeMesh('conch_columella_ridge', makeTaperedTube(columellaPts, [0.032 * S, 0.042 * S, 0.038 * S, 0.026 * S], {
        tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(10, 6), capEnds: true
    }), matNacreLip);
    animGroup.add(columella);

    // 5. Anterior Siphonal Canal (Upturned Front-Right Spout)
    const spoutPts = [
        [0.31 * S, L.shellAxisY - 0.075 * S, 0.095 * S],
        [0.41 * S, L.shellAxisY - 0.105 * S, 0.145 * S],
        [0.51 * S, L.shellAxisY - 0.095 * S, 0.185 * S]
    ];
    const siphonalCanal = markNamedPart(makeMesh('conch_siphonal_canal', makeTaperedTube(spoutPts, [0.068 * S, 0.052 * S, 0.030 * S], {
        tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(10, 6), capEnds: true
    }), matShellOuter));
    animGroup.add(siphonalCanal);

    // 6. Dorsal & Back-3/4 Spiral Growth Ribs (3 Sculpted Varices)
    const ribSpecs = [
        { yOff: 0.145 * S, zOff: -0.125 * S, r: 0.026 * S },
        { yOff: 0.035 * S, zOff: -0.195 * S, r: 0.028 * S },
        { yOff: -0.075 * S, zOff: -0.165 * S, r: 0.024 * S }
    ];
    for (const [ri, rb] of ribSpecs.entries()) {
        const ribPts = [
            [-0.22 * S, L.shellAxisY + rb.yOff * 0.65, rb.zOff * 0.72 - 0.04 * S],
            [-0.04 * S, L.shellAxisY + rb.yOff * 0.96, rb.zOff * 0.98 - 0.02 * S],
            [0.14 * S, L.shellAxisY + rb.yOff * 0.88 - 0.02 * S, rb.zOff * 0.90 + 0.02 * S],
            [0.29 * S, L.shellAxisY + rb.yOff * 0.45 - 0.06 * S, rb.zOff * 0.50 + 0.07 * S]
        ];
        const ribMesh = makeMesh(`conch_growth_rib_${ri + 1}`, makeTaperedTube(ribPts, [rb.r * 0.72, rb.r, rb.r * 0.95, rb.r * 0.62], {
            tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(8, 6), capEnds: true
        }), matShellRidge);
        animGroup.add(ribMesh);
    }

    // 7. Crown Shoulder Tubercle Spines (Dynamic Structural Count: 4..8)
    const spineGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.056 * S, 0.010 * S],
        [0.048 * S, 0.042 * S],
        [0.024 * S, 0.095 * S],
        [0.008 * S, 0.122 * S],
        [0, 0.130 * S]
    ], lodSeg(12, 8)));

    for (let si = 0; si < L.spineCount; si++) {
        const u = L.spineCount > 1 ? si / (L.spineCount - 1) : 0.5;
        const xPos = (0.14 - u * 0.50) * S;
        const ang = -0.35 + u * 2.15;
        const rLocal = (0.205 - u * 0.105) * S;
        const yPos = L.shellAxisY + 0.025 * S + Math.cos(ang) * rLocal * 0.88;
        const zPos = -0.02 * S - Math.sin(ang) * rLocal * 0.88 - u * 0.05 * S;
        const sScale = 1.05 - u * 0.46;

        const spine = makeMesh(`conch_spine_${si + 1}`, spineGeo, si % 2 === 0 ? matShellOuter : matShellRidge);
        spine.position.set(xPos, yPos, zPos);
        spine.scale.set(sScale, sScale * (0.95 + (rand() - 0.5) * 0.12), sScale);
        spine.rotation.set(-ang * 0.82, 0.18 * u, 0.22 + u * 0.20);
        animGroup.add(spine);
    }
    spineGeo.dispose();

    // 8. Grounded Seabed Pebbles (3 Always-Present Scatter Stones Embedded in Sand Plinth)
    const pebbleSpecs = [
        [0.42 * S, L.plinthY + 0.05 * S, 0.30 * S, 0.072 * S, 1.35, 0.58, 1.05, 51],
        [-0.44 * S, L.plinthY + 0.055 * S, 0.12 * S, 0.082 * S, 1.20, 0.62, 1.15, 63],
        [0.24 * S, L.plinthY + 0.045 * S, -0.38 * S, 0.078 * S, 1.30, 0.55, 1.02, 77]
    ];
    for (const [pi, spec] of pebbleSpecs.entries()) {
        const [px, py, pz, rPeb, sx, sy, sz, pSeed] = spec;
        const pebble = makeMesh(`conch_seabed_pebble_${pi + 1}`, makeSmoothBlob(rPeb, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed
        }), matPebble);
        pebble.position.set(px, py, pz);
        pebble.rotation.y = pi * 1.15;
        animGroup.add(pebble);
    }

    // 9. Optional Reef Storytelling Assembly (Pearl + Coral Sprigs + Rear Barnacles + Starfish)
    if (hasPearlAndCoral) {
        const pearlCradle = makeMesh('conch_pearl_cradle', makeSmoothBlob(L.pearlRadius * 1.18, {
            wSeg: 12, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.15, seed: 83
        }), matNacreLip);
        pearlCradle.position.set(0.11 * S, L.shellAxisY - 0.065 * S, 0.215 * S);
        animGroup.add(pearlCradle);

        const pearl = markNamedPart(makeMesh('conch_luminous_pearl', makeSmoothBlob(L.pearlRadius, {
            wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8), amp: 0.015, scaleX: 1.0, scaleY: 0.98, scaleZ: 1.0, seed: 91
        }), matPearlGlow));
        pearl.position.set(0.11 * S, L.shellAxisY - 0.018 * S, 0.22 * S);
        animGroup.add(pearl);

        // Asymmetric Rear-Left Branching Coral Sprigs (Embedded into Sand Plinth)
        const coralBranches = [
            {
                pts: [[-0.30 * S, L.plinthY + 0.04 * S, -0.30 * S], [-0.36 * S, L.plinthY + 0.24 * S, -0.34 * S], [-0.42 * S, L.plinthY + 0.42 * S, -0.32 * S]],
                rads: [0.042 * S, 0.032 * S, 0.022 * S]
            },
            {
                pts: [[-0.33 * S, L.plinthY + 0.14 * S, -0.32 * S], [-0.25 * S, L.plinthY + 0.28 * S, -0.39 * S], [-0.20 * S, L.plinthY + 0.38 * S, -0.42 * S]],
                rads: [0.030 * S, 0.024 * S, 0.018 * S]
            },
            {
                pts: [[-0.22 * S, L.plinthY + 0.04 * S, -0.34 * S], [-0.14 * S, L.plinthY + 0.18 * S, -0.40 * S], [-0.08 * S, L.plinthY + 0.28 * S, -0.41 * S]],
                rads: [0.034 * S, 0.025 * S, 0.018 * S]
            }
        ];
        const coralTipGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.06, seed: 105 });
        for (const [ci, cb] of coralBranches.entries()) {
            const branch = makeMesh(`conch_coral_branch_${ci + 1}`, makeTaperedTube(cb.pts, cb.rads, {
                tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(8, 6), capEnds: true
            }), matCoral);
            animGroup.add(branch);

            const tipPos = cb.pts[cb.pts.length - 1];
            const tip = makeMesh(`conch_coral_tip_${ci + 1}`, coralTipGeo, ci === 0 ? matPearlGlow : matCoral);
            tip.position.set(tipPos[0], tipPos[1], tipPos[2]);
            animGroup.add(tip);
        }
        coralTipGeo.dispose();

        // Rear-Dorsal Barnacle Cluster (Rich Back-3/4 Detail, Embedded into Body Whorl)
        const barnacleGeo = makeLatheProfile([
            [0, 0],
            [0.042 * S, 0.005 * S],
            [0.036 * S, 0.028 * S],
            [0.022 * S, 0.048 * S],
            [0.014 * S, 0.044 * S],
            [0, 0.034 * S]
        ], lodSeg(10, 6));
        const barnacleSpecs = [
            [0.02 * S, L.shellAxisY + 0.08 * S, -0.19 * S, -1.25, 0.15, 0.10, 1.05],
            [0.10 * S, L.shellAxisY + 0.02 * S, -0.20 * S, -1.48, 0.35, -0.12, 0.85],
            [-0.07 * S, L.shellAxisY + 0.04 * S, -0.185 * S, -1.35, -0.22, 0.18, 0.92],
            [0.05 * S, L.shellAxisY - 0.04 * S, -0.18 * S, -1.68, 0.12, 0.06, 0.78]
        ];
        for (const [bi, bs] of barnacleSpecs.entries()) {
            const [bx, by, bz, rx, ry, rz, bScale] = bs;
            const barnacle = makeMesh(`conch_barnacle_${bi + 1}`, barnacleGeo, matBarnacle);
            barnacle.position.set(bx, by, bz);
            barnacle.rotation.set(rx, ry, rz);
            barnacle.scale.setScalar(bScale);
            animGroup.add(barnacle);
        }
        barnacleGeo.dispose();

        // Stylized 5-Arm Coastal Starfish Resting on Front-Left Sand Mound
        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            const rStar = (k % 2 === 0 ? 0.115 : 0.048) * S;
            starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.024 * S, 0.012 * S, {
            axis: 'y', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
        });
        const seaStar = markNamedPart(makeMesh('conch_sea_star', starGeo, matStarfish));
        seaStar.position.set(-0.32 * S, L.plinthY + 0.085 * S, 0.30 * S);
        seaStar.rotation.set(0.20, 0.42, 0.16);
        animGroup.add(seaStar);
    }

    // Standard Sockets & Analytical Physics Collider
    addSocket('front_entry', animGroup, [0.11 * S, L.plinthY + 0.08 * S, L.lipSpreadZ + 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [-0.02 * S, L.shellAxisY + L.rBodyMax + 0.08 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_conch_shell_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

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