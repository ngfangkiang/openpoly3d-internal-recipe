// Asset: artisan_sideboard | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Mid-century artisan sideboard with 3-bay recessed carcass, twin outward-swinging fluted doors, dual prismatic drawers, and optional tabletop styling.
export const meta = {
    id: 'artisan_sideboard',
    name: 'Artisan Mid-Century Sideboard',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['sideboard', 'credenza', 'cabinet', 'furniture', 'interior', 'dining', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'emerald_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.30, max: 1.90, step: 0.15 },
        hasTopDecor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Sideboard', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.60, hasTopDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Credenza', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.30, hasTopDecor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Emerald Suite', values: { colorway: 'emerald_mahogany', accentColor: '', widthSpan: 1.90, hasTopDecor: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Dining Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.60, hasTopDecor: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Oak Gallery', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.75, hasTopDecor: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_dining_table', 'upholstered_dining_chair', 'ceramic_table_lamp', 'wall_accent_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'emerald_mahogany'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.90, 1.60);
    const hasTopDecor = options.hasTopDecor !== undefined ? Boolean(options.hasTopDecor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopDecor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#8B5A34', woodDark: '#5E3A1E', brass: '#D4A24C', ceramic: '#F2E8D5', linen: '#EDE3D2', accent: '#3B6E5C', glass: '#7FC4A8', glow: '#FF9E2C' },
        nordic_oak: { wood: '#CFA97E', woodDark: '#9A754E', brass: '#B8C4D0', ceramic: '#E8EFF5', linen: '#F5EFE6', accent: '#2F6FD6', glass: '#8FD3F4', glow: '#FFF0A8' },
        emerald_mahogany: { wood: '#6B3428', woodDark: '#2E5648', brass: '#D9AE56', ceramic: '#F6EEDF', linen: '#EAE0CC', accent: '#C93B4B', glass: '#74B89A', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.48 * S;
    const cabH = 0.82 * S;
    const legH = 0.21 * S;
    const baseFrameH = 0.048 * S;
    const topThick = 0.042 * S;
    const bodyH = cabH - legH - topThick;
    const wallT = 0.032 * S;
    const innerW = cabW - wallT * 2;
    const innerH = bodyH - wallT * 2;
    const sideBayW = innerW * 0.33;
    const centerBayW = innerW - sideBayW * 2 - 0.048 * S;

    const L = strictLayout({
        S, cabW, cabD, cabH, legH, baseFrameH, topThick, bodyH, wallT,
        innerW, innerH, sideBayW, centerBayW,
        bodyCenterY: legH + bodyH * 0.5,
        shelfY: legH + bodyH * 0.5,
        bayOffsetX: innerW * 0.5 - sideBayW * 0.5,
        dividerX: centerBayW * 0.5 + 0.012 * S,
        doorW: sideBayW + 0.008 * S,
        doorH: innerH + 0.010 * S,
        doorThick: 0.024 * S,
        drawerW: centerBayW - 0.014 * S,
        drawerH: innerH * 0.46,
        drawerD: cabD - 0.08 * S,
        drawerStroke: 0.28 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_sideboard_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matWoodDark = makeMat('mat_sideboard_dark', 'primary_surface', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_sideboard_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_sideboard_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.16, metalness: 0.04, surfaceFinish: 'glossy' });
    const matLinen = makeMat('mat_sideboard_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_sideboard_accent', 'cloth_accent', { color: pal.accent, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_sideboard_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false });
    const matGlow = makeMat('mat_sideboard_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMakerPlate = makeCanvasDecal('mat_sideboard_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3A2A1C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5E4BC';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 10', w * 0.5, h * 0.38, w - 32);
        ctx.font = '18px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('HANDCRAFTED TIMBER', w * 0.5, h * 0.68, w - 32);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, transparent: false });

    const matBookCover = makeCanvasDecal('mat_sideboard_book', (ctx, w, h) => {
        ctx.fillStyle = '#2B3A42';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E8C57B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F7F1E3';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MODERN FORM', w * 0.5, h * 0.76, w - 40);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sideboard_wood) matByName.mat_sideboard_wood.color.set(p.wood);
        if (matByName.mat_sideboard_dark) matByName.mat_sideboard_dark.color.set(p.woodDark);
        if (matByName.mat_sideboard_brass) matByName.mat_sideboard_brass.color.set(p.brass);
        if (matByName.mat_sideboard_ceramic) matByName.mat_sideboard_ceramic.color.set(p.ceramic);
        if (matByName.mat_sideboard_linen) matByName.mat_sideboard_linen.color.set(p.linen);
        if (matByName.mat_sideboard_accent) matByName.mat_sideboard_accent.color.set(p.accent);
        if (matByName.mat_sideboard_glass) matByName.mat_sideboard_glass.color.set(p.glass);
        if (matByName.mat_sideboard_glow) {
            matByName.mat_sideboard_glow.color.set(g);
            setDayEmissive(matByName.mat_sideboard_glow, g, 0.18);
            setNightEmissive(matByName.mat_sideboard_glow, g, 1.55);
        }
    });

    // Base plinth frame + 4 turned legs with brass ferrules & stretcher rails
    const baseFrame = markNamedPart(makeMesh('sideboard_base_frame', makeRoundedBox(L.cabW - 0.08 * S, L.baseFrameH, L.cabD - 0.08 * S, 0.010 * S, 2, L.smooth), matWoodDark));
    baseFrame.position.set(0, L.legH - L.baseFrameH * 0.35, 0);
    animGroup.add(baseFrame);

    const underLed = makeMesh('sideboard_under_accent', makeRoundedBox(L.cabW * 0.62, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    underLed.position.set(0, L.legH - L.baseFrameH * 0.85, L.cabD * 0.5 - 0.08 * S);
    animGroup.add(underLed);

    const rLegBot = 0.015 * S, rLegTop = 0.028 * S;
    const legGeo = makeLatheProfile([[0, 0], [rLegBot, 0], [rLegBot * 1.15, 0.045 * S], [rLegTop, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [rLegBot * 1.06, 0], [rLegBot * 1.22, 0.052 * S], [0, 0.052 * S]], 12);
    const legX = L.cabW * 0.5 - 0.11 * S;
    const legZ = L.cabD * 0.5 - 0.095 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`sideboard_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`sideboard_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`sideboard_side_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.105 * S, -legZ], [sx * legX, 0.105 * S, legZ], 0.012 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('sideboard_center_stretcher', [-legX, 0.105 * S, 0], [legX, 0.105 * S, 0], 0.013 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
    legGeo.dispose(); ferruleGeo.dispose();

    // Main 3-bay recessed cabinet carcass
    const carcass = markNamedPart(makeMesh(
        'sideboard_carcass',
        makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallT, L.cabD - 0.040 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    carcass.position.set(0, L.bodyCenterY, 0);
    animGroup.add(carcass);

    // Interior vertical dividers & shelves
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const div = makeMesh(`sideboard_divider_${tag}`, makeRoundedBox(0.022 * S, L.innerH - 0.006 * S, L.cabD - 0.068 * S, 0.004 * S, 1, 2.5), matWoodDark);
        div.position.set(sgn * L.dividerX, L.bodyCenterY, -0.012 * S);
        const shelf = makeMesh(`sideboard_shelf_${tag}`, makeRoundedBox(L.sideBayW - 0.012 * S, 0.020 * S, L.cabD - 0.095 * S, 0.004 * S, 1, 2.5), matWoodDark);
        shelf.position.set(sgn * L.bayOffsetX, L.shelfY, -0.018 * S);
        animGroup.add(div, shelf);
    }

    // Center bay horizontal drawer rail
    const centerRail = makeMesh('sideboard_center_rail', makeRoundedBox(L.centerBayW - 0.006 * S, 0.018 * S, L.cabD - 0.09 * S, 0.004 * S, 1, 2.5), matWoodDark);
    centerRail.position.set(0, L.bodyCenterY, -0.018 * S);
    animGroup.add(centerRail);

    // Interior storytelling props (visible when doors open)
    const plateGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.088 * S, 0.016 * S], [0.082 * S, 0.020 * S], [0.056 * S, 0.007 * S], [0, 0.007 * S]], 14);
    for (let i = 0; i < 3; i++) {
        const plate = makeMesh(`interior_plate_${i + 1}`, plateGeo, matCeramic);
        plate.position.set(L.bayOffsetX - 0.02 * S, L.shelfY + 0.011 * S + i * 0.018 * S, -0.02 * S);
        animGroup.add(plate);
    }
    plateGeo.dispose();

    const bottleGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.12 * S], [0.014 * S, 0.16 * S], [0.013 * S, 0.21 * S], [0.016 * S, 0.22 * S], [0, 0.22 * S]], 12);
    for (let i = 0; i < 2; i++) {
        const bottle = makeMesh(`interior_bottle_${i + 1}`, bottleGeo, matGlass);
        bottle.position.set(-L.bayOffsetX + (i === 0 ? -0.045 * S : 0.035 * S), L.shelfY + 0.010 * S, -0.03 * S + i * 0.03 * S);
        animGroup.add(bottle);
    }
    bottleGeo.dispose();

    const linenStack = makeMesh('interior_linen_stack', makeRoundedBox(L.sideBayW * 0.56, 0.068 * S, 0.22 * S, 0.016 * S, 2, 2.2), matLinen);
    linenStack.position.set(L.bayOffsetX, L.legH + L.wallT + 0.035 * S, -0.02 * S);
    linenStack.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(linenStack);

    // Thick overhanging tabletop
    const topMesh = markNamedPart(makeMesh('sideboard_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.topThick, L.cabD + 0.032 * S, 0.013 * S, 2, L.smooth)), matWood));
    topMesh.position.set(0, L.cabH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const topInlay = makeMesh('sideboard_top_inlay', makeRoundedBox(L.cabW - 0.04 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
    topInlay.position.set(0, L.cabH - L.topThick + 0.002 * S, L.cabD * 0.5 + 0.008 * S);
    animGroup.add(topInlay);

    // Back 3/4 craftsmanship: twin recessed back panels, cable grommet, and brass maker plaque
    for (const sgn of [-1, 1]) {
        const backPanel = makeMesh(`sideboard_back_panel_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(L.cabW * 0.42, L.bodyH * 0.72, 0.022 * S, 0.026 * S, 0.012 * S, 0.005 * S), matWoodDark);
        backPanel.rotation.y = Math.PI;
        backPanel.position.set(sgn * (L.cabW * 0.23), L.bodyCenterY, -L.cabD * 0.5 - 0.005 * S);
        animGroup.add(backPanel);
    }
    const grommetGeo = makeLatheProfile([[0.016 * S, 0], [0.028 * S, 0], [0.028 * S, 0.012 * S], [0.016 * S, 0.012 * S], [0.016 * S, 0]], 12);
    const cableGrommet = makeMesh('sideboard_rear_grommet', grommetGeo, matBrass);
    cableGrommet.rotation.x = -Math.PI * 0.5;
    cableGrommet.position.set(0, L.bodyCenterY - 0.12 * S, -L.cabD * 0.5 - 0.002 * S);
    animGroup.add(cableGrommet);
    grommetGeo.dispose();

    const plaqueFrame = makeMesh('sideboard_rear_plaque', makeRoundedBox(0.14 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, carcass, '-z', 0.002 * S, [0, L.bodyH * 0.22, 0], animGroup);
    mountSurfaceDecal('sideboard_plaque_decal', plaqueFrame, matMakerPlate, [0.122 * S, 0.054 * S], { face: '-z', surfaceOffset: 0.003 * S });

    // Twin articulated front cabinet doors (swing outward toward +Z)
    const buildDoor = (side) => {
        const isLeft = side === 'l';
        const sgn = isLeft ? 1 : -1;
        const hingeX = sgn * (L.cabW * 0.5 - L.wallT * 0.85);
        const hingeZ = L.cabD * 0.5 + 0.004 * S;
        const maxSwingRad = 1.42;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.bodyCenterY, hingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * openAmount * maxSwingRad, 0] });

        const leafCenterX = -sgn * (L.doorW * 0.5);
        const doorPanel = markNamedPart(makeMesh(
            `sideboard_door_${side}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.028 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
            matWood
        ));
        doorPanel.position.set(leafCenterX, 0, L.doorThick * 0.5);
        doorOff.add(doorPanel);

        // Sculpted vertical fluted slats inside door recess
        const slatCount = 5;
        const slatSpan = L.doorW - 0.08 * S;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slat = makeMesh(`door_${side}_flute_${i + 1}`, makeRoundedBox(0.016 * S, L.doorH - 0.072 * S, 0.012 * S, 0.005 * S, 1, 2.3), matWoodDark);
            slat.position.set(leafCenterX + u * slatSpan, 0, L.doorThick - 0.002 * S);
            doorOff.add(slat);
        }

        // Brass vertical bar pull + twin barrel hinges
        const pullX = -sgn * (L.doorW - 0.042 * S);
        const pullBar = makeMesh(`door_${side}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.14 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
        pullBar.position.set(pullX, 0.02 * S, L.doorThick + 0.022 * S);
        doorOff.add(pullBar);
        for (const sy of [-0.048 * S, 0.048 * S]) {
            const stud = makeMesh(`door_${side}_stud_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.024 * S, 0.003 * S, 1, 2.5), matBrass);
            stud.position.set(pullX, 0.02 * S + sy, L.doorThick + 0.010 * S);
            doorOff.add(stud);
            const hingeBarrel = makeMesh(`door_${side}_hinge_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.014 * S, 0.042 * S, 0.014 * S, 0.005 * S, 1, 2.4), matBrass);
            hingeBarrel.position.set(0, sy * 3.2, 0.004 * S);
            doorOff.add(hingeBarrel);
        }
    };
    buildDoor('l');
    buildDoor('r');

    // Dual center sliding drawers (prismatic_slide)
    const buildDrawer = (tag, yPos, slideFactor) => {
        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [0, yPos, L.cabD * 0.5 - 0.012 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * slideFactor
        }));
        const off = makeOffsetGroup(pivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke * slideFactor] });
        const box = markNamedPart(makeMesh(
            `sideboard_drawer_${tag}_box`,
            makeRecessedPanel(L.drawerW, L.drawerH - 0.016 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.016 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        box.position.set(0, 0, -L.drawerD * 0.5);
        const front = makeMesh(`sideboard_drawer_${tag}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH, 0.022 * S, 0.007 * S, 2, L.smooth)), matWood);
        front.position.set(0, 0, 0.012 * S);
        const pull = makeMesh(`sideboard_drawer_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
        pull.position.set(0, 0, 0.032 * S);
        off.add(box, front, pull);
        return off;
    };
    const drawerTopOff = buildDrawer('top', L.bodyCenterY + L.innerH * 0.255, 1.0);
    buildDrawer('bot', L.bodyCenterY - L.innerH * 0.255, 0.45);

    // Optional asymmetric hero tabletop decor (lamp on +X, tray + books + vase on -X)
    if (hasTopDecor) {
        const lampX = L.cabW * 0.34;
        const lampZ = -0.05 * S;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.082 * S, 0.045 * S], [0.072 * S, 0.125 * S],
            [0.038 * S, 0.185 * S], [0.022 * S, 0.205 * S], [0, 0.205 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('decor_lamp_base', lampBaseGeo, matCeramic));
        lampBase.position.set(lampX, L.cabH - 0.004 * S, lampZ);
        const lampNeckGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.055 * S], [0, 0.055 * S]], 10);
        const lampNeck = makeMesh('decor_lamp_neck', lampNeckGeo, matBrass);
        lampNeck.position.set(lampX, L.cabH + 0.195 * S, lampZ);
        const shadeGeo = makeLatheProfile([[0.125 * S, 0], [0.095 * S, 0.175 * S], [0.088 * S, 0.175 * S], [0.118 * S, 0]], 16);
        const lampShade = markNamedPart(makeMesh('decor_lamp_shade', shadeGeo, matLinen));
        lampShade.position.set(lampX, L.cabH + 0.215 * S, lampZ);
        const lampBulb = makeMesh('decor_lamp_bulb', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.cabH + 0.268 * S, lampZ);
        animGroup.add(lampBase, lampNeck, lampShade, lampBulb);
        lampBaseGeo.dispose(); lampNeckGeo.dispose(); shadeGeo.dispose();

        const trayX = -L.cabW * 0.27;
        const trayZ = 0.02 * S;
        const tray = makeMesh('decor_brass_tray', makeRecessedPanel(0.32 * S, 0.024 * S, 0.22 * S, 0.014 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' }), matBrass);
        tray.position.set(trayX, L.cabH + 0.010 * S, trayZ);
        animGroup.add(tray);

        const vaseGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.056 * S, 0.065 * S], [0.048 * S, 0.135 * S],
            [0.022 * S, 0.185 * S], [0.028 * S, 0.215 * S], [0.020 * S, 0.215 * S], [0.014 * S, 0.175 * S], [0, 0.175 * S]
        ], 14);
        const vase = makeMesh('decor_ceramic_vase', vaseGeo, matCeramic);
        vase.position.set(trayX - 0.075 * S, L.cabH + 0.012 * S, trayZ - 0.025 * S);
        animGroup.add(vase);
        vaseGeo.dispose();

        const stemA = makeMesh('decor_botanical_stem_a', makeTaperedTube([[0, 0, 0], [0.015 * S, 0.09 * S, 0.01 * S], [0.045 * S, 0.18 * S, 0.025 * S]], [0.005 * S, 0.004 * S, 0.002 * S], 8, 6), matAccent);
        stemA.position.set(trayX - 0.075 * S, L.cabH + 0.18 * S, trayZ - 0.025 * S);
        const stemB = makeMesh('decor_botanical_stem_b', makeTaperedTube([[0, 0, 0], [-0.018 * S, 0.08 * S, -0.012 * S], [-0.042 * S, 0.15 * S, -0.018 * S]], [0.005 * S, 0.004 * S, 0.002 * S], 8, 6), matAccent);
        stemB.position.set(trayX - 0.075 * S, L.cabH + 0.18 * S, trayZ - 0.025 * S);
        animGroup.add(stemA, stemB);

        const bookBot = makeMesh('decor_book_bottom', makeRoundedBox(0.18 * S, 0.026 * S, 0.135 * S, 0.004 * S, 1, 2.5), matAccent);
        bookBot.position.set(trayX + 0.052 * S, L.cabH + 0.024 * S, trayZ + 0.015 * S);
        bookBot.rotation.y = 0.06;
        const bookTop = makeMesh('decor_book_top', makeRoundedBox(0.165 * S, 0.022 * S, 0.125 * S, 0.004 * S, 1, 2.5), matWoodDark);
        bookTop.position.set(trayX + 0.048 * S, L.cabH + 0.048 * S, trayZ + 0.012 * S);
        bookTop.rotation.y = -0.05;
        animGroup.add(bookBot, bookTop);
        mountSurfaceDecal('decor_book_cover_decal', bookTop, matBookCover, [0.145 * S, 0.108 * S], { face: '+y', surfaceOffset: 0.003 * S });
    }

    // Standard furniture sockets & analytical collider
    addSocket('tabletop_center', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.bayOffsetX, L.shelfY + 0.010 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.bayOffsetX, L.shelfY + 0.010 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_sideboard_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}