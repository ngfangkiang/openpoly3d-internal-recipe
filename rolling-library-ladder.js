// Asset: rolling_library_ladder | Pack: interior | OpenPoly3D V1.0 Recipe
// Leaning hardwood library ladder with brass rail-hook rollers, rolling caster wheels,
// under-platform sliding caddy drawer, foot brake lever, catalog plaque & reading lantern.

export const meta = {
    id: 'rolling_library_ladder',
    name: 'Rolling Library Ladder',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['climbable_ladder', 'rolling_casters', 'openable_drawer', 'surface_placement'],
    sceneTags: ['ladder', 'library', 'furniture', 'interior', 'wood', 'brass', 'study', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_iron', 'ebony_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 7, step: 1 },
        hasHandrails: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany & Brass', values: { colorway: 'mahogany_brass', accentColor: '', stepCount: 6, hasHandrails: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak 5-Step', values: { colorway: 'oak_iron', accentColor: '', stepCount: 5, hasHandrails: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Archive 7-Step', values: { colorway: 'ebony_copper', accentColor: '', stepCount: 7, hasHandrails: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Archive', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', stepCount: 6, hasHandrails: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Rail Oak', values: { colorway: 'oak_iron', accentColor: '#00E5FF', stepCount: 6, hasHandrails: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['grand_library_bookshelf', 'brass_reading_lamp', 'antique_rolling_book_cart', 'tufted_leather_reading_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_iron', 'ebony_copper'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepCount = clampInt(options.stepCount, 5, 7, 6);
    const hasHandrails = options.hasHandrails !== undefined ? Boolean(options.hasHandrails) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stepCount, hasHandrails, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#723B26', woodDark: '#4D2618', metal: '#D4A24C', iron: '#3A404A', grip: '#2C3038', book: '#8C2F39', glow: '#FF9E2C' },
        oak_iron: { wood: '#B4834E', woodDark: '#7C5630', metal: '#9EA8B4', iron: '#323842', grip: '#2A2E35', book: '#2F5D62', glow: '#FFD479' },
        ebony_copper: { wood: '#3D3532', woodDark: '#262120', metal: '#C97B53', iron: '#2A2F38', grip: '#23262C', book: '#2F6FD6', glow: '#FF8A47' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const leanRad = 14 * (Math.PI / 180);
    const tanLean = Math.tan(leanRad);
    const cosLean = Math.cos(leanRad);
    const sinLean = Math.sin(leanRad);
    const stepRise = 0.275 * S;
    const botY = 0.078 * S;
    const topY = botY + (stepCount + 0.58) * stepRise;
    const midY = (botY + topY) * 0.5;
    const stileLen = (topY - botY) / cosLean;
    const zBot = (midY - botY) * tanLean;
    const zTop = (midY - topY) * tanLean;

    const L = strictLayout({
        S, stepCount, hasHandrails, leanRad, tanLean, cosLean, sinLean,
        stepRise, botY, topY, midY, stileLen, zBot, zTop,
        ladderW: 0.48 * S, stileX: 0.24 * S, stileW: 0.044 * S, stileD: 0.088 * S,
        treadH: 0.032 * S, treadD: 0.118 * S, topTreadD: 0.195 * S,
        rWheel: 0.052 * S, wheelThick: 0.032 * S,
        rRoller: 0.032 * S, rollerThick: 0.024 * S,
        rRod: 0.008 * S, rRail: 0.014 * S,
        drawerW: 0.34 * S, drawerH: 0.068 * S, drawerD: 0.145 * S, drawerStroke: 0.11 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const zAtY = (y) => (L.midY - y) * L.tanLean;

    const matWood = makeMat('mat_ladder_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_ladder_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matMetal = makeMat('mat_ladder_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_ladder_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_ladder_rubber', 'secondary_trim', { color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y' });
    const matWheelRim = makeMat('mat_ladder_wheel_rim', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matBook = makeMat('mat_ladder_book', 'cloth_accent', { color: pal.book, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matParchment = makeMat('mat_ladder_parchment', 'primary_surface', { color: '#F2E5C9', roughness: 0.84, metalness: 0.0 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEBF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_catalog_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#251D17';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#D4A24C';
        for (const [rx, ry] of [[34, 34], [w - 34, 34], [34, h - 34], [w - 34, h - 34]]) {
            ctx.beginPath();
            ctx.arc(rx, ry, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#F6DFB0';
        ctx.font = 'bold 38px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVES · SEC. IV', w * 0.5, h * 0.52, w - 92);
    }, { width: 512, height: 144, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
        if (matByName.mat_ladder_wood_dark) matByName.mat_ladder_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.metal);
        if (matByName.mat_ladder_wheel_rim) matByName.mat_ladder_wheel_rim.color.set(p.metal);
        if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
        if (matByName.mat_ladder_rubber) matByName.mat_ladder_rubber.color.set(p.grip);
        if (matByName.mat_ladder_book) matByName.mat_ladder_book.color.set(p.book);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.60);
        }
    });

    // ---- 1. Primary Leaning Hardwood Stiles & Brass Corner Trim ----
    const stileGeo = makeRoundedBox(L.stileW, L.stileLen, L.stileD, 0.011 * S, 2, L.smoothness);
    const fluteGeo = makeRoundedBox(0.008 * S, L.stileLen * 0.78, L.stileD * 0.36, 0.003 * S, 1, 2.5);
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.018 * S, 0.092 * S, L.stileD + 0.018 * S, 0.009 * S, 2, 2.5));
    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.016 * S, 0.088 * S, L.stileD + 0.016 * S, 0.009 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stileX;

        const stile = markNamedPart(makeMesh(`ladder_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx, L.midY, 0);
        stile.rotation.x = -L.leanRad;
        animGroup.add(stile);

        const flute = makeMesh(`stile_flute_${tag}`, fluteGeo, matWoodDark);
        flute.position.set(sx + sgn * (L.stileW * 0.5 + 0.001 * S), L.midY, 0);
        flute.rotation.x = -L.leanRad;
        animGroup.add(flute);

        const boot = markNamedPart(makeMesh(`caster_boot_${tag}`, bootGeo, matMetal));
        boot.position.set(sx, L.botY + 0.028 * S, zAtY(L.botY + 0.028 * S));
        boot.rotation.x = -L.leanRad;
        animGroup.add(boot);

        const topCap = markNamedPart(makeMesh(`top_collar_${tag}`, topCapGeo, matMetal));
        topCap.position.set(sx, L.topY - 0.022 * S, zAtY(L.topY - 0.022 * S));
        topCap.rotation.x = -L.leanRad;
        animGroup.add(topCap);

        for (const bz of [-0.022 * S, 0.022 * S]) {
            const bBolt = makeMesh(`boot_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
            bBolt.position.set(sx + sgn * (L.stileW * 0.5 + 0.008 * S), L.botY + 0.028 * S, zAtY(L.botY + 0.028 * S) + bz);
            bBolt.rotation.z = -sgn * Math.PI * 0.5;
            animGroup.add(bBolt);
        }
    }
    stileGeo.dispose(); fluteGeo.dispose(); bootGeo.dispose(); topCapGeo.dispose();

    // ---- 2. Bottom Rolling Caster Wheels, Forks & Foot-Brake Lever ----
    const tireGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.5], [L.rWheel * 0.70, -L.wheelThick * 0.5],
        [L.rWheel, -L.wheelThick * 0.36], [L.rWheel, L.wheelThick * 0.36],
        [L.rWheel * 0.70, L.wheelThick * 0.5], [0, L.wheelThick * 0.5]
    ], 16);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.58], [L.rWheel * 0.52, -L.wheelThick * 0.54],
        [L.rWheel * 0.58, -L.wheelThick * 0.32], [L.rWheel * 0.58, L.wheelThick * 0.32],
        [L.rWheel * 0.52, L.wheelThick * 0.54], [0, L.wheelThick * 0.58]
    ], 12);
    const forkCheekGeo = makeRoundedBox(0.012 * S, 0.068 * S, 0.044 * S, 0.004 * S, 1, 2.4);
    const axleZ = L.zBot + 0.010 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stileX;

        for (const sideSgn of [-1, 1]) {
            const cheek = makeMesh(`caster_fork_${tag}_${sideSgn > 0 ? 'o' : 'i'}`, forkCheekGeo, matIron);
            cheek.position.set(sx + sideSgn * (L.stileW * 0.42), L.rWheel + 0.022 * S, axleZ);
            animGroup.add(cheek);
        }

        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx, L.rWheel, axleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const tire = makeMesh(`caster_tire_${tag}`, tireGeo, matRubber);
        tire.rotation.x = Math.PI * 0.5;
        const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matWheelRim);
        hub.rotation.x = Math.PI * 0.5;
        wheelPivot.add(tire, hub);
    }
    tireGeo.dispose(); hubGeo.dispose(); forkCheekGeo.dispose();

    const barY = L.botY + 0.030 * S;
    const barZ = zAtY(barY) - 0.006 * S;
    makeStrutBetween('lower_stabilizer_bar', [-L.stileX, barY, barZ], [L.stileX, barY, barZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const brakeHub = makeMesh('brake_mount_hub', makeRoundedBox(0.068 * S, 0.042 * S, 0.044 * S, 0.007 * S, 1, 2.5), matMetal);
    brakeHub.position.set(0, barY, barZ);
    animGroup.add(brakeHub);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, barY, barZ + 0.014 * S], {
        role: 'brake_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-40, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.58, 0, 0] });
    const leverArm = makeMesh('brake_lever_arm', makeRoundedBox(0.022 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.4), matIron);
    leverArm.position.set(0, -0.006 * S, 0.042 * S);
    const leverPad = makeMesh('brake_pedal_pad', makeRoundedBox(0.056 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.5), matRubber);
    leverPad.position.set(0, -0.004 * S, 0.082 * S);
    leverOff.add(leverArm, leverPad);

    // ---- 3. Horizontal Sculpted Treads, Non-Slip Inlays & Under-Step Tie Rods ----
    const treadW = L.ladderW - L.stileW + 0.028 * S;
    const stdTreadGeo = makeRoundedBox(treadW, L.treadH, L.treadD, 0.007 * S, 2, L.smoothness);
    const stdGripGeo = makeRoundedBox(treadW - 0.056 * S, 0.006 * S, L.treadD * 0.44, 0.002 * S, 1, 2.5);
    const topTreadGeo = makeRoundedBox(treadW, L.treadH + 0.006 * S, L.topTreadD, 0.008 * S, 2, L.smoothness);
    const topGripGeo = makeRoundedBox(treadW - 0.056 * S, 0.006 * S, L.topTreadD * 0.46, 0.002 * S, 1, 2.5);

    let topStepY = L.botY;
    let topStepZ = 0;
    let midStepY = L.midY;
    let midStepZ = 0;

    for (let i = 0; i < L.stepCount; i++) {
        const sy = L.botY + (i + 0.82) * L.stepRise;
        const sz = zAtY(sy);
        const isTop = i === L.stepCount - 1;
        const zFwd = isTop ? 0.036 * S : 0.010 * S;

        if (isTop) { topStepY = sy; topStepZ = sz + zFwd; }
        if (i === Math.floor(L.stepCount * 0.5)) { midStepY = sy; midStepZ = sz + zFwd; }

        const tread = markNamedPart(makeMesh(`ladder_step_${i + 1}`, isTop ? topTreadGeo : stdTreadGeo, matWood));
        tread.position.set(0, sy, sz + zFwd);
        animGroup.add(tread);

        const grip = makeMesh(`step_grip_${i + 1}`, isTop ? topGripGeo : stdGripGeo, matRubber);
        grip.position.set(0, sy + (isTop ? (L.treadH + 0.006 * S) : L.treadH) * 0.5 + 0.003 * S, sz + zFwd + 0.014 * S);
        animGroup.add(grip);

        const rodY = sy - L.treadH * 0.5 - 0.012 * S;
        const rodZ = zAtY(rodY);
        const rodHalfX = L.stileX + L.stileW * 0.5 + 0.008 * S;
        makeStrutBetween(`step_tierod_${i + 1}`, [-rodHalfX, rodY, rodZ], [rodHalfX, rodY, rodZ], L.rRod, matIron, { parent: animGroup, embed: 0.004 * S });

        for (const sgn of [-1, 1]) {
            const nut = makeMesh(`tierod_nut_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
            nut.position.set(sgn * (L.stileX + L.stileW * 0.5 + 0.004 * S), rodY, rodZ);
            nut.rotation.z = -sgn * Math.PI * 0.5;
            animGroup.add(nut);
        }
    }
    stdTreadGeo.dispose(); stdGripGeo.dispose(); topTreadGeo.dispose(); topGripGeo.dispose();

    // Twin brass gusset brackets under widened top platform (rear & front rigidity)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (L.stileX - L.stileW * 0.5 - 0.008 * S);
        makeStrutBetween(`top_gusset_${tag}`, [gx, topStepY - 0.105 * S, zAtY(topStepY - 0.105 * S) + 0.012 * S], [gx, topStepY - 0.012 * S, topStepZ + L.topTreadD * 0.34], 0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    }

    // ---- 4. Under-Platform Sliding Bookmark & Index Caddy Drawer (prismatic_slide) ----
    const caddyY = topStepY - L.treadH * 0.5 - L.drawerH * 0.5 - 0.010 * S;
    const caddyCenterZ = topStepZ - 0.008 * S;
    const caddyBay = markNamedPart(makeMesh('drawer_caddy_bay', makeRecessedPanel(L.drawerW + 0.026 * S, L.drawerH + 0.022 * S, L.drawerD + 0.016 * S, 0.013 * S, L.drawerD * 0.90, 0.005 * S, { upAxis: '+z' }), matWoodDark));
    caddyBay.position.set(0, caddyY, caddyCenterZ);
    animGroup.add(caddyBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_caddy_pivot', animGroup, [0, caddyY, caddyCenterZ + L.drawerD * 0.5 + 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_caddy_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_caddy_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('drawer_caddy_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matMetal);
    drawerPull.position.set(0, 0, 0.020 * S);
    const scrollGeo = makeLatheProfile([[0, -0.055 * S], [0.012 * S, -0.055 * S], [0.012 * S, 0.055 * S], [0, 0.055 * S]], 8);
    const drawerScroll = makeMesh('drawer_parchment_scroll', scrollGeo, matParchment);
    drawerScroll.rotation.z = Math.PI * 0.5;
    drawerScroll.position.set(-0.04 * S, -0.008 * S, -L.drawerD * 0.48);
    const drawerNoteBook = makeMesh('drawer_index_book', makeRoundedBox(0.088 * S, 0.018 * S, 0.068 * S, 0.004 * S, 1, 2.4), matBook);
    drawerNoteBook.position.set(0.065 * S, -0.012 * S, -L.drawerD * 0.50);
    drawerNoteBook.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerScroll, drawerNoteBook);
    scrollGeo.dispose();

    // ---- 5. Top Header Rail, Brass Catalog Plaque & Swan-Neck Track Rollers ----
    const headerY = L.topY - 0.048 * S;
    const headerZ = zAtY(headerY);
    const headerBeam = markNamedPart(makeMesh('top_header_beam', makeRoundedBox(treadW, 0.072 * S, 0.046 * S, 0.008 * S, 2, L.smoothness), matWoodDark));
    headerBeam.position.set(0, headerY, headerZ);
    headerBeam.rotation.x = -L.leanRad;
    animGroup.add(headerBeam);

    const plaqueFrame = markNamedPart(makeMesh('catalog_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.064 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matMetal));
    plaqueFrame.rotation.x = -L.leanRad;
    mountOnBounds(plaqueFrame, headerBeam, '+z', 0.003 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('catalog_plaque_decal', plaqueFrame, plaqueDecalMat, [0.22 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const upperRollerGeo = makeLatheProfile([
        [0, -L.rollerThick * 0.5], [L.rRoller, -L.rollerThick * 0.5],
        [L.rRoller, -L.rollerThick * 0.24], [L.rRoller * 0.74, -L.rollerThick * 0.16],
        [L.rRoller * 0.74, L.rollerThick * 0.16], [L.rRoller, L.rollerThick * 0.24],
        [L.rRoller, L.rollerThick * 0.5], [0, L.rollerThick * 0.5]
    ], 14);
    const hookPts = [
        [0, -0.025 * S, 0.005 * S],
        [0, 0.055 * S, -0.012 * S],
        [0, 0.115 * S, -0.046 * S],
        [0, 0.125 * S, -0.105 * S],
        [0, 0.078 * S, -0.135 * S],
        [0, 0.022 * S, -0.122 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.010 * S], 16, 10, { profile: 'rect', aspect: 1.35 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stileX;
        const hook = markNamedPart(makeMesh(`top_rail_hook_${tag}`, hookGeo, matMetal));
        hook.position.set(sx, L.topY, L.zTop);
        animGroup.add(hook);

        const rollerY = L.topY + 0.072 * S;
        const rollerZ = L.zTop - 0.080 * S;
        const rollerPivot = markNamedPart(mountPivotAtLocal(`roller_${tag}_pivot`, animGroup, [sx, rollerY, rollerZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const rollerMesh = makeMesh(`top_track_roller_${tag}`, upperRollerGeo, matWheelRim);
        rollerMesh.rotation.x = Math.PI * 0.5;
        rollerPivot.add(rollerMesh);

        makeStrutBetween(`roller_axle_${tag}`, [sx - 0.024 * S, rollerY, rollerZ], [sx + 0.024 * S, rollerY, rollerZ], 0.007 * S, matIron, { parent: animGroup, embed: 0.004 * S });
        makeStrutBetween(`roller_yoke_${tag}`, [sx, L.topY + 0.015 * S, L.zTop - 0.010 * S], [sx, rollerY, rollerZ], 0.010 * S, matMetal, { parent: animGroup, embed: 0.010 * S });
    }
    upperRollerGeo.dispose(); hookGeo.dispose();

    // ---- 6. Optional Curved Brass Safety Handrails (hasHandrails structure knob) ----
    if (L.hasHandrails) {
        const railBotY = L.botY + 0.38 * S;
        const railTopY = L.topY - 0.14 * S;
        const railOutZ = 0.082 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.stileX + L.stileW * 0.5 + 0.044 * S);
            const stileOuterX = sgn * (L.stileX + L.stileW * 0.5 - 0.006 * S);
            const railPts = [
                [stileOuterX, railBotY, zAtY(railBotY) + 0.012 * S],
                [rx, railBotY + 0.045 * S, zAtY(railBotY + 0.045 * S) + railOutZ],
                [rx, (railBotY + railTopY) * 0.5, zAtY((railBotY + railTopY) * 0.5) + railOutZ],
                [rx, railTopY - 0.045 * S, zAtY(railTopY - 0.045 * S) + railOutZ],
                [stileOuterX, railTopY, zAtY(railTopY) + 0.012 * S]
            ];
            const railMesh = markNamedPart(makeMesh(`safety_handrail_${tag}`, makeTaperedTube(railPts, L.rRail, 18, 10), matMetal));
            animGroup.add(railMesh);

            for (const frac of [0.22, 0.50, 0.78]) {
                const sy = railBotY + (railTopY - railBotY) * frac;
                const sz = zAtY(sy);
                makeStrutBetween(`handrail_stanchion_${tag}_${Math.round(frac * 100)}`, [stileOuterX, sy, sz + 0.012 * S], [rx, sy, sz + railOutZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.010 * S });
            }
        }
    }

    // ---- 7. Asymmetric Clip-On Brass Reading Lantern (Upper-Left Stile) ----
    const lantY = L.topY - 0.34 * S;
    const lantZ = zAtY(lantY);
    const clampX = L.stileX + L.stileW * 0.5;
    const lantClamp = markNamedPart(makeMesh('lantern_stile_clamp', makeRoundedBox(0.028 * S, 0.056 * S, L.stileD + 0.014 * S, 0.006 * S, 1, 2.5), matIron));
    lantClamp.position.set(L.stileX + 0.008 * S, lantY, lantZ);
    lantClamp.rotation.x = -L.leanRad;
    animGroup.add(lantClamp);

    const lantArmPts = [
        [clampX - 0.005 * S, lantY, lantZ + 0.010 * S],
        [clampX + 0.075 * S, lantY + 0.055 * S, lantZ + 0.038 * S],
        [clampX + 0.125 * S, lantY + 0.048 * S, lantZ + 0.055 * S],
        [clampX + 0.132 * S, lantY + 0.012 * S, lantZ + 0.058 * S]
    ];
    const lantArm = makeMesh('lantern_gooseneck_arm', makeTaperedTube(lantArmPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.008 * S], 12, 8), matMetal);
    animGroup.add(lantArm);

    const lx = clampX + 0.132 * S;
    const ly = lantY - 0.055 * S;
    const lz = lantZ + 0.058 * S;
    const lantCapGeo = makeLatheProfile([[0, 0.045 * S], [0.048 * S, 0.045 * S], [0.036 * S, 0.068 * S], [0.014 * S, 0.082 * S], [0, 0.092 * S]], 12);
    const lantBaseGeo = makeLatheProfile([[0, -0.056 * S], [0.022 * S, -0.052 * S], [0.038 * S, -0.038 * S], [0.038 * S, -0.026 * S], [0, -0.026 * S]], 12);
    const lantGlassGeo = makeLatheProfile([[0, -0.028 * S], [0.034 * S, -0.028 * S], [0.038 * S, 0.008 * S], [0.034 * S, 0.046 * S], [0, 0.046 * S]], 12);
    const lantCoreGeo = makeLatheProfile([[0, -0.016 * S], [0.014 * S, -0.006 * S], [0.016 * S, 0.012 * S], [0.009 * S, 0.028 * S], [0, 0.032 * S]], 10);

    const lantCap = markNamedPart(makeMesh('lantern_brass_cap', lantCapGeo, matMetal));
    lantCap.position.set(lx, ly, lz);
    const lantBase = makeMesh('lantern_brass_base', lantBaseGeo, matMetal);
    lantBase.position.set(lx, ly, lz);
    const lantGlass = makeMesh('lantern_glass_globe', lantGlassGeo, matGlass, false);
    lantGlass.position.set(lx, ly, lz);
    const lantCore = makeMesh('lantern_filament_core', lantCoreGeo, matGlow, false);
    lantCore.position.set(lx, ly, lz);
    animGroup.add(lantCap, lantBase, lantGlass, lantCore);

    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + 0.4;
        const cx = lx + Math.cos(ang) * 0.041 * S;
        const cz = lz + Math.sin(ang) * 0.041 * S;
        makeStrutBetween(`lantern_cage_rib_${k + 1}`, [cx, ly - 0.034 * S, cz], [cx, ly + 0.048 * S, cz], 0.0035 * S, matIron, { parent: animGroup, embed: 0.004 * S });
    }
    lantCapGeo.dispose(); lantBaseGeo.dispose(); lantGlassGeo.dispose(); lantCoreGeo.dispose(); boltGeo.dispose();

    // ---- 8. Sockets & Analytical OBB Colliders ----
    addSocket('top_stack', animGroup, [0, topStepY + (L.treadH + 0.006 * S) * 0.5, topStepZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [0, midStepY + L.treadH * 0.5, midStepZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_ladder_frame', type: 'box', parentNode: animGroup,
        center: [0, L.midY, 0], rot: [-L.leanRad, 0, 0],
        halfExtents: [L.stileX + L.stileW * 0.5 + (L.hasHandrails ? 0.06 * S : 0.01 * S), L.stileLen * 0.5 + 0.06 * S, 0.11 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_caster_base', type: 'box', parentNode: animGroup,
        center: [0, L.rWheel + 0.02 * S, axleZ], rot: [0, 0, 0],
        halfExtents: [L.stileX + 0.04 * S, L.rWheel + 0.02 * S, 0.07 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}