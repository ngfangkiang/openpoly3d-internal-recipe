// Asset: dwarven_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Hinged dwarven hall storage bench with chiseled stone pedestals, tufted leather seat & runic crest.

export const meta = {
    id: 'dwarven_bench',
    name: 'Dwarven Runic Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_storage_lid', 'surface_placement'],
    sceneTags: ['bench', 'dwarven', 'furniture', 'interior', 'stone', 'wood', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironforge_oak', options: ['ironforge_oak', 'basalt_gold', 'mithril_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.95, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironforge Hall Bench',
            values: { colorway: 'ironforge_oak', accentColor: '', widthSpan: 1.50, hasBackrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Hearth Stool',
            values: { colorway: 'basalt_gold', accentColor: '', widthSpan: 1.15, hasBackrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Vault Storage Bench',
            values: { colorway: 'mithril_ash', accentColor: '', widthSpan: 1.95, hasBackrest: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Ember Rune Watch',
            values: { colorway: 'ironforge_oak', accentColor: '#FF9E2C', widthSpan: 1.60, hasBackrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Backless Pew',
            values: { colorway: 'basalt_gold', accentColor: '#00E5FF', widthSpan: 1.40, hasBackrest: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dwarven_banquet_table', 'dwarven_forge_anvil', 'dwarven_stone_throne', 'dwarven_runic_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironforge_oak', 'basalt_gold', 'mithril_ash'], 'ironforge_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.95, 1.50);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironforge_oak: { stone: '#6E7580', stoneDark: '#4D535D', wood: '#7C502D', leather: '#5E3824', iron: '#353B44', brass: '#D4A24C', glow: '#FF9E2C' },
        basalt_gold: { stone: '#494E57', stoneDark: '#32363E', wood: '#5D3C24', leather: '#6B2C32', iron: '#2A2E35', brass: '#E0B254', glow: '#FF7A2F' },
        mithril_ash: { stone: '#8993A0', stoneDark: '#5E6875', wood: '#9A7C5C', leather: '#354A5C', iron: '#4B5563', brass: '#C7D3DF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironforge_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasBackrest,
        benchW: widthSpan * S,
        benchD: 0.62 * S,
        pedW: 0.14 * S,
        footW: 0.18 * S,
        footH: 0.065 * S,
        seatBoxBotY: 0.13 * S,
        seatBoxTopY: 0.405 * S,
        lidThick: 0.052 * S,
        cushionH: 0.032 * S,
        seatTopY: 0.489 * S,
        boxFrontZ: 0.24 * S,
        boxBackZ: -0.20 * S,
        boxCenterZ: 0.02 * S,
        boxDepth: 0.44 * S,
        lidHingeZ: -0.18 * S,
        lidD: 0.44 * S,
        lidPivotY: 0.405 * S,
        armTopY: 0.60 * S,
        backPostZ: -0.275 * S,
        backPostD: 0.060 * S,
        backTopY: 0.94 * S,
        innerSpanW: Math.max(0.68 * S, widthSpan * S - 0.28 * S),
        lidW: Math.max(0.64 * S, widthSpan * S - 0.31 * S),
        cavityFloorY: 0.175 * S,
        rHinge: 0.018 * S,
        rRivet: 0.011 * S,
        rButton: 0.014 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matStone = makeMat('mat_dwarven_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_dwarven_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matWood = makeMat('mat_dwarven_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_dwarven_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matIron = makeMat('mat_dwarven_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dwarven_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_dwarven_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalPlaque = makeCanvasDecal('mat_dwarven_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(3, w * 0.012);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, cy); ctx.lineTo(w * 0.24, h * 0.26); ctx.lineTo(w * 0.34, cy); ctx.lineTo(w * 0.24, h * 0.74); ctx.closePath();
        ctx.moveTo(w * 0.66, cy); ctx.lineTo(w * 0.76, h * 0.26); ctx.lineTo(w * 0.86, cy); ctx.lineTo(w * 0.76, h * 0.74); ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(h * 0.34)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KHAZAD', cx, cy, w * 0.34);
    }, {
        width: 512, height: 192, roughness: 0.36, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matDecalCrest = makeCanvasDecal('mat_dwarven_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.42, cy);
        ctx.closePath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.70 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.70, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironforge_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dwarven_stone) matByName.mat_dwarven_stone.color.set(p.stone);
        if (matByName.mat_dwarven_stone_dark) matByName.mat_dwarven_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_dwarven_wood) matByName.mat_dwarven_wood.color.set(p.wood);
        if (matByName.mat_dwarven_leather) matByName.mat_dwarven_leather.color.set(p.leather);
        if (matByName.mat_dwarven_iron) matByName.mat_dwarven_iron.color.set(p.iron);
        if (matByName.mat_dwarven_brass) matByName.mat_dwarven_brass.color.set(p.brass);
        if (matByName.mat_dwarven_rune_glow) {
            matByName.mat_dwarven_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_dwarven_rune_glow, g, 0.22);
            setNightEmissive(matByName.mat_dwarven_rune_glow, g, 1.55);
        }
        if (matByName.mat_dwarven_plaque_decal) {
            setDayEmissive(matByName.mat_dwarven_plaque_decal, g, 0.08);
            setNightEmissive(matByName.mat_dwarven_plaque_decal, g, 0.55);
        }
        if (matByName.mat_dwarven_crest_decal) {
            setDayEmissive(matByName.mat_dwarven_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_dwarven_crest_decal, g, 0.70);
        }
    });

    const pedProfile = [
        [-0.285 * S, L.footH - 0.01 * S],
        [0.285 * S, L.footH - 0.01 * S],
        [0.255 * S, L.armTopY - 0.045 * S],
        [0.215 * S, L.armTopY],
        [-0.225 * S, L.armTopY],
        [-0.265 * S, L.armTopY - 0.045 * S]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedProfile, L.pedW, 0.014 * S, {
        axis: 'x', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.benchD, 0.016 * S, 2, smooth));
    const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.032 * S, 0.046 * S, 0.49 * S, 0.015 * S, 2, 2.4));
    const runeGemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.036 * S], [0.022 * S, 0], [0, -0.036 * S], [-0.022 * S, 0]
    ], 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.009 * S], [0, 0.012 * S]], 8);

    const pedCenterX = L.benchW * 0.5 - L.pedW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * pedCenterX;

        const foot = markNamedPart(makeMesh(`bench_foot_${tag}`, footGeo, matStoneDark));
        foot.position.set(px, L.footH * 0.5, 0);
        animGroup.add(foot);

        const ped = markNamedPart(makeMesh(`bench_pedestal_${tag}`, pedGeo, matStone));
        ped.position.set(px, 0, 0);
        animGroup.add(ped);

        const armCap = markNamedPart(makeMesh(`bench_arm_cap_${tag}`, armCapGeo, matWood));
        armCap.position.set(px, L.armTopY + 0.016 * S, 0.01 * S);
        animGroup.add(armCap);

        const armTrim = makeMesh(`bench_arm_trim_${tag}`, makeRoundedBox(L.pedW + 0.042 * S, 0.024 * S, 0.14 * S, 0.007 * S, 1, 2.5), matBrass);
        armTrim.position.set(px, L.armTopY + 0.016 * S, 0.17 * S);
        animGroup.add(armTrim);

        const armRune = makeMesh(`bench_arm_rune_${tag}`, runeGemGeo, matGlow, false);
        armRune.position.set(px, L.armTopY - 0.14 * S, 0.258 * S);
        animGroup.add(armRune);

        const sideStrap = makeMesh(`bench_side_strap_${tag}`, makeRoundedBox(0.018 * S, 0.34 * S, 0.065 * S, 0.005 * S, 1, 2.5), matIron);
        sideStrap.position.set(px + sgn * (L.pedW * 0.5 + 0.006 * S), 0.29 * S, 0.02 * S);
        animGroup.add(sideStrap);

        for (const ry of [0.16 * S, 0.42 * S]) {
            const riv = makeMesh(`bench_side_rivet_${tag}_${ry > 0.3 * S ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(px + sgn * (L.pedW * 0.5 + 0.015 * S), ry, 0.02 * S);
            riv.rotation.z = -sgn * Math.PI * 0.5;
            animGroup.add(riv);
        }
    }

    const stretcher = markNamedPart(makeMesh('bench_stretcher_main', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.06 * S, 0.075 * S, 0.14 * S, 0.014 * S, 2, smooth)), matStoneDark));
    stretcher.position.set(0, 0.095 * S, 0.02 * S);
    const stretcherCollar = makeMesh('bench_stretcher_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.092 * S, 0.16 * S, 0.010 * S, 2, 2.5)), matBrass);
    stretcherCollar.position.set(0, 0.095 * S, 0.02 * S);
    animGroup.add(stretcher, stretcherCollar);

    const boxH = L.seatBoxTopY - L.seatBoxBotY;
    const storageBox = markNamedPart(makeMesh('bench_storage_box', makeRecessedPanel(L.innerSpanW + 0.04 * S, boxH, L.boxDepth, 0.036 * S, boxH - 0.045 * S, 0.008 * S, { upAxis: '+y' }), matWood));
    storageBox.position.set(0, L.seatBoxBotY + boxH * 0.5, L.boxCenterZ);
    animGroup.add(storageBox);

    const rearLedger = makeMesh('bench_rear_ledger', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.04 * S, boxH, 0.08 * S, 0.010 * S, 2, 2.5)), matStone);
    rearLedger.position.set(0, L.seatBoxBotY + boxH * 0.5, -0.235 * S);
    animGroup.add(rearLedger);

    const frontApron = markNamedPart(makeMesh('bench_front_apron', makeRecessedPanel(L.innerSpanW - 0.04 * S, boxH - 0.03 * S, 0.036 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matStone));
    frontApron.position.set(0, L.seatBoxBotY + boxH * 0.5, L.boxFrontZ + 0.012 * S);
    animGroup.add(frontApron);

    const plaqueW = Math.min(0.42 * S, L.innerSpanW * 0.44);
    const plaqueH = 0.145 * S;
    const frontPlaque = makeMesh('bench_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass);
    mountOnBounds(frontPlaque, frontApron, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bench_front_plaque_decal', frontPlaque, matDecalPlaque, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rearPanel = markNamedPart(makeMesh('bench_rear_panel', makeRecessedPanel(L.innerSpanW - 0.04 * S, boxH - 0.03 * S, 0.034 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matWood));
    rearPanel.position.set(0, L.seatBoxBotY + boxH * 0.5, -0.280 * S);
    animGroup.add(rearPanel);

    for (const sx of [-0.32, 0, 0.32]) {
        const tag = sx < 0 ? 'r' : sx > 0 ? 'l' : 'c';
        const rStrap = makeMesh(`bench_rear_strap_${tag}`, makeRoundedBox(0.042 * S, boxH - 0.01 * S, 0.018 * S, 0.005 * S, 1, 2.5), matIron);
        rStrap.position.set(sx * L.innerSpanW, L.seatBoxBotY + boxH * 0.5, -0.296 * S);
        animGroup.add(rStrap);
    }

    const hingeGeo = makeLatheProfile([[0, -0.045 * S], [L.rHinge, -0.045 * S], [L.rHinge, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`bench_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sgn * (L.lidW * 0.34), L.lidPivotY, L.lidHingeZ);
        animGroup.add(hinge);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidPivotY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-70, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

    const seatLid = markNamedPart(makeMesh('bench_seat_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.016 * S, 2, 2.4)), matWood));
    seatLid.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
    lidOpenOffset.add(seatLid);

    const cushionW = L.lidW - 0.07 * S;
    const cushionD = L.lidD - 0.07 * S;
    const seatCushion = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(cushionW, L.cushionH, cushionD, 0.018 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, L.lidThick + L.cushionH * 0.5 - 0.004 * S, L.lidD * 0.5);
    lidOpenOffset.add(seatCushion);

    const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton * 0.7, 0.010 * S], [0, 0.012 * S]], 8);
    for (const sx of [-0.30, 0, 0.30]) {
        const bTag = sx < 0 ? 'r' : sx > 0 ? 'l' : 'c';
        const btn = makeMesh(`bench_cushion_btn_${bTag}`, btnGeo, matBrass);
        btn.position.set(sx * cushionW, L.lidThick + L.cushionH - 0.006 * S, L.lidD * 0.5);
        lidOpenOffset.add(btn);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lidBand = makeMesh(`bench_lid_band_${tag}`, makeRoundedBox(0.044 * S, L.lidThick + 0.012 * S, L.lidD + 0.010 * S, 0.006 * S, 1, 2.5), matIron);
        lidBand.position.set(sgn * (L.lidW * 0.34), L.lidThick * 0.5, L.lidD * 0.5);
        lidOpenOffset.add(lidBand);
    }

    const lidEscutcheon = makeMesh('bench_lid_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
    lidEscutcheon.position.set(0, L.lidThick * 0.5, L.lidD + 0.006 * S);
    const lidHandle = makeMesh('bench_lid_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.016 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matIron);
    lidHandle.position.set(0, L.lidThick * 0.5, L.lidD + 0.022 * S);
    lidOpenOffset.add(lidEscutcheon, lidHandle);

    if (L.hasBackrest) {
        const postH = L.backTopY - L.armTopY + 0.08 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, postH, L.backPostD, 0.014 * S, 2, smooth));
        const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.068 * S, 0], [0.068 * S, 0], [0.082 * S, 0.055 * S], [0.048 * S, 0.085 * S], [-0.048 * S, 0.085 * S], [-0.082 * S, 0.055 * S]
        ], 0.074 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * pedCenterX;
            const post = markNamedPart(makeMesh(`bench_back_pillar_${tag}`, postGeo, matStone));
            post.position.set(px, L.armTopY - 0.04 * S + postH * 0.5, L.backPostZ);
            const collar = makeMesh(`bench_back_collar_${tag}`, makeRoundedBox(0.122 * S, 0.032 * S, L.backPostD + 0.018 * S, 0.007 * S, 1, 2.5), matBrass);
            collar.position.set(px, L.backTopY - 0.01 * S, L.backPostZ);
            const finial = makeMesh(`bench_back_finial_${tag}`, finialGeo, matIron);
            finial.position.set(px, L.backTopY + 0.006 * S, L.backPostZ);
            animGroup.add(post, collar, finial);
        }

        const railSpanW = L.benchW - 0.14 * S;
        const topRail = markNamedPart(makeMesh('bench_back_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.082 * S, 0.056 * S, 0.014 * S, 2, 2.4)), matWood));
        topRail.position.set(0, L.backTopY - 0.045 * S, L.backPostZ);
        const botRail = makeMesh('bench_back_rail_bot', bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.068 * S, 0.052 * S, 0.012 * S, 2, 2.4)), matWood);
        botRail.position.set(0, L.armTopY - 0.03 * S, L.backPostZ);
        animGroup.add(topRail, botRail);

        const panelH = L.backTopY - L.armTopY - 0.05 * S;
        const panelY = (L.backTopY - 0.045 * S + L.armTopY - 0.03 * S) * 0.5;
        const backPanel = markNamedPart(makeMesh('bench_back_panel', makeRecessedPanel(L.innerSpanW, panelH, 0.044 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        backPanel.position.set(0, panelY, L.backPostZ);
        animGroup.add(backPanel);

        const crestR = Math.min(0.125 * S, panelH * 0.44);
        const crestPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            crestPts.push([Math.cos(a) * crestR, Math.sin(a) * crestR]);
        }
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.026 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
        const frontCrest = markNamedPart(makeMesh('bench_back_crest', crestGeo, matBrass));
        mountOnBounds(frontCrest, backPanel, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('bench_back_crest_decal', frontCrest, matDecalCrest, [crestR * 1.56, crestR * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rearBackPlate = makeMesh('bench_back_rear_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW * 0.62, panelH * 0.72, 0.018 * S, 0.006 * S, 1, 2.5)), matIron);
        mountOnBounds(rearBackPlate, backPanel, '-z', 0.002 * S, [0, 0, 0], animGroup);

        postGeo.dispose();
        finialGeo.dispose();
        crestGeo.dispose();
    }

    pedGeo.dispose();
    footGeo.dispose();
    armCapGeo.dispose();
    runeGemGeo.dispose();
    rivetGeo.dispose();
    hingeGeo.dispose();
    btnGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.03 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', lidOpenOffset, [0, L.lidThick + L.cushionH, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cavityFloorY, L.boxCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_bench_base', type: 'box', parentNode: animGroup,
        center: [0, L.armTopY * 0.5, 0], halfExtents: [L.benchW * 0.5, L.armTopY * 0.5, L.benchD * 0.5],
        layer: 'prop'
    });
    if (L.hasBackrest) {
        addCollider({
            name: 'col_bench_backrest', type: 'box', parentNode: animGroup,
            center: [0, (L.armTopY + L.backTopY) * 0.5, L.backPostZ],
            halfExtents: [L.benchW * 0.5, (L.backTopY - L.armTopY) * 0.5 + 0.04 * S, L.backPostD * 0.65],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}