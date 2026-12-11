// Asset: bioluminescent_angler_stalk | Pack: underwater | OpenPoly3D V1.0 Recipe
// Abyssal vinyl-chibi bioluminescent angler flora on porous basalt reef plinth.
// Arching segmented stalks, scalloped calyxes, pulsing translucent lantern pods, and spore tendrils.

export const meta = {
    id: 'bioluminescent_angler_stalk',
    name: 'Bioluminescent Angler Stalk',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'underwater_flora', 'equippable_sockets'],
    sceneTags: ['underwater', 'bioluminescent', 'angler', 'stalk', 'coral', 'deep_sea', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'trench_magenta', 'kelp_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.4, max: 2.6, step: 0.2 },
        stalkCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Cyan Pair', values: { colorway: 'abyssal_cyan', accentColor: '', stalkHeight: 2.0, stalkCount: 2, hasSporeTendrils: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lone Trench Sprout', values: { colorway: 'abyssal_cyan', accentColor: '', stalkHeight: 1.4, stalkCount: 1, hasSporeTendrils: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Magenta Cluster', values: { colorway: 'trench_magenta', accentColor: '', stalkHeight: 2.6, stalkCount: 3, hasSporeTendrils: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Deep Trench Glow', values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', stalkHeight: 2.2, stalkCount: 2, hasSporeTendrils: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Kelp Amber Triad', values: { colorway: 'kelp_amber', accentColor: '#FF9E2C', stalkHeight: 1.8, stalkCount: 3, hasSporeTendrils: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['abyssal_angler_fish', 'glowing_coral_arch', 'deep_sea_hydrothermal_vent', 'bioluminescent_jellyfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeSmoothBlob, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'trench_magenta', 'kelp_amber'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 1.4, 2.6, 2.0);
    const stalkCount = clampInt(options.stalkCount, 1, 3, 2);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkHeight, stalkCount, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_cyan: {
            stalk: '#1F3E63', calyx: '#463164', basalt: '#3B4554',
            barnacle: '#5A6778', glass: '#88EEFF', glow: '#00E5FF'
        },
        trench_magenta: {
            stalk: '#3D2457', calyx: '#235266', basalt: '#383E4C',
            barnacle: '#635B73', glass: '#FF9EC2', glow: '#FF3B6B'
        },
        kelp_amber: {
            stalk: '#1F4B43', calyx: '#6E4532', basalt: '#47433E',
            barnacle: '#6E665C', glass: '#FFD58A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        H: stalkHeight * S,
        stalkCount,
        hasSporeTendrils,
        rPlinth: 0.62 * S,
        plinthH: 0.18 * S,
        moundH: 0.44 * S,
        rMound: 0.46 * S,
        rMainBase: 0.115 * S,
        rMainMid: 0.068 * S,
        rMainTip: 0.036 * S,
        rMainBulb: 0.145 * S,
        mainTipX: 0.10 * S,
        mainTipY: stalkHeight * S * 0.80,
        mainTipZ: 0.46 * S
    });

    const matBasalt = makeMat('mat_angler_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.46
    });
    const matStalk = makeMat('mat_angler_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.44, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'cool', aoBottom: 0.56
    });
    const matCalyx = makeMat('mat_angler_calyx', 'secondary_trim', {
        color: pal.calyx, roughness: 0.60, metalness: 0.05,
        microKind: 'scales', aoMode: 'cool'
    });
    const matBarnacle = makeMat('mat_angler_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.82, metalness: 0.03
    });
    const matGlass = makeMat('mat_angler_bulb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer'
    });
    const matLureCore = makeMat('mat_angler_lure_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matSporeGlow = makeMat('mat_angler_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matLureCore, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matSporeGlow, { pulseHz: 0.45, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_angler_stalk) matByName.mat_angler_stalk.color.set(p.stalk);
        if (matByName.mat_angler_calyx) matByName.mat_angler_calyx.color.set(p.calyx);
        if (matByName.mat_angler_basalt) matByName.mat_angler_basalt.color.set(p.basalt);
        if (matByName.mat_angler_barnacle) matByName.mat_angler_barnacle.color.set(p.barnacle);
        if (matByName.mat_angler_bulb_glass) matByName.mat_angler_bulb_glass.color.set(p.glass);
        if (matByName.mat_angler_lure_core) {
            matByName.mat_angler_lure_core.color.set(g);
            setDayEmissive(matByName.mat_angler_lure_core, g, 0.48);
            setNightEmissive(matByName.mat_angler_lure_core, g, 1.65);
        }
        if (matByName.mat_angler_spore_glow) {
            matByName.mat_angler_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_angler_spore_glow, g, 0.34);
            setNightEmissive(matByName.mat_angler_spore_glow, g, 1.35);
        }
    });

    const baseGroup = makeGroup('reef_base_group');
    animGroup.add(baseGroup);

    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.97, L.plinthH * 0.72],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('seabed_plinth', makeLatheProfile(plinthPairs, lodSeg(20, 12)), matBasalt));
    baseGroup.add(plinthMesh);

    const reefMoundGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, L.moundH * 0.42, -0.04 * S], rx: L.rMound * 1.04, ry: L.moundH * 0.62, rz: L.rMound * 0.96 },
        { op: 'add', pos: [-0.22 * S, L.moundH * 0.34, 0.14 * S], rx: 0.24 * S, ry: 0.19 * S, rz: 0.22 * S },
        { op: 'add', pos: [0.24 * S, L.moundH * 0.30, -0.16 * S], rx: 0.23 * S, ry: 0.18 * S, rz: 0.24 * S },
        { op: 'add', pos: [0.02 * S, L.moundH * 0.74, -0.10 * S], rx: 0.21 * S, ry: 0.18 * S, rz: 0.20 * S },
        { op: 'sub', pos: [0.16 * S, L.moundH * 0.56, 0.20 * S], r: 0.11 * S },
        { op: 'sub', pos: [-0.22 * S, L.moundH * 0.52, -0.18 * S], r: 0.10 * S }
    ], { resolution: lodSeg(24, 16), blend: 0.10 * S, noiseAmp: 0.024 * S, noiseFreq: 3.2, creaseAO: 0.28, seed }));
    const reefMound = markNamedPart(makeMesh('porous_reef_mound', reefMoundGeo, matBasalt));
    reefMound.position.set(0, L.plinthH * 0.55, 0);
    baseGroup.add(reefMound);

    const stalkGroup = makeGroup('angler_stalk_group');
    animGroup.add(stalkGroup);

    const upVec = new THREE.Vector3(0, 1, 0);

    function buildLanternPod(prefix, tipPos, bulbScale, petalCount, withTendrils) {
        const podGroup = makeGroup(`${prefix}_lantern_group`);
        podGroup.position.set(tipPos[0], tipPos[1], tipPos[2]);
        stalkGroup.add(podGroup);

        const rBulb = L.rMainBulb * bulbScale;
        const pedicelH = 0.13 * S * bulbScale;
        const pedicelPairs = [
            [0, 0.025 * S * bulbScale],
            [0.052 * S * bulbScale, 0.015 * S * bulbScale],
            [0.036 * S * bulbScale, -pedicelH * 0.45],
            [0.078 * S * bulbScale, -pedicelH * 0.88],
            [0.088 * S * bulbScale, -pedicelH],
            [0, -pedicelH]
        ];
        const pedicel = markNamedPart(makeMesh(`${prefix}_pedicel_cap`, makeLatheProfile(pedicelPairs, lodSeg(14, 10)), matCalyx));
        podGroup.add(pedicel);

        const bulbTopY = -pedicelH + 0.015 * S * bulbScale;
        const bulbCenterY = bulbTopY - rBulb * 0.88;
        const bulbPairs = [
            [0, -rBulb * 1.18],
            [rBulb * 0.44, -rBulb * 1.06],
            [rBulb * 0.86, -rBulb * 0.62],
            [rBulb * 1.00, -rBulb * 0.08],
            [rBulb * 0.84, rBulb * 0.48],
            [rBulb * 0.48, rBulb * 0.86],
            [0, rBulb * 0.94]
        ];
        const bulbGeo = makeLatheProfile(bulbPairs, lodSeg(18, 12));
        const bulbGlass = markNamedPart(makeMesh(`${prefix}_bulb_glass`, bulbGeo, matGlass, false));
        bulbGlass.position.set(0, bulbCenterY, 0);
        podGroup.add(bulbGlass);

        const corePairs = [
            [0, -rBulb * 0.64],
            [rBulb * 0.38, -rBulb * 0.48],
            [rBulb * 0.56, -rBulb * 0.02],
            [rBulb * 0.44, rBulb * 0.42],
            [rBulb * 0.18, rBulb * 0.60],
            [0, rBulb * 0.64]
        ];
        const coreMesh = markNamedPart(makeMesh(`${prefix}_lure_core`, makeLatheProfile(corePairs, lodSeg(14, 10)), matLureCore, false));
        coreMesh.position.set(0, bulbCenterY - rBulb * 0.04, 0);
        podGroup.add(coreMesh);

        makeStrutBetween(
            `${prefix}_core_filament`,
            [0, bulbTopY + 0.01 * S * bulbScale, 0],
            [0, bulbCenterY + rBulb * 0.46, 0],
            0.012 * S * bulbScale,
            matCalyx,
            { parent: podGroup, embed: 0.015 * S * bulbScale, radialSeg: 6 }
        );

        const petalW = rBulb * 0.78;
        const petalH = rBulb * 0.92;
        const petalGeo = makeCurvedPatch(petalW, petalH, 0.024 * S * bulbScale, 0.45, 0.35, { segX: 5, segY: 5, oval: 0.82 });
        for (let i = 0; i < petalCount; i++) {
            const ang = (i / petalCount) * Math.PI * 2 + 0.32;
            const pPivot = makeGroup(`${prefix}_calyx_petal_frame_${i}`);
            pPivot.position.set(0, bulbTopY - 0.01 * S * bulbScale, 0);
            pPivot.rotation.y = ang;
            const petal = makeMesh(`${prefix}_calyx_petal_${i}`, petalGeo, matCalyx);
            petal.position.set(0, -petalH * 0.34, rBulb * 0.72);
            petal.rotation.x = 0.44;
            pPivot.add(petal);
            podGroup.add(pPivot);
        }
        petalGeo.dispose();

        if (withTendrils) {
            const beadGeo = makeSmoothBlob(0.024 * S * bulbScale, { wSeg: 8, hSeg: 6, amp: 0.08, seed: seed + 17 });
            for (let t = 0; t < 3; t++) {
                const tang = (t / 3) * Math.PI * 2 + 0.55;
                const rStart = rBulb * 0.52;
                const sx = Math.sin(tang) * rStart;
                const sz = Math.cos(tang) * rStart;
                const tLen = (0.30 + (t % 2) * 0.12) * S * bulbScale;
                const flare = rBulb * 0.44;
                const pts = [
                    [sx, bulbTopY - 0.02 * S * bulbScale, sz],
                    [sx + Math.sin(tang) * flare * 0.85, bulbCenterY - rBulb * 0.25, sz + Math.cos(tang) * flare * 0.85],
                    [sx + Math.sin(tang + 0.25) * flare * 1.05, bulbCenterY - rBulb * 0.95 - tLen * 0.45, sz + Math.cos(tang + 0.25) * flare * 1.05],
                    [sx + Math.sin(tang + 0.45) * flare * 0.65, bulbCenterY - rBulb * 1.10 - tLen, sz + Math.cos(tang + 0.45) * flare * 0.65]
                ];
                const tendGeo = makeTaperedTube(pts, [0.015 * S * bulbScale, 0.011 * S * bulbScale, 0.008 * S * bulbScale, 0.006 * S * bulbScale], lodSeg(12, 8), 6);
                const tendMesh = makeMesh(`${prefix}_tendril_${t}`, tendGeo, matStalk);
                podGroup.add(tendMesh);

                const tipPt = pts[pts.length - 1];
                const bead = makeMesh(`${prefix}_tendril_bead_${t}`, beadGeo, matSporeGlow, false);
                bead.position.set(tipPt[0], tipPt[1], tipPt[2]);
                podGroup.add(bead);
            }
            beadGeo.dispose();
        }

        return { bulbWorldY: tipPos[1] + bulbCenterY, rBulb };
    }

    function addStalkCollars(prefix, curvePts, radii, count) {
        const curve = new THREE.CatmullRomCurve3(curvePts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
        const q = new THREE.Quaternion();
        for (let i = 0; i < count; i++) {
            const u = 0.20 + (i / Math.max(1, count - 1)) * 0.56;
            const pos = curve.getPoint(u);
            const tan = curve.getTangent(u).normalize();
            const rIdx = Math.min(radii.length - 1, Math.floor(u * (radii.length - 1)));
            const rLocal = radii[rIdx] * 1.28;
            const collarH = rLocal * 0.68;
            const ringPairs = [
                [0, -collarH * 0.5],
                [rLocal * 0.82, -collarH * 0.5],
                [rLocal * 1.08, 0],
                [rLocal * 0.82, collarH * 0.5],
                [0, collarH * 0.5]
            ];
            const ringMesh = makeMesh(`${prefix}_collar_${i}`, makeLatheProfile(ringPairs, lodSeg(12, 8)), matCalyx);
            ringMesh.position.copy(pos);
            q.setFromUnitVectors(upVec, tan);
            ringMesh.quaternion.copy(q);
            stalkGroup.add(ringMesh);
        }
    }

    const mainPts = [
        [0.03 * S, L.plinthH + L.moundH * 0.34, -0.14 * S],
        [0.01 * S, L.H * 0.34, -0.22 * S],
        [0.05 * S, L.H * 0.68, -0.14 * S],
        [0.09 * S, L.H * 0.94, 0.08 * S],
        [0.11 * S, L.H * 0.96, 0.32 * S],
        [L.mainTipX, L.mainTipY, L.mainTipZ]
    ];
    const mainRadii = [L.rMainBase, L.rMainBase * 0.84, L.rMainMid, L.rMainMid * 0.78, L.rMainTip * 1.18, L.rMainTip];
    const mainStalkMesh = markNamedPart(makeMesh('main_angler_stalk', makeTaperedTube(mainPts, mainRadii, lodSeg(20, 14), lodSeg(10, 8)), matStalk));
    stalkGroup.add(mainStalkMesh);
    addStalkCollars('main_stalk', mainPts, mainRadii, 4);
    const mainLantern = buildLanternPod('main', [L.mainTipX, L.mainTipY, L.mainTipZ], 1.0, 5, hasSporeTendrils);

    if (L.stalkCount >= 2) {
        const secTip = [-0.42 * S, L.H * 0.62, -0.20 * S];
        const secPts = [
            [-0.10 * S, L.plinthH + L.moundH * 0.30, -0.06 * S],
            [-0.22 * S, L.H * 0.32, -0.10 * S],
            [-0.36 * S, L.H * 0.58, -0.14 * S],
            [-0.44 * S, L.H * 0.72, -0.18 * S],
            secTip
        ];
        const secRadii = [L.rMainBase * 0.72, L.rMainMid * 0.82, L.rMainMid * 0.64, L.rMainTip * 1.05, L.rMainTip * 0.84];
        const secStalk = markNamedPart(makeMesh('secondary_angler_stalk', makeTaperedTube(secPts, secRadii, lodSeg(16, 12), lodSeg(8, 6)), matStalk));
        stalkGroup.add(secStalk);
        addStalkCollars('sec_stalk', secPts, secRadii, 3);
        buildLanternPod('secondary', secTip, 0.72, 4, hasSporeTendrils);
    }

    if (L.stalkCount >= 3) {
        const terTip = [0.42 * S, L.H * 0.48, -0.24 * S];
        const terPts = [
            [0.14 * S, L.plinthH + L.moundH * 0.28, -0.08 * S],
            [0.28 * S, L.H * 0.28, -0.16 * S],
            [0.42 * S, L.H * 0.54, -0.22 * S],
            terTip
        ];
        const terRadii = [L.rMainBase * 0.58, L.rMainMid * 0.66, L.rMainTip * 0.92, L.rMainTip * 0.74];
        const terStalk = markNamedPart(makeMesh('tertiary_angler_stalk', makeTaperedTube(terPts, terRadii, lodSeg(14, 10), lodSeg(8, 6)), matStalk));
        stalkGroup.add(terStalk);
        addStalkCollars('ter_stalk', terPts, terRadii, 2);
        buildLanternPod('tertiary', terTip, 0.56, 4, false);
    }

    for (let r = 0; r < 5; r++) {
        const rang = (r / 5) * Math.PI * 2 + 0.22;
        const rReach = L.rPlinth * (0.70 + (r % 2) * 0.08);
        const rootPts = [
            [0.03 * S + Math.sin(rang) * 0.06 * S, L.plinthH + L.moundH * 0.44, -0.12 * S + Math.cos(rang) * 0.06 * S],
            [Math.sin(rang) * (rReach * 0.54), L.plinthH + L.moundH * 0.28, -0.04 * S + Math.cos(rang) * (rReach * 0.54)],
            [Math.sin(rang + 0.14) * rReach, L.plinthH * 0.88, Math.cos(rang + 0.14) * rReach]
        ];
        const rootMesh = makeMesh(`holdfast_root_${r}`, makeTaperedTube(rootPts, [0.062 * S, 0.044 * S, 0.022 * S], 10, 7), matStalk);
        baseGroup.add(rootMesh);
    }

    const barnaclePairs = [
        [0, 0],
        [0.085 * S, 0],
        [0.072 * S, 0.075 * S],
        [0.046 * S, 0.115 * S],
        [0.024 * S, 0.095 * S],
        [0, 0.082 * S]
    ];
    const barnacleGeo = makeLatheProfile(barnaclePairs, 10);
    for (const [bi, bx, by, bz, bScale, rx, rz] of [
        [0, -0.28 * S, L.plinthH + 0.04 * S, 0.26 * S, 1.0, 0.12, 0.18],
        [1, -0.16 * S, L.plinthH + 0.08 * S, 0.34 * S, 0.76, 0.22, 0.08],
        [2, 0.26 * S, L.plinthH + 0.05 * S, -0.28 * S, 0.92, -0.16, -0.18]
    ]) {
        const bm = makeMesh(`reef_barnacle_${bi}`, barnacleGeo, matBarnacle);
        bm.position.set(bx, by, bz);
        bm.scale.setScalar(bScale);
        bm.rotation.set(rx, rand() * Math.PI * 2, rz);
        baseGroup.add(bm);
    }
    barnacleGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.05, seed: seed + 41 })));
    for (const [pi, px, pz, pScale] of [
        [0, 0.34 * S, 0.20 * S, 1.0],
        [1, -0.38 * S, -0.16 * S, 0.85],
        [2, 0.06 * S, 0.42 * S, 0.72]
    ]) {
        const pm = makeMesh(`seabed_pebble_${pi}`, pebbleGeo, matBasalt);
        pm.position.set(px, L.plinthH + 0.015 * S, pz);
        pm.scale.setScalar(pScale);
        pm.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        baseGroup.add(pm);
    }
    pebbleGeo.dispose();

    if (hasSporeTendrils) {
        const capPairs = [
            [0, 0],
            [0.056 * S, 0.008 * S],
            [0.048 * S, 0.042 * S],
            [0.022 * S, 0.064 * S],
            [0, 0.070 * S]
        ];
        const sporeCapGeo = makeLatheProfile(capPairs, 10);
        for (const [si, sx, sy, sz, sH] of [
            [0, 0.24 * S, L.plinthH + 0.06 * S, 0.26 * S, 0.14 * S],
            [1, -0.26 * S, L.plinthH + 0.08 * S, -0.28 * S, 0.16 * S],
            [2, 0.34 * S, L.plinthH + 0.04 * S, -0.06 * S, 0.11 * S],
            [3, -0.34 * S, L.plinthH + 0.04 * S, 0.12 * S, 0.12 * S]
        ]) {
            makeStrutBetween(
                `spore_stem_${si}`,
                [sx, sy - 0.03 * S, sz],
                [sx * 1.06, sy + sH, sz * 1.06],
                [0.018 * S, 0.012 * S],
                matCalyx,
                { parent: baseGroup, embed: 0.015 * S, radialSeg: 6 }
            );
            const cap = makeMesh(`spore_bud_cap_${si}`, sporeCapGeo, matSporeGlow, false);
            cap.position.set(sx * 1.06, sy + sH - 0.01 * S, sz * 1.06);
            baseGroup.add(cap);
        }
        sporeCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('lure_tip_fx', animGroup, [L.mainTipX, mainLantern.bulbWorldY - mainLantern.rBulb * 0.92, L.mainTipZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('reef_top_mount', animGroup, [0, L.plinthH + L.moundH * 0.84, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stalkGroup, { name: 'col_stalk_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}