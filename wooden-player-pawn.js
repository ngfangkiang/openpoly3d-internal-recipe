// Asset: wooden_player_pawn | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'wooden_player_pawn',
    name: 'Wooden Player Pawn',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token', 'player_marker'],
    sceneTags: ['pawn', 'boardgame', 'wooden', 'token', 'chess', 'tabletop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        playerColor: { type: 'select', group: 'style', default: 'crimson', options: ['crimson', 'cobalt', 'emerald', 'amber', 'natural'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pawnHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        crownStyle: { type: 'select', group: 'structure', default: 'classic_orb', options: ['classic_orb', 'laurel_crown', 'captain_cap'] },
        hasBrassTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Crimson Pawn',
            values: { playerColor: 'crimson', accentColor: '', pawnHeight: 0.44, crownStyle: 'classic_orb', hasBrassTrim: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Starter Piece',
            values: { playerColor: 'natural', accentColor: '', pawnHeight: 0.34, crownStyle: 'classic_orb', hasBrassTrim: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Champion Pawn',
            values: { playerColor: 'cobalt', accentColor: '', pawnHeight: 0.54, crownStyle: 'laurel_crown', hasBrassTrim: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active Turn Glow',
            values: { playerColor: 'emerald', accentColor: '#00E5FF', pawnHeight: 0.46, crownStyle: 'captain_cap', hasBrassTrim: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Carved Captain Token',
            values: { playerColor: 'amber', accentColor: '#FF9E2C', pawnHeight: 0.42, crownStyle: 'captain_cap', hasBrassTrim: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['carved_wooden_dice_pair', 'hex_board_tile_tray', 'brass_turn_hourglass', 'wooden_resource_meeple'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const playerColor = pick(options.playerColor, ['crimson', 'cobalt', 'emerald', 'amber', 'natural'], 'crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pawnHeight = clamp(options.pawnHeight, 0.34, 0.56, 0.44);
    const crownStyle = pick(options.crownStyle, ['classic_orb', 'laurel_crown', 'captain_cap'], 'classic_orb');
    const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ playerColor, accentColor, pawnHeight, crownStyle, hasBrassTrim, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: hasBrassTrim ? 'rare' : 'common'
    });

    const PALETTES = {
        crimson: { wood: '#B83A44', darkWood: '#6E2B2A', felt: '#2E5B3E', core: '#FF5A6E', label: 'P1' },
        cobalt: { wood: '#2E66B8', darkWood: '#233F6E', felt: '#8C2D38', core: '#40C4FF', label: 'P2' },
        emerald: { wood: '#2F8254', darkWood: '#1E4D36', felt: '#7A3528', core: '#3BF5A0', label: 'P3' },
        amber: { wood: '#D1872C', darkWood: '#75461B', felt: '#2C4E6B', core: '#FFD15C', label: 'P4' },
        natural: { wood: '#B88450', darkWood: '#6E4726', felt: '#2E6F40', core: '#FF9E2C', label: 'P1' }
    };
    const pal = PALETTES[playerColor] || PALETTES.crimson;
    const coreHex = resolveHex(accentColor, pal.core);

    const H = pawnHeight * S;
    const L = strictLayout({
        S,
        H,
        feltH: 0.012 * S,
        baseH: H * 0.19,
        bodyBotY: 0.012 * S + H * 0.19,
        bodyH: H * 0.43,
        neckY: 0.012 * S + H * 0.62,
        collarH: H * 0.075,
        neckTopY: 0.012 * S + H * 0.695,
        rHead: H * 0.165,
        headCenterY: 0.012 * S + H * 0.695 + H * 0.145,
        headTopY: 0.012 * S + H * 0.695 + H * 0.145 + H * 0.155,
        rBase: H * 0.305,
        rWaistBase: H * 0.225,
        rBellyMid: H * 0.162,
        rNeck: H * 0.095,
        rCollar: H * 0.152,
        rBoss: H * 0.068,
        rGem: 0.024 * S
    });

    const matWood = makeMat('mat_pawn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.52, metalness: 0.02, microKind: 'wood', aoMode: 'warm', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_pawn_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matFelt = makeMat('mat_pawn_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pawn_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_pawn_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pawn_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.darkWood;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? r * 0.52 : r * 0.23;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad - h * 0.04;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#6E4726';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, cx, cy + h * 0.27, w * 0.52);
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.playerColor] || PALETTES.crimson;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_pawn_wood) matByName.mat_pawn_wood.color.set(p.wood);
        if (matByName.mat_pawn_dark_wood) matByName.mat_pawn_dark_wood.color.set(p.darkWood);
        if (matByName.mat_pawn_felt) matByName.mat_pawn_felt.color.set(p.felt);
        if (matByName.mat_pawn_core) {
            matByName.mat_pawn_core.color.set(g);
            setDayEmissive(matByName.mat_pawn_core, g, 0.18);
            setNightEmissive(matByName.mat_pawn_core, g, 1.45);
        }
    });

    // 1. Primary Turned Wooden Massing (Watertight Lathe Profiles)
    const feltGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.95, L.feltH], [0, L.feltH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('pawn_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.feltH - 0.002 * S],
        [L.rBase * 0.98, L.feltH - 0.002 * S],
        [L.rBase * 1.03, L.feltH + L.baseH * 0.22],
        [L.rBase * 1.01, L.feltH + L.baseH * 0.48],
        [L.rBase * 0.89, L.feltH + L.baseH * 0.70],
        [L.rBase * 0.93, L.feltH + L.baseH * 0.84],
        [L.rWaistBase, L.bodyBotY],
        [0, L.bodyBotY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_foot_plinth', plinthGeo, matWood)));
    plinthGeo.dispose();

    const bodyGeo = makeLatheProfile([
        [0, L.bodyBotY - 0.012 * S],
        [L.rWaistBase * 0.96, L.bodyBotY - 0.012 * S],
        [L.rWaistBase * 0.92, L.bodyBotY + L.bodyH * 0.14],
        [L.rBellyMid * 1.12, L.bodyBotY + L.bodyH * 0.36],
        [L.rBellyMid * 0.96, L.bodyBotY + L.bodyH * 0.62],
        [L.rNeck * 1.14, L.bodyBotY + L.bodyH * 0.84],
        [L.rNeck, L.neckY + 0.008 * S],
        [0, L.neckY + 0.008 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pawn_body_spindle', bodyGeo, matWood)));
    bodyGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckY - 0.006 * S],
        [L.rNeck * 0.96, L.neckY - 0.006 * S],
        [L.rCollar, L.neckY + L.collarH * 0.38],
        [L.rCollar * 0.98, L.neckY + L.collarH * 0.72],
        [L.rNeck * 1.08, L.neckTopY + 0.006 * S],
        [0, L.neckTopY + 0.006 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('pawn_neck_collar_wood', collarGeo, matWood)));
    collarGeo.dispose();

    const headPts = [];
    const headSegs = 14;
    for (let i = 0; i <= headSegs; i++) {
        const theta = -Math.PI * 0.5 + (i / headSegs) * Math.PI;
        const rx = i === 0 || i === headSegs ? 0 : Math.cos(theta) * L.rHead;
        const ry = L.headCenterY + Math.sin(theta) * (L.rHead * 0.94);
        headPts.push([Math.max(0, rx), ry]);
    }
    const headGeo = makeLatheProfile(headPts, 24);
    animGroup.add(markNamedPart(makeMesh('pawn_head_orb', headGeo, matWood)));
    headGeo.dispose();

    // 2. Secondary Accents, Front Emblem Boss & Rear Craft Stamp
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyBotY + L.bodyH * 0.06],
        [L.rWaistBase * 0.99, L.bodyBotY + L.bodyH * 0.06],
        [L.rWaistBase * 1.02, L.bodyBotY + L.bodyH * 0.12],
        [L.rWaistBase * 0.98, L.bodyBotY + L.bodyH * 0.18],
        [0, L.bodyBotY + L.bodyH * 0.18]
    ], 22));
    animGroup.add(makeMesh('pawn_mid_band_wood', midBandGeo, matDarkWood));
    midBandGeo.dispose();

    const bossY = L.bodyBotY + L.bodyH * 0.36;
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rBoss * 1.02, -0.018 * S],
        [L.rBoss * 1.02, 0.012 * S],
        [L.rBoss * 0.88, 0.020 * S],
        [0, 0.020 * S]
    ], 18));
    bossGeo.rotateX(Math.PI * 0.5);
    const frontBoss = markNamedPart(makeMesh('pawn_front_boss', bossGeo, matDarkWood));
    frontBoss.position.set(0, bossY, L.rBellyMid * 1.04);
    animGroup.add(frontBoss);
    bossGeo.dispose();

    const decalD = L.rBoss * 1.56;
    mountSurfaceDecal('pawn_front_emblem', frontBoss, matCrestDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backTabGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.3);
    const backTab = makeMesh('pawn_back_tab', backTabGeo, matDarkWood);
    backTab.position.set(0, bossY - 0.018 * S, -(L.rBellyMid * 1.04));
    animGroup.add(backTab);
    backTabGeo.dispose();

    // 3. Standard Energy Core Pivot (Top Finial Gem)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.headTopY + 0.014 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    markNamedPart(corePivot);

    const finialCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headTopY - 0.018 * S],
        [L.rGem * 1.25, L.headTopY - 0.018 * S],
        [L.rGem * 1.38, L.headTopY + 0.004 * S],
        [L.rGem * 1.05, L.headTopY + 0.010 * S],
        [0, L.headTopY + 0.002 * S]
    ], 14));
    animGroup.add(makeMesh('pawn_finial_cup', finialCupGeo, hasBrassTrim ? matBrass : matDarkWood));
    finialCupGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(1.0, 1.28, 1.0);
    corePivot.add(markNamedPart(makeMesh('pawn_core_gem', gemGeo, matCore)));
    gemGeo.dispose();

    // 4. Structure Knob: Crown Style Variants
    if (crownStyle === 'classic_orb') {
        const pipGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pip = makeMesh(`pawn_collar_pip_${i + 1}`, pipGeo, hasBrassTrim ? matBrass : matDarkWood);
            pip.position.set(Math.cos(ang) * (L.rCollar * 0.96), L.neckY + L.collarH * 0.52, Math.sin(ang) * (L.rCollar * 0.96));
            animGroup.add(pip);
        }
        pipGeo.dispose();
    } else if (crownStyle === 'laurel_crown') {
        const rCrown = L.rHead * 0.78;
        const crownY = L.headCenterY + L.rHead * 0.58;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownY - 0.014 * S],
            [rCrown * 1.02, crownY - 0.014 * S],
            [rCrown * 1.06, crownY + 0.014 * S],
            [rCrown * 0.88, crownY + 0.014 * S],
            [0, crownY - 0.006 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('pawn_crown_band', bandGeo, hasBrassTrim ? matBrass : matDarkWood)));
        bandGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.5, 0.45));
        const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI * 2) / 6;
            const c = Math.cos(ang), s = Math.sin(ang);
            const spike = makeMesh(`pawn_crown_point_${i + 1}`, spikeGeo, hasBrassTrim ? matBrass : matDarkWood);
            spike.position.set(c * rCrown * 0.98, crownY + 0.024 * S, s * rCrown * 0.98);
            spike.rotation.set(0, -ang + Math.PI * 0.5, 0);
            spike.rotateX(-0.22);
            animGroup.add(spike);

            const bead = makeMesh(`pawn_crown_bead_${i + 1}`, beadGeo, matCore);
            bead.position.set(c * (rCrown * 1.08), crownY + 0.048 * S, s * (rCrown * 1.08));
            animGroup.add(bead);
        }
        spikeGeo.dispose();
        beadGeo.dispose();
    } else {
        const capY = L.headCenterY + L.rHead * 0.50;
        const brimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [L.rHead * 1.24, -0.006 * S],
            [L.rHead * 1.28, 0.012 * S],
            [L.rHead * 0.90, 0.022 * S],
            [0, 0.014 * S]
        ], 20, [1.0, 1.0, 1.16]));
        const brim = markNamedPart(makeMesh('pawn_cap_brim', brimGeo, matDarkWood));
        brim.position.set(0, capY, 0.008 * S);
        brim.rotation.set(-0.08, 0, 0.06);
        animGroup.add(brim);
        brimGeo.dispose();

        const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHead * 1.35, 0.020 * S, L.rHead * 0.65, 0.008 * S, 2, 2.2));
        const visor = makeMesh('pawn_cap_visor', visorGeo, hasBrassTrim ? matBrass : matFelt);
        visor.position.set(0, capY - 0.004 * S, L.rHead * 0.88);
        visor.rotation.set(0.14, 0, 0.06);
        animGroup.add(visor);
        visorGeo.dispose();

        const btnGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const btn = makeMesh(`pawn_cap_button_${side}`, btnGeo, hasBrassTrim ? matBrass : matCore);
            btn.position.set(sgn * L.rHead * 0.94, capY + 0.010 * S, L.rHead * 0.32);
            animGroup.add(btn);
        }
        btnGeo.dispose();
    }

    // 5. Structure Knob: Heirloom Brass Hardware vs Minimalist Woodcraft Trim
    if (hasBrassTrim) {
        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.feltH + L.baseH * 0.14],
            [L.rBase * 1.06, L.feltH + L.baseH * 0.14],
            [L.rBase * 1.07, L.feltH + L.baseH * 0.36],
            [L.rBase * 1.02, L.feltH + L.baseH * 0.44],
            [0, L.feltH + L.baseH * 0.44]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('pawn_brass_ferrule', ferruleGeo, matBrass)));
        ferruleGeo.dispose();

        const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.neckY + L.collarH * 0.20],
            [L.rCollar * 1.05, L.neckY + L.collarH * 0.24],
            [L.rCollar * 1.06, L.neckY + L.collarH * 0.56],
            [L.rCollar * 0.98, L.neckY + L.collarH * 0.64],
            [0, L.neckY + L.collarH * 0.64]
        ], 22));
        animGroup.add(markNamedPart(makeMesh('pawn_brass_neck_ring', neckRingGeo, matBrass)));
        neckRingGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBoss * 0.92, -0.006 * S],
            [L.rBoss * 1.14, -0.006 * S],
            [L.rBoss * 1.14, 0.015 * S],
            [L.rBoss * 0.92, 0.017 * S]
        ], 18));
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = makeMesh('pawn_brass_medallion_bezel', bezelGeo, matBrass);
        bezel.position.set(0, bossY, L.rBellyMid * 1.04);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        const rivetY = L.feltH + L.baseH * 0.28;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI * 2) / 6;
            const rivet = makeMesh(`pawn_brass_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ang) * (L.rBase * 1.06), rivetY, Math.sin(ang) * (L.rBase * 1.06));
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.4));
        const backPlate = makeMesh('pawn_brass_back_plate', backPlateGeo, matBrass);
        backPlate.position.set(0, bossY - 0.018 * S, -(L.rBellyMid * 1.04 + 0.010 * S));
        animGroup.add(backPlate);
        backPlateGeo.dispose();
    } else {
        const woodFootTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.feltH + L.baseH * 0.18],
            [L.rBase * 1.045, L.feltH + L.baseH * 0.20],
            [L.rBase * 1.045, L.feltH + L.baseH * 0.36],
            [0, L.feltH + L.baseH * 0.38]
        ], 22));
        animGroup.add(makeMesh('pawn_wood_foot_trim', woodFootTrimGeo, matDarkWood));
        woodFootTrimGeo.dispose();

        const woodNeckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.neckY + L.collarH * 0.24],
            [L.rCollar * 1.03, L.neckY + L.collarH * 0.30],
            [L.rCollar * 1.03, L.neckY + L.collarH * 0.52],
            [0, L.neckY + L.collarH * 0.58]
        ], 20));
        animGroup.add(makeMesh('pawn_wood_neck_ring', woodNeckRingGeo, matFelt));
        woodNeckRingGeo.dispose();
    }

    // 6. Standard Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.H * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pawn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}