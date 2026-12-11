// Asset: boutique_clothing_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique rolling clothing rack with recessed sliding accessory drawer, telescoping side arm, and sculpted hanging garments.
// Rig: hinge_mechanism (drawer_main_pivot + extender_l_pivot prismatic slides) | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'boutique_clothing_rack',
    name: 'Boutique Clothing Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garment_display', 'openable_drawer', 'rolling_casters', 'surface_placement'],
    sceneTags: ['clothing_rack', 'garment_rack', 'boutique', 'retail', 'furniture', 'wardrobe', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boutique_brass', options: ['boutique_brass', 'nordic_oak', 'matte_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.00, max: 1.56, step: 0.14 },
        garmentCount: { type: 'number', group: 'structure', default: 5, min: 0, max: 7, step: 1 },
        hasTopSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Boutique Brass Showcase', values: { colorway: 'boutique_brass', accentColor: '', widthSpan: 1.28, garmentCount: 5, hasTopSign: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Nordic Rack', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.00, garmentCount: 3, hasTopSign: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Noir Flagship', values: { colorway: 'matte_noir', accentColor: '', widthSpan: 1.56, garmentCount: 7, hasTopSign: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Evening Boutique Glow', values: { colorway: 'boutique_brass', accentColor: '#FF9E2C', widthSpan: 1.42, garmentCount: 6, hasTopSign: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Minimal Empty Frame', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.14, garmentCount: 0, hasTopSign: false, openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['boutique_checkout_counter', 'standing_boutique_mirror', 'retail_display_mannequin', 'wooden_shoe_display_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boutique_brass', 'nordic_oak', 'matte_noir'], 'boutique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.00, 1.56, 1.28);
    const garmentCount = clampInt(options.garmentCount, 0, 7, 5);
    const hasTopSign = options.hasTopSign !== undefined ? Boolean(options.hasTopSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthSpan, garmentCount, hasTopSign, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        boutique_brass: {
            wood: '#8D5E38', frame: '#D4A24C', trim: '#2E343E', signBg: '#FFF6E5', signInk: '#2E343E',
            clothA: '#C93B4B', clothB: '#2F6FD6', clothC: '#E2C285', clothD: '#3B8C5A', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#D6B68B', frame: '#B8C4D0', trim: '#4A5260', signBg: '#F4F7FA', signInk: '#3A414A',
            clothA: '#3B8C5A', clothB: '#E69F73', clothC: '#587CA6', clothD: '#D9B86C', glow: '#FFF0B3'
        },
        matte_noir: {
            wood: '#3E4450', frame: '#2A2F38', trim: '#D4A24C', signBg: '#232730', signInk: '#F5E6C8',
            clothA: '#D4A24C', clothB: '#C93B4B', clothC: '#E8ECF2', clothD: '#46688A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.boutique_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rackW: widthSpan,
        rackD: 0.54,
        casterH: 0.078,
        rCaster: 0.030,
        plinthH: 0.22,
        plinthW: widthSpan - 0.06,
        plinthD: 0.48,
        plinthTopY: 0.078 + 0.22,
        wallThick: 0.028,
        drawerW: widthSpan - 0.16,
        drawerH: 0.155,
        drawerD: 0.40,
        drawerStroke: 0.26,
        railY: 1.52,
        rRail: 0.017,
        rPost: 0.015,
        postHalfX: widthSpan * 0.5 - 0.075,
        postFootZ: 0.175,
        extenderStroke: 0.22,
        signW: Math.min(0.68, widthSpan * 0.54),
        signH: 0.15,
        signD: 0.044,
        signY: 1.69,
        garmentCount,
        hasTopSign
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matFrame = makeMat('mat_rack_frame', 'metal_hardware', { color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_rack_trim', 'metal_hardware', { color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matSignBody = makeMat('mat_rack_sign', 'primary_surface', { color: pal.signBg, roughness: 0.44, metalness: 0.04 });
    const matClothA = makeMat('mat_garment_a', 'cloth_accent', { color: pal.clothA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothB = makeMat('mat_garment_b', 'cloth_accent', { color: pal.clothB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothC = makeMat('mat_garment_c', 'cloth_accent', { color: pal.clothC, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothD = makeMat('mat_garment_d', 'cloth_accent', { color: pal.clothD, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.frame;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 52px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.42, w - 70);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = pal.frame;
        ctx.fillText('NEW COLLECTION', w * 0.5, h * 0.74, w - 90);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boutique_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_sign) matByName.mat_rack_sign.color.set(p.signBg);
        if (matByName.mat_garment_a) matByName.mat_garment_a.color.set(p.clothA);
        if (matByName.mat_garment_b) matByName.mat_garment_b.color.set(p.clothB);
        if (matByName.mat_garment_c) matByName.mat_garment_c.color.set(p.clothC);
        if (matByName.mat_garment_d) matByName.mat_garment_d.color.set(p.clothD);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.20);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
    });

    // 1. Rolling Caster Assembly (4 corners sitting at y = 0)
    const wheelGeo = makeLatheProfile([
        [0, -0.015], [L.rCaster * 0.72, -0.015], [L.rCaster, -0.010],
        [L.rCaster, 0.010], [L.rCaster * 0.72, 0.015], [0, 0.015]
    ], 12);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.018], [0.011, -0.018], [0.011, 0.018], [0, 0.018]], 8);
    hubGeo.rotateZ(Math.PI * 0.5);
    const plateGeo = makeRoundedBox(0.068, 0.012, 0.068, 0.004, 1, 2.5);
    const forkGeo = makeRoundedBox(0.044, 0.044, 0.036, 0.006, 1, 2.4);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.plinthW * 0.5 - 0.085);
            const cz = sz * (L.plinthD * 0.5 - 0.075);
            const wheel = markNamedPart(makeMesh(`rack_caster_wheel_${tag}`, wheelGeo, matRubber));
            wheel.position.set(cx, L.rCaster, cz);
            const hub = makeMesh(`rack_caster_hub_${tag}`, hubGeo, matFrame);
            hub.position.set(cx, L.rCaster, cz);
            const fork = makeMesh(`rack_caster_fork_${tag}`, forkGeo, matTrim);
            fork.position.set(cx, L.rCaster + 0.026, cz);
            const plate = makeMesh(`rack_caster_plate_${tag}`, plateGeo, matTrim);
            plate.position.set(cx, L.casterH, cz);
            animGroup.add(wheel, hub, fork, plate);
        }
    }
    wheelGeo.dispose(); hubGeo.dispose(); plateGeo.dispose(); forkGeo.dispose();

    // 2. Lower Boutique Cabinet Plinth (Hollow Recessed Front Bay for Drawer)
    const plinthBottom = makeMesh('rack_plinth_bottom', makeRoundedBox(L.plinthW, L.wallThick, L.plinthD, 0.008, 2, smoothVal), matWood);
    plinthBottom.position.set(0, L.casterH + L.wallThick * 0.5, 0);
    const plinthTop = markNamedPart(makeMesh('rack_plinth_top', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.018, L.wallThick + 0.006, L.plinthD + 0.018, 0.010, 2, smoothVal)), matWood));
    plinthTop.position.set(0, L.plinthTopY - (L.wallThick + 0.006) * 0.5, 0);
    const innerH = L.plinthH - L.wallThick * 2 - 0.004;
    const innerY = L.casterH + L.wallThick + innerH * 0.5;
    animGroup.add(plinthBottom, plinthTop);

    for (const sgn of [-1, 1]) {
        const sideWall = makeMesh(`rack_plinth_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.wallThick, innerH + 0.016, L.plinthD - 0.012, 0.006, 1, 2.5), matWood);
        sideWall.position.set(sgn * (L.plinthW * 0.5 - L.wallThick * 0.5), innerY, 0);
        const trimBand = makeMesh(`rack_plinth_trim_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.008, 0.014, L.plinthD - 0.024, 0.003, 1, 2.6), matFrame);
        trimBand.position.set(sgn * (L.plinthW * 0.5 + 0.002), L.plinthTopY - 0.018, 0);
        animGroup.add(sideWall, trimBand);
    }

    const backPanel = markNamedPart(makeMesh('rack_plinth_back', makeRecessedPanel(L.plinthW - 0.024, innerH + 0.016, 0.032, 0.026, 0.014, 0.005), matWood));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, innerY, -L.plinthD * 0.5 + 0.016);
    const rearBadge = makeMesh('rack_rear_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.010, 0.003, 1, 2.5)), matFrame);
    rearBadge.position.set(0, innerY, -L.plinthD * 0.5 - 0.002);
    animGroup.add(backPanel, rearBadge);

    // 3. Pull-Out Accessory Drawer (prismatic_slide along +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, innerY, L.plinthD * 0.5 - 0.016], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rack_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('rack_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.04, L.drawerH + 0.016, 0.024, 0.008, 2, smoothVal)), matWood);
    drawerFront.position.set(0, 0, 0.010);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`rack_drawer_pull_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.018, 0.024, 0.005, 1, 2.6)), matFrame);
        pull.position.set(sgn * (L.drawerW * 0.24), 0.004, 0.028);
        drawerOff.add(pull);
    }

    // Folded boutique scarves & accessories tucked inside the drawer cavity
    const insideScarfA = makeMesh('rack_drawer_scarf_a', makeRoundedBox(L.drawerW * 0.34, 0.042, L.drawerD * 0.56, 0.016, 2, 2.2), matClothC);
    insideScarfA.position.set(-L.drawerW * 0.22, -L.drawerH * 0.14, -L.drawerD * 0.52);
    insideScarfA.rotation.y = 0.06;
    const insideScarfB = makeMesh('rack_drawer_scarf_b', makeRoundedBox(L.drawerW * 0.32, 0.036, L.drawerD * 0.52, 0.014, 2, 2.2), matClothA);
    insideScarfB.position.set(L.drawerW * 0.21, -L.drawerH * 0.16, -L.drawerD * 0.50);
    insideScarfB.rotation.y = -0.05;
    drawerOff.add(insideScarfA, insideScarfB);

    // 4. Sculpted A-Frame Metal Uprights, Crossbar Rail & Rear Stabilizer
    const flangeGeo = makeLatheProfile([[0, 0], [0.032, 0], [0.028, 0.012], [0.020, 0.024], [0, 0.024]], 10);
    const collarGeo = makeLatheProfile([[0, -0.028], [0.024, -0.028], [0.026, 0], [0.024, 0.028], [0, 0.028]], 10);
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rRail * 1.15, 0], [L.rRail * 1.55, 0.018],
        [L.rRail * 1.35, 0.040], [L.rRail * 0.65, 0.052], [0, 0.056]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postHalfX;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const fz = sz * L.postFootZ;
            const flange = makeMesh(`rack_flange_${tag}_${zTag}`, flangeGeo, matTrim);
            flange.position.set(px, L.plinthTopY - 0.004, fz);
            animGroup.add(flange);
            makeStrutBetween(`rack_upright_${tag}_${zTag}`, [px, L.plinthTopY, fz], [px, L.railY, sz * 0.014], L.rPost, matFrame, { parent: animGroup, embed: 0.015 });
        }
        const sideBraceY = L.plinthTopY + 0.52;
        const braceHalfZ = L.postFootZ * (1 - 0.52 / (L.railY - L.plinthTopY)) + 0.008;
        makeStrutBetween(`rack_side_brace_${tag}`, [px, sideBraceY, -braceHalfZ], [px, sideBraceY, braceHalfZ], 0.011, matTrim, { parent: animGroup, embed: 0.014 });

        const topCollar = markNamedPart(makeMesh(`rack_top_collar_${tag}`, collarGeo, matTrim));
        topCollar.position.set(px, L.railY, 0);
        animGroup.add(topCollar);
    }

    // Main Top Hanging Rail
    const railGeo = makeLatheProfile([[0, -L.postHalfX - 0.04], [L.rRail, -L.postHalfX - 0.04], [L.rRail, L.postHalfX + 0.04], [0, L.postHalfX + 0.04]], 12);
    railGeo.rotateZ(-Math.PI * 0.5);
    const topRail = markNamedPart(makeMesh('rack_top_rail', railGeo, matFrame));
    topRail.position.set(0, L.railY, 0);
    animGroup.add(topRail);

    // Fixed Right End Finial (-X)
    const finialR = makeMesh('rack_finial_r', finialGeo, matFrame);
    finialR.position.set(-L.postHalfX - 0.036, L.railY, 0);
    finialR.rotation.z = Math.PI * 0.5;
    animGroup.add(finialR);

    // Rear Horizontal Stabilizer Bar (adds rear silhouette depth)
    const rearBarY = L.plinthTopY + 0.62;
    const rearBarZ = -L.postFootZ * (1 - 0.62 / (L.railY - L.plinthTopY)) - 0.004;
    makeStrutBetween('rack_rear_stabilizer', [-L.postHalfX, rearBarY, rearBarZ], [L.postHalfX, rearBarY, rearBarZ], 0.011, matTrim, { parent: animGroup, embed: 0.016 });

    // 5. Telescoping Left Extension Arm (+X prismatic_slide)
    const extenderPivot = markNamedPart(mountPivotAtLocal('extender_l_pivot', animGroup, [L.postHalfX + 0.02, L.railY, 0], {
        role: 'extension_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.extenderStroke] }, defaultOpenRatio: openAmount
    }));
    const extenderOff = makeOffsetGroup(extenderPivot, 'extender_l_offset', { pos: [openAmount * L.extenderStroke, 0, 0] });
    const extRodGeo = makeLatheProfile([[0, -0.20], [L.rRail * 0.72, -0.20], [L.rRail * 0.72, 0.04], [0, 0.04]], 10);
    extRodGeo.rotateZ(-Math.PI * 0.5);
    const extRod = markNamedPart(makeMesh('rack_extender_rod', extRodGeo, matFrame));
    const extFinial = makeMesh('rack_extender_finial', finialGeo, matFrame);
    extFinial.position.set(0.036, 0, 0);
    extFinial.rotation.z = -Math.PI * 0.5;
    extenderOff.add(extRod, extFinial);

    for (let i = 0; i < 2; i++) {
        const stopPin = makeMesh(`rack_extender_pin_${i}`, makeRoundedBox(0.012, 0.026, 0.012, 0.004, 1, 2.4), matTrim);
        stopPin.position.set(-0.04 - i * 0.07, 0.014, 0);
        extenderOff.add(stopPin);
    }

    flangeGeo.dispose(); collarGeo.dispose(); finialGeo.dispose(); railGeo.dispose(); extRodGeo.dispose();

    // 6. Optional Boutique Top Signboard & Warm Overhead LED Bar
    if (L.hasTopSign) {
        const signRiserX = L.signW * 0.34;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_sign_riser_${sgn > 0 ? 'l' : 'r'}`, [sgn * signRiserX, L.railY, 0], [sgn * signRiserX, L.signY - L.signH * 0.45, 0], 0.009, matTrim, { parent: animGroup, embed: 0.014 });
        }
        const signFrame = markNamedPart(makeMesh('rack_top_sign_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.024, L.signH + 0.024, L.signD, 0.010, 2, smoothVal)), matFrame));
        signFrame.position.set(0, L.signY, 0);
        const signCore = makeMesh('rack_top_sign_core', makeRoundedBox(L.signW, L.signH, L.signD + 0.008, 0.006, 1, 2.5), matSignBody);
        signCore.position.set(0, L.signY, 0);
        animGroup.add(signFrame, signCore);

        mountSurfaceDecal('rack_sign_decal_front', signCore, signDecalMat, [L.signW * 0.94, L.signH * 0.88], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('rack_sign_decal_back', signCore, signDecalMat, [L.signW * 0.94, L.signH * 0.88], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        // Warm Boutique Showcase LED Strip under signboard
        const ledHousing = makeMesh('rack_led_housing', makeRoundedBox(L.signW * 0.84, 0.018, 0.026, 0.005, 1, 2.5), matTrim);
        ledHousing.position.set(0, L.signY - L.signH * 0.5 - 0.014, 0);
        const ledBar = makeMesh('rack_led_bar', makeRoundedBox(L.signW * 0.78, 0.010, 0.016, 0.004, 1, 2.5), matGlow, false);
        ledBar.position.set(0, L.signY - L.signH * 0.5 - 0.020, 0);
        animGroup.add(ledHousing, ledBar);
    }

    // 7. Hanging Wooden Hangers & Sculpted Garments (0..7)
    const clothMats = [matClothA, matClothB, matClothC, matClothD, matClothA, matClothC, matClothB];
    const hangerHookGeo = makeTaperedTube([
        [0, 0.010, 0], [0, 0.036, 0.006], [0, 0.048, 0.020],
        [0, 0.040, -0.008], [0, 0.018, -0.022], [0, 0.006, -0.014]
    ], 0.0042, 12, 6);
    const hangerBarGeo = makeTaperedTube([
        [0, -0.042, -0.18], [0, -0.012, -0.09], [0, 0.004, 0],
        [0, -0.012, 0.09], [0, -0.042, 0.18]
    ], [0.007, 0.010, 0.011, 0.010, 0.007], 12, 6);

    if (L.garmentCount > 0) {
        const spanW = L.rackW - 0.30;
        for (let i = 0; i < L.garmentCount; i++) {
            const t = L.garmentCount === 1 ? 0.5 : i / (L.garmentCount - 1);
            const gx = -spanW * 0.5 + t * spanW;
            const gMat = clothMats[i % clothMats.length];
            const styleIdx = i % 3; // 0: tailored coat, 1: cozy sweater, 2: pleated dress

            const hangerGrp = new THREE.Group();
            hangerGrp.name = `garment_unit_${i + 1}`;
            hangerGrp.position.set(gx, L.railY - 0.024, 0);
            hangerGrp.rotation.y = (rand() - 0.5) * 0.09;

            const hook = makeMesh(`rack_hanger_hook_${i + 1}`, hangerHookGeo, matFrame);
            const bar = makeMesh(`rack_hanger_bar_${i + 1}`, hangerBarGeo, matWood);
            hangerGrp.add(hook, bar);

            if (styleIdx === 0) {
                // Tailored Boutique Coat
                const bodyH = 0.62;
                const body = markNamedPart(makeMesh(`garment_coat_body_${i + 1}`, makeRoundedBox(0.072, bodyH, 0.34, 0.024, 2, 2.2, 0.88), gMat));
                body.position.set(0, -0.048 - bodyH * 0.5, 0);
                const collar = makeMesh(`garment_coat_collar_${i + 1}`, makeRoundedBox(0.086, 0.068, 0.16, 0.018, 1, 2.3), gMat);
                collar.position.set(0, -0.052, 0);
                hangerGrp.add(body, collar);
                for (const sz of [-1, 1]) {
                    const sleeve = makeMesh(`garment_coat_sleeve_${i + 1}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.056, 0.44, 0.076, 0.020, 2, 2.2, 0.85), gMat);
                    sleeve.position.set(0, -0.26, sz * 0.175);
                    sleeve.rotation.x = sz * 0.08;
                    hangerGrp.add(sleeve);
                }
                for (let b = 0; b < 2; b++) {
                    const btn = makeMesh(`garment_coat_btn_${i + 1}_${b}`, makeRoundedBox(0.014, 0.018, 0.018, 0.005, 1, 2.4), matFrame);
                    btn.position.set(0.036, -0.24 - b * 0.10, 0.024);
                    hangerGrp.add(btn);
                }
            } else if (styleIdx === 1) {
                // Cozy Knit Sweater
                const bodyH = 0.48;
                const body = markNamedPart(makeMesh(`garment_sweater_body_${i + 1}`, makeRoundedBox(0.078, bodyH, 0.33, 0.028, 2, 2.15, 0.94), gMat));
                body.position.set(0, -0.046 - bodyH * 0.5, 0);
                const hem = makeMesh(`garment_sweater_hem_${i + 1}`, makeRoundedBox(0.082, 0.044, 0.31, 0.014, 1, 2.3), matSignBody);
                hem.position.set(0, -0.046 - bodyH + 0.018, 0);
                hangerGrp.add(body, hem);
                for (const sz of [-1, 1]) {
                    const sleeve = makeMesh(`garment_sweater_sleeve_${i + 1}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.060, 0.38, 0.078, 0.022, 2, 2.15, 0.88), gMat);
                    sleeve.position.set(0, -0.23, sz * 0.17);
                    sleeve.rotation.x = sz * 0.11;
                    hangerGrp.add(sleeve);
                }
            } else {
                // Flared Boutique Dress with Waist Belt
                const bodyH = 0.72;
                const body = markNamedPart(makeMesh(`garment_dress_body_${i + 1}`, makeRoundedBox(0.074, bodyH, 0.36, 0.026, 2, 2.2, 0.74), gMat));
                body.position.set(0, -0.048 - bodyH * 0.5, 0);
                const belt = makeMesh(`garment_dress_belt_${i + 1}`, makeRoundedBox(0.082, 0.034, 0.27, 0.010, 1, 2.5), matTrim);
                belt.position.set(0, -0.29, 0);
                const buckle = makeMesh(`garment_dress_buckle_${i + 1}`, makeRoundedBox(0.018, 0.038, 0.036, 0.005, 1, 2.5), matFrame);
                buckle.position.set(0.040, -0.29, 0);
                hangerGrp.add(body, belt, buckle);
            }
            animGroup.add(hangerGrp);
        }
    }
    hangerHookGeo.dispose(); hangerBarGeo.dispose();

    // 8. Plinth Top Merchandising Props (Hat Box + Folded Knit Stack for Asymmetric Focal Polish)
    const rHatBox = 0.115;
    const hatBoxX = -L.plinthW * 0.30;
    const hatBoxZ = 0.02;
    const hatBoxBaseGeo = makeLatheProfile([[0, 0], [rHatBox, 0], [rHatBox, 0.13], [0, 0.13]], 14);
    const hatBoxLidGeo = makeLatheProfile([[0, 0], [rHatBox + 0.009, 0], [rHatBox + 0.009, 0.034], [rHatBox * 0.94, 0.040], [0, 0.040]], 14);
    const hatBoxBase = markNamedPart(makeMesh('rack_hat_box_base', hatBoxBaseGeo, matSignBody));
    hatBoxBase.position.set(hatBoxX, L.plinthTopY - 0.004, hatBoxZ);
    const hatBoxLid = makeMesh('rack_hat_box_lid', hatBoxLidGeo, matClothA);
    hatBoxLid.position.set(hatBoxX, L.plinthTopY + 0.105, hatBoxZ);
    const hatBoxRibbon = makeMesh('rack_hat_box_ribbon', makeRoundedBox(rHatBox * 2 + 0.022, 0.018, 0.024, 0.005, 1, 2.4), matFrame);
    hatBoxRibbon.position.set(hatBoxX, L.plinthTopY + 0.146, hatBoxZ);
    hatBoxRibbon.rotation.y = 0.35;
    animGroup.add(hatBoxBase, hatBoxLid, hatBoxRibbon);
    hatBoxBaseGeo.dispose(); hatBoxLidGeo.dispose();

    const foldX = L.plinthW * 0.28;
    const foldBot = makeMesh('rack_folded_knit_bot', makeRoundedBox(0.24, 0.048, 0.20, 0.016, 2, 2.2), matClothB);
    foldBot.position.set(foldX, L.plinthTopY + 0.020, -0.01);
    foldBot.rotation.y = -0.08;
    const foldTop = makeMesh('rack_folded_knit_top', makeRoundedBox(0.22, 0.044, 0.18, 0.015, 2, 2.2), matClothC);
    foldTop.position.set(foldX + 0.006, L.plinthTopY + 0.062, 0.004);
    foldTop.rotation.y = 0.12;
    animGroup.add(foldBot, foldTop);

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', extenderOff, [0.02, -0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'hat', 'backpack'] });

    addAutoCollider(animGroup, { name: 'col_clothing_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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