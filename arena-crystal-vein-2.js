// Asset: arena_crystal_vein | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Arena Crystal Vein Diorama (Porous Basalt Geode + Faceted Spires + Arena Siphon Rig)
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'arena_crystal_vein',
    name: 'Arena Crystal Vein',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'arena_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['crystal', 'vein', 'arena', 'mineral', 'resource', 'rock', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'ember_ruby', 'arcane_amethyst', 'verdant_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        veinHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        spireDensity: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasArenaRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aether Arena Vein', values: { colorway: 'aether_cyan', accentColor: '', veinHeight: 1.0, spireDensity: 6, hasArenaRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Jade Outcrop', values: { colorway: 'verdant_jade', accentColor: '', veinHeight: 0.78, spireDensity: 4, hasArenaRig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ember Spire', values: { colorway: 'ember_ruby', accentColor: '', veinHeight: 1.28, spireDensity: 8, hasArenaRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arcane Surge', values: { colorway: 'arcane_amethyst', accentColor: '#FF3B6B', veinHeight: 1.05, spireDensity: 7, hasArenaRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Ruby Cluster', values: { colorway: 'ember_ruby', accentColor: '#FF9E2C', veinHeight: 1.15, spireDensity: 5, hasArenaRig: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arena_mana_pylon', 'arena_rune_obelisk', 'basalt_arena_pillar', 'crystal_harvester_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'ember_ruby', 'arcane_amethyst', 'verdant_jade'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const veinHeight = clamp(options.veinHeight, 0.78, 1.28, 1.0);
    const spireDensity = clampInt(options.spireDensity, 4, 8, 6);
    const hasArenaRig = options.hasArenaRig !== undefined ? Boolean(options.hasArenaRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, veinHeight, spireDensity, hasArenaRig, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_cyan: { stone: '#586270', plinth: '#727B88', crystal: '#1EB8E8', core: '#00E5FF', moss: '#4C9A4A', brass: '#D4A24C' },
        ember_ruby: { stone: '#5A5054', plinth: '#706568', crystal: '#D93B4E', core: '#FF9E2C', moss: '#6E8540', brass: '#D99B43' },
        arcane_amethyst: { stone: '#524E66', plinth: '#6B6880', crystal: '#8E4CE6', core: '#FF3B6B', moss: '#468C6E', brass: '#CFA45A' },
        verdant_jade: { stone: '#54635C', plinth: '#6F7E76', crystal: '#2EB872', core: '#5CFFB0', moss: '#56A846', brass: '#C99E4E' }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        veinHeight,
        spireDensity,
        hasArenaRig: hasArenaRig ? 1 : 0,
        rPlinth: 1.18 * S,
        plinthH: 0.22 * S,
        rBed: 0.96 * S,
        bedTopY: 0.26 * S,
        rOutcrop: 0.74 * S,
        rockCenterY: 0.56 * S,
        heroSpireH: 1.56 * veinHeight * S,
        heroSpireBaseY: 0.42 * S,
        heroTopY: (0.42 + 1.56 * veinHeight) * S,
        pylonX: 0.74 * S,
        pylonZ: 0.34 * S,
        pylonH: 0.96 * S,
        pylonTopY: (0.26 + 0.96) * S
    });

    const matStone = makeMat('mat_vein_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_vein_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_vein_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matIron = makeMat('mat_vein_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_vein_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_crystal_outer', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.10, hdrClearcoat: 0.85,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.06, nightEmissive: pal.crystal, nightEmissiveIntensity: 0.24
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.68, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_vein_stone) matByName.mat_vein_stone.color.set(p.stone);
        if (matByName.mat_vein_plinth) matByName.mat_vein_plinth.color.set(p.plinth);
        if (matByName.mat_vein_moss) matByName.mat_vein_moss.color.set(p.moss);
        if (matByName.mat_vein_brass) matByName.mat_vein_brass.color.set(p.brass);
        if (matByName.mat_crystal_outer) {
            matByName.mat_crystal_outer.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_outer, p.crystal, 0.06);
            setNightEmissive(matByName.mat_crystal_outer, p.crystal, 0.24);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.32);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.45);
        }
    });

    const buildCrystalGeo = (h, rBase, rMid, tipRatio = 0.24, sides = 6) => {
        const tipY = h * (1 - tipRatio);
        const pts = [
            [0, 0],
            [rBase, 0],
            [rMid, tipY * 0.44],
            [rMid * 0.92, tipY],
            [rMid * 0.22, h * 0.96],
            [0, h]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pts, sides)), 0.14, 0.25);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.97, 0],
        [L.rPlinth, L.plinthH * 0.20],
        [L.rPlinth, L.plinthH * 0.78],
        [L.rPlinth * 0.93, L.plinthH],
        [0, L.plinthH]
    ], 8)), 0.10, 0.30);
    const plinth = markNamedPart(makeMesh('vein_arena_plinth', plinthGeo, matPlinth));
    plinth.rotation.y = Math.PI / 8;
    animGroup.add(plinth);

    const bedGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rBed, L.plinthH - 0.015 * S],
        [L.rBed * 0.96, L.bedTopY],
        [0, L.bedTopY]
    ], 8)), 0.08, 0.30);
    const plinthBed = makeMesh('vein_plinth_bed', bedGeo, matStone);
    plinthBed.rotation.y = Math.PI / 8;
    animGroup.add(plinthBed);

    const rockPrims = [
        { op: 'add', pos: [0, L.rockCenterY, 0], r: [L.rOutcrop * 0.94, 0.38 * S, L.rOutcrop * 0.86] },
        { op: 'add', pos: [0.30 * S, L.rockCenterY + 0.08 * S, -0.18 * S], r: [0.44 * S, 0.36 * S, 0.40 * S] },
        { op: 'add', pos: [-0.34 * S, L.rockCenterY + 0.04 * S, 0.14 * S], r: [0.42 * S, 0.34 * S, 0.38 * S] },
        { op: 'add', pos: [0.04 * S, L.rockCenterY - 0.04 * S, 0.34 * S], r: [0.38 * S, 0.28 * S, 0.34 * S] },
        { op: 'add', pos: [-0.14 * S, L.rockCenterY + 0.14 * S, -0.32 * S], r: [0.40 * S, 0.42 * S, 0.36 * S] },
        { op: 'sub', pos: [0.02 * S, L.rockCenterY + 0.34 * S, 0.04 * S], r: [0.32 * S, 0.22 * S, 0.30 * S] }
    ];
    const rockCoreGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeImplicitBlob(rockPrims, { resolution: 16, blend: 0.20 * S, noiseAmp: 0.032 * S, noiseFreq: 2.8, seed: 23 })),
        0.10, 0.30
    );
    const rockCore = markNamedPart(makeMesh('vein_rock_core', rockCoreGeo, matStone));
    animGroup.add(rockCore);

    const flankSpecs = [
        ['vein_rock_flank_l', 0.56 * S, L.bedTopY + 0.16 * S, -0.32 * S, 0.30 * S, 1.15, 0.86, 1.05, 0.12],
        ['vein_rock_flank_r', -0.58 * S, L.bedTopY + 0.15 * S, 0.26 * S, 0.28 * S, 1.10, 0.82, 1.12, -0.18],
        ['vein_rock_rear', -0.18 * S, L.bedTopY + 0.20 * S, -0.58 * S, 0.32 * S, 1.22, 0.94, 0.95, 0.25]
    ];
    for (const [rName, rx, ry, rz, rRad, sx, sy, sz, yaw] of flankSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: Math.floor(Math.abs(rx * 97 + rz * 53)) + 7 })), 0.09, 0.30);
        const bMesh = makeMesh(rName, bGeo, matStone);
        bMesh.position.set(rx, ry, rz);
        bMesh.rotation.y = yaw;
        animGroup.add(bMesh);
    }

    const mainSpireGeo = buildCrystalGeo(L.heroSpireH, 0.24 * S, 0.30 * S, 0.24, 6);
    const mainSpire = markNamedPart(makeMesh('crystal_spire_main', mainSpireGeo, matCrystal));
    mainSpire.position.set(-0.04 * S, L.heroSpireBaseY, -0.02 * S);
    mainSpire.rotation.set(0.08, 0.28, -0.10);
    animGroup.add(mainSpire);

    const coreCapGeo = buildCrystalGeo(L.heroSpireH * 0.22, 0.12 * S, 0.15 * S, 0.45, 6);
    const coreCap = markNamedPart(makeMesh('crystal_heart_tip', coreCapGeo, matCore));
    coreCap.position.set(0, L.heroSpireH * 0.78, 0);
    mainSpire.add(coreCap);

    const spireLayout = [
        [0.35, 0.26, 0.72, 0.18, 0.22, 0.34, -0.22, 0.15],
        [1.18, 0.34, 0.62, 0.16, 0.20, 0.38, -0.32, 0.85],
        [2.05, 0.30, 0.68, 0.17, 0.21, -0.26, -0.36, 1.40],
        [2.95, 0.32, 0.58, 0.15, 0.19, -0.36, 0.14, 2.15],
        [3.88, 0.35, 0.66, 0.16, 0.21, -0.22, 0.36, 2.90],
        [4.75, 0.30, 0.56, 0.15, 0.18, 0.24, 0.32, 3.60],
        [5.48, 0.36, 0.52, 0.14, 0.17, 0.34, 0.18, 4.30],
        [0.78, 0.42, 0.48, 0.13, 0.16, 0.42, -0.28, 5.10]
    ];
    for (let i = 0; i < spireDensity; i++) {
        const [ang, dist, hFrac, rB, rM, tiltX, tiltZ, rotY] = spireLayout[i];
        const sH = L.heroSpireH * hFrac;
        const sGeo = buildCrystalGeo(sH, rB * S, rM * S, 0.26, 6);
        const sMesh = makeMesh(`crystal_spire_${i + 1}`, sGeo, matCrystal);
        sMesh.position.set(Math.cos(ang) * dist * S, L.heroSpireBaseY - 0.04 * S + (i % 2) * 0.04 * S, Math.sin(ang) * dist * S);
        sMesh.rotation.set(tiltX + (rand() - 0.5) * 0.04, rotY, tiltZ + (rand() - 0.5) * 0.04);
        animGroup.add(sMesh);
    }

    const shardAngles = [0.22, 1.72, 3.35, 4.92];
    for (let i = 0; i < shardAngles.length; i++) {
        const a = shardAngles[i];
        const shGeo = buildCrystalGeo((0.36 + (i % 2) * 0.10) * veinHeight * S, 0.08 * S, 0.10 * S, 0.30, 5);
        const shMesh = makeMesh(`crystal_shard_${i + 1}`, shGeo, i % 2 === 0 ? matCrystal : matCore);
        shMesh.position.set(Math.cos(a) * 0.58 * S, L.bedTopY - 0.02 * S, Math.sin(a) * 0.58 * S);
        shMesh.rotation.set(Math.sin(a) * 0.42, a, -Math.cos(a) * 0.42);
        animGroup.add(shMesh);
    }

    const seamPaths = [
        [[0.06 * S, L.rockCenterY + 0.16 * S, 0.18 * S], [0.18 * S, L.rockCenterY + 0.02 * S, 0.44 * S], [0.26 * S, L.bedTopY + 0.04 * S, 0.62 * S]],
        [[-0.14 * S, L.rockCenterY + 0.18 * S, 0.14 * S], [-0.36 * S, L.rockCenterY + 0.04 * S, 0.34 * S], [-0.48 * S, L.bedTopY + 0.04 * S, 0.48 * S]],
        [[0.02 * S, L.rockCenterY + 0.22 * S, -0.18 * S], [0.20 * S, L.rockCenterY + 0.08 * S, -0.42 * S], [0.30 * S, L.bedTopY + 0.05 * S, -0.58 * S]]
    ];
    for (let i = 0; i < seamPaths.length; i++) {
        const seamGeo = makeTaperedTube(seamPaths[i], [0.042 * S, 0.032 * S, 0.018 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const seamMesh = makeMesh(`crystal_ore_seam_${i + 1}`, seamGeo, matCore, false);
        animGroup.add(seamMesh);
    }

    const mossSpecs = [
        [0.52 * S, L.bedTopY + 0.04 * S, 0.48 * S, 0.16 * S, 1.35, 0.52, 1.15],
        [-0.56 * S, L.bedTopY + 0.04 * S, -0.44 * S, 0.18 * S, 1.25, 0.55, 1.20],
        [0.44 * S, L.bedTopY + 0.04 * S, -0.54 * S, 0.15 * S, 1.30, 0.48, 1.10],
        [-0.36 * S, L.bedTopY + 0.04 * S, 0.56 * S, 0.14 * S, 1.20, 0.50, 1.15]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, rM, sx, sy, sz] = mossSpecs[i];
        const mGeo = makeSmoothBlob(rM, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 7 });
        const mMesh = makeMesh(`arena_moss_tuft_${i + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        animGroup.add(mMesh);
    }

    const pebbleSpecs = [
        [0.72 * S, L.bedTopY + 0.03 * S, -0.14 * S, 0.08 * S],
        [-0.68 * S, L.bedTopY + 0.03 * S, -0.12 * S, 0.09 * S],
        [0.14 * S, L.bedTopY + 0.03 * S, -0.76 * S, 0.075 * S]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, py, pz, rP] = pebbleSpecs[i];
        const pGeo = makeFaceted(makeSmoothBlob(rP, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 73 + i }));
        const pMesh = makeMesh(`arena_pebble_${i + 1}`, pGeo, matPlinth);
        pMesh.position.set(px, py, pz);
        animGroup.add(pMesh);
    }

    if (hasArenaRig) {
        const clampAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.20 * S, 0.18 * S, 0.03 * S, 2, 2.4));
        const rivetGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 8);
        for (let i = 0; i < clampAngles.length; i++) {
            const a = clampAngles[i];
            const rC = L.rBed * 0.84;
            const cx = Math.cos(a) * rC;
            const cz = Math.sin(a) * rC;
            const clampMesh = makeMesh(`arena_clamp_${i + 1}`, clampGeo, matIron);
            clampMesh.position.set(cx, L.bedTopY + 0.08 * S, cz);
            clampMesh.rotation.y = -a + Math.PI * 0.5;
            animGroup.add(clampMesh);

            const riv = makeMesh(`arena_clamp_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(cx, L.bedTopY + 0.175 * S, cz);
            animGroup.add(riv);

            makeStrutBetween(
                `arena_clamp_strut_${i + 1}`,
                [cx, L.bedTopY + 0.12 * S, cz],
                [Math.cos(a) * L.rOutcrop * 0.62, L.rockCenterY + 0.06 * S, Math.sin(a) * L.rOutcrop * 0.62],
                0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
            );
        }
        clampGeo.dispose();
        rivetGeo.dispose();

        const pylonBase = markNamedPart(makeMesh('arena_siphon_base', makeRoundedBox(0.30 * S, 0.18 * S, 0.30 * S, 0.035 * S, 2, 2.4, 0.86), matIron));
        pylonBase.position.set(L.pylonX, L.bedTopY + 0.08 * S, L.pylonZ);
        animGroup.add(pylonBase);

        const pylonMast = makeMesh('arena_siphon_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pylonH * 0.72, 0.14 * S, 0.025 * S, 2, 2.4, 0.82)), matIron);
        pylonMast.position.set(L.pylonX, L.bedTopY + 0.14 * S + L.pylonH * 0.36, L.pylonZ);
        animGroup.add(pylonMast);

        const pylonCollar = makeMesh('arena_siphon_collar', makeRoundedBox(0.22 * S, 0.10 * S, 0.22 * S, 0.025 * S, 2, 2.4), matBrass);
        pylonCollar.position.set(L.pylonX, L.bedTopY + L.pylonH * 0.78, L.pylonZ);
        animGroup.add(pylonCollar);

        const lensGeo = buildCrystalGeo(0.24 * S, 0.065 * S, 0.085 * S, 0.36, 6);
        const pylonLens = markNamedPart(makeMesh('arena_siphon_lens', lensGeo, matCore));
        pylonLens.position.set(L.pylonX, L.bedTopY + L.pylonH * 0.81, L.pylonZ);
        animGroup.add(pylonLens);

        const conduitGeo = makeTaperedTube([
            [L.pylonX - 0.06 * S, L.bedTopY + L.pylonH * 0.62, L.pylonZ - 0.04 * S],
            [L.pylonX * 0.64, L.bedTopY + L.pylonH * 0.56, L.pylonZ * 0.58],
            [0.24 * S, L.rockCenterY + 0.12 * S, 0.10 * S]
        ], [0.028 * S, 0.026 * S, 0.028 * S], 12, 8);
        const conduit = makeMesh('arena_siphon_conduit', conduitGeo, matBrass);
        animGroup.add(conduit);

        const wardPost = markNamedPart(makeMesh('arena_ward_post', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.54 * S, 0.16 * S, 0.03 * S, 2, 2.4, 0.84)), matPlinth));
        wardPost.position.set(-0.68 * S, L.bedTopY + 0.25 * S, -0.46 * S);
        wardPost.rotation.set(0.06, 0.45, -0.08);
        animGroup.add(wardPost);

        const wardCap = makeMesh('arena_ward_cap', makeRoundedBox(0.22 * S, 0.08 * S, 0.20 * S, 0.02 * S, 2, 2.4), matBrass);
        wardCap.position.set(-0.68 * S, L.bedTopY + 0.51 * S, -0.46 * S);
        wardCap.rotation.set(0.06, 0.45, -0.08);
        animGroup.add(wardCap);

        const plaqueMesh = markNamedPart(makeMesh('arena_rune_plaque', makeRecessedPanel(0.46 * S, 0.32 * S, 0.14 * S, 0.045 * S, 0.05 * S, 0.014 * S), matIron));
        plaqueMesh.position.set(0, L.bedTopY + 0.14 * S, L.rBed * 0.86);
        animGroup.add(plaqueMesh);

        const glyphMat = makeCanvasDecal('mat_arena_glyph_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#222831', primaryColor: pal.brass, accentColor: coreHex });
            ctx2d.strokeStyle = coreHex;
            ctx2d.lineWidth = Math.max(4, w * 0.022);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.16);
            ctx2d.lineTo(w * 0.64, h * 0.42);
            ctx2d.lineTo(w * 0.5, h * 0.68);
            ctx2d.lineTo(w * 0.36, h * 0.42);
            ctx2d.closePath();
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('VEIN-01', w * 0.5, h * 0.84, w * 0.76);
        }, { width: 512, height: 512, roughness: 0.32, metalness: 0.22, nightEmissive: coreHex, nightEmissiveIntensity: 0.45 });
        mountSurfaceDecal('arena_glyph_decal', plaqueMesh, glyphMat, [0.33 * S, 0.21 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.96], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [-0.04 * S, L.heroTopY + 0.04 * S, -0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', animGroup, hasArenaRig ? [L.pylonX, L.pylonTopY + 0.06 * S, L.pylonZ] : [0, L.rockCenterY + 0.42 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinth, { name: 'col_vein_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([rockCore, mainSpire], { name: 'col_vein_outcrop', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}