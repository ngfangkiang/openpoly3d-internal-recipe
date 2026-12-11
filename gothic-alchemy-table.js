// Asset: gothic_alchemy_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Style: vinyl_chibi (arcane_dungeon_trap)
// Articulation: sliding apothecary drawer (prismatic_slide) + outward-swinging gothic cabinet door (rigid_pivot)

export const meta = {
    id: 'gothic_alchemy_table',
    name: 'Gothic Alchemy Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'alchemy_crafting', 'surface_placement'],
    sceneTags: ['gothic', 'alchemy', 'table', 'desk', 'furniture', 'arcane', 'dungeon', 'potion', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_oak', options: ['obsidian_oak', 'cathedral_mahogany', 'alchemist_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        hasAlembicRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Oak Alembic', values: { colorway: 'obsidian_oak', accentColor: '', widthSpan: 1.45, hasAlembicRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ash Workbench', values: { colorway: 'alchemist_ash', accentColor: '', widthSpan: 1.20, hasAlembicRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cathedral Lab', values: { colorway: 'cathedral_mahogany', accentColor: '', widthSpan: 1.70, hasAlembicRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Transmutation', values: { colorway: 'obsidian_oak', accentColor: '#00E5FF', widthSpan: 1.45, hasAlembicRack: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Open Bench', values: { colorway: 'cathedral_mahogany', accentColor: '#FF3B6B', widthSpan: 1.55, hasAlembicRack: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_potion_cabinet', 'arcane_grimoire_lectern', 'alchemist_cauldron_stand', 'gothic_candelabra_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_oak', 'cathedral_mahogany', 'alchemist_ash'], 'obsidian_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const hasAlembicRack = options.hasAlembicRack !== undefined ? Boolean(options.hasAlembicRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasAlembicRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_oak: {
            wood: '#3E2E26', woodTrim: '#5A4134', iron: '#343942', brass: '#C89B42',
            slate: '#3F444E', leather: '#5E2331', parchment: '#E8DCC2', glow: '#38E89A'
        },
        cathedral_mahogany: {
            wood: '#5A2922', woodTrim: '#7D3E32', iron: '#2F323A', brass: '#D8A94B',
            slate: '#474B54', leather: '#33284A', parchment: '#EFE3C8', glow: '#FF3B6B'
        },
        alchemist_ash: {
            wood: '#6A5B4D', woodTrim: '#8A7866', iron: '#3B424C', brass: '#CFA45A',
            slate: '#4E5560', leather: '#2D4B43', parchment: '#EDE4D0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.78 * S,
        deskD: 0.76 * S,
        topThick: 0.062 * S,
        apronH: 0.145 * S,
        legH: 0.718 * S,
        pedW: 0.44 * S,
        pedD: 0.64 * S,
        pedFootH: 0.065 * S,
        drawerW: Math.max(0.42 * S, (widthSpan - 0.74) * S),
        drawerH: 0.118 * S,
        drawerD: 0.56 * S,
        drawerStroke: 0.30 * S,
        doorMaxDeg: 102,
        hutchH: 0.62 * S,
        hutchD: 0.21 * S,
        hasAlembicRack
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_gothic_oak', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matWoodTrim = makeMat('mat_gothic_trim', 'secondary_trim', { color: pal.woodTrim, roughness: 0.68, metalness: 0.04, microKind: 'wood' });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_alembic_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matSlate = makeMat('mat_alchemy_slate', 'stone_mineral', { color: pal.slate, roughness: 0.88, metalness: 0.02 });
    const matLeather = makeMat('mat_grimoire_leather', 'cloth_accent', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matParchment = makeMat('mat_vellum_parchment', 'primary_surface', { color: pal.parchment, roughness: 0.84, metalness: 0.0 });
    const matGlass = makeMat('mat_alchemy_glass', 'glass_clear', {
        color: '#CFEBF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matPotion = makeMat('mat_potion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
        color: '#FFB84D', roughness: 0.14, metalness: 0.0,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65
    });

    const matSigilDecal = makeCanvasDecal('mat_transmutation_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, rOuter, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, rOuter * 0.46, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 2; k++) {
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
                const a = (i * 2 * Math.PI) / 3 - Math.PI * 0.5 + k * Math.PI;
                const px = cx + Math.cos(a) * rOuter * 0.82;
                const py = cy + Math.sin(a) * rOuter * 0.82;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath(); ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 12; i++) {
            const a = (i * Math.PI * 2) / 12;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rOuter * 0.92, cy + Math.sin(a) * rOuter * 0.92, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.28, metalness: 0.1,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGrimoireDecal = makeCanvasDecal('mat_grimoire_pages', (ctx, w, h) => {
        ctx.fillStyle = '#EFE3C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3122';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath(); ctx.moveTo(w * 0.5, 10); ctx.lineTo(w * 0.5, h - 10); ctx.stroke();
        ctx.strokeStyle = '#7A2E3A';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w * 0.26, h * 0.42, w * 0.14, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.28); ctx.lineTo(w * 0.38, h * 0.52); ctx.lineTo(w * 0.14, h * 0.52);
        ctx.closePath(); ctx.stroke();
        ctx.fillStyle = '#3B281E';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(w * 0.56, h * (0.20 + i * 0.10), w * (0.30 - (i % 2) * 0.05), 5);
        }
        ctx.font = 'bold 16px serif';
        ctx.fillText('ALCHEMIA', w * 0.56, h * 0.15, w * 0.34);
    }, { size: 256, transparent: false, roughness: 0.84, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_oak) matByName.mat_gothic_oak.color.set(p.wood);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.woodTrim);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_alembic_brass) matByName.mat_alembic_brass.color.set(p.brass);
        if (matByName.mat_alchemy_slate) matByName.mat_alchemy_slate.color.set(p.slate);
        if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
        if (matByName.mat_potion_glow) {
            matByName.mat_potion_glow.color.set(g);
            setDayEmissive(matByName.mat_potion_glow, g, 0.35);
            setNightEmissive(matByName.mat_potion_glow, g, 1.55);
        }
        if (matByName.mat_transmutation_sigil) {
            setDayEmissive(matByName.mat_transmutation_sigil, g, 0.22);
            setNightEmissive(matByName.mat_transmutation_sigil, g, 1.25);
        }
    });

    // 1. Primary Tabletop + Gothic Molded Rim + Recessed Slate Work Slab
    const topMesh = markNamedPart(makeMesh('table_oak_top', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, smoothVal)), matWood));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const underCrown = makeMesh('table_under_molding', makeRoundedBox(L.deskW - 0.05 * S, 0.026 * S, L.deskD - 0.05 * S, 0.008 * S, 2, smoothVal), matWoodTrim);
    underCrown.position.set(0, L.deskH - L.topThick - 0.008 * S, 0);
    animGroup.add(underCrown);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cornerPlate = makeMesh(`iron_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.topThick + 0.012 * S, 0.085 * S, 0.009 * S, 2, 2.5)), matIron);
            cornerPlate.position.set(sx * (L.deskW * 0.5 - 0.036 * S), L.deskH - L.topThick * 0.5, sz * (L.deskD * 0.5 - 0.036 * S));
            animGroup.add(cornerPlate);
        }
    }

    const slateW = L.deskW * 0.42;
    const slateD = L.deskD * 0.58;
    const slateX = L.deskW * 0.14;
    const slateZ = 0.04 * S;
    const slateSlab = markNamedPart(makeMesh('alchemy_slate_slab', makeRoundedBox(slateW, 0.016 * S, slateD, 0.006 * S, 2, 2.5), matSlate));
    slateSlab.position.set(slateX, L.deskH + 0.008 * S, slateZ);
    animGroup.add(slateSlab);

    const sigilSize = Math.min(slateW, slateD) * 0.80;
    mountSurfaceDecal('transmutation_sigil_decal', slateSlab, matSigilDecal, [sigilSize, sigilSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // 2. Under-Structure: Left Gothic Baluster Legs + Right Apothecary Pedestal + Rear Wainscoting
    const apronY = L.deskH - L.topThick - L.apronH * 0.5;
    const pedX = L.deskW * 0.5 - L.pedW * 0.5 - 0.06 * S;
    const pedBodyH = L.legH - L.pedFootH;
    const pedBodyY = L.pedFootH + pedBodyH * 0.5;

    const pedBody = markNamedPart(makeMesh('cabinet_pedestal_body', makeRecessedPanel(L.pedW, pedBodyH, L.pedD, 0.036 * S, L.pedD * 0.82, 0.008 * S, { face: '+z' }), matWood));
    pedBody.position.set(pedX, pedBodyY, 0);
    animGroup.add(pedBody);

    const pedPlinth = makeMesh('cabinet_pedestal_plinth', makeRoundedBox(L.pedW + 0.03 * S, 0.038 * S, L.pedD + 0.03 * S, 0.010 * S, 2, smoothVal), matWoodTrim);
    pedPlinth.position.set(pedX, L.pedFootH + 0.014 * S, 0);
    animGroup.add(pedPlinth);

    const bunFootGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.040 * S, L.pedFootH * 0.48], [0.032 * S, L.pedFootH], [0, L.pedFootH]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bunFootGeo, matIron);
            foot.position.set(pedX + sx * (L.pedW * 0.5 - 0.055 * S), 0, sz * (L.pedD * 0.5 - 0.055 * S));
            animGroup.add(foot);
        }
    }
    bunFootGeo.dispose();

    const pedShelf = makeMesh('cabinet_inner_shelf', makeRoundedBox(L.pedW - 0.08 * S, 0.022 * S, L.pedD - 0.14 * S, 0.005 * S, 1, 2.5), matWoodTrim);
    pedShelf.position.set(pedX, L.pedFootH + pedBodyH * 0.48, -0.02 * S);
    animGroup.add(pedShelf);

    const pedBackMold = makeMesh('cabinet_rear_panel', makeRecessedPanel(L.pedW - 0.05 * S, pedBodyH - 0.08 * S, 0.026 * S, 0.028 * S, 0.012 * S, 0.006 * S, { face: '-z' }), matWoodTrim);
    pedBackMold.position.set(pedX, pedBodyY, -L.pedD * 0.5 - 0.006 * S);
    animGroup.add(pedBackMold);

    // Interior cabinet tonic bottles (visible when door opens)
    const innerBottleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.05 * S], [0.034 * S, 0.10 * S],
        [0.014 * S, 0.13 * S], [0.016 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const bx = pedX + (i === 0 ? -0.075 * S : 0.065 * S);
        const by = L.pedFootH + pedBodyH * 0.48 + 0.011 * S;
        const bottle = makeMesh(`cabinet_tonic_bottle_${i + 1}`, innerBottleGeo, i === 0 ? matPotion : matGlass);
        bottle.position.set(bx, by, -0.04 * S);
        bottle.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(bottle);
    }
    innerBottleGeo.dispose();

    // Left turned gothic baluster legs + stretcher + lower shelf (zero orphaned legs)
    const leftLegX = -L.deskW * 0.5 + 0.095 * S;
    const legZSpan = L.deskD * 0.5 - 0.095 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.042 * S, 0.045 * S], [0.026 * S, 0.11 * S],
        [0.040 * S, 0.24 * S], [0.030 * S, 0.42 * S], [0.044 * S, 0.56 * S],
        [0.038 * S, L.legH], [0, L.legH]
    ], 12);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'l_f' : 'l_b';
        const leg = markNamedPart(makeMesh(`gothic_leg_${tag}`, legGeo, matWood));
        leg.position.set(leftLegX, 0, sz * legZSpan);
        animGroup.add(leg);
    }
    legGeo.dispose();

    makeStrutBetween('stretcher_left_side', [leftLegX, 0.18 * S, -legZSpan], [leftLegX, 0.18 * S, legZSpan], 0.020 * S, matWoodTrim, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('stretcher_rear_cross', [leftLegX, 0.18 * S, -legZSpan], [pedX - L.pedW * 0.5 + 0.02 * S, 0.18 * S, -legZSpan], 0.020 * S, matIron, { parent: animGroup, embed: 0.020 * S });
    makeStrutBetween('rear_diag_brace', [leftLegX, 0.18 * S, -legZSpan], [pedX - L.pedW * 0.5 + 0.02 * S, apronY - 0.02 * S, -legZSpan], 0.013 * S, matIron, { parent: animGroup, embed: 0.018 * S });

    const leftApron = makeMesh('table_apron_left', makeRoundedBox(0.038 * S, L.apronH, L.deskD - 0.16 * S, 0.008 * S, 2, smoothVal), matWood);
    leftApron.position.set(leftLegX, apronY, 0);
    animGroup.add(leftApron);

    const kneeSpanW = (pedX - L.pedW * 0.5) - leftLegX;
    const kneeCenterX = leftLegX + kneeSpanW * 0.5;
    const rearApron = markNamedPart(makeMesh('table_rear_wainscot', makeRecessedPanel(kneeSpanW + 0.04 * S, L.apronH + 0.06 * S, 0.036 * S, 0.026 * S, 0.016 * S, 0.006 * S, { face: '-z' }), matWood));
    rearApron.position.set(kneeCenterX, apronY - 0.03 * S, -legZSpan);
    animGroup.add(rearApron);

    // 3. Articulated Joint A: Sliding Front Apothecary Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [kneeCenterX, apronY, L.deskD * 0.5 - 0.065 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('alchemy_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('alchemy_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, smoothVal)), matWoodTrim);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerEscutcheon = makeMesh('drawer_brass_plate', makeRoundedBox(0.11 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.5), matBrass);
    drawerEscutcheon.position.set(0, 0, 0.026 * S);
    const drawerRing = makeMesh('drawer_brass_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14), matBrass);
    drawerRing.position.set(0, -0.012 * S, 0.034 * S);
    drawerRing.rotation.x = 0.25;
    drawerOff.add(drawerBox, drawerFront, drawerEscutcheon, drawerRing);

    const scrollGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.22 * S], [0, 0.22 * S]], 10);
    for (let i = 0; i < 2; i++) {
        const scroll = makeMesh(`drawer_scroll_${i + 1}`, scrollGeo, matParchment);
        scroll.rotation.z = Math.PI * 0.5;
        scroll.rotation.y = (i === 0 ? 0.08 : -0.10);
        scroll.position.set(0.10 * S, -0.020 * S, -0.18 * S - i * 0.065 * S);
        drawerOff.add(scroll);
    }
    scrollGeo.dispose();

    // 4. Articulated Joint B: Outward-Swinging Gothic Cabinet Door (rigid_pivot)
    const doorW = L.pedW - 0.024 * S;
    const doorH = pedBodyH - 0.048 * S;
    const doorHingeX = pedX + L.pedW * 0.5 - 0.014 * S;
    const doorHingeZ = L.pedD * 0.5 + 0.010 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, pedBodyY, doorHingeZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, L.doorMaxDeg] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_r_open_offset', {
        rot: [0, (openAmount * L.doorMaxDeg * Math.PI) / 180, 0]
    });
    const doorPanel = markNamedPart(makeMesh('cabinet_door_panel', makeRecessedPanel(doorW, doorH, 0.026 * S, 0.038 * S, 0.012 * S, 0.006 * S, { face: '+z' }), matWoodTrim));
    doorPanel.position.set(-doorW * 0.5, 0, 0);
    doorOff.add(doorPanel);

    const gothicArchPts = [
        [-doorW * 0.30, -doorH * 0.30], [doorW * 0.30, -doorH * 0.30],
        [doorW * 0.30, doorH * 0.10], [doorW * 0.16, doorH * 0.28],
        [0, doorH * 0.36], [-doorW * 0.16, doorH * 0.28], [-doorW * 0.30, doorH * 0.10]
    ];
    const doorArchInlay = makeMesh('cabinet_door_arch', makeBeveledExtrude(gothicArchPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S }), matIron);
    doorArchInlay.position.set(-doorW * 0.5, 0, 0.014 * S);
    doorOff.add(doorArchInlay);

    for (const sy of [-1, 1]) {
        const strap = makeMesh(`door_hinge_strap_${sy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
        strap.position.set(-0.055 * S, sy * (doorH * 0.32), 0.015 * S);
        doorOff.add(strap);
    }
    const doorHandle = makeMesh('cabinet_door_handle', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.014 * S, 0.020 * S], [0.020 * S, 0.030 * S], [0, 0.036 * S]], 10), matBrass);
    doorHandle.rotation.x = Math.PI * 0.5;
    doorHandle.position.set(-doorW + 0.045 * S, 0.04 * S, 0.012 * S);
    doorOff.add(doorHandle);

    // 5. Tabletop Alchemy Storytelling Props (Left: Grimoire + Candle + Mortar | Right: Burner + Boiling Flask + Vials)
    const grimoireGrp = makeGroup('grimoire_assembly');
    grimoireGrp.position.set(-L.deskW * 0.28, L.deskH, 0.06 * S);
    grimoireGrp.rotation.y = 0.22;
    animGroup.add(grimoireGrp);

    const bookCover = markNamedPart(makeMesh('grimoire_cover', makeRoundedBox(0.32 * S, 0.022 * S, 0.24 * S, 0.006 * S, 2, 2.5), matLeather));
    bookCover.position.set(0, 0.011 * S, 0);
    const bookPages = makeMesh('grimoire_pages', makeRoundedBox(0.29 * S, 0.028 * S, 0.215 * S, 0.005 * S, 2, 2.5), matParchment);
    bookPages.position.set(0, 0.028 * S, 0);
    grimoireGrp.add(bookCover, bookPages);
    mountSurfaceDecal('grimoire_text_decal', bookPages, matGrimoireDecal, [0.26 * S, 0.19 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Brass Candlestick & Glowing Taper Candle
    const candleX = -L.deskW * 0.41;
    const candleZ = -0.14 * S;
    const holderGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.050 * S, 0.018 * S], [0.016 * S, 0.045 * S],
        [0.014 * S, 0.13 * S], [0.034 * S, 0.155 * S], [0.026 * S, 0.175 * S], [0, 0.175 * S]
    ], 12);
    const candleHolder = markNamedPart(makeMesh('brass_candlestick', holderGeo, matBrass));
    candleHolder.position.set(candleX, L.deskH, candleZ);
    const waxGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.11 * S], [0.013 * S, 0.125 * S], [0, 0.125 * S]], 10);
    const candleWax = makeMesh('taper_candle_wax', waxGeo, matParchment);
    candleWax.position.set(candleX, L.deskH + 0.165 * S, candleZ);
    const flameGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.014 * S], [0.007 * S, 0.036 * S], [0, 0.048 * S]], 8);
    const candleFlame = makeMesh('taper_candle_flame', flameGeo, matFlame, false);
    candleFlame.position.set(candleX, L.deskH + 0.285 * S, candleZ);
    animGroup.add(candleHolder, candleWax, candleFlame);
    holderGeo.dispose(); waxGeo.dispose(); flameGeo.dispose();

    // Stone Mortar & Pestle
    const mortarX = -L.deskW * 0.11;
    const mortarZ = 0.21 * S;
    const mortarGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.062 * S, 0.042 * S], [0.068 * S, 0.088 * S],
        [0.056 * S, 0.088 * S], [0.042 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const mortar = makeMesh('stone_mortar', mortarGeo, matSlate);
    mortar.position.set(mortarX, L.deskH, mortarZ);
    const pestleGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.08 * S], [0.018 * S, 0.14 * S], [0, 0.148 * S]], 10);
    const pestle = makeMesh('stone_pestle', pestleGeo, matSlate);
    pestle.position.set(mortarX + 0.012 * S, L.deskH + 0.024 * S, mortarZ);
    pestle.rotation.z = -0.45;
    animGroup.add(mortar, pestle);
    mortarGeo.dispose(); pestleGeo.dispose();

    // Forged-Iron Tripod Spirit Burner + Glowing Boiling Flask on Slate Slab
    const burnerX = slateX + 0.02 * S;
    const burnerZ = slateZ - 0.02 * S;
    const burnerBaseY = L.deskH + 0.014 * S;
    const burnerRing = makeMesh('burner_tripod_ring', new THREE.TorusGeometry(0.068 * S, 0.008 * S, 8, 16), matIron);
    burnerRing.rotation.x = Math.PI * 0.5;
    burnerRing.position.set(burnerX, burnerBaseY + 0.105 * S, burnerZ);
    animGroup.add(burnerRing);
    for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 + 0.35;
        makeStrutBetween(`burner_leg_${i + 1}`,
            [burnerX + Math.cos(a) * 0.066 * S, burnerBaseY + 0.105 * S, burnerZ + Math.sin(a) * 0.066 * S],
            [burnerX + Math.cos(a) * 0.088 * S, burnerBaseY, burnerZ + Math.sin(a) * 0.088 * S],
            0.007 * S, matIron, { parent: animGroup, embed: 0.008 * S });
    }
    const burnerEmber = makeMesh('burner_flame_core', new THREE.SphereGeometry(0.026 * S, 10, 8), matFlame, false);
    burnerEmber.position.set(burnerX, burnerBaseY + 0.038 * S, burnerZ);
    animGroup.add(burnerEmber);

    const flaskGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.006 * S], [0.082 * S, 0.055 * S], [0.080 * S, 0.115 * S],
        [0.024 * S, 0.175 * S], [0.024 * S, 0.255 * S], [0.032 * S, 0.268 * S], [0, 0.268 * S]
    ], 14);
    const liquidGeo = makeLatheProfile([
        [0, 0.010 * S], [0.040 * S, 0.014 * S], [0.072 * S, 0.056 * S], [0.068 * S, 0.098 * S], [0, 0.098 * S]
    ], 12);
    const heroFlask = markNamedPart(makeMesh('alembic_boiling_flask', flaskGeo, matGlass));
    heroFlask.position.set(burnerX, burnerBaseY + 0.096 * S, burnerZ);
    const heroLiquid = makeMesh('alembic_boiling_elixir', liquidGeo, matPotion, false);
    heroLiquid.position.set(burnerX, burnerBaseY + 0.096 * S, burnerZ);
    animGroup.add(heroFlask, heroLiquid);
    flaskGeo.dispose(); liquidGeo.dispose();

    // Tabletop Companion Potion Vials
    const vialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.040 * S], [0.014 * S, 0.085 * S],
        [0.016 * S, 0.105 * S], [0, 0.105 * S]
    ], 10);
    const vialCoords = [[slateX + slateW * 0.34, slateZ + 0.13 * S], [slateX + slateW * 0.44, slateZ + 0.06 * S]];
    for (const [idx, [vx, vz]] of vialCoords.entries()) {
        const vial = makeMesh(`table_potion_vial_${idx + 1}`, vialGeo, idx === 0 ? matPotion : matGlass);
        vial.position.set(vx, L.deskH + 0.014 * S, vz);
        vial.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(vial);
    }
    vialGeo.dispose();

    // 6. Structure Knob: Gothic Pointed-Arch Alembic Back Hutch & Brass Condenser Coil
    if (L.hasAlembicRack) {
        const hutchW = L.deskW - 0.12 * S;
        const hutchZ = -L.deskD * 0.5 + L.hutchD * 0.5 + 0.015 * S;
        const hutchBack = markNamedPart(makeMesh('gothic_hutch_backboard', makeRecessedPanel(hutchW - 0.06 * S, L.hutchH - 0.06 * S, 0.034 * S, 0.036 * S, 0.014 * S, 0.006 * S, { face: '+z' }), matWood));
        hutchBack.position.set(0, L.deskH + L.hutchH * 0.5, hutchZ - L.hutchD * 0.5 + 0.022 * S);
        animGroup.add(hutchBack);

        const rearHutchTrim = makeMesh('gothic_hutch_rear_mold', makeRecessedPanel(hutchW - 0.12 * S, L.hutchH - 0.12 * S, 0.022 * S, 0.030 * S, 0.010 * S, 0.005 * S, { face: '-z' }), matWoodTrim);
        rearHutchTrim.position.set(0, L.deskH + L.hutchH * 0.5, hutchZ - L.hutchD * 0.5 - 0.002 * S);
        animGroup.add(rearHutchTrim);

        const finialGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.024 * S], [0.014 * S, 0.065 * S], [0.022 * S, 0.088 * S], [0, 0.125 * S]], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const postX = sx * (hutchW * 0.5 - 0.032 * S);
            const post = makeMesh(`hutch_pilaster_${tag}`, makeRoundedBox(0.064 * S, L.hutchH, L.hutchD, 0.012 * S, 2, smoothVal), matWoodTrim);
            post.position.set(postX, L.deskH + L.hutchH * 0.5, hutchZ);
            const finial = makeMesh(`hutch_finial_${tag}`, finialGeo, matIron);
            finial.position.set(postX, L.deskH + L.hutchH - 0.008 * S, hutchZ);
            animGroup.add(post, finial);
        }
        finialGeo.dispose();

        const shelfMid = makeMesh('hutch_reagent_shelf', makeRoundedBox(hutchW - 0.04 * S, 0.030 * S, L.hutchD - 0.02 * S, 0.008 * S, 2, smoothVal), matWoodTrim);
        shelfMid.position.set(0, L.deskH + L.hutchH * 0.50, hutchZ + 0.01 * S);
        const topCrown = makeMesh('hutch_top_cornice', makeRoundedBox(hutchW + 0.04 * S, 0.042 * S, L.hutchD + 0.03 * S, 0.012 * S, 2, smoothVal), matWood);
        topCrown.position.set(0, L.deskH + L.hutchH + 0.015 * S, hutchZ);
        animGroup.add(shelfMid, topCrown);

        // Central Gothic Pointed Arch Crest on Top Cornice
        const crestPts = [
            [-0.24 * S, 0], [0.24 * S, 0], [0.19 * S, 0.10 * S],
            [0.09 * S, 0.18 * S], [0, 0.24 * S], [-0.09 * S, 0.18 * S], [-0.19 * S, 0.10 * S]
        ];
        const crestMesh = markNamedPart(makeMesh('gothic_arch_crest', makeBeveledExtrude(crestPts, 0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S }), matWoodTrim));
        crestMesh.position.set(0, L.deskH + L.hutchH + 0.028 * S, hutchZ);
        const crestOrb = makeMesh('gothic_crest_orb', new THREE.OctahedronGeometry(0.036 * S, 1), matPotion, false);
        crestOrb.position.set(0, L.deskH + L.hutchH + 0.125 * S, hutchZ + 0.026 * S);
        animGroup.add(crestMesh, crestOrb);

        // Shelf Reagent Jars
        const jarGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.034 * S, 0.078 * S], [0.022 * S, 0.094 * S],
            [0.025 * S, 0.112 * S], [0, 0.112 * S]
        ], 10);
        const shelfTopY = L.deskH + L.hutchH * 0.50 + 0.015 * S;
        const jarXs = [-hutchW * 0.34, -hutchW * 0.22, -hutchW * 0.10, hutchW * 0.30];
        for (const [idx, jx] of jarXs.entries()) {
            const jar = makeMesh(`hutch_reagent_jar_${idx + 1}`, jarGeo, idx % 2 === 0 ? matPotion : matGlass);
            jar.position.set(jx, shelfTopY, hutchZ + 0.015 * S);
            jar.rotation.z = (rand() - 0.5) * 0.05;
            animGroup.add(jar);
        }
        jarGeo.dispose();

        // Brass Alembic Condenser Pipe curving from boiling flask up to hutch coil
        const pipePts = [
            [burnerX, burnerBaseY + 0.355 * S, burnerZ],
            [burnerX + 0.02 * S, L.deskH + L.hutchH * 0.72, burnerZ - 0.06 * S],
            [burnerX + 0.12 * S, L.deskH + L.hutchH * 0.68, hutchZ + 0.02 * S],
            [burnerX + 0.16 * S, shelfTopY + 0.08 * S, hutchZ + 0.04 * S],
            [burnerX + 0.14 * S, shelfTopY + 0.01 * S, hutchZ + 0.02 * S]
        ];
        const condenserPipe = markNamedPart(makeMesh('alembic_brass_condenser', makeTaperedTube(pipePts, [0.012 * S, 0.010 * S, 0.010 * S, 0.009 * S, 0.011 * S], 20, 8), matBrass));
        animGroup.add(condenserPipe);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [pedX, L.pedFootH + pedBodyH * 0.48 + 0.012 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.hasAlembicRack ? L.deskH + L.hutchH + 0.036 * S : L.deskH, L.hasAlembicRack ? -L.deskD * 0.5 + L.hutchD * 0.5 : -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_alchemy_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}