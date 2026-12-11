// Asset: viking_fortress_gate | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Walkthrough Viking fortress gatehouse with twin stone-and-timber towers, articulated double doors,
// optional flared dragon-prow watch roof & braziers, asymmetric clan banner, and 512px Norse motifs.

export const meta = {
    id: 'viking_fortress_gate',
    name: 'Viking Fortress Gate',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_gate', 'hinged_double_doors', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['viking', 'nordic', 'gate', 'fortress', 'palisade', 'archway', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fjord_timber', options: ['fjord_timber', 'frost_iron', 'blood_clan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasWatchRoofAndBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fjord Fortress Gate',
            values: { colorway: 'fjord_timber', accentColor: '', gateWidth: 5.2, hasWatchRoofAndBraziers: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Palisade Gate',
            values: { colorway: 'fjord_timber', accentColor: '', gateWidth: 4.4, hasWatchRoofAndBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Jarldom Great Gate',
            values: { colorway: 'blood_clan', accentColor: '', gateWidth: 6.0, hasWatchRoofAndBraziers: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Brazier Watch Night',
            values: { colorway: 'frost_iron', accentColor: '#FF9E2C', gateWidth: 5.6, hasWatchRoofAndBraziers: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Rampart Gate',
            values: { colorway: 'blood_clan', accentColor: '#FF9E2C', gateWidth: 5.6, hasWatchRoofAndBraziers: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['viking_longhouse_hall', 'viking_watchtower_beacon', 'viking_palisade_wall', 'viking_war_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fjord_timber', 'frost_iron', 'blood_clan'], 'fjord_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateWidth = clamp(options.gateWidth, 4.4, 6.0, 5.2);
    const hasWatchRoofAndBraziers = options.hasWatchRoofAndBraziers !== undefined ? Boolean(options.hasWatchRoofAndBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateWidth, hasWatchRoofAndBraziers, openAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fjord_timber: {
            timber: '#8C5B34', timberDark: '#5A381E', stone: '#737C88', roof: '#3B4E5E',
            cloth: '#2B5E8C', iron: '#3A414A', brass: '#D4A24C', moss: '#4F8F46', glow: '#FF9E2C'
        },
        frost_iron: {
            timber: '#7A614A', timberDark: '#4D3D30', stone: '#86929E', roof: '#4A5B6B',
            cloth: '#336B99', iron: '#444E5A', brass: '#C9A86A', moss: '#6B9982', glow: '#FFB84D'
        },
        blood_clan: {
            timber: '#7D4A28', timberDark: '#4A2B16', stone: '#686E78', roof: '#4B3632',
            cloth: '#A82E38', iron: '#343940', brass: '#DEA642', moss: '#4A7D3F', glow: '#FF8A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fjord_timber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalW = gateWidth * S;
    const towerW = clamp(totalW * 0.27, 1.15 * S, 1.58 * S, 1.38 * S);
    const passageW = Math.max(1.95 * S, totalW - towerW * 2);
    const towerX = passageW * 0.5 + towerW * 0.5;

    const L = strictLayout({
        S,
        totalW,
        plinthW: totalW + 1.15 * S,
        plinthH: 0.24 * S,
        plinthD: 3.35 * S,
        towerW,
        towerD: 1.78 * S,
        stoneBaseH: 1.42 * S,
        upperTimberH: 1.92 * S,
        towerX,
        passageW,
        passageHalfW: passageW * 0.5,
        archTopY: 2.52 * S,
        lintelH: 0.54 * S,
        lintelD: 1.56 * S,
        catwalkY: 3.34 * S,
        roofW: totalW + 0.62 * S,
        roofD: 2.58 * S,
        pitchH: 1.48 * S,
        roofThick: 0.16 * S,
        roofSag: (roleProfile.roofSag || 0.08) * S,
        doorH: 2.34 * S,
        doorLeafW: passageW * 0.485,
        doorThick: 0.15 * S,
        openRad: openAmount * (Math.PI * 0.52),
        rShield: 0.36 * S,
        rLog: 0.11 * S,
        rBowl: 0.27 * S
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_gate_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_gate_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.02
    });
    const matRoof = makeMat('mat_gate_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.64, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matCloth = makeMat('mat_gate_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_gate_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matEmber = makeMat('mat_gate_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_gate_shield_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx2d.fillStyle = pal.cloth;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EFE6D5';
        for (let i = 0; i < 8; i += 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, r, (i * Math.PI) / 4, ((i + 1) * Math.PI) / 4);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.timberDark;
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.46, metalness: 0.14 });

    const matRuneDecal = makeCanvasDecal('mat_gate_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timberDark, primaryColor: pal.brass, accentColor: pal.cloth
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        const rx = w * 0.5, ry = h * 0.5, rh = h * 0.24;
        ctx2d.beginPath();
        ctx2d.moveTo(rx, ry - rh);
        ctx2d.lineTo(rx, ry + rh);
        ctx2d.moveTo(rx - rh * 0.55, ry - rh * 0.45);
        ctx2d.lineTo(rx + rh * 0.55, ry + rh * 0.45);
        ctx2d.moveTo(rx + rh * 0.55, ry - rh * 0.45);
        ctx2d.lineTo(rx - rh * 0.55, ry + rh * 0.45);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.16,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fjord_timber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.timber);
        if (matByName.mat_gate_timber_dark) matByName.mat_gate_timber_dark.color.set(p.timberDark);
        if (matByName.mat_gate_roof) matByName.mat_gate_roof.color.set(p.roof);
        if (matByName.mat_gate_cloth) matByName.mat_gate_cloth.color.set(p.cloth);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_moss) matByName.mat_gate_moss.color.set(p.moss);
        if (matByName.mat_gate_ember) {
            matByName.mat_gate_ember.color.set(g);
            setDayEmissive(matByName.mat_gate_ember, g, 0.28);
            setNightEmissive(matByName.mat_gate_ember, g, 1.55);
        }
        if (matByName.mat_gate_rune_decal) {
            setDayEmissive(matByName.mat_gate_rune_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_gate_rune_decal, g, 0.85);
        }
    });

    // ---- 1. Ground Plinth & Flagstone Passage ----
    const plinth = markNamedPart(makeMesh(
        'gate_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roadDeck = makeMesh(
        'gate_cobble_road',
        makeRoundedBox(L.passageW + 0.34 * S, 0.07 * S, L.plinthD - 0.16 * S, 0.025 * S, 2, 2.5),
        matTimberDark
    );
    roadDeck.position.set(0, L.plinthH + 0.025 * S, 0);
    animGroup.add(roadDeck);

    const flagGeo = makeRoundedBox(0.54 * S, 0.045 * S, 0.44 * S, 0.018 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const fz = (-0.95 + i * 0.63) * S;
        for (const sx of [-1, 1]) {
            const slab = makeMesh(`gate_flagstone_${i}_${sx > 0 ? 'l' : 'r'}`, flagGeo, matStone);
            slab.position.set(sx * (0.34 + (i % 2) * 0.08) * S, L.plinthH + 0.055 * S, fz);
            slab.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(slab);
        }
    }
    flagGeo.dispose();

    // ---- 2. Twin Stone-and-Timber Gate Towers ----
    const towerBaseY = L.plinthH - 0.02 * S;
    const upperBaseY = towerBaseY + L.stoneBaseH - 0.04 * S;
    const towerTopY = upperBaseY + L.upperTimberH;

    const stoneBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.stoneBaseH, L.towerD, 0.07 * S, 2, 2.45, 0.92));
    const stoneCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.12 * S, 0.22 * S, L.towerD + 0.12 * S, 0.04 * S, 2, 2.5));
    const upperTimberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.90, L.upperTimberH, L.towerD * 0.90, 0.06 * S, 2, 2.45, 0.93));
    const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.94, 0.11 * S, L.towerD * 0.94, 0.02 * S, 1, 2.6));
    const postLogGeo = makeLatheProfile([
        [0, 0], [L.rLog, 0], [L.rLog * 0.96, L.upperTimberH * 0.86],
        [L.rLog * 0.88, L.upperTimberH * 0.92], [0, L.upperTimberH + 0.24 * S]
    ], 10);
    const shieldDiskGeo = makeLatheProfile([
        [0, 0], [L.rShield, 0], [L.rShield, 0.055 * S], [L.rShield * 0.94, 0.07 * S], [0, 0.07 * S]
    ], 16);
    const shieldBossGeo = makeLatheProfile([
        [0, 0], [L.rShield * 0.28, 0], [L.rShield * 0.24, 0.045 * S], [L.rShield * 0.12, 0.078 * S], [0, 0.085 * S]
    ], 12);

    const towerNodesL = [];
    const towerNodesR = [];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.towerX;
        const bucket = side === 'l' ? towerNodesL : towerNodesR;

        const baseMesh = markNamedPart(makeMesh(`tower_stone_base_${side}`, stoneBaseGeo, matStone));
        baseMesh.position.set(tx, towerBaseY + L.stoneBaseH * 0.5, 0);
        animGroup.add(baseMesh);
        bucket.push(baseMesh);

        const collar = makeMesh(`tower_stone_collar_${side}`, stoneCollarGeo, matStone);
        collar.position.set(tx, towerBaseY + L.stoneBaseH - 0.08 * S, 0);
        animGroup.add(collar);
        bucket.push(collar);

        const upperMesh = markNamedPart(makeMesh(`tower_timber_upper_${side}`, upperTimberGeo, matTimber));
        upperMesh.position.set(tx, upperBaseY + L.upperTimberH * 0.5, 0);
        animGroup.add(upperMesh);
        bucket.push(upperMesh);

        const bandLow = makeMesh(`tower_iron_band_low_${side}`, ironBandGeo, matIron);
        bandLow.position.set(tx, upperBaseY + 0.42 * S, 0);
        const bandHigh = makeMesh(`tower_iron_band_high_${side}`, ironBandGeo, matIron);
        bandHigh.position.set(tx, upperBaseY + L.upperTimberH - 0.28 * S, 0);
        animGroup.add(bandLow, bandHigh);

        // Outer palisade logs flanking each tower
        for (let k = -1; k <= 1; k++) {
            const log = makeMesh(`tower_palisade_log_${side}_${k + 1}`, postLogGeo, k === 0 ? matTimberDark : matTimber);
            log.position.set(tx + sgn * (L.towerW * 0.48), upperBaseY - 0.12 * S, k * 0.44 * S);
            log.rotation.z = -sgn * (0.02 + (rand() - 0.5) * 0.02);
            animGroup.add(log);
            bucket.push(log);
        }

        // Front (+Z) and Back (-Z) Viking Round Shields with 512px clan decals
        for (const faceZ of [1, -1]) {
            const shieldY = upperBaseY + L.upperTimberH * 0.52;
            const shieldZ = faceZ * (L.towerD * 0.45 + 0.03 * S);
            const sh = makeMesh(`tower_shield_${side}_${faceZ > 0 ? 'f' : 'b'}`, shieldDiskGeo, matTimberDark);
            sh.position.set(tx, shieldY, shieldZ);
            sh.rotation.x = faceZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(sh);

            const boss = makeMesh(`tower_shield_boss_${side}_${faceZ > 0 ? 'f' : 'b'}`, shieldBossGeo, matBrass);
            boss.position.set(tx, shieldY, shieldZ + faceZ * 0.062 * S);
            boss.rotation.x = faceZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(boss);

            mountSurfaceDecal(`tower_shield_face_${side}_${faceZ > 0 ? 'f' : 'b'}`, sh, matShieldDecal, [L.rShield * 1.84, L.rShield * 1.84], {
                face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: sh
            });
        }
    }
    stoneBaseGeo.dispose(); stoneCollarGeo.dispose(); upperTimberGeo.dispose();
    ironBandGeo.dispose(); postLogGeo.dispose(); shieldDiskGeo.dispose(); shieldBossGeo.dispose();

    // ---- 3. Overhead Archway Lintel, Knee Braces & Battlement Catwalk ----
    const overheadNodes = [];
    const lintelCenterY = L.archTopY + L.lintelH * 0.5;
    const lintelBeam = markNamedPart(makeMesh(
        'gate_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.passageW + 0.48 * S, L.lintelH, L.lintelD, 0.055 * S, 2, 2.45)),
        matTimberDark
    ));
    lintelBeam.position.set(0, lintelCenterY, 0);
    animGroup.add(lintelBeam);
    overheadNodes.push(lintelBeam);

    const catwalkDeck = markNamedPart(makeMesh(
        'gate_catwalk_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.24 * S, 0.22 * S, L.towerD + 0.26 * S, 0.045 * S, 2, 2.45)),
        matTimber
    ));
    catwalkDeck.position.set(0, L.catwalkY, 0);
    animGroup.add(catwalkDeck);
    overheadNodes.push(catwalkDeck);

    // Front & Back carved rune lintel plaques
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.56 * S, 0.11 * S, 0.025 * S, 2, 2.5));
    const frontPlaque = markNamedPart(makeMesh('gate_rune_plaque_front', plaqueGeo, matTimber));
    frontPlaque.position.set(0, lintelCenterY + 0.04 * S, L.lintelD * 0.5 + 0.03 * S);
    const rearPlaque = makeMesh('gate_rune_plaque_rear', plaqueGeo, matTimber);
    rearPlaque.position.set(0, lintelCenterY + 0.04 * S, -(L.lintelD * 0.5 + 0.03 * S));
    animGroup.add(frontPlaque, rearPlaque);
    plaqueGeo.dispose();

    mountSurfaceDecal('gate_rune_decal_front', frontPlaque, matRuneDecal, [0.68 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('gate_rune_decal_rear', rearPlaque, matRuneDecal, [0.68 * S, 0.44 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Diagonal timber knee-braces supporting the overhead lintel
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `arch_knee_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.passageHalfW + 0.04 * S), L.archTopY - 0.62 * S, sz * (L.lintelD * 0.36)],
                [sx * (L.passageHalfW - 0.48 * S), L.archTopY + 0.06 * S, sz * (L.lintelD * 0.36)],
                0.075 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    // Front & rear parapet walls with chunky battlements
    const parapetBaseY = L.catwalkY + 0.10 * S;
    const parapetH = 0.58 * S;
    const parapetGeo = makeRoundedBox(L.totalW + 0.14 * S, parapetH, 0.18 * S, 0.03 * S, 2, 2.5);
    for (const sz of [1, -1]) {
        const para = makeMesh(`gate_parapet_${sz > 0 ? 'f' : 'b'}`, parapetGeo, matTimberDark);
        para.position.set(0, parapetBaseY + parapetH * 0.5, sz * (L.towerD * 0.5 + 0.02 * S));
        animGroup.add(para);
        overheadNodes.push(para);
    }
    parapetGeo.dispose();

    const merlonCount = Math.max(5, Math.round(gateWidth * 1.15));
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.30 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    for (let m = 0; m < merlonCount; m++) {
        const u = merlonCount > 1 ? (m / (merlonCount - 1)) * 2 - 1 : 0;
        const mx = u * (L.totalW * 0.46);
        for (const sz of [1, -1]) {
            const merlon = makeMesh(`gate_merlon_${sz > 0 ? 'f' : 'b'}_${m}`, merlonGeo, matTimber);
            merlon.position.set(mx, parapetBaseY + parapetH + 0.11 * S, sz * (L.towerD * 0.5 + 0.02 * S));
            animGroup.add(merlon);
        }
    }
    merlonGeo.dispose();

    // ---- 4. Articulated Double Viking Gate Doors (Zeroed Pivots + Offset Preview) ----
    const doorPivotY = L.plinthH + 0.06 * S;
    const doorLPivot = mountPivotAtLocal('door_l_pivot', animGroup, [L.passageHalfW - 0.03 * S, doorPivotY, 0], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    });
    const doorRPivot = mountPivotAtLocal('door_r_pivot', animGroup, [-(L.passageHalfW - 0.03 * S), doorPivotY, 0], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    });

    const doorLHost = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -L.openRad, 0] });
    const doorRHost = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, L.openRad, 0] });

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorH, L.doorThick, 0.03 * S, 2, 2.45));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW * 0.84, 0.12 * S, L.doorThick + 0.045 * S, 0.016 * S, 1, 2.6));
    const hingeKnuckleGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    const rRing = 0.11 * S;
    const ringPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.022 * S, 16, 8, { closed: true });
    const rivetGeo = makeRoundedBox(0.05 * S, 0.05 * S, L.doorThick + 0.075 * S, 0.015 * S, 1, 2.2);

    for (const [side, host, dir] of [['l', doorLHost, -1], ['r', doorRHost, 1]]) {
        const cx = dir * (L.doorLeafW * 0.5);
        const leaf = markNamedPart(makeMesh(`gate_door_leaf_${side}`, leafGeo, matTimber));
        leaf.position.set(cx, L.doorH * 0.5, 0);
        host.add(leaf);

        // Vertical timber center batten
        const batten = makeMesh(`gate_door_batten_${side}`, makeRoundedBox(0.14 * S, L.doorH - 0.06 * S, L.doorThick + 0.03 * S, 0.02 * S, 1, 2.5), matTimberDark);
        batten.position.set(dir * (L.doorLeafW - 0.10 * S), L.doorH * 0.5, 0);
        host.add(batten);

        // Forged iron straps + hinge knuckles + rivets
        for (const [si, fracY] of [[1, 0.25], [2, 0.75]]) {
            const sy = L.doorH * fracY;
            const strap = makeMesh(`gate_door_strap_${side}_${si}`, strapGeo, matIron);
            strap.position.set(dir * (L.doorLeafW * 0.44), sy, 0);
            host.add(strap);

            const knuckle = makeMesh(`gate_door_hinge_${side}_${si}`, hingeKnuckleGeo, matIron);
            knuckle.position.set(0, sy - 0.09 * S, 0);
            host.add(knuckle);

            for (const rf of [0.22, 0.52, 0.78]) {
                const rv = makeMesh(`gate_door_rivet_${side}_${si}_${Math.round(rf * 10)}`, rivetGeo, matBrass);
                rv.position.set(dir * (L.doorLeafW * rf), sy, 0);
                host.add(rv);
            }
        }

        // Front & back drop ring pulls
        for (const sz of [1, -1]) {
            const pull = makeMesh(`gate_door_ring_${side}_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
            pull.position.set(dir * (L.doorLeafW * 0.76), L.doorH * 0.48, sz * (L.doorThick * 0.5 + 0.038 * S));
            host.add(pull);
        }
    }
    leafGeo.dispose(); strapGeo.dispose(); hingeKnuckleGeo.dispose(); ringGeo.dispose(); rivetGeo.dispose();

    // ---- 5. Conditional Watchhouse Roof, Dragon Prows & Flanking Braziers ----
    let roofMountY = parapetBaseY + parapetH + 0.24 * S;

    if (hasWatchRoofAndBraziers) {
        const roofBaseY = parapetBaseY + parapetH + 0.46 * S;
        const postH = roofBaseY - L.catwalkY + 0.14 * S;
        const rRoofPost = 0.095 * S;
        const roofPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(rRoofPost * 2, postH, rRoofPost * 2, 0.025 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rp = makeMesh(`watch_roof_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, roofPostGeo, matTimberDark);
                rp.position.set(sx * (L.totalW * 0.44), L.catwalkY + postH * 0.5, sz * (L.towerD * 0.42));
                animGroup.add(rp);
                overheadNodes.push(rp);
            }
        }
        roofPostGeo.dispose();

        const roofMesh = markNamedPart(makeMesh(
            'gate_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);
        overheadNodes.push(roofMesh);

        const ridgeBeam = makeMesh(
            'gate_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.36 * S, 0.22 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
            matTimberDark
        );
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(ridgeBeam);
        overheadNodes.push(ridgeBeam);

        // Matched left/right timber gables using evalFlaredRoofY(..., 'x')
        const gHalfD = L.towerD * 0.44;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.totalW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`gate_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            gMesh.position.set(sgn * (L.totalW * 0.44), roofBaseY, 0);
            animGroup.add(gMesh);
        }
        gableGeo.dispose();

        // Sweeping Nordic dragon-prow finials at both ridge ends
        for (const sgn of [-1, 1]) {
            const prowPts = [
                [sgn * (L.roofW * 0.46), roofBaseY + L.pitchH + 0.02 * S, 0],
                [sgn * (L.roofW * 0.56), roofBaseY + L.pitchH + 0.34 * S, 0],
                [sgn * (L.roofW * 0.62), roofBaseY + L.pitchH + 0.66 * S, 0],
                [sgn * (L.roofW * 0.55), roofBaseY + L.pitchH + 0.84 * S, 0]
            ];
            const prow = markNamedPart(makeMesh(
                `gate_dragon_prow_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube(prowPts, [0.11 * S, 0.085 * S, 0.06 * S, 0.025 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
                matBrass
            ));
            animGroup.add(prow);
        }

        // Twin Flanking Stone Fire Braziers strictly inside plinth bounds
        const brazierZ = L.plinthD * 0.5 - 0.48 * S;
        const brazierPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.56 * S, 0.045 * S, 2, 2.45, 0.86));
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [L.rBowl * 0.55, 0], [L.rBowl * 0.88, 0.11 * S],
            [L.rBowl, 0.24 * S], [L.rBowl * 0.86, 0.25 * S], [L.rBowl * 0.66, 0.14 * S], [0, 0.12 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(L.rBowl * 0.68, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 });
        const flameGeo = makeSmoothBlob(L.rBowl * 0.46, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 0.78, scaleY: 1.38, scaleZ: 0.78 });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bx = clamp(sgn * L.towerX, -(L.plinthW * 0.5 - 0.34 * S), L.plinthW * 0.5 - 0.34 * S, sgn * L.towerX);
            const ped = markNamedPart(makeMesh(`brazier_pedestal_${side}`, brazierPedGeo, matStone));
            ped.position.set(bx, L.plinthH + 0.34 * S, brazierZ);
            const bowl = makeMesh(`brazier_bowl_${side}`, brazierBowlGeo, matIron);
            bowl.position.set(bx, L.plinthH + 0.68 * S, brazierZ);
            const ember = makeMesh(`brazier_ember_${side}`, emberGeo, matEmber, false);
            ember.position.set(bx, L.plinthH + 0.88 * S, brazierZ);
            const flame = makeMesh(`brazier_flame_${side}`, flameGeo, matEmber, false);
            flame.position.set(bx, L.plinthH + 1.05 * S, brazierZ);
            animGroup.add(ped, bowl, ember, flame);
        }
        brazierPedGeo.dispose(); brazierBowlGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();

        roofMountY = roofBaseY + L.pitchH + 0.20 * S;
    } else {
        // Open rampart alternative silhouette: spiked palisade stakes + rear watch ladder
        const stakeGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.072 * S, 0.52 * S], [0, 0.78 * S]
        ], 8);
        for (let k = -2; k <= 2; k++) {
            const stake = makeMesh(`rampart_stake_${k + 2}`, stakeGeo, matTimber);
            stake.position.set(k * (L.totalW * 0.18), parapetBaseY + parapetH - 0.06 * S, L.towerD * 0.5 + 0.02 * S);
            animGroup.add(stake);
        }
        stakeGeo.dispose();

        const ladX = L.towerX - L.towerW * 0.16;
        const ladBotZ = -(L.plinthD * 0.5 - 0.24 * S);
        const ladTopZ = -(L.towerD * 0.5 + 0.06 * S);
        for (const dx of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(
                `watch_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
                [ladX + dx, L.plinthH, ladBotZ],
                [ladX + dx, L.catwalkY + 0.08 * S, ladTopZ],
                0.036 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
            );
        }
        for (let r = 1; r <= 6; r++) {
            const t = r / 7;
            const ry = L.plinthH + t * (L.catwalkY - L.plinthH);
            const rz = ladBotZ + t * (ladTopZ - ladBotZ);
            makeStrutBetween(
                `watch_ladder_rung_${r}`,
                [ladX - 0.22 * S, ry, rz],
                [ladX + 0.22 * S, ry, rz],
                0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // ---- 6. Hero Asymmetry Accents (Right-Tower Clan War Banner & Left-Side Boulder/Moss Cluster) ----
    const bannerX = -(L.towerX + L.towerW * 0.44);
    const bannerZ = L.towerD * 0.36;
    const bannerTopY = towerTopY + 0.34 * S;
    makeStrutBetween('clan_banner_pole', [bannerX, L.plinthH, bannerZ], [bannerX, bannerTopY, bannerZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('clan_banner_crossbar', [bannerX - 0.30 * S, bannerTopY - 0.14 * S, bannerZ], [bannerX + 0.30 * S, bannerTopY - 0.14 * S, bannerZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const bannerMesh = markNamedPart(makeMesh(
        'clan_war_banner',
        makeSubdividedSheet(0.52 * S, 1.38 * S, 0.028 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        }),
        matCloth
    ));
    bannerMesh.position.set(bannerX, bannerTopY - 0.15 * S, bannerZ + 0.03 * S);
    animGroup.add(bannerMesh);

    const boulderGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.12 });
    const boulderA = makeMesh('gate_moss_boulder_a', boulderGeo, matStone);
    boulderA.position.set(L.plinthW * 0.5 - 0.42 * S, L.plinthH + 0.18 * S, -(L.plinthD * 0.5 - 0.44 * S));
    const mossTuft = makeMesh('gate_moss_tuft', makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.1 }), matMoss);
    mossTuft.position.set(L.plinthW * 0.5 - 0.56 * S, L.plinthH + 0.12 * S, L.plinthD * 0.5 - 0.46 * S);
    animGroup.add(boulderA, mossTuft);
    boulderGeo.dispose();

    // ---- 7. Standard Sockets & Walk-Through Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount_l', animGroup, [L.towerX + L.towerW * 0.52, upperBaseY + L.upperTimberH * 0.5, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['shield', 'prop_small']
    });
    addSocket('wall_mount_r', animGroup, [-(L.towerX + L.towerW * 0.52), upperBaseY + L.upperTimberH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['shield', 'prop_small']
    });

    addAutoCollider(towerNodesL, { name: 'col_gate_tower_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodesR, { name: 'col_gate_tower_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(overheadNodes, { name: 'col_gate_overhead', type: 'box', parentNode: animGroup, layer: 'architecture' });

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