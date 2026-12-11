// Asset: modular_snow_fort_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (locked 2.000m grid, static_diorama) | Vinyl-Chibi Snow Fort Wall

export const meta = {
    id: 'modular_snow_fort_wall',
    name: 'Modular Snow Fort Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'winter_fortification'],
    sceneTags: ['snow', 'fort', 'wall', 'winter', 'modular', 'arctic', 'battlement'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_frost', options: ['alpine_frost', 'aurora_glacier', 'cozy_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.0, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'timber_palisade', 'ice_spires'] },
        hasSnowballRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Alpine Crenellated Wall',
            values: { colorway: 'alpine_frost', accentColor: '', wallHeight: 2.6, topTrimStyle: 'crenellated', hasSnowballRack: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Snow Wall',
            values: { colorway: 'alpine_frost', accentColor: '', wallHeight: 2.0, topTrimStyle: 'crenellated', hasSnowballRack: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Timber Palisade Fort',
            values: { colorway: 'cozy_hearth', accentColor: '', wallHeight: 3.0, topTrimStyle: 'timber_palisade', hasSnowballRack: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Ice Spire Night',
            values: { colorway: 'aurora_glacier', accentColor: '#00E5FF', wallHeight: 2.6, topTrimStyle: 'ice_spires', hasSnowballRack: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Hearth Palisade Mid',
            values: { colorway: 'cozy_hearth', accentColor: '#FF9E2C', wallHeight: 2.4, topTrimStyle: 'timber_palisade', hasSnowballRack: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_snow_fort_gate',
        'modular_snow_fort_corner_tower',
        'snowball_catapult_launcher',
        'winter_camp_brazier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_frost', 'aurora_glacier', 'cozy_hearth'], 'alpine_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.0, 3.0, 2.6);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'timber_palisade', 'ice_spires'], 'crenellated');
    const hasSnowballRack = options.hasSnowballRack !== undefined ? Boolean(options.hasSnowballRack) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSnowballRack, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        alpine_frost: {
            snow: '#EEF5FB',
            snowPack: '#D4E4F2',
            ice: '#8FD3F4',
            wood: '#8C5E35',
            woodDark: '#5E3D22',
            iron: '#3A414A',
            glow: '#FF9E2C',
            banner: '#2F6FD6'
        },
        aurora_glacier: {
            snow: '#E6F2FA',
            snowPack: '#BED8EC',
            ice: '#6EE2F5',
            wood: '#6B5B6E',
            woodDark: '#473B4A',
            iron: '#323A46',
            glow: '#00E5FF',
            banner: '#00B8D4'
        },
        cozy_hearth: {
            snow: '#F6F3EC',
            snowPack: '#DCE5EE',
            ice: '#9AD4EA',
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            iron: '#433D39',
            glow: '#FF9E2C',
            banner: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.42,
        copingH: 0.22,
        bodyH: wallHeight - 0.64,
        winW: 0.54,
        winH: 0.48,
        winD: 0.12,
        winY: Math.min(wallHeight - 0.72, Math.max(1.18, wallHeight * 0.56)),
        shelfY: 0.94,
        shelfW: 0.86,
        shelfD: 0.28,
        rSnowball: 0.072,
        rStake: 0.068,
        rLantern: 0.065,
        smooth: Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.4))
    });

    const matSnow = makeMat('mat_snow_main', 'stone_mineral', {
        color: pal.snow,
        roughness: 0.88,
        metalness: 0.01,
        aoMode: 'cool',
        aoYRange: [0, L.wallH]
    });
    const matSnowPack = makeMat('mat_snow_pack', 'secondary_trim', {
        color: pal.snowPack,
        roughness: 0.84,
        metalness: 0.02,
        aoMode: 'cool',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_fort_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_fort_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.72,
        metalness: 0.04,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_fort_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_fort_ice', 'glass_clear', {
        color: pal.ice,
        roughness: 0.14,
        metalness: 0.12,
        transparent: true,
        opacity: 0.74,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fort_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.banner;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.stroke();

        const cx = w * 0.5;
        const cy = h * 0.46;
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const x2 = cx + Math.cos(a) * 58;
            const y2 = cy + Math.sin(a) * 58;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const bx = cx + Math.cos(a) * 36;
            const by = cy + Math.sin(a) * 36;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * 18, by + Math.sin(ba) * 18);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FORT', cx, h * 0.82, w - 48);
    }, {
        width: 256,
        height: 256,
        roughness: 0.52,
        metalness: 0.04,
        alphaTest: 0.25,
        transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_main) matByName.mat_snow_main.color.set(p.snow);
        if (matByName.mat_snow_pack) matByName.mat_snow_pack.color.set(p.snowPack);
        if (matByName.mat_fort_wood) matByName.mat_fort_wood.color.set(p.wood);
        if (matByName.mat_fort_wood_dark) matByName.mat_fort_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fort_iron) matByName.mat_fort_iron.color.set(p.iron);
        if (matByName.mat_fort_ice) matByName.mat_fort_ice.color.set(p.ice);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.32);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Locked 3-Tier Snow Wall (Flat X mating faces, zero overlap in Y)
    const plinth = markNamedPart(makeMesh(
        'wall_snow_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matSnowPack
    ));
    plinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinth);

    const core = markNamedPart(makeMesh(
        'wall_snow_core',
        makeRoundedBox(L.wallW, L.bodyH, L.wallD, 0.018, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matSnow
    ));
    core.position.set(0, L.dadoH + L.bodyH * 0.5, 0);
    animGroup.add(core);

    const coping = markNamedPart(makeMesh(
        'wall_snow_coping',
        makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.05, 0.024, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matSnow
    ));
    coping.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(coping);

    // 2. Sculpted Packed Snow Bricks (Front +Z and Back -Z, strictly inset |x| <= 0.94)
    const brickSpecs = [
        { x: -0.68, y: 0.72, z: L.wallD * 0.5, w: 0.44, h: 0.24, d: 0.052, mat: matSnowPack },
        { x: 0.06, y: 0.74, z: L.wallD * 0.5, w: 0.50, h: 0.23, d: 0.048, mat: matSnow },
        { x: 0.68, y: 0.70, z: L.wallD * 0.5, w: 0.42, h: 0.24, d: 0.054, mat: matSnowPack },
        { x: -0.64, y: 1.38, z: L.wallD * 0.5, w: 0.46, h: 0.25, d: 0.046, mat: matSnow },
        { x: 0.66, y: 1.44, z: L.wallD * 0.5, w: 0.44, h: 0.24, d: 0.050, mat: matSnowPack },
        { x: -0.52, y: Math.min(L.wallH - 0.42, 1.92), z: L.wallD * 0.5, w: 0.52, h: 0.22, d: 0.048, mat: matSnowPack },
        { x: -0.66, y: 0.76, z: -L.wallD * 0.5, w: 0.44, h: 0.24, d: 0.046, mat: matSnowPack },
        { x: 0.66, y: 0.74, z: -L.wallD * 0.5, w: 0.46, h: 0.24, d: 0.048, mat: matSnowPack },
        { x: -0.62, y: 1.56, z: -L.wallD * 0.5, w: 0.42, h: 0.22, d: 0.044, mat: matSnow },
        { x: 0.60, y: 1.52, z: -L.wallD * 0.5, w: 0.46, h: 0.22, d: 0.046, mat: matSnow }
    ];
    for (let i = 0; i < brickSpecs.length; i++) {
        const b = brickSpecs[i];
        const bGeo = makeRoundedBox(b.w, b.h, b.d, 0.016, 2, L.smooth);
        const bm = makeMesh(`snow_brick_${i + 1}`, bGeo, b.mat);
        bm.position.set(b.x, b.y, b.z);
        bm.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.05);
        animGroup.add(bm);
        bGeo.dispose();
    }

    // Soft sculpted snowdrift mounds at wall footing (strictly inboard)
    const driftSpecs = [
        { x: -0.58, z: L.wallD * 0.5 + 0.08, sx: 0.34, sy: 0.14, sz: 0.16 },
        { x: 0.52, z: L.wallD * 0.5 + 0.07, sx: 0.38, sy: 0.12, sz: 0.15 },
        { x: 0.0, z: -(L.wallD * 0.5 + 0.07), sx: 0.44, sy: 0.11, sz: 0.14 }
    ];
    for (let i = 0; i < driftSpecs.length; i++) {
        const dr = driftSpecs[i];
        const dGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: dr.sx, scaleY: dr.sy, scaleZ: dr.sz, seed: 31 + i * 7 });
        const dm = makeMesh(`snow_drift_${i + 1}`, dGeo, matSnow);
        dm.position.set(dr.x, dr.sy * 0.68, dr.z);
        animGroup.add(dm);
        dGeo.dispose();
    }

    // 3. Recessed Ice-Pane Lookout Embrasure (Proud of wall outer face, zero Z-fighting)
    const winZ = L.wallD * 0.5 + 0.045;
    const lookoutFrame = markNamedPart(makeMesh(
        'lookout_frame',
        makeRecessedPanel(L.winW, L.winH, L.winD, 0.058, 0.075, 0.012, { upAxis: '+z' }),
        matWood
    ));
    lookoutFrame.position.set(0, L.winY, winZ);
    animGroup.add(lookoutFrame);

    const lookoutIce = markNamedPart(makeMesh(
        'lookout_ice_pane',
        makeRoundedBox(L.winW - 0.12, L.winH - 0.12, 0.022, 0.006, 1, 2.4),
        matIce,
        false
    ));
    lookoutIce.position.set(0, L.winY, winZ + 0.008);
    animGroup.add(lookoutIce);

    const mullionH = makeMesh('lookout_mullion_h', makeRoundedBox(L.winW - 0.10, 0.036, 0.028, 0.006, 1, 2.5), matWoodDark);
    mullionH.position.set(0, L.winY, winZ + 0.032);
    const mullionV = makeMesh('lookout_mullion_v', makeRoundedBox(0.036, L.winH - 0.10, 0.028, 0.006, 1, 2.5), matWoodDark);
    mullionV.position.set(0, L.winY, winZ + 0.040);
    const lookoutSill = makeMesh('lookout_sill', makeRoundedBox(L.winW + 0.08, 0.056, 0.16, 0.012, 1, 2.4), matSnow);
    lookoutSill.position.set(0, L.winY - L.winH * 0.5 - 0.022, winZ + 0.016);
    animGroup.add(mullionH, mullionV, lookoutSill);

    const backEmbrasure = markNamedPart(makeMesh(
        'lookout_back_frame',
        makeRecessedPanel(L.winW - 0.04, L.winH - 0.04, 0.09, 0.05, 0.055, 0.010, { upAxis: '-z' }),
        matWoodDark
    ));
    backEmbrasure.position.set(0, L.winY, -(L.wallD * 0.5 + 0.032));
    animGroup.add(backEmbrasure);

    // 4. Rear Timber Bracing & Iron Brackets (Back-3/4 Polish)
    const postH = L.wallH - L.copingH + 0.02;
    const postGeo = makeRoundedBox(0.11, postH, 0.11, 0.014, 1, 2.5);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.08, 0.13, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
        post.position.set(sgn * 0.78, postH * 0.5, -(L.wallD * 0.5 + 0.03));
        animGroup.add(post);

        const brk = makeMesh(`timber_bracket_${tag}`, bracketGeo, matIron);
        brk.position.set(sgn * 0.78, L.wallH - L.copingH - 0.16, -(L.wallD * 0.5 + 0.03));
        animGroup.add(brk);
    }
    postGeo.dispose();
    bracketGeo.dispose();

    const crossBeam = markNamedPart(makeMesh(
        'timber_crossbeam',
        makeRoundedBox(1.68, 0.10, 0.08, 0.012, 1, 2.5),
        matWoodDark
    ));
    crossBeam.position.set(0, L.wallH - L.copingH - 0.16, -(L.wallD * 0.5 + 0.05));
    animGroup.add(crossBeam);

    // 5. Front Fort Crest Plaque + Mounted Canvas Decal
    const crestPlaque = markNamedPart(makeMesh(
        'crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.34, 0.044, 0.012, 1, 2.5)),
        matWoodDark
    ));
    crestPlaque.position.set(-0.56, L.winY + 0.02, L.wallD * 0.5 + 0.028);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('crest_decal', crestPlaque, matCrestDecal, [0.28, 0.28], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 6. Front Hanging Winter Camp Lantern (Localized <= 10% Emissive Focal Point)
    const lanX = 0.62;
    const lanY = L.winY + 0.14;
    const lanZ = L.wallD * 0.5 + 0.15;
    const lanPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.08, 0.20, 0.04, 0.008, 1, 2.6), matIron);
    lanPlate.position.set(lanX, lanY + 0.04, L.wallD * 0.5 + 0.012);
    const lanArm = makeStrutBetween('lantern_arm', [lanX, lanY + 0.10, L.wallD * 0.5 + 0.01], [lanX, lanY + 0.10, lanZ + 0.02], 0.016, matIron, { embed: 0.012, parent: animGroup });
    const lanCapGeo = makeLatheProfile([[0, 0.06], [0.022, 0.055], [0.082, 0.006], [0.086, -0.012], [0, -0.012]], 10);
    const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lanX, lanY + 0.03, lanZ);
    lanCapGeo.dispose();

    const lanBase = makeMesh('lantern_base', makeRoundedBox(0.11, 0.032, 0.11, 0.008, 1, 2.5), matIron);
    lanBase.position.set(lanX, lanY - 0.125, lanZ);
    const lanCore = markNamedPart(makeMesh(
        'lantern_core',
        makeRoundedBox(L.rLantern * 1.45, 0.14, L.rLantern * 1.45, 0.016, 2, 2.4),
        matGlow,
        false
    ));
    lanCore.position.set(lanX, lanY - 0.045, lanZ);
    animGroup.add(lanPlate, lanCap, lanBase, lanCore);

    // 7. Structure Knob #1: Top Battlement Trim Style (Strictly inside |x| <= 0.96)
    const topY = L.wallH;
    if (topTrimStyle === 'crenellated') {
        const merlonXs = [-0.66, 0.0, 0.66];
        const mGeo = makeRoundedBox(0.46, 0.34, L.wallD - 0.02, 0.028, 2, L.smooth);
        const capGeo = makeRoundedBox(0.49, 0.08, L.wallD + 0.02, 0.024, 2, L.smooth);
        for (let i = 0; i < merlonXs.length; i++) {
            const m = markNamedPart(makeMesh(`fort_merlon_${i + 1}`, mGeo, matSnowPack));
            m.position.set(merlonXs[i], topY + 0.15, 0);
            const c = makeMesh(`fort_merlon_cap_${i + 1}`, capGeo, matSnow);
            c.position.set(merlonXs[i], topY + 0.33, 0);
            animGroup.add(m, c);
        }
        mGeo.dispose();
        capGeo.dispose();
    } else if (topTrimStyle === 'timber_palisade') {
        const stakeCount = 7;
        const stakeGeo = makeLatheProfile([
            [0, 0],
            [L.rStake, 0],
            [L.rStake * 0.96, 0.34],
            [L.rStake * 0.48, 0.50],
            [0, 0.56]
        ], 8);
        for (let i = 0; i < stakeCount; i++) {
            const sx = -0.81 + i * 0.27;
            const hVar = 0.90 + (i % 2) * 0.14 + (rand() - 0.5) * 0.06;
            const st = makeMesh(`palisade_stake_${i + 1}`, stakeGeo, i % 2 === 0 ? matWood : matWoodDark);
            st.position.set(sx, topY - 0.03, 0);
            st.scale.set(1, hVar, 1);
            st.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(st);
        }
        stakeGeo.dispose();

        const tieRail = markNamedPart(makeMesh('palisade_tie_rail', makeRoundedBox(1.86, 0.075, 0.18, 0.012, 1, 2.5), matIron));
        tieRail.position.set(0, topY + 0.16, 0);
        animGroup.add(tieRail);
    } else {
        const spireXs = [-0.72, -0.34, 0.0, 0.34, 0.72];
        const spireHs = [0.36, 0.28, 0.46, 0.30, 0.38];
        for (let i = 0; i < spireXs.length; i++) {
            const sGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [0.10, 0],
                [0.12, 0.08],
                [0.05, spireHs[i] * 0.72],
                [0, spireHs[i]]
            ], 6));
            const sp = markNamedPart(makeMesh(`ice_spire_${i + 1}`, sGeo, matIce, false));
            sp.position.set(spireXs[i], topY - 0.02, 0);
            sp.rotation.y = i * 0.55;
            animGroup.add(sp);
            sGeo.dispose();
        }
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bolster = makeMesh(`ice_bolster_${tag}`, makeRoundedBox(0.32, 0.12, L.wallD, 0.024, 2, L.smooth), matSnowPack);
            bolster.position.set(sgn * 0.54, topY + 0.04, 0);
            animGroup.add(bolster);
        }
    }

    // 8. Structure Knob #2: Rear Defender Snowball Ammo Rack + Hanging Front Icicles
    if (hasSnowballRack) {
        const shelfZ = -(L.wallD * 0.5 + L.shelfD * 0.5 + 0.01);
        const shelfPlank = markNamedPart(makeMesh(
            'snowball_rack_plank',
            makeRoundedBox(L.shelfW, 0.048, L.shelfD, 0.010, 1, 2.5),
            matWood
        ));
        shelfPlank.position.set(0, L.shelfY, shelfZ);
        animGroup.add(shelfPlank);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rack_brace_${tag}`,
                [sgn * 0.32, L.shelfY - 0.22, -(L.wallD * 0.5 - 0.01)],
                [sgn * 0.32, L.shelfY - 0.01, shelfZ - 0.08],
                0.022,
                matWoodDark,
                { embed: 0.015, parent: animGroup }
            );
        }

        const ballGeo = makeSmoothBlob(L.rSnowball, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, seed: 77 });
        const ballPos = [
            [-0.22, L.shelfY + 0.024 + L.rSnowball * 0.88, shelfZ + 0.02],
            [-0.07, L.shelfY + 0.024 + L.rSnowball * 0.88, shelfZ + 0.02],
            [0.08, L.shelfY + 0.024 + L.rSnowball * 0.88, shelfZ + 0.02],
            [0.23, L.shelfY + 0.024 + L.rSnowball * 0.88, shelfZ - 0.01],
            [-0.14, L.shelfY + 0.024 + L.rSnowball * 2.18, shelfZ + 0.01],
            [0.01, L.shelfY + 0.024 + L.rSnowball * 2.18, shelfZ + 0.01]
        ];
        for (let i = 0; i < ballPos.length; i++) {
            const sb = makeMesh(`ammo_snowball_${i + 1}`, ballGeo, matSnow);
            sb.position.set(ballPos[i][0], ballPos[i][1], ballPos[i][2]);
            animGroup.add(sb);
        }
        ballGeo.dispose();

        const icicleXs = [-0.82, -0.28, 0.26, 0.80];
        for (let i = 0; i < icicleXs.length; i++) {
            const iLen = 0.14 + (i % 2) * 0.08;
            const iGeo = makeFaceted(makeLatheProfile([[0, -iLen], [0.022, -iLen * 0.35], [0.032, 0.02], [0, 0.02]], 6));
            const ic = makeMesh(`coping_icicle_${i + 1}`, iGeo, matIce, false);
            ic.position.set(icicleXs[i], L.wallH - L.copingH + 0.01, L.wallD * 0.5 + 0.016);
            animGroup.add(ic);
            iGeo.dispose();
        }
    }

    // 9. Standard 2m Modular Snap Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_snow_fort_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}