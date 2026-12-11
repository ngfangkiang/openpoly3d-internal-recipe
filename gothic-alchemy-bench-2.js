// Asset: gothic_alchemy_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gothic_alchemy_bench',
    name: 'Gothic Alchemy Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'alchemy_crafting', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['gothic', 'alchemy', 'bench', 'desk', 'furniture', 'arcane', 'fantasy', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_oak', options: ['obsidian_oak', 'cathedral_walnut', 'crimson_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.26, max: 1.86, step: 0.10 },
        hasAlembicRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Alchemy Bench', values: { colorway: 'obsidian_oak', accentColor: '', widthSpan: 1.56, hasAlembicRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Apothecary Desk', values: { colorway: 'cathedral_walnut', accentColor: '', widthSpan: 1.26, hasAlembicRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Laboratory', values: { colorway: 'crimson_velvet', accentColor: '', widthSpan: 1.86, hasAlembicRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Transmutation', values: { colorway: 'obsidian_oak', accentColor: '#00E5FF', widthSpan: 1.56, hasAlembicRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Grimoire Table', values: { colorway: 'cathedral_walnut', accentColor: '#FF3B6B', widthSpan: 1.66, hasAlembicRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_apothecary_cabinet', 'gothic_alchemy_stool', 'gothic_potion_rack', 'gothic_grimoire_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_oak', 'cathedral_walnut', 'crimson_velvet'], 'obsidian_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.26, 1.86, 1.56);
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
            wood: '#3E2D24', woodTrim: '#2A1E19', slate: '#4B525E',
            iron: '#2E343D', brass: '#C89B4B', velvet: '#4A244E',
            parchment: '#E5D3B3', potion: '#44E68A', flame: '#FF9E2C', wax: '#EDE1C9'
        },
        cathedral_walnut: {
            wood: '#6B4427', woodTrim: '#4A2D18', slate: '#5E646F',
            iron: '#363C45', brass: '#D6A84E', velvet: '#27463C',
            parchment: '#EADBC0', potion: '#00D4FF', flame: '#FFA63B', wax: '#F2E7D3'
        },
        crimson_velvet: {
            wood: '#4E2A26', woodTrim: '#341A18', slate: '#474B54',
            iron: '#2A2D34', brass: '#D4A24C', velvet: '#7E2434',
            parchment: '#E8D8BC', potion: '#FF3B6B', flame: '#FF9E2C', wax: '#EFE4CE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_oak;
    const potionHex = resolveHex(accentColor, pal.potion);

    const benchW = widthSpan * S;
    const benchH = 0.78 * S;
    const benchD = 0.78 * S;
    const topThick = 0.062 * S;
    const plinthH = 0.085 * S;
    const cabW = 0.44 * S;
    const cabH = benchH - topThick - plinthH + 0.012 * S;
    const cabD = benchD - 0.10 * S;
    const cabCenterX = -benchW * 0.5 + 0.065 * S + cabW * 0.5;
    const apronH = 0.145 * S;
    const apronY = benchH - topThick - apronH * 0.5 + 0.008 * S;
    const drawerW = Math.min(0.52 * S, (benchW - cabW - 0.24 * S) * 0.62);
    const drawerH = 0.112 * S;
    const drawerD = 0.56 * S;
    const drawerStroke = 0.30 * S;
    const rackH = 0.56 * S;
    const rackD = 0.21 * S;
    const rackZ = -benchD * 0.5 + rackD * 0.5 + 0.03 * S;
    const rackTopY = benchH + rackH;

    const L = strictLayout({
        S, benchW, benchH, benchD, topThick, plinthH,
        cabW, cabH, cabD, cabCenterX,
        cabShelfY: plinthH + cabH * 0.48,
        apronH, apronY,
        legH: benchH - topThick + 0.012 * S,
        legRightX: benchW * 0.5 - 0.095 * S,
        legFrontZ: benchD * 0.5 - 0.095 * S,
        legBackZ: -benchD * 0.5 + 0.095 * S,
        drawerW, drawerH, drawerD, drawerStroke,
        drawerX: benchW * 0.5 - drawerW * 0.5 - 0.145 * S,
        slabW: benchW * 0.46,
        slabD: benchD * 0.52,
        slabThick: 0.016 * S,
        rackW: benchW - 0.08 * S,
        rackH, rackD, rackZ, rackTopY,
        hasAlembicRack: hasAlembicRack ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matOak = makeMat('mat_oak_dark', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matOakTrim = makeMat('mat_oak_trim', 'wood_natural', {
        color: pal.woodTrim, roughness: 0.70, metalness: 0.04, weathering: 'subtle'
    });
    const matSlate = makeMat('mat_stone_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_forged', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_aged', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_velvet_trim', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.80, metalness: 0.0
    });
    const matWax = makeMat('mat_wax_candle', 'secondary_trim', {
        color: pal.wax, roughness: 0.52, metalness: 0.02
    });
    const matGlass = makeMat('mat_glass_flask', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matPotion = makeMat('mat_potion_glow', 'emissive_core', {
        color: potionHex, roughness: 0.14, metalness: 0.05,
        emissive: potionHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: potionHex, dayEmissiveIntensity: 0.30,
        nightEmissive: potionHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlame = makeMat('mat_flame_glow', 'emissive_core', {
        color: pal.flame, roughness: 0.12, metalness: 0.0,
        emissive: pal.flame, emissiveIntensity: nightMode ? 1.80 : 0.45,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.flame, nightEmissiveIntensity: 1.80
    });

    const matRuneDecal = makeCanvasDecal('decal_transmutation_circle', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = potionHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const a1 = ((i + 2) / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rOuter * 0.78, cy + Math.sin(a0) * rOuter * 0.78);
            ctx.lineTo(cx + Math.cos(a1) * rOuter * 0.78, cy + Math.sin(a1) * rOuter * 0.78);
            ctx.stroke();
        }
        ctx.fillStyle = '#E5C67A';
        ctx.font = `bold ${Math.round(w * 0.07)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const glyphs = ['I', 'V', 'X', 'A', 'S', 'M'];
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const gx = cx + Math.cos(ang) * rOuter * 0.89;
            const gy = cy + Math.sin(ang) * rOuter * 0.89;
            ctx.fillText(glyphs[i], gx, gy, w * 0.12);
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.42, metalness: 0.15,
        emissive: potionHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: potionHex, dayEmissiveIntensity: 0.12,
        nightEmissive: potionHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_alchemy_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B231C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#E8C574';
        ctx.font = `bold ${Math.round(h * 0.42)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALCHEMIA VII', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 256, height: 96, transparent: false, roughness: 0.30, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_oak;
        const g = rHex(applied.accentColor, p.potion);
        if (matByName.mat_oak_dark) matByName.mat_oak_dark.color.set(p.wood);
        if (matByName.mat_oak_trim) matByName.mat_oak_trim.color.set(p.woodTrim);
        if (matByName.mat_stone_slate) matByName.mat_stone_slate.color.set(p.slate);
        if (matByName.mat_iron_forged) matByName.mat_iron_forged.color.set(p.iron);
        if (matByName.mat_brass_aged) matByName.mat_brass_aged.color.set(p.brass);
        if (matByName.mat_velvet_trim) matByName.mat_velvet_trim.color.set(p.velvet);
        if (matByName.mat_potion_glow) {
            matByName.mat_potion_glow.color.set(g);
            setDayEmissive(matByName.mat_potion_glow, g, 0.30);
            setNightEmissive(matByName.mat_potion_glow, g, 1.65);
        }
        if (matByName.decal_transmutation_circle) {
            setDayEmissive(matByName.decal_transmutation_circle, g, 0.12);
            setNightEmissive(matByName.decal_transmutation_circle, g, 1.15);
        }
        if (matByName.mat_flame_glow) {
            matByName.mat_flame_glow.color.set(p.flame);
            setDayEmissive(matByName.mat_flame_glow, p.flame, 0.45);
            setNightEmissive(matByName.mat_flame_glow, p.flame, 1.80);
        }
    });

    const baseColliderTargets = [];

    // 1. Primary Tabletop & Beveled Gothic Edge Molding
    const tabletop = markNamedPart(makeMesh('bench_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.018 * S, 2, L.smoothness)), matOak));
    tabletop.position.set(0, L.benchH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);
    baseColliderTargets.push(tabletop);

    const underMolding = makeMesh('bench_under_molding', makeRoundedBox(L.benchW - 0.03 * S, 0.024 * S, L.benchD - 0.03 * S, 0.008 * S, 1, 2.5), matOakTrim);
    underMolding.position.set(0, L.benchH - L.topThick - 0.008 * S, 0);
    animGroup.add(underMolding);

    // Forged iron corner brackets on the tabletop
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.topThick + 0.008 * S, 0.085 * S, 0.008 * S, 1, 2.5));
    const rivetGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0.004 * S, 0.010 * S], [0, 0.010 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
            const br = makeMesh(`bench_corner_iron_${tag}`, bracketGeo, matIron);
            br.position.set(sx * (L.benchW * 0.5 - 0.034 * S), L.benchH - L.topThick * 0.5, sz * (L.benchD * 0.5 - 0.034 * S));
            const rv = makeMesh(`bench_corner_rivet_${tag}`, rivetGeo, matBrass);
            rv.position.set(sx * (L.benchW * 0.5 - 0.034 * S), L.benchH + 0.002 * S, sz * (L.benchD * 0.5 - 0.034 * S));
            animGroup.add(br, rv);
        }
    }
    bracketGeo.dispose();

    // Inset Slate Alchemy Slab + Circular Transmutation Decal
    const slateSlab = markNamedPart(makeMesh('bench_slate_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabThick, L.slabD, 0.008 * S, 2, 2.4)), matSlate));
    slateSlab.position.set(0.04 * S, L.benchH + L.slabThick * 0.5 - 0.004 * S, 0.05 * S);
    animGroup.add(slateSlab);
    mountSurfaceDecal('bench_transmutation_decal', slateSlab, matRuneDecal, [L.slabD * 0.80, L.slabD * 0.80], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // 2. Left Gothic Pedestal Cabinet (Recessed Cavity + Interior Shelf + Hinged Lancet Door)
    const cabPlinth = markNamedPart(makeMesh('cabinet_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.plinthH * 0.62, L.cabD + 0.032 * S, 0.010 * S, 2, 2.4)), matOakTrim));
    cabPlinth.position.set(L.cabCenterX, L.plinthH * 0.68, 0);
    animGroup.add(cabPlinth);
    baseColliderTargets.push(cabPlinth);

    const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.032 * S, 0.025 * S], [0.026 * S, L.plinthH * 0.65], [0, L.plinthH * 0.65]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`cabinet_foot_${sx > 0 ? 'i' : 'o'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
            ft.position.set(L.cabCenterX + sx * (L.cabW * 0.5 - 0.035 * S), 0, sz * (L.cabD * 0.5 - 0.035 * S));
            animGroup.add(ft);
        }
    }
    footGeo.dispose();

    const cabBody = markNamedPart(makeMesh('cabinet_body', makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.034 * S, L.cabD * 0.84, 0.008 * S, { upAxis: '+z' }), matOak));
    cabBody.position.set(L.cabCenterX, L.plinthH + L.cabH * 0.5 - 0.006 * S, 0);
    animGroup.add(cabBody);
    baseColliderTargets.push(cabBody);

    // Interior shelf & stored reagent vials inside cabinet cavity
    const cabShelf = makeMesh('cabinet_interior_shelf', makeRoundedBox(L.cabW - 0.075 * S, 0.020 * S, L.cabD - 0.12 * S, 0.004 * S, 1, 2.5), matOakTrim);
    cabShelf.position.set(L.cabCenterX, L.cabShelfY, -0.02 * S);
    animGroup.add(cabShelf);

    const vialGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.04 * S], [0.034 * S, 0.095 * S],
        [0.015 * S, 0.125 * S], [0.018 * S, 0.145 * S], [0, 0.145 * S]
    ], 10);
    const vialCoreGeo = makeLatheProfile([
        [0, 0.008 * S], [0.026 * S, 0.008 * S], [0.031 * S, 0.042 * S], [0.027 * S, 0.082 * S], [0, 0.082 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const vx = L.cabCenterX + (i === 0 ? -0.085 * S : 0.075 * S);
        const vz = i === 0 ? -0.03 * S : 0.04 * S;
        const vCore = makeMesh(`cabinet_vial_liquid_${i + 1}`, vialCoreGeo, i === 0 ? matPotion : matVelvet);
        vCore.position.set(vx, L.cabShelfY + 0.010 * S, vz);
        const vGlass = makeMesh(`cabinet_vial_glass_${i + 1}`, vialGeo, matGlass, false);
        vGlass.position.set(vx, L.cabShelfY + 0.010 * S, vz);
        animGroup.add(vCore, vGlass);
    }

    // Hinged Gothic Cabinet Door on Left Outer Edge (Swings Outward +Z via -Y Rotation)
    const doorW = L.cabW - 0.012 * S;
    const doorH = L.cabH - 0.016 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cabCenterX - doorW * 0.5, L.plinthH + L.cabH * 0.5 - 0.006 * S, L.cabD * 0.5 + 0.012 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const doorPanel = markNamedPart(makeMesh('cabinet_door_panel', makeRecessedPanel(doorW, doorH, 0.028 * S, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matOak));
    doorPanel.position.set(doorW * 0.5, 0, 0);
    doorOff.add(doorPanel);

    // Gothic Pointed-Arch Tracery Relief inside Cabinet Door Recess
    const archPts = [
        [-doorW * 0.30, -doorH * 0.32], [doorW * 0.30, -doorH * 0.32],
        [doorW * 0.30, doorH * 0.08], [doorW * 0.22, doorH * 0.24],
        [0, doorH * 0.36], [-doorW * 0.22, doorH * 0.24], [-doorW * 0.30, doorH * 0.08]
    ];
    const doorArch = makeMesh('cabinet_door_lancet', makeBeveledExtrude(archPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }), matOakTrim);
    doorArch.position.set(doorW * 0.5, 0, 0.008 * S);
    doorOff.add(doorArch);

    // Forged Iron Strap Hinges & Brass Ring Pull on Door
    for (const sy of [-1, 1]) {
        const strap = makeMesh(`cabinet_hinge_strap_${sy > 0 ? 'top' : 'bot'}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.56, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matIron);
        strap.position.set(doorW * 0.28, sy * (doorH * 0.32), 0.018 * S);
        doorOff.add(strap);
    }
    const doorPullPlate = makeMesh('cabinet_pull_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matIron);
    doorPullPlate.position.set(doorW - 0.048 * S, 0.02 * S, 0.018 * S);
    const doorRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        doorRingPts.push([Math.cos(a) * 0.022 * S, Math.sin(a) * 0.022 * S, 0]);
    }
    const doorPullRing = makeMesh('cabinet_pull_ring', makeTaperedTube(doorRingPts, 0.0045 * S, 16, 6, { closed: true }), matBrass);
    doorPullRing.position.set(doorW - 0.048 * S, 0.006 * S, 0.028 * S);
    doorOff.add(doorPullPlate, doorPullRing);

    // 3. Aprons, Right Gothic Legs, Stretchers & Back 3/4 Wainscoting
    const spanStartX = L.cabCenterX + L.cabW * 0.5 - 0.01 * S;
    const spanEndX = L.legRightX + 0.01 * S;
    const spanW = spanEndX - spanStartX;
    const spanCenterX = (spanStartX + spanEndX) * 0.5;

    const apronBack = markNamedPart(makeMesh('bench_rear_wainscot', makeRecessedPanel(L.benchW - 0.14 * S, L.apronH + 0.14 * S, 0.036 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matOak));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY - 0.06 * S, -L.benchD * 0.5 + 0.068 * S);
    animGroup.add(apronBack);

    const apronRight = makeMesh('bench_apron_right', makeRoundedBox(0.038 * S, L.apronH, L.benchD - 0.16 * S, 0.008 * S, 1, 2.5), matOak);
    apronRight.position.set(L.legRightX, L.apronY, 0);
    animGroup.add(apronRight);

    // Front Apron Beam with Brass Alchemical Nameplate mounted cleanly proud
    const apronFrontTrim = makeMesh('bench_apron_front_rail', makeRoundedBox(spanW, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.5), matOakTrim);
    apronFrontTrim.position.set(spanCenterX, L.benchH - L.topThick - 0.016 * S, L.benchD * 0.5 - 0.068 * S);
    animGroup.add(apronFrontTrim);

    const plaqueFrame = makeMesh('bench_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, tabletop, '+z', 0.002 * S, [L.cabCenterX, 0, 0], animGroup);
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaqueDecal, [0.16 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0035 * S
    });

    // Sculpted Gothic Turned Right Legs + Iron Caps + Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.034 * S, 0.045 * S], [0.024 * S, 0.14 * S],
        [0.038 * S, 0.22 * S], [0.028 * S, 0.36 * S], [0.042 * S, 0.52 * S],
        [0.038 * S, L.legH], [0, L.legH]
    ], 10);
    const legCapGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.036 * S, 0.052 * S], [0, 0.052 * S]], 10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'rf' : 'rb';
        const lz = sz > 0 ? L.legFrontZ : L.legBackZ;
        const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matOak));
        leg.position.set(L.legRightX, 0, lz);
        const cap = makeMesh(`bench_leg_cap_${tag}`, legCapGeo, matIron);
        cap.position.set(L.legRightX, 0, lz);
        animGroup.add(leg, cap);
        baseColliderTargets.push(leg);
    }
    legGeo.dispose();
    legCapGeo.dispose();

    // Continuous Stretchers & Rear Gothic X-Brace
    makeStrutBetween('bench_stretcher_right', [L.legRightX, 0.18 * S, L.legBackZ], [L.legRightX, 0.18 * S, L.legFrontZ], 0.020 * S, matOakTrim, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('bench_stretcher_rear', [L.cabCenterX + L.cabW * 0.45, 0.18 * S, L.legBackZ], [L.legRightX, 0.18 * S, L.legBackZ], 0.020 * S, matOakTrim, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('bench_rear_xbrace_a', [L.cabCenterX + L.cabW * 0.44, 0.19 * S, L.legBackZ], [L.legRightX - 0.02 * S, L.apronY - 0.06 * S, L.legBackZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bench_rear_xbrace_b', [L.cabCenterX + L.cabW * 0.44, L.apronY - 0.06 * S, L.legBackZ], [L.legRightX - 0.02 * S, 0.19 * S, L.legBackZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    // 4. Sliding Prismatic Parchment & Reagent Drawer (Upward +Y Recessed Cavity)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, L.apronY - 0.012 * S, L.benchD * 0.5 - 0.062 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('bench_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matOak));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bench_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matOakTrim);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('bench_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Rolled Alchemy Scroll inside the recessed drawer cavity
    const scrollGeo = makeLatheProfile([[0, -0.11 * S], [0.018 * S, -0.11 * S], [0.018 * S, 0.11 * S], [0, 0.11 * S]], 10);
    const drawerScroll = makeMesh('drawer_parchment_scroll', scrollGeo, matParchment);
    drawerScroll.rotation.set(0, 0.12, Math.PI * 0.5);
    drawerScroll.position.set(-0.04 * S, -L.drawerH * 0.20, -L.drawerD * 0.34);
    const scrollTie = makeMesh('drawer_scroll_ribbon', makeRoundedBox(0.022 * S, 0.042 * S, 0.042 * S, 0.004 * S, 1, 2.5), matVelvet);
    scrollTie.position.set(-0.04 * S, -L.drawerH * 0.20, -L.drawerD * 0.34);
    drawerOff.add(drawerScroll, scrollTie);
    scrollGeo.dispose();

    // 5. Tabletop Alchemy Instruments (Open Grimoire, Mortar & Pestle, Gothic Candelabra)
    // Open Gothic Grimoire on Left Front
    const bookGroup = makeGroup('bench_grimoire_group');
    bookGroup.position.set(L.cabCenterX + 0.02 * S, L.benchH, 0.10 * S);
    bookGroup.rotation.y = 0.22 + (rand() - 0.5) * 0.06;
    const bookCover = markNamedPart(makeMesh('grimoire_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.014 * S, 0.21 * S, 0.004 * S, 1, 2.5)), matVelvet));
    bookCover.position.set(0, 0.007 * S, 0);
    const pageL = makeMesh('grimoire_pages_l', makeRoundedBox(0.125 * S, 0.022 * S, 0.19 * S, 0.005 * S, 1, 2.5), matParchment);
    pageL.position.set(-0.066 * S, 0.020 * S, 0);
    pageL.rotation.z = -0.08;
    const pageR = makeMesh('grimoire_pages_r', makeRoundedBox(0.125 * S, 0.022 * S, 0.19 * S, 0.005 * S, 1, 2.5), matParchment);
    pageR.position.set(0.066 * S, 0.020 * S, 0);
    pageR.rotation.z = 0.08;
    const bookClasp = makeMesh('grimoire_brass_spine', makeRoundedBox(0.026 * S, 0.018 * S, 0.214 * S, 0.004 * S, 1, 2.5), matBrass);
    bookClasp.position.set(0, 0.010 * S, 0);
    bookGroup.add(bookCover, pageL, pageR, bookClasp);
    animGroup.add(bookGroup);

    // Stone Mortar & Pestle on Right Front
    const mortarX = L.benchW * 0.5 - 0.18 * S;
    const mortarZ = 0.16 * S;
    const mortarGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.056 * S, 0.025 * S], [0.062 * S, 0.075 * S],
        [0.052 * S, 0.082 * S], [0.044 * S, 0.032 * S], [0, 0.024 * S]
    ], 12);
    const mortar = markNamedPart(makeMesh('bench_stone_mortar', mortarGeo, matSlate));
    mortar.position.set(mortarX, L.benchH - 0.003 * S, mortarZ);
    const pestleGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.019 * S, 0.025 * S], [0.012 * S, 0.11 * S], [0.015 * S, 0.145 * S], [0, 0.15 * S]
    ], 10);
    const pestle = makeMesh('bench_stone_pestle', pestleGeo, matSlate);
    pestle.position.set(mortarX + 0.010 * S, L.benchH + 0.022 * S, mortarZ - 0.008 * S);
    pestle.rotation.set(0.32, 0.4, -0.45);
    animGroup.add(mortar, pestle);
    mortarGeo.dispose();
    pestleGeo.dispose();

    // Gothic Brass Candle Sconce on Far Left Corner
    const candleX = -L.benchW * 0.5 + 0.14 * S;
    const candleZ = -0.10 * S;
    const sconceGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.048 * S, 0.018 * S], [0.014 * S, 0.045 * S],
        [0.022 * S, 0.11 * S], [0.046 * S, 0.135 * S], [0.040 * S, 0.145 * S], [0, 0.140 * S]
    ], 12);
    const sconce = markNamedPart(makeMesh('bench_candle_sconce', sconceGeo, matBrass));
    sconce.position.set(candleX, L.benchH - 0.003 * S, candleZ);
    const waxGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.06 * S], [0.020 * S, 0.125 * S], [0, 0.125 * S]
    ], 10);
    const candleWax = makeMesh('bench_candle_wax', waxGeo, matWax);
    candleWax.position.set(candleX, L.benchH + 0.132 * S, candleZ);
    const flameGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.032 * S], [0, 0.046 * S]
    ], 8);
    const candleFlame = makeMesh('bench_candle_flame', flameGeo, matFlame, false);
    candleFlame.position.set(candleX, L.benchH + 0.254 * S, candleZ);
    animGroup.add(sconce, candleWax, candleFlame);
    sconceGeo.dispose();
    waxGeo.dispose();
    flameGeo.dispose();

    // 6. Optional Structure Knob: Gothic Pointed-Arch Reagent Rack & Copper Alembic Still
    if (hasAlembicRack) {
        const rackColliderTargets = [];

        // Rear Gothic Backboard & Side Columns
        const rackBack = markNamedPart(makeMesh('alembic_rack_backboard', makeRecessedPanel(L.rackW, L.rackH, 0.032 * S, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matOak));
        rackBack.position.set(0, L.benchH + L.rackH * 0.5 - 0.008 * S, L.rackZ - L.rackD * 0.5 + 0.016 * S);
        animGroup.add(rackBack);
        rackColliderTargets.push(rackBack);

        // Gothic Pointed-Arch Crest Pediment on Top of Rack
        const crestPts = [
            [-L.rackW * 0.46, 0], [L.rackW * 0.46, 0],
            [L.rackW * 0.42, 0.06 * S], [L.rackW * 0.18, 0.10 * S],
            [0, 0.19 * S], [-L.rackW * 0.18, 0.10 * S], [-L.rackW * 0.42, 0.06 * S]
        ];
        const rackCrest = markNamedPart(makeMesh('alembic_rack_crest', makeBeveledExtrude(crestPts, 0.038 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }), matOakTrim));
        rackCrest.position.set(0, L.rackTopY - 0.012 * S, L.rackZ - L.rackD * 0.5 + 0.022 * S);
        animGroup.add(rackCrest);
        rackColliderTargets.push(rackCrest);

        // Side Pillars & Two Reagent Shelves
        for (const sx of [-1, 1]) {
            const pillar = makeMesh(`alembic_rack_pillar_${sx > 0 ? 'r' : 'l'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.rackH, L.rackD, 0.008 * S, 1, 2.5)), matOakTrim);
            pillar.position.set(sx * (L.rackW * 0.5 - 0.024 * S), L.benchH + L.rackH * 0.5 - 0.008 * S, L.rackZ);
            const finial = makeMesh(`alembic_rack_finial_${sx > 0 ? 'r' : 'l'}`, makeSmoothBlob(0.032 * S, { scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9, amp: 0.05, seed: sx > 0 ? 11 : 17 }), matIron);
            finial.position.set(sx * (L.rackW * 0.5 - 0.024 * S), L.rackTopY + 0.028 * S, L.rackZ);
            animGroup.add(pillar, finial);
            rackColliderTargets.push(pillar);
        }

        const shelfMidY = L.benchH + L.rackH * 0.48;
        const shelfTopMesh = makeMesh('alembic_shelf_top', makeRoundedBox(L.rackW - 0.04 * S, 0.030 * S, L.rackD, 0.007 * S, 1, 2.5), matOak);
        shelfTopMesh.position.set(0, L.rackTopY - 0.015 * S, L.rackZ);
        const shelfMidMesh = makeMesh('alembic_shelf_mid', makeRoundedBox(L.rackW * 0.54, 0.026 * S, L.rackD - 0.02 * S, 0.006 * S, 1, 2.5), matOak);
        shelfMidMesh.position.set(-L.rackW * 0.19, shelfMidY, L.rackZ);
        animGroup.add(shelfTopMesh, shelfMidMesh);

        // Row of Glowing Reagent Bottles on Mid Shelf
        const bottleCount = L.benchW > 1.50 * S ? 4 : 3;
        for (let i = 0; i < bottleCount; i++) {
            const bx = -L.rackW * 0.38 + i * (0.115 * S);
            const bz = L.rackZ + 0.01 * S + (rand() - 0.5) * 0.015 * S;
            const bCore = makeMesh(`rack_potion_core_${i + 1}`, vialCoreGeo, i % 2 === 0 ? matPotion : matFlame);
            bCore.position.set(bx, shelfMidY + 0.012 * S, bz);
            const bGlass = makeMesh(`rack_potion_glass_${i + 1}`, vialGeo, matGlass, false);
            bGlass.position.set(bx, shelfMidY + 0.012 * S, bz);
            animGroup.add(bCore, bGlass);
        }

        // Hero Copper Alembic Still + Coiled Condenser on Right Side of Tabletop
        const stillX = L.benchW * 0.5 - 0.28 * S;
        const stillZ = -0.10 * S;
        const tripodY = L.benchH + 0.095 * S;

        // Tripod Brass Ring + 3 Legs + Spirit Burner
        const burnerBase = makeMesh('alembic_burner_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.036 * S], [0.016 * S, 0.048 * S], [0, 0.048 * S]], 10), matBrass);
        burnerBase.position.set(stillX, L.benchH - 0.003 * S, stillZ);
        const burnerEmber = makeMesh('alembic_burner_ember', makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, amp: 0.06, seed: 33 }), matFlame, false);
        burnerEmber.position.set(stillX, L.benchH + 0.056 * S, stillZ);
        animGroup.add(burnerBase, burnerEmber);

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.3;
            const rx = Math.cos(ang) * 0.068 * S;
            const rz = Math.sin(ang) * 0.068 * S;
            makeStrutBetween(`alembic_tripod_leg_${i + 1}`, [stillX + rx * 1.15, L.benchH - 0.003 * S, stillZ + rz * 1.15], [stillX + rx, tripodY, stillZ + rz], 0.008 * S, matIron, { parent: animGroup });
        }

        // Round-Bottom Boiling Flask (Opaque Glowing Elixir Inside + FrontSide Glass Outer Shell)
        const flaskCoreGeo = makeLatheProfile([
            [0, 0.010 * S], [0.052 * S, 0.022 * S], [0.072 * S, 0.068 * S], [0.062 * S, 0.110 * S], [0, 0.110 * S]
        ], 12);
        const flaskGlassGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0.018 * S], [0.082 * S, 0.072 * S], [0.070 * S, 0.132 * S],
            [0.028 * S, 0.175 * S], [0.032 * S, 0.210 * S], [0, 0.210 * S]
        ], 14);
        const flaskCore = markNamedPart(makeMesh('alembic_boiling_elixir', flaskCoreGeo, matPotion));
        flaskCore.position.set(stillX, tripodY - 0.012 * S, stillZ);
        const flaskGlass = markNamedPart(makeMesh('alembic_boiling_flask', flaskGlassGeo, matGlass, false));
        flaskGlass.position.set(stillX, tripodY - 0.012 * S, stillZ);
        animGroup.add(flaskCore, flaskGlass);
        flaskCoreGeo.dispose();
        flaskGlassGeo.dispose();

        // Brass Alembic Helm Cap + Sweeping Condenser Tube into Receiving Flask
        const helmGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.056 * S, 0.035 * S], [0.044 * S, 0.078 * S], [0.016 * S, 0.105 * S], [0, 0.110 * S]
        ], 12);
        const alembicHelm = markNamedPart(makeMesh('alembic_brass_helm', helmGeo, matBrass));
        alembicHelm.position.set(stillX, tripodY + 0.188 * S, stillZ);
        animGroup.add(alembicHelm);
        helmGeo.dispose();

        const recvX = stillX - 0.20 * S;
        const recvZ = stillZ + 0.06 * S;
        const tubePts = [
            [stillX, tripodY + 0.285 * S, stillZ],
            [stillX - 0.06 * S, tripodY + 0.34 * S, stillZ + 0.02 * S],
            [stillX - 0.14 * S, tripodY + 0.26 * S, stillZ + 0.04 * S],
            [recvX, L.benchH + 0.14 * S, recvZ]
        ];
        const condenserTube = makeMesh('alembic_condenser_tube', makeTaperedTube(tubePts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 16, 8), matBrass);
        animGroup.add(condenserTube);

        const recvCore = makeMesh('alembic_receiver_elixir', vialCoreGeo, matPotion);
        recvCore.position.set(recvX, L.benchH - 0.002 * S, recvZ);
        const recvGlass = makeMesh('alembic_receiver_flask', vialGeo, matGlass, false);
        recvGlass.position.set(recvX, L.benchH - 0.002 * S, recvZ);
        animGroup.add(recvCore, recvGlass);

        // Rear Iron Brackets on Back of Alembic Rack for Back 3/4 Polish
        for (const sx of [-1, 1]) {
            const rearBracket = makeMesh(`alembic_rear_bracket_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.032 * S, 0.22 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron);
            rearBracket.position.set(sx * (L.rackW * 0.34), L.benchH + 0.04 * S, L.rackZ - L.rackD * 0.5 - 0.005 * S);
            animGroup.add(rearBracket);
        }

        addAutoCollider(rackColliderTargets, { name: 'col_alembic_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    vialGeo.dispose();
    vialCoreGeo.dispose();
    rivetGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0.04 * S, L.benchH + L.slabThick - 0.004 * S, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [L.cabCenterX, L.cabShelfY + 0.014 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasAlembicRack ? L.rackTopY : L.benchH, hasAlembicRack ? L.rackZ : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseColliderTargets, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}