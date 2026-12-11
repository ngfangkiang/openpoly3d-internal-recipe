// Asset: post_apocalyptic_chair | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Scavenger armchair with steel pipe frame, patched leather cushions, sliding under-seat stash drawer, and optional salvage lantern kit.
export const meta = {
    id: 'post_apocalyptic_chair',
    name: 'Post-Apocalyptic Scrap Chair',
    pack: 'post_apocalyptic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'openable_drawer', 'salvage_prop'],
    sceneTags: ['chair', 'post_apocalyptic', 'wasteland', 'scrap', 'furniture', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_wasteland', options: ['rust_wasteland', 'bunker_olive', 'ash_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.74, step: 0.05 },
        hasSalvageKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wasteland Scrap Chair', values: { colorway: 'rust_wasteland', accentColor: '', widthSpan: 0.62, hasSalvageKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Bunker Seat', values: { colorway: 'bunker_olive', accentColor: '', widthSpan: 0.54, hasSalvageKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Raider Boss Throne', values: { colorway: 'ash_raider', accentColor: '', widthSpan: 0.74, hasSalvageKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Outpost Night Watch', values: { colorway: 'rust_wasteland', accentColor: '#FF9E2C', widthSpan: 0.64, hasSalvageKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Outpost Chair', values: { colorway: 'bunker_olive', accentColor: '#00E5FF', widthSpan: 0.68, hasSalvageKit: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wasteland_scrap_table', 'bunker_supply_locker', 'salvage_oil_lantern', 'outpost_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_wasteland', 'bunker_olive', 'ash_raider'], 'rust_wasteland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.54, 0.74, 0.62);
    const hasSalvageKit = options.hasSalvageKit !== undefined ? Boolean(options.hasSalvageKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSalvageKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_wasteland: { plate: '#8C4B32', frame: '#3A414A', leather: '#6B442A', patch: '#523420', brass: '#D4A24C', rubber: '#282C32', glow: '#FF9E2C', decalBg: '#3D3732', decalInk: '#E8B84B' },
        bunker_olive: { plate: '#4F5E48', frame: '#323940', leather: '#5C3C24', patch: '#422B1B', brass: '#C8A048', rubber: '#25292E', glow: '#00E5FF', decalBg: '#2F382B', decalInk: '#D9E4C8' },
        ash_raider: { plate: '#4D525B', frame: '#292D34', leather: '#7A3535', patch: '#4F2222', brass: '#B8C4D0', rubber: '#202328', glow: '#FF3B6B', decalBg: '#2A2D33', decalInk: '#F06A5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_wasteland;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: widthSpan * S,
        seatD: 0.54 * S,
        seatY: 0.45 * S,
        cushionH: 0.084 * S,
        panH: 0.044 * S,
        legTopY: 0.36 * S,
        stretcherY: 0.12 * S,
        drawerW: Math.max(0.28 * S, widthSpan * S - 0.20 * S),
        drawerH: 0.102 * S,
        drawerD: 0.39 * S,
        drawerY: 0.270 * S,
        drawerStroke: 0.24 * S,
        backTopY: 1.03 * S,
        backH: 0.50 * S,
        backCenterY: 0.74 * S,
        armY: 0.64 * S,
        rLeg: 0.022 * S,
        rBolt: 0.011 * S,
        rBulb: 0.026 * S
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matPlate = makeMat('mat_scrap_plate', 'primary_surface', { color: pal.plate, roughness: 0.62, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines', weathering: 'subtle' });
    const matFrame = makeMat('mat_scrap_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matLeather = makeMat('mat_chair_leather', 'cloth_accent', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: 'subtle' });
    const matPatch = makeMat('mat_chair_patch', 'secondary_trim', { color: pal.patch, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_scrap_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_back_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.decalInk;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - 20, 44);
            ctx.lineTo(i - 40, 44);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i, h - 44);
            ctx.lineTo(i + 20, h - 44);
            ctx.lineTo(i - 20, h);
            ctx.lineTo(i - 40, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 54, w - 36, h - 108);
        ctx.fillStyle = pal.decalInk;
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 07', w * 0.5, h * 0.44, w - 64);
        ctx.font = 'bold 30px monospace';
        ctx.fillText('SALVAGE RIG', w * 0.5, h * 0.66, w - 64);
    }, { width: 512, height: 320, roughness: 0.68, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_wasteland;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scrap_plate) matByName.mat_scrap_plate.color.set(p.plate);
        if (matByName.mat_scrap_frame) matByName.mat_scrap_frame.color.set(p.frame);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_patch) matByName.mat_chair_patch.color.set(p.patch);
        if (matByName.mat_scrap_brass) matByName.mat_scrap_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.60);
        }
    });

    const seatPanY = L.seatY - L.cushionH - L.panH * 0.5 + 0.012 * S;
    const seatPan = markNamedPart(makeMesh('chair_seat_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.panH, L.seatD, 0.012 * S, 2, smoothVal)), matFrame));
    seatPan.position.set(0, seatPanY, 0);
    animGroup.add(seatPan);

    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW * 0.92, L.cushionH, L.seatD * 0.90, 0.036 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, L.seatY - L.cushionH * 0.5, 0.01 * S);
    animGroup.add(seatCushion);

    const seatPatch = makeMesh('chair_seat_patch', makeRoundedBox(L.seatW * 0.34, 0.014 * S, L.seatD * 0.42, 0.005 * S, 2, 2.4), matPatch);
    seatPatch.position.set(L.seatW * 0.14, L.seatY + 0.002 * S, 0.04 * S);
    seatPatch.rotation.y = (rand() - 0.5) * 0.09 + 0.06;
    const seatBelt = makeMesh('chair_seat_strap', makeRoundedBox(L.seatW * 0.94, 0.016 * S, 0.055 * S, 0.005 * S, 2, 2.5), matPatch);
    seatBelt.position.set(0, L.seatY - 0.002 * S, -0.08 * S);
    animGroup.add(seatPatch, seatBelt);

    const legX = L.seatW * 0.5 - 0.062 * S;
    const legZ = L.seatD * 0.5 - 0.062 * S;
    const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.025 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const pipeGeo = makeLatheProfile([[0, 0.028 * S], [L.rLeg * 0.88, 0.028 * S], [L.rLeg * 0.96, 0.18 * S], [L.rLeg * 1.12, L.legTopY], [0, L.legTopY]], 10);
    const flangeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.024 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const foot = makeMesh(`chair_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, pipeGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const flange = makeMesh(`chair_leg_flange_${tag}`, flangeGeo, matBrass);
            flange.position.set(lx, seatPanY - L.panH * 0.5 - 0.018 * S, lz);
            animGroup.add(foot, leg, flange);
        }
        const sideTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`chair_stretcher_${sideTag}`, [sx * legX, L.stretcherY, -legZ], [sx * legX, L.stretcherY, legZ], 0.013 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        const rail = makeMesh(`drawer_guide_${sideTag}`, makeRoundedBox(0.024 * S, L.drawerH + 0.024 * S, L.drawerD + 0.02 * S, 0.005 * S, 1, 2.5), matFrame);
        rail.position.set(sx * (L.drawerW * 0.5 + 0.018 * S), L.drawerY + 0.014 * S, -0.015 * S);
        animGroup.add(rail);
    }
    makeStrutBetween('chair_stretcher_rear', [-legX, L.stretcherY, -legZ], [legX, L.stretcherY, -legZ], 0.014 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    const drawerBackStop = makeMesh('drawer_rear_stop', makeRoundedBox(L.drawerW + 0.04 * S, L.drawerH + 0.02 * S, 0.020 * S, 0.004 * S, 1, 2.5), matFrame);
    drawerBackStop.position.set(0, L.drawerY + 0.014 * S, -L.drawerD * 0.5 - 0.024 * S);
    animGroup.add(drawerBackStop);
    footGeo.dispose(); pipeGeo.dispose(); flangeGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stash_pivot', animGroup, [0, L.drawerY, L.seatD * 0.5 - 0.075 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('chair_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matPlate));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, smoothVal)), matPlate);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('chair_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const postX = L.seatW * 0.5 - 0.075 * S;
    const postBotZ = -legZ;
    const postTopZ = -legZ - 0.095 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`chair_back_post_${tag}`, [sgn * postX, seatPanY - 0.01 * S, postBotZ], [sgn * postX, L.backTopY, postTopZ], 0.020 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    }
    makeStrutBetween('chair_back_bar_top', [-postX, L.backTopY - 0.045 * S, postTopZ + 0.006 * S], [postX, L.backTopY - 0.045 * S, postTopZ + 0.006 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('chair_back_bar_low', [-postX, L.seatY + 0.06 * S, postBotZ - 0.018 * S], [postX, L.seatY + 0.06 * S, postBotZ - 0.018 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.018 * S });

    const backZ = (postBotZ + postTopZ) * 0.5 + 0.012 * S;
    const backTiltX = -0.14;
    const backShell = markNamedPart(makeMesh('chair_back_shell', bakeConvexEdgeHighlight(makeCurvedPatch(L.seatW * 0.88, L.backH, 0.024 * S, 0.24, 0.04, { segX: 10, segY: 6 })), matPlate));
    backShell.position.set(0, L.backCenterY, backZ);
    backShell.rotation.x = backTiltX;
    animGroup.add(backShell);

    const backPad = markNamedPart(makeMesh('chair_back_cushion', makeRoundedBox(L.seatW * 0.74, L.backH * 0.72, 0.064 * S, 0.028 * S, 3, 2.2), matLeather));
    backPad.position.set(0, L.backCenterY + 0.01 * S, backZ + 0.036 * S);
    backPad.rotation.x = backTiltX;
    const backStrap = makeMesh('chair_back_strap', makeRoundedBox(L.seatW * 0.78, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.4), matPatch);
    backStrap.position.set(0, L.backCenterY - 0.06 * S, backZ + 0.064 * S);
    backStrap.rotation.x = backTiltX;
    animGroup.add(backPad, backStrap);

    const rearPlaque = markNamedPart(makeMesh('chair_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.62, L.backH * 0.56, 0.020 * S, 0.006 * S, 2, smoothVal)), matFrame));
    rearPlaque.position.set(0, L.backCenterY, backZ - 0.032 * S);
    rearPlaque.rotation.x = backTiltX;
    animGroup.add(rearPlaque);
    mountSurfaceDecal('chair_rear_stencil', rearPlaque, matStencil, [L.seatW * 0.52, L.backH * 0.44], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`chair_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass, false);
            bolt.position.set(sx * (L.seatW * 0.27), L.backCenterY + sy * (L.backH * 0.23), backZ - 0.041 * S);
            bolt.rotation.x = backTiltX;
            animGroup.add(bolt);
        }
    }

    const armX = L.seatW * 0.5 - 0.022 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`chair_arm_front_${tag}`, [sgn * armX, seatPanY, legZ - 0.02 * S], [sgn * armX, L.armY, legZ - 0.03 * S], 0.016 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`chair_arm_rail_${tag}`, [sgn * armX, L.armY, legZ - 0.03 * S], [sgn * postX, L.armY, postBotZ - 0.04 * S], 0.016 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        const armPad = markNamedPart(makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(0.068 * S, 0.036 * S, L.seatD * 0.72, 0.014 * S, 2, 2.3), matLeather));
        armPad.position.set(sgn * armX, L.armY + 0.020 * S, -0.01 * S);
        animGroup.add(armPad);

        if (hasSalvageKit) {
            const guardPlate = makeMesh(`chair_arm_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, L.seatD * 0.62, 0.005 * S, 2, smoothVal)), matPlate);
            guardPlate.position.set(sgn * (armX + 0.016 * S), L.armY - 0.08 * S, 0.01 * S);
            animGroup.add(guardPlate);
            for (const bz of [-0.10 * S, 0.10 * S]) {
                const rivet = makeMesh(`chair_arm_rivet_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass, false);
                rivet.rotation.y = Math.PI * 0.5;
                rivet.position.set(sgn * (armX + 0.026 * S), L.armY - 0.08 * S, bz);
                animGroup.add(rivet);
            }
        }
    }
    boltGeo.dispose();

    if (hasSalvageKit) {
        const crestPlate = makeMesh('chair_scrap_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.42, 0.095 * S, 0.020 * S, 0.006 * S, 2, smoothVal)), matPlate);
        crestPlate.position.set(-L.seatW * 0.16, L.backTopY + 0.022 * S, postTopZ + 0.012 * S);
        crestPlate.rotation.set(backTiltX, 0, -0.055);
        animGroup.add(crestPlate);

        const lntX = postX + 0.13 * S;
        const lntY = L.backTopY - 0.08 * S;
        const lntZ = postTopZ + 0.06 * S;
        makeStrutBetween('lantern_bracket_out', [postX, L.backTopY - 0.03 * S, postTopZ], [lntX, L.backTopY + 0.03 * S, lntZ], 0.012 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween('lantern_bracket_drop', [lntX, L.backTopY + 0.03 * S, lntZ], [lntX, lntY + 0.05 * S, lntZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

        const capGeo = makeLatheProfile([[0, 0.068 * S], [0.024 * S, 0.064 * S], [0.056 * S, 0.038 * S], [0.056 * S, 0.026 * S], [0, 0.026 * S]], 10);
        const baseGeo = makeLatheProfile([[0, -0.064 * S], [0.048 * S, -0.064 * S], [0.054 * S, -0.042 * S], [0.044 * S, -0.032 * S], [0, -0.032 * S]], 10);
        const globeGeo = makeLatheProfile([[0, -0.036 * S], [0.038 * S, -0.036 * S], [0.044 * S, 0], [0.038 * S, 0.032 * S], [0, 0.032 * S]], 12);

        const lntCap = markNamedPart(makeMesh('salvage_lantern_cap', capGeo, matFrame));
        lntCap.position.set(lntX, lntY, lntZ);
        const lntBase = makeMesh('salvage_lantern_base', baseGeo, matBrass);
        lntBase.position.set(lntX, lntY, lntZ);
        const lntGlobe = makeMesh('salvage_lantern_glass', globeGeo, matGlass, false);
        lntGlobe.position.set(lntX, lntY, lntZ);
        const lntBulb = makeMesh('salvage_lantern_bulb', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        lntBulb.position.set(lntX, lntY - 0.004 * S, lntZ);
        animGroup.add(lntCap, lntBase, lntGlobe, lntBulb);
        capGeo.dispose(); baseGeo.dispose(); globeGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const cx = lntX + Math.cos(ang) * 0.048 * S;
            const cz = lntZ + Math.sin(ang) * 0.048 * S;
            makeStrutBetween(`lantern_cage_${i}`, [cx, lntY - 0.044 * S, cz], [cx, lntY + 0.034 * S, cz], 0.0045 * S, matFrame, { parent: animGroup, embed: 0.008 * S });
        }
    }

    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [-armX, L.armY + 0.038 * S, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}