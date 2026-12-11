// Asset: hydrothermal_chimney | Pack: underwater | OpenPoly3D V1.0 Recipe
// Deep-sea hydrothermal vent spire diorama with mineral flanges, basalt mound, sulfide crystals, tube worm colonies, and thermal plumes.
export const meta = {
    id: 'hydrothermal_chimney',
    name: 'Hydrothermal Chimney',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'night_bioluminescence', 'vfx_emitter', 'equippable_sockets'],
    sceneTags: ['underwater', 'deep_sea', 'hydrothermal', 'vent', 'volcanic', 'rock', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'black_smoker', options: ['black_smoker', 'white_smoker', 'biolum_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chimneyHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.4, max: 4.4, step: 0.4 },
        secondarySpireCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTubeWorms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Black Smoker Spire', values: { colorway: 'black_smoker', accentColor: '', chimneyHeight: 3.4, secondarySpireCount: 2, hasTubeWorms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Vent Mound', values: { colorway: 'black_smoker', accentColor: '', chimneyHeight: 2.4, secondarySpireCount: 1, hasTubeWorms: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Abyssal Cathedral Vent', values: { colorway: 'white_smoker', accentColor: '', chimneyHeight: 4.4, secondarySpireCount: 3, hasTubeWorms: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Trench', values: { colorway: 'biolum_abyss', accentColor: '#00E5FF', chimneyHeight: 3.8, secondarySpireCount: 2, hasTubeWorms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sulfur Twin Stacks', values: { colorway: 'white_smoker', accentColor: '#FF9E2C', chimneyHeight: 3.0, secondarySpireCount: 3, hasTubeWorms: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_anglerfish', 'deep_sea_submersible', 'glowing_coral_arch', 'sunken_research_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['black_smoker', 'white_smoker', 'biolum_abyss'], 'black_smoker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chimneyHeight = clamp(options.chimneyHeight, 2.4, 4.4, 3.4);
    const secondarySpireCount = clampInt(options.secondarySpireCount, 1, 3, 2);
    const hasTubeWorms = options.hasTubeWorms !== undefined ? Boolean(options.hasTubeWorms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chimneyHeight, secondarySpireCount, hasTubeWorms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        black_smoker: {
            basalt: '#353C45',
            crust: '#6E6658',
            pyrite: '#B89448',
            wormTube: '#E8DFC8',
            wormPlume: '#C93B4B',
            crystal: '#E6A845',
            smoke: '#2B313A',
            glow: '#FF6B2B'
        },
        white_smoker: {
            basalt: '#4B545E',
            crust: '#C9BEA4',
            pyrite: '#C8B27A',
            wormTube: '#F2ECE0',
            wormPlume: '#D95E38',
            crystal: '#9AD9EA',
            smoke: '#D4DCE4',
            glow: '#FF9E2C'
        },
        biolum_abyss: {
            basalt: '#273040',
            crust: '#3E556B',
            pyrite: '#5E8898',
            wormTube: '#CBE0EC',
            wormPlume: '#FF3B6B',
            crystal: '#52E5FF',
            smoke: '#243A4E',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.black_smoker;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseRadius: 1.52 * S,
        moundH: 0.62 * S,
        mainH: chimneyHeight * S,
        mainBaseY: 0.44 * S,
        mainTopY: 0.44 * S + chimneyHeight * S,
        rMainBot: 0.68 * S,
        rMainMid: 0.46 * S,
        rMainTop: 0.30 * S,
        secondarySpireCount,
        hasTubeWorms
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone',
        aoMode: 'cool', aoBottom: 0.52, weathering: roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_vent_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.82, metalness: 0.04, microKind: 'stone',
        aoMode: 'warm', aoBottom: 0.60
    });
    const matPyrite = makeMat('mat_vent_pyrite', 'metal_hardware', {
        color: pal.pyrite, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matWormTube = makeMat('mat_vent_worm_tube', 'secondary_trim', {
        color: pal.wormTube, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });
    const matWormPlume = makeMat('mat_vent_worm_plume', 'organic_skin', {
        color: pal.wormPlume, roughness: 0.42, metalness: 0.04,
        dayEmissive: pal.wormPlume, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.wormPlume, nightEmissiveIntensity: 0.28
    });
    const matCrystal = makeMat('mat_vent_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.22,
        transparent: true, opacity: 0.84, depthWrite: false
    });
    const matSmoke = makeMat('mat_vent_smoke', 'cloth_accent', {
        color: pal.smoke, roughness: 0.88, metalness: 0.0, aoMode: 'cool', aoBottom: 0.68
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.black_smoker;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_crust) matByName.mat_vent_crust.color.set(p.crust);
        if (matByName.mat_vent_pyrite) matByName.mat_vent_pyrite.color.set(p.pyrite);
        if (matByName.mat_vent_worm_tube) matByName.mat_vent_worm_tube.color.set(p.wormTube);
        if (matByName.mat_vent_worm_plume) {
            matByName.mat_vent_worm_plume.color.set(p.wormPlume);
            setDayEmissive(matByName.mat_vent_worm_plume, p.wormPlume, 0.04);
            setNightEmissive(matByName.mat_vent_worm_plume, p.wormPlume, 0.28);
        }
        if (matByName.mat_vent_crystal) matByName.mat_vent_crystal.color.set(p.crystal);
        if (matByName.mat_vent_smoke) matByName.mat_vent_smoke.color.set(p.smoke);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.38);
            setNightEmissive(matByName.mat_vent_glow, g, 1.65);
        }
    });

    const moundProfile = [
        [0, 0],
        [L.baseRadius * 0.96, 0],
        [L.baseRadius * 1.02, L.moundH * 0.24],
        [L.baseRadius * 0.88, L.moundH * 0.56],
        [L.baseRadius * 0.72, L.moundH * 0.84],
        [L.baseRadius * 0.58, L.moundH],
        [0, L.moundH]
    ];
    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(moundProfile, lodSeg(14, 10), [1.06, 1.0, 0.96], 42)));
    const moundMesh = markNamedPart(makeMesh('vent_basalt_mound', moundGeo, matBasalt));
    animGroup.add(moundMesh);

    const apronProfile = [
        [0, 0],
        [L.baseRadius * 0.76, 0],
        [L.baseRadius * 0.72, 0.20 * S],
        [L.baseRadius * 0.58, 0.36 * S],
        [0, 0.36 * S]
    ];
    const apronGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(apronProfile, lodSeg(12, 8), [1.0, 1.0, 1.05], 40)));
    const apronMesh = markNamedPart(makeMesh('vent_mineral_apron', apronGeo, matCrust));
    apronMesh.position.set(0.05 * S, L.moundH * 0.62, -0.04 * S);
    animGroup.add(apronMesh);

    const archGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.20 * S, 0.28 * S, -0.10 * S], b: [0.64 * S, 1.02 * S, -0.36 * S], r: [0.34 * S, 0.24 * S] },
        { op: 'add', a: [0.64 * S, 1.02 * S, -0.36 * S], b: [0.84 * S, 0.32 * S, -0.44 * S], r: [0.24 * S, 0.30 * S] },
        { op: 'sub', pos: [0.46 * S, 0.42 * S, -0.26 * S], r: 0.22 * S }
    ], { resolution: 20, blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 3.4, seed: 41 })));
    const archButtress = markNamedPart(makeMesh('vent_porous_buttress', archGeo, matBasalt));
    animGroup.add(archButtress);

    const buildChimneyStack = (namePrefix, posX, posZ, baseY, hVal, rBot, rTop, tiltX, tiltZ, flangeCount, withCore) => {
        const segLathe = lodSeg(14, 10);
        const rimR = rTop * 1.12;
        const innerR = rTop * 0.56;
        const throatDepth = Math.min(0.28 * S, hVal * 0.14);
        const prof = [
            [0, 0],
            [rBot * 1.08, 0],
            [rBot * 0.98, hVal * 0.18],
            [rBot * 0.84, hVal * 0.38],
            [rBot * 0.72, hVal * 0.58],
            [rTop * 1.16, hVal * 0.78],
            [rTop * 1.02, hVal * 0.92],
            [rimR, hVal * 0.97],
            [rTop * 0.96, hVal],
            [innerR, hVal - 0.02 * S],
            [innerR * 0.74, hVal - throatDepth],
            [0, hVal - throatDepth]
        ];
        const stackGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(prof, segLathe, [1.04, 1.0, 0.97], 44)));
        const stackMesh = markNamedPart(makeMesh(`${namePrefix}_spire`, stackGeo, matBasalt));
        stackMesh.position.set(posX, baseY, posZ);
        stackMesh.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        animGroup.add(stackMesh);

        for (let f = 0; f < flangeCount; f++) {
            const frac = 0.24 + (f / Math.max(1, flangeCount)) * 0.58;
            const rAtFrac = rBot + (rTop - rBot) * frac;
            const rFlange = rAtFrac * (1.36 - f * 0.06);
            const thickF = (0.14 - f * 0.012) * S;
            const fProf = [
                [0, 0],
                [rFlange * 0.76, 0],
                [rFlange, thickF * 0.48],
                [rFlange * 0.92, thickF * 0.86],
                [rAtFrac * 0.84, thickF],
                [0, thickF]
            ];
            const fGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(fProf, lodSeg(12, 8), [1.06, 1.0, 0.94], 40)));
            const fMesh = makeMesh(`${namePrefix}_flange_${f + 1}`, fGeo, f % 2 === 0 ? matCrust : matBasalt);
            const localY = hVal * frac;
            fMesh.position.set(
                posX + Math.sin(tiltZ) * -localY + (rand() - 0.5) * 0.04 * S,
                baseY + localY,
                posZ + Math.sin(tiltX) * localY + (rand() - 0.5) * 0.04 * S
            );
            fMesh.rotation.set(tiltX + (rand() - 0.5) * 0.08, rand() * Math.PI * 2, tiltZ + (rand() - 0.5) * 0.08);
            animGroup.add(fMesh);
        }

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rimR * 1.04, 0],
            [rimR * 1.08, 0.08 * S],
            [rTop * 0.88, 0.13 * S],
            [innerR * 0.92, 0.09 * S],
            [0, 0.06 * S]
        ], lodSeg(12, 8), [1.02, 1.0, 0.98], 38));
        const rimMesh = makeMesh(`${namePrefix}_pyrite_rim`, rimGeo, matPyrite);
        const topX = posX - Math.sin(tiltZ) * (hVal - 0.06 * S);
        const topZ = posZ + Math.sin(tiltX) * (hVal - 0.06 * S);
        rimMesh.position.set(topX, baseY + hVal - 0.06 * S, topZ);
        rimMesh.rotation.set(tiltX, rand() * Math.PI, tiltZ);
        animGroup.add(rimMesh);

        if (withCore) {
            const coreGeo = makeSmoothBlob(innerR * 0.92, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: Math.round(hVal * 100) });
            const coreMesh = markNamedPart(makeMesh(`${namePrefix}_thermal_core`, coreGeo, matGlow, false));
            coreMesh.position.set(topX, baseY + hVal - throatDepth * 0.58, topZ);
            animGroup.add(coreMesh);
        }

        return { topX, topY: baseY + hVal, topZ, rTop };
    };

    const mainTop = buildChimneyStack('vent_main', 0, 0, L.mainBaseY, L.mainH, L.rMainBot, L.rMainTop, -0.02, 0.03, 4, true);

    const secondarySpecs = [
        { tag: 'vent_sec_1', x: 0.78 * S, z: -0.40 * S, hRatio: 0.66, rBot: 0.44 * S, rTop: 0.21 * S, tx: -0.06, tz: -0.09, flanges: 3 },
        { tag: 'vent_sec_2', x: -0.74 * S, z: 0.42 * S, hRatio: 0.48, rBot: 0.38 * S, rTop: 0.18 * S, tx: 0.07, tz: 0.08, flanges: 2 },
        { tag: 'vent_sec_3', x: -0.58 * S, z: -0.66 * S, hRatio: 0.56, rBot: 0.36 * S, rTop: 0.17 * S, tx: -0.08, tz: 0.06, flanges: 2 }
    ];
    const activeSecTops = [];
    for (let i = 0; i < L.secondarySpireCount; i++) {
        const sp = secondarySpecs[i];
        const secH = Math.max(1.15 * S, L.mainH * sp.hRatio);
        const topInfo = buildChimneyStack(sp.tag, sp.x, sp.z, L.moundH * 0.55, secH, sp.rBot, sp.rTop, sp.tx, sp.tz, sp.flanges, true);
        activeSecTops.push(topInfo);
    }

    const boulderLayout = [
        [0.98 * S, 0.72 * S, 0.36 * S, 0.28 * S, 0.32 * S, matBasalt],
        [-1.02 * S, -0.22 * S, 0.40 * S, 0.34 * S, 0.34 * S, matBasalt],
        [0.18 * S, 1.12 * S, 0.34 * S, 0.24 * S, 0.28 * S, matCrust],
        [-0.24 * S, -1.08 * S, 0.42 * S, 0.32 * S, 0.36 * S, matBasalt],
        [1.12 * S, -0.08 * S, 0.30 * S, 0.26 * S, 0.32 * S, matCrust],
        [-0.86 * S, 0.88 * S, 0.28 * S, 0.22 * S, 0.26 * S, matBasalt],
        [0.64 * S, -0.96 * S, 0.32 * S, 0.28 * S, 0.30 * S, matCrust]
    ];
    boulderLayout.forEach(([bx, bz, sx, sy, sz, bMat], idx) => {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + idx * 7
        })));
        const bMesh = makeMesh(`vent_basalt_rock_${idx + 1}`, bGeo, bMat);
        bMesh.position.set(bx, sy * 0.74, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    });

    const fissureSpecs = [
        [0.42 * S, L.moundH * 0.86, 0.56 * S, 0.36 * S, 0.07 * S, 0.08 * S, 0.45],
        [-0.46 * S, L.moundH * 0.82, -0.48 * S, 0.32 * S, 0.07 * S, 0.08 * S, -0.72],
        [0.54 * S, L.moundH * 0.78, -0.14 * S, 0.28 * S, 0.06 * S, 0.07 * S, 1.18]
    ];
    fissureSpecs.forEach(([fx, fy, fz, fw, fh, fd, ry], idx) => {
        const fMesh = makeMesh(`vent_thermal_fissure_${idx + 1}`, makeRoundedBox(fw, fh, fd, 0.02 * S, 1, 2.4), matGlow, false);
        fMesh.position.set(fx, fy, fz);
        fMesh.rotation.set(0.08, ry, 0.06);
        animGroup.add(fMesh);
    });

    const crystalClusters = [
        [0.52 * S, L.moundH * 0.90, 0.32 * S, 0.36 * S, 0.08 * S, 0.22, -0.28],
        [0.60 * S, L.moundH * 0.86, 0.42 * S, 0.26 * S, 0.065 * S, 0.34, -0.12],
        [-0.56 * S, L.moundH * 0.90, -0.22 * S, 0.34 * S, 0.075 * S, -0.22, 0.26],
        [-0.48 * S, L.moundH * 0.86, -0.34 * S, 0.24 * S, 0.06 * S, -0.30, 0.14],
        [0.14 * S, L.moundH * 0.94, -0.62 * S, 0.30 * S, 0.07 * S, -0.26, -0.10]
    ];
    crystalClusters.forEach(([cx, cy, cz, ch, rCry, rx, rz], idx) => {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rCry * 0.92, 0],
            [rCry, ch * 0.68],
            [0, ch]
        ], 6, null, 18)));
        const cMesh = markNamedPart(makeMesh(`vent_sulfide_crystal_${idx + 1}`, cGeo, matCrystal));
        cMesh.position.set(cx, cy - 0.04 * S, cz);
        cMesh.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(cMesh);
    });

    const pyriteNodules = [
        [-0.36 * S, L.moundH * 0.96, 0.56 * S, 0.12 * S],
        [0.34 * S, L.moundH * 0.94, -0.52 * S, 0.11 * S],
        [0.72 * S, L.moundH * 0.78, 0.26 * S, 0.10 * S],
        [-0.78 * S, L.moundH * 0.76, -0.06 * S, 0.11 * S]
    ];
    pyriteNodules.forEach(([px, py, pz, rNod], idx) => {
        const nGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rNod, { wSeg: 7, hSeg: 5, amp: 0.12, seed: 80 + idx * 5 })));
        const nMesh = makeMesh(`vent_pyrite_nodule_${idx + 1}`, nGeo, matPyrite);
        nMesh.position.set(px, py, pz);
        animGroup.add(nMesh);
    });

    if (L.hasTubeWorms) {
        const wormClusters = [
            { x: -0.32 * S, y: L.moundH * 0.88, z: 0.72 * S, h: 0.62 * S, leanX: -0.18 * S, leanZ: 0.22 * S, r: 0.044 * S },
            { x: -0.18 * S, y: L.moundH * 0.92, z: 0.78 * S, h: 0.48 * S, leanX: -0.06 * S, leanZ: 0.18 * S, r: 0.038 * S },
            { x: -0.44 * S, y: L.moundH * 0.84, z: 0.60 * S, h: 0.54 * S, leanX: -0.22 * S, leanZ: 0.12 * S, r: 0.040 * S },
            { x: 0.66 * S, y: L.moundH * 0.86, z: 0.52 * S, h: 0.58 * S, leanX: 0.20 * S, leanZ: 0.16 * S, r: 0.042 * S },
            { x: 0.78 * S, y: L.moundH * 0.82, z: 0.38 * S, h: 0.44 * S, leanX: 0.22 * S, leanZ: 0.08 * S, r: 0.036 * S },
            { x: 0.32 * S, y: L.moundH * 0.88, z: -0.76 * S, h: 0.56 * S, leanX: 0.12 * S, leanZ: -0.22 * S, r: 0.042 * S },
            { x: 0.16 * S, y: L.moundH * 0.90, z: -0.82 * S, h: 0.44 * S, leanX: 0.04 * S, leanZ: -0.18 * S, r: 0.036 * S }
        ];
        wormClusters.forEach((wc, idx) => {
            const pts = [
                [wc.x, wc.y - 0.06 * S, wc.z],
                [wc.x + wc.leanX * 0.35, wc.y + wc.h * 0.36, wc.z + wc.leanZ * 0.35],
                [wc.x + wc.leanX * 0.82, wc.y + wc.h * 0.74, wc.z + wc.leanZ * 0.82],
                [wc.x + wc.leanX, wc.y + wc.h, wc.z + wc.leanZ]
            ];
            const tubeGeo = makeTaperedTube(pts, [wc.r * 0.84, wc.r * 0.96, wc.r * 1.06, wc.r * 1.14], 8, 6, { capEnds: true });
            const tubeMesh = markNamedPart(makeMesh(`vent_tube_worm_${idx + 1}`, tubeGeo, matWormTube));
            animGroup.add(tubeMesh);

            const plumeGeo = makeSmoothBlob(wc.r * 1.65, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.05, scaleY: 1.48, scaleZ: 1.05, seed: 110 + idx * 9 });
            const plumeMesh = makeMesh(`vent_worm_plume_${idx + 1}`, plumeGeo, matWormPlume);
            plumeMesh.position.set(wc.x + wc.leanX * 1.04, wc.y + wc.h + wc.r * 1.1, wc.z + wc.leanZ * 1.04);
            plumeMesh.rotation.set(wc.leanZ * 1.1, rand() * Math.PI, -wc.leanX * 1.1);
            animGroup.add(plumeMesh);
        });
    }

    const mainPlumeSpecs = [
        { dy: 0.08 * S, dx: 0, dz: 0, r: L.rMainTop * 0.92, sy: 1.15, float: false },
        { dy: 0.42 * S, dx: 0.08 * S, dz: -0.05 * S, r: L.rMainTop * 1.24, sy: 1.02, float: false },
        { dy: 0.84 * S, dx: 0.20 * S, dz: -0.10 * S, r: L.rMainTop * 1.48, sy: 0.94, float: true },
        { dy: 1.32 * S, dx: 0.34 * S, dz: -0.16 * S, r: L.rMainTop * 1.20, sy: 0.86, float: true }
    ];
    mainPlumeSpecs.forEach((ps, idx) => {
        const pGeo = makeSmoothBlob(ps.r, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.08, scaleY: ps.sy, scaleZ: 1.02, seed: 150 + idx * 13 });
        const pMesh = markNamedPart(makeMesh(`vent_smoke_puff_${idx + 1}`, pGeo, matSmoke, false));
        pMesh.position.set(mainTop.topX + ps.dx, mainTop.topY + ps.dy, mainTop.topZ + ps.dz);
        if (ps.float) pMesh.userData.allowFloat = true;
        animGroup.add(pMesh);
    });

    activeSecTops.forEach((st, idx) => {
        const spGeo = makeSmoothBlob(st.rTop * 1.08, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.05, scaleY: 1.12, scaleZ: 1.0, seed: 210 + idx * 11 });
        const spMesh = makeMesh(`vent_sec_smoke_${idx + 1}`, spGeo, matSmoke, false);
        spMesh.position.set(st.topX + 0.04 * S, st.topY + 0.14 * S, st.topZ - 0.03 * S);
        animGroup.add(spMesh);
    });

    addSocket('front_entry', animGroup, [0, 0.10 * S, L.baseRadius * 0.94], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [mainTop.topX, mainTop.topY, mainTop.topZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status', 'prop_small'] });
    addSocket('vfx_exhaust', animGroup, [mainTop.topX, mainTop.topY - 0.04 * S, mainTop.topZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(moundMesh, { name: 'col_vent_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_vent_main_spire',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.mainBaseY + L.mainH * 0.5, 0],
        radius: L.rMainBot * 0.82,
        height: L.mainH,
        axis: 'y',
        layer: 'architecture'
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