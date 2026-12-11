// Asset: bakery_work_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Artisan butcher-block bakery prep table with sliding dough drawers, lower storage shelf, and optional overhead utensil rack.

export const meta = {
    id: 'bakery_work_table',
    name: 'Artisan Bakery Work Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'crafting_station'],
    sceneTags: ['bakery', 'work_table', 'kitchen', 'butcher_block', 'furniture', 'artisan', 'retail_shop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_maple', options: ['artisan_maple', 'patisserie_cream', 'boulangerie_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Artisan Maple Bench', values: { colorway: 'artisan_maple', accentColor: '', widthSpan: 1.50, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pastry Table', values: { colorway: 'patisserie_cream', accentColor: '', widthSpan: 1.20, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boulangerie Island', values: { colorway: 'boulangerie_steel', accentColor: '', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Early Morning Bake', values: { colorway: 'artisan_maple', accentColor: '#FF9E2C', widthSpan: 1.50, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Open Prep Counter', values: { colorway: 'patisserie_cream', accentColor: '#FF7043', widthSpan: 1.65, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bakery_display_case', 'stone_deck_bread_oven', 'wooden_bread_cooling_rack', 'artisan_pastry_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_maple', 'patisserie_cream', 'boulangerie_steel'], 'artisan_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        artisan_maple: {
            topWood: '#C9965B', frameWood: '#7E512D', trimWood: '#5E3B1E',
            iron: '#343A42', brass: '#D4A24C', steel: '#B8C4D0',
            ceramic: '#E86A58', cloth: '#E6D6BC', dough: '#F6E8CC', glow: '#FF9E2C'
        },
        patisserie_cream: {
            topWood: '#D9B17E', frameWood: '#EFE4D0', trimWood: '#B98C5A',
            iron: '#4C5664', brass: '#D9AE5B', steel: '#C2CDD8',
            ceramic: '#5C9EAD', cloth: '#D97B84', dough: '#FFF4DC', glow: '#FFB74D'
        },
        boulangerie_steel: {
            topWood: '#B8834B', frameWood: '#4B535E', trimWood: '#333942',
            iron: '#2A2F36', brass: '#C8923E', steel: '#BCC8D4',
            ceramic: '#3B8C5A', cloth: '#C93B4B', dough: '#F5E6C8', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.78 * S;
    const tableH = 0.82 * S;
    const topThick = 0.072 * S;
    const apronH = 0.165 * S;
    const drawerW = (tableW - 0.28 * S) * 0.46;
    const drawerH = 0.125 * S;
    const drawerD = 0.54 * S;

    const L = strictLayout({
        S,
        tableW,
        tableD,
        tableH,
        topThick,
        backsplashH: 0.075 * S,
        apronH,
        legH: tableH - topThick + 0.015 * S,
        legInsetX: 0.095 * S,
        legInsetZ: 0.095 * S,
        shelfY: 0.21 * S,
        shelfThick: 0.028 * S,
        drawerW,
        drawerH,
        drawerD,
        drawerStroke: 0.30 * S,
        rackH: 0.78 * S,
        rackPostX: tableW * 0.5 - 0.11 * S,
        rackPostZ: -tableD * 0.5 + 0.12 * S,
        hasOverheadRack,
        smooth: roleProfile.smoothness || 2.35
    });

    const matTopWood = makeMat('mat_bakery_top_wood', 'wood_natural', { color: pal.topWood, roughness: 0.68, metalness: 0.02, microKind: 'wood' });
    const matFrameWood = makeMat('mat_bakery_frame_wood', 'wood_natural', { color: pal.frameWood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTrimWood = makeMat('mat_bakery_trim_wood', 'wood_natural', { color: pal.trimWood, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_bakery_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matSteel = makeMat('mat_bakery_steel', 'secondary_trim', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_bakery_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.20, metalness: 0.04 });
    const matCloth = makeMat('mat_bakery_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matDough = makeMat('mat_bakery_dough', 'organic_skin', { color: pal.dough, roughness: 0.86, metalness: 0.0 });
    const matGlow = makeMat('mat_bakery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalFlourBadge = makeCanvasDecal('decal_flour_badge', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLOUR', w * 0.5, h * 0.44, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ARTISAN MILL', w * 0.5, h * 0.76, w - 44);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12 });

    const decalScaleDial = makeCanvasDecal('decal_scale_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 6;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
            ctx.lineWidth = i % 3 === 0 ? 5 : 2.5;
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KG', cx, cy + r * 0.52, r * 0.8);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.04 });

    const decalFlourDust = makeCanvasDecal('decal_flour_dust', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, w * 0.46);
        grad.addColorStop(0, 'rgba(255, 250, 240, 0.92)');
        grad.addColorStop(0.55, 'rgba(255, 248, 236, 0.65)');
        grad.addColorStop(1, 'rgba(255, 248, 236, 0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 252, 245, 0.85)';
        for (let i = 0; i < 28; i++) {
            const ang = (i * 2.39996) % (Math.PI * 2);
            const dist = w * (0.12 + ((i * 37) % 34) * 0.01);
            const rr = 3 + (i % 5);
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, rr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.92, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bakery_top_wood) matByName.mat_bakery_top_wood.color.set(p.topWood);
        if (matByName.mat_bakery_frame_wood) matByName.mat_bakery_frame_wood.color.set(p.frameWood);
        if (matByName.mat_bakery_trim_wood) matByName.mat_bakery_trim_wood.color.set(p.trimWood);
        if (matByName.mat_bakery_iron) matByName.mat_bakery_iron.color.set(p.iron);
        if (matByName.mat_bakery_brass) matByName.mat_bakery_brass.color.set(p.brass);
        if (matByName.mat_bakery_ceramic) matByName.mat_bakery_ceramic.color.set(p.ceramic);
        if (matByName.mat_bakery_cloth) matByName.mat_bakery_cloth.color.set(p.cloth);
        if (matByName.mat_bakery_glow) {
            matByName.mat_bakery_glow.color.set(g);
            setDayEmissive(matByName.mat_bakery_glow, g, 0.22);
            setNightEmissive(matByName.mat_bakery_glow, g, 1.55);
        }
    });

    // ---- 1. Butcher-Block Tabletop & Backsplash ----
    const topMesh = markNamedPart(makeMesh('table_butcher_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, L.smooth)), matTopWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const backsplash = markNamedPart(makeMesh('table_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.024 * S, L.backsplashH, 0.032 * S, 0.008 * S, 2, L.smooth)), matTopWood));
    backsplash.position.set(0, L.tableH + L.backsplashH * 0.5 - 0.012 * S, -L.tableD * 0.5 + 0.022 * S);
    animGroup.add(backsplash);

    // Brass tie-rod end caps on butcher-block sides
    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.24, 0, 0.24]) {
            const bolt = makeMesh(`top_tie_bolt_${sx > 0 ? 'l' : 'r'}_${Math.round((sz + 0.3) * 10)}`, boltGeo, matBrass);
            bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sx * (L.tableW * 0.5 - 0.004 * S), L.tableH - L.topThick * 0.5, sz * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Framed Apron Carcass & Rear Service Detail ----
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const carcassW = L.tableW - 0.14 * S;
    const carcassD = L.tableD - 0.14 * S;

    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(carcassW, L.apronH, 0.036 * S, 0.026 * S, 0.016 * S, 0.006 * S), matFrameWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -carcassD * 0.5 + 0.018 * S);
    animGroup.add(apronBack);

    const apronBottom = makeMesh('table_apron_bottom', makeRoundedBox(carcassW - 0.02 * S, 0.024 * S, carcassD - 0.02 * S, 0.006 * S, 1, 2.5), matTrimWood);
    apronBottom.position.set(0, apronY - L.apronH * 0.5 + 0.010 * S, 0);
    animGroup.add(apronBottom);

    const centerStile = makeMesh('table_apron_center_stile', makeRoundedBox(0.044 * S, L.apronH - 0.012 * S, carcassD - 0.04 * S, 0.006 * S, 1, 2.5), matFrameWood);
    centerStile.position.set(0, apronY, 0);
    animGroup.add(centerStile);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.036 * S, L.apronH, carcassD - 0.02 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matFrameWood);
        sideApron.position.set(sx * (carcassW * 0.5 - 0.018 * S), apronY, 0);
        animGroup.add(sideApron);
    }

    // Rear towel rail & draped cloth on -Z for back-3/4 visual richness
    const rearRailZ = -carcassD * 0.5 - 0.045 * S;
    const rearRailY = apronY - 0.01 * S;
    makeStrutBetween('rear_towel_bar', [-0.26 * S, rearRailY, rearRailZ], [0.26 * S, rearRailY, rearRailZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_towel_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * 0.24 * S, rearRailY, -carcassD * 0.5 + 0.01 * S], [sx * 0.24 * S, rearRailY, rearRailZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }
    const rearTowel = markNamedPart(makeMesh('rear_folded_towel', makeRoundedBox(0.24 * S, 0.22 * S, 0.026 * S, 0.010 * S, 2, 2.2), matCloth));
    rearTowel.position.set(0.04 * S, rearRailY - 0.095 * S, rearRailZ);
    rearTowel.rotation.z = 0.04;
    animGroup.add(rearTowel);

    // Side brass utensil rail on -X face
    const sideRailX = -carcassW * 0.5 - 0.042 * S;
    makeStrutBetween('side_utensil_bar', [sideRailX, apronY, -0.20 * S], [sideRailX, apronY, 0.20 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    for (const sz of [-0.18, 0.18]) {
        makeStrutBetween(`side_bar_bracket_${sz > 0 ? 'f' : 'b'}`, [-carcassW * 0.5 + 0.01 * S, apronY, sz * S], [sideRailX, apronY, sz * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }

    // ---- 3. Turned Legs & Lower Slatted Storage Shelf ----
    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.05 * S],
        [0.032 * S, 0.16 * S], [0.038 * S, 0.21 * S],
        [0.033 * S, 0.26 * S], [0.036 * S, L.legH - 0.16 * S],
        [0.042 * S, L.legH - 0.12 * S], [0.042 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.027 * S, 0], [0.029 * S, 0.052 * S], [0.025 * S, 0.058 * S], [0, 0.058 * S]], 10);

    const legX = L.tableW * 0.5 - L.legInsetX;
    const legZ = L.tableD * 0.5 - L.legInsetZ;
    const coreColliderNodes = [topMesh, apronBack];

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matFrameWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
            coreColliderNodes.push(leg);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Lower shelf perimeter rails + slats
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`shelf_rail_x_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(legX * 2 + 0.02 * S, 0.038 * S, 0.036 * S, 0.007 * S, 1, 2.5), matFrameWood);
        rail.position.set(0, L.shelfY, sz * legZ);
        animGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`shelf_rail_z_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.038 * S, legZ * 2 + 0.02 * S, 0.007 * S, 1, 2.5), matFrameWood);
        rail.position.set(sx * legX, L.shelfY, 0);
        animGroup.add(rail);
    }
    const slatCount = 6;
    const slatSpanZ = legZ * 2 - 0.08 * S;
    const slatD = (slatSpanZ / slatCount) * 0.72;
    for (let i = 0; i < slatCount; i++) {
        const tz = -slatSpanZ * 0.5 + (i + 0.5) * (slatSpanZ / slatCount);
        const slat = makeMesh(`shelf_slat_${i}`, makeRoundedBox(legX * 2 - 0.02 * S, L.shelfThick, slatD, 0.005 * S, 1, 2.5), matTopWood);
        slat.position.set(0, L.shelfY + 0.012 * S, tz);
        animGroup.add(slat);
    }
    const shelfTopY = L.shelfY + 0.012 * S + L.shelfThick * 0.5;

    // ---- 4. Dual Sliding Dough/Utensil Drawers (prismatic_slide) ----
    const drawerZ = carcassD * 0.5 - 0.015 * S;
    const drawerCenterOffset = L.drawerW * 0.5 + 0.036 * S;
    const drawerOffsets = {};

    for (const sx of [1, -1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [sx * drawerCenterOffset, apronY, drawerZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_slide_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        drawerOffsets[tag] = dOff;

        const dBox = markNamedPart(makeMesh(`drawer_${tag}_box`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matTopWood));
        dBox.position.set(0, 0, -L.drawerD * 0.5);

        const dFront = makeMesh(`drawer_${tag}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matFrameWood);
        dFront.position.set(0, 0, 0.008 * S);

        const dEscutcheon = makeMesh(`drawer_${tag}_pull_plate`, makeRoundedBox(0.11 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        dEscutcheon.position.set(0, 0, 0.022 * S);

        const dPull = makeMesh(`drawer_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
        dPull.position.set(0, -0.002 * S, 0.032 * S);

        dOff.add(dBox, dFront, dEscutcheon, dPull);

        // Interior bakery utensils so opening drawers reveals authentic contents
        if (tag === 'l') {
            const scraperBlade = makeMesh('drawer_l_scraper_blade', makeRoundedBox(0.12 * S, 0.006 * S, 0.08 * S, 0.002 * S, 1, 2.5), matSteel);
            scraperBlade.position.set(-0.05 * S, -L.drawerH * 0.30, -0.18 * S);
            scraperBlade.rotation.y = 0.22;
            const scraperGrip = makeMesh('drawer_l_scraper_grip', makeRoundedBox(0.125 * S, 0.020 * S, 0.022 * S, 0.007 * S, 1, 2.4), matTrimWood);
            scraperGrip.position.set(-0.05 * S, -L.drawerH * 0.26, -0.14 * S);
            scraperGrip.rotation.y = 0.22;
            dOff.add(scraperBlade, scraperGrip);
        } else {
            const parchment = makeMesh('drawer_r_recipe_sheet', makeRoundedBox(0.16 * S, 0.008 * S, 0.20 * S, 0.002 * S, 1, 2.5), matDough);
            parchment.position.set(0.03 * S, -L.drawerH * 0.32, -0.20 * S);
            parchment.rotation.y = -0.14;
            const scoopCup = makeMesh('drawer_r_flour_scoop', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.028 * S, 0.055 * S], [0.022 * S, 0.055 * S], [0.018 * S, 0.008 * S], [0, 0.008 * S]], 10), matBrass);
            scoopCup.rotation.x = Math.PI * 0.5;
            scoopCup.position.set(-0.08 * S, -L.drawerH * 0.22, -0.16 * S);
            dOff.add(parchment, scoopCup);
        }
    }

    // ---- 5. Lower Shelf Storage Props (Flour Bin, Burlap Sack, Baking Trays) ----
    const binW = 0.34 * S, binH = 0.30 * S, binD = 0.32 * S;
    const binX = -L.tableW * 0.26;
    const flourBin = markNamedPart(makeMesh('shelf_flour_bin', bakeConvexEdgeHighlight(makeRoundedBox(binW, binH, binD, 0.016 * S, 2, L.smooth)), matFrameWood));
    flourBin.position.set(binX, shelfTopY + binH * 0.5 - 0.008 * S, 0.02 * S);
    const binLid = makeMesh('shelf_flour_bin_lid', bakeConvexEdgeHighlight(makeRoundedBox(binW + 0.024 * S, 0.028 * S, binD + 0.024 * S, 0.009 * S, 2, L.smooth)), matTopWood);
    binLid.position.set(binX, shelfTopY + binH + 0.004 * S, 0.02 * S);
    const binHandle = makeMesh('shelf_flour_bin_handle', makeRoundedBox(0.09 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    binHandle.position.set(binX, shelfTopY + binH + 0.024 * S, 0.02 * S);
    animGroup.add(flourBin, binLid, binHandle);
    mountSurfaceDecal('flour_bin_badge_decal', flourBin, decalFlourBadge, [0.18 * S, 0.09 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Plump burlap flour sack
    const sackX = 0.08 * S;
    const sackBody = markNamedPart(makeMesh('shelf_flour_sack', makeSmoothBlob(0.145 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.08, scaleY: 1.15, scaleZ: 0.92, seed: 11 }), matCloth));
    sackBody.position.set(sackX, shelfTopY + 0.145 * S, -0.02 * S);
    sackBody.rotation.set(0.04, 0.35 + (rand() - 0.5) * 0.1, -0.05);
    const sackNeckGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, 0.025 * S], [0.065 * S, 0.068 * S], [0.052 * S, 0.072 * S], [0.024 * S, 0.025 * S], [0, 0.025 * S]], 10);
    const sackNeck = makeMesh('shelf_flour_sack_neck', sackNeckGeo, matCloth);
    sackNeck.position.set(sackX - 0.008 * S, shelfTopY + 0.285 * S, -0.012 * S);
    sackNeck.rotation.z = -0.05;
    const sackTie = makeMesh('shelf_flour_sack_tie', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, 0.014 * S], [0, 0.014 * S]], 10), matTrimWood);
    sackTie.position.set(sackX - 0.008 * S, shelfTopY + 0.300 * S, -0.012 * S);
    animGroup.add(sackBody, sackNeck, sackTie);
    sackNeckGeo.dispose();

    // Stacked steel baking trays on +X side of lower shelf
    const trayX = L.tableW * 0.27;
    for (let t = 0; t < 2; t++) {
        const tray = makeMesh(`shelf_baking_tray_${t}`, makeRecessedPanel(0.36 * S, 0.026 * S, 0.44 * S, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matSteel);
        tray.position.set(trayX + (t * 0.012 * S), shelfTopY + 0.010 * S + t * 0.032 * S, 0.02 * S);
        tray.rotation.y = t * 0.06 - 0.03;
        animGroup.add(tray);
    }

    // ---- 6. Tabletop Artisan Baking Props ----
    // Pastry board + flour dust + dough mound + rolling pin
    const boardX = -L.tableW * 0.14, boardZ = 0.06 * S;
    const pastryBoard = markNamedPart(makeMesh('top_pastry_board', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.020 * S, 0.38 * S, 0.008 * S, 2, L.smooth)), matFrameWood));
    pastryBoard.position.set(boardX, L.tableH + 0.008 * S, boardZ);
    pastryBoard.rotation.y = 0.04;
    animGroup.add(pastryBoard);
    mountSurfaceDecal('pastry_flour_dust_decal', pastryBoard, decalFlourDust, [0.30 * S, 0.30 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const doughMound = markNamedPart(makeMesh('top_dough_mound', makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.0, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 27 }), matDough));
    doughMound.position.set(boardX - 0.05 * S, L.tableH + 0.052 * S, boardZ - 0.02 * S);
    animGroup.add(doughMound);

    const rPin = 0.024 * S;
    const pinGeo = makeLatheProfile([
        [0, -0.18 * S], [0.011 * S, -0.18 * S], [0.013 * S, -0.115 * S],
        [rPin, -0.105 * S], [rPin, 0.105 * S],
        [0.013 * S, 0.115 * S], [0.011 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const rollingPin = markNamedPart(makeMesh('top_rolling_pin', pinGeo, matTrimWood));
    rollingPin.rotation.set(0, -0.26, Math.PI * 0.5);
    rollingPin.position.set(boardX + 0.07 * S, L.tableH + 0.018 * S + rPin, boardZ + 0.10 * S);
    animGroup.add(rollingPin);
    pinGeo.dispose();

    // Ceramic mixing bowl + wooden spoon on +X rear
    const bowlX = L.tableW * 0.28, bowlZ = -0.06 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.115 * S, 0.055 * S], [0.132 * S, 0.115 * S],
        [0.120 * S, 0.122 * S], [0.105 * S, 0.058 * S], [0.068 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const mixingBowl = markNamedPart(makeMesh('top_mixing_bowl', bowlGeo, matCeramic));
    mixingBowl.position.set(bowlX, L.tableH - 0.004 * S, bowlZ);
    const batter = makeMesh('top_bowl_batter', makeLatheProfile([[0, 0], [0.098 * S, 0], [0.092 * S, 0.018 * S], [0, 0.022 * S]], 12), matDough);
    batter.position.set(bowlX, L.tableH + 0.052 * S, bowlZ);
    animGroup.add(mixingBowl, batter);
    bowlGeo.dispose();
    makeStrutBetween('top_mixing_spoon_handle', [bowlX - 0.03 * S, L.tableH + 0.04 * S, bowlZ], [bowlX + 0.10 * S, L.tableH + 0.21 * S, bowlZ - 0.04 * S], 0.008 * S, matTrimWood, { parent: animGroup, embed: 0.005 * S });

    // Vintage brass bakery scale on +X front
    const scaleX = L.tableW * 0.30, scaleZ = 0.18 * S;
    const scaleBase = markNamedPart(makeMesh('top_bakery_scale_base', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.11 * S, 0.12 * S, 0.014 * S, 2, L.smooth)), matCeramic));
    scaleBase.position.set(scaleX, L.tableH + 0.050 * S, scaleZ);
    scaleBase.rotation.y = -0.28;
    const rDial = 0.044 * S;
    const dialHousing = makeMesh('top_bakery_scale_dial', makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.016 * S], [0, 0.016 * S]], 14), matBrass);
    dialHousing.rotation.x = Math.PI * 0.5;
    dialHousing.position.set(0, 0.006 * S, 0.056 * S);
    scaleBase.add(dialHousing);
    mountSurfaceDecal('bakery_scale_dial_decal', dialHousing, decalScaleDial, [rDial * 1.76, rDial * 1.76], { face: '+y', shape: 'circle', surfaceOffset: 0.004 });

    const scaleNeck = makeMesh('top_bakery_scale_neck', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.048 * S], [0, 0.048 * S]], 10), matBrass);
    scaleNeck.position.set(0, 0.052 * S, 0);
    const scalePan = makeMesh('top_bakery_scale_pan', makeLatheProfile([[0, 0], [0.088 * S, 0.012 * S], [0.098 * S, 0.028 * S], [0.088 * S, 0.028 * S], [0.072 * S, 0.014 * S], [0, 0.008 * S]], 14), matBrass);
    scalePan.position.set(0, 0.092 * S, 0);
    const scaleLed = makeMesh('top_bakery_scale_glow', makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    scaleLed.position.set(0, -0.032 * S, 0.058 * S);
    scaleBase.add(scaleNeck, scalePan, scaleLed);
    animGroup.add(scaleBase);

    // ---- 7. Optional Overhead Pot & Utensil Rack + Task Lamp ----
    const rackColliderNodes = [];
    if (L.hasOverheadRack) {
        const rackTopY = L.tableH + L.rackH;
        const flangeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.036 * S, 0.016 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * L.rackPostX;
            const flange = makeMesh(`rack_flange_${tag}`, flangeGeo, matBrass);
            flange.position.set(px, L.tableH - 0.004 * S, L.rackPostZ);
            animGroup.add(flange);

            const postCurve = [
                [px, L.tableH - 0.012 * S, L.rackPostZ],
                [px, L.tableH + L.rackH * 0.62, L.rackPostZ],
                [px, rackTopY - 0.04 * S, L.rackPostZ + 0.05 * S],
                [px, rackTopY, L.rackPostZ + 0.24 * S]
            ];
            const post = markNamedPart(makeMesh(`rack_post_${tag}`, makeTaperedTube(postCurve, [0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S], 14, 10), matIron));
            animGroup.add(post);
            rackColliderNodes.push(post);

            // Diagonal side knee brace
            makeStrutBetween(`rack_brace_${tag}`, [px, L.tableH + L.rackH * 0.72, L.rackPostZ], [px, rackTopY - 0.01 * S, L.rackPostZ + 0.20 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        }
        flangeGeo.dispose();

        // Horizontal upper crossbars
        const barRearZ = L.rackPostZ + 0.04 * S;
        const barFrontZ = L.rackPostZ + 0.24 * S;
        const rearBar = makeMesh('rack_bar_rear', makeRoundedBox(L.rackPostX * 2 + 0.04 * S, 0.026 * S, 0.026 * S, 0.007 * S, 1, 2.5), matIron);
        rearBar.position.set(0, rackTopY, barRearZ);
        const frontBar = makeMesh('rack_bar_front', makeRoundedBox(L.rackPostX * 2 + 0.04 * S, 0.026 * S, 0.026 * S, 0.007 * S, 1, 2.5), matIron);
        frontBar.position.set(0, rackTopY, barFrontZ);
        animGroup.add(rearBar, frontBar);
        rackColliderNodes.push(rearBar, frontBar);

        // Upper wooden spice shelf + ceramic jars
        const spiceShelf = markNamedPart(makeMesh('rack_spice_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.rackPostX * 2 - 0.04 * S, 0.026 * S, 0.24 * S, 0.007 * S, 2, L.smooth)), matTopWood));
        spiceShelf.position.set(0, rackTopY + 0.024 * S, (barRearZ + barFrontZ) * 0.5);
        animGroup.add(spiceShelf);
        rackColliderNodes.push(spiceShelf);

        const jarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.040 * S, 0.065 * S], [0.030 * S, 0.088 * S], [0.032 * S, 0.105 * S], [0, 0.105 * S]], 10);
        const jarLidGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.016 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]], 10);
        for (const [idx, jx] of [-0.36 * S, -0.24 * S, 0.32 * S].entries()) {
            const jar = makeMesh(`rack_spice_jar_${idx}`, jarGeo, idx === 1 ? matDough : matCeramic);
            jar.position.set(jx, rackTopY + 0.034 * S, (barRearZ + barFrontZ) * 0.5);
            const lid = makeMesh(`rack_spice_lid_${idx}`, jarLidGeo, matTrimWood);
            lid.position.set(jx, rackTopY + 0.136 * S, (barRearZ + barFrontZ) * 0.5);
            animGroup.add(jar, lid);
        }
        jarGeo.dispose();
        jarLidGeo.dispose();

        // Hanging bakery utensils (brass hooks + copper skillet + wooden bread peel)
        const hookGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.055 * S], [0, 0.055 * S]], 6);
        const panX = -L.rackPostX * 0.52;
        const panHook = makeMesh('rack_hook_pan', hookGeo, matBrass);
        panHook.position.set(panX, rackTopY - 0.055 * S, barFrontZ);
        const panBody = markNamedPart(makeMesh('rack_hanging_pan', makeLatheProfile([[0, 0], [0.088 * S, 0], [0.098 * S, 0.032 * S], [0.088 * S, 0.032 * S], [0.078 * S, 0.008 * S], [0, 0.008 * S]], 14), matBrass));
        panBody.rotation.x = Math.PI * 0.5;
        panBody.position.set(panX, rackTopY - 0.24 * S, barFrontZ - 0.012 * S);
        makeStrutBetween('rack_pan_handle', [panX, rackTopY - 0.045 * S, barFrontZ], [panX, rackTopY - 0.16 * S, barFrontZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.005 * S });
        animGroup.add(panHook, panBody);

        const peelX = L.rackPostX * 0.52;
        const peelHook = makeMesh('rack_hook_peel', hookGeo, matBrass);
        peelHook.position.set(peelX, rackTopY - 0.055 * S, barFrontZ);
        const peelPaddle = markNamedPart(makeMesh('rack_hanging_peel', makeRoundedBox(0.16 * S, 0.19 * S, 0.014 * S, 0.006 * S, 2, 2.4), matTopWood));
        peelPaddle.position.set(peelX, rackTopY - 0.27 * S, barFrontZ);
        makeStrutBetween('rack_peel_handle', [peelX, rackTopY - 0.045 * S, barFrontZ], [peelX, rackTopY - 0.18 * S, barFrontZ], 0.010 * S, matTopWood, { parent: animGroup, embed: 0.008 * S });
        animGroup.add(peelHook, peelPaddle);
        hookGeo.dispose();

        // Center suspended warm bakery task lamp
        const lampZ = (barRearZ + barFrontZ) * 0.5 + 0.04 * S;
        makeStrutBetween('rack_lamp_stem', [0, rackTopY + 0.01 * S, lampZ], [0, rackTopY - 0.11 * S, lampZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.028 * S, 0.095 * S], [0.045 * S, 0.065 * S],
            [0.115 * S, 0], [0.104 * S, 0], [0.036 * S, 0.060 * S], [0, 0.082 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('rack_lamp_shade', shadeGeo, matIron));
        lampShade.position.set(0, rackTopY - 0.195 * S, lampZ);
        const rLamp = 0.032 * S;
        const lampBulb = makeMesh('rack_lamp_bulb', new THREE.SphereGeometry(rLamp, 10, 8), matGlow, false);
        lampBulb.position.set(0, rackTopY - 0.165 * S, lampZ);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // ---- 8. Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffsets.l, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOffsets.r, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, shelfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(coreColliderNodes, { name: 'col_bakery_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (L.hasOverheadRack && rackColliderNodes.length > 0) {
        addAutoCollider(rackColliderNodes, { name: 'col_bakery_rack_upper', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}