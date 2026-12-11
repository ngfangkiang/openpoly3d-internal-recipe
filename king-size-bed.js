// Asset: king_size_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan king-size platform bed with tufted headboard, dual under-bed sliding drawers, layered bedding, and optional brass sconces.

export const meta = {
    id: 'king_size_bed',
    name: 'King Size Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_bed', 'openable_drawer', 'surface_placement', 'cozy_interior'],
    sceneTags: ['bed', 'king_size', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_linen', options: ['walnut_linen', 'nordic_oak', 'royal_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headboardHeight: { type: 'number', group: 'proportion', default: 1.28, min: 1.05, max: 1.55, step: 0.05 },
        hasSconceLamps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Warm Linen', values: { colorway: 'walnut_linen', accentColor: '', headboardHeight: 1.28, hasSconceLamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Frame', values: { colorway: 'nordic_oak', accentColor: '', headboardHeight: 1.05, hasSconceLamps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Royal Velvet', values: { colorway: 'royal_velvet', accentColor: '', headboardHeight: 1.55, hasSconceLamps: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Night Reading', values: { colorway: 'walnut_linen', accentColor: '#FF9E2C', headboardHeight: 1.35, hasSconceLamps: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Nordic Minimal', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', headboardHeight: 1.20, hasSconceLamps: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedside_nightstand', 'bedroom_wardrobe_closet', 'vanity_dressing_table', 'bedroom_accent_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_linen', 'nordic_oak', 'royal_velvet'], 'walnut_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headboardHeight = clamp(options.headboardHeight, 1.05, 1.55, 1.28);
    const hasSconceLamps = options.hasSconceLamps !== undefined ? Boolean(options.hasSconceLamps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, headboardHeight, hasSconceLamps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.28);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const PALETTES = {
        walnut_linen: {
            wood: '#7A4E2D', woodDark: '#5C381E', uphol: '#C8B9A6', linen: '#F7F1E5',
            duvet: '#E3D6C3', throwCol: '#3B6E5C', brass: '#D4A24C', darkMetal: '#3A414A', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA97E', woodDark: '#A88259', uphol: '#DCE2E8', linen: '#FAF8F4',
            duvet: '#C5D4E2', throwCol: '#C96A4B', brass: '#C6B08A', darkMetal: '#48505C', glow: '#FFE59E'
        },
        royal_velvet: {
            wood: '#4B3222', woodDark: '#332015', uphol: '#2F4F7E', linen: '#FFF6E8',
            duvet: '#3E5E8C', throwCol: '#A8384A', brass: '#DFB054', darkMetal: '#2C313A', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: 1.98 * S,
        bedD: 2.16 * S,
        legH: 0.14 * S,
        baseBotY: 0.12 * S,
        baseTopY: 0.33 * S,
        baseH: 0.21 * S,
        hbThick: 0.11 * S,
        hbW: 2.08 * S,
        hbH: headboardHeight * S,
        fbThick: 0.065 * S,
        fbH: 0.44 * S,
        mattressW: 1.88 * S,
        mattressD: 1.94 * S,
        mattressH: 0.20 * S,
        mattressBotY: 0.32 * S,
        mattressTopY: 0.52 * S,
        duvetTopY: 0.555 * S,
        drawerW: 0.78 * S,
        drawerH: 0.15 * S,
        drawerD: 0.62 * S,
        drawerStroke: 0.42 * S,
        hasSconceLamps
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: weather });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: weather });
    const matUphol = makeMat('mat_bed_upholstery', 'primary_surface', { color: pal.uphol, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLinen = makeMat('mat_bed_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matDuvet = makeMat('mat_bed_duvet', 'cloth_accent', { color: pal.duvet, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold' });
    const matThrow = makeMat('mat_bed_throw', 'secondary_trim', { color: pal.throwCol, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_bed_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPlaque = makeCanvasDecal('mat_bed_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.12, w * 0.90, h * 0.76);
        ctx.fillStyle = '#F2D28B';
        ctx.font = `bold ${Math.round(h * 0.28)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER KING', w * 0.5, h * 0.40, w * 0.80);
        ctx.fillStyle = '#C9A86A';
        ctx.font = `${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('HANDCRAFTED TIMBER', w * 0.5, h * 0.70, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_upholstery) matByName.mat_bed_upholstery.color.set(p.uphol);
        if (matByName.mat_bed_linen) matByName.mat_bed_linen.color.set(p.linen);
        if (matByName.mat_bed_duvet) matByName.mat_bed_duvet.color.set(p.duvet);
        if (matByName.mat_bed_throw) matByName.mat_bed_throw.color.set(p.throwCol);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_dark_metal) matByName.mat_bed_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.25);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
    });

    const halfW = L.bedW * 0.5;
    const halfD = L.bedD * 0.5;
    const baseMidY = (L.baseBotY + L.baseTopY) * 0.5;
    const hbZ = -halfD + L.hbThick * 0.5;
    const fbZ = halfD - L.fbThick * 0.5;
    const drawerCenterZ = 0.08 * S;

    // 1. Turned Corner Legs, Brass Ferrules & Center Support Spine
    const cornerLegGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.035 * S],
        [0.038 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.031 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const legInsetX = halfW - 0.11 * S;
    const legInsetZ = halfD - 0.11 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`bed_leg_${tag}`, cornerLegGeo, matWoodDark));
            leg.position.set(sx * legInsetX, 0, sz * legInsetZ);
            const fer = makeMesh(`bed_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legInsetX, 0, sz * legInsetZ);
            animGroup.add(leg, fer);
        }
    }
    const centerSpine = makeMesh('bed_center_spine', makeRoundedBox(0.11 * S, 0.09 * S, L.bedD - 0.22 * S, 0.012 * S, 1, 2.5), matWoodDark);
    centerSpine.position.set(0, L.baseBotY + 0.045 * S, 0);
    animGroup.add(centerSpine);
    for (const sz of [-0.48 * S, 0.48 * S]) {
        const cLeg = makeMesh(`bed_center_leg_${sz > 0 ? 'f' : 'b'}`, cornerLegGeo, matWoodDark);
        cLeg.position.set(0, 0, sz);
        animGroup.add(cLeg);
    }
    cornerLegGeo.dispose();
    ferruleGeo.dispose();

    // 2. Platform Frame with Hollow Under-Bed Drawer Bays
    const deckSlab = markNamedPart(makeMesh('bed_platform_deck', makeRoundedBox(L.bedW - 0.02 * S, 0.034 * S, L.bedD - 0.12 * S, 0.010 * S, 2, 2.5), matWoodDark));
    deckSlab.position.set(0, L.baseTopY - 0.017 * S, 0.01 * S);
    animGroup.add(deckSlab);

    const sideBayFrontZ = drawerCenterZ + L.drawerW * 0.5 + 0.016 * S;
    const sideBayRearZ = drawerCenterZ - L.drawerW * 0.5 - 0.016 * S;
    const frontPierLen = (fbZ - L.fbThick * 0.4) - sideBayFrontZ;
    const rearPierLen = sideBayRearZ - (hbZ + L.hbThick * 0.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (halfW - 0.028 * S);
        const topRail = makeMesh(`bed_side_top_rail_${tag}`, makeRoundedBox(0.056 * S, 0.034 * S, L.bedD - 0.10 * S, 0.008 * S, 2, smooth), matWood);
        topRail.position.set(sx, L.baseTopY - 0.015 * S, 0.01 * S);
        const botRail = makeMesh(`bed_side_bot_rail_${tag}`, makeRoundedBox(0.052 * S, 0.030 * S, L.bedD - 0.12 * S, 0.008 * S, 1, smooth), matWoodDark);
        botRail.position.set(sx, L.baseBotY + 0.015 * S, 0.01 * S);
        const frontPier = makeMesh(`bed_side_pier_f_${tag}`, makeRoundedBox(0.052 * S, L.baseH - 0.04 * S, Math.max(0.12 * S, frontPierLen), 0.008 * S, 1, smooth), matWood);
        frontPier.position.set(sx, baseMidY, sideBayFrontZ + frontPierLen * 0.5);
        const rearPier = makeMesh(`bed_side_pier_b_${tag}`, makeRoundedBox(0.052 * S, L.baseH - 0.04 * S, Math.max(0.12 * S, rearPierLen), 0.008 * S, 1, smooth), matWood);
        rearPier.position.set(sx, baseMidY, sideBayRearZ - rearPierLen * 0.5);
        const railTrim = makeMesh(`bed_side_brass_trim_${tag}`, makeRoundedBox(0.010 * S, 0.012 * S, L.bedD - 0.24 * S, 0.003 * S, 1, 2.5), matBrass);
        railTrim.position.set(sgn * (halfW + 0.002 * S), L.baseBotY + 0.018 * S, 0.01 * S);
        animGroup.add(topRail, botRail, frontPier, rearPier, railTrim);
    }

    // Subtle under-bed warm nightlight strip recessed under front rail
    const nightStrip = makeMesh('bed_under_nightlight', makeRoundedBox(L.bedW * 0.52, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
    nightStrip.position.set(0, L.baseBotY - 0.002 * S, fbZ - 0.045 * S);
    animGroup.add(nightStrip);

    // 3. Dual Under-Bed Prismatic Storage Drawers (+X Left & -X Right)
    const drawerOffsets = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotX = sgn * (halfW - 0.025 * S);
        const limits = sgn > 0 ? { x: [0, L.drawerStroke] } : { x: [-L.drawerStroke, 0] };
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [pivotX, baseMidY, drawerCenterZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            slideAxis: [sgn, 0, 0], limitsMeters: limits, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_slide_offset`, { pos: [sgn * openAmount * L.drawerStroke, 0, 0] });
        drawerOffsets[tag] = dOff;

        const dBox = markNamedPart(makeMesh(
            `bed_drawer_box_${tag}`,
            makeRecessedPanel(L.drawerD, L.drawerH, L.drawerW, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        dBox.position.set(-sgn * (L.drawerD * 0.5 + 0.004 * S), 0, 0);

        const dFront = makeMesh(
            `bed_drawer_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.drawerH + 0.010 * S, L.drawerW + 0.014 * S, 0.008 * S, 2, smooth)),
            matWood
        );
        dFront.position.set(sgn * 0.010 * S, 0, 0);

        const dPull = makeMesh(
            `bed_drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        dPull.position.set(sgn * 0.028 * S, 0.004 * S, 0);

        dOff.add(dBox, dFront, dPull);
    }

    // 4. Sculpted Headboard (-Z) with Tufted Cushions & Rear Wainscoting
    const hbFrame = markNamedPart(makeMesh(
        'bed_headboard_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hbW, L.hbH - L.baseBotY, L.hbThick, 0.024 * S, 2, smooth)),
        matWood
    ));
    hbFrame.position.set(0, L.baseBotY + (L.hbH - L.baseBotY) * 0.5, hbZ);
    animGroup.add(hbFrame);

    const hbCrown = makeMesh(
        'bed_headboard_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hbW + 0.04 * S, 0.052 * S, L.hbThick + 0.028 * S, 0.018 * S, 2, smooth)),
        matWoodDark
    );
    hbCrown.position.set(0, L.hbH + 0.012 * S, hbZ);
    animGroup.add(hbCrown);

    // 3 Tufted Upholstery Panels on Front (+Z) Face of Headboard
    const cushionSpanW = L.hbW - 0.18 * S;
    const panelW = (cushionSpanW - 0.04 * S) / 3;
    const panelH = Math.max(0.42 * S, L.hbH - L.mattressTopY - 0.14 * S);
    const panelY = L.mattressTopY + panelH * 0.5 + 0.02 * S;
    const rButton = 0.015 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rButton, 0.004 * S], [rButton * 0.72, 0.012 * S], [0, 0.014 * S]], 8);
    btnGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * (panelW + 0.018 * S);
        const cushion = makeMesh(
            `bed_hb_cushion_${i + 1}`,
            makeRoundedBox(panelW, panelH, 0.068 * S, 0.028 * S, 3, 2.15),
            matUphol
        );
        cushion.position.set(px, panelY, hbZ + L.hbThick * 0.5 + 0.018 * S);
        animGroup.add(cushion);

        for (const ty of [-0.24, 0.24]) {
            const btn = makeMesh(`bed_hb_tuft_${i + 1}_${ty > 0 ? 't' : 'b'}`, btnGeo, matBrass);
            btn.position.set(px, panelY + panelH * ty, hbZ + L.hbThick * 0.5 + 0.048 * S);
            animGroup.add(btn);
        }
    }
    btnGeo.dispose();

    // Back-3/4 Polish: Recessed Rear Wainscoting & Maker's Plaque on -Z Face
    const hbRearPanel = markNamedPart(makeMesh(
        'bed_hb_rear_wainscot',
        makeRecessedPanel(L.hbW - 0.18 * S, L.hbH - L.baseBotY - 0.16 * S, 0.032 * S, 0.045 * S, 0.016 * S, 0.006 * S),
        matWoodDark
    ));
    hbRearPanel.rotation.y = Math.PI;
    hbRearPanel.position.set(0, L.baseBotY + (L.hbH - L.baseBotY) * 0.5, hbZ - L.hbThick * 0.5 - 0.006 * S);
    animGroup.add(hbRearPanel);

    const plaqueFrame = makeMesh('bed_rear_plaque_frame', makeRoundedBox(0.24 * S, 0.11 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    plaqueFrame.position.set(0, L.hbH - 0.14 * S, hbZ - L.hbThick * 0.5 - 0.014 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('bed_rear_plaque_decal', plaqueFrame, matPlaque, [0.21 * S, 0.088 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Optional Dual Brass Sconce Reading Lamps on Headboard Wings
    if (L.hasSconceLamps) {
        const shadeGeo = makeLatheProfile([
            [0, 0.11 * S], [0.034 * S, 0.11 * S], [0.072 * S, 0],
            [0.062 * S, 0], [0.026 * S, 0.098 * S], [0, 0.098 * S]
        ], 12);
        const rBulb = 0.028 * S;
        const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
        const lampY = Math.min(L.hbH - 0.16 * S, L.mattressTopY + 0.56 * S);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.hbW * 0.5 - 0.06 * S);
            const mountZ = hbZ + L.hbThick * 0.5;

            const backplate = makeMesh(`bed_sconce_plate_${tag}`, makeRoundedBox(0.075 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.5), matDarkMetal);
            backplate.position.set(lx, lampY, mountZ + 0.006 * S);
            animGroup.add(backplate);

            const armEnd = [lx - sgn * 0.02 * S, lampY + 0.06 * S, mountZ + 0.14 * S];
            makeStrutBetween(`bed_sconce_arm_${tag}`, [lx, lampY, mountZ + 0.005 * S], armEnd, 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

            const shade = markNamedPart(makeMesh(`bed_sconce_shade_${tag}`, shadeGeo, matDarkMetal));
            shade.position.set(armEnd[0], armEnd[1] - 0.075 * S, armEnd[2]);
            shade.rotation.x = 0.18;
            const bulb = makeMesh(`bed_sconce_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(armEnd[0], armEnd[1] - 0.055 * S, armEnd[2] + 0.008 * S);
            animGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // 5. Low-Profile Sculpted Footboard (+Z)
    const fbPanel = markNamedPart(makeMesh(
        'bed_footboard_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.02 * S, L.fbH - L.baseBotY, L.fbThick, 0.018 * S, 2, smooth)),
        matWood
    ));
    fbPanel.position.set(0, L.baseBotY + (L.fbH - L.baseBotY) * 0.5, fbZ);
    const fbCap = makeMesh(
        'bed_footboard_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.05 * S, 0.038 * S, L.fbThick + 0.022 * S, 0.014 * S, 2, smooth)),
        matWoodDark
    );
    fbCap.position.set(0, L.fbH + 0.006 * S, fbZ);
    animGroup.add(fbPanel, fbCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = makeMesh(`bed_fb_post_${tag}`, makeRoundedBox(0.075 * S, L.fbH - L.baseBotY + 0.04 * S, L.fbThick + 0.020 * S, 0.016 * S, 2, smooth), matWoodDark);
        post.position.set(sgn * (halfW - 0.01 * S), L.baseBotY + (L.fbH - L.baseBotY) * 0.5 + 0.01 * S, fbZ);
        const capBrass = makeMesh(`bed_fb_brass_${tag}`, makeRoundedBox(0.058 * S, 0.016 * S, 0.058 * S, 0.006 * S, 1, 2.5), matBrass);
        capBrass.position.set(sgn * (halfW - 0.01 * S), L.fbH + 0.028 * S, fbZ);
        animGroup.add(post, capBrass);
    }

    // 6. Plush King Mattress, Fitted Sheet & Layered Duvet Bedding
    const mattressZ = 0.02 * S;
    const mattress = markNamedPart(makeMesh(
        'bed_mattress',
        makeRoundedBox(L.mattressW, L.mattressH, L.mattressD, 0.055 * S, 3, 2.2),
        matLinen
    ));
    mattress.position.set(0, L.mattressBotY + L.mattressH * 0.5, mattressZ);
    animGroup.add(mattress);

    // Duvet covering lower 68% of mattress with soft side overhangs
    const duvetD = L.mattressD * 0.68;
    const duvetZ = mattressZ + (L.mattressD - duvetD) * 0.5 + 0.015 * S;
    const duvetMain = markNamedPart(makeMesh(
        'bed_duvet_main',
        makeRoundedBox(L.mattressW + 0.055 * S, 0.088 * S, duvetD, 0.042 * S, 3, 2.15),
        matDuvet
    ));
    duvetMain.position.set(0, L.mattressTopY - 0.008 * S, duvetZ);
    animGroup.add(duvetMain);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drape = makeMesh(`bed_duvet_drape_${tag}`, makeRoundedBox(0.064 * S, 0.18 * S, duvetD - 0.06 * S, 0.028 * S, 2, 2.15), matDuvet);
        drape.position.set(sgn * (L.mattressW * 0.5 + 0.016 * S), L.mattressTopY - 0.078 * S, duvetZ);
        drape.rotation.z = -sgn * 0.06;
        animGroup.add(drape);
    }

    // Turned-down contrasting sheet cuff at top edge of duvet
    const sheetCuff = makeMesh(
        'bed_sheet_cuff',
        makeRoundedBox(L.mattressW + 0.04 * S, 0.062 * S, 0.20 * S, 0.028 * S, 3, 2.15),
        matLinen
    );
    sheetCuff.position.set(0, L.mattressTopY + 0.022 * S, duvetZ - duvetD * 0.5 + 0.06 * S);
    sheetCuff.rotation.x = -0.05;
    animGroup.add(sheetCuff);

    // Textured Woven Foot Throw Blanket (with subtle asymmetric fold)
    const throwRunner = markNamedPart(makeMesh(
        'bed_foot_throw',
        makeRoundedBox(L.mattressW + 0.085 * S, 0.054 * S, 0.44 * S, 0.024 * S, 3, 2.18),
        matThrow
    ));
    throwRunner.position.set(0.015 * S, L.duvetTopY - 0.008 * S, duvetZ + duvetD * 0.25);
    throwRunner.rotation.y = 0.025;
    animGroup.add(throwRunner);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const throwSide = makeMesh(`bed_throw_drape_${tag}`, makeRoundedBox(0.052 * S, 0.20 * S, 0.42 * S, 0.020 * S, 2, 2.18), matThrow);
        throwSide.position.set(sgn * (L.mattressW * 0.5 + 0.026 * S) + 0.01 * S, L.mattressTopY - 0.072 * S, duvetZ + duvetD * 0.25);
        throwSide.rotation.z = -sgn * 0.07;
        animGroup.add(throwSide);
    }

    // 7. Plump Sleeping Pillows, Accent Cushions & Asymmetric Bolster
    const pillowBaseZ = hbZ + L.hbThick * 0.5 + 0.22 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jitter = (rand() - 0.5) * 0.04;
        const sleepPillow = markNamedPart(makeMesh(
            `bed_pillow_king_${tag}`,
            makeRoundedBox(0.76 * S, 0.16 * S, 0.42 * S, 0.072 * S, 3, 2.12),
            matLinen
        ));
        sleepPillow.position.set(sgn * 0.43 * S, L.mattressTopY + 0.11 * S, pillowBaseZ);
        sleepPillow.rotation.set(0.38, -sgn * 0.04 + jitter, -sgn * 0.02);

        const throwPillow = makeMesh(
            `bed_pillow_accent_${tag}`,
            makeRoundedBox(0.46 * S, 0.14 * S, 0.36 * S, 0.062 * S, 3, 2.12),
            matThrow
        );
        throwPillow.position.set(sgn * 0.36 * S, L.mattressTopY + 0.11 * S, pillowBaseZ + 0.22 * S);
        throwPillow.rotation.set(0.54, sgn * 0.10 + jitter, sgn * 0.03);
        animGroup.add(sleepPillow, throwPillow);
    }

    const rBolster = 0.088 * S;
    const bolsterGeo = makeLatheProfile([
        [0, -0.26 * S], [rBolster * 0.82, -0.25 * S], [rBolster, -0.18 * S],
        [rBolster, 0.18 * S], [rBolster * 0.82, 0.25 * S], [0, 0.26 * S]
    ], 14);
    bolsterGeo.rotateZ(Math.PI * 0.5);
    const bolster = makeMesh('bed_bolster_center', bolsterGeo, matUphol);
    bolster.position.set(0.04 * S, L.mattressTopY + rBolster * 0.82, pillowBaseZ + 0.39 * S);
    bolster.rotation.y = -0.07;
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // 8. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.duvetTopY, 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffsets.l, [-0.26 * S, -0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOffsets.r, [0.26 * S, -0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([deckSlab, mattress, duvetMain, fbPanel], { name: 'col_bed_platform', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([hbFrame, hbCrown], { name: 'col_bed_headboard', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}