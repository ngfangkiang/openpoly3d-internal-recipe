// Asset: student_desk_chair | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Ergonomic campus student desk chair with flip-up writing tablet arm & sliding under-seat book tray.
export const meta = {
    id: 'student_desk_chair',
    name: 'Student Desk Chair',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'writing_tablet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['chair', 'desk', 'student', 'school', 'classroom', 'campus', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_oak', options: ['campus_oak', 'varsity_navy', 'studio_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        hasSeatCushion: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campus Oak Desk Chair', values: { colorway: 'campus_oak', accentColor: '', seatWidth: 0.48, hasSeatCushion: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lecture Chair', values: { colorway: 'studio_birch', accentColor: '', seatWidth: 0.42, hasSeatCushion: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Seminar Open', values: { colorway: 'varsity_navy', accentColor: '', seatWidth: 0.56, hasSeatCushion: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Study Session', values: { colorway: 'campus_oak', accentColor: '#FF9E2C', seatWidth: 0.48, hasSeatCushion: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Wood Shell', values: { colorway: 'varsity_navy', accentColor: '#00E5FF', seatWidth: 0.52, hasSeatCushion: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_teacher_desk', 'school_hallway_locker', 'campus_study_bookshelf', 'lecture_hall_podium'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_oak', 'varsity_navy', 'studio_birch'], 'campus_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
    const hasSeatCushion = options.hasSeatCushion !== undefined ? Boolean(options.hasSeatCushion) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSeatCushion, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_oak: { wood: '#B68049', frame: '#353C46', chrome: '#C4CDD6', cushion: '#3B6E5C', book: '#C93B4B', rubber: '#262A30', glow: '#FF9E2C' },
        varsity_navy: { wood: '#8B5A32', frame: '#26344A', chrome: '#D4A24C', cushion: '#2F5AA8', book: '#D4A24C', rubber: '#1F2329', glow: '#FFE08A' },
        studio_birch: { wood: '#DEC298', frame: '#4B5563', chrome: '#BCC6D0', cushion: '#C95A4B', book: '#2F6FD6', rubber: '#2D323A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        seatW: seatWidth * S,
        seatD: 0.45 * S,
        seatThick: 0.028 * S,
        seatY: 0.436 * S,
        cushionThick: hasSeatCushion ? 0.032 * S : 0.0,
        seatSurfaceY: (0.45 + (hasSeatCushion ? 0.026 : 0.0)) * S,
        legTopX: (seatWidth * 0.5 - 0.045) * S,
        legBotX: (seatWidth * 0.5 - 0.012) * S,
        legTopZf: 0.175 * S,
        legBotZf: 0.215 * S,
        legTopZb: -0.175 * S,
        legBotZb: -0.225 * S,
        stretcherY: 0.165 * S,
        backY: 0.725 * S,
        backZ: -0.215 * S,
        backH: 0.24 * S,
        backTopY: 0.845 * S,
        trayW: (seatWidth - 0.11) * S,
        trayH: 0.095 * S,
        trayD: 0.34 * S,
        trayY: 0.335 * S,
        trayFrontZ: 0.165 * S,
        trayStroke: 0.24 * S,
        tabletHingeX: (seatWidth * 0.5 + 0.045) * S,
        tabletY: 0.715 * S,
        tabletHingeZ: 0.03 * S,
        tabletThick: 0.024 * S,
        tabletCenterLocalX: 0.18 * S,
        tabletCenterLocalZ: 0.11 * S,
        rTube: 0.0145 * S,
        rStrut: 0.0115 * S,
        rGlide: 0.021 * S,
        rBolt: 0.010 * S,
        rPencil: 0.0055 * S
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.02 });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBook = makeMat('mat_chair_book', 'primary_surface', { color: pal.book, roughness: 0.72, metalness: 0.02 });
    const matPages = makeMat('mat_chair_pages', 'secondary_trim', { color: '#F5EEDB', roughness: 0.84, metalness: 0.0 });
    const matPencil = makeMat('mat_chair_pencil', 'secondary_trim', { color: '#E8B838', roughness: 0.52, metalness: 0.04 });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOM 204', w * 0.5, h * 0.36, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('SEAT NO. 12', w * 0.5, h * 0.70, w - 40);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25, transparent: false });

    const matNotebookDecal = makeCanvasDecal('mat_chair_notebook_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2F5AA8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E3A6E';
        ctx.fillRect(0, 0, w * 0.14, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.22, h * 0.18, w * 0.64, h * 0.30);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.22, h * 0.18, w * 0.64, h * 0.30);
        ctx.fillStyle = '#26344A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUDY NOTES', w * 0.54, h * 0.33, w * 0.58);
        ctx.strokeStyle = 'rgba(255,246,229,0.45)';
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
            const ly = h * (0.60 + i * 0.08);
            ctx.beginPath(); ctx.moveTo(w * 0.24, ly); ctx.lineTo(w * 0.84, ly); ctx.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_book) matByName.mat_chair_book.color.set(p.book);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.20);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // 1. Splayed Tubular Steel Leg Frame, Glides & Continuous Stretchers
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rGlide, 0], [L.rGlide * 0.96, 0.016 * S],
        [L.rTube * 1.15, 0.032 * S], [L.rTube * 1.05, 0.042 * S], [0, 0.042 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const topX = sx * L.legTopX;
        const botX = sx * L.legBotX;
        const frameY = L.seatY - L.seatThick * 0.5 - L.rTube * 0.65;

        makeStrutBetween(`chair_leg_${sTag}_f`, [botX, 0.02 * S, L.legBotZf], [topX, frameY, L.legTopZf], L.rTube, matFrame, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`chair_leg_${sTag}_b`, [botX, 0.02 * S, L.legBotZb], [topX, frameY, L.legTopZb], L.rTube, matFrame, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`chair_seat_rail_${sTag}`, [topX, frameY, L.legTopZb - 0.01 * S], [topX, frameY, L.legTopZf + 0.01 * S], L.rTube * 0.92, matFrame, { parent: animGroup, embed: 0.015 * S });

        const stretchFrac = L.stretcherY / frameY;
        const sX = botX + (topX - botX) * stretchFrac;
        const sZf = L.legBotZf + (L.legTopZf - L.legBotZf) * stretchFrac;
        const sZb = L.legBotZb + (L.legTopZb - L.legBotZb) * stretchFrac;
        makeStrutBetween(`chair_stretcher_${sTag}`, [sX, L.stretcherY, sZb], [sX, L.stretcherY, sZf], L.rStrut, matFrame, { parent: animGroup, embed: 0.015 * S });

        const glideF = makeMesh(`chair_glide_${sTag}_f`, glideGeo, matRubber);
        glideF.position.set(botX, 0, L.legBotZf);
        const glideB = makeMesh(`chair_glide_${sTag}_b`, glideGeo, matRubber);
        glideB.position.set(botX, 0, L.legBotZb);
        animGroup.add(glideF, glideB);
    }
    glideGeo.dispose();

    const frameY = L.seatY - L.seatThick * 0.5 - L.rTube * 0.65;
    makeStrutBetween('chair_seat_rail_f', [-L.legTopX, frameY, L.legTopZf], [L.legTopX, frameY, L.legTopZf], L.rTube * 0.90, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('chair_seat_rail_b', [-L.legTopX, frameY, L.legTopZb], [L.legTopX, frameY, L.legTopZb], L.rTube * 0.90, matFrame, { parent: animGroup, embed: 0.016 * S });
    const rearStretchFrac = L.stretcherY / frameY;
    const rearStretchX = L.legBotX + (L.legTopX - L.legBotX) * rearStretchFrac;
    const rearStretchZ = L.legBotZb + (L.legTopZb - L.legBotZb) * rearStretchFrac;
    makeStrutBetween('chair_stretcher_back', [-rearStretchX, L.stretcherY, rearStretchZ], [rearStretchX, L.stretcherY, rearStretchZ], L.rStrut, matFrame, { parent: animGroup, embed: 0.016 * S });

    // 2. Ergonomic Seat Pan, Waterfall Edge & Optional Plump Fabric Cushion
    const seatPan = markNamedPart(makeMesh('chair_seat_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.014 * S, 2, L.smooth)), matWood));
    seatPan.position.set(0, L.seatY, 0.005 * S);
    animGroup.add(seatPan);

    const waterfallGeo = makeTaperedTube([
        [-L.seatW * 0.45, L.seatY - 0.004 * S, L.seatD * 0.5 - 0.006 * S],
        [0, L.seatY - 0.002 * S, L.seatD * 0.5 + 0.008 * S],
        [L.seatW * 0.45, L.seatY - 0.004 * S, L.seatD * 0.5 - 0.006 * S]
    ], L.seatThick * 0.48, 12, 8);
    const seatWaterfall = makeMesh('chair_seat_waterfall', waterfallGeo, matWood);
    animGroup.add(seatWaterfall);

    if (hasSeatCushion) {
        const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW * 0.90, L.cushionThick, L.seatD * 0.86, 0.015 * S, 3, 2.2), matCushion));
        seatCushion.position.set(0, L.seatY + L.seatThick * 0.5 + L.cushionThick * 0.42, 0.005 * S);
        const cushionWelt = makeMesh('chair_cushion_welt', makeRoundedBox(L.seatW * 0.915, 0.008 * S, L.seatD * 0.875, 0.004 * S, 1, 2.5), matFrame);
        cushionWelt.position.set(0, L.seatY + L.seatThick * 0.5 + 0.003 * S, 0.005 * S);
        animGroup.add(seatCushion, cushionWelt);
    }

    // 3. Curved Backrest Uprights, Contoured Shell, Carriage Bolts & Rear Campus Plaque
    const uprightX = L.seatW * 0.28;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const uprightGeo = makeTaperedTube([
            [sx * uprightX, frameY, L.legTopZb + 0.01 * S],
            [sx * uprightX, frameY + 0.015 * S, L.backZ - 0.005 * S],
            [sx * uprightX, L.seatY + 0.14 * S, L.backZ - 0.016 * S],
            [sx * uprightX, L.backY + 0.055 * S, L.backZ - 0.036 * S]
        ], L.rTube * 0.90, 14, 8);
        const upright = markNamedPart(makeMesh(`chair_back_upright_${tag}`, uprightGeo, matFrame));
        animGroup.add(upright);
    }

    const backrestGeo = makeCurvedPatch(L.seatW * 0.94, L.backH, 0.024 * S, 0.36, 0.06, { segX: 12, segY: 6, oval: 0.16 });
    const backrest = markNamedPart(makeMesh('chair_backrest_shell', bakeConvexEdgeHighlight(backrestGeo), matWood));
    backrest.position.set(0, L.backY, L.backZ);
    backrest.rotation.x = -0.12;
    animGroup.add(backrest);

    if (hasSeatCushion) {
        const lumbarGeo = makeCurvedPatch(L.seatW * 0.82, L.backH * 0.74, 0.020 * S, 0.34, 0.05, { segX: 10, segY: 5, oval: 0.20 });
        const lumbarPad = makeMesh('chair_lumbar_pad', lumbarGeo, matCushion);
        lumbarPad.position.set(0, L.backY, L.backZ + 0.016 * S);
        lumbarPad.rotation.x = -0.12;
        animGroup.add(lumbarPad);
    }

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.005 * S], [L.rBolt * 0.75, 0.011 * S], [0, 0.013 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const dy of [-0.048 * S, 0.048 * S]) {
            const bolt = makeMesh(`chair_back_bolt_${sx > 0 ? 'l' : 'r'}_${dy > 0 ? 'u' : 'd'}`, boltGeo, matChrome);
            bolt.rotation.x = -Math.PI * 0.5 - 0.12;
            bolt.position.set(sx * uprightX, L.backY + dy, L.backZ - 0.022 * S - dy * 0.12);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const rearPlaqueFrame = markNamedPart(makeMesh('chair_rear_plaque_frame', makeRoundedBox(0.115 * S, 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5), matChrome));
    rearPlaqueFrame.position.set(0, L.backY + 0.01 * S, L.backZ - 0.026 * S);
    rearPlaqueFrame.rotation.x = -0.12;
    animGroup.add(rearPlaqueFrame);
    mountSurfaceDecal('chair_rear_plaque_decal', rearPlaqueFrame, matPlaqueDecal, [0.102 * S, 0.046 * S], { face: '-z', surfaceOffset: 0.0045 * S });

    const hookGeo = makeTaperedTube([
        [uprightX, L.seatY + 0.08 * S, L.backZ - 0.015 * S],
        [uprightX + 0.006 * S, L.seatY + 0.065 * S, L.backZ - 0.055 * S],
        [uprightX + 0.006 * S, L.seatY + 0.095 * S, L.backZ - 0.068 * S]
    ], 0.007 * S, 10, 8);
    const bagHook = makeMesh('chair_rear_bag_hook', hookGeo, matChrome);
    animGroup.add(bagHook);

    // 4. Under-Seat Sliding Book Tray (prismatic_slide) + Textbook
    for (const sx of [-1, 1]) {
        const railX = sx * (L.trayW * 0.5 + 0.014 * S);
        const rail = makeMesh(`chair_tray_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.022 * S, L.trayD + 0.02 * S, 0.004 * S, 1, 2.6), matFrame);
        rail.position.set(railX, L.trayY + L.trayH * 0.36, L.trayFrontZ - L.trayD * 0.5);
        animGroup.add(rail);
        makeStrutBetween(`chair_tray_hanger_${sx > 0 ? 'l' : 'r'}`, [railX, L.trayY + L.trayH * 0.42, L.trayFrontZ - L.trayD * 0.5], [railX, frameY, L.trayFrontZ - L.trayD * 0.5], 0.008 * S, matFrame, { parent: animGroup, embed: 0.010 * S });
    }

    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_basket_pivot', animGroup, [0, L.trayY, L.trayFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_basket_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh('chair_book_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayPull = makeMesh('chair_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matChrome);
    trayPull.position.set(0, 0.006 * S, 0.012 * S);

    const bookCover = makeMesh('chair_textbook_cover', makeRoundedBox(L.trayW * 0.58, 0.030 * S, L.trayD * 0.68, 0.005 * S, 1, 2.6), matBook);
    bookCover.position.set(-0.02 * S, -L.trayH * 0.16, -L.trayD * 0.52);
    bookCover.rotation.y = 0.05;
    const bookPages = makeMesh('chair_textbook_pages', makeRoundedBox(L.trayW * 0.55, 0.022 * S, L.trayD * 0.64, 0.003 * S, 1, 2.6), matPages);
    bookPages.position.set(-0.014 * S, -L.trayH * 0.16, -L.trayD * 0.52);
    bookPages.rotation.y = 0.05;
    trayOff.add(trayBox, trayPull, bookCover, bookPages);

    // 5. Left Forearm Rest (Asymmetric Ergonomic Balance)
    const leftArmX = L.seatW * 0.5 + 0.025 * S;
    const leftArmY = 0.65 * S;
    const leftArmPostGeo = makeTaperedTube([
        [L.legTopX, frameY, -0.02 * S],
        [leftArmX, frameY + 0.06 * S, -0.02 * S],
        [leftArmX, leftArmY - 0.015 * S, -0.02 * S]
    ], L.rTube * 0.85, 10, 8);
    const leftArmPost = makeMesh('chair_armrest_l_post', leftArmPostGeo, matFrame);
    const leftArmPad = markNamedPart(makeMesh('chair_armrest_l_pad', makeRoundedBox(0.056 * S, 0.026 * S, 0.24 * S, 0.011 * S, 2, 2.3), matRubber));
    leftArmPad.position.set(leftArmX, leftArmY, 0.01 * S);
    animGroup.add(leftArmPost, leftArmPad);

    // 6. Right-Side Stanchion & Articulated Fold-Up Writing Tablet Arm (hinge_mechanism)
    const stancFrontGeo = makeTaperedTube([
        [-L.legTopX, frameY, L.legTopZf - 0.02 * S],
        [-L.tabletHingeX, frameY + 0.04 * S, L.legTopZf - 0.02 * S],
        [-L.tabletHingeX, L.tabletY - 0.015 * S, L.tabletHingeZ + 0.07 * S]
    ], L.rTube * 0.92, 12, 8);
    const stancRearGeo = makeTaperedTube([
        [-L.legTopX, frameY, L.legTopZb + 0.04 * S],
        [-L.tabletHingeX, frameY + 0.04 * S, L.legTopZb + 0.04 * S],
        [-L.tabletHingeX, L.tabletY - 0.015 * S, L.tabletHingeZ - 0.07 * S]
    ], L.rTube * 0.92, 12, 8);
    const stancFront = markNamedPart(makeMesh('chair_tablet_stanchion_f', stancFrontGeo, matFrame));
    const stancRear = markNamedPart(makeMesh('chair_tablet_stanchion_b', stancRearGeo, matFrame));
    const knuckleBar = makeMesh('chair_tablet_knuckle', makeRoundedBox(0.036 * S, 0.034 * S, 0.18 * S, 0.010 * S, 2, 2.4), matChrome);
    knuckleBar.position.set(-L.tabletHingeX, L.tabletY - 0.010 * S, L.tabletHingeZ);
    animGroup.add(stancFront, stancRear, knuckleBar);

    const tabletPivot = markNamedPart(mountPivotAtLocal('tablet_arm_pivot', animGroup, [-L.tabletHingeX, L.tabletY, L.tabletHingeZ], {
        role: 'tablet_hinge', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [0, 82] }, defaultOpenRatio: openAmount
    }));
    const tabletOff = makeOffsetGroup(tabletPivot, 'tablet_arm_offset', { rot: [0, 0, openAmount * 1.38] });

    // Kidney/L-shaped ergonomic tablet (2D v < 0 maps to +Z front writing deck)
    const tabletPts = [
        [-0.045 * S, 0.16 * S],
        [0.085 * S, 0.16 * S],
        [0.105 * S, 0.01 * S],
        [0.415 * S, -0.04 * S],
        [0.415 * S, -0.275 * S],
        [-0.045 * S, -0.275 * S]
    ];
    const tabletGeo = makeBeveledExtrude(tabletPts, L.tabletThick, 0.006 * S, {
        axis: 'y', cornerRadius: 0.042 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
    });
    const tabletMesh = markNamedPart(makeMesh('chair_writing_tablet', bakeConvexEdgeHighlight(tabletGeo), matWood));
    tabletMesh.position.set(0, L.tabletThick * 0.5, 0);

    const penGroove = makeMesh('chair_pen_groove', makeRoundedBox(0.20 * S, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.5), matFrame);
    penGroove.position.set(0.18 * S, L.tabletThick + 0.002 * S, 0.225 * S);

    const pencilGeo = makeLatheProfile([[0, 0], [L.rPencil, 0], [L.rPencil, 0.135 * S], [0, 0.162 * S]], 6);
    const pencil = makeMesh('chair_tablet_pencil', pencilGeo, matPencil);
    pencil.rotation.z = -Math.PI * 0.5;
    pencil.position.set(0.10 * S, L.tabletThick + L.rPencil + 0.003 * S, 0.225 * S);
    pencilGeo.dispose();

    const notebookCover = markNamedPart(makeMesh('chair_tablet_notebook', makeRoundedBox(0.175 * S, 0.014 * S, 0.225 * S, 0.004 * S, 1, 2.5), matBook));
    notebookCover.position.set(0.17 * S, L.tabletThick + 0.007 * S, 0.095 * S);
    notebookCover.rotation.y = -0.07;
    mountSurfaceDecal('chair_notebook_decal', notebookCover, matNotebookDecal, [0.16 * S, 0.21 * S], { face: '+y', surfaceOffset: 0.0045 * S });

    // Clip-on study reading lamp at front-right corner of writing tablet (nightMode accent)
    const lampX = -0.015 * S, lampZ = 0.235 * S;
    const lampClip = makeMesh('chair_lamp_clip', makeRoundedBox(0.042 * S, 0.038 * S, 0.042 * S, 0.008 * S, 1, 2.5), matFrame);
    lampClip.position.set(lampX, L.tabletThick * 0.55, lampZ);
    const lampNeckGeo = makeTaperedTube([
        [lampX, L.tabletThick + 0.01 * S, lampZ],
        [lampX - 0.01 * S, L.tabletThick + 0.12 * S, lampZ + 0.02 * S],
        [lampX + 0.055 * S, L.tabletThick + 0.175 * S, lampZ - 0.025 * S]
    ], 0.0065 * S, 10, 8);
    const lampNeck = makeMesh('chair_lamp_neck', lampNeckGeo, matChrome);
    const lampHead = makeMesh('chair_lamp_head', makeRoundedBox(0.068 * S, 0.022 * S, 0.036 * S, 0.008 * S, 2, 2.4), matFrame);
    lampHead.position.set(lampX + 0.068 * S, L.tabletThick + 0.172 * S, lampZ - 0.036 * S);
    lampHead.rotation.set(0.28, -0.35, -0.22);
    const lampLed = makeMesh('chair_lamp_led', makeRoundedBox(0.052 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5), matGlow, false);
    lampLed.position.set(lampX + 0.068 * S, L.tabletThick + 0.162 * S, lampZ - 0.036 * S);
    lampLed.rotation.set(0.28, -0.35, -0.22);

    tabletOff.add(tabletMesh, penGroove, pencil, notebookCover, lampClip, lampNeck, lampHead, lampLed);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', tabletOff, [L.tabletCenterLocalX, L.tabletThick, L.tabletCenterLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, -L.trayH * 0.20, -L.trayD * 0.50], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatSurfaceY * 0.52, 0],
        halfExtents: [L.seatW * 0.56, L.seatSurfaceY * 0.52, L.seatD * 0.54],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_back', type: 'box', parentNode: animGroup,
        center: [0, L.backY, L.backZ],
        halfExtents: [L.seatW * 0.48, L.backH * 0.58, 0.05 * S],
        rot: [-0.12, 0, 0],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_tablet', type: 'box', parentNode: tabletOff,
        center: [L.tabletCenterLocalX, L.tabletThick * 0.5, L.tabletCenterLocalZ],
        halfExtents: [0.23 * S, 0.025 * S, 0.22 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}