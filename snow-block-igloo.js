// Asset: snow_block_igloo | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi snow block igloo on a rounded permafrost-and-snow plinth with arched entrance tunnel, glowing ice windows, and arctic camp props.

export const meta = {
    id: 'snow_block_igloo',
    name: 'Snow Block Igloo',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'igloo', 'arctic', 'snow', 'winter', 'shelter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_white', options: ['glacier_white', 'aurora_ice', 'hearth_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.45, step: 0.15 },
        hasCampProps: { type: 'boolean', group: 'structure', default: true },
        hasSmokeVent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier White Igloo', values: { colorway: 'glacier_white', accentColor: '', domeRadius: 2.15, hasCampProps: true, hasSmokeVent: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'glacier_white', accentColor: '', domeRadius: 1.85, hasCampProps: false, hasSmokeVent: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tundra Lodge', values: { colorway: 'aurora_ice', accentColor: '', domeRadius: 2.45, hasCampProps: true, hasSmokeVent: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth Lit Night', values: { colorway: 'hearth_frost', accentColor: '#FF9E2C', domeRadius: 2.15, hasCampProps: true, hasSmokeVent: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aurora Ice Dome', values: { colorway: 'aurora_ice', accentColor: '#00E5FF', domeRadius: 2.30, hasCampProps: false, hasSmokeVent: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_ice_fishing_hut', 'snowy_pine_cluster', 'wooden_dog_sled', 'frost_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_white', 'aurora_ice', 'hearth_frost'], 'glacier_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 1.85, 2.45, 2.15);
    const hasCampProps = options.hasCampProps !== undefined ? Boolean(options.hasCampProps) : true;
    const hasSmokeVent = options.hasSmokeVent !== undefined ? Boolean(options.hasSmokeVent) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, hasCampProps, hasSmokeVent, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_white: { snow: '#EEF5FB', iceBlock: '#CFE6F7', stone: '#5F6D7E', timber: '#7A502E', drape: '#8E3842', glass: '#8FD3F4', glow: '#FF9E2C' },
        aurora_ice: { snow: '#E4F3FC', iceBlock: '#A8D8F0', stone: '#4D5F75', timber: '#5C4332', drape: '#2E6F8E', glass: '#7CE4FF', glow: '#00E5FF' },
        hearth_frost: { snow: '#F3F0EC', iceBlock: '#D7E5F0', stone: '#686E78', timber: '#85532B', drape: '#B04632', glass: '#A2D8F2', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDome = domeRadius * S;
    const domeH = domeRadius * 0.92 * S;
    const plinthH = 0.26 * S;
    const rPlinth = (domeRadius + 1.38) * S;
    const domeBaseY = plinthH - 0.03 * S;
    const tunnelFrontZ = rDome + 0.72 * S;
    const rTunnel = 0.64 * S;

    const L = strictLayout({
        S,
        rDome,
        domeH,
        plinthH,
        rPlinth,
        domeBaseY,
        domeTopY: domeBaseY + domeH,
        tunnelFrontZ,
        rTunnel,
        tunnelArchY: domeBaseY + 0.44 * S,
        hasCampProps: hasCampProps ? 1 : 0,
        hasSmokeVent: hasSmokeVent ? 1 : 0
    });

    const smoothVal = clamp(roleProfile && roleProfile.smoothness, 2.25, 2.55, 2.40);

    const matSnow = makeMat('mat_igloo_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool', aoBottom: 0.74, weathering: 'subtle'
    });
    const matIceBlock = makeMat('mat_igloo_ice_block', 'secondary_trim', {
        color: pal.iceBlock, roughness: 0.38, metalness: 0.04, aoMode: 'cool', aoBottom: 0.78
    });
    const matStone = makeMat('mat_igloo_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, aoMode: 'cool', aoBottom: 0.68
    });
    const matTimber = makeMat('mat_igloo_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matDrape = makeMat('mat_igloo_drape', 'cloth_accent', {
        color: pal.drape, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_igloo_iron', 'metal_hardware', {
        color: '#363E49', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_igloo_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIceGlass = makeMat('mat_igloo_ice_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_igloo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_igloo_snow) matByName.mat_igloo_snow.color.set(p.snow);
        if (matByName.mat_igloo_ice_block) matByName.mat_igloo_ice_block.color.set(p.iceBlock);
        if (matByName.mat_igloo_stone) matByName.mat_igloo_stone.color.set(p.stone);
        if (matByName.mat_igloo_timber) matByName.mat_igloo_timber.color.set(p.timber);
        if (matByName.mat_igloo_drape) matByName.mat_igloo_drape.color.set(p.drape);
        if (matByName.mat_igloo_ice_glass) matByName.mat_igloo_ice_glass.color.set(p.glass);
        if (matByName.mat_igloo_glow) {
            matByName.mat_igloo_glow.color.set(g);
            setDayEmissive(matByName.mat_igloo_glow, g, 0.20);
            setNightEmissive(matByName.mat_igloo_glow, g, 1.55);
        }
    });

    // 1. Permafrost & Snow Plinth (Stepped non-coplanar tiers)
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.99, 0], [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.985, 0.13 * S], [L.rPlinth * 0.94, 0.15 * S], [0, 0.15 * S]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('igloo_permafrost_base', plinthBaseGeo, matStone));
    animGroup.add(plinthBase);

    const plinthSnowGeo = makeLatheProfile([
        [0, 0.11 * S], [L.rPlinth * 0.955, 0.11 * S], [L.rPlinth * 0.96, 0.18 * S],
        [L.rPlinth * 0.90, L.plinthH], [L.rPlinth * 0.82, L.plinthH + 0.008 * S], [0, L.plinthH + 0.008 * S]
    ], 24);
    const plinthSnow = markNamedPart(makeMesh('igloo_snow_plinth', plinthSnowGeo, matSnow));
    animGroup.add(plinthSnow);

    // 2. Watertight Inner Dome Core (prevents inter-block daylight leaks)
    const corePairs = [[0, 0], [L.rDome - 0.11 * S, 0]];
    for (let i = 1; i <= 10; i++) {
        const phi = (i / 10) * (Math.PI * 0.5);
        corePairs.push([Math.cos(phi) * (L.rDome - 0.11 * S), Math.sin(phi) * (L.domeH - 0.06 * S)]);
    }
    const coreDome = markNamedPart(makeMesh('igloo_inner_core', makeLatheProfile(corePairs, 20), matIceBlock));
    coreDome.position.set(0, L.domeBaseY, 0);
    animGroup.add(coreDome);

    // 3. Stacked Chunky Rounded Snow Block Courses (Primary Silhouette)
    const courseDefs = [
        { phi: 0.13, count: 11, bh: 0.44 * S, bd: 0.30 * S, cutHalfAng: 0.38 },
        { phi: 0.39, count: 10, bh: 0.42 * S, bd: 0.29 * S, cutHalfAng: 0.36 },
        { phi: 0.65, count: 9, bh: 0.40 * S, bd: 0.28 * S, cutHalfAng: 0.24 },
        { phi: 0.91, count: 7, bh: 0.38 * S, bd: 0.27 * S, cutHalfAng: 0 },
        { phi: 1.18, count: 5, bh: 0.35 * S, bd: 0.26 * S, cutHalfAng: 0 }
    ];

    for (let c = 0; c < courseDefs.length; c++) {
        const cd = courseDefs[c];
        const rRing = Math.cos(cd.phi) * L.rDome;
        const cy = L.domeBaseY + Math.sin(cd.phi) * L.domeH;
        const bw = (2 * Math.PI * rRing / cd.count) * 0.94;
        const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, cd.bh, cd.bd, 0.045 * S, 2, smoothVal));
        const azOffset = (c % 2) * (Math.PI / cd.count);

        for (let i = 0; i < cd.count; i++) {
            let az = azOffset + (i / cd.count) * Math.PI * 2;
            if (az > Math.PI) az -= Math.PI * 2;
            if (cd.cutHalfAng > 0 && Math.abs(az) < cd.cutHalfAng) continue;

            const isIce = ((c * 5 + i * 3) % 4 === 0);
            const blk = makeMesh(`snow_block_c${c}_${i}`, blockGeo, isIce ? matIceBlock : matSnow);
            blk.position.set(Math.sin(az) * rRing, cy, Math.cos(az) * rRing);
            blk.rotation.order = 'YXZ';
            blk.rotation.set(
                -cd.phi * 0.92 + (rand() - 0.5) * 0.045,
                az,
                (rand() - 0.5) * 0.04
            );
            animGroup.add(blk);
        }
        blockGeo.dispose();
    }

    // Capstone Snow Key-Block
    const capGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rDome * 0.34, -0.04 * S], [L.rDome * 0.35, 0.08 * S],
        [L.rDome * 0.26, 0.16 * S], [0, 0.18 * S]
    ], 12);
    const capStone = markNamedPart(makeMesh('igloo_capstone', capGeo, matSnow));
    capStone.position.set(0, L.domeTopY - 0.06 * S, 0);
    animGroup.add(capStone);

    // 4. Vaulted Entrance Tunnel (+Z) & Deep Recessed Hearth Vestibule
    const tunnelArchAngles = [-1.18, -0.59, 0, 0.59, 1.18];
    const tunnelBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.28 * S, 0.36 * S, 0.04 * S, 2, smoothVal));
    for (let b = 0; b < 3; b++) {
        const tz = L.rDome * 0.86 + b * 0.33 * S;
        const rArch = L.rTunnel + (b === 2 ? 0.025 * S : 0);
        for (let a = 0; a < tunnelArchAngles.length; a++) {
            const ang = tunnelArchAngles[a];
            const tb = makeMesh(`tunnel_block_b${b}_${a}`, tunnelBlockGeo, ((b + a) % 3 === 0) ? matIceBlock : matSnow);
            tb.position.set(Math.sin(ang) * rArch, L.tunnelArchY + Math.cos(ang) * rArch, tz);
            tb.rotation.set((rand() - 0.5) * 0.03, 0, -ang + (rand() - 0.5) * 0.03);
            animGroup.add(tb);
        }
    }
    tunnelBlockGeo.dispose();

    // Tunnel side piers grounding the vault into the plinth
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.52 * S, 1.02 * S, 0.04 * S, 2, smoothVal));
    for (const sgn of [-1, 1]) {
        const pier = makeMesh(`tunnel_pier_${sgn > 0 ? 'l' : 'r'}`, pierGeo, matSnow);
        pier.position.set(sgn * (L.rTunnel * 0.94), L.domeBaseY + 0.24 * S, L.rDome * 0.86 + 0.33 * S);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    // Deep recessed vestibule + glowing hearth interior
    const vestibule = markNamedPart(makeMesh('igloo_vestibule', makeRecessedPanel(1.04 * S, 1.02 * S, 0.28 * S, 0.11 * S, 0.20 * S, 0.025 * S), matTimber));
    vestibule.position.set(0, L.domeBaseY + 0.50 * S, L.rDome * 0.96);
    animGroup.add(vestibule);

    const hearthGlow = markNamedPart(makeMesh('igloo_hearth_glow', makeRoundedBox(0.80 * S, 0.80 * S, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false));
    hearthGlow.position.set(0, L.domeBaseY + 0.49 * S, L.rDome * 0.96 + 0.01 * S);
    animGroup.add(hearthGlow);

    // Timber lintel beam + parted fur/cloth entry curtain
    const lintelBeam = markNamedPart(makeMesh('igloo_tunnel_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.15 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matTimber));
    lintelBeam.position.set(0, L.tunnelArchY + L.rTunnel * 0.72, L.tunnelFrontZ + 0.04 * S);
    animGroup.add(lintelBeam);

    const drapeGeo = makeSubdividedSheet(0.58 * S, 0.86 * S, 0.035 * S, {
        segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
        curveZ: 0.04 * S, wrapCurvX: 0.75, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
    });
    const entryDrape = markNamedPart(makeMesh('igloo_entry_drape', drapeGeo, matDrape));
    entryDrape.position.set(-0.18 * S, L.tunnelArchY + L.rTunnel * 0.66, L.tunnelFrontZ + 0.03 * S);
    entryDrape.rotation.z = -0.14;
    animGroup.add(entryDrape);

    // Front snow threshold step (clamped inside plinth)
    const entryStep = makeMesh('igloo_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.12 * S, 0.42 * S, 0.035 * S, 2, 2.4)), matIceBlock);
    entryStep.position.set(0, L.plinthH + 0.04 * S, L.tunnelFrontZ + 0.16 * S);
    animGroup.add(entryStep);

    // 512px Painted Arctic Trail Plaque mounted on front lintel
    const crestMat = makeCanvasDecal('mat_igloo_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#2B4257', primaryColor: '#E6F2FA', accentColor: '#E6B84C'
        });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.14 });
    const plaqueBoard = makeMesh('igloo_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.06 * S, 0.015 * S, 1, 2.5)), matTimber);
    plaqueBoard.position.set(0, L.tunnelArchY + L.rTunnel * 0.72, L.tunnelFrontZ + 0.13 * S);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('igloo_plaque_crest', plaqueBoard, crestMat, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Recessed Translucent Glacial Ice Windows (Front-Left & Rear-Right for 4-View Polish)
    const winFrameGeo = makeRecessedPanel(0.62 * S, 0.56 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.02 * S);
    const winGlowGeo = makeRoundedBox(0.44 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winGlassGeo = makeRoundedBox(0.46 * S, 0.40 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    const winPhi = 0.42;
    const rWin = Math.cos(winPhi) * L.rDome + 0.02 * S;
    const winY = L.domeBaseY + Math.sin(winPhi) * L.domeH;
    for (const [wi, wAz] of [[1, 1.08], [2, -2.28]]) {
        const wx = Math.sin(wAz) * rWin;
        const wz = Math.cos(wAz) * rWin;
        const wf = makeMesh(`igloo_ice_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.order = 'YXZ';
        wf.rotation.set(-winPhi * 0.85, wAz, 0);

        const wg = makeMesh(`igloo_ice_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx, winY, wz);
        wg.rotation.order = 'YXZ';
        wg.rotation.set(-winPhi * 0.85, wAz, 0);

        const wPane = makeMesh(`igloo_ice_win_pane_${wi}`, winGlassGeo, matIceGlass, false);
        wPane.position.set(wx + Math.sin(wAz) * 0.05 * S, winY + 0.02 * S, wz + Math.cos(wAz) * 0.05 * S);
        wPane.rotation.order = 'YXZ';
        wPane.rotation.set(-winPhi * 0.85, wAz, 0);

        animGroup.add(wf, wg, wPane);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winGlassGeo.dispose();

    // 6. Organic Snowdrifts Grounding the Dome Base (Front, Side & Back-3/4)
    const driftSpecs = [
        [1, L.rDome * 0.94, 0.62, 0.48 * S, 1.35, 0.56, 1.05],
        [2, L.rDome * 0.95, -0.78, 0.44 * S, 1.25, 0.52, 1.15],
        [3, L.rDome * 0.94, 2.55, 0.52 * S, 1.40, 0.58, 1.10],
        [4, L.rDome * 0.93, -2.50, 0.46 * S, 1.28, 0.50, 1.08]
    ];
    for (const [di, dr, dAz, dRad, sx, sy, sz] of driftSpecs) {
        const dGeo = makeSmoothBlob(dRad, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 10 + di });
        const drift = makeMesh(`igloo_snowdrift_${di}`, dGeo, matSnow);
        drift.position.set(Math.sin(dAz) * dr, L.plinthH + dRad * sy * 0.36, Math.cos(dAz) * dr);
        drift.rotation.y = dAz;
        animGroup.add(drift);
    }

    // 7. Structure Knob: Crown Smoke Vent & Rain Cap
    if (hasSmokeVent) {
        const ventCollarGeo = makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.38 * S, 0.08 * S],
            [0.32 * S, 0.28 * S], [0.22 * S, 0.28 * S], [0.20 * S, 0.16 * S], [0, 0.16 * S]
        ], 14);
        const ventCollar = markNamedPart(makeMesh('igloo_smoke_vent', ventCollarGeo, matStone));
        ventCollar.position.set(0, L.domeTopY + 0.05 * S, 0);
        animGroup.add(ventCollar);

        const ventEmber = makeMesh('igloo_vent_ember', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.16 * S, 0.05 * S], [0, 0.05 * S]], 10), matGlow, false);
        ventEmber.position.set(0, L.domeTopY + 0.22 * S, 0);
        animGroup.add(ventEmber);

        const capY = L.domeTopY + 0.48 * S;
        const ventCap = markNamedPart(makeMesh('igloo_vent_cap', makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.38 * S, 0.07 * S], [0.14 * S, 0.14 * S], [0, 0.15 * S]
        ], 12), matIron));
        ventCap.position.set(0, capY, 0);
        animGroup.add(ventCap);

        for (let s = 0; s < 3; s++) {
            const sa = (s / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `vent_strut_${s}`,
                [Math.sin(sa) * 0.26 * S, L.domeTopY + 0.28 * S, Math.cos(sa) * 0.26 * S],
                [Math.sin(sa) * 0.28 * S, capY + 0.02 * S, Math.cos(sa) * 0.28 * S],
                0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    // 8. Structure Knob: Hero Asymmetric Arctic Camp Props (Clamped strictly inside plinth)
    if (hasCampProps) {
        const rClampMax = L.rPlinth * 0.78;

        // 8A. Hanging Timber Lantern Post (Front-Right, -X/+Z)
        const lpAz = -0.64;
        const rLp = Math.min(L.rDome + 0.44 * S, rClampMax);
        const lpX = Math.sin(lpAz) * rLp;
        const lpZ = Math.cos(lpAz) * rLp;
        const lpH = 1.62 * S;
        const lanternPost = markNamedPart(makeMesh('arctic_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, lpH, 0.14 * S, 0.025 * S, 1, 2.5, 0.86)), matTimber));
        lanternPost.position.set(lpX, L.plinthH + lpH * 0.5 - 0.03 * S, lpZ);
        animGroup.add(lanternPost);

        const armEndX = lpX + 0.36 * S;
        const armY = L.plinthH + lpH - 0.14 * S;
        makeStrutBetween('lantern_arm', [lpX, armY, lpZ], [armEndX, armY, lpZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_brace', [lpX, armY - 0.26 * S, lpZ], [lpX + 0.24 * S, armY, lpZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_chain', [armEndX - 0.04 * S, armY, lpZ], [armEndX - 0.04 * S, armY - 0.20 * S, lpZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanX = armEndX - 0.04 * S;
        const lanY = armY - 0.34 * S;
        const lanCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.09 * S, 0.09 * S], [0, 0.11 * S]], 10), matIron);
        lanCap.position.set(lanX, lanY + 0.11 * S, lpZ);
        const lanBase = makeMesh('lantern_base', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.13 * S, 0.05 * S], [0, 0.05 * S]], 10), matBrass);
        lanBase.position.set(lanX, lanY - 0.14 * S, lpZ);
        const lanCore = markNamedPart(makeMesh('lantern_core', makeRoundedBox(0.15 * S, 0.21 * S, 0.15 * S, 0.03 * S, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanY, lpZ);
        animGroup.add(lanCap, lanBase, lanCore);

        // 8B. Snow-Dusted Firewood Rack (Left Flank, +X/+Z)
        const fwAz = 1.24;
        const rFw = Math.min(L.rDome + 0.44 * S, rClampMax - 0.18 * S);
        const fwX = Math.sin(fwAz) * rFw;
        const fwZ = Math.cos(fwAz) * rFw;
        const rackW = 0.62 * S;
        const logGeo = makeLatheProfile([[0, -0.26 * S], [0.085 * S, -0.25 * S], [0.085 * S, 0.25 * S], [0, 0.26 * S]], 8);
        const logOffsets = [
            [-0.14 * S, 0.12 * S], [0, 0.12 * S], [0.14 * S, 0.12 * S],
            [-0.07 * S, 0.26 * S], [0.07 * S, 0.26 * S]
        ];
        for (let li = 0; li < logOffsets.length; li++) {
            const [lx, ly] = logOffsets[li];
            const logMesh = makeMesh(`firewood_log_${li}`, logGeo, matTimber);
            logMesh.position.set(fwX + Math.cos(fwAz) * lx, L.plinthH + ly, fwZ - Math.sin(fwAz) * lx);
            logMesh.rotation.order = 'YXZ';
            logMesh.rotation.set(Math.PI * 0.5, fwAz, 0);
            animGroup.add(logMesh);
        }
        logGeo.dispose();

        for (const sgn of [-1, 1]) {
            const px = fwX + Math.cos(fwAz) * (sgn * rackW * 0.44);
            const pz = fwZ - Math.sin(fwAz) * (sgn * rackW * 0.44);
            makeStrutBetween(`rack_post_${sgn > 0 ? 'f' : 'b'}`, [px, L.plinthH - 0.02 * S, pz], [px, L.plinthH + 0.44 * S, pz], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        const rackSnow = makeMesh('firewood_snow_cap', makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.05, seed: 42 }), matSnow);
        rackSnow.position.set(fwX, L.plinthH + 0.36 * S, fwZ);
        rackSnow.rotation.y = fwAz;
        animGroup.add(rackSnow);

        // 8C. Spare Cut Snow Blocks Stack (Back-Right, -X/-Z for Back-3/4 Polish)
        const sbAz = -2.38;
        const rSb = Math.min(L.rDome + 0.42 * S, rClampMax - 0.14 * S);
        const sbX = Math.sin(sbAz) * rSb;
        const sbZ = Math.cos(sbAz) * rSb;
        const spareGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.28 * S, 0.035 * S, 2, smoothVal));
        for (const [si, dx, dy, dz, rotY] of [
            [1, -0.14 * S, 0.11 * S, 0, sbAz + 0.15],
            [2, 0.18 * S, 0.11 * S, 0.06 * S, sbAz - 0.22],
            [3, 0.02 * S, 0.34 * S, 0.02 * S, sbAz + 0.35]
        ]) {
            const sb = makeMesh(`spare_snow_block_${si}`, spareGeo, si === 2 ? matIceBlock : matSnow);
            sb.position.set(sbX + dx, L.plinthH + dy, sbZ + dz);
            sb.rotation.y = rotY;
            animGroup.add(sb);
        }
        spareGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.tunnelFrontZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.domeTopY + (hasSmokeVent ? 0.64 * S : 0.14 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.tunnelArchY + L.rTunnel * 0.72, L.tunnelFrontZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthSnow], { name: 'col_igloo_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([coreDome, capStone], { name: 'col_igloo_dome', type: 'sphere', parentNode: animGroup, pad: 0.12 * S, layer: 'architecture' });
    addAutoCollider([vestibule, lintelBeam, entryStep], { name: 'col_igloo_tunnel', type: 'box', parentNode: animGroup, pad: 0.08 * S, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}