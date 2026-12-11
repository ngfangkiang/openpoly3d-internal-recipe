// Asset: rolling_garment_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique rolling garment rack with swivel casters, slatted shoe deck, prismatic pull-out tray,
// telescoping uprights, curated hanging garments, hanging leather tote, and double-sided header sign.

export const meta = {
    id: 'rolling_garment_rack',
    name: 'Rolling Garment Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.88, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garment_storage', 'openable_drawer', 'rolling_casters', 'retail_display'],
    sceneTags: ['garment_rack', 'clothing_rack', 'furniture', 'retail', 'boutique', 'wardrobe', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boutique_brass', options: ['boutique_brass', 'industrial_iron', 'atelier_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.52, step: 0.08 },
        garmentLoad: { type: 'select', group: 'structure', default: 'curated_mix', options: ['empty_frame', 'curated_mix', 'full_boutique'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Boutique Brass Rack', values: { colorway: 'boutique_brass', accentColor: '', widthSpan: 1.24, garmentLoad: 'curated_mix', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Empty Frame', values: { colorway: 'atelier_cream', accentColor: '', widthSpan: 0.96, garmentLoad: 'empty_frame', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Showroom Rack', values: { colorway: 'industrial_iron', accentColor: '', widthSpan: 1.52, garmentLoad: 'full_boutique', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Boutique Display', values: { colorway: 'boutique_brass', accentColor: '#FF9E2C', widthSpan: 1.24, garmentLoad: 'full_boutique', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Atelier Selection', values: { colorway: 'atelier_cream', accentColor: '#00E5FF', widthSpan: 1.36, garmentLoad: 'curated_mix', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['boutique_checkout_counter', 'standing_valet_mirror', 'shoe_display_pedestal', 'folding_dressing_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boutique_brass', 'industrial_iron', 'atelier_cream'], 'boutique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.52, 1.24);
    const garmentLoad = pick(options.garmentLoad, ['empty_frame', 'curated_mix', 'full_boutique'], 'curated_mix');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, garmentLoad, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        boutique_brass: {
            frame: '#2E343E', trim: '#D4A24C', wood: '#9C6B3F', tire: '#262A30',
            clothA: '#C68B59', clothB: '#3B6E5C', clothC: '#F4EDE1', clothD: '#C93B4B',
            leather: '#6E4226', boxA: '#EAE0D2', boxB: '#3E4B5B', glow: '#FF9E2C',
            signBg: '#232830', signInk: '#F6E8CC', signRule: '#D4A24C'
        },
        industrial_iron: {
            frame: '#3A414A', trim: '#B8C4D0', wood: '#7A5230', tire: '#20242A',
            clothA: '#2F6FD6', clothB: '#5B6775', clothC: '#E8EDF2', clothD: '#D97736',
            leather: '#4A3122', boxA: '#CFD6DE', boxB: '#353C46', glow: '#00E5FF',
            signBg: '#1F242B', signInk: '#EEF4FA', signRule: '#7DA2C8'
        },
        atelier_cream: {
            frame: '#E8E0D4', trim: '#D4A24C', wood: '#C9A477', tire: '#353940',
            clothA: '#D48A84', clothB: '#5D8C78', clothC: '#FFF6E5', clothD: '#4B6B94',
            leather: '#8C5835', boxA: '#F5EFE6', boxB: '#C8B8A2', glow: '#FFB85C',
            signBg: '#FFF7EA', signInk: '#3A322B', signRule: '#C99642'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.boutique_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasGarments = garmentLoad !== 'empty_frame';
    const isFull = garmentLoad === 'full_boutique';

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackH: 1.62 * S,
        baseD: 0.54 * S,
        rWheel: 0.042 * S,
        wheelW: 0.024 * S,
        casterForkH: 0.056 * S,
        baseY: 0.132 * S,
        runnerW: 0.044 * S,
        runnerH: 0.040 * S,
        shelfTopY: 0.168 * S,
        uprightX: widthSpan * 0.5 * S,
        casterX: widthSpan * 0.5 * S,
        casterZ: 0.215 * S,
        rUprightLow: 0.022 * S,
        rUprightHigh: 0.017 * S,
        collarY: 0.92 * S,
        rBar: 0.018 * S,
        extOverhang: 0.092 * S,
        drawerW: Math.min(0.50 * S, widthSpan * 0.44 * S),
        drawerH: 0.102 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        drawerY: 0.222 * S,
        drawerX: -widthSpan * 0.21 * S,
        signW: 0.40 * S,
        signH: 0.135 * S,
        signD: 0.024 * S,
        signY: 1.785 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
        color: pal.frame, roughness: colorway === 'atelier_cream' ? 0.36 : 0.28,
        metalness: colorway === 'atelier_cream' ? 0.26 : 0.54, hdrMetalness: colorway === 'atelier_cream' ? 0.45 : 0.88
    });
    const matTrim = makeMat('mat_rack_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matTire = makeMat('mat_caster_tire', 'secondary_trim', {
        color: pal.tire, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matHub = makeMat('mat_caster_hub', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matClothA = makeMat('mat_garment_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_garment_b', 'cloth_accent', {
        color: pal.clothB, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClothC = makeMat('mat_garment_c', 'primary_surface', {
        color: pal.clothC, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matClothD = makeMat('mat_garment_d', 'cloth_accent', {
        color: pal.clothD, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_tote_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matBoxA = makeMat('mat_shoebox_a', 'primary_surface', {
        color: pal.boxA, roughness: 0.78, metalness: 0.01
    });
    const matBoxB = makeMat('mat_shoebox_b', 'secondary_trim', {
        color: pal.boxB, roughness: 0.74, metalness: 0.02
    });
    const matGlow = makeMat('mat_rack_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_boutique_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 12;
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = pal.signRule;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2);
        ctx.fillStyle = pal.signInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 54px Georgia, serif';
        ctx.fillText('ATELIER', w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = pal.signRule;
        ctx.font = '600 24px sans-serif';
        ctx.fillText('CURATED COLLECTION', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boutique_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_caster_hub) matByName.mat_caster_hub.color.set(p.trim);
        if (matByName.mat_garment_a) matByName.mat_garment_a.color.set(p.clothA);
        if (matByName.mat_garment_b) matByName.mat_garment_b.color.set(p.clothB);
        if (matByName.mat_garment_c) matByName.mat_garment_c.color.set(p.clothC);
        if (matByName.mat_garment_d) matByName.mat_garment_d.color.set(p.clothD);
        if (matByName.mat_tote_leather) matByName.mat_tote_leather.color.set(p.leather);
        if (matByName.mat_shoebox_a) matByName.mat_shoebox_a.color.set(p.boxA);
        if (matByName.mat_shoebox_b) matByName.mat_shoebox_b.color.set(p.boxB);
        if (matByName.mat_rack_led) {
            matByName.mat_rack_led.color.set(g);
            setDayEmissive(matByName.mat_rack_led, g, 0.22);
            setNightEmissive(matByName.mat_rack_led, g, 1.45);
        }
    });

    // 1. Swivel Caster Assemblies & Rolling Wheels (4 Corners)
    const wheelSeg = lodSeg(14, 10);
    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.62, -L.wheelW * 0.5],
        [L.rWheel * 0.96, -L.wheelW * 0.42], [L.rWheel, -L.wheelW * 0.20],
        [L.rWheel, L.wheelW * 0.20], [L.rWheel * 0.96, L.wheelW * 0.42],
        [L.rWheel * 0.62, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], wheelSeg);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.58], [L.rWheel * 0.54, -L.wheelW * 0.58],
        [L.rWheel * 0.58, -L.wheelW * 0.46], [L.rWheel * 0.58, L.wheelW * 0.46],
        [L.rWheel * 0.54, L.wheelW * 0.58], [0, L.wheelW * 0.58]
    ], lodSeg(12, 8));
    const swivelCollarGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S],
        [0.017 * S, 0.022 * S], [0.017 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));
    const forkCrownGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.046 * S, 0.005 * S, 1, 2.5);
    const forkCheekGeo = makeRoundedBox(0.008 * S, 0.056 * S, 0.032 * S, 0.003 * S, 1, 2.5);
    const brakeTabGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.5);

    for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
        for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
            const tag = `${zTag}${sTag}`;
            const cx = sx * L.casterX;
            const cz = sz * L.casterZ;

            const collar = makeMesh(`caster_collar_${tag}`, swivelCollarGeo, matTrim);
            collar.position.set(cx, L.baseY - L.runnerH * 0.5 - 0.024 * S, cz);
            const crown = makeMesh(`caster_crown_${tag}`, forkCrownGeo, matFrame);
            crown.position.set(cx, L.rWheel + L.casterForkH * 0.62, cz);
            animGroup.add(collar, crown);

            for (const fSgn of [-1, 1]) {
                const cheek = makeMesh(`caster_fork_${tag}_${fSgn > 0 ? 'a' : 'b'}`, forkCheekGeo, matFrame);
                cheek.position.set(cx + fSgn * (L.wheelW * 0.5 + 0.009 * S), L.rWheel + 0.014 * S, cz);
                animGroup.add(cheek);
            }
            makeStrutBetween(
                `caster_axle_${tag}`,
                [cx - (L.wheelW * 0.5 + 0.013 * S), L.rWheel, cz],
                [cx + (L.wheelW * 0.5 + 0.013 * S), L.rWheel, cz],
                0.006 * S, matTrim, { parent: animGroup, embed: 0.002 * S, radialSeg: 8 }
            );
            if (sz > 0) {
                const brake = makeMesh(`caster_brake_${tag}`, brakeTabGeo, matTrim);
                brake.position.set(cx, L.rWheel + 0.028 * S, cz + 0.026 * S);
                brake.rotation.x = 0.28;
                animGroup.add(brake);
            }

            const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [cx, L.rWheel, cz], {
                role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const tire = makeMesh(`caster_tire_${tag}`, tireGeo, matTire);
            tire.rotation.z = -Math.PI * 0.5;
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matHub);
            hub.rotation.z = -Math.PI * 0.5;
            wheelPivot.add(tire, hub);
        }
    }
    tireGeo.dispose(); hubGeo.dispose(); swivelCollarGeo.dispose();
    forkCrownGeo.dispose(); forkCheekGeo.dispose(); brakeTabGeo.dispose();

    // 2. Lower Base Sled Frame & Slatted Wood Shoe Shelf
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, L.baseD, 0.012 * S, 2, L.smoothness));
    for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
        const runner = markNamedPart(makeMesh(`base_runner_${sTag}`, runnerGeo, matFrame));
        runner.position.set(sx * L.uprightX, L.baseY, 0);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const crossRailGeo = makeRoundedBox(L.rackW - L.runnerW * 0.6, 0.030 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (const [sz, zTag] of [[1, 'front'], [-1, 'rear']]) {
        const rail = markNamedPart(makeMesh(`base_cross_rail_${zTag}`, crossRailGeo, matFrame));
        rail.position.set(0, L.baseY, sz * (L.baseD * 0.5 - 0.048 * S));
        animGroup.add(rail);
    }
    crossRailGeo.dispose();

    const slatCount = 5;
    const slatW = L.rackW - L.runnerW * 1.15;
    const slatD = 0.058 * S;
    const slatH = 0.022 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, slatD, 0.006 * S, 2, 2.5));
    const slatSpanZ = L.baseD - 0.14 * S;
    for (let i = 0; i < slatCount; i++) {
        const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slat = makeMesh(`shoe_shelf_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(0, L.shelfTopY - slatH * 0.5, t * slatSpanZ);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 3. Pull-Out Accessory & Shoe Organizer Drawer (Prismatic Slide)
    const guideRailGeo = makeRoundedBox(0.014 * S, 0.018 * S, L.drawerD + 0.02 * S, 0.004 * S, 1, 2.5);
    for (const gSgn of [-1, 1]) {
        const gRail = makeMesh(`drawer_guide_${gSgn > 0 ? 'l' : 'r'}`, guideRailGeo, matTrim);
        gRail.position.set(L.drawerX + gSgn * (L.drawerW * 0.5 + 0.010 * S), L.shelfTopY + 0.009 * S, 0);
        animGroup.add(gRail);
    }
    guideRailGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [L.drawerX, L.drawerY, L.drawerD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh(
        'rack_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matTrim
    );
    drawerPull.position.set(0, 0.006 * S, 0.022 * S);
    const foldedLinen = makeMesh(
        'drawer_folded_linen',
        makeRoundedBox(L.drawerW * 0.62, 0.044 * S, L.drawerD * 0.56, 0.016 * S, 2, 2.2),
        matClothC
    );
    foldedLinen.position.set(-0.02 * S, -0.006 * S, -L.drawerD * 0.52);
    foldedLinen.rotation.y = 0.06;
    const foldedScarf = makeMesh(
        'drawer_folded_scarf',
        makeRoundedBox(L.drawerW * 0.42, 0.032 * S, L.drawerD * 0.42, 0.012 * S, 2, 2.2),
        matClothB
    );
    foldedScarf.position.set(0.05 * S, 0.022 * S, -L.drawerD * 0.48);
    foldedScarf.rotation.y = -0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, foldedLinen, foldedScarf);

    // 4. Lower Shelf Boutique Shoe Boxes (Right Side, when garments active)
    if (hasGarments) {
        const bx = L.rackW * 0.22;
        const box1W = 0.29 * S, box1H = 0.115 * S, box1D = 0.22 * S;
        const box1Body = markNamedPart(makeMesh('shoebox_bottom', makeRoundedBox(box1W, box1H, box1D, 0.008 * S, 2, 2.5), matBoxA));
        box1Body.position.set(bx, L.shelfTopY + box1H * 0.5 - 0.004 * S, 0.01 * S);
        box1Body.rotation.y = -0.07;
        const box1Lid = makeMesh('shoebox_bottom_lid', makeRoundedBox(box1W + 0.014 * S, 0.028 * S, box1D + 0.014 * S, 0.007 * S, 2, 2.5), matBoxB);
        box1Lid.position.set(bx, L.shelfTopY + box1H + 0.006 * S, 0.01 * S);
        box1Lid.rotation.y = -0.07;
        animGroup.add(box1Body, box1Lid);

        if (isFull) {
            const box2W = 0.24 * S, box2H = 0.095 * S, box2D = 0.19 * S;
            const box2Y = L.shelfTopY + box1H + 0.020 * S;
            const box2Body = makeMesh('shoebox_top', makeRoundedBox(box2W, box2H, box2D, 0.008 * S, 2, 2.5), matBoxB);
            box2Body.position.set(bx - 0.01 * S, box2Y + box2H * 0.5, -0.01 * S);
            box2Body.rotation.y = 0.12;
            const box2Lid = makeMesh('shoebox_top_lid', makeRoundedBox(box2W + 0.014 * S, 0.024 * S, box2D + 0.014 * S, 0.006 * S, 2, 2.5), matBoxA);
            box2Lid.position.set(bx - 0.01 * S, box2Y + box2H + 0.005 * S, -0.01 * S);
            box2Lid.rotation.y = 0.12;
            animGroup.add(box2Body, box2Lid);
        }
    }

    // 5. Telescoping Vertical Uprights, Lock Collars, Gussets & Rear Stabilizer
    const uprightSeg = lodSeg(12, 8);
    const uprightLowGeo = makeLatheProfile([
        [0, 0], [L.rUprightLow * 1.25, 0], [L.rUprightLow * 1.25, 0.032 * S],
        [L.rUprightLow, 0.042 * S], [L.rUprightLow, L.collarY - L.baseY], [0, L.collarY - L.baseY]
    ], uprightSeg);
    const uprightHighGeo = makeLatheProfile([
        [0, 0], [L.rUprightHigh, 0], [L.rUprightHigh, L.rackH - L.collarY + 0.01 * S], [0, L.rackH - L.collarY + 0.01 * S]
    ], uprightSeg);
    const lockCollarGeo = makeLatheProfile([
        [0, -0.030 * S], [L.rUprightLow * 1.32, -0.030 * S], [L.rUprightLow * 1.38, -0.018 * S],
        [L.rUprightLow * 1.38, 0.018 * S], [L.rUprightLow * 1.22, 0.030 * S], [0, 0.030 * S]
    ], uprightSeg);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.008 * S, 0.018 * S],
        [0.016 * S, 0.020 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(10, 8));
    const teeCastingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.048 * S, 0.012 * S, 2, 2.5));

    for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
        const ux = sx * L.uprightX;
        const upLow = markNamedPart(makeMesh(`upright_lower_${sTag}`, uprightLowGeo, matFrame));
        upLow.position.set(ux, L.baseY + 0.008 * S, 0);
        const upHigh = markNamedPart(makeMesh(`upright_upper_${sTag}`, uprightHighGeo, matTrim));
        upHigh.position.set(ux, L.collarY - 0.010 * S, 0);
        const collar = makeMesh(`height_lock_collar_${sTag}`, lockCollarGeo, matTrim);
        collar.position.set(ux, L.collarY, 0);
        const knob = makeMesh(`height_lock_knob_${sTag}`, knobGeo, matFrame);
        knob.position.set(ux + sx * L.rUprightLow * 1.20, L.collarY, 0);
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const tee = makeMesh(`top_tee_joint_${sTag}`, teeCastingGeo, matFrame);
        tee.position.set(ux, L.rackH, 0);
        animGroup.add(upLow, upHigh, collar, knob, tee);

        for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
            makeStrutBetween(
                `base_gusset_${sTag}_${zTag}`,
                [ux, L.baseY + 0.012 * S, sz * (L.baseD * 0.5 - 0.072 * S)],
                [ux, L.baseY + 0.24 * S, 0],
                0.011 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }
        makeStrutBetween(
            `rear_standoff_${sTag}`,
            [ux, 0.76 * S, 0],
            [ux, 0.76 * S, -0.078 * S],
            0.010 * S, matTrim, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
        );
    }
    uprightLowGeo.dispose(); uprightHighGeo.dispose(); lockCollarGeo.dispose();
    knobGeo.dispose(); teeCastingGeo.dispose();

    // Rear Mid-Height Stabilizer Bar & Back Utility Hooks (Back 3/4 Polish)
    makeStrutBetween(
        'rear_stabilizer_bar',
        [-L.uprightX, 0.76 * S, -0.078 * S],
        [L.uprightX, 0.76 * S, -0.078 * S],
        0.012 * S, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );
    const rearPegGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.008 * S, 0.022 * S],
        [0.013 * S, 0.028 * S], [0.013 * S, 0.036 * S], [0, 0.036 * S]
    ], 8);
    for (const px of [-L.rackW * 0.26, 0, L.rackW * 0.26]) {
        const peg = makeMesh(`rear_hook_peg_${px < 0 ? 'r' : px > 0 ? 'l' : 'c'}`, rearPegGeo, matTrim);
        peg.position.set(px, 0.76 * S, -0.084 * S);
        peg.rotation.x = -Math.PI * 0.5;
        animGroup.add(peg);
    }
    rearPegGeo.dispose();

    // 6. Top Hanging Rail, Anti-Slip End Finials & Localized Night LED Bar
    const totalBarLen = L.rackW + L.extOverhang * 2;
    const topBarGeo = makeLatheProfile([
        [0, -totalBarLen * 0.5], [L.rBar, -totalBarLen * 0.5],
        [L.rBar, totalBarLen * 0.5], [0, totalBarLen * 0.5]
    ], lodSeg(14, 10));
    const topBar = markNamedPart(makeMesh('top_hanging_bar', topBarGeo, matTrim));
    topBar.position.set(0, L.rackH, 0);
    topBar.rotation.z = -Math.PI * 0.5;
    animGroup.add(topBar);
    topBarGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rBar * 1.15, 0], [L.rBar * 1.65, 0.012 * S],
        [L.rBar * 1.65, 0.024 * S], [L.rBar * 0.95, 0.038 * S], [0, 0.042 * S]
    ], lodSeg(12, 8));
    for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
        const finial = makeMesh(`bar_end_finial_${sTag}`, finialGeo, matFrame);
        finial.position.set(sx * (totalBarLen * 0.5 - 0.008 * S), L.rackH, 0);
        finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const ledStrip = makeMesh(
        'top_rail_led_strip',
        makeRoundedBox(L.rackW * 0.74, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    );
    ledStrip.position.set(0, L.rackH - L.rBar - 0.002 * S, 0);
    animGroup.add(ledStrip);

    // 7. Double-Sided Boutique Header Signboard (when garments loaded)
    if (hasGarments) {
        for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
            makeStrutBetween(
                `sign_stanchion_${sTag}`,
                [sx * L.signW * 0.32, L.rackH, 0],
                [sx * L.signW * 0.32, L.signY - L.signH * 0.5 + 0.008 * S, 0],
                0.008 * S, matTrim, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
            );
        }
        const signFrame = markNamedPart(makeMesh(
            'boutique_signboard_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.008 * S, 2, 2.5)),
            matFrame
        ));
        signFrame.position.set(0, L.signY, 0);
        animGroup.add(signFrame);

        mountSurfaceDecal('boutique_sign_front', signFrame, matSignDecal, [L.signW * 0.90, L.signH * 0.86], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
        mountSurfaceDecal('boutique_sign_back', signFrame, matSignDecal, [L.signW * 0.90, L.signH * 0.86], {
            face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    // 8. Sculpted Wooden Hangers & Draped Garments
    const hookPts = [
        [0, 0.018 * S, 0],
        [0, 0.056 * S, 0.016 * S],
        [0, 0.072 * S, 0.004 * S],
        [0, 0.068 * S, -0.020 * S],
        [0, 0.042 * S, -0.024 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0042 * S, 10, 6, { capEnds: true });
    const shoulderPts = [
        [0, -0.044 * S, -0.195 * S],
        [0, -0.008 * S, -0.105 * S],
        [0, 0.014 * S, 0],
        [0, -0.008 * S, 0.105 * S],
        [0, -0.044 * S, 0.195 * S]
    ];
    const hangerWoodGeo = makeTaperedTube(shoulderPts, [0.009 * S, 0.011 * S, 0.013 * S, 0.011 * S, 0.009 * S], 12, 8, {
        profile: 'd_trim', aspect: 1.25, capEnds: true
    });

    const garmentSpecs = !hasGarments
        ? [
            { xFrac: -0.26, empty: true },
            { xFrac: 0.0, empty: true },
            { xFrac: 0.26, empty: true }
        ]
        : isFull
            ? [
                { xFrac: -0.37, mat: matClothA, len: 0.92 * S, thick: 0.068 * S, depth: 0.42 * S, collar: true, pockets: true },
                { xFrac: -0.22, mat: matClothC, len: 0.66 * S, thick: 0.056 * S, depth: 0.39 * S, collar: true, pockets: false },
                { xFrac: -0.07, mat: matClothB, len: 0.78 * S, thick: 0.064 * S, depth: 0.41 * S, collar: false, pockets: true },
                { xFrac: 0.08, mat: matClothD, len: 0.88 * S, thick: 0.062 * S, depth: 0.40 * S, collar: false, pockets: false },
                { xFrac: 0.23, mat: matClothC, len: 0.62 * S, thick: 0.054 * S, depth: 0.38 * S, collar: true, pockets: false },
                { xFrac: 0.37, mat: matClothA, len: 0.74 * S, thick: 0.066 * S, depth: 0.41 * S, collar: true, pockets: true }
            ]
            : [
                { xFrac: -0.31, mat: matClothA, len: 0.90 * S, thick: 0.068 * S, depth: 0.42 * S, collar: true, pockets: true },
                { xFrac: -0.10, mat: matClothC, len: 0.66 * S, thick: 0.056 * S, depth: 0.39 * S, collar: true, pockets: false },
                { xFrac: 0.11, mat: matClothB, len: 0.78 * S, thick: 0.064 * S, depth: 0.41 * S, collar: false, pockets: true },
                { xFrac: 0.31, mat: matClothD, len: 0.70 * S, thick: 0.058 * S, depth: 0.39 * S, collar: true, pockets: false }
            ];

    const usableSpan = L.rackW - 0.16 * S;
    for (let i = 0; i < garmentSpecs.length; i++) {
        const gSpec = garmentSpecs[i];
        const gx = gSpec.xFrac * usableSpan;
        const hangerY = L.rackH - 0.056 * S;
        const yawJitter = (rand() - 0.5) * 0.09;
        const rollJitter = (rand() - 0.5) * 0.04;

        const hGroup = new THREE.Group();
        hGroup.name = `hanger_assembly_${i + 1}`;
        hGroup.position.set(gx, hangerY, 0);
        hGroup.rotation.set(0, yawJitter, rollJitter);

        const hook = makeMesh(`hanger_hook_${i + 1}`, hookGeo, matTrim);
        const woodBar = makeMesh(`hanger_bar_${i + 1}`, hangerWoodGeo, matWood);
        hGroup.add(hook, woodBar);

        if (!gSpec.empty) {
            const bodyGeo = makeRoundedBox(gSpec.thick, gSpec.len, gSpec.depth, 0.022 * S, {
                segments: 2, smoothness: 2.25, taper: 0.86, taperAnchor: 'bottom'
            });
            const bodyMesh = markNamedPart(makeMesh(`garment_body_${i + 1}`, bodyGeo, gSpec.mat));
            bodyMesh.position.set(0, -gSpec.len * 0.5 - 0.010 * S, 0);
            hGroup.add(bodyMesh);
            bodyGeo.dispose();

            for (const sgnZ of [-1, 1]) {
                const sleeveGeo = makeRoundedBox(gSpec.thick * 0.74, gSpec.len * 0.66, 0.062 * S, 0.018 * S, {
                    segments: 2, smoothness: 2.2, taper: 1.12, taperAnchor: 'bottom'
                });
                const sleeve = makeMesh(`garment_sleeve_${i + 1}_${sgnZ > 0 ? 'f' : 'b'}`, sleeveGeo, gSpec.mat);
                sleeve.position.set(0, -gSpec.len * 0.35 - 0.025 * S, sgnZ * (gSpec.depth * 0.5 + 0.010 * S));
                sleeve.rotation.x = sgnZ * 0.06;
                hGroup.add(sleeve);
                sleeveGeo.dispose();
            }

            if (gSpec.collar) {
                const collarGeo = makeRoundedBox(gSpec.thick * 0.92, 0.056 * S, 0.145 * S, 0.014 * S, 1, 2.3);
                const collarMesh = makeMesh(`garment_collar_${i + 1}`, collarGeo, gSpec.mat);
                collarMesh.position.set(0, 0.008 * S, 0);
                hGroup.add(collarMesh);
                collarGeo.dispose();
            }
            if (gSpec.pockets) {
                const pocketGeo = makeRoundedBox(gSpec.thick + 0.012 * S, 0.11 * S, 0.11 * S, 0.008 * S, 1, 2.4);
                const pocketMesh = makeMesh(`garment_pocket_${i + 1}`, pocketGeo, gSpec.mat);
                pocketMesh.position.set(0, -gSpec.len * 0.62, 0.095 * S);
                hGroup.add(pocketMesh);
                pocketGeo.dispose();
            }
        }
        animGroup.add(hGroup);
    }
    hookGeo.dispose(); hangerWoodGeo.dispose();

    // 9. Asymmetric Focal Accent: Hanging Leather Boutique Tote on Right Extension Arm
    if (hasGarments) {
        const toteX = -(L.uprightX + L.extOverhang * 0.56);
        const strapPts = [
            [0, 0.016 * S, 0],
            [0, -0.08 * S, -0.055 * S],
            [0, -0.22 * S, -0.072 * S]
        ];
        const strapPtsF = [
            [0, 0.016 * S, 0],
            [0, -0.08 * S, 0.055 * S],
            [0, -0.22 * S, 0.072 * S]
        ];
        const strapGeoB = makeTaperedTube(strapPts, 0.008 * S, 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
        const strapGeoF = makeTaperedTube(strapPtsF, 0.008 * S, 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
        const toteGroup = new THREE.Group();
        toteGroup.name = 'hanging_leather_tote';
        toteGroup.position.set(toteX, L.rackH, 0);
        toteGroup.rotation.z = 0.04;

        const strapB = makeMesh('tote_strap_back', strapGeoB, matLeather);
        const strapF = makeMesh('tote_strap_front', strapGeoF, matLeather);
        const toteBody = markNamedPart(makeMesh(
            'tote_bag_body',
            makeRoundedBox(0.096 * S, 0.27 * S, 0.24 * S, 0.024 * S, { segments: 2, smoothness: 2.25, taper: 1.12, taperAnchor: 'bottom' }),
            matLeather
        ));
        toteBody.position.set(0, -0.34 * S, 0);
        const toteClasp = makeMesh('tote_brass_clasp', makeRoundedBox(0.104 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.5), matTrim);
        toteClasp.position.set(0, -0.26 * S, 0);
        toteGroup.add(strapB, strapF, toteBody, toteClasp);
        animGroup.add(toteGroup);
        strapGeoB.dispose(); strapGeoF.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.rackW * 0.22, L.shelfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.010 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.rackW * 0.28, L.rackH - L.rBar, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0, L.rackH - L.rBar, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [L.rackW * 0.28, L.rackH - L.rBar, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_garment_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_storage', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}