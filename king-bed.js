// Asset: king_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan walnut & upholstered king bed with twin prismatic under-bed drawers & optional brass reading sconces.
export const meta = {
    id: 'king_bed',
    name: 'King Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_bed', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'king_bed', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_cream', options: ['walnut_cream', 'nordic_oak', 'royal_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.95, min: 1.75, max: 2.15, step: 0.10 },
        hasSideSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Cream King', values: { colorway: 'walnut_cream', accentColor: '', widthSpan: 1.95, hasSideSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Oak', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.75, hasSideSconces: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Velvet Open', values: { colorway: 'royal_velvet', accentColor: '', widthSpan: 2.15, hasSideSconces: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Night Sconces', values: { colorway: 'walnut_cream', accentColor: '#FF9E2C', widthSpan: 2.05, hasSideSconces: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Oak Platform', values: { colorway: 'nordic_oak', accentColor: '#8FD3F4', widthSpan: 1.85, hasSideSconces: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedside_nightstand', 'upholstered_bedroom_bench', 'wooden_wardrobe_closet', 'fabric_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_cream', 'nordic_oak', 'royal_velvet'], 'walnut_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.75, 2.15, 1.95);
    const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideSconces, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_cream: {
            wood: '#7A4F2B', woodDark: '#59361A', brass: '#D4A24C',
            sheet: '#F5EFE4', duvet: '#3D5A52', throwCol: '#C87D4B',
            upholstery: '#E7DAC6', shade: '#FFF4DF', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#C8A474', woodDark: '#9A784C', brass: '#B8C4D0',
            sheet: '#F8F6F2', duvet: '#5C768D', throwCol: '#D49A6A',
            upholstery: '#DCD7CE', shade: '#F7F5F0', glow: '#FFF0B8'
        },
        royal_velvet: {
            wood: '#4B3224', woodDark: '#311E14', brass: '#E0B256',
            sheet: '#F6F0E6', duvet: '#2B4268', throwCol: '#A83A4B',
            upholstery: '#3B4D6B', shade: '#FBEFD8', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: widthSpan * S,
        bedL: 2.16 * S,
        legH: 0.12 * S,
        baseBotY: 0.105 * S,
        baseH: 0.185 * S,
        platformTopY: 0.29 * S,
        mattressBotY: 0.275 * S,
        mattressH: 0.205 * S,
        mattressTopY: 0.48 * S,
        duvetH: 0.065 * S,
        headH: 1.24 * S,
        headThick: 0.085 * S,
        footH: 0.54 * S,
        footThick: 0.055 * S,
        drawerW: 0.78 * S,
        drawerH: 0.135 * S,
        drawerD: 0.58 * S,
        drawerStroke: 0.38 * S,
        drawerZ: 0.16 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02
    });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSheet = makeMat('mat_bed_sheet', 'primary_surface', {
        color: pal.sheet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matDuvet = makeMat('mat_bed_duvet', 'cloth_accent', {
        color: pal.duvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matThrow = makeMat('mat_bed_throw', 'secondary_trim', {
        color: pal.throwCol, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matUpholstery = makeMat('mat_bed_upholstery', 'secondary_trim', {
        color: pal.upholstery, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matShade = makeMat('mat_bed_shade', 'cloth_accent', {
        color: pal.shade, roughness: 0.68, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matStripGlow = makeMat('mat_bed_underlight', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const badgeDecal = makeCanvasDecal('decal_bed_maker_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(10, 44, w - 20, h - 88);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 52, w - 36, h - 104);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.43, w - 64);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('KING CRAFT', w * 0.5, h * 0.62, w - 64);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_sheet) matByName.mat_bed_sheet.color.set(p.sheet);
        if (matByName.mat_bed_duvet) matByName.mat_bed_duvet.color.set(p.duvet);
        if (matByName.mat_bed_throw) matByName.mat_bed_throw.color.set(p.throwCol);
        if (matByName.mat_bed_upholstery) matByName.mat_bed_upholstery.color.set(p.upholstery);
        if (matByName.mat_bed_shade) {
            matByName.mat_bed_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_bed_shade, g, 0.0);
            setNightEmissive(matByName.mat_bed_shade, g, 0.35);
        }
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.18);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
        if (matByName.mat_bed_underlight) {
            matByName.mat_bed_underlight.color.set(g);
            setDayEmissive(matByName.mat_bed_underlight, g, 0.04);
            setNightEmissive(matByName.mat_bed_underlight, g, 1.15);
        }
    });

    // --- 1. Turned Floor Legs & Brass Ferrules ---
    const platformGroup = makeGroup('bed_platform_group');
    animGroup.add(platformGroup);

    const rLegBot = 0.024 * S, rLegTop = 0.042 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rLegBot, 0], [rLegBot * 1.12, 0.03 * S],
        [rLegTop, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [rLegBot * 1.06, 0], [rLegBot * 1.18, 0.042 * S], [0, 0.042 * S]
    ], 12);

    const legX = L.bedW * 0.5 - 0.11 * S;
    const legZ = L.bedL * 0.5 - 0.11 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`bed_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`bed_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            platformGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // --- 2. Hollow-Bay Platform Base (True Recessed Drawer Cavities) ---
    const baseCenterY = L.baseBotY + L.baseH * 0.5;
    const deckFloor = markNamedPart(makeMesh('bed_base_floor', makeRoundedBox(L.bedW - 0.04 * S, 0.028 * S, L.bedL - 0.04 * S, 0.008 * S, 1, 2.5), matWoodDark));
    deckFloor.position.set(0, L.baseBotY + 0.014 * S, 0);

    const deckTop = markNamedPart(makeMesh('bed_slat_deck', makeRoundedBox(L.bedW - 0.02 * S, 0.032 * S, L.bedL - 0.02 * S, 0.010 * S, 2, 2.5), matWood));
    deckTop.position.set(0, L.platformTopY - 0.016 * S, 0);

    const spineWall = makeMesh('bed_center_spine', makeRoundedBox(0.055 * S, L.baseH - 0.03 * S, L.bedL - 0.14 * S, 0.008 * S, 1, 2.5), matWoodDark);
    spineWall.position.set(0, baseCenterY, 0);

    const frontRail = makeMesh('bed_apron_front', makeRoundedBox(L.bedW, L.baseH, 0.045 * S, 0.012 * S, 2, 2.4), matWood);
    frontRail.position.set(0, baseCenterY, L.bedL * 0.5 - 0.0225 * S);

    const rearRail = makeMesh('bed_apron_rear', makeRoundedBox(L.bedW, L.baseH, 0.045 * S, 0.012 * S, 2, 2.4), matWoodDark);
    rearRail.position.set(0, baseCenterY, -L.bedL * 0.5 + 0.0225 * S);

    platformGroup.add(deckFloor, deckTop, spineWall, frontRail, rearRail);

    const bayHalfW = L.drawerW * 0.5 + 0.018 * S;
    const frontPierLen = (L.bedL * 0.5 - 0.04 * S) - (L.drawerZ + bayHalfW);
    const rearPierLen = (L.drawerZ - bayHalfW) - (-L.bedL * 0.5 + 0.04 * S);
    const frontPierZ = (L.drawerZ + bayHalfW) + frontPierLen * 0.5;
    const rearPierZ = (-L.bedL * 0.5 + 0.04 * S) + rearPierLen * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.bedW * 0.5 - 0.024 * S);
        const pierF = makeMesh(`bed_side_pier_f_${tag}`, makeRoundedBox(0.048 * S, L.baseH, frontPierLen, 0.010 * S, 2, 2.5), matWood);
        pierF.position.set(px, baseCenterY, frontPierZ);
        const pierB = makeMesh(`bed_side_pier_b_${tag}`, makeRoundedBox(0.048 * S, L.baseH, rearPierLen, 0.010 * S, 2, 2.5), matWood);
        pierB.position.set(px, baseCenterY, rearPierZ);
        const trimRail = makeMesh(`bed_side_trim_${tag}`, makeRoundedBox(0.016 * S, 0.016 * S, L.bedL - 0.08 * S, 0.004 * S, 1, 2.5), matBrass);
        trimRail.position.set(sgn * (L.bedW * 0.5 + 0.003 * S), L.platformTopY - 0.014 * S, 0);
        platformGroup.add(pierF, pierB, trimRail);
    }

    const underLight = makeMesh('bed_under_led_strip', makeRoundedBox(L.bedW - 0.28 * S, 0.012 * S, L.bedL - 0.34 * S, 0.004 * S, 1, 2.5), matStripGlow, false);
    underLight.position.set(0, L.baseBotY - 0.002 * S, 0.02 * S);
    platformGroup.add(underLight);

    // --- 3. Twin Sliding Under-Bed Storage Drawers (Prismatic Slide) ---
    const drawerSlideOffs = {};
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotX = sgn * (L.bedW * 0.5 - 0.012 * S);
        const limits = sgn > 0 ? { x: [0, L.drawerStroke] } : { x: [-L.drawerStroke, 0] };
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [pivotX, baseCenterY, L.drawerZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: limits, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_slide_offset`, { pos: [sgn * openAmount * L.drawerStroke, 0, 0] });
        drawerSlideOffs[tag] = dOff;

        const boxMesh = markNamedPart(makeMesh(
            `bed_drawer_box_${tag}`,
            makeRecessedPanel(L.drawerD, L.drawerH, L.drawerW, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        boxMesh.position.set(-sgn * (L.drawerD * 0.5 + 0.004 * S), -0.004 * S, 0);

        const frontPanel = makeMesh(
            `bed_drawer_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.drawerH + 0.014 * S, L.drawerW + 0.012 * S, 0.008 * S, 2, 2.5)),
            matWood
        );
        frontPanel.position.set(sgn * 0.004 * S, 0, 0);

        const pullBar = makeMesh(
            `bed_drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.020 * S, 0.16 * S, 0.006 * S, 1, 2.6)),
            matBrass
        );
        pullBar.position.set(sgn * 0.026 * S, 0.008 * S, 0);

        for (const bz of [-0.055 * S, 0.055 * S]) {
            const boss = makeMesh(`bed_drawer_boss_${tag}_${bz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4), matBrass);
            boss.position.set(sgn * 0.016 * S, 0.008 * S, bz);
            dOff.add(boss);
        }

        const foldedLinen = makeMesh(
            `bed_drawer_linen_${tag}`,
            makeRoundedBox(L.drawerD * 0.68, 0.055 * S, L.drawerW * 0.62, 0.020 * S, 2, 2.2),
            sgn > 0 ? matSheet : matThrow
        );
        foldedLinen.position.set(-sgn * (L.drawerD * 0.5), -0.018 * S, sgn * 0.04 * S);
        foldedLinen.rotation.y = (rand() - 0.5) * 0.08;

        dOff.add(boxMesh, frontPanel, pullBar, foldedLinen);
    }

    // --- 4. Architectural Headboard (Tufted Front + Paneled Rear) ---
    const headGroup = makeGroup('bed_headboard_group');
    animGroup.add(headGroup);

    const headZ = -L.bedL * 0.5 + L.headThick * 0.5;
    const headCoreH = L.headH - L.baseBotY;
    const headCenterY = L.baseBotY + headCoreH * 0.5;

    const headBackSlab = markNamedPart(makeMesh(
        'bed_headboard_frame',
        makeRoundedBox(L.bedW + 0.04 * S, headCoreH, L.headThick, 0.022 * S, 2, L.smooth),
        matWood
    ));
    headBackSlab.position.set(0, headCenterY, headZ);

    const headCrown = markNamedPart(makeMesh(
        'bed_headboard_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.09 * S, 0.058 * S, L.headThick + 0.032 * S, 0.016 * S, 2, 2.5)),
        matWoodDark
    ));
    headCrown.position.set(0, L.headH + 0.012 * S, headZ);

    const headInlay = makeMesh('bed_headboard_brass_inlay', makeRoundedBox(L.bedW - 0.06 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
    headInlay.position.set(0, L.headH - 0.036 * S, headZ + L.headThick * 0.5 + 0.004 * S);

    headGroup.add(headBackSlab, headCrown, headInlay);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = makeMesh(`bed_headboard_stile_${tag}`, makeRoundedBox(0.085 * S, headCoreH + 0.02 * S, L.headThick + 0.028 * S, 0.018 * S, 2, 2.4), matWoodDark);
        stile.position.set(sgn * (L.bedW * 0.5 - 0.02 * S), headCenterY, headZ + 0.006 * S);
        const wing = makeMesh(`bed_headboard_wing_${tag}`, makeRoundedBox(0.048 * S, headCoreH * 0.78, 0.14 * S, 0.014 * S, 2, 2.3), matWood);
        wing.position.set(sgn * (L.bedW * 0.5 + 0.012 * S), headCenterY + 0.06 * S, headZ + 0.085 * S);
        headGroup.add(stile, wing);
    }

    const cushW = L.bedW - 0.22 * S;
    const cushH = headCoreH * 0.62;
    const cushY = L.mattressTopY + cushH * 0.5 + 0.01 * S;
    const cushPanel = markNamedPart(makeMesh(
        'bed_headboard_cushion',
        makeRoundedBox(cushW, cushH, 0.068 * S, 0.030 * S, 3, 2.2),
        matUpholstery
    ));
    cushPanel.position.set(0, cushY, headZ + L.headThick * 0.5 + 0.022 * S);
    headGroup.add(cushPanel);

    const tuftGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    tuftGeo.scale(1, 1, 0.55);
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
            const tx = (c - 1) * (cushW * 0.30);
            const ty = cushY + (r === 0 ? 0.14 : -0.14) * S;
            const btn = makeMesh(`bed_headboard_tuft_${r}_${c}`, tuftGeo, matBrass);
            btn.position.set(tx, ty, headZ + L.headThick * 0.5 + 0.056 * S);
            headGroup.add(btn);
        }
    }
    tuftGeo.dispose();

    // Rear wainscoting paneling + cleats for polished Back 3/4 view
    const rearWainscot = markNamedPart(makeMesh(
        'bed_headboard_rear_panel',
        makeRecessedPanel(L.bedW - 0.16 * S, headCoreH * 0.72, 0.024 * S, 0.045 * S, 0.014 * S, 0.006 * S),
        matWoodDark
    ));
    rearWainscot.rotation.y = Math.PI;
    rearWainscot.position.set(0, headCenterY + 0.04 * S, headZ - L.headThick * 0.5 - 0.008 * S);
    headGroup.add(rearWainscot);

    for (const sgn of [-1, 1]) {
        const cleat = makeMesh(`bed_rear_cleat_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, headCoreH * 0.80, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        cleat.position.set(sgn * (L.bedW * 0.28), headCenterY, headZ - L.headThick * 0.5 - 0.012 * S);
        headGroup.add(cleat);
    }

    // --- 5. Sculpted Footboard + Maker's Plaque Decal ---
    const footZ = L.bedL * 0.5 - L.footThick * 0.5;
    const footCoreH = L.footH - L.baseBotY;
    const footCenterY = L.baseBotY + footCoreH * 0.5;
    const footPanel = markNamedPart(makeMesh(
        'bed_footboard_panel',
        makeRecessedPanel(L.bedW + 0.02 * S, footCoreH, L.footThick, 0.06 * S, 0.018 * S, 0.008 * S),
        matWood
    ));
    footPanel.position.set(0, footCenterY, footZ);

    const footCap = makeMesh('bed_footboard_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.06 * S, 0.042 * S, L.footThick + 0.024 * S, 0.012 * S, 2, 2.5)), matWoodDark);
    footCap.position.set(0, L.footH + 0.006 * S, footZ);
    platformGroup.add(footPanel, footCap);

    mountSurfaceDecal('bed_footboard_badge', footPanel, badgeDecal, [0.22 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.01 * S]
    });

    // --- 6. Plump Mattress, Piping, Quilted Duvet & Woven Foot Throw ---
    const matW = L.bedW - 0.09 * S;
    const matL = L.bedL - L.headThick - L.footThick - 0.04 * S;
    const matZ = (L.headThick - L.footThick) * 0.5;

    const mattress = markNamedPart(makeMesh(
        'bed_mattress',
        makeRoundedBox(matW, L.mattressH, matL, 0.055 * S, 3, 2.2),
        matSheet
    ));
    mattress.position.set(0, L.mattressBotY + L.mattressH * 0.5, matZ);

    const duvetL = matL * 0.67;
    const duvetZ = matZ + (matL - duvetL) * 0.5 + 0.01 * S;
    const duvet = markNamedPart(makeMesh(
        'bed_duvet_comforter',
        makeRoundedBox(matW + 0.055 * S, L.duvetH, duvetL, 0.032 * S, 3, 2.15),
        matDuvet
    ));
    duvet.position.set(0, L.mattressTopY + L.duvetH * 0.36, duvetZ);

    const duvetFold = makeMesh(
        'bed_duvet_turndown',
        makeRoundedBox(matW + 0.06 * S, 0.052 * S, 0.22 * S, 0.024 * S, 2, 2.2),
        matSheet
    );
    duvetFold.position.set(0, L.mattressTopY + L.duvetH * 0.52, duvetZ - duvetL * 0.5 + 0.08 * S);

    const footThrow = markNamedPart(makeMesh(
        'bed_foot_throw',
        makeRoundedBox(matW + 0.08 * S, 0.036 * S, 0.44 * S, 0.018 * S, 2, 2.25),
        matThrow
    ));
    footThrow.position.set(0, L.mattressTopY + L.duvetH * 0.72, duvetZ + duvetL * 0.5 - 0.28 * S);

    // Side duvet drapes for rich cozy overhang
    for (const sgn of [-1, 1]) {
        const drape = makeMesh(`bed_duvet_drape_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.14 * S, duvetL - 0.06 * S, 0.018 * S, 2, 2.2), matDuvet);
        drape.position.set(sgn * (matW * 0.5 + 0.018 * S), L.mattressTopY - 0.03 * S, duvetZ);
        animGroup.add(drape);
    }
    animGroup.add(mattress, duvet, duvetFold, footThrow);

    // --- 7. Layered Pillows & Asymmetric Lumbar Bolster ---
    const pillowSpanX = matW * 0.24;
    const euroZ = matZ - matL * 0.5 + 0.13 * S;
    const sleepZ = euroZ + 0.18 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const euro = markNamedPart(makeMesh(
            `bed_pillow_euro_${tag}`,
            makeRoundedBox(matW * 0.40, 0.36 * S, 0.14 * S, 0.058 * S, 3, 2.15),
            matDuvet
        ));
        euro.position.set(sgn * pillowSpanX, L.mattressTopY + 0.15 * S, euroZ);
        euro.rotation.set(-0.22, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.03);

        const sleepP = markNamedPart(makeMesh(
            `bed_pillow_sleep_${tag}`,
            makeRoundedBox(matW * 0.38, 0.15 * S, 0.34 * S, 0.062 * S, 3, 2.15),
            matSheet
        ));
        sleepP.position.set(sgn * (pillowSpanX * 0.96), L.mattressTopY + 0.075 * S, sleepZ);
        sleepP.rotation.set(0.14, (rand() - 0.5) * 0.08, 0);
        animGroup.add(euro, sleepP);
    }

    const rBolster = 0.072 * S;
    const bolsterGeo = makeLatheProfile([
        [0, -0.24 * S], [rBolster * 0.72, -0.23 * S], [rBolster, -0.18 * S],
        [rBolster, 0.18 * S], [rBolster * 0.72, 0.23 * S], [0, 0.24 * S]
    ], 14);
    const bolster = markNamedPart(makeMesh('bed_pillow_bolster', bolsterGeo, matThrow));
    bolster.rotation.set(0, 0.07, Math.PI * 0.5);
    bolster.position.set(0.05 * S, L.mattressTopY + rBolster * 0.92, sleepZ + 0.19 * S);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // --- 8. Optional Integrated Brass Reading Sconces (Structure Knob) ---
    if (hasSideSconces) {
        const rPlate = 0.048 * S, rShadeBot = 0.078 * S, rShadeTop = 0.034 * S, rBulb = 0.026 * S;
        const plateGeo = makeLatheProfile([[0, 0], [rPlate, 0], [rPlate * 0.92, 0.018 * S], [0, 0.022 * S]], 12);
        const shadeGeo = makeLatheProfile([
            [0, 0.11 * S], [rShadeTop, 0.11 * S], [rShadeBot, 0],
            [rShadeBot - 0.008 * S, 0], [rShadeTop - 0.006 * S, 0.102 * S], [0, 0.102 * S]
        ], 14);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.bedW * 0.5 - 0.07 * S);
            const sy = L.headH - 0.22 * S;
            const sz = headZ + L.headThick * 0.5 + 0.012 * S;

            const plate = markNamedPart(makeMesh(`bed_sconce_plate_${tag}`, plateGeo, matBrass));
            plate.rotation.x = Math.PI * 0.5;
            plate.position.set(sx, sy, sz);
            headGroup.add(plate);

            makeStrutBetween(`bed_sconce_arm_${tag}`, [sx, sy, sz + 0.01 * S], [sx - sgn * 0.04 * S, sy + 0.04 * S, sz + 0.14 * S], 0.009 * S, matBrass, { parent: headGroup });

            const shade = markNamedPart(makeMesh(`bed_sconce_shade_${tag}`, shadeGeo, matShade));
            shade.position.set(sx - sgn * 0.04 * S, sy - 0.045 * S, sz + 0.15 * S);
            shade.rotation.set(0.18, 0, sgn * 0.12);

            const bulb = makeMesh(`bed_sconce_bulb_${tag}`, new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
            bulb.position.set(sx - sgn * 0.04 * S, sy - 0.005 * S, sz + 0.15 * S);

            const toggle = makeMesh(`bed_sconce_switch_${tag}`, makeRoundedBox(0.012 * S, 0.022 * S, 0.018 * S, 0.003 * S, 1, 2.5), matBrass);
            toggle.position.set(sx, sy - 0.024 * S, sz + 0.022 * S);

            headGroup.add(shade, bulb, toggle);
        }
        plateGeo.dispose();
        shadeGeo.dispose();
    }

    // --- 9. Hardware Interface Sockets & Analytical Colliders ---
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.15 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.mattressTopY + L.duvetH, 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket_l', drawerSlideOffs.l, [-L.drawerD * 0.5, 0.0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket_r', drawerSlideOffs.r, [L.drawerD * 0.5, 0.0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([platformGroup, mattress, duvet], { name: 'col_bed_platform', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headGroup, { name: 'col_bed_headboard', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}