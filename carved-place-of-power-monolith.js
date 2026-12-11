// Asset: carved_place_of_power_monolith | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Sculpted Nordic Place of Power standing stone with carved aperture, levitating arcane core, recessed rune tablets, and stepped dais.

export const meta = {
    id: 'carved_place_of_power_monolith',
    name: 'Carved Place of Power Monolith',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['place_of_power', 'night_glow', 'equippable_sockets', 'rotating_core'],
    sceneTags: ['monolith', 'place_of_power', 'runestone', 'shrine', 'nordic', 'fantasy', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_basalt', options: ['nordic_basalt', 'mossy_granite', 'obsidian_leyline'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monolithHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.2, step: 0.4 },
        hasCairnAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Basalt Shrine', values: { colorway: 'nordic_basalt', accentColor: '', monolithHeight: 3.4, hasCairnAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wayfarer Standing Stone', values: { colorway: 'mossy_granite', accentColor: '', monolithHeight: 2.6, hasCairnAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Leyline Obelisk', values: { colorway: 'obsidian_leyline', accentColor: '', monolithHeight: 4.2, hasCairnAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Night Monolith', values: { colorway: 'nordic_basalt', accentColor: '#00E5FF', monolithHeight: 3.8, hasCairnAndBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Bare Menhir', values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', monolithHeight: 3.0, hasCairnAndBraziers: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['nordic_rune_cairn', 'ancient_standing_stone_arch', 'wayfarer_stone_brazier', 'mossy_leyline_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_basalt', 'mossy_granite', 'obsidian_leyline'], 'nordic_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monolithHeight = clamp(options.monolithHeight, 2.6, 4.2, 3.4);
    const hasCairnAndBraziers = options.hasCairnAndBraziers !== undefined ? Boolean(options.hasCairnAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, monolithHeight, hasCairnAndBraziers, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nordic_basalt: {
            stone: '#6B737E',
            stoneDark: '#474E58',
            moss: '#4D8E46',
            bronze: '#C99646',
            iron: '#363C45',
            crystal: '#7CE4FF',
            glow: '#00E5FF',
            ember: '#FF8A2B'
        },
        mossy_granite: {
            stone: '#848B8E',
            stoneDark: '#5B6266',
            moss: '#5CA648',
            bronze: '#B88940',
            iron: '#3E434A',
            crystal: '#8AF5C8',
            glow: '#38E8A8',
            ember: '#FF9E2C'
        },
        obsidian_leyline: {
            stone: '#3D414D',
            stoneDark: '#272A33',
            moss: '#3A6B5C',
            bronze: '#D4A24C',
            iron: '#2C3038',
            crystal: '#E88CFF',
            glow: '#D946FF',
            ember: '#FF5E7E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH1 = 0.22 * S;
    const plinthH2 = 0.16 * S;
    const plinthTopY = plinthH1 + plinthH2;
    const mH = monolithHeight * S;
    const mBaseY = plinthTopY - 0.06 * S;
    const apertureRelY = mH * 0.67;

    const L = strictLayout({
        S,
        rPlinthOuter: 1.62 * S,
        rPlinthInner: 1.16 * S,
        plinthH1,
        plinthH2,
        plinthTopY,
        monolithH: mH,
        monolithD: 0.62 * S,
        monolithBaseY: mBaseY,
        monolithTopY: mBaseY + mH,
        apertureRelY,
        apertureHalfW: 0.21 * S,
        apertureHalfH: Math.min(0.36 * S, mH * 0.125),
        tabletH: Math.min(0.96 * S, mH * 0.27),
        tabletY: mBaseY + mH * 0.33,
        rCrystal: 0.11 * S,
        crystalH: Math.min(0.24 * S, mH * 0.075),
        rBrazier: 0.22 * S,
        hasCairnAndBraziers
    });

    const matStone = makeMat('mat_monolith_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_monolith_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_monolith_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.90, metalness: 0.01
    });
    const matBronze = makeMat('mat_monolith_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_monolith_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matCrystal = makeMat('mat_monolith_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_monolith_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_monolith_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.22, metalness: 0.04,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.35
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.76, 1.16] });

    const matRuneDecal = makeCanvasDecal('mat_monolith_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 16;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';

        const cx = w * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, 78);
        ctx2d.lineTo(cx, h - 78);
        ctx2d.moveTo(cx - 88, 170);
        ctx2d.lineTo(cx, 96);
        ctx2d.lineTo(cx + 88, 170);
        ctx2d.moveTo(cx - 72, 260);
        ctx2d.lineTo(cx, 198);
        ctx2d.lineTo(cx + 72, 260);
        ctx2d.lineTo(cx, 322);
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.moveTo(cx - 84, 378);
        ctx2d.lineTo(cx, 330);
        ctx2d.lineTo(cx + 84, 378);
        ctx2d.stroke();

        ctx2d.fillStyle = glowHex;
        for (const [dx, dy] of [[-110, 120], [110, 120], [-110, 392], [110, 392]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx + dx, dy, 12, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.52, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monolith_stone) matByName.mat_monolith_stone.color.set(p.stone);
        if (matByName.mat_monolith_stone_dark) matByName.mat_monolith_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_monolith_moss) matByName.mat_monolith_moss.color.set(p.moss);
        if (matByName.mat_monolith_bronze) matByName.mat_monolith_bronze.color.set(p.bronze);
        if (matByName.mat_monolith_iron) matByName.mat_monolith_iron.color.set(p.iron);
        if (matByName.mat_monolith_crystal) matByName.mat_monolith_crystal.color.set(p.crystal);
        if (matByName.mat_monolith_glow) {
            matByName.mat_monolith_glow.color.set(g);
            setDayEmissive(matByName.mat_monolith_glow, g, 0.36);
            setNightEmissive(matByName.mat_monolith_glow, g, 1.55);
        }
        if (matByName.mat_monolith_ember) {
            matByName.mat_monolith_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_monolith_ember, p.ember, 0.28);
            setNightEmissive(matByName.mat_monolith_ember, p.ember, 1.35);
        }
        if (matByName.mat_monolith_rune_decal) {
            setDayEmissive(matByName.mat_monolith_rune_decal, g, 0.24);
            setNightEmissive(matByName.mat_monolith_rune_decal, g, 0.95);
        }
    });

    // 1. Stepped Octagonal Sanctuary Plinth (Watertight Lathe Profiles, y >= 0)
    const plinthOuterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthOuter, 0],
        [L.rPlinthOuter, L.plinthH1 - 0.05 * S],
        [L.rPlinthOuter - 0.06 * S, L.plinthH1],
        [0, L.plinthH1]
    ], 8)));
    const plinthOuter = markNamedPart(makeMesh('dais_plinth_outer', plinthOuterGeo, matStoneDark));
    plinthOuter.rotation.y = Math.PI / 8;
    animGroup.add(plinthOuter);

    const plinthInnerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH1 - 0.02 * S],
        [L.rPlinthInner, L.plinthH1 - 0.02 * S],
        [L.rPlinthInner, L.plinthTopY - 0.04 * S],
        [L.rPlinthInner - 0.05 * S, L.plinthTopY],
        [0, L.plinthTopY]
    ], 8)));
    const plinthInner = markNamedPart(makeMesh('dais_plinth_inner', plinthInnerGeo, matStone));
    plinthInner.rotation.y = Math.PI / 8;
    animGroup.add(plinthInner);

    // Glowing Leyline Energy Ring Inlaid on Sanctuary Dais
    const leyPts = [];
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        leyPts.push([Math.cos(ang) * 0.92 * S, L.plinthTopY + 0.012 * S, Math.sin(ang) * 0.92 * S]);
    }
    const leyRing = markNamedPart(makeMesh('dais_leyline_ring', makeTaperedTube(leyPts, 0.022 * S, 24, 8, { closed: true }), matGlow, false));
    animGroup.add(leyRing);

    // 2. Hero Carved Monolith with Central Power Aperture
    const monolithPts = [
        [-0.68 * S, 0],
        [0.68 * S, 0],
        [0.62 * S, L.monolithH * 0.48],
        [0.48 * S, L.monolithH * 0.78],
        [0.24 * S, L.monolithH * 0.93],
        [-0.06 * S, L.monolithH],
        [-0.38 * S, L.monolithH * 0.87],
        [-0.58 * S, L.monolithH * 0.54]
    ];
    const apY = L.apertureRelY;
    const apW = L.apertureHalfW;
    const apH = L.apertureHalfH;
    const apertureHole = [
        [0, apY + apH],
        [-apW, apY + apH * 0.22],
        [-apW * 0.76, apY - apH * 0.38],
        [0, apY - apH],
        [apW * 0.76, apY - apH * 0.38],
        [apW, apY + apH * 0.22]
    ];
    const monolithGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(monolithPts, L.monolithD, 0.048 * S, {
        axis: 'z', cornerRadius: 0.055 * S, bevelSegments: 2, holes: [apertureHole]
    }));
    const monolithBody = markNamedPart(makeMesh('monolith_body', monolithGeo, matStone));
    monolithBody.position.set(0, L.monolithBaseY, 0);
    animGroup.add(monolithBody);

    // Base Stone Pedestal Collar & Corner Quoins
    const collarMesh = markNamedPart(makeMesh('monolith_base_collar', bakeConvexEdgeHighlight(
        makeRoundedBox(1.56 * S, 0.32 * S, L.monolithD + 0.34 * S, 0.05 * S, 2, 2.4, 0.90)
    ), matStoneDark));
    collarMesh.position.set(0, L.plinthTopY + 0.14 * S, 0);
    animGroup.add(collarMesh);

    // Bronze Aperture Frame Bezel (Front & Back Accents)
    const bezelGeo = makeRoundedBox(0.11 * S, 0.11 * S, L.monolithD + 0.06 * S, 0.02 * S, 1, 2.5);
    for (const [idx, bx, by] of [
        [1, 0, L.monolithBaseY + apY + apH + 0.055 * S],
        [2, 0, L.monolithBaseY + apY - apH - 0.055 * S],
        [3, apW + 0.06 * S, L.monolithBaseY + apY + apH * 0.12],
        [4, -(apW + 0.06 * S), L.monolithBaseY + apY + apH * 0.12]
    ]) {
        const bKey = makeMesh(`aperture_keystone_${idx}`, bezelGeo, matBronze);
        bKey.position.set(bx, by, 0);
        bKey.rotation.z = idx <= 2 ? Math.PI * 0.25 : 0;
        animGroup.add(bKey);
    }
    bezelGeo.dispose();

    // 3. Levitating Arcane Core Assembly (Standard core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.monolithBaseY + L.apertureRelY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.7 }
    }));

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, -L.crystalH],
        [L.rCrystal, 0],
        [0, L.crystalH]
    ], 6));
    const coreCrystal = markNamedPart(makeMesh('power_core_crystal', crystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const crystalShellGeo = makeFaceted(makeLatheProfile([
        [0, -L.crystalH * 1.18],
        [L.rCrystal * 1.24, 0],
        [0, L.crystalH * 1.18]
    ], 6));
    const coreShell = makeMesh('power_core_shell', crystalShellGeo, matCrystal, false);
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);

    const gimbalPts = [];
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        gimbalPts.push([Math.cos(ang) * (L.rCrystal * 1.62), Math.sin(ang) * (L.rCrystal * 1.62), 0]);
    }
    const gimbalRing = markNamedPart(makeMesh('power_core_gimbal', makeTaperedTube(gimbalPts, 0.016 * S, 20, 8, { closed: true }), matBronze));
    gimbalRing.userData.allowFloat = true;
    corePivot.add(gimbalRing);

    // 4. Recessed Front & Back Rune Tablets + 512px Runic Decals
    const tabletGeo = makeRecessedPanel(0.76 * S, L.tabletH, 0.12 * S, 0.075 * S, 0.055 * S, 0.018 * S);
    const tabletFront = markNamedPart(makeMesh('rune_tablet_front', tabletGeo, matStoneDark));
    tabletFront.position.set(0, L.tabletY, L.monolithD * 0.5 + 0.032 * S);
    animGroup.add(tabletFront);

    const tabletBack = markNamedPart(makeMesh('rune_tablet_back', tabletGeo, matStoneDark));
    tabletBack.position.set(0, L.tabletY, -(L.monolithD * 0.5 + 0.032 * S));
    tabletBack.rotation.y = Math.PI;
    animGroup.add(tabletBack);
    tabletGeo.dispose();

    mountSurfaceDecal('rune_decal_front', tabletFront, matRuneDecal, [0.56 * S, L.tabletH * 0.78], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('rune_decal_back', tabletBack, matRuneDecal, [0.56 * S, L.tabletH * 0.78], {
        face: '-z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Forged Bronze Binding Bands & Chunky Corner Rivets
    const bandSpecs = [
        { name: 'bronze_band_low', y: L.monolithBaseY + L.monolithH * 0.16, w: 1.38 * S, d: L.monolithD + 0.09 * S },
        { name: 'bronze_band_mid', y: L.monolithBaseY + L.monolithH * 0.50, w: 1.24 * S, d: L.monolithD + 0.09 * S }
    ];
    const rivetGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.03 });
    for (const bs of bandSpecs) {
        const band = markNamedPart(makeMesh(bs.name, bakeConvexEdgeHighlight(
            makeRoundedBox(bs.w, 0.10 * S, bs.d, 0.022 * S, 2, 2.5)
        ), matBronze));
        band.position.set(0, bs.y, 0);
        animGroup.add(band);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`${bs.name}_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                riv.position.set(sx * (bs.w * 0.45), bs.y, sz * (bs.d * 0.5 + 0.006 * S));
                animGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    // 6. Hero Asymmetric Accents: Leaning Companion Shard (Left) & Talisman Lantern (Right)
    const shardPts = [[-0.22 * S, 0], [0.24 * S, 0], [0.16 * S, 1.02 * S], [-0.04 * S, 1.24 * S], [-0.20 * S, 0.88 * S]];
    const shardMesh = markNamedPart(makeMesh('leaning_rune_shard', bakeConvexEdgeHighlight(
        makeBeveledExtrude(shardPts, 0.28 * S, 0.032 * S, { axis: 'z', cornerRadius: 0.035 * S, bevelSegments: 2 })
    ), matStone));
    shardMesh.position.set(0.82 * S, L.plinthTopY - 0.05 * S, -0.08 * S);
    shardMesh.rotation.set(0.04, 0.26, -0.18);
    animGroup.add(shardMesh);

    const shardBand = makeMesh('leaning_shard_band', makeRoundedBox(0.50 * S, 0.075 * S, 0.34 * S, 0.018 * S, 1, 2.5), matBronze);
    shardBand.position.set(0.86 * S, L.plinthTopY + 0.28 * S, -0.08 * S);
    shardBand.rotation.set(0.04, 0.26, -0.18);
    animGroup.add(shardBand);

    const lanternY = L.monolithBaseY + L.monolithH * 0.72;
    const lanternX = -0.88 * S;
    makeStrutBetween('lantern_arm_top', [-0.42 * S, lanternY + 0.14 * S, 0], [lanternX - 0.06 * S, lanternY + 0.14 * S, 0], 0.028 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('lantern_arm_brace', [-0.46 * S, lanternY - 0.14 * S, 0], [lanternX + 0.12 * S, lanternY + 0.14 * S, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('lantern_chain', [lanternX, lanternY + 0.14 * S, 0], [lanternX, lanternY - 0.08 * S, 0], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const lanternCap = makeMesh('talisman_lantern_cap', makeFaceted(makeLatheProfile([
        [0, 0.10 * S], [0.14 * S, 0.02 * S], [0.14 * S, 0], [0, 0]
    ], 6)), matBronze);
    lanternCap.position.set(lanternX, lanternY - 0.16 * S, 0);
    animGroup.add(lanternCap);

    const lanternGlass = makeMesh('talisman_lantern_glass', makeFaceted(makeLatheProfile([
        [0, -0.22 * S], [0.10 * S, -0.22 * S], [0.11 * S, 0], [0, 0]
    ], 6)), matCrystal, false);
    lanternGlass.position.set(lanternX, lanternY - 0.15 * S, 0);
    animGroup.add(lanternGlass);

    const lanternCore = markNamedPart(makeMesh('talisman_lantern_core', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }), matGlow, false));
    lanternCore.position.set(lanternX, lanternY - 0.26 * S, 0);
    animGroup.add(lanternCore);

    const lanternBase = makeMesh('talisman_lantern_base', makeFaceted(makeLatheProfile([
        [0, -0.08 * S], [0.13 * S, 0], [0, 0]
    ], 6)), matBronze);
    lanternBase.position.set(lanternX, lanternY - 0.36 * S, 0);
    animGroup.add(lanternBase);

    // 7. Grounded Moss Pads & Base Leyline Crystals (Clamped inside Plinth)
    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15 });
    for (const [mi, mx, my, mz, ry] of [
        [1, 0.88 * S, L.plinthTopY + 0.02 * S, 0.42 * S, 0.4],
        [2, -0.84 * S, L.plinthTopY + 0.02 * S, -0.46 * S, 1.8],
        [3, 0.24 * S, L.plinthH1 + 0.02 * S, -1.24 * S, 2.7],
        [4, -1.18 * S, L.plinthH1 + 0.02 * S, 0.36 * S, 0.9]
    ]) {
        const moss = makeMesh(`dais_moss_pad_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = ry;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const sproutGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.052 * S, 0.24 * S], [0, 0.34 * S]
    ], 5));
    for (const [ci, cx, cz, rx, rz, sc] of [
        [1, -0.76 * S, 0.36 * S, 0.16, 0.22, 1.0],
        [2, -0.68 * S, 0.48 * S, 0.24, 0.08, 0.72],
        [3, 0.66 * S, -0.44 * S, -0.18, -0.20, 0.88]
    ]) {
        const cr = makeMesh(`ley_crystal_sprout_${ci}`, sproutGeo, matGlow, false);
        cr.position.set(cx, L.plinthTopY - 0.02 * S, cz);
        cr.rotation.set(rx, ci * 1.1, rz);
        cr.scale.setScalar(sc);
        animGroup.add(cr);
    }
    sproutGeo.dispose();

    // 8. Optional Structure Toggle: Twin Offering Braziers, Rear Rune Cairn & Front Approach Slab
    if (L.hasCairnAndBraziers) {
        const brazierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.92, 0],
            [L.rBrazier * 0.68, 0.10 * S],
            [L.rBrazier * 0.48, 0.28 * S],
            [L.rBrazier * 1.05, 0.42 * S],
            [L.rBrazier * 1.08, 0.50 * S],
            [L.rBrazier * 0.86, 0.50 * S],
            [L.rBrazier * 0.78, 0.40 * S],
            [0, 0.40 * S]
        ], 8)));
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.68, { wSeg: 10, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 });

        for (const [side, bx, bz] of [['l', 0.96 * S, 0.88 * S], ['r', -0.96 * S, 0.88 * S]]) {
            const brazier = markNamedPart(makeMesh(`offering_brazier_${side}`, brazierGeo, matBronze));
            brazier.position.set(bx, L.plinthH1 - 0.02 * S, bz);
            animGroup.add(brazier);

            const ember = makeMesh(`brazier_embers_${side}`, emberGeo, matEmber, false);
            ember.position.set(bx, L.plinthH1 + 0.40 * S, bz);
            animGroup.add(ember);
        }
        brazierGeo.dispose();
        emberGeo.dispose();

        // Rear-Left Stacked Rune Cairn (Clamped inside Plinth Outer Deck)
        const cairnX = 0.86 * S;
        const cairnZ = -0.96 * S;
        let cy = L.plinthH1 - 0.02 * S;
        for (const [ki, kw, kh, kd] of [
            [1, 0.42 * S, 0.18 * S, 0.36 * S],
            [2, 0.31 * S, 0.15 * S, 0.27 * S],
            [3, 0.20 * S, 0.13 * S, 0.18 * S]
        ]) {
            const st = makeMesh(`rear_cairn_stone_${ki}`, bakeConvexEdgeHighlight(
                makeRoundedBox(kw, kh, kd, 0.035 * S, 2, 2.35)
            ), ki === 2 ? matStoneDark : matStone);
            st.position.set(cairnX + (rand() - 0.5) * 0.03 * S, cy + kh * 0.5, cairnZ + (rand() - 0.5) * 0.03 * S);
            st.rotation.set((rand() - 0.5) * 0.06, ki * 0.55, (rand() - 0.5) * 0.06);
            animGroup.add(st);
            cy += kh - 0.015 * S;
        }

        // Front Approach Stepping Stone Bridged to Outer Plinth
        const stepSlab = markNamedPart(makeMesh('front_approach_step', bakeConvexEdgeHighlight(
            makeRoundedBox(1.06 * S, 0.14 * S, 0.52 * S, 0.04 * S, 2, 2.4)
        ), matStone));
        stepSlab.position.set(0, 0.07 * S, L.rPlinthOuter + 0.06 * S);
        animGroup.add(stepSlab);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.rPlinthOuter + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.monolithTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthOuter, plinthInner], { name: 'col_monolith_dais', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([monolithBody, collarMesh], { name: 'col_monolith_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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