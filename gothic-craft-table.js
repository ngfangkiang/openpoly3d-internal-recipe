// Asset: gothic_craft_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Gothic artisan craft table with sliding apothecary drawer, hinged reagent chest, bench vise & pointed-arch tool gallery.
// Rig: hinge_mechanism (drawer_main_pivot prismatic_slide, lid_pivot rigid_pivot, core_pivot energy_core) · 512px blueprint decal.

export const meta = {
    id: 'gothic_craft_table',
    name: 'Gothic Craft Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_chest', 'surface_placement'],
    sceneTags: ['gothic', 'craft_table', 'workbench', 'furniture', 'interior', 'alchemy', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ebony_iron', options: ['ebony_iron', 'mahogany_brass', 'cathedral_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.46, min: 1.20, max: 1.72, step: 0.13 },
        hasToolArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ebony Gothic Bench', values: { colorway: 'ebony_iron', accentColor: '', widthSpan: 1.46, hasToolArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Alchemist Table', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.20, hasToolArch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Workshop', values: { colorway: 'cathedral_slate', accentColor: '', widthSpan: 1.72, hasToolArch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Ritual Bench', values: { colorway: 'ebony_iron', accentColor: '#FF9E2C', widthSpan: 1.46, hasToolArch: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Mahogany Desk', values: { colorway: 'mahogany_brass', accentColor: '#00E5FF', widthSpan: 1.59, hasToolArch: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_alchemist_chair', 'gothic_tool_cabinet', 'gothic_iron_candelabra', 'gothic_apothecary_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ebony_iron', 'mahogany_brass', 'cathedral_slate'], 'ebony_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.72, 1.46);
    const hasToolArch = options.hasToolArch !== undefined ? Boolean(options.hasToolArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasToolArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ebony_iron: { wood: '#3E2F2A', woodDark: '#2A201D', iron: '#353B45', brass: '#C89B46', leather: '#5E2C30', stone: '#68707C', parchment: '#E8D9B8', glow: '#FF9E2C' },
        mahogany_brass: { wood: '#693424', woodDark: '#472117', iron: '#3E383B', brass: '#DDA84F', leather: '#2E473E', stone: '#757882', parchment: '#EFE2C4', glow: '#FFB84D' },
        cathedral_slate: { wood: '#464C58', woodDark: '#2E333C', iron: '#2A303A', brass: '#B6C2CF', leather: '#4B3654', stone: '#7C8594', parchment: '#DCE3EC', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ebony_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.78 * S,
        deskD: 0.78 * S,
        topThick: 0.062 * S,
        moldingH: 0.026 * S,
        apronH: 0.155 * S,
        legH: 0.718 * S,
        legInsetX: 0.095 * S,
        legInsetZ: 0.095 * S,
        shelfY: 0.20 * S,
        shelfThick: 0.036 * S,
        drawerW: Math.min(0.50, widthSpan * 0.34) * S,
        drawerH: 0.118 * S,
        drawerD: 0.56 * S,
        drawerStroke: 0.30 * S,
        chestW: 0.34 * S,
        chestH: 0.095 * S,
        chestD: 0.24 * S,
        chestLidH: 0.072 * S,
        archH: 0.66 * S,
        archPostW: 0.052 * S,
        archPostD: 0.052 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_table_leather', 'secondary_trim', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matStone = makeMat('mat_table_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matParchment = makeMat('mat_table_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.86, metalness: 0.01 });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBlueprint = makeCanvasDecal('decal_gothic_blueprint', (ctx, w, h) => {
        ctx.fillStyle = pal.parchment;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2A1E';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        const cx = w * 0.38, cy = h * 0.52, r = h * 0.30;
        ctx.strokeStyle = '#4A3324';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.2, cy + Math.sin(a) * r * 0.2);
            ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            ctx.stroke();
        }
        ctx.strokeStyle = '#7A3528';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.72, h * 0.76);
        ctx.lineTo(w * 0.72, h * 0.42);
        ctx.quadraticCurveTo(w * 0.72, h * 0.24, w * 0.81, h * 0.18);
        ctx.quadraticCurveTo(w * 0.90, h * 0.24, w * 0.90, h * 0.42);
        ctx.lineTo(w * 0.90, h * 0.76);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#3B2A1E';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARCANA SPEC IV', w * 0.50, 62, w - 80);
        ctx.font = '18px monospace';
        ctx.fillText('LANCET RATIO 1:1.618', w * 0.81, h * 0.86, w * 0.32);
    }, { width: 512, height: 384, roughness: 0.85, metalness: 0.02, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('decal_gothic_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B221B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8C574';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTIFICER BENCH', w * 0.5, h * 0.52, w - 48);
    }, { width: 384, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ebony_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_stone) matByName.mat_table_stone.color.set(p.stone);
        if (matByName.mat_table_parchment) matByName.mat_table_parchment.color.set(p.parchment);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.35);
            setNightEmissive(matByName.mat_table_glow, g, 1.65);
        }
    });

    // 1. Primary Tabletop Slab + Stepped Gothic Under-Molding + Forged Iron Corner Brackets
    const topMesh = markNamedPart(makeMesh('table_slab_top', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smooth)), matWood));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const underMold = makeMesh('table_under_molding', makeRoundedBox(L.deskW - 0.036 * S, L.moldingH, L.deskD - 0.036 * S, 0.009 * S, 2, L.smooth), matWoodDark);
    underMold.position.set(0, L.deskH - L.topThick - L.moldingH * 0.5 + 0.008 * S, 0);
    animGroup.add(underMold);

    const rRivet = 0.0075 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 6, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.deskW * 0.5 - 0.036 * S);
            const bz = sz * (L.deskD * 0.5 - 0.036 * S);
            const bracket = makeMesh(`table_corner_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.topThick + 0.014 * S, 0.088 * S, 0.008 * S, 2, 2.5)), matIron);
            bracket.position.set(bx, L.deskH - L.topThick * 0.5, bz);
            animGroup.add(bracket);
            const riv = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.deskW * 0.5 - 0.024 * S), L.deskH + 0.006 * S, sz * (L.deskD * 0.5 - 0.024 * S));
            animGroup.add(riv);
        }
    }

    // 2. Aprons (Front Frame, Side Recessed Panels, Rear Wainscoted Gothic Panel)
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 - 0.008 * S;
    const apronSpanX = L.deskW - L.legInsetX * 2;
    const apronSpanZ = L.deskD - L.legInsetZ * 2;

    const rearApron = markNamedPart(makeMesh('table_apron_rear', makeRecessedPanel(apronSpanX, L.apronH, 0.042 * S, 0.026 * S, 0.018 * S, 0.006 * S, { face: '-z' }), matWoodDark));
    rearApron.position.set(0, apronY, -L.deskD * 0.5 + L.legInsetZ);
    animGroup.add(rearApron);

    const rearRibPts = [[-0.08 * S, 0], [0.08 * S, 0], [0.08 * S, 0.055 * S], [0, 0.095 * S], [-0.08 * S, 0.055 * S]];
    const rearRibGeo = makeBeveledExtrude(rearRibPts, 0.014 * S, 0.004 * S, { cornerRadius: 0.004 * S });
    for (const ox of [-0.26, 0, 0.26]) {
        const rib = makeMesh(`table_rear_arch_rib_${ox < 0 ? 'r' : ox > 0 ? 'l' : 'c'}`, rearRibGeo, matIron);
        rib.position.set(ox * apronSpanX, apronY - L.apronH * 0.34, -L.deskD * 0.5 + L.legInsetZ - 0.024 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const rearRail = makeMesh('table_rear_iron_rail', makeRoundedBox(apronSpanX * 0.72, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5), matIron);
    rearRail.position.set(0, apronY - L.apronH * 0.5 - 0.032 * S, -L.deskD * 0.5 + L.legInsetZ - 0.016 * S);
    animGroup.add(rearRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.040 * S, L.apronH, apronSpanZ, 0.024 * S, 0.016 * S, 0.005 * S, { face: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sideApron.position.set(sgn * (L.deskW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(sideApron);
    }

    const frontApronRail = makeMesh('table_apron_front_rail', makeRoundedBox(apronSpanX, 0.028 * S, 0.038 * S, 0.006 * S, 1, 2.5), matWoodDark);
    frontApronRail.position.set(0, apronY + L.apronH * 0.5 - 0.014 * S, L.deskD * 0.5 - L.legInsetZ);
    const frontApronBot = makeMesh('table_apron_front_bot', makeRoundedBox(apronSpanX, 0.026 * S, 0.038 * S, 0.006 * S, 1, 2.5), matWoodDark);
    frontApronBot.position.set(0, apronY - L.apronH * 0.5 + 0.013 * S, L.deskD * 0.5 - L.legInsetZ);
    animGroup.add(frontApronRail, frontApronBot);

    const drawerX = -L.deskW * 0.16;
    const rightApronW = Math.max(0.18 * S, (L.deskW * 0.5 - L.legInsetX) - (drawerX + L.drawerW * 0.5 + 0.024 * S));
    const rightApronX = (L.deskW * 0.5 - L.legInsetX) - rightApronW * 0.5;
    const frontRightPanel = makeMesh('table_apron_front_right', makeRecessedPanel(rightApronW, L.apronH - 0.02 * S, 0.036 * S, 0.018 * S, 0.014 * S, 0.004 * S, { face: '+z' }), matWoodDark);
    frontRightPanel.position.set(rightApronX, apronY, L.deskD * 0.5 - L.legInsetZ);
    animGroup.add(frontRightPanel);

    const plaqueFrame = makeMesh('table_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.24 * S, rightApronW * 0.76), 0.068 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, frontRightPanel, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_front_plaque_text', plaqueFrame, matPlaqueDecal, [Math.min(0.21 * S, rightApronW * 0.68), 0.052 * S], { face: '+z', surfaceOffset: 0.0035 * S });

    // 3. Turned Gothic Column Legs, Ferrules, Stretchers & Lower Shelf
    const legProfile = [
        [0, 0], [0.042 * S, 0], [0.044 * S, 0.038 * S], [0.030 * S, 0.068 * S],
        [0.036 * S, 0.14 * S], [0.026 * S, 0.22 * S], [0.032 * S, 0.36 * S],
        [0.042 * S, 0.44 * S], [0.028 * S, 0.52 * S], [0.040 * S, L.legH - 0.05 * S],
        [0.044 * S, L.legH], [0, L.legH]
    ];
    const legGeo = makeLatheProfile(legProfile, 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.048 * S, 0.042 * S], [0.034 * S, 0.072 * S], [0, 0.072 * S]], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.deskW * 0.5 - L.legInsetX);
            const lz = sz * (L.deskD * 0.5 - L.legInsetZ);
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matIron);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        const sideX = sx * (L.deskW * 0.5 - L.legInsetX);
        makeStrutBetween(`table_side_stretcher_${sx > 0 ? 'l' : 'r'}`, [sideX, L.shelfY, -L.deskD * 0.5 + L.legInsetZ], [sideX, L.shelfY, L.deskD * 0.5 - L.legInsetZ], 0.022 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`table_arch_brace_f_${sx > 0 ? 'l' : 'r'}`, [sideX, L.shelfY + 0.04 * S, L.deskD * 0.5 - L.legInsetZ], [sideX - sx * 0.14 * S, apronY - L.apronH * 0.45, L.deskD * 0.5 - L.legInsetZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`table_arch_brace_b_${sx > 0 ? 'l' : 'r'}`, [sideX, L.shelfY + 0.04 * S, -L.deskD * 0.5 + L.legInsetZ], [sideX - sx * 0.14 * S, apronY - L.apronH * 0.45, -L.deskD * 0.5 + L.legInsetZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const lowerShelf = markNamedPart(makeMesh('table_lower_shelf', makeRecessedPanel(apronSpanX - 0.02 * S, L.shelfThick, apronSpanZ * 0.72, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }), matWood));
    lowerShelf.position.set(0, L.shelfY, -0.02 * S);
    animGroup.add(lowerShelf);

    const tome1 = makeMesh('shelf_grimoire_bot', makeRoundedBox(0.24 * S, 0.042 * S, 0.18 * S, 0.006 * S, 1, 2.4), matLeather);
    tome1.position.set(-apronSpanX * 0.24, L.shelfY + L.shelfThick * 0.5 + 0.012 * S, -0.01 * S);
    tome1.rotation.y = (rand() - 0.5) * 0.12;
    const tome2 = makeMesh('shelf_grimoire_top', makeRoundedBox(0.21 * S, 0.036 * S, 0.16 * S, 0.005 * S, 1, 2.4), matWoodDark);
    tome2.position.set(-apronSpanX * 0.23, L.shelfY + L.shelfThick * 0.5 + 0.050 * S, -0.02 * S);
    tome2.rotation.y = 0.18;
    const mortarGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.072 * S, 0.068 * S], [0.064 * S, 0.092 * S], [0.050 * S, 0.092 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const mortar = makeMesh('shelf_stone_mortar', mortarGeo, matStone);
    mortar.position.set(apronSpanX * 0.24, L.shelfY + L.shelfThick * 0.5 - 0.004 * S, 0.02 * S);
    mortarGeo.dispose();
    animGroup.add(tome1, tome2, mortar);

    // 4. Sliding Main Craft Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, apronY, L.deskD * 0.5 - L.legInsetZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerEscutcheon = makeMesh('table_drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matIron);
    drawerEscutcheon.position.set(0, 0, 0.025 * S);
    const rPull = 0.022 * S;
    const drawerPull = makeMesh('table_drawer_ring_pull', new THREE.TorusGeometry(rPull, 0.0055 * S, 6, 12), matBrass);
    drawerPull.position.set(0, -0.012 * S, 0.036 * S);
    drawerPull.rotation.x = 0.35;
    const scrollTube = makeMesh('drawer_parchment_scroll', makeTaperedTube([[-0.12 * S, -0.025 * S, -0.18 * S], [0.10 * S, -0.025 * S, -0.14 * S]], 0.018 * S, 8, 8), matParchment);
    drawerOff.add(drawerBox, drawerFront, drawerEscutcheon, drawerPull, scrollTube);

    // 5. Tabletop Leather Mat + Blueprint Parchment + Forged Iron Bench Vise
    const matDeskPad = makeMesh('table_leather_mat', makeRoundedBox(L.deskW * 0.44, 0.008 * S, L.deskD * 0.54, 0.004 * S, 1, 2.5), matLeather);
    matDeskPad.position.set(-L.deskW * 0.14, L.deskH + 0.004 * S, 0.06 * S);
    animGroup.add(matDeskPad);

    const blueprintSheet = makeMesh('table_blueprint_sheet', makeRoundedBox(L.deskW * 0.36, 0.004 * S, L.deskD * 0.40, 0.002 * S, 1, 2.6), matParchment);
    blueprintSheet.position.set(-L.deskW * 0.14, L.deskH + 0.010 * S, 0.06 * S);
    blueprintSheet.rotation.y = -0.04;
    animGroup.add(blueprintSheet);
    mountSurfaceDecal('table_blueprint_art', blueprintSheet, matBlueprint, [L.deskW * 0.34, L.deskD * 0.38], { face: '+y', surfaceOffset: 0.003 * S });

    const viseX = -L.deskW * 0.37;
    const viseZ = L.deskD * 0.5;
    const viseFixedJaw = markNamedPart(makeMesh('table_vise_jaw_fixed', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.092 * S, 0.038 * S, 0.008 * S, 2, 2.5)), matIron));
    viseFixedJaw.position.set(viseX, L.deskH - 0.028 * S, viseZ + 0.012 * S);
    const viseMoveJaw = makeMesh('table_vise_jaw_move', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.088 * S, 0.032 * S, 0.008 * S, 2, 2.5)), matIron);
    viseMoveJaw.position.set(viseX, L.deskH - 0.028 * S, viseZ + 0.068 * S);
    const rViseScrew = 0.014 * S;
    const viseScrewGeo = makeLatheProfile([[0, 0], [rViseScrew, 0], [rViseScrew, 0.10 * S], [rViseScrew * 1.45, 0.115 * S], [rViseScrew * 1.45, 0.135 * S], [0, 0.135 * S]], 10);
    const viseScrew = makeMesh('table_vise_leadscrew', viseScrewGeo, matBrass);
    viseScrew.rotation.x = Math.PI * 0.5;
    viseScrew.position.set(viseX, L.deskH - 0.030 * S, viseZ - 0.010 * S);
    viseScrewGeo.dispose();
    const viseHandle = makeMesh('table_vise_tbar', makeTaperedTube([[-0.085 * S, 0, 0], [0.085 * S, 0, 0]], 0.007 * S, 6, 8), matBrass);
    viseHandle.position.set(viseX, L.deskH - 0.030 * S, viseZ + 0.112 * S);
    viseHandle.rotation.z = 0.28;
    animGroup.add(viseFixedJaw, viseMoveJaw, viseScrew, viseHandle);

    // 6. Hinged Gothic Reagent Chest on Tabletop Right (hinge_mechanism, clears rear arch)
    const chestX = L.deskW * 0.28;
    const chestZ = -0.02 * S;
    const chestBase = markNamedPart(makeMesh('table_reagent_chest_base', makeRecessedPanel(L.chestW, L.chestH, L.chestD, 0.020 * S, L.chestH * 0.78, 0.006 * S, { upAxis: '+y' }), matWoodDark));
    chestBase.position.set(chestX, L.deskH + L.chestH * 0.5 - 0.004 * S, chestZ);
    animGroup.add(chestBase);

    const rVial = 0.022 * S;
    const vialGeo = makeLatheProfile([[0, 0], [rVial, 0], [rVial * 1.12, 0.026 * S], [rVial * 0.42, 0.048 * S], [rVial * 0.52, 0.062 * S], [0, 0.062 * S]], 10);
    const vialGlass = makeMesh('chest_reagent_vial', vialGeo, matGlass);
    vialGlass.position.set(chestX - 0.045 * S, L.deskH + 0.018 * S, chestZ);
    const vialCore = makeMesh('chest_reagent_liquid', new THREE.SphereGeometry(rVial * 0.75, 8, 6), matGlow, false);
    vialCore.position.set(chestX - 0.045 * S, L.deskH + 0.038 * S, chestZ);
    vialGeo.dispose();
    animGroup.add(vialGlass, vialCore);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [chestX, L.deskH + L.chestH - 0.004 * S, chestZ - L.chestD * 0.5], {
        role: 'chest_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.38), 0, 0] });
    const lidProfile = [
        [0, 0], [L.chestD, 0], [L.chestD, L.chestLidH * 0.45],
        [L.chestD * 0.78, L.chestLidH * 0.85], [L.chestD * 0.5, L.chestLidH],
        [L.chestD * 0.22, L.chestLidH * 0.85], [0, L.chestLidH * 0.45]
    ];
    const lidGeo = makeBeveledExtrude(lidProfile, L.chestW, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S });
    const lidMesh = markNamedPart(makeMesh('table_reagent_chest_lid', bakeConvexEdgeHighlight(lidGeo), matWoodDark));
    lidOff.add(lidMesh);

    const strapGeo = makeBeveledExtrude(lidProfile, 0.026 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S });
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`chest_lid_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx * L.chestW * 0.34, 0.003 * S, 0);
        strap.scale.set(1, 1.04, 1.02);
        lidOff.add(strap);
    }
    strapGeo.dispose();
    const chestHasp = makeMesh('chest_lid_hasp', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
    chestHasp.position.set(0, 0.006 * S, L.chestD + 0.005 * S);
    lidOff.add(chestHasp);

    // 7. Gothic Pointed-Arch Tool Gallery + Hanging Lantern (hasToolArch) OR Compact Rune Candle-Lamp
    const coreHostPos = hasToolArch
        ? [-L.deskW * 0.35, L.deskH + L.archH * 0.56, -L.deskD * 0.30]
        : [-L.deskW * 0.36, L.deskH + 0.14 * S, -L.deskD * 0.26];

    if (hasToolArch) {
        const archZ = -L.deskD * 0.42;
        const postX = L.deskW * 0.43;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`table_arch_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.archPostW, L.archH, L.archPostD, 0.009 * S, 2, 2.5)), matWoodDark));
            post.position.set(sgn * postX, L.deskH + L.archH * 0.5 - 0.012 * S, archZ);
            const cap = makeMesh(`table_arch_finial_${tag}`, makeLatheProfile([[0, 0], [0.034 * S, 0], [0.036 * S, 0.024 * S], [0.018 * S, 0.075 * S], [0.006 * S, 0.135 * S], [0, 0.145 * S]], 8), matIron);
            cap.position.set(sgn * postX, L.deskH + L.archH - 0.016 * S, archZ);
            animGroup.add(post, cap);
        }

        const headerHalfW = postX + L.archPostW * 0.5;
        const headerPts = [
            [-headerHalfW, 0], [headerHalfW, 0],
            [headerHalfW, 0.12 * S], [headerHalfW * 0.48, 0.20 * S],
            [0, 0.28 * S], [-headerHalfW * 0.48, 0.20 * S], [-headerHalfW, 0.12 * S]
        ];
        const lancetHole = [
            [-0.14 * S, 0.035 * S], [0.14 * S, 0.035 * S],
            [0.14 * S, 0.11 * S], [0, 0.21 * S], [-0.14 * S, 0.11 * S]
        ];
        const archHeader = markNamedPart(makeMesh('table_gothic_arch_header', bakeConvexEdgeHighlight(makeBeveledExtrude(headerPts, 0.044 * S, 0.007 * S, { holes: [lancetHole], cornerRadius: 0.006 * S })), matWoodDark));
        archHeader.position.set(0, L.deskH + L.archH - 0.14 * S, archZ);
        animGroup.add(archHeader);

        const topSpire = makeMesh('table_arch_center_spire', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.04 * S], [0.009 * S, 0.13 * S], [0, 0.16 * S]], 8), matBrass);
        topSpire.position.set(0, L.deskH + L.archH + 0.13 * S, archZ);
        animGroup.add(topSpire);

        const toolBar = makeMesh('table_tool_rail', makeRoundedBox(postX * 2 - 0.02 * S, 0.034 * S, 0.030 * S, 0.007 * S, 1, 2.5), matIron);
        toolBar.position.set(0, L.deskH + L.archH * 0.48, archZ + 0.024 * S);
        animGroup.add(toolBar);

        const malletHandle = makeMesh('tool_mallet_handle', makeTaperedTube([[0, 0, 0], [0, -0.20 * S, 0]], 0.011 * S, 6, 8), matWood);
        malletHandle.position.set(0.06 * S, L.deskH + L.archH * 0.48, archZ + 0.046 * S);
        const malletHead = makeMesh('tool_mallet_head', makeRoundedBox(0.105 * S, 0.052 * S, 0.046 * S, 0.009 * S, 2, 2.4), matIron);
        malletHead.position.set(0.06 * S, L.deskH + L.archH * 0.48 - 0.18 * S, archZ + 0.046 * S);
        const chiselHandle = makeMesh('tool_chisel_handle', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.09 * S], [0.010 * S, 0.11 * S], [0, 0.11 * S]], 8), matWood);
        chiselHandle.position.set(0.24 * S, L.deskH + L.archH * 0.48 - 0.10 * S, archZ + 0.046 * S);
        const chiselBlade = makeMesh('tool_chisel_blade', makeRoundedBox(0.018 * S, 0.11 * S, 0.006 * S, 0.002 * S, 1, 2.5), matBrass);
        chiselBlade.position.set(0.24 * S, L.deskH + L.archH * 0.48 - 0.15 * S, archZ + 0.046 * S);
        animGroup.add(malletHandle, malletHead, chiselHandle, chiselBlade);

        // Asymmetric Wrought-Iron Hanging Lantern on Left Upright
        const lanX = coreHostPos[0], lanY = coreHostPos[1], lanZ = coreHostPos[2];
        makeStrutBetween('lantern_crane_arm', [-postX, L.deskH + L.archH * 0.84, archZ], [lanX, lanY + 0.145 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('lantern_crane_brace', [-postX, L.deskH + L.archH * 0.66, archZ], [lanX + 0.01 * S, lanY + 0.135 * S, lanZ - 0.02 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });

        const lanRoof = makeMesh('lantern_roof_cap', makeLatheProfile([[0, 0], [0.078 * S, 0], [0.056 * S, 0.036 * S], [0.022 * S, 0.072 * S], [0, 0.088 * S]], 8), matIron);
        lanRoof.position.set(lanX, lanY + 0.068 * S, lanZ);
        const lanBase = makeMesh('lantern_base_cup', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.062 * S, 0.024 * S], [0.068 * S, 0.042 * S], [0, 0.042 * S]], 8), matIron);
        lanBase.position.set(lanX, lanY - 0.088 * S, lanZ);
        const lanGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.096 * S, 0.118 * S, 0.096 * S, 0.010 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(lanX, lanY + 0.008 * S, lanZ);
        animGroup.add(lanRoof, lanBase, lanGlass);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [lanX + sx * 0.048 * S, lanY - 0.052 * S, lanZ + sz * 0.048 * S], [lanX + sx * 0.052 * S, lanY + 0.072 * S, lanZ + sz * 0.052 * S], 0.006 * S, matIron, { parent: animGroup });
            }
        }
    } else {
        const candBase = makeMesh('table_candle_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.058 * S, 0.022 * S], [0.020 * S, 0.055 * S], [0.036 * S, 0.088 * S], [0, 0.088 * S]], 10), matBrass);
        candBase.position.set(coreHostPos[0], L.deskH - 0.004 * S, coreHostPos[2]);
        const candGlass = makeMesh('table_candle_shade', makeLatheProfile([[0.042 * S, 0], [0.046 * S, 0.095 * S], [0.040 * S, 0.115 * S], [0.034 * S, 0.115 * S], [0.038 * S, 0]], 12), matGlass, false);
        candGlass.position.set(coreHostPos[0], L.deskH + 0.082 * S, coreHostPos[2]);
        animGroup.add(candBase, candGlass);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, coreHostPos, {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    const rFlame = 0.026 * S;
    const coreFlame = makeMesh('lantern_flame_core', makeLatheProfile([[0, -0.024 * S], [rFlame, -0.004 * S], [rFlame * 0.72, 0.026 * S], [0, 0.048 * S]], 8), matGlow, false);
    corePivot.add(coreFlame);

    rivetGeo.dispose();

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('top_stack', lidOff, [0, L.chestLidH, L.chestD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, L.shelfY + L.shelfThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_gothic_craft_table', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}