// Asset: billiard_cue_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Floor-standing mahogany/walnut billiard cue rack with sliding chalk drawer, stepped ball tray & hanging triangle.

export const meta = {
    id: 'billiard_cue_stand',
    name: 'Billiard Cue Stand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_rack', 'openable_drawer', 'surface_placement', 'billiard_equipment'],
    sceneTags: ['billiard', 'pool', 'cue_stand', 'furniture', 'lounge', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'walnut_emerald', 'ebony_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cueSlots: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasBallTray: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Club Mahogany Stand', values: { colorway: 'mahogany_brass', accentColor: '', cueSlots: 6, hasBallTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Cue Rack', values: { colorway: 'walnut_emerald', accentColor: '', cueSlots: 4, hasBallTray: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 8-Cue Lounge', values: { colorway: 'ebony_chrome', accentColor: '', cueSlots: 8, hasBallTray: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Parlor', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', cueSlots: 6, hasBallTray: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Slim 8-Cue Open', values: { colorway: 'walnut_emerald', accentColor: '#00E5FF', cueSlots: 8, hasBallTray: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['billiard_pool_table', 'pub_bar_stool', 'vintage_scoreboard_wall', 'lounge_pendant_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_emerald', 'ebony_chrome'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cueSlots = Math.round(clamp(options.cueSlots, 4, 8, 6) / 2) * 2;
    const hasBallTray = options.hasBallTray !== undefined ? Boolean(options.hasBallTray) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cueSlots, hasBallTray, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3524', woodDark: '#4C2217', felt: '#1F6B43', metal: '#D4A24C', grip: '#3A261B', glow: '#FF9E2C' },
        walnut_emerald: { wood: '#7E5230', woodDark: '#56361D', felt: '#237A4B', metal: '#C69948', grip: '#4B3222', glow: '#FFD166' },
        ebony_chrome: { wood: '#2D3138', woodDark: '#1E2127', felt: '#1D4E7A', metal: '#B8C4D0', grip: '#252930', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const slotPitch = 0.078 * S;
    const standW = (cueSlots * 0.078 + 0.16) * S;
    const baseD = 0.34 * S;
    const footH = 0.048 * S;
    const plinthH = 0.19 * S;
    const plinthTopY = footH + plinthH;
    const backPanelZ = -baseD * 0.5 + 0.055 * S;

    const L = strictLayout({
        S, cueSlots, hasBallTray, slotPitch, standW, baseD, footH, plinthH, plinthTopY,
        frameH: 1.22 * S,
        crownH: 0.068 * S,
        crownD: 0.155 * S,
        backPanelW: standW - 0.11 * S,
        backPanelZ,
        cueZ: backPanelZ + 0.082 * S,
        rPillar: 0.024 * S,
        rBall: 0.0285 * S,
        rCueButt: 0.0165 * S,
        rCueTip: 0.0068 * S,
        cueLen: 1.42 * S,
        drawerW: standW - 0.14 * S,
        drawerH: 0.115 * S,
        drawerD: baseD - 0.095 * S,
        drawerStroke: 0.18 * S,
        ballTrayY: 0.56 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03 });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.02 });
    const matMaple = makeMat('mat_cue_maple', 'wood_natural', { color: '#E3C699', roughness: 0.52, metalness: 0.02 });
    const matFelt = makeMat('mat_baize_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_cue_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matChalk = makeMat('mat_billiard_chalk', 'stone_mineral', { color: '#2F6FD6', roughness: 0.90, metalness: 0.0 });
    const matIvory = makeMat('mat_cue_ivory', 'primary_surface', { color: '#F5EFE2', roughness: 0.20, metalness: 0.04 });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const ballColors = ['#1E2229', '#E6B830', '#275DAD', '#C93838', '#DF6E24', '#267346', '#7A2535', '#F4EFE4'];
    const ballMats = ballColors.map((hex, idx) =>
        makeMat(`mat_pool_ball_${idx}`, 'primary_surface', {
            color: hex, roughness: 0.10, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.10
        })
    );

    const matPlaqueDecal = makeCanvasDecal('mat_club_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1A12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.strokeStyle = '#E8C574';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.44);
        ctx.lineTo(w * 0.64, h * 0.22);
        ctx.moveTo(w * 0.64, h * 0.44);
        ctx.lineTo(w * 0.36, h * 0.22);
        ctx.stroke();

        ctx.fillStyle = '#181A20';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.33, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F5EFE2';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.33, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181A20';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('8', w * 0.5, h * 0.34, 22);

        ctx.fillStyle = '#F2D28B';
        ctx.font = 'bold 34px serif';
        ctx.fillText('CLUB BILLIARDS', w * 0.5, h * 0.68, w - 80);
        ctx.fillStyle = '#C7A15A';
        ctx.font = '600 18px sans-serif';
        ctx.fillText('EST. 1924 · GRAND PARLOR', w * 0.5, h * 0.83, w - 80);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_baize_felt) matByName.mat_baize_felt.color.set(p.felt);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_cue_grip) matByName.mat_cue_grip.color.set(p.grip);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.20);
            setNightEmissive(matByName.mat_stand_glow, g, 1.50);
        }
    });

    // 1. Turned Bun Feet & Brass Floor Ferrules
    const footGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.025 * S, 0.014 * S], [0.028 * S, 0.030 * S],
        [0.020 * S, L.footH], [0.020 * S, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.013 * S], [0, 0.013 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.standW * 0.5 - 0.052 * S);
            const fz = sz * (L.baseD * 0.5 - 0.052 * S);
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    // 2. Plinth Cabinet Base (Housing the Sliding Drawer)
    const plinthBotMold = markNamedPart(makeMesh(
        'stand_plinth_bottom_mold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.024 * S, 0.032 * S, L.baseD + 0.024 * S, 0.010 * S, 2, L.smoothness)),
        matWoodDark
    ));
    plinthBotMold.position.set(0, L.footH + 0.016 * S, 0);
    animGroup.add(plinthBotMold);

    const plinthTopDeck = markNamedPart(makeMesh(
        'stand_plinth_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.020 * S, 0.030 * S, L.baseD + 0.020 * S, 0.010 * S, 2, L.smoothness)),
        matWood
    ));
    plinthTopDeck.position.set(0, L.plinthTopY - 0.015 * S, 0);
    animGroup.add(plinthTopDeck);

    const sideWallH = L.plinthH - 0.044 * S;
    const sideWallY = L.footH + 0.028 * S + sideWallH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWall = makeMesh(
            `plinth_side_wall_${tag}`,
            makeRoundedBox(0.052 * S, sideWallH, L.baseD - 0.012 * S, 0.008 * S, 1, 2.5),
            matWood
        );
        sideWall.position.set(sx * (L.standW * 0.5 - 0.032 * S), sideWallY, 0);
        animGroup.add(sideWall);
    }

    const plinthBack = markNamedPart(makeMesh(
        'plinth_rear_wainscot',
        makeRecessedPanel(L.standW - 0.08 * S, sideWallH, 0.030 * S, 0.022 * S, 0.012 * S, 0.005 * S),
        matWood
    ));
    plinthBack.rotation.y = Math.PI;
    plinthBack.position.set(0, sideWallY, -L.baseD * 0.5 + 0.022 * S);
    animGroup.add(plinthBack);

    const feltPad = markNamedPart(makeMesh(
        'plinth_cue_felt_pad',
        makeRoundedBox(L.standW - 0.11 * S, 0.009 * S, 0.095 * S, 0.004 * S, 1, 2.5),
        matFelt
    ));
    feltPad.position.set(0, L.plinthTopY + 0.0045 * S, L.cueZ);
    animGroup.add(feltPad);

    // 3. Sliding Accessory & Chalk Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_chalk_pivot', animGroup,
        [0, sideWallY, L.baseD * 0.5 - 0.022 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_chalk_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_chalk_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_chalk_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, L.smoothness)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'drawer_brass_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    for (const sx of [-1, 1]) {
        const rosette = makeMesh(`drawer_rosette_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.008 * S, 8), matMetal);
        rosette.rotation.x = Math.PI * 0.5;
        rosette.position.set(sx * 0.044 * S, 0, 0.021 * S);
        drawerOff.add(rosette);
    }

    const drawerInnerFloorY = -L.drawerH * 0.28;
    for (let i = 0; i < 3; i++) {
        const chalk = makeMesh(`billiard_chalk_${i + 1}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.003 * S, 1, 2.4), matChalk);
        chalk.position.set((-0.075 + i * 0.038) * S, drawerInnerFloorY + 0.011 * S, -L.drawerD * 0.36 + (rand() - 0.5) * 0.012 * S);
        chalk.rotation.y = (rand() - 0.5) * 0.22;
        drawerOff.add(chalk);
    }
    const shaperGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.056 * S], [0.009 * S, 0.062 * S], [0, 0.062 * S]], 10);
    const tipShaper = makeMesh('brass_tip_shaper', shaperGeo, matMetal);
    tipShaper.rotation.z = Math.PI * 0.5;
    tipShaper.position.set(0.08 * S, drawerInnerFloorY + 0.012 * S, -L.drawerD * 0.42);
    drawerOff.add(tipShaper);
    shaperGeo.dispose();

    // 4. Turned Side Columns & Dual-Sided Wainscoted Backboard
    const colH = L.frameH - L.crownH - L.plinthTopY + 0.032 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [L.rPillar * 1.18, 0], [L.rPillar * 1.15, 0.045 * S], [L.rPillar * 0.88, 0.08 * S],
        [L.rPillar * 0.96, colH * 0.48], [L.rPillar * 1.12, colH * 0.52], [L.rPillar * 0.92, colH * 0.56],
        [L.rPillar * 0.86, colH - 0.06 * S], [L.rPillar * 1.15, colH - 0.025 * S], [L.rPillar * 1.15, colH], [0, colH]
    ], 12);
    const ringGeo = makeLatheProfile([
        [0, 0], [L.rPillar * 1.24, 0.004 * S], [L.rPillar * 1.24, 0.018 * S], [0, 0.022 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.standW * 0.5 - 0.044 * S);
        const cz = L.backPanelZ + 0.020 * S;
        const col = markNamedPart(makeMesh(`stand_column_${tag}`, colGeo, matWood));
        col.position.set(cx, L.plinthTopY - 0.016 * S, cz);
        animGroup.add(col);
        for (const ry of [L.plinthTopY + 0.042 * S, L.frameH - L.crownH - 0.052 * S]) {
            const ring = makeMesh(`column_brass_ring_${tag}_${ry > 0.6 * S ? 'top' : 'bot'}`, ringGeo, matMetal);
            ring.position.set(cx, ry, cz);
            animGroup.add(ring);
        }
    }
    colGeo.dispose();
    ringGeo.dispose();

    const boardH = L.frameH - L.crownH - L.plinthTopY + 0.020 * S;
    const boardY = L.plinthTopY - 0.010 * S + boardH * 0.5;
    const boardFront = markNamedPart(makeMesh(
        'stand_backboard_front',
        makeRecessedPanel(L.backPanelW, boardH, 0.018 * S, 0.036 * S, 0.009 * S, 0.005 * S),
        matWood
    ));
    boardFront.position.set(0, boardY, L.backPanelZ + 0.011 * S);

    const boardRear = markNamedPart(makeMesh(
        'stand_backboard_rear',
        makeRecessedPanel(L.backPanelW - 0.012 * S, boardH - 0.012 * S, 0.016 * S, 0.034 * S, 0.008 * S, 0.004 * S),
        matWoodDark
    ));
    boardRear.rotation.y = Math.PI;
    boardRear.position.set(0, boardY, L.backPanelZ - 0.011 * S);

    const boardCore = makeMesh(
        'stand_backboard_core',
        makeRoundedBox(L.backPanelW - 0.024 * S, boardH - 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matWoodDark
    );
    boardCore.position.set(0, boardY, L.backPanelZ);
    animGroup.add(boardFront, boardRear, boardCore);

    // Rear brass mounting cleats & felt wall bumpers for back-3/4 richness
    for (const ry of [L.plinthTopY + 0.24 * S, L.frameH - L.crownH - 0.16 * S]) {
        const cleat = makeMesh(`rear_brass_cleat_${ry > 0.6 * S ? 'top' : 'bot'}`, makeRoundedBox(L.backPanelW * 0.58, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
        cleat.position.set(0, ry, L.backPanelZ - 0.022 * S);
        animGroup.add(cleat);
    }

    // Front Club Crest Plaque mounted proudly on backboard
    const plaqueW = Math.min(L.backPanelW * 0.62, 0.30 * S);
    const plaqueH = plaqueW * 0.5;
    const plaqueFrame = markNamedPart(makeMesh(
        'club_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.005 * S, 1, 2.5)),
        matMetal
    ));
    mountOnBounds(plaqueFrame, boardFront, '+z', 0.002 * S, [0, boardH * 0.24, 0], animGroup);
    mountSurfaceDecal('club_crest_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Stepped Crown Cornice, Finials, LED Accent & Brass Cue Clips
    const crownLower = markNamedPart(makeMesh(
        'stand_crown_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.012 * S, L.crownH * 0.62, L.crownD, 0.010 * S, 2, L.smoothness)),
        matWood
    ));
    crownLower.position.set(0, L.frameH - L.crownH * 0.68, L.backPanelZ + L.crownD * 0.5 - 0.016 * S);

    const crownCap = markNamedPart(makeMesh(
        'stand_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.036 * S, L.crownH * 0.44, L.crownD + 0.024 * S, 0.010 * S, 2, L.smoothness)),
        matWoodDark
    ));
    crownCap.position.set(0, L.frameH - L.crownH * 0.20, L.backPanelZ + L.crownD * 0.5 - 0.016 * S);

    const ledBar = makeMesh(
        'crown_under_led_bar',
        makeRoundedBox(L.standW * 0.68, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    );
    ledBar.position.set(0, L.frameH - L.crownH - 0.002 * S, L.backPanelZ + L.crownD - 0.036 * S);
    animGroup.add(crownLower, crownCap, ledBar);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.016 * S, 0.014 * S], [0.024 * S, 0.034 * S],
        [0.016 * S, 0.052 * S], [0.006 * S, 0.064 * S], [0, 0.070 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const finial = makeMesh(`crown_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matMetal);
        finial.position.set(sx * (L.standW * 0.5 - 0.044 * S), L.frameH - 0.004 * S, L.backPanelZ + 0.020 * S);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    // 6. Cue Wells, Brass Clips & Standing Billiard Cues
    const cupGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.023 * S, 0.012 * S], [0.018 * S, 0.012 * S],
        [0.017 * S, 0.004 * S], [0, 0.004 * S]
    ], 12);
    const clipArmGeo = makeRoundedBox(0.007 * S, 0.018 * S, 0.028 * S, 0.002 * S, 1, 2.4);

    const buttGeo = makeLatheProfile([
        [0, 0], [L.rCueButt * 0.92, 0], [L.rCueButt, 0.025 * S],
        [L.rCueButt * 0.96, 0.22 * S], [L.rCueButt * 0.88, 0.48 * S],
        [L.rCueButt * 0.78, 0.68 * S], [0, 0.68 * S]
    ], 10);
    const wrapGeo = makeLatheProfile([
        [0, 0.21 * S], [L.rCueButt * 0.99, 0.215 * S],
        [L.rCueButt * 0.92, 0.44 * S], [0, 0.445 * S]
    ], 10);
    const jointGeo = makeLatheProfile([
        [0, 0.67 * S], [L.rCueButt * 0.82, 0.675 * S],
        [L.rCueButt * 0.80, 0.715 * S], [0, 0.72 * S]
    ], 10);
    const shaftGeo = makeLatheProfile([
        [0, 0.71 * S], [L.rCueButt * 0.78, 0.71 * S],
        [L.rCueTip * 1.10, L.cueLen - 0.045 * S], [L.rCueTip, L.cueLen - 0.016 * S], [0, L.cueLen - 0.016 * S]
    ], 10);
    const tipGeo = makeLatheProfile([
        [0, L.cueLen - 0.022 * S], [L.rCueTip * 1.03, L.cueLen - 0.020 * S],
        [L.rCueTip * 0.96, L.cueLen - 0.004 * S], [0, L.cueLen]
    ], 8);

    const emptySlotIdx = Math.floor(L.cueSlots * 0.5);
    const startX = -((L.cueSlots - 1) * L.slotPitch) * 0.5;

    for (let i = 0; i < L.cueSlots; i++) {
        const sx = startX + i * L.slotPitch;
        const cup = makeMesh(`cue_cup_${i + 1}`, cupGeo, matMetal);
        cup.position.set(sx, L.plinthTopY + 0.007 * S, L.cueZ);
        animGroup.add(cup);

        const clipBase = makeMesh(`cue_clip_base_${i + 1}`, makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.003 * S, 1, 2.4), matMetal);
        clipBase.position.set(sx, L.frameH - L.crownH * 0.65, L.cueZ - 0.018 * S);
        const clipL = makeMesh(`cue_clip_l_${i + 1}`, clipArmGeo, matMetal);
        clipL.position.set(sx + 0.011 * S, L.frameH - L.crownH * 0.65, L.cueZ - 0.002 * S);
        const clipR = makeMesh(`cue_clip_r_${i + 1}`, clipArmGeo, matMetal);
        clipR.position.set(sx - 0.011 * S, L.frameH - L.crownH * 0.65, L.cueZ - 0.002 * S);
        animGroup.add(clipBase, clipL, clipR);

        if (i === emptySlotIdx) continue;

        const cueGrp = markNamedPart(new THREE.Group());
        cueGrp.name = `billiard_cue_${i + 1}`;
        cueGrp.position.set(sx, L.plinthTopY + 0.009 * S, L.cueZ);
        cueGrp.rotation.y = (rand() - 0.5) * 0.45;

        const buttMat = i % 2 === 0 ? matWoodDark : matWood;
        cueGrp.add(
            makeMesh(`cue_butt_${i + 1}`, buttGeo, buttMat),
            makeMesh(`cue_wrap_${i + 1}`, wrapGeo, matGrip),
            makeMesh(`cue_joint_${i + 1}`, jointGeo, matMetal),
            makeMesh(`cue_shaft_${i + 1}`, shaftGeo, matMaple),
            makeMesh(`cue_ferrule_${i + 1}`, tipGeo, i === 0 ? matChalk : matIvory)
        );
        animGroup.add(cueGrp);
    }
    cupGeo.dispose(); clipArmGeo.dispose();
    buttGeo.dispose(); wrapGeo.dispose(); jointGeo.dispose(); shaftGeo.dispose(); tipGeo.dispose();

    // 7. Optional Mid-Level Stepped Billiard Ball Tray + Hanging Wooden Triangle Rack
    if (L.hasBallTray) {
        const trayFrontZ = L.baseD * 0.5 - 0.032 * S;
        const trayBackZ = L.cueZ + 0.048 * S;
        const trayDepth = trayFrontZ - trayBackZ;
        const trayMidZ = (trayFrontZ + trayBackZ) * 0.5;
        const trayW = L.standW - 0.095 * S;

        const trayShelf = markNamedPart(makeMesh(
            'billiard_ball_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.026 * S, trayDepth, 0.007 * S, 2, L.smoothness)),
            matWood
        ));
        trayShelf.position.set(0, L.ballTrayY, trayMidZ);

        const trayFelt = makeMesh(
            'ball_tray_felt_liner',
            makeRoundedBox(trayW - 0.026 * S, 0.006 * S, trayDepth - 0.026 * S, 0.003 * S, 1, 2.5),
            matFelt
        );
        trayFelt.position.set(0, L.ballTrayY + 0.015 * S, trayMidZ);

        const frontLip = makeMesh(
            'ball_tray_front_lip',
            bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matWoodDark
        );
        frontLip.position.set(0, L.ballTrayY + 0.018 * S, trayFrontZ - 0.008 * S);

        const backLip = makeMesh(
            'ball_tray_back_lip',
            makeRoundedBox(trayW, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matWoodDark
        );
        backLip.position.set(0, L.ballTrayY + 0.018 * S, trayBackZ + 0.008 * S);
        animGroup.add(trayShelf, trayFelt, frontLip, backLip);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * (L.standW * 0.5 - 0.044 * S);
            makeStrutBetween(
                `ball_tray_bracket_${tag}`,
                [bx, L.ballTrayY - 0.11 * S, L.backPanelZ + 0.025 * S],
                [bx, L.ballTrayY - 0.008 * S, trayFrontZ - 0.025 * S],
                0.012 * S, matMetal, { parent: animGroup, embed: 0.014 * S }
            );
            makeStrutBetween(
                `ball_tray_tie_${tag}`,
                [bx, L.ballTrayY, L.backPanelZ + 0.025 * S],
                [bx, L.ballTrayY, trayFrontZ - 0.015 * S],
                0.011 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S }
            );
        }

        const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
        const maxBalls = Math.min(ballMats.length, Math.floor((trayW - 0.04 * S) / (L.rBall * 2.15)));
        const ballPitch = (trayW - 0.06 * S) / Math.max(maxBalls, 1);
        const ballStartX = -((maxBalls - 1) * ballPitch) * 0.5;
        for (let b = 0; b < maxBalls; b++) {
            const ball = makeMesh(`billiard_ball_${b + 1}`, ballGeo, ballMats[b % ballMats.length]);
            ball.position.set(ballStartX + b * ballPitch, L.ballTrayY + 0.018 * S + L.rBall, trayMidZ);
            animGroup.add(ball);
        }
        ballGeo.dispose();

        // Asymmetric Hero Detail: Hanging Wooden Triangle Ball Rack on Right Column
        const pegX = -(L.standW * 0.5 - 0.026 * S);
        const pegY = L.frameH - L.crownH - 0.24 * S;
        const pegZ = L.backPanelZ + 0.020 * S;
        const pegGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.007 * S, 0.042 * S], [0.012 * S, 0.048 * S], [0, 0.054 * S]
        ], 10);
        const peg = makeMesh('triangle_rack_peg', pegGeo, matMetal);
        peg.rotation.z = Math.PI * 0.5;
        peg.position.set(pegX, pegY, pegZ);
        animGroup.add(peg);
        pegGeo.dispose();

        const triOuter = 0.26 * S;
        const triH = triOuter * 0.866;
        const triThick = 0.020 * S;
        const outerPts = [
            [0, 0.016 * S],
            [-triOuter * 0.5, -triH + 0.016 * S],
            [triOuter * 0.5, -triH + 0.016 * S]
        ];
        const innerPts = [
            [0, -0.018 * S],
            [triOuter * 0.5 - triThick * 1.65, -triH + 0.016 * S + triThick],
            [-triOuter * 0.5 + triThick * 1.65, -triH + 0.016 * S + triThick]
        ];
        const triGeo = makeBeveledExtrude(outerPts, 0.028 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, holes: [innerPts]
        });
        const triMesh = markNamedPart(makeMesh('billiard_triangle_rack', triGeo, matWood));
        triMesh.position.set(pegX - 0.022 * S, pegY - 0.004 * S, pegZ);
        triMesh.rotation.z = 0.04;
        animGroup.add(triMesh);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.frameH, L.backPanelZ + L.crownD * 0.5 - 0.016 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, drawerInnerFloorY + 0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('slot_1', animGroup, [startX + emptySlotIdx * L.slotPitch, L.plinthTopY + 0.012 * S, L.cueZ], [0, 0, 0], {
        accepts: ['tool', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_billiard_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_billiard_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}