// Asset: billiard_cue_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Freestanding artisan billiard cue rack with cues, sliding chalk drawer, brass abacus, and ball tray.

export const meta = {
    id: 'billiard_cue_rack',
    name: 'Billiard Cue Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_rack', 'openable_drawer', 'surface_placement'],
    sceneTags: ['billiard', 'pool', 'cue_rack', 'furniture', 'lounge', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_felt', options: ['mahogany_felt', 'oak_burgundy', 'ebony_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cueSlots: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasBallTrayAndRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Mahogany Club',
            values: { colorway: 'mahogany_felt', accentColor: '', cueSlots: 6, hasBallTrayAndRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Cue Stand',
            values: { colorway: 'oak_burgundy', accentColor: '', cueSlots: 4, hasBallTrayAndRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand 8-Cue Tournament',
            values: { colorway: 'ebony_navy', accentColor: '', cueSlots: 8, hasBallTrayAndRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Lounge Glow',
            values: { colorway: 'mahogany_felt', accentColor: '#FF9E2C', cueSlots: 6, hasBallTrayAndRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Slim 8-Cue Wall Rack',
            values: { colorway: 'oak_burgundy', accentColor: '#00E5FF', cueSlots: 8, hasBallTrayAndRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['billiard_pool_table', 'pub_bar_stool', 'vintage_dartboard_cabinet', 'brass_banker_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_felt', 'oak_burgundy', 'ebony_navy'], 'mahogany_felt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawSlots = clamp(options.cueSlots, 4, 8, 6);
    const cueSlots = Math.round(rawSlots / 2) * 2;
    const hasBallTrayAndRack = options.hasBallTrayAndRack !== undefined ? Boolean(options.hasBallTrayAndRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cueSlots, hasBallTrayAndRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.38);
    const bevSeg = clamp(roleProfile?.bevelSegments, 2, 3, 2);

    const PALETTES = {
        mahogany_felt: {
            wood: '#6E3B26', woodDark: '#4A2416', felt: '#1F6B48', metal: '#D4A24C',
            shade: '#1B5E3C', chalk: '#2D82C9', glow: '#FF9E2C'
        },
        oak_burgundy: {
            wood: '#9C6B3F', woodDark: '#6B4523', felt: '#7A2434', metal: '#D4A24C',
            shade: '#6E1E2E', chalk: '#3486C2', glow: '#FFB84D'
        },
        ebony_navy: {
            wood: '#333842', woodDark: '#21252C', felt: '#23447A', metal: '#B8C4D0',
            shade: '#1F3A68', chalk: '#4AA8E8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_felt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rackBaseW = (0.46 + cueSlots * 0.068) * S;
    const L = strictLayout({
        S,
        cueSlots,
        rackW: rackBaseW,
        rackD: 0.34 * S,
        footH: 0.065 * S,
        baseH: 0.21 * S,
        baseTopY: 0.275 * S,
        drawerW: rackBaseW - 0.14 * S,
        drawerH: 0.125 * S,
        drawerD: 0.24 * S,
        drawerY: 0.165 * S,
        drawerStroke: 0.18 * S,
        baseFrontZ: 0.155 * S,
        backW: rackBaseW - 0.11 * S,
        backH: 1.08 * S,
        backD: 0.042 * S,
        backZ: -0.115 * S,
        pilasterX: rackBaseW * 0.5 - 0.048 * S,
        pilasterBotY: 0.265 * S,
        pilasterTopY: 1.38 * S,
        clipRailY: 1.12 * S,
        cueZ: 0.088 * S,
        cueLen: 1.24 * S,
        crownY: 1.40 * S,
        crownTopY: 1.485 * S,
        rBall: 0.0285 * S,
        rCueButt: 0.0155 * S,
        rCueTip: 0.0068 * S,
        rFoot: 0.032 * S,
        rPilaster: 0.026 * S,
        rBead: 0.013 * S,
        openSlotIndex: Math.floor(cueSlots / 2)
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.68, metalness: 0.04 });
    const matMaple = makeMat('mat_cue_maple', 'wood_natural', { color: '#E2C285', roughness: 0.46, metalness: 0.02 });
    const matFelt = makeMat('mat_rack_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matShade = makeMat('mat_lamp_shade', 'primary_surface', { color: pal.shade, roughness: 0.18, metalness: 0.08 });
    const matChalk = makeMat('mat_billiard_chalk', 'stone_mineral', { color: pal.chalk, roughness: 0.90, metalness: 0.0 });
    const matIvory = makeMat('mat_ball_ivory', 'primary_surface', { color: '#FFF6E5', roughness: 0.10, metalness: 0.05 });
    const matEight = makeMat('mat_ball_eight', 'primary_surface', { color: '#1F232A', roughness: 0.10, metalness: 0.06 });
    const matRed = makeMat('mat_ball_red', 'primary_surface', { color: '#C93B4B', roughness: 0.10, metalness: 0.05 });
    const matBlue = makeMat('mat_ball_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.10, metalness: 0.05 });
    const matGold = makeMat('mat_ball_gold', 'primary_surface', { color: '#E5A93C', roughness: 0.10, metalness: 0.05 });
    const matGreen = makeMat('mat_ball_green', 'primary_surface', { color: '#2E8B57', roughness: 0.10, metalness: 0.05 });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_club_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1D14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.strokeStyle = '#E8C46A';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(64, h * 0.24);
        ctx.lineTo(126, h * 0.76);
        ctx.moveTo(126, h * 0.24);
        ctx.lineTo(64, h * 0.76);
        ctx.stroke();

        ctx.fillStyle = '#F7E3A8';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLUB BILLIARDS', w * 0.56, h * 0.42, w * 0.66);

        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('EST. 1928 · TOURNAMENT', w * 0.56, h * 0.70, w * 0.64);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_felt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_felt) matByName.mat_rack_felt.color.set(p.felt);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_billiard_chalk) matByName.mat_billiard_chalk.color.set(p.chalk);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.22);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
    });

    // 1. Base Plinth, Bun Feet & Hollow Drawer Carcass
    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.62, 0],
        [L.rFoot * 0.76, L.footH * 0.25],
        [L.rFoot, L.footH * 0.56],
        [L.rFoot * 0.78, L.footH * 0.88],
        [L.rFoot * 0.68, L.footH + 0.015 * S],
        [0, L.footH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.64, 0],
        [L.rFoot * 0.78, L.footH * 0.22],
        [0, L.footH * 0.22]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.065 * S);
            const fz = sz * (L.rackD * 0.5 - 0.062 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`rack_foot_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const baseFloor = makeMesh('rack_base_floor', makeRoundedBox(L.rackW, 0.036 * S, L.rackD, 0.010 * S, bevSeg, smoothVal), matWoodDark);
    baseFloor.position.set(0, L.footH + 0.018 * S, 0);
    const baseTop = markNamedPart(makeMesh('rack_base_top', makeRoundedBox(L.rackW + 0.024 * S, 0.038 * S, L.rackD + 0.024 * S, 0.012 * S, bevSeg, smoothVal), matWood));
    baseTop.position.set(0, L.baseTopY - 0.019 * S, 0);
    const baseBack = makeMesh('rack_base_back', makeRoundedBox(L.rackW - 0.04 * S, L.baseH - 0.03 * S, 0.032 * S, 0.008 * S, 1, 2.5), matWoodDark);
    baseBack.position.set(0, L.drawerY, -L.rackD * 0.5 + 0.018 * S);
    animGroup.add(baseFloor, baseTop, baseBack);

    const sideCheekW = 0.056 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`rack_base_cheek_${tag}`, makeRoundedBox(sideCheekW, L.baseH - 0.02 * S, L.rackD - 0.016 * S, 0.010 * S, bevSeg, smoothVal), matWood);
        cheek.position.set(sgn * (L.rackW * 0.5 - sideCheekW * 0.5 - 0.004 * S), L.drawerY, 0);
        animGroup.add(cheek);
    }

    const feltMat = markNamedPart(makeMesh('rack_base_felt_mat', makeRoundedBox(L.rackW - 0.10 * S, 0.008 * S, 0.13 * S, 0.004 * S, 1, 2.6), matFelt));
    feltMat.position.set(0, L.baseTopY + 0.004 * S, L.cueZ);
    animGroup.add(feltMat);

    // 2. Pull-Out Chalk & Accessory Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chalk_pivot', animGroup, [0, L.drawerY, L.baseFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_chalk_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_chalk_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);

    const drawerFelt = makeMesh('rack_drawer_felt_liner', makeRoundedBox(L.drawerW - 0.036 * S, 0.006 * S, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.6), matFelt);
    drawerFelt.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5 - 0.006 * S);

    const drawerFront = makeMesh(
        'rack_chalk_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, bevSeg, smoothVal)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.004 * S);

    const drawerPull = makeMesh(
        'rack_chalk_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerFelt, drawerFront, drawerPull);

    // Chalk cubes & spare brass bridge head inside drawer
    const chalkGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.004 * S, 1, 2.5);
    for (let c = 0; c < 3; c++) {
        const chalk = makeMesh(`drawer_chalk_cube_${c + 1}`, chalkGeo, matChalk);
        chalk.position.set((-0.075 + c * 0.042) * S, -L.drawerH * 0.28 + 0.015 * S, -L.drawerD * 0.44);
        chalk.rotation.y = (rand() - 0.5) * 0.14;
        drawerOff.add(chalk);
    }
    chalkGeo.dispose();

    const spareBridge = makeMesh('drawer_spare_bridge_head', makeRoundedBox(0.068 * S, 0.014 * S, 0.048 * S, 0.005 * S, 1, 2.5), matMetal);
    spareBridge.position.set(0.08 * S, -L.drawerH * 0.28 + 0.010 * S, -L.drawerD * 0.52);
    spareBridge.rotation.y = 0.22;
    drawerOff.add(spareBridge);

    // 3. Turned Side Pilasters, Recessed Backboard & Rear Joinery
    const pilasterH = L.pilasterTopY - L.pilasterBotY;
    const pilasterGeo = makeLatheProfile([
        [0, 0],
        [L.rPilaster * 1.18, 0],
        [L.rPilaster * 1.18, 0.045 * S],
        [L.rPilaster * 0.85, 0.075 * S],
        [L.rPilaster * 1.05, 0.11 * S],
        [L.rPilaster * 0.88, pilasterH * 0.45],
        [L.rPilaster * 1.12, pilasterH * 0.50],
        [L.rPilaster * 0.88, pilasterH * 0.55],
        [L.rPilaster * 0.92, pilasterH - 0.08 * S],
        [L.rPilaster * 1.16, pilasterH - 0.045 * S],
        [L.rPilaster * 1.16, pilasterH + 0.015 * S],
        [0, pilasterH + 0.015 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`rack_pilaster_${tag}`, pilasterGeo, matWood));
        pil.position.set(sgn * L.pilasterX, L.pilasterBotY, L.backZ + 0.015 * S);
        animGroup.add(pil);

        const sideRail = makeMesh(`rack_side_brace_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, 0.22 * S, 0.007 * S, 1, 2.5), matWoodDark);
        sideRail.position.set(sgn * L.pilasterX, L.clipRailY, -0.01 * S);
        animGroup.add(sideRail);
    }
    pilasterGeo.dispose();

    const backboard = markNamedPart(makeMesh(
        'rack_backboard_wainscot',
        makeRecessedPanel(L.backW, L.backH, L.backD, 0.048 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    backboard.position.set(0, L.baseTopY + L.backH * 0.5 - 0.010 * S, L.backZ);
    animGroup.add(backboard);

    const rearPanel = makeMesh(
        'rack_rear_service_panel',
        makeRecessedPanel(L.backW - 0.08 * S, L.backH - 0.14 * S, 0.018 * S, 0.032 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearPanel.position.set(0, L.baseTopY + L.backH * 0.5 - 0.010 * S, L.backZ - L.backD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    for (const cy of [0.46 * S, 1.16 * S]) {
        const cleat = makeMesh(`rack_rear_cleat_${cy > 0.8 * S ? 'top' : 'bot'}`, makeRoundedBox(L.backW - 0.04 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        cleat.position.set(0, cy, L.backZ - L.backD * 0.5 - 0.012 * S);
        animGroup.add(cleat);
    }

    // 4. Cue Clip Rail, Brass Clips, Butt Cups & Billiard Cues
    const clipRail = markNamedPart(makeMesh('rack_cue_clip_rail', makeRoundedBox(L.rackW - 0.04 * S, 0.046 * S, 0.056 * S, 0.010 * S, bevSeg, smoothVal), matWood));
    clipRail.position.set(0, L.clipRailY, L.cueZ - 0.022 * S);
    animGroup.add(clipRail);

    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rCueButt * 1.48, 0],
        [L.rCueButt * 1.54, 0.012 * S],
        [L.rCueButt * 1.32, 0.014 * S],
        [L.rCueButt * 1.24, 0.006 * S],
        [0, 0.006 * S]
    ], 10);

    const cueButtGeo = makeLatheProfile([
        [0, 0],
        [L.rCueButt * 0.92, 0],
        [L.rCueButt, 0.024 * S],
        [L.rCueButt * 0.98, 0.42 * S],
        [L.rCueButt * 0.74, 0.58 * S],
        [0, 0.58 * S]
    ], 10);
    const cueShaftGeo = makeLatheProfile([
        [0, 0.56 * S],
        [L.rCueButt * 0.74, 0.56 * S],
        [L.rCueTip * 1.08, L.cueLen - 0.028 * S],
        [L.rCueTip, L.cueLen - 0.008 * S],
        [0, L.cueLen - 0.008 * S]
    ], 10);
    const cueTipGeo = makeLatheProfile([
        [0, L.cueLen - 0.012 * S],
        [L.rCueTip * 1.02, L.cueLen - 0.012 * S],
        [L.rCueTip * 0.96, L.cueLen],
        [0, L.cueLen]
    ], 8);
    const cueRingGeo = makeLatheProfile([
        [0, 0.555 * S],
        [L.rCueButt * 0.80, 0.555 * S],
        [L.rCueButt * 0.80, 0.585 * S],
        [0, 0.585 * S]
    ], 10);

    const slotSpan = L.rackW - 0.20 * S;
    let openSlotX = 0;

    for (let i = 0; i < L.cueSlots; i++) {
        const t = L.cueSlots > 1 ? i / (L.cueSlots - 1) : 0.5;
        const sx = (t - 0.5) * slotSpan;
        if (i === L.openSlotIndex) openSlotX = sx;

        const cup = makeMesh(`rack_butt_cup_${i + 1}`, cupGeo, matMetal);
        cup.position.set(sx, L.baseTopY + 0.006 * S, L.cueZ);
        animGroup.add(cup);

        const clipBack = makeMesh(`rack_clip_mount_${i + 1}`, makeRoundedBox(0.026 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
        clipBack.position.set(sx, L.clipRailY, L.cueZ - 0.004 * S);
        animGroup.add(clipBack);

        for (const csgn of [-1, 1]) {
            const prong = makeMesh(`rack_clip_prong_${i + 1}_${csgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.005 * S, 0.020 * S, 0.024 * S, 0.002 * S, 1, 2.5), matMetal);
            prong.position.set(sx + csgn * 0.011 * S, L.clipRailY, L.cueZ + 0.006 * S);
            animGroup.add(prong);
        }

        if (i === L.openSlotIndex) continue;

        const cueGroup = new THREE.Group();
        cueGroup.name = `billiard_cue_${i + 1}`;
        cueGroup.position.set(sx, L.baseTopY + 0.010 * S, L.cueZ);
        cueGroup.rotation.z = (rand() - 0.5) * 0.014;

        const buttMat = i % 2 === 0 ? matWoodDark : matWood;
        const buttMesh = markNamedPart(makeMesh(`cue_butt_${i + 1}`, cueButtGeo, buttMat));
        const ringMesh = makeMesh(`cue_collar_${i + 1}`, cueRingGeo, matMetal);
        const shaftMesh = makeMesh(`cue_shaft_${i + 1}`, cueShaftGeo, matMaple);
        const tipMesh = makeMesh(`cue_tip_${i + 1}`, cueTipGeo, i === L.cueSlots - 1 ? matMetal : matChalk);
        cueGroup.add(buttMesh, ringMesh, shaftMesh, tipMesh);

        if (i === L.cueSlots - 1) {
            const bridgeHead = makeMesh('cue_bridge_rest_head', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.5)), matMetal);
            bridgeHead.position.set(0, L.cueLen + 0.016 * S, 0);
            cueGroup.add(bridgeHead);
        }
        animGroup.add(cueGroup);
    }
    cupGeo.dispose();
    cueButtGeo.dispose();
    cueShaftGeo.dispose();
    cueTipGeo.dispose();
    cueRingGeo.dispose();

    // 5. Crown Cornice, Brass Scoring Abacus, Club Plaque & Sconce Light
    const crownFrieze = markNamedPart(makeMesh('rack_crown_frieze', makeRoundedBox(L.rackW + 0.010 * S, 0.088 * S, 0.14 * S, 0.012 * S, bevSeg, smoothVal), matWood));
    crownFrieze.position.set(0, L.crownY - 0.010 * S, L.backZ + 0.036 * S);
    const crownCap = makeMesh('rack_crown_cap', makeRoundedBox(L.rackW + 0.052 * S, 0.036 * S, 0.18 * S, 0.010 * S, bevSeg, smoothVal), matWoodDark);
    crownCap.position.set(0, L.crownTopY - 0.018 * S, L.backZ + 0.042 * S);
    animGroup.add(crownFrieze, crownCap);

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.012 * S, 0.014 * S],
        [0.022 * S, 0.034 * S],
        [0.014 * S, 0.052 * S],
        [0, 0.058 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const finial = makeMesh(`rack_crown_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matMetal);
        finial.position.set(sgn * (L.rackW * 0.5 - 0.02 * S), L.crownTopY - 0.004 * S, L.backZ + 0.042 * S);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    // Brass Scoring Abacus beneath crown
    const abacusY = L.crownY - 0.086 * S;
    const abacusZ = L.backZ + 0.068 * S;
    makeStrutBetween('rack_abacus_rod', [-L.pilasterX + 0.01 * S, abacusY, abacusZ], [L.pilasterX - 0.01 * S, abacusY, abacusZ], 0.005 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

    const beadGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rBead * 0.72, -0.010 * S],
        [L.rBead, 0],
        [L.rBead * 0.72, 0.010 * S],
        [0, 0.010 * S]
    ], 10);
    const beadSpan = (L.pilasterX - 0.08 * S) * 1.85;
    for (let b = 0; b < 8; b++) {
        const bx = (b < 4 ? -beadSpan * 0.44 + b * 0.032 * S : beadSpan * 0.44 - (7 - b) * 0.032 * S);
        const bead = makeMesh(`rack_abacus_bead_${b + 1}`, beadGeo, b % 2 === 0 ? matMetal : matWoodDark);
        bead.rotation.z = Math.PI * 0.5;
        bead.position.set(bx, abacusY, abacusZ);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // Club Plaque mounted cleanly in front of crown frieze
    const plaqueW = Math.min(0.28 * S, L.rackW * 0.42);
    const plaqueH = 0.072 * S;
    const plaqueFrame = markNamedPart(makeMesh('rack_club_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.5)), matMetal));
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_club_plaque_face', plaqueFrame, plaqueDecalMat, [plaqueW * 0.92, plaqueH * 0.88], {
        face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    // Banker's Sconce Light on Crown
    const lampBase = makeMesh('rack_sconce_base', makeRoundedBox(0.085 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.5), matMetal);
    lampBase.position.set(0, L.crownTopY + 0.008 * S, L.backZ + 0.062 * S);
    animGroup.add(lampBase);

    makeStrutBetween('rack_sconce_arm_l', [-0.028 * S, L.crownTopY + 0.012 * S, L.backZ + 0.068 * S], [-0.045 * S, L.crownTopY + 0.062 * S, L.backZ + 0.145 * S], 0.0055 * S, matMetal, { parent: animGroup });
    makeStrutBetween('rack_sconce_arm_r', [0.028 * S, L.crownTopY + 0.012 * S, L.backZ + 0.068 * S], [0.045 * S, L.crownTopY + 0.062 * S, L.backZ + 0.145 * S], 0.0055 * S, matMetal, { parent: animGroup });

    const shadeMesh = markNamedPart(makeMesh('rack_sconce_shade', makeRoundedBox(0.16 * S, 0.042 * S, 0.068 * S, 0.014 * S, bevSeg, 2.2), matShade));
    shadeMesh.position.set(0, L.crownTopY + 0.066 * S, L.backZ + 0.155 * S);
    shadeMesh.rotation.x = 0.28;
    const bulbMesh = makeMesh('rack_sconce_bulb', makeRoundedBox(0.115 * S, 0.018 * S, 0.028 * S, 0.008 * S, 1, 2.2), matGlow, false);
    bulbMesh.position.set(0, L.crownTopY + 0.048 * S, L.backZ + 0.152 * S);
    animGroup.add(shadeMesh, bulbMesh);

    // 6. Optional Lower Ball Storage Tray & Side-Hung Triangle Rack
    if (hasBallTrayAndRack) {
        const trayW = L.backW - 0.06 * S;
        const trayZ = -0.028 * S;
        const ballMats = [matIvory, matGold, matBlue, matRed, matEight, matGreen, matRed, matBlue, matGold, matGreen];
        const ballGeo = new THREE.SphereGeometry(L.rBall, 10, 8);
        const ballsPerRow = Math.min(5, Math.max(3, Math.floor((trayW - 0.06 * S) / (L.rBall * 2.35))));

        for (let tier = 0; tier < 2; tier++) {
            const shelfY = (0.46 + tier * 0.145) * S;
            const shelf = markNamedPart(makeMesh(`rack_ball_shelf_${tier + 1}`, makeRoundedBox(trayW, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.5), matWood));
            shelf.position.set(0, shelfY, trayZ);
            const lip = makeMesh(`rack_ball_lip_${tier + 1}`, makeRoundedBox(trayW - 0.01 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
            lip.position.set(0, shelfY + 0.014 * S, trayZ + 0.036 * S);
            const strip = makeMesh(`rack_ball_felt_${tier + 1}`, makeRoundedBox(trayW - 0.02 * S, 0.005 * S, 0.062 * S, 0.002 * S, 1, 2.6), matFelt);
            strip.position.set(0, shelfY + 0.012 * S, trayZ - 0.004 * S);
            animGroup.add(shelf, lip, strip);

            const rowSpan = (ballsPerRow - 1) * (L.rBall * 2.28);
            for (let k = 0; k < ballsPerRow; k++) {
                const bx = (ballsPerRow > 1 ? -rowSpan * 0.5 + k * (L.rBall * 2.28) : 0);
                const matIdx = (tier * 5 + k) % ballMats.length;
                const ball = makeMesh(`billiard_ball_${tier + 1}_${k + 1}`, ballGeo, ballMats[matIdx]);
                ball.position.set(bx, shelfY + 0.014 * S + L.rBall, trayZ - 0.002 * S);
                animGroup.add(ball);
            }
        }
        ballGeo.dispose();

        // Brass peg & wooden triangle rack hung on right outer pilaster
        const pegX = L.pilasterX + L.rPilaster + 0.018 * S;
        const pegY = 0.92 * S;
        const pegZ = L.backZ + 0.015 * S;
        makeStrutBetween('rack_triangle_peg', [L.pilasterX, pegY, pegZ], [pegX + 0.022 * S, pegY, pegZ], 0.008 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

        const triOuter = 0.135 * S;
        const triInner = 0.104 * S;
        const outerPts = [
            [0, triOuter * 1.12],
            [-triOuter, -triOuter * 0.62],
            [triOuter, -triOuter * 0.62]
        ];
        const innerPts = [
            [0, triInner * 1.02],
            [triInner * 0.92, -triInner * 0.56],
            [-triInner * 0.92, -triInner * 0.56]
        ];
        const triGeo = makeBeveledExtrude(outerPts, 0.026 * S, 0.005 * S, {
            axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, holes: [innerPts]
        });
        const triRack = markNamedPart(makeMesh('billiard_triangle_rack', triGeo, matWoodDark));
        triRack.position.set(pegX + 0.008 * S, pegY - triOuter * 0.92, pegZ);
        animGroup.add(triRack);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.baseTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.18, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [openSlotX, L.baseTopY + 0.012 * S, L.cueZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, L.backZ + 0.042 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_billiard_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_chalk_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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