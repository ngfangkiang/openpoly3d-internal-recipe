// Asset: apothecary_curio_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Multi-drawer apothecary cabinet with prismatic slide drawers, hinged glass curio hutch, interior vials & brass hardware.

export const meta = {
    id: 'apothecary_curio_cabinet',
    name: 'Multi-Drawer Apothecary Curio Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'openable_door', 'curio_display', 'surface_placement'],
    sceneTags: ['apothecary', 'curio', 'cabinet', 'drawer', 'furniture', 'interior', 'wood', 'brass', 'bottles', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'ebony_verdigris', 'oak_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drawerColumns: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCurioHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Apothecary Curio', values: { colorway: 'mahogany_brass', accentColor: '', drawerColumns: 3, hasCurioHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Herbalist Chest', values: { colorway: 'oak_sage', accentColor: '', drawerColumns: 2, hasCurioHutch: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Open Master Curio', values: { colorway: 'mahogany_brass', accentColor: '', drawerColumns: 4, hasCurioHutch: true, openAmount: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Alchemist Glow', values: { colorway: 'ebony_verdigris', accentColor: '#FF9E2C', drawerColumns: 4, hasCurioHutch: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low Apothecary Credenza', values: { colorway: 'oak_sage', accentColor: '#00E5FF', drawerColumns: 3, hasCurioHutch: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['apothecary_mortar_table', 'herbalist_wall_rack', 'glass_specimen_belljar', 'vintage_apothecary_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_verdigris', 'oak_sage'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drawerColumns = clampInt(options.drawerColumns, 2, 4, 3);
    const hasCurioHutch = options.hasCurioHutch !== undefined ? Boolean(options.hasCurioHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, drawerColumns, hasCurioHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#78422B', woodDark: '#4D2818', brass: '#D4A24C', iron: '#383E46',
            velvet: '#324B42', glass: '#9ED8F0', potionA: '#2E8B57', potionB: '#C94B38',
            cork: '#C8A476', plaqueBg: '#3D2315', glow: '#FF9E2C'
        },
        ebony_verdigris: {
            wood: '#3A3E48', woodDark: '#23262E', brass: '#BFA054', iron: '#2A2F36',
            velvet: '#3E2B4C', glass: '#8FD3F4', potionA: '#3B9E8C', potionB: '#9E3B7A',
            cork: '#B89B72', plaqueBg: '#22262E', glow: '#00E5FF'
        },
        oak_sage: {
            wood: '#A6784B', woodDark: '#734E2E', brass: '#CFA45A', iron: '#454C56',
            velvet: '#4B6B53', glass: '#AEE0F5', potionA: '#4A8C4A', potionB: '#D48A3B',
            cork: '#D4B68A', plaqueBg: '#4A3622', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drawerRows = 3;
    const cabW = (0.30 + drawerColumns * 0.27) * S;
    const cabD = 0.50 * S;
    const legH = 0.15 * S;
    const plinthH = 0.055 * S;
    const bankH = 0.72 * S;
    const topThick = 0.048 * S;
    const counterTopY = legH + plinthH + bankH + topThick;
    const hutchW = cabW - 0.07 * S;
    const hutchD = cabD * 0.78;
    const hutchH = 0.86 * S;
    const corniceH = 0.078 * S;

    const L = strictLayout({
        S, drawerColumns, drawerRows, hasCurioHutch,
        cabW, cabD, legH, plinthH, bankH, topThick, counterTopY,
        hutchW, hutchD, hutchH, corniceH,
        wallT: 0.036 * S,
        stileW: 0.032 * S,
        railH: 0.026 * S,
        drawerStroke: 0.24 * S,
        hutchCenterZ: -cabD * 0.5 + hutchD * 0.5 + 0.02 * S,
        hutchTopY: counterTopY + hutchH,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.6, 2.45)
    });

    const matWood = makeMat('mat_cab_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_cab_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_cab_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matVelvet = makeMat('mat_cab_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matPotionA = makeMat('mat_cab_potion_a', 'primary_surface', {
        color: pal.potionA, roughness: 0.14, metalness: 0.10, surfaceFinish: 'glossy'
    });
    const matPotionB = makeMat('mat_cab_potion_b', 'primary_surface', {
        color: pal.potionB, roughness: 0.14, metalness: 0.10, surfaceFinish: 'glossy'
    });
    const matCork = makeMat('mat_cab_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.01, microKind: 'cork'
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cab_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 30px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APOTHECARY', w * 0.5, h * 0.44, w - 48);
        ctx.font = 'italic 16px Georgia, serif';
        ctx.fillText('HERBARIUM & CURIOS', w * 0.5, h * 0.72, w - 56);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_wood_dark) matByName.mat_cab_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_iron) matByName.mat_cab_iron.color.set(p.iron);
        if (matByName.mat_cab_velvet) matByName.mat_cab_velvet.color.set(p.velvet);
        if (matByName.mat_cab_potion_a) matByName.mat_cab_potion_a.color.set(p.potionA);
        if (matByName.mat_cab_potion_b) matByName.mat_cab_potion_b.color.set(p.potionB);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.28);
            setNightEmissive(matByName.mat_cab_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('cabinet_base_group');
    animGroup.add(baseGroup);

    // 1. Turned Bun Feet + Brass Ferrules + Plinth Base
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.025 * S], [0.044 * S, 0.068 * S],
        [0.036 * S, 0.115 * S], [0.028 * S, 0.140 * S], [0.038 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.030 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);

    const footX = L.cabW * 0.5 - 0.075 * S;
    const footZ = L.cabD * 0.5 - 0.070 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`cab_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * footX, 0, sz * footZ);
            const fer = makeMesh(`cab_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * footX, 0, sz * footZ);
            baseGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('cab_plinth_base', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cabW + 0.024 * S, L.plinthH, L.cabD + 0.024 * S, 0.012 * S, 2, L.smooth)
    ), matWoodDark));
    plinthBase.position.set(0, L.legH + L.plinthH * 0.5, 0);
    baseGroup.add(plinthBase);

    // 2. Lower Multi-Drawer Carcass (Sides, Rear Panel with Louver, Top Counter Slab)
    const bankCenterY = L.legH + L.plinthH + L.bankH * 0.5;
    const sideInnerD = L.cabD - 0.02 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `cab_side_panel_${tag}`,
            makeRecessedPanel(L.wallT, L.bankH + 0.012 * S, sideInnerD, 0.055 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (L.cabW * 0.5 - L.wallT * 0.5), bankCenterY, 0);
        baseGroup.add(sidePanel);
    }

    // Rear paneled back (-Z) with brass vent louvers & forged corner gussets
    const backPanel = markNamedPart(makeMesh(
        'cab_rear_panel',
        makeRecessedPanel(L.cabW - L.wallT * 1.6, L.bankH + 0.01 * S, 0.034 * S, 0.065 * S, 0.015 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    backPanel.position.set(0, bankCenterY, -L.cabD * 0.5 + 0.019 * S);
    baseGroup.add(backPanel);

    const rearVent = makeMesh('cab_rear_vent_plate', makeRoundedBox(L.cabW * 0.34, 0.11 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    rearVent.position.set(0, bankCenterY + 0.14 * S, -L.cabD * 0.5 - 0.002 * S);
    baseGroup.add(rearVent);
    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`cab_rear_louver_${i + 2}`, makeRoundedBox(L.cabW * 0.28, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
        slat.position.set(0, bankCenterY + (0.14 + i * 0.028) * S, -L.cabD * 0.5 - 0.007 * S);
        slat.rotation.x = 0.28;
        baseGroup.add(slat);
    }

    // Dark recessed interior backing behind drawer bays (creates real shadow depth when drawers open)
    const bayBackWall = makeMesh('cab_drawer_cavity_wall', makeRoundedBox(L.cabW - L.wallT * 2.1, L.bankH - 0.03 * S, 0.022 * S, 0.004 * S, 1, 2.5), matWoodDark);
    bayBackWall.position.set(0, bankCenterY, -L.cabD * 0.5 + 0.055 * S);
    baseGroup.add(bayBackWall);

    // Molded Countertop Slab
    const counterSlab = markNamedPart(makeMesh('cab_countertop', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cabW + 0.048 * S, L.topThick, L.cabD + 0.042 * S, 0.014 * S, 2, L.smooth)
    ), matWood));
    counterSlab.position.set(0, L.counterTopY - L.topThick * 0.5, 0.006 * S);
    baseGroup.add(counterSlab);

    // 3. Drawer Grid Framing (Stiles & Rails) + Multi-Drawer Bank (2 Articulated Prismatic + Static Facades)
    const innerBankW = L.cabW - L.wallT * 2;
    const innerBankH = L.bankH - L.railH * 2;
    const cellW = (innerBankW - L.stileW * (L.drawerColumns - 1)) / L.drawerColumns;
    const cellH = (innerBankH - L.railH * (L.drawerRows - 1)) / L.drawerRows;
    const frontFaceZ = L.cabD * 0.5 - 0.018 * S;

    for (let r = 0; r <= L.drawerRows; r++) {
        const ry = L.legH + L.plinthH + L.railH * 0.5 + r * (cellH + L.railH);
        const rail = makeMesh(`cab_front_rail_${r}`, makeRoundedBox(innerBankW + 0.01 * S, L.railH, 0.032 * S, 0.005 * S, 1, 2.5), matWoodDark);
        rail.position.set(0, ry, frontFaceZ);
        baseGroup.add(rail);
    }
    for (let c = 1; c < L.drawerColumns; c++) {
        const sx = -innerBankW * 0.5 + c * (cellW + L.stileW) - L.stileW * 0.5;
        const stile = makeMesh(`cab_front_stile_${c}`, makeRoundedBox(L.stileW, L.bankH - 0.01 * S, 0.028 * S, 0.005 * S, 1, 2.5), matWoodDark);
        stile.position.set(sx, bankCenterY, frontFaceZ - 0.004 * S);
        baseGroup.add(stile);
    }

    const pullW = Math.min(0.088 * S, cellW * 0.42);
    const labelW = Math.min(0.092 * S, cellW * 0.46);
    const drawerBoxD = L.cabD - 0.10 * S;
    const bottleSmallGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.055 * S], [0.010 * S, 0.072 * S],
        [0.011 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);

    let drawerTopOff = null;
    for (let r = 0; r < L.drawerRows; r++) {
        const rowY = L.legH + L.plinthH + L.railH + cellH * 0.5 + r * (cellH + L.railH);
        for (let c = 0; c < L.drawerColumns; c++) {
            const colX = -innerBankW * 0.5 + cellW * 0.5 + c * (cellW + L.stileW);
            const isHeroTopL = (r === L.drawerRows - 1 && c === 0);
            const isHeroMidR = (r === 1 && c === L.drawerColumns - 1);
            const dW = cellW - 0.008 * S;
            const dH = cellH - 0.008 * S;

            if (isHeroTopL || isHeroMidR) {
                const pName = isHeroTopL ? 'drawer_top_l_pivot' : 'drawer_mid_r_pivot';
                const ratio = isHeroTopL ? openAmount : openAmount * 0.65;
                const dPivot = markNamedPart(mountPivotAtLocal(pName, animGroup, [colX, rowY, frontFaceZ + 0.012 * S], {
                    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: ratio
                }));
                const dOff = makeOffsetGroup(dPivot, `${pName}_offset`, { pos: [0, 0, ratio * L.drawerStroke] });
                if (isHeroTopL) drawerTopOff = dOff;

                const dBox = markNamedPart(makeMesh(
                    `cab_${pName}_box`,
                    makeRecessedPanel(dW - 0.008 * S, dH - 0.014 * S, drawerBoxD, 0.014 * S, (dH - 0.014 * S) * 0.78, 0.004 * S, { upAxis: '+y' }),
                    matWoodDark
                ));
                dBox.position.set(0, -0.004 * S, -drawerBoxD * 0.5 - 0.004 * S);

                const dFront = makeMesh(`cab_${pName}_front`, bakeConvexEdgeHighlight(
                    makeRoundedBox(dW + 0.006 * S, dH + 0.004 * S, 0.022 * S, 0.006 * S, 2, L.smooth)
                ), matWood);
                dFront.position.set(0, 0, 0.004 * S);

                const dLabel = makeMesh(`cab_${pName}_label`, makeRoundedBox(labelW, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
                dLabel.position.set(0, dH * 0.22, 0.017 * S);

                const dPull = makeMesh(`cab_${pName}_pull`, bakeConvexEdgeHighlight(
                    makeRoundedBox(pullW, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.6)
                ), matBrass);
                dPull.position.set(0, -dH * 0.18, 0.022 * S);

                // Interior apothecary contents inside the openable drawer cavity
                const scroll1 = makeMesh(`cab_${pName}_scroll_1`, makeRoundedBox(dW * 0.56, 0.024 * S, 0.026 * S, 0.010 * S, 1, 2.2), matCork);
                scroll1.position.set(-dW * 0.08, -dH * 0.22, -drawerBoxD * 0.30);
                scroll1.rotation.y = 0.08;
                const vialIn = makeMesh(`cab_${pName}_vial`, bottleSmallGeo, isHeroTopL ? matPotionA : matPotionB);
                vialIn.position.set(dW * 0.20, -dH * 0.34, -drawerBoxD * 0.22);
                vialIn.rotation.z = 0.14;
                dOff.add(dBox, dFront, dLabel, dPull, scroll1, vialIn);
            } else {
                const tag = `r${r}_c${c}`;
                const dFront = makeMesh(`cab_drawer_front_${tag}`, bakeConvexEdgeHighlight(
                    makeRoundedBox(dW + 0.006 * S, dH + 0.004 * S, 0.024 * S, 0.006 * S, 2, L.smooth)
                ), matWood);
                dFront.position.set(colX, rowY, frontFaceZ + 0.014 * S);

                const dLabel = makeMesh(`cab_drawer_label_${tag}`, makeRoundedBox(labelW, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
                dLabel.position.set(colX, rowY + dH * 0.22, frontFaceZ + 0.028 * S);

                const dPull = makeMesh(`cab_drawer_pull_${tag}`, makeRoundedBox(pullW, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.6), matBrass);
                dPull.position.set(colX, rowY - dH * 0.18, frontFaceZ + 0.033 * S);
                baseGroup.add(dFront, dLabel, dPull);
            }
        }
    }

    // Shared Specimen Bottle Geometries
    const bottleTallGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.075 * S], [0.024 * S, 0.110 * S],
        [0.013 * S, 0.130 * S], [0.015 * S, 0.152 * S], [0, 0.152 * S]
    ], 12);
    const bottleRoundGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.042 * S, 0.038 * S], [0.038 * S, 0.075 * S],
        [0.014 * S, 0.095 * S], [0.016 * S, 0.114 * S], [0, 0.114 * S]
    ], 12);
    const corkGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.013 * S, 0.022 * S], [0, 0.022 * S]
    ], 8);

    let topStackY = L.counterTopY;
    let slot1Pos = [-L.cabW * 0.24, L.counterTopY, 0.02 * S];
    let slot2Pos = [L.cabW * 0.24, L.counterTopY, 0.02 * S];

    if (L.hasCurioHutch) {
        // 4A. Upper Glass-Fronted Curio Display Hutch
        const hutchGroup = makeGroup('cabinet_hutch_group');
        animGroup.add(hutchGroup);

        const hutchCenterY = L.counterTopY + L.hutchH * 0.5;
        const hWall = 0.032 * S;
        const hInnerW = L.hutchW - hWall * 2;
        const hFrontZ = L.hutchCenterZ + L.hutchD * 0.5;
        const hBackZ = L.hutchCenterZ - L.hutchD * 0.5;

        // Glazed Side Walls (Front & Rear Stiles + Top/Bot Rails + Side Glass Pane)
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.hutchW * 0.5 - hWall * 0.5);
            const postF = makeMesh(`hutch_side_post_f_${tag}`, makeRoundedBox(hWall, L.hutchH + 0.016 * S, 0.046 * S, 0.008 * S, 2, L.smooth), matWood);
            postF.position.set(sx, hutchCenterY, hFrontZ - 0.023 * S);
            const postB = makeMesh(`hutch_side_post_b_${tag}`, makeRoundedBox(hWall, L.hutchH + 0.016 * S, 0.046 * S, 0.008 * S, 2, L.smooth), matWood);
            postB.position.set(sx, hutchCenterY, hBackZ + 0.023 * S);
            const sideRailBot = makeMesh(`hutch_side_rail_b_${tag}`, makeRoundedBox(hWall, 0.044 * S, L.hutchD - 0.08 * S, 0.006 * S, 1, 2.5), matWood);
            sideRailBot.position.set(sx, L.counterTopY + 0.016 * S, L.hutchCenterZ);
            const sideRailTop = makeMesh(`hutch_side_rail_t_${tag}`, makeRoundedBox(hWall, 0.044 * S, L.hutchD - 0.08 * S, 0.006 * S, 1, 2.5), matWood);
            sideRailTop.position.set(sx, L.hutchTopY - 0.022 * S, L.hutchCenterZ);
            const sideGlass = makeMesh(`hutch_side_glass_${tag}`, makeRoundedBox(0.008 * S, L.hutchH - 0.09 * S, L.hutchD - 0.09 * S, 0.002 * S, 1, 2.5), matGlass, false);
            sideGlass.position.set(sx, hutchCenterY, L.hutchCenterZ);
            hutchGroup.add(postF, postB, sideRailBot, sideRailTop, sideGlass);
        }

        // Rear Hutch Panel (Recessed Exterior -Z + Velvet Interior Backing +Z)
        const hutchBack = markNamedPart(makeMesh(
            'hutch_rear_panel',
            makeRecessedPanel(L.hutchW - 0.02 * S, L.hutchH + 0.01 * S, 0.030 * S, 0.055 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
            matWood
        ));
        hutchBack.position.set(0, hutchCenterY, hBackZ + 0.015 * S);
        const hutchVelvet = makeMesh('hutch_velvet_backing', makeRoundedBox(hInnerW - 0.01 * S, L.hutchH - 0.04 * S, 0.012 * S, 0.003 * S, 1, 2.5), matVelvet);
        hutchVelvet.position.set(0, hutchCenterY, hBackZ + 0.036 * S);
        hutchGroup.add(hutchBack, hutchVelvet);

        // 2 Interior Curio Shelves + Warm Top Sconce Bar
        const shelfY1 = L.counterTopY + L.hutchH * 0.34;
        const shelfY2 = L.counterTopY + L.hutchH * 0.67;
        for (const [idx, sy] of [shelfY1, shelfY2].entries()) {
            const shelf = markNamedPart(makeMesh(`hutch_shelf_${idx + 1}`, makeRoundedBox(hInnerW + 0.012 * S, 0.026 * S, L.hutchD - 0.08 * S, 0.006 * S, 1, 2.5), matWoodDark));
            shelf.position.set(0, sy, L.hutchCenterZ - 0.006 * S);
            hutchGroup.add(shelf);
        }
        const sconceBar = makeMesh('hutch_top_sconce', makeRoundedBox(hInnerW * 0.52, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false);
        sconceBar.position.set(0, L.hutchTopY - 0.028 * S, L.hutchCenterZ + 0.04 * S);
        hutchGroup.add(sconceBar);

        // Curio Display Specimens (Potion Vials, Herbarium Tomes, Glowing Specimen Orb)
        const shelfItems = [
            { x: -hInnerW * 0.30, y: L.counterTopY, z: L.hutchCenterZ, geo: bottleTallGeo, mat: matPotionA, cork: 0.152 * S },
            { x: -hInnerW * 0.16, y: L.counterTopY, z: L.hutchCenterZ + 0.03 * S, geo: bottleRoundGeo, mat: matPotionB, cork: 0.114 * S },
            { x: hInnerW * 0.26, y: L.counterTopY, z: L.hutchCenterZ - 0.01 * S, geo: bottleTallGeo, mat: matPotionB, cork: 0.152 * S },
            { x: -hInnerW * 0.24, y: shelfY1 + 0.013 * S, z: L.hutchCenterZ + 0.01 * S, geo: bottleRoundGeo, mat: matPotionA, cork: 0.114 * S },
            { x: hInnerW * 0.22, y: shelfY1 + 0.013 * S, z: L.hutchCenterZ, geo: bottleTallGeo, mat: matPotionA, cork: 0.152 * S },
            { x: -hInnerW * 0.18, y: shelfY2 + 0.013 * S, z: L.hutchCenterZ, geo: bottleSmallGeo, mat: matPotionB, cork: 0.088 * S }
        ];
        for (const [idx, it] of shelfItems.entries()) {
            const bMesh = makeMesh(`curio_bottle_${idx + 1}`, it.geo, it.mat);
            bMesh.position.set(it.x, it.y, it.z);
            const cMesh = makeMesh(`curio_cork_${idx + 1}`, corkGeo, matCork);
            cMesh.position.set(it.x, it.y + it.cork - 0.004 * S, it.z);
            hutchGroup.add(bMesh, cMesh);
        }

        // Glowing Alchemist Specimen Orb on Middle Shelf Center
        const orbStand = makeMesh('curio_orb_stand', makeRoundedBox(0.082 * S, 0.022 * S, 0.082 * S, 0.008 * S, 2, 2.4), matBrass);
        orbStand.position.set(0, shelfY1 + 0.024 * S, L.hutchCenterZ + 0.01 * S);
        const orbMesh = markNamedPart(makeMesh('curio_specimen_orb', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false));
        orbMesh.position.set(0, shelfY1 + 0.078 * S, L.hutchCenterZ + 0.01 * S);
        hutchGroup.add(orbStand, orbMesh);

        // Stacked Herbarium Tomes on Top Shelf Right
        for (let b = 0; b < 3; b++) {
            const tome = makeMesh(`curio_tome_${b + 1}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.15 * S, 0.005 * S, 1, 2.5), b === 1 ? matVelvet : matWoodDark);
            tome.position.set(hInnerW * 0.22, shelfY2 + (0.026 + b * 0.026) * S, L.hutchCenterZ);
            tome.rotation.y = (rand() - 0.5) * 0.12;
            hutchGroup.add(tome);
        }

        // Twin Hinged Front Curio Glass Doors (+Z outward swing: +X hinge -> +Y open, -X hinge -> -Y open)
        const doorW = hInnerW * 0.5 - 0.004 * S;
        const doorH = L.hutchH - 0.028 * S;
        const doorThick = 0.024 * S;
        const doorFrameW = 0.036 * S;
        const maxDoorRad = 1.15;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (hInnerW * 0.5);
            const limits = sgn > 0 ? { y: [0, 115] } : { y: [-115, 0] };
            const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, hutchCenterY, hFrontZ - 0.008 * S], {
                role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: limits, defaultOpenRatio: openAmount
            }));
            const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, {
                rot: [0, sgn * openAmount * maxDoorRad, 0]
            });

            // Door center is shifted inward (-sgn * doorW * 0.5) from the outer hinge edge
            const cx = -sgn * (doorW * 0.5);
            const stileOuter = makeMesh(`door_${tag}_stile_out`, makeRoundedBox(doorFrameW, doorH, doorThick, 0.005 * S, 1, 2.5), matWood);
            stileOuter.position.set(-sgn * (doorFrameW * 0.5), 0, 0);
            const stileInner = makeMesh(`door_${tag}_stile_in`, makeRoundedBox(doorFrameW, doorH, doorThick, 0.005 * S, 1, 2.5), matWood);
            stileInner.position.set(-sgn * (doorW - doorFrameW * 0.5), 0, 0);
            const railTop = makeMesh(`door_${tag}_rail_top`, makeRoundedBox(doorW - doorFrameW * 1.6, doorFrameW, doorThick, 0.005 * S, 1, 2.5), matWood);
            railTop.position.set(cx, doorH * 0.5 - doorFrameW * 0.5, 0);
            const railBot = makeMesh(`door_${tag}_rail_bot`, makeRoundedBox(doorW - doorFrameW * 1.6, doorFrameW, doorThick, 0.005 * S, 1, 2.5), matWood);
            railBot.position.set(cx, -doorH * 0.5 + doorFrameW * 0.5, 0);
            const muntin = makeMesh(`door_${tag}_muntin`, makeRoundedBox(doorW - doorFrameW * 1.8, 0.016 * S, doorThick * 0.72, 0.003 * S, 1, 2.5), matWoodDark);
            muntin.position.set(cx, 0, 0);

            const pane = makeMesh(`door_${tag}_glass`, makeRoundedBox(doorW - doorFrameW * 1.8, doorH - doorFrameW * 1.8, 0.007 * S, 0.002 * S, 1, 2.5), matGlass, false);
            pane.position.set(cx, 0, 0);

            const knob = makeMesh(`door_${tag}_knob`, new THREE.SphereGeometry(0.014 * S, 10, 8), matBrass);
            knob.position.set(-sgn * (doorW - doorFrameW * 0.55), -0.02 * S, doorThick * 0.5 + 0.014 * S);

            for (const hy of [-doorH * 0.34, doorH * 0.34]) {
                const hingePin = makeMesh(`door_${tag}_hinge_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.014 * S, 0.048 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
                hingePin.position.set(0, hy, 0.010 * S);
                dOff.add(hingePin);
            }
            dOff.add(stileOuter, stileInner, railTop, railBot, muntin, pane, knob);
        }

        // Stepped Crown Cornice + Carved Crest Pediment + Brass Finials + Front Plaque
        const corniceLow = makeMesh('hutch_cornice_low', makeRoundedBox(L.hutchW + 0.044 * S, L.corniceH * 0.52, L.hutchD + 0.044 * S, 0.009 * S, 2, L.smooth), matWoodDark);
        corniceLow.position.set(0, L.hutchTopY + L.corniceH * 0.24, L.hutchCenterZ + 0.008 * S);
        const corniceTop = markNamedPart(makeMesh('hutch_cornice_top', bakeConvexEdgeHighlight(
            makeRoundedBox(L.hutchW + 0.090 * S, L.corniceH * 0.52, L.hutchD + 0.088 * S, 0.012 * S, 2, L.smooth)
        ), matWood));
        corniceTop.position.set(0, L.hutchTopY + L.corniceH * 0.74, L.hutchCenterZ + 0.012 * S);
        hutchGroup.add(corniceLow, corniceTop);

        const crestPts = [
            [-0.22 * S, 0], [-0.16 * S, 0.068 * S], [-0.07 * S, 0.105 * S],
            [0, 0.118 * S], [0.07 * S, 0.105 * S], [0.16 * S, 0.068 * S], [0.22 * S, 0]
        ];
        const crestMesh = markNamedPart(makeMesh('hutch_crest_pediment', makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, { cornerRadius: 0.012 * S }), matWood));
        crestMesh.position.set(0, L.hutchTopY + L.corniceH - 0.006 * S, hFrontZ - 0.004 * S);
        hutchGroup.add(crestMesh);

        // Front Apothecary Plaque cleanly mounted in front of the cornice frieze
        const plaqueFrame = markNamedPart(makeMesh('hutch_plaque_frame', makeRoundedBox(0.24 * S, 0.064 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass));
        mountOnBounds(plaqueFrame, corniceTop, '+z', 0.002 * S, [0, 0.048 * S, 0], hutchGroup);
        mountSurfaceDecal('hutch_plaque_decal', plaqueFrame, matPlaque, [0.22 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: hutchGroup
        });

        const finialGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.016 * S, 0.025 * S], [0.026 * S, 0.056 * S],
            [0.012 * S, 0.092 * S], [0.005 * S, 0.118 * S], [0, 0.125 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`hutch_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sgn * (L.hutchW * 0.5 + 0.012 * S), L.hutchTopY + L.corniceH - 0.005 * S, hFrontZ + 0.012 * S);
            hutchGroup.add(fin);
        }
        finialGeo.dispose();

        topStackY = L.hutchTopY + L.corniceH;
        slot1Pos = [0, shelfY2 + 0.013 * S, L.hutchCenterZ];
        slot2Pos = [0, L.counterTopY, L.hutchCenterZ];
        addAutoCollider(hutchGroup, { name: 'col_cabinet_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        // 4B. Low Apothecary Credenza Mode: Back Gallery Rail + Countertop Mortar, Vials & Brass Lantern
        const galleryBack = makeMesh('credenza_gallery_rail', makeRoundedBox(L.cabW - 0.04 * S, 0.085 * S, 0.026 * S, 0.008 * S, 2, L.smooth), matWood);
        galleryBack.position.set(0, L.counterTopY + 0.036 * S, -L.cabD * 0.5 + 0.024 * S);
        animGroup.add(galleryBack);

        const plaqueFrame = markNamedPart(makeMesh('credenza_plaque_frame', makeRoundedBox(0.24 * S, 0.064 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass));
        mountOnBounds(plaqueFrame, galleryBack, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('credenza_plaque_decal', plaqueFrame, matPlaque, [0.22 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const mortarGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.068 * S, 0.045 * S], [0.072 * S, 0.086 * S],
            [0.056 * S, 0.086 * S], [0.046 * S, 0.024 * S], [0, 0.024 * S]
        ], 12);
        const mortar = markNamedPart(makeMesh('credenza_mortar', mortarGeo, matIron));
        mortar.position.set(-L.cabW * 0.28, L.counterTopY, 0.03 * S);
        animGroup.add(mortar);
        mortarGeo.dispose();

        makeStrutBetween('credenza_pestle', [-L.cabW * 0.28, L.counterTopY + 0.03 * S, 0.03 * S], [-L.cabW * 0.24, L.counterTopY + 0.14 * S, 0.06 * S], [0.014 * S, 0.009 * S], matCork, { parent: animGroup, embed: 0.008 * S });

        const b1 = makeMesh('credenza_bottle_1', bottleTallGeo, matPotionA);
        b1.position.set(L.cabW * 0.26, L.counterTopY, -0.04 * S);
        const c1 = makeMesh('credenza_cork_1', corkGeo, matCork);
        c1.position.set(L.cabW * 0.26, L.counterTopY + 0.148 * S, -0.04 * S);
        const b2 = makeMesh('credenza_bottle_2', bottleRoundGeo, matPotionB);
        b2.position.set(L.cabW * 0.16, L.counterTopY, 0.05 * S);
        const c2 = makeMesh('credenza_cork_2', corkGeo, matCork);
        c2.position.set(L.cabW * 0.16, L.counterTopY + 0.110 * S, 0.05 * S);
        animGroup.add(b1, c1, b2, c2);

        // Countertop Brass Apothecary Lantern
        const lantX = L.cabW * 0.34, lantZ = 0.06 * S;
        const lantBase = makeMesh('credenza_lantern_base', makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, 2.4), matBrass);
        lantBase.position.set(lantX, L.counterTopY + 0.011 * S, lantZ);
        const lantCore = makeMesh('credenza_lantern_core', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
        lantCore.position.set(lantX, L.counterTopY + 0.068 * S, lantZ);
        const lantCap = makeMesh('credenza_lantern_cap', makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, 2.4), matBrass);
        lantCap.position.set(lantX, L.counterTopY + 0.125 * S, lantZ);
        animGroup.add(lantBase, lantCore, lantCap);
        topStackY = L.counterTopY;
    }

    bottleSmallGeo.dispose();
    bottleTallGeo.dispose();
    bottleRoundGeo.dispose();
    corkGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.counterTopY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerTopOff || animGroup, [0, -0.01 * S, -drawerBoxD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, slot2Pos, [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_cabinet_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}