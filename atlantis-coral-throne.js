// Asset: atlantis_coral_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Royal Atlantean coral-and-marble throne with scalloped shell backrest, branching staghorn coral crown,
// bioluminescent abyssal pearl core, and a recessed prismatic under-seat relic drawer.

export const meta = {
    id: 'atlantis_coral_throne',
    name: 'Atlantis Coral Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'throne', 'openable_drawer', 'royal_focal'],
    sceneTags: ['throne', 'chair', 'atlantis', 'coral', 'underwater', 'royal', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_coral', options: ['abyssal_coral', 'sunlit_reef', 'sunken_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backrestHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.10 },
        coralCrown: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Coral Throne', values: { colorway: 'abyssal_coral', accentColor: '', backrestHeight: 1.55, coralCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reef Seat', values: { colorway: 'sunlit_reef', accentColor: '', backrestHeight: 1.25, coralCrown: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Sovereign', values: { colorway: 'sunken_obsidian', accentColor: '', backrestHeight: 1.85, coralCrown: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'abyssal_coral', accentColor: '#00E5FF', backrestHeight: 1.65, coralCrown: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Shell Chair', values: { colorway: 'sunlit_reef', accentColor: '#FF9E2C', backrestHeight: 1.45, coralCrown: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['atlantis_trident_scepter', 'bioluminescent_reef_arch', 'atlantis_pearl_brazier', 'abyssal_sea_king'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_coral', 'sunlit_reef', 'sunken_obsidian'], 'abyssal_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backrestHeight = clamp(options.backrestHeight, 1.25, 1.85, 1.55);
    const coralCrown = options.coralCrown !== undefined ? Boolean(options.coralCrown) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backrestHeight, coralCrown, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_coral: {
            stone: '#7E969E', coralMain: '#E05A6D', coralSub: '#F28B72',
            velvet: '#1B4D6E', brass: '#D6A84E', glass: '#AEE8F8', glow: '#00E5FF'
        },
        sunlit_reef: {
            stone: '#D9D1BE', coralMain: '#FF7058', coralSub: '#F6B15C',
            velvet: '#1F7A7A', brass: '#E0B45A', glass: '#C2F2F8', glow: '#FF9E2C'
        },
        sunken_obsidian: {
            stone: '#38424D', coralMain: '#9B4DCA', coralSub: '#D65A8E',
            velvet: '#2A2348', brass: '#C99B42', glass: '#9AC6F0', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        daisLowW: 1.14 * S, daisLowD: 1.04 * S, daisLowH: 0.085 * S,
        daisTopW: 0.98 * S, daisTopD: 0.90 * S, daisTopH: 0.065 * S,
        daisTopY: 0.15 * S,
        seatW: 0.68 * S, seatD: 0.62 * S, seatY: 0.48 * S,
        pedestalH: 0.27 * S,
        armW: 0.13 * S, armTopY: 0.72 * S, armLen: 0.66 * S,
        backTopY: backrestHeight * S,
        backZ: -0.27 * S,
        drawerW: 0.44 * S, drawerH: 0.14 * S, drawerD: 0.46 * S, drawerStroke: 0.28 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_atlantis_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCoralMain = makeMat('mat_coral_primary', 'primary_surface', {
        color: pal.coralMain, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCoralSub = makeMat('mat_coral_accent', 'secondary_trim', {
        color: pal.coralSub, roughness: 0.54, metalness: 0.03, microKind: 'horn_bone'
    });
    const matVelvet = makeMat('mat_velvet_cushion', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_orichalcum_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPearlGlass = makeMat('mat_pearl_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_biolum_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_atlantis_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx.fillStyle = '#183446';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // Atlantean Trident Emblem
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.048;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rOuter * 0.52);
        ctx.lineTo(cx, cy - rOuter * 0.48);
        ctx.moveTo(cx - rOuter * 0.32, cy - rOuter * 0.04);
        ctx.quadraticCurveTo(cx - rOuter * 0.30, cy + rOuter * 0.18, cx, cy + rOuter * 0.16);
        ctx.quadraticCurveTo(cx + rOuter * 0.30, cy + rOuter * 0.18, cx + rOuter * 0.32, cy - rOuter * 0.04);
        ctx.moveTo(cx - rOuter * 0.32, cy - rOuter * 0.04);
        ctx.lineTo(cx - rOuter * 0.30, cy - rOuter * 0.36);
        ctx.moveTo(cx + rOuter * 0.32, cy - rOuter * 0.04);
        ctx.lineTo(cx + rOuter * 0.30, cy - rOuter * 0.36);
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy + rOuter * 0.16, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atlantis_stone) matByName.mat_atlantis_stone.color.set(p.stone);
        if (matByName.mat_coral_primary) matByName.mat_coral_primary.color.set(p.coralMain);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coralSub);
        if (matByName.mat_velvet_cushion) matByName.mat_velvet_cushion.color.set(p.velvet);
        if (matByName.mat_orichalcum_brass) matByName.mat_orichalcum_brass.color.set(p.brass);
        if (matByName.mat_pearl_glass) matByName.mat_pearl_glass.color.set(p.glass);
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_biolum_core, g, 0.30);
            setNightEmissive(matByName.mat_biolum_core, g, 1.55);
        }
        if (matByName.mat_atlantis_crest_decal) {
            setDayEmissive(matByName.mat_atlantis_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_atlantis_crest_decal, g, 0.55);
        }
    });

    // 1. Stepped Octagonal Atlantean Stone Dais
    const octPts = (hw, hd, ch) => [
        [-hw + ch, -hd], [hw - ch, -hd], [hw, -hd + ch], [hw, hd - ch],
        [hw - ch, hd], [-hw + ch, hd], [-hw, hd - ch], [-hw, -hd + ch]
    ];
    const daisLowGeo = makeBeveledExtrude(octPts(L.daisLowW * 0.5, L.daisLowD * 0.5, 0.18 * S), L.daisLowH, 0.014 * S, { axis: 'y', bevelSegments: 2 });
    const daisLow = markNamedPart(makeMesh('throne_dais_lower', daisLowGeo, matStone));
    daisLow.position.set(0, L.daisLowH * 0.5, 0);

    const daisTopGeo = makeBeveledExtrude(octPts(L.daisTopW * 0.5, L.daisTopD * 0.5, 0.15 * S), L.daisTopH, 0.012 * S, { axis: 'y', bevelSegments: 2 });
    const daisTop = markNamedPart(makeMesh('throne_dais_upper', daisTopGeo, matStone));
    daisTop.position.set(0, L.daisLowH + L.daisTopH * 0.5 - 0.004 * S, -0.02 * S);

    const stepTrim = makeMesh('throne_dais_front_trim', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.022 * S, 0.04 * S, 0.008 * S, 2, 2.5)), matBrass);
    stepTrim.position.set(0, L.daisLowH + 0.002 * S, L.daisTopD * 0.5 - 0.015 * S);
    animGroup.add(daisLow, daisTop, stepTrim);

    // 2. Pedestal Base, Fluted Corner Columns & Recessed Relic Drawer
    const pedY = L.daisTopY + L.pedestalH * 0.5 - 0.01 * S;
    const pedBack = markNamedPart(makeMesh('throne_pedestal_back', makeRecessedPanel(L.seatW - 0.06 * S, L.pedestalH, 0.06 * S, 0.035 * S, 0.024 * S, 0.008 * S), matStone));
    pedBack.rotation.y = Math.PI;
    pedBack.position.set(0, pedY, -L.seatD * 0.5 + 0.04 * S);
    animGroup.add(pedBack);

    const colH = L.armTopY - L.daisTopY - 0.03 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.04 * S], [0.042 * S, 0.08 * S],
        [0.038 * S, colH * 0.5], [0.046 * S, colH - 0.06 * S], [0.060 * S, colH - 0.02 * S],
        [0.054 * S, colH], [0, colH]
    ], 12);
    const colRingGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.058 * S, 0.016 * S], [0.052 * S, 0.032 * S], [0, 0.032 * S]], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pedSide = makeMesh(`throne_pedestal_side_${tag}`, makeRoundedBox(0.11 * S, L.pedestalH + 0.02 * S, L.seatD - 0.08 * S, 0.014 * S, 2, 2.4), matStone);
        pedSide.position.set(sx * (L.seatW * 0.5 - 0.055 * S), pedY, -0.01 * S);
        animGroup.add(pedSide);

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.seatW * 0.5 + L.armW * 0.25);
            const cz = sz * (L.seatD * 0.5 - 0.05 * S);
            const col = markNamedPart(makeMesh(`throne_column_${cTag}`, colGeo, matStone));
            col.position.set(cx, L.daisTopY - 0.012 * S, cz);
            const ringBot = makeMesh(`throne_col_ring_bot_${cTag}`, colRingGeo, matBrass);
            ringBot.position.set(cx, L.daisTopY + 0.02 * S, cz);
            const ringTop = makeMesh(`throne_col_ring_top_${cTag}`, colRingGeo, matBrass);
            ringTop.position.set(cx, L.daisTopY + colH - 0.07 * S, cz);
            animGroup.add(col, ringBot, ringTop);
        }
        makeStrutBetween(`throne_side_stretcher_${tag}`,
            [sx * (L.seatW * 0.5 + L.armW * 0.25), L.daisTopY + 0.09 * S, -L.seatD * 0.5 + 0.05 * S],
            [sx * (L.seatW * 0.5 + L.armW * 0.25), L.daisTopY + 0.09 * S, L.seatD * 0.5 - 0.05 * S],
            0.020 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
        );
    }
    colGeo.dispose();
    colRingGeo.dispose();

    // Recessed Under-Seat Relic Drawer (prismatic_slide)
    const drawerY = L.daisTopY + L.drawerH * 0.5 + 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_relic_pivot', animGroup, [0, drawerY, L.seatD * 0.5 - 0.03 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_relic_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('throne_relic_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matStone));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('throne_relic_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matStone);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerTrim = makeMesh('throne_relic_drawer_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW - 0.04 * S, L.drawerH - 0.045 * S, 0.014 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerTrim.position.set(0, 0, 0.022 * S);
    const drawerPull = makeMesh('throne_relic_drawer_pull', makeSmoothBlob(0.026 * S, { scaleX: 1.45, scaleY: 0.85, scaleZ: 0.85, amp: 0.06 }), matBrass);
    drawerPull.position.set(0, 0, 0.038 * S);
    const drawerPearl = makeMesh('throne_relic_pearl', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    drawerPearl.position.set(0, -0.015 * S, -L.drawerD * 0.45);
    drawerOff.add(drawerBox, drawerFront, drawerTrim, drawerPull, drawerPearl);

    // 3. Seat Frame & Plump Royal Velvet Cushion
    const seatFrame = markNamedPart(makeMesh('throne_seat_frame', makeRoundedBox(L.seatW + 0.06 * S, 0.065 * S, L.seatD + 0.04 * S, 0.018 * S, 2, 2.4), matStone));
    seatFrame.position.set(0, L.seatY - 0.072 * S, 0);
    const seatTrimFront = makeMesh('throne_seat_brass_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.08 * S, 0.024 * S, 0.035 * S, 0.008 * S, 2, 2.5)), matBrass);
    seatTrimFront.position.set(0, L.seatY - 0.070 * S, L.seatD * 0.5 + 0.018 * S);

    const cushionH = 0.088 * S;
    const seatCushion = markNamedPart(makeMesh('throne_seat_cushion', makeRoundedBox(L.seatW * 0.90, cushionH, L.seatD * 0.88, 0.036 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, L.seatY - cushionH * 0.5, 0.015 * S);
    animGroup.add(seatFrame, seatTrimFront, seatCushion);

    // 4. Sculpted Sweeping Armrests & Bioluminescent Pearl Sconces
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * (L.seatW * 0.5 + L.armW * 0.32);

        const armBody = markNamedPart(makeMesh(`throne_armrest_${tag}`, makeRoundedBox(L.armW, 0.10 * S, L.armLen, 0.028 * S, 2, 2.3), matStone));
        armBody.position.set(ax, L.armTopY - 0.05 * S, 0.01 * S);

        const armPad = makeMesh(`throne_arm_pad_${tag}`, makeRoundedBox(L.armW * 0.78, 0.034 * S, L.armLen * 0.68, 0.014 * S, 2, 2.2), matVelvet);
        armPad.position.set(ax, L.armTopY + 0.010 * S, -0.02 * S);

        const sidePanel = makeMesh(`throne_arm_relief_${tag}`, makeRecessedPanel(0.034 * S, 0.22 * S, L.seatD * 0.64, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matStone);
        sidePanel.position.set(ax + sx * (L.armW * 0.42), L.seatY + 0.05 * S, 0);

        const scrollPts = [
            [ax, L.armTopY - 0.02 * S, L.armLen * 0.42],
            [ax, L.armTopY + 0.04 * S, L.armLen * 0.52],
            [ax, L.armTopY - 0.04 * S, L.armLen * 0.56],
            [ax, L.armTopY - 0.09 * S, L.armLen * 0.48]
        ];
        const armScroll = makeMesh(`throne_arm_scroll_${tag}`, makeTaperedTube(scrollPts, [0.042 * S, 0.036 * S, 0.028 * S, 0.020 * S], 14, 10), matCoralMain);

        // Front armrest pearl sconce
        const cupGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.044 * S, 0.035 * S], [0.036 * S, 0.042 * S], [0, 0.025 * S]], 10);
        const sconceCup = makeMesh(`throne_sconce_cup_${tag}`, cupGeo, matBrass);
        sconceCup.position.set(ax, L.armTopY + 0.025 * S, L.armLen * 0.36);
        cupGeo.dispose();
        const sconcePearl = makeMesh(`throne_sconce_pearl_${tag}`, new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
        sconcePearl.position.set(ax, L.armTopY + 0.068 * S, L.armLen * 0.36);
        const sconceDome = makeMesh(`throne_sconce_dome_${tag}`, new THREE.SphereGeometry(0.042 * S, 12, 10), matPearlGlass, false);
        sconceDome.position.set(ax, L.armTopY + 0.068 * S, L.armLen * 0.36);

        animGroup.add(armBody, armPad, sidePanel, armScroll, sconceCup, sconcePearl, sconceDome);
    }

    // 5. Grand Scallop-Shell Backrest, Lumbar Bolster & Back-3/4 Relief Detail
    const backSpanH = L.backTopY - (L.seatY - 0.04 * S);
    const backMidY = L.seatY - 0.04 * S + backSpanH * 0.48;

    const backShell = markNamedPart(makeMesh('throne_back_shell', makeCurvedPatch(L.seatW * 1.18, backSpanH * 0.86, 0.068 * S, 0.24, 0.12, { segX: 14, segY: 12, oval: 0.72 }), matStone));
    backShell.position.set(0, backMidY, L.backZ - 0.02 * S);
    animGroup.add(backShell);

    const lumbarCushion = markNamedPart(makeMesh('throne_lumbar_cushion', makeRoundedBox(L.seatW * 0.76, backSpanH * 0.42, 0.095 * S, 0.036 * S, 3, 2.2), matVelvet));
    lumbarCushion.position.set(0, L.seatY + backSpanH * 0.24, L.backZ + 0.045 * S);
    animGroup.add(lumbarCushion);

    // 7 radiating scallop coral ribs framing the backrest
    const ribCount = 7;
    for (let i = 0; i < ribCount; i++) {
        const u = (i / (ribCount - 1)) * 2 - 1;
        const fanAng = u * 0.56;
        const ribLen = backSpanH * (1.02 - Math.abs(u) * 0.20);
        const rBase = 0.040 * S;
        const rTip = 0.022 * S;
        const p0 = [u * 0.14 * S, L.seatY - 0.02 * S, L.backZ + 0.01 * S];
        const p1 = [Math.sin(fanAng) * ribLen * 0.52 + u * 0.12 * S, L.seatY + ribLen * 0.48, L.backZ - 0.015 * S - Math.abs(u) * 0.02 * S];
        const p2 = [Math.sin(fanAng) * ribLen * 0.92 + u * 0.08 * S, L.seatY + ribLen * 0.96, L.backZ + 0.04 * S - Math.abs(u) * 0.03 * S];
        const ribMat = i % 2 === 0 ? matCoralMain : matCoralSub;
        const rib = markNamedPart(makeMesh(`throne_shell_rib_${i + 1}`, makeTaperedTube([p0, p1, p2], [rBase, rBase * 0.85, rTip], 14, 8), ribMat));
        animGroup.add(rib);

        const tipBead = makeMesh(`throne_rib_bead_${i + 1}`, new THREE.SphereGeometry(0.026 * S, 8, 6), matBrass);
        tipBead.position.set(p2[0], p2[1], p2[2]);
        animGroup.add(tipBead);
    }

    // Back-3/4 Architectural Medallion + Atlantean Trident Decal + Twin Buttress Fins
    const rearMedallionGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.175 * S, 0.022 * S], [0.155 * S, 0.044 * S], [0, 0.044 * S]], 18);
    const rearMedallion = markNamedPart(makeMesh('throne_rear_medallion', rearMedallionGeo, matBrass));
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, backMidY + 0.02 * S, L.backZ - 0.068 * S);
    animGroup.add(rearMedallion);
    rearMedallionGeo.dispose();

    const rearCrestPlate = makeMesh('throne_rear_crest_plate', makeRoundedBox(0.27 * S, 0.27 * S, 0.022 * S, 0.008 * S, 1, 2.5), matStone);
    rearCrestPlate.position.set(0, backMidY + 0.02 * S, L.backZ - 0.098 * S);
    animGroup.add(rearCrestPlate);
    mountSurfaceDecal('throne_rear_crest_decal', rearCrestPlate, matCrestDecal, [0.24 * S, 0.24 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    const buttressPts = [
        [0, 0], [0.18 * S, 0], [0.15 * S, 0.16 * S], [0.08 * S, backSpanH * 0.56], [0, backSpanH * 0.62]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.065 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fin = markNamedPart(makeMesh(`throne_rear_buttress_${tag}`, buttressGeo, matStone));
        fin.rotation.y = Math.PI;
        fin.position.set(sx * 0.24 * S, L.daisTopY - 0.01 * S, L.backZ - 0.03 * S);
        animGroup.add(fin);
    }
    buttressGeo.dispose();

    // 6. Branching Staghorn Coral Crown & Bioluminescent Abyssal Pearl Core (Structure Knob)
    if (coralCrown) {
        const crownY = L.backTopY - 0.04 * S;
        const archPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const ang = (t - 0.5) * Math.PI * 0.92;
            archPts.push([Math.sin(ang) * 0.34 * S, crownY + Math.cos(ang) * 0.22 * S - 0.06 * S, L.backZ + 0.02 * S]);
        }
        const crownArch = markNamedPart(makeMesh('throne_crown_arch', makeTaperedTube(archPts, 0.024 * S, 18, 8), matBrass));
        animGroup.add(crownArch);

        // Energy Core Pivot for floating abyssal pearl
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownY + 0.08 * S, L.backZ + 0.04 * S], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.65 }
        }));
        const corePearl = makeMesh('throne_crown_pearl_core', new THREE.SphereGeometry(0.062 * S, 14, 12), matGlow, false);
        const coreShell = makeMesh('throne_crown_pearl_shell', new THREE.SphereGeometry(0.088 * S, 16, 12), matPearlGlass, false);
        const coreRing = makeMesh('throne_crown_pearl_ring', new THREE.TorusGeometry(0.108 * S, 0.012 * S, 8, 24), matBrass);
        coreRing.rotation.x = 0.28;
        corePivot.add(corePearl, coreShell, coreRing);

        // Branching staghorn coral antlers framing both sides of the crown
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const asym = sx > 0 ? 1.06 : 0.94;
            const mainBranch = [
                [sx * 0.24 * S, crownY - 0.14 * S, L.backZ - 0.01 * S],
                [sx * 0.42 * S, crownY + 0.04 * S * asym, L.backZ - 0.03 * S],
                [sx * 0.54 * S, crownY + 0.26 * S * asym, L.backZ + 0.01 * S],
                [sx * 0.48 * S, crownY + 0.42 * S * asym, L.backZ + 0.05 * S]
            ];
            const antler = markNamedPart(makeMesh(`throne_coral_antler_${tag}`, makeTaperedTube(mainBranch, [0.044 * S, 0.034 * S, 0.024 * S, 0.014 * S], 14, 8), matCoralMain));
            const tineA = makeMesh(`throne_coral_tine_a_${tag}`, makeTaperedTube([
                mainBranch[1],
                [sx * 0.56 * S, crownY + 0.14 * S * asym, L.backZ - 0.04 * S],
                [sx * 0.62 * S, crownY + 0.28 * S * asym, L.backZ - 0.01 * S]
            ], [0.028 * S, 0.020 * S, 0.012 * S], 10, 8), matCoralSub);
            const tineB = makeMesh(`throne_coral_tine_b_${tag}`, makeTaperedTube([
                mainBranch[2],
                [sx * 0.38 * S, crownY + 0.34 * S * asym, L.backZ + 0.02 * S],
                [sx * 0.32 * S, crownY + 0.44 * S * asym, L.backZ + 0.04 * S]
            ], [0.022 * S, 0.016 * S, 0.010 * S], 10, 8), matCoralMain);
            const tipGlow = makeMesh(`throne_coral_tip_glow_${tag}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
            tipGlow.position.set(mainBranch[3][0], mainBranch[3][1], mainBranch[3][2]);
            animGroup.add(antler, tineA, tineB, tipGlow);
        }
    }

    // 7. Organic Reef Coral Clusters at Dais Corners (Hero Asymmetry)
    const clusterSpecs = [
        { name: 'dais_coral_cluster_l1', pos: [L.daisTopW * 0.44, L.daisTopY + 0.02 * S, L.daisTopD * 0.34], r: 0.068 * S, mat: matCoralMain },
        { name: 'dais_coral_cluster_l2', pos: [L.daisTopW * 0.36, L.daisTopY + 0.01 * S, L.daisTopD * 0.42], r: 0.046 * S, mat: matCoralSub },
        { name: 'dais_coral_cluster_r1', pos: [-L.daisTopW * 0.42, L.daisTopY + 0.015 * S, -L.daisTopD * 0.30], r: 0.062 * S, mat: matCoralSub }
    ];
    for (const c of clusterSpecs) {
        const blob = makeMesh(c.name, makeSmoothBlob(c.r, { scaleX: 1.15, scaleY: 0.88, scaleZ: 1.05, amp: 0.14, freq: 3.2, seed: Math.floor(rand() * 999) }), c.mat);
        blob.position.set(c.pos[0], c.pos[1], c.pos[2]);
        blob.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(blob);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('cup_slot', animGroup, [-(L.seatW * 0.5 + L.armW * 0.32), L.armTopY + 0.025 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_throne_base', type: 'box', parentNode: animGroup,
        center: [0, L.armTopY * 0.5, 0],
        halfExtents: [L.daisLowW * 0.5, L.armTopY * 0.5, L.daisLowD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_throne_backrest', type: 'box', parentNode: animGroup,
        center: [0, (L.seatY + L.backTopY) * 0.5 + (coralCrown ? 0.12 * S : 0), L.backZ],
        halfExtents: [L.seatW * 0.65, (L.backTopY - L.seatY) * 0.5 + (coralCrown ? 0.16 * S : 0.04 * S), 0.16 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}