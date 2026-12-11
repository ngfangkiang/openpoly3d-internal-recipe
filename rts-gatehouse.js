// Asset: rts_gatehouse | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified vinyl-chibi RTS gatehouse with open through-arch, sliding iron portcullis,
// twin crenellated bastion towers, asymmetric flared watch roof, and skinned faction banner.

export const meta = {
    id: 'rts_gatehouse',
    name: 'RTS Fortified Gatehouse',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'gate_passage', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'gatehouse', 'fortress', 'building', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_citadel', options: ['azure_citadel', 'crimson_bastion', 'emerald_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        hasWatchRoofAndBraziers: { type: 'boolean', group: 'structure', default: true },
        portcullisOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Azure Citadel Gate',
            values: { colorway: 'azure_citadel', accentColor: '', gateSpan: 5.4, hasWatchRoofAndBraziers: true, portcullisOpen: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Gate',
            values: { colorway: 'azure_citadel', accentColor: '', gateSpan: 4.6, hasWatchRoofAndBraziers: false, portcullisOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Bastion',
            values: { colorway: 'crimson_bastion', accentColor: '', gateSpan: 6.2, hasWatchRoofAndBraziers: true, portcullisOpen: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Beacon',
            values: { colorway: 'emerald_vanguard', accentColor: '#FF9E2C', gateSpan: 5.0, hasWatchRoofAndBraziers: true, portcullisOpen: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Open Battlement',
            values: { colorway: 'crimson_bastion', accentColor: '#00E5FF', gateSpan: 5.8, hasWatchRoofAndBraziers: false, portcullisOpen: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks', 'rts_watch_tower', 'rts_stone_wall_segment', 'rts_command_keep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_citadel', 'crimson_bastion', 'emerald_vanguard'], 'azure_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateSpan = clamp(options.gateSpan, 4.6, 6.2, 5.4);
    const hasWatchRoofAndBraziers = options.hasWatchRoofAndBraziers !== undefined ? Boolean(options.hasWatchRoofAndBraziers) : true;
    const portcullisOpen = clamp(options.portcullisOpen, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateSpan, hasWatchRoofAndBraziers, portcullisOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_citadel: { stone: '#7C8592', stoneDark: '#555E6B', timber: '#7A5130', roof: '#2E62B0', banner: '#2F6FD6', trim: '#D4A24C', glow: '#FF9E2C' },
        crimson_bastion: { stone: '#79777D', stoneDark: '#524F57', timber: '#643E24', roof: '#98343E', banner: '#C93B4B', trim: '#DCA952', glow: '#FF9E2C' },
        emerald_vanguard: { stone: '#76827C', stoneDark: '#4F5C56', timber: '#6B492A', roof: '#2F754C', banner: '#3B8C5A', trim: '#D6AA54', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerWVal = 1.68 * S;
    const totalWVal = gateSpan * S;
    const archWVal = Math.max(1.55 * S, totalWVal - towerWVal * 2);
    const towerCenterXVal = archWVal * 0.5 + towerWVal * 0.5;
    const plinthHVal = 0.26 * S;
    const towerHVal = 3.85 * S;
    const archHVal = 2.05 * S;
    const bridgeHVal = 1.48 * S;

    const L = strictLayout({
        S,
        plinthW: totalWVal + 1.35 * S,
        plinthH: plinthHVal,
        plinthD: 4.15 * S,
        roadW: archWVal + 0.44 * S,
        roadH: 0.05 * S,
        roadD: 3.96 * S,
        towerW: towerWVal,
        towerH: towerHVal,
        towerD: 2.05 * S,
        towerCenterX: towerCenterXVal,
        towerTaper: 0.92,
        archW: archWVal,
        archH: archHVal,
        bridgeW: archWVal + 0.36 * S,
        bridgeH: bridgeHVal,
        bridgeD: 1.62 * S,
        portcullisW: archWVal - 0.14 * S,
        portcullisH: archHVal - 0.10 * S,
        portcullisMaxLift: archHVal * 0.58,
        parapetH: 0.46 * S,
        roofW: towerWVal + 0.62 * S,
        roofD: 2.55 * S,
        roofPitchH: 1.28 * S,
        roofThick: 0.14 * S,
        roofSag: 0.08 * S,
        rIronBar: 0.032 * S,
        rPole: 0.048 * S,
        rWinchDrum: 0.12 * S
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_gate_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02 });
    const matTimber = makeMat('mat_gate_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_gate_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_gate_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_gate_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_dark) matByName.mat_gate_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.timber);
        if (matByName.mat_gate_roof) matByName.mat_gate_roof.color.set(p.roof);
        if (matByName.mat_gate_banner) matByName.mat_gate_banner.color.set(p.banner);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.trim);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.24);
            setNightEmissive(matByName.mat_gate_glow, g, 1.55);
        }
    });

    // ---- 1. Plinth, Cobblestone Causeway & Turf Clusters ----
    const plinth = markNamedPart(makeMesh('gatehouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roadSlab = markNamedPart(makeMesh('gatehouse_roadway', makeRoundedBox(L.roadW, L.roadH, L.roadD, 0.02 * S, 1, 2.5), matStone));
    roadSlab.position.set(0, L.plinthH + L.roadH * 0.5 - 0.01 * S, 0);
    animGroup.add(roadSlab);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, L.roadD - 0.12 * S, 0.03 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`road_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matStoneDark);
        curb.position.set(sgn * (L.roadW * 0.5 + 0.06 * S), L.plinthH + 0.045 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    const bushSpots = [
        [L.towerCenterX + L.towerW * 0.5 + 0.24 * S, L.towerD * 0.36],
        [-(L.towerCenterX + L.towerW * 0.5 + 0.24 * S), L.towerD * 0.32],
        [L.towerCenterX + L.towerW * 0.5 + 0.22 * S, -L.towerD * 0.38],
        [-(L.towerCenterX + L.towerW * 0.5 + 0.22 * S), -L.towerD * 0.34]
    ];
    bushSpots.forEach(([bx, bz], idx) => {
        const clampedX = Math.max(-(L.plinthW * 0.5 - 0.36 * S), Math.min(L.plinthW * 0.5 - 0.36 * S, bx));
        const clampedZ = Math.max(-(L.plinthD * 0.5 - 0.36 * S), Math.min(L.plinthD * 0.5 - 0.36 * S, bz));
        const bush = makeMesh(`plinth_turf_${idx + 1}`, bushGeo, matGrass);
        bush.position.set(clampedX, L.plinthH + 0.14 * S, clampedZ);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    });
    bushGeo.dispose();

    // ---- 2. Twin Flanking Bastion Towers ----
    const towerBaseY = L.plinthH - 0.02 * S;
    const towerTopY = towerBaseY + L.towerH;
    const towerTopW = L.towerW * L.towerTaper;
    const towerTopD = L.towerD * L.towerTaper;

    const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.08 * S, 2, 2.45, L.towerTaper);
    const dadoGeo = makeRoundedBox(L.towerW + 0.14 * S, 0.62 * S, L.towerD + 0.14 * S, 0.06 * S, 2, 2.45, 0.94);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(towerTopW + 0.24 * S, 0.24 * S, towerTopD + 0.24 * S, 0.05 * S, 2, 2.45));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.34 * S, 0.22 * S, 0.035 * S, 1, 2.5));
    const slitFrameGeo = makeRecessedPanel(0.36 * S, 0.78 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const slitGlassGeo = makeRoundedBox(0.20 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.parapetH, 0.24 * S, 0.04 * S, 1, 2.5));

    const towerMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.towerCenterX;

        const tower = markNamedPart(makeMesh(`bastion_tower_${side}`, towerGeo, matStone));
        tower.position.set(tx, towerBaseY + L.towerH * 0.5, 0);
        animGroup.add(tower);
        towerMeshes[side] = tower;

        const dado = makeMesh(`tower_dado_${side}`, dadoGeo, matStoneDark);
        dado.position.set(tx, towerBaseY + 0.31 * S, 0);
        animGroup.add(dado);

        const collar = makeMesh(`tower_parapet_collar_${side}`, collarGeo, matStoneDark);
        collar.position.set(tx, towerTopY + 0.08 * S, 0);
        animGroup.add(collar);

        // Corner stone quoins at two heights on outer corners
        for (const qyFrac of [0.36, 0.68]) {
            const qy = towerBaseY + L.towerH * qyFrac;
            const taperAtQ = 1 - (1 - L.towerTaper) * qyFrac;
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${side}_${qyFrac > 0.5 ? 'hi' : 'lo'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                q.position.set(tx + sgn * (L.towerW * 0.5 * taperAtQ - 0.04 * S), qy, sz * (L.towerD * 0.5 * taperAtQ - 0.04 * S));
                animGroup.add(q);
            }
        }

        // Recessed arrow-slit windows (front +Z, back -Z, outer flank +-X) proud of tapered wall
        const slitY = towerBaseY + L.towerH * 0.64;
        const slitFrac = (slitY - towerBaseY) / L.towerH;
        const taperAtSlit = 1 - (1 - L.towerTaper) * slitFrac;
        const wallSlopeZ = Math.atan2(L.towerD * 0.5 * (1 - L.towerTaper), L.towerH);
        const wallSlopeX = Math.atan2(L.towerW * 0.5 * (1 - L.towerTaper), L.towerH);

        const slitConfigs = [
            ['f', tx, L.towerD * 0.5 * taperAtSlit + 0.04 * S, 0, -wallSlopeZ],
            ['b', tx, -(L.towerD * 0.5 * taperAtSlit + 0.04 * S), Math.PI, -wallSlopeZ],
            ['out', tx + sgn * (L.towerW * 0.5 * taperAtSlit + 0.04 * S), 0, sgn * Math.PI * 0.5, -wallSlopeX]
        ];
        for (const [tag, sx, sz, ry, tilt] of slitConfigs) {
            const sf = makeMesh(`tower_slit_frame_${side}_${tag}`, slitFrameGeo, matStoneDark);
            sf.position.set(sx, slitY, sz);
            sf.rotation.set(0, ry, 0);
            sf.rotateX(tilt);
            const sg = makeMesh(`tower_slit_glow_${side}_${tag}`, slitGlassGeo, matGlow, false);
            sg.position.set(sx + Math.sin(ry) * 0.02 * S, slitY, sz + Math.cos(ry) * 0.02 * S);
            sg.rotation.set(0, ry, 0);
            sg.rotateX(tilt);
            animGroup.add(sf, sg);
        }

        // Perimeter crenellated merlons on top of parapet collar
        const merlonY = towerTopY + 0.20 * S + L.parapetH * 0.5 - 0.02 * S;
        const pHalfW = (towerTopW + 0.20 * S) * 0.5 - 0.14 * S;
        const pHalfD = (towerTopD + 0.20 * S) * 0.5 - 0.14 * S;
        for (const mx of [-pHalfW * 0.62, pHalfW * 0.62]) {
            for (const sz of [-1, 1]) {
                const mf = makeMesh(`tower_merlon_${side}_${sz > 0 ? 'f' : 'b'}_${mx > 0 ? '1' : '2'}`, merlonGeo, matStone);
                mf.position.set(tx + mx, merlonY, sz * pHalfD);
                animGroup.add(mf);
            }
        }
        for (const mz of [-pHalfD * 0.54, pHalfD * 0.54]) {
            const mo = makeMesh(`tower_merlon_${side}_out_${mz > 0 ? 'f' : 'b'}`, merlonGeo, matStone);
            mo.position.set(tx + sgn * pHalfW, merlonY, mz);
            mo.rotation.y = Math.PI * 0.5;
            animGroup.add(mo);
        }
    }
    towerGeo.dispose(); dadoGeo.dispose(); collarGeo.dispose(); quoinGeo.dispose();
    slitFrameGeo.dispose(); slitGlassGeo.dispose(); merlonGeo.dispose();

    // ---- 3. Central Fortified Gatehouse Bridge & Through-Archway ----
    const bridgeBaseY = towerBaseY + L.archH;
    const bridgeTopY = bridgeBaseY + L.bridgeH;

    const bridgeMain = markNamedPart(makeMesh('gatehouse_bridge_deck', makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.06 * S, 2, 2.45), matStone));
    bridgeMain.position.set(0, bridgeBaseY + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeMain);

    const bridgeCornice = makeMesh('gatehouse_bridge_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.08 * S, 0.18 * S, L.bridgeD + 0.18 * S, 0.04 * S, 2, 2.45)), matStoneDark);
    bridgeCornice.position.set(0, bridgeTopY + 0.06 * S, 0);
    animGroup.add(bridgeCornice);

    // Sculpted arched stone voussoir surround on both front (+Z) and back (-Z)
    const archOuterR = L.archW * 0.5 + 0.24 * S;
    const archInnerR = L.archW * 0.5;
    const archPts = [];
    const segA = 10;
    for (let i = 0; i <= segA; i++) {
        const ang = (i / segA) * Math.PI;
        archPts.push([Math.cos(ang) * archOuterR, Math.sin(ang) * archOuterR * 0.58]);
    }
    for (let i = segA; i >= 0; i--) {
        const ang = (i / segA) * Math.PI;
        archPts.push([Math.cos(ang) * archInnerR, Math.sin(ang) * archInnerR * 0.58]);
    }
    const archCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.22 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.28 * S, 0.04 * S, 2, 2.45, 1.18));
    let frontKeystone = null;
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const archCollar = makeMesh(`gate_arch_collar_${tag}`, archCollarGeo, matStoneDark);
        archCollar.position.set(0, bridgeBaseY - archInnerR * 0.52, sz * (L.bridgeD * 0.5 + 0.04 * S));
        animGroup.add(archCollar);

        const ks = makeMesh(`gate_keystone_${tag}`, keystoneGeo, matStoneDark);
        ks.position.set(0, bridgeBaseY + 0.18 * S, sz * (L.bridgeD * 0.5 + 0.08 * S));
        animGroup.add(ks);
        if (sz > 0) frontKeystone = ks;
    }
    archCollarGeo.dispose(); keystoneGeo.dispose();

    // 512px Heraldic Gate Crest Decal mounted on front keystone plaque
    const crestPlaque = makeMesh('gate_heraldic_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.74 * S, 0.12 * S, 0.03 * S, 2, 2.5)), matTimber);
    crestPlaque.position.set(0, bridgeBaseY + L.bridgeH * 0.56, L.bridgeD * 0.5 + 0.06 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_gate_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.banner, primaryColor: pal.trim, accentColor: '#FFF6E5' });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('gate_crest_decal', crestPlaque, heraldryMat, [0.58 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Front & back bridge parapet merlons
    const bMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.parapetH * 0.88, 0.22 * S, 0.035 * S, 1, 2.5));
    const bMerlonCount = Math.max(2, Math.round(L.archW / (0.76 * S)));
    for (const sz of [1, -1]) {
        for (let m = 0; m < bMerlonCount; m++) {
            const frac = bMerlonCount === 1 ? 0 : (m / (bMerlonCount - 1)) - 0.5;
            const bm = makeMesh(`bridge_merlon_${sz > 0 ? 'f' : 'b'}_${m + 1}`, bMerlonGeo, matStone);
            bm.position.set(frac * (L.archW - 0.42 * S), bridgeTopY + 0.15 * S + L.parapetH * 0.42, sz * (L.bridgeD * 0.5 - 0.04 * S));
            animGroup.add(bm);
        }
    }
    bMerlonGeo.dispose();

    // Rear bridge command shutter & portcullis winch mechanism (back_34 storytelling)
    const rearBay = makeMesh('bridge_rear_bay', makeRecessedPanel(0.86 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S), matTimber);
    rearBay.position.set(0, bridgeBaseY + L.bridgeH * 0.56, -(L.bridgeD * 0.5 + 0.04 * S));
    rearBay.rotation.y = Math.PI;
    const rearGlow = makeMesh('bridge_rear_glow', makeRoundedBox(0.64 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rearGlow.position.set(0, bridgeBaseY + L.bridgeH * 0.56, -(L.bridgeD * 0.5 + 0.05 * S));
    animGroup.add(rearBay, rearGlow);

    const winchDrumGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rWinchDrum * 1.3, -0.26 * S], [L.rWinchDrum * 1.3, -0.20 * S],
        [L.rWinchDrum, -0.18 * S], [L.rWinchDrum, 0.18 * S],
        [L.rWinchDrum * 1.3, 0.20 * S], [L.rWinchDrum * 1.3, 0.26 * S], [0, 0.26 * S]
    ], 12);
    const winchDrum = makeMesh('portcullis_winch_drum', winchDrumGeo, matTimber);
    winchDrum.position.set(0, bridgeTopY + 0.34 * S, -0.18 * S);
    winchDrum.rotation.z = Math.PI * 0.5;
    animGroup.add(winchDrum);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`winch_stand_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.30 * S, bridgeTopY + 0.10 * S, -0.18 * S], [sgn * 0.30 * S, bridgeTopY + 0.36 * S, -0.18 * S], 0.045 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 4. Articulated Prismatic Iron Portcullis ----
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.plinthH + L.roadH - 0.01 * S, 0.22 * S], {
        role: 'gate_portcullis',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.portcullisMaxLift] },
        defaultOpenRatio: portcullisOpen
    }));
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', [0, 0, 0], [0, portcullisOpen * L.portcullisMaxLift, 0]);

    // Fixed side guide rails embedded into tower inner faces
    const guideGeo = makeRoundedBox(0.11 * S, L.archH + 0.04 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`portcullis_guide_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matIron);
        rail.position.set(sgn * (L.archW * 0.5 - 0.02 * S), towerBaseY + L.archH * 0.5, 0.22 * S);
        animGroup.add(rail);
    }
    guideGeo.dispose();

    const barCount = Math.max(5, Math.round(L.portcullisW / (0.34 * S)));
    const vBarGeo = makeRoundedBox(L.rIronBar * 2, L.portcullisH, L.rIronBar * 2, 0.012 * S, 1, 2.5);
    const spikeGeo = makeLatheProfile([[0, 0], [L.rIronBar * 1.25, 0.14 * S], [0, 0.16 * S]], 8);
    for (let b = 0; b < barCount; b++) {
        const bx = ((b / (barCount - 1)) - 0.5) * (L.portcullisW - 0.14 * S);
        const vBar = makeMesh(`portcullis_vbar_${b + 1}`, vBarGeo, matIron);
        vBar.position.set(bx, L.portcullisH * 0.5 + 0.10 * S, 0);
        const sp = makeMesh(`portcullis_spike_${b + 1}`, spikeGeo, matIron);
        sp.position.set(bx, 0.0, 0);
        portcullisOffset.add(vBar, sp);
    }
    vBarGeo.dispose(); spikeGeo.dispose();

    // Horizontal crossbars stepped forward (+0.055*S) in Z so zero coplanar Z-fighting with vertical bars
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portcullisW, 0.075 * S, 0.045 * S, 0.012 * S, 1, 2.5));
    for (const [hi, hyFrac] of [[1, 0.22], [2, 0.55], [3, 0.88]]) {
        const hBar = makeMesh(`portcullis_hbar_${hi}`, hBarGeo, matIron);
        hBar.position.set(0, L.portcullisH * hyFrac + 0.08 * S, 0.052 * S);
        portcullisOffset.add(hBar);
    }
    hBarGeo.dispose();

    // ---- 5. Permanent Asymmetric Supply Crates & Shield Rack (Rear-Right Flank) ----
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.04 * S, 1, 2.5));
    const crateBaseX = -(L.towerCenterX + L.towerW * 0.5 + 0.26 * S);
    const clampedCrateX = Math.max(-(L.plinthW * 0.5 - 0.32 * S), crateBaseX);
    const c1 = makeMesh('supply_crate_1', crateGeo, matTimber);
    c1.position.set(clampedCrateX, L.plinthH + 0.21 * S, -0.52 * S);
    c1.rotation.y = 0.14;
    const c2 = makeMesh('supply_crate_2', crateGeo, matTimber);
    c2.position.set(clampedCrateX + 0.04 * S, L.plinthH + 0.21 * S, 0.06 * S);
    c2.rotation.y = -0.18;
    const c3 = makeMesh('supply_crate_top', makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.035 * S, 1, 2.5), matTimber);
    c3.position.set(clampedCrateX + 0.02 * S, L.plinthH + 0.58 * S, -0.24 * S);
    c3.rotation.y = 0.32;
    animGroup.add(c1, c2, c3);
    crateGeo.dispose();

    // ---- 6. Optional Hero Asymmetry: Left Watch Roof, Right Skinned Banner & Front Braziers ----
    let roofPeakY = bridgeTopY + L.parapetH + 0.18 * S;
    if (hasWatchRoofAndBraziers) {
        // 6A. Left Tower Flared Watch Roof (+X)
        const leftX = L.towerCenterX;
        const deckY = towerTopY + 0.18 * S;
        const postH = 0.72 * S;
        const roofBaseY = deckY + postH - 0.04 * S;
        const postOffX = towerTopW * 0.36;
        const postOffZ = towerTopD * 0.36;
        const rPostGeo = makeRoundedBox(0.16 * S, postH + 0.06 * S, 0.16 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rp = makeMesh(`watch_roof_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rPostGeo, matTimber);
                rp.position.set(leftX + sx * postOffX, deckY + postH * 0.5, sz * postOffZ);
                animGroup.add(rp);
            }
        }
        rPostGeo.dispose();

        const watchRoof = markNamedPart(makeMesh('watch_tower_flared_roof', makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        watchRoof.position.set(leftX, roofBaseY, 0);
        animGroup.add(watchRoof);

        const ridgeCap = makeMesh('watch_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.5)), matBrass);
        ridgeCap.position.set(leftX, roofBaseY + L.roofPitchH + 0.05 * S, 0);
        animGroup.add(ridgeCap);

        const gHalfD = towerTopD * 0.42;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(towerTopW * 0.40, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`watch_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            g.position.set(leftX + sgn * (towerTopW * 0.36), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.10 * S, 0.06 * S], [0.04 * S, 0.16 * S], [0.08 * S, 0.24 * S], [0.02 * S, 0.44 * S], [0, 0.48 * S]], 10);
        const finial = makeMesh('watch_roof_finial', finialGeo, matBrass);
        finial.position.set(leftX, roofBaseY + L.roofPitchH + 0.10 * S, 0);
        animGroup.add(finial);
        roofPeakY = roofBaseY + L.roofPitchH + 0.58 * S;

        // 6B. Right Tower Signal Lantern & Skinned Faction Banner (-X)
        const rightX = -L.towerCenterX;
        const poleH = 2.05 * S;
        const poleBaseY = towerTopY + 0.14 * S;
        const poleGeo = makeLatheProfile([[0, 0], [L.rPole * 1.8, 0.08 * S], [L.rPole, 0.16 * S], [L.rPole * 0.85, poleH], [L.rPole * 1.5, poleH + 0.08 * S], [0, poleH + 0.18 * S]], 10);
        const flagpole = markNamedPart(makeMesh('tower_flagpole', poleGeo, matIron));
        flagpole.position.set(rightX - 0.18 * S, poleBaseY, -0.18 * S);
        animGroup.add(flagpole);

        const bannerPivot = markNamedPart(makeBonePivot('banner_pivot', animGroup, [rightX - 0.18 * S, poleBaseY + poleH - 0.16 * S, -0.18 * S], {
            role: 'cloth_banner', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-18, 18] }
        }));
        makeStrutBetween('banner_crossbar', [0, 0, 0], [-0.92 * S, 0, 0], 0.024 * S, matBrass, { parent: bannerPivot, embed: 0.02 * S });
        const bannerGeo = makeSubdividedSheet(0.84 * S, 0.54 * S, 0.028 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.82, curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        bannerGeo.translate(-0.46 * S, 0, 0);
        bindAutoSkinByAxis('faction_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });

        // Right-tower corner signal beacon lantern
        const beaconPost = makeMesh('signal_beacon_stand', makeRoundedBox(0.24 * S, 0.56 * S, 0.24 * S, 0.04 * S, 1, 2.5), matStoneDark);
        beaconPost.position.set(rightX + 0.28 * S, poleBaseY + 0.28 * S, 0.28 * S);
        const beaconCore = makeMesh('signal_beacon_glow', makeRoundedBox(0.22 * S, 0.26 * S, 0.22 * S, 0.04 * S, 1, 2.4), matGlow, false);
        beaconCore.position.set(rightX + 0.28 * S, poleBaseY + 0.68 * S, 0.28 * S);
        const beaconCap = makeMesh('signal_beacon_cap', makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.03 * S, 1, 2.5), matIron);
        beaconCap.position.set(rightX + 0.28 * S, poleBaseY + 0.84 * S, 0.28 * S);
        animGroup.add(beaconPost, beaconCore, beaconCap);

        // 6C. Twin Flanking Front Plinth Braziers (strictly clamped inside plinth footprint)
        const brazPedGeo = makeRoundedBox(0.46 * S, 0.54 * S, 0.46 * S, 0.05 * S, 2, 2.45, 0.86);
        const brazBowlGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.26 * S, 0.16 * S], [0.22 * S, 0.20 * S], [0, 0.14 * S]], 10);
        const brazEmberGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
        const brazZ = Math.min(L.plinthD * 0.5 - 0.38 * S, L.towerD * 0.5 + 0.62 * S);
        const brazX = Math.min(L.plinthW * 0.5 - 0.38 * S, L.archW * 0.5 + 0.44 * S);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ped = makeMesh(`brazier_pedestal_${tag}`, brazPedGeo, matStoneDark);
            ped.position.set(sgn * brazX, L.plinthH + 0.27 * S, brazZ);
            const bowl = makeMesh(`brazier_bowl_${tag}`, brazBowlGeo, matIron);
            bowl.position.set(sgn * brazX, L.plinthH + 0.52 * S, brazZ);
            const ember = makeMesh(`brazier_ember_${tag}`, brazEmberGeo, matGlow, false);
            ember.position.set(sgn * brazX, L.plinthH + 0.68 * S, brazZ);
            animGroup.add(ped, bowl, ember);
        }
        brazPedGeo.dispose(); brazBowlGeo.dispose(); brazEmberGeo.dispose();
    }

    // ---- 7. Standard Sockets & Game-Ready Open-Arch Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH + L.roadH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [hasWatchRoofAndBraziers ? L.towerCenterX : 0, roofPeakY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [-L.towerCenterX, towerTopY + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, bridgeTopY + 0.20 * S, L.bridgeD * 0.5], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(towerMeshes.l, { name: 'col_tower_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerMeshes.r, { name: 'col_tower_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bridgeMain, { name: 'col_bridge_top', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_portcullis_gate',
        type: 'box',
        parentNode: portcullisOffset,
        center: [0, L.portcullisH * 0.5 + 0.08 * S, 0.02 * S],
        halfExtents: [L.portcullisW * 0.5, L.portcullisH * 0.5, 0.09 * S],
        layer: 'mechanism'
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