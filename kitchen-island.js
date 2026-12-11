// Asset: kitchen_island | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan kitchen island with prismatic drawers, outward shaker doors, rear breakfast bar, induction cooktop, and optional overhead brass pot rack.

export const meta = {
    id: 'kitchen_island',
    name: 'Artisan Kitchen Island',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['kitchen', 'island', 'counter', 'cabinet', 'furniture', 'interior', 'wood', 'marble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_marble', options: ['sage_marble', 'walnut_butcher', 'navy_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage & Marble Island', values: { colorway: 'sage_marble', accentColor: '', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Butcher Block', values: { colorway: 'walnut_butcher', accentColor: '', widthSpan: 1.50, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Chef Island', values: { colorway: 'navy_brass', accentColor: '', widthSpan: 2.10, hasOverheadRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bistro Glow', values: { colorway: 'navy_brass', accentColor: '#FF9E2C', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Walnut Prep', values: { colorway: 'walnut_butcher', accentColor: '#FF9E2C', widthSpan: 1.95, hasOverheadRack: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_bar_stool', 'ceramic_pendant_lamp', 'artisan_dining_table', 'kitchen_spice_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_marble', 'walnut_butcher', 'navy_brass'], 'sage_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_marble: {
            cabinet: '#5C7667', cabTrim: '#485E52', counter: '#F3EFE8', wood: '#9C6B3F',
            brass: '#D4A24C', iron: '#343A44', copper: '#C87549', pot: '#C94B43',
            linen: '#EDE4D3', glow: '#FF9E2C'
        },
        walnut_butcher: {
            cabinet: '#6E4726', cabTrim: '#54351C', counter: '#C89B67', wood: '#8B5A32',
            brass: '#CFA052', iron: '#2C313A', copper: '#B86A42', pot: '#3B6E5C',
            linen: '#F2E8D5', glow: '#FFB14A'
        },
        navy_brass: {
            cabinet: '#2E4057', cabTrim: '#223042', counter: '#ECEFF4', wood: '#8E5E36',
            brass: '#D9AE54', iron: '#2A2F38', copper: '#C9784E', pot: '#D67D3E',
            linen: '#E6DDD0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const islandW = widthSpan * S;
    const islandH = 0.85 * S;
    const islandD = 0.92 * S;
    const topThick = 0.055 * S;
    const plinthH = 0.095 * S;
    const overhangBack = 0.24 * S;
    const cabW = islandW - 0.08 * S;
    const cabD = islandD - overhangBack - 0.04 * S;
    const cabH = islandH - topThick - plinthH;
    const cabCenterZ = overhangBack * 0.5;
    const cabFrontZ = cabCenterZ + cabD * 0.5;
    const cabBackZ = cabCenterZ - cabD * 0.5;
    const drawerZoneH = 0.165 * S;
    const doorZoneH = cabH - drawerZoneH - 0.036 * S;
    const drawerW = (cabW - 0.16 * S) * 0.5;
    const drawerH = drawerZoneH - 0.022 * S;
    const drawerD = cabD - 0.10 * S;
    const doorW = (cabW - 0.14 * S) * 0.5;

    const L = strictLayout({
        S, islandW, islandH, islandD, topThick, plinthH, overhangBack,
        cabW, cabD, cabH, cabCenterZ, cabFrontZ, cabBackZ,
        drawerZoneH, doorZoneH, drawerW, drawerH, drawerD,
        drawerStroke: 0.28 * S,
        doorW, doorH: doorZoneH - 0.016 * S, doorThick: 0.026 * S,
        doorBayHalfW: doorW + 0.008 * S,
        rackTopY: islandH + 0.92 * S,
        rackW: islandW - 0.20 * S,
        rackD: 0.44 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matCab = makeMat('mat_island_cabinet', 'primary_surface', {
        color: pal.cabinet, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoBottom: 0.72
    });
    const matCabTrim = makeMat('mat_island_trim', 'secondary_trim', {
        color: pal.cabTrim, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matCounter = makeMat('mat_island_counter', 'stone_mineral', {
        color: pal.counter, roughness: colorway === 'walnut_butcher' ? 0.56 : 0.28, metalness: 0.04,
        microKind: colorway === 'walnut_butcher' ? 'wood' : 'stone', clearcoat: 0.25, clearcoatRoughness: 0.22
    });
    const matWood = makeMat('mat_island_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_island_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_island_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matCopper = makeMat('mat_island_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPot = makeMat('mat_island_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.26, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matLinen = makeMat('mat_island_linen', 'cloth_accent', {
        color: pal.linen, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matHerb = makeMat('mat_island_herb', 'organic_skin', {
        color: '#4B8B46', roughness: 0.82, metalness: 0.0
    });
    const matGlassCook = makeMat('mat_island_cooktop', 'glass_clear', {
        color: '#1A1E24', roughness: 0.12, metalness: 0.18
    });
    const matGlow = makeMat('mat_island_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const cooktopDecalMat = makeCanvasDecal('decal_induction_hob', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(210, 224, 240, 0.28)';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const drawZone = (cx, cy, rOuter) => {
            ctx.strokeStyle = 'rgba(235, 242, 250, 0.72)';
            ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(cx, cy, rOuter, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(255, 158, 44, 0.55)';
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(235, 242, 250, 0.65)';
            ctx.beginPath();
            ctx.moveTo(cx - 14, cy); ctx.lineTo(cx + 14, cy);
            ctx.moveTo(cx, cy - 14); ctx.lineTo(cx, cy + 14);
            ctx.stroke();
        };
        drawZone(w * 0.29, h * 0.46, h * 0.28);
        drawZone(w * 0.72, h * 0.44, h * 0.23);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(w * 0.18, h * 0.80, w * 0.64, h * 0.12);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('INDUCTION  •  06  •  04  •  PWR', w * 0.5, h * 0.86, w * 0.58);
    }, {
        width: 512, height: 320, roughness: 0.12, metalness: 0.12, transparent: false,
        dayEmissive: '#331E08', dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_island_cabinet) matByName.mat_island_cabinet.color.set(p.cabinet);
        if (matByName.mat_island_trim) matByName.mat_island_trim.color.set(p.cabTrim);
        if (matByName.mat_island_counter) {
            matByName.mat_island_counter.color.set(p.counter);
            matByName.mat_island_counter.roughness = applied.colorway === 'walnut_butcher' ? 0.56 : 0.28;
        }
        if (matByName.mat_island_wood) matByName.mat_island_wood.color.set(p.wood);
        if (matByName.mat_island_brass) matByName.mat_island_brass.color.set(p.brass);
        if (matByName.mat_island_pot) matByName.mat_island_pot.color.set(p.pot);
        if (matByName.mat_island_linen) matByName.mat_island_linen.color.set(p.linen);
        if (matByName.mat_island_glow) {
            matByName.mat_island_glow.color.set(g);
            setDayEmissive(matByName.mat_island_glow, g, 0.20);
            setNightEmissive(matByName.mat_island_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('island_base_body');
    animGroup.add(baseGroup);

    // 1. Plinth & Toe-Kick with recessed night accent strip
    const plinth = markNamedPart(makeMesh('island_plinth', makeRoundedBox(L.cabW - 0.08 * S, L.plinthH, L.cabD - 0.08 * S, 0.012 * S, 2, L.smooth), matCabTrim));
    plinth.position.set(0, L.plinthH * 0.5, L.cabCenterZ);
    baseGroup.add(plinth);

    for (const sz of [-1, 1]) {
        const ledStrip = makeMesh(`island_toekick_led_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.cabW - 0.24 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, L.plinthH - 0.010 * S, L.cabCenterZ + sz * (L.cabD * 0.5 - 0.036 * S));
        baseGroup.add(ledStrip);
    }

    // 2. Main Cabinet Carcass (true recessed front cavity for drawers & doors + solid top divider)
    const cabBodyY = L.plinthH + L.cabH * 0.5;
    const carcass = markNamedPart(makeMesh('island_carcass', makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.055 * S, L.cabD * 0.72, 0.012 * S, { face: '+z' }), matCab));
    carcass.position.set(0, cabBodyY, L.cabCenterZ);
    baseGroup.add(carcass);

    const midDividerY = L.plinthH + L.doorZoneH + 0.018 * S;
    const midDivider = makeMesh('island_mid_divider', makeRoundedBox(L.cabW - 0.09 * S, 0.024 * S, L.cabD - 0.08 * S, 0.006 * S, 1, 2.5), matWood);
    midDivider.position.set(0, midDividerY, L.cabCenterZ - 0.01 * S);
    const centerStile = makeMesh('island_center_stile', makeRoundedBox(0.036 * S, L.cabH - 0.06 * S, 0.038 * S, 0.008 * S, 1, 2.5), matCabTrim);
    centerStile.position.set(0, cabBodyY, L.cabFrontZ - 0.022 * S);
    const innerShelf = makeMesh('island_inner_shelf', makeRoundedBox(L.cabW - 0.13 * S, 0.022 * S, L.cabD * 0.62, 0.005 * S, 1, 2.5), matWood);
    innerShelf.position.set(0, L.plinthH + L.doorZoneH * 0.48, L.cabCenterZ - 0.04 * S);
    baseGroup.add(midDivider, centerStile, innerShelf);

    // Interior stored dishes on shelf so opening doors reveals authentic detail
    const bowlGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.095 * S, 0.045 * S], [0.088 * S, 0.048 * S], [0.064 * S, 0.010 * S], [0, 0.010 * S]], 12);
    for (let i = 0; i < 2; i++) {
        const bowl = makeMesh(`island_shelf_bowl_${i}`, bowlGeo, matLinen);
        bowl.position.set(-L.cabW * 0.22, L.plinthH + L.doorZoneH * 0.48 + 0.011 * S + i * 0.032 * S, L.cabCenterZ - 0.03 * S);
        baseGroup.add(bowl);
    }
    bowlGeo.dispose();

    // 3. Corner Pilasters for chunky vinyl_chibi silhouette framing
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pilaster = makeMesh(`island_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.cabH + 0.012 * S, 0.062 * S, 0.014 * S, 2, L.smooth)), matCabTrim);
            pilaster.position.set(sx * (L.cabW * 0.5 - 0.024 * S), cabBodyY, L.cabCenterZ + sz * (L.cabD * 0.5 - 0.024 * S));
            baseGroup.add(pilaster);
        }
    }

    // 4. Rear (-Z) Breakfast Bar Wainscoting, Corbel Brackets & Brass Footrest Rail
    const rearPanelCount = 3;
    const rearPanelW = (L.cabW - 0.22 * S) / rearPanelCount;
    for (let i = 0; i < rearPanelCount; i++) {
        const px = -((rearPanelCount - 1) * 0.5 - i) * (rearPanelW + 0.025 * S);
        const wainscot = makeMesh(`island_rear_wainscot_${i}`, makeRecessedPanel(rearPanelW, L.cabH - 0.12 * S, 0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S, { face: '-z' }), matCabTrim);
        wainscot.position.set(px, cabBodyY, L.cabBackZ - 0.010 * S);
        baseGroup.add(wainscot);
    }

    const corbelPts = [
        [0, 0], [0, -0.22 * S], [-0.045 * S, -0.22 * S],
        [-0.08 * S, -0.14 * S], [-0.15 * S, -0.06 * S], [-0.21 * S, -0.03 * S], [-0.21 * S, 0]
    ];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.052 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const corbel = markNamedPart(makeMesh(`island_rear_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWood));
        corbel.position.set(sx * (L.cabW * 0.36), L.islandH - L.topThick + 0.008 * S, L.cabBackZ + 0.015 * S);
        baseGroup.add(corbel);
    }
    corbelGeo.dispose();

    const footRailY = 0.16 * S;
    const footRailZ = L.cabBackZ - 0.14 * S;
    makeStrutBetween('island_footrest_bar', [-L.cabW * 0.42, footRailY, footRailZ], [L.cabW * 0.42, footRailY, footRailZ], 0.016 * S, matBrass, { parent: baseGroup, embed: 0.012 * S });
    for (const sx of [-1, 1]) {
        const bx = sx * L.cabW * 0.38;
        makeStrutBetween(`island_footrest_post_${sx > 0 ? 'l' : 'r'}`, [bx, 0, footRailZ], [bx, footRailY, footRailZ], 0.014 * S, matBrass, { parent: baseGroup, embedA: 0.0, embedB: 0.012 * S });
        makeStrutBetween(`island_footrest_tie_${sx > 0 ? 'l' : 'r'}`, [bx, footRailY, footRailZ], [bx, footRailY, L.cabBackZ + 0.015 * S], 0.013 * S, matBrass, { parent: baseGroup, embed: 0.012 * S });
    }

    // 5. Side Details: +X Brass Towel Bar & Folded Linen Towel | -X Recessed Spice Cubby
    const sidePanelL = makeMesh('island_side_panel_l', makeRecessedPanel(0.026 * S, L.cabH - 0.14 * S, L.cabD - 0.18 * S, 0.032 * S, 0.012 * S, 0.006 * S, { face: '+x' }), matCabTrim);
    sidePanelL.position.set(L.cabW * 0.5 + 0.008 * S, cabBodyY, L.cabCenterZ);
    baseGroup.add(sidePanelL);

    const towelBarX = L.cabW * 0.5 + 0.068 * S;
    const towelBarY = L.islandH - L.topThick - 0.13 * S;
    makeStrutBetween('island_towel_rail', [towelBarX, towelBarY, L.cabCenterZ - 0.19 * S], [towelBarX, towelBarY, L.cabCenterZ + 0.19 * S], 0.011 * S, matBrass, { parent: baseGroup, embed: 0.008 * S });
    for (const sz of [-1, 1]) {
        makeStrutBetween(`island_towel_bracket_${sz > 0 ? 'f' : 'b'}`, [L.cabW * 0.5 - 0.01 * S, towelBarY, L.cabCenterZ + sz * 0.17 * S], [towelBarX, towelBarY, L.cabCenterZ + sz * 0.17 * S], 0.010 * S, matBrass, { parent: baseGroup, embed: 0.008 * S });
    }
    const towel = markNamedPart(makeMesh('island_hanging_towel', makeRoundedBox(0.028 * S, 0.28 * S, 0.20 * S, 0.012 * S, 2, 2.2), matLinen));
    towel.position.set(towelBarX + 0.004 * S, towelBarY - 0.125 * S, L.cabCenterZ + 0.02 * S);
    towel.rotation.z = -0.04;
    baseGroup.add(towel);

    const sideCubbyR = markNamedPart(makeMesh('island_side_cubby_r', makeRecessedPanel(0.11 * S, L.cabH - 0.14 * S, L.cabD - 0.18 * S, 0.028 * S, 0.088 * S, 0.006 * S, { face: '-x' }), matCabTrim));
    sideCubbyR.position.set(-L.cabW * 0.5 + 0.042 * S, cabBodyY, L.cabCenterZ);
    const cubbyShelf = makeMesh('island_cubby_shelf', makeRoundedBox(0.095 * S, 0.018 * S, L.cabD - 0.24 * S, 0.004 * S, 1, 2.5), matWood);
    cubbyShelf.position.set(-L.cabW * 0.5 + 0.040 * S, cabBodyY - 0.02 * S, L.cabCenterZ);
    baseGroup.add(sideCubbyR, cubbyShelf);

    const jarGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.075 * S], [0.018 * S, 0.092 * S], [0.022 * S, 0.108 * S], [0, 0.108 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const jar = makeMesh(`island_spice_jar_${i}`, jarGeo, i === 1 ? matPot : matBrass);
        jar.position.set(-L.cabW * 0.5 + 0.028 * S, cabBodyY - 0.011 * S, L.cabCenterZ + (i - 1) * 0.11 * S);
        jar.rotation.y = (rand() - 0.5) * 0.15;
        baseGroup.add(jar);
    }
    jarGeo.dispose();

    // 6. Articulated Prismatic Drawers (Top Tier, +Z)
    const drawerY = L.islandH - L.topThick - L.drawerZoneH * 0.5 - 0.012 * S;
    let drawerLOff = null;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dx = sgn * (L.drawerW * 0.5 + 0.026 * S);
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, drawerY, L.cabFrontZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (sgn > 0) drawerLOff = dOff;

        const dBox = makeMesh(`island_drawer_box_${tag}`, makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matWood);
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFace = markNamedPart(makeMesh(`island_drawer_face_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.024 * S, 0.008 * S, 2, L.smooth)), matCab));
        dFace.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`island_drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matBrass);
        dPull.position.set(0, 0, 0.026 * S);
        dOff.add(dBox, dFace, dPull);
    }

    // 7. Articulated Hinged Cabinet Doors (Lower Tier, +Z, Outward Swing)
    const doorY = L.plinthH + L.doorZoneH * 0.5 + 0.008 * S;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * L.doorBayHalfW;
        const maxDeg = 105;
        const limits = sgn > 0 ? { y: [0, maxDeg] } : { y: [-maxDeg, 0] };
        const openRad = sgn * openAmount * 1.25;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorY, L.cabFrontZ + 0.008 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openRad, 0] });

        const doorPanel = markNamedPart(makeMesh(`island_door_panel_${tag}`, makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.044 * S, 0.012 * S, 0.007 * S, { face: '+z' }), matCab));
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, 0);
        const doorPull = makeMesh(`island_door_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.12 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matBrass);
        doorPull.position.set(-sgn * (L.doorW - 0.052 * S), L.doorH * 0.24, L.doorThick * 0.5 + 0.012 * S);
        doorOff.add(doorPanel, doorPull);
    }

    // 8. Countertop Slab + Hero Surface Props (Induction Cooktop, Enamel Dutch Oven, Chopping Board & Herb Pot)
    const counterTop = markNamedPart(makeMesh('island_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.islandW, L.topThick, L.islandD, 0.018 * S, 2, L.smooth)), matCounter));
    counterTop.position.set(0, L.islandH - L.topThick * 0.5, 0);
    baseGroup.add(counterTop);

    const hobW = Math.min(0.62 * S, L.islandW * 0.36);
    const hobD = 0.42 * S;
    const hobX = -L.islandW * 0.20;
    const hobZ = 0.08 * S;
    const cooktopBezel = markNamedPart(makeMesh('island_cooktop_bezel', makeRoundedBox(hobW + 0.024 * S, 0.014 * S, hobD + 0.024 * S, 0.006 * S, 1, 2.5), matIron));
    cooktopBezel.position.set(hobX, L.islandH + 0.006 * S, hobZ);
    const cooktopGlass = makeMesh('island_cooktop_glass', makeRoundedBox(hobW, 0.016 * S, hobD, 0.005 * S, 1, 2.5), matGlassCook);
    cooktopGlass.position.set(hobX, L.islandH + 0.008 * S, hobZ);
    baseGroup.add(cooktopBezel, cooktopGlass);
    mountSurfaceDecal('island_cooktop_ui', cooktopGlass, cooktopDecalMat, [hobW * 0.94, hobD * 0.94], {
        face: '+y', surfaceOffset: 0.0035 * S, parent: baseGroup
    });

    // Enamel Dutch Oven on left burner
    const potX = hobX - hobW * 0.21;
    const potZ = hobZ + 0.01 * S;
    const potBodyGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.108 * S, 0.020 * S], [0.112 * S, 0.098 * S],
        [0.116 * S, 0.112 * S], [0.095 * S, 0.126 * S], [0.030 * S, 0.132 * S], [0, 0.132 * S]
    ], 14);
    const dutchOven = markNamedPart(makeMesh('island_dutch_oven', potBodyGeo, matPot));
    dutchOven.position.set(potX, L.islandH + 0.015 * S, potZ);
    const potKnob = makeMesh('island_dutch_oven_knob', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.018 * S, 0.022 * S], [0, 0.026 * S]], 10), matBrass);
    potKnob.position.set(potX, L.islandH + 0.145 * S, potZ);
    baseGroup.add(dutchOven, potKnob);
    for (const sx of [-1, 1]) {
        const pHandle = makeMesh(`island_pot_handle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.016 * S, 0.044 * S, 0.006 * S, 1, 2.4), matPot);
        pHandle.position.set(potX + sx * 0.120 * S, L.islandH + 0.105 * S, potZ);
        baseGroup.add(pHandle);
    }
    potBodyGeo.dispose();

    // Artisan Oak Cutting Board + Potted Fresh Herbs on right side (asymmetric hero balance)
    const boardX = L.islandW * 0.22;
    const boardZ = 0.09 * S;
    const cuttingBoard = markNamedPart(makeMesh('island_cutting_board', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.026 * S, 0.28 * S, 0.010 * S, 2, 2.4)), matWood));
    cuttingBoard.position.set(boardX, L.islandH + 0.013 * S, boardZ);
    cuttingBoard.rotation.y = -0.06;
    baseGroup.add(cuttingBoard);

    const herbX = L.islandW * 0.34;
    const herbZ = -0.22 * S;
    const herbPotGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.068 * S, 0.095 * S], [0.072 * S, 0.112 * S], [0, 0.112 * S]], 12);
    const herbPot = makeMesh('island_herb_pot', herbPotGeo, matLinen);
    herbPot.position.set(herbX, L.islandH, herbZ);
    baseGroup.add(herbPot);
    herbPotGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.4;
        const bush = makeMesh(`island_herb_tuft_${i}`, makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.18, seed: 12 + i }), matHerb);
        bush.position.set(herbX + Math.cos(ang) * 0.028 * S, L.islandH + 0.125 * S + (i % 2) * 0.022 * S, herbZ + Math.sin(ang) * 0.028 * S);
        baseGroup.add(bush);
    }

    // 9. Optional Overhead Brass Pot Rack & Warm Bistro Pendants (structure knob)
    let rackGroup = null;
    if (hasOverheadRack) {
        rackGroup = makeGroup('island_overhead_rack');
        animGroup.add(rackGroup);
        const postX = L.rackW * 0.5;
        const postZ = -0.02 * S;
        const flangeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.018 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * postX;
            const flange = makeMesh(`rack_flange_${tag}`, flangeGeo, matBrass);
            flange.position.set(px, L.islandH - 0.004 * S, postZ);
            rackGroup.add(flange);
            makeStrutBetween(`rack_post_${tag}`, [px, L.islandH - 0.015 * S, postZ], [px, L.rackTopY, postZ], 0.016 * S, matIron, { parent: rackGroup, embed: 0.012 * S });
            makeStrutBetween(`rack_arm_${tag}`, [px, L.rackTopY, postZ - L.rackD * 0.5], [px, L.rackTopY, postZ + L.rackD * 0.5], 0.014 * S, matBrass, { parent: rackGroup, embed: 0.012 * S });
        }
        flangeGeo.dispose();

        for (const sz of [-1, 0, 1]) {
            const rz = postZ + sz * (L.rackD * 0.5);
            makeStrutBetween(`rack_bar_${sz + 1}`, [-postX, L.rackTopY, rz], [postX, L.rackTopY, rz], sz === 0 ? 0.012 * S : 0.015 * S, matBrass, { parent: rackGroup, embed: 0.014 * S });
        }

        // Two Hanging Copper Skillets
        const panGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.115 * S, 0.036 * S], [0.108 * S, 0.038 * S], [0.088 * S, 0.008 * S], [0, 0.008 * S]], 12);
        for (const [idx, px] of [-L.rackW * 0.24, L.rackW * 0.26].entries()) {
            const hookY = L.rackTopY - 0.08 * S;
            makeStrutBetween(`rack_pan_hook_${idx}`, [px, L.rackTopY, postZ], [px, hookY, postZ], 0.006 * S, matBrass, { parent: rackGroup, embed: 0.008 * S });
            const handle = makeMesh(`rack_pan_handle_${idx}`, makeRoundedBox(0.022 * S, 0.14 * S, 0.012 * S, 0.004 * S, 1, 2.4), matIron);
            handle.position.set(px, hookY - 0.065 * S, postZ);
            const pan = markNamedPart(makeMesh(`rack_copper_pan_${idx}`, panGeo, matCopper));
            pan.position.set(px, hookY - 0.21 * S, postZ);
            pan.rotation.x = Math.PI * 0.5;
            pan.rotation.z = (idx === 0 ? 0.12 : -0.10);
            rackGroup.add(handle, pan);
        }
        panGeo.dispose();

        // Two Warm Bistro Pendant Shades
        const shadeGeo = makeLatheProfile([[0, 0.11 * S], [0.028 * S, 0.11 * S], [0.098 * S, 0.01 * S], [0.102 * S, 0], [0.092 * S, 0], [0.022 * S, 0.10 * S], [0, 0.10 * S]], 14);
        for (const [idx, px] of [-L.rackW * 0.16, L.rackW * 0.16].entries()) {
            const pZ = postZ - L.rackD * 0.42;
            const shadeY = L.rackTopY - 0.19 * S;
            makeStrutBetween(`rack_pendant_stem_${idx}`, [px, L.rackTopY, pZ], [px, shadeY + 0.10 * S, pZ], 0.007 * S, matBrass, { parent: rackGroup, embed: 0.008 * S });
            const shade = markNamedPart(makeMesh(`rack_pendant_shade_${idx}`, shadeGeo, matIron));
            shade.position.set(px, shadeY, pZ);
            const bulb = makeMesh(`rack_pendant_bulb_${idx}`, new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
            bulb.position.set(px, shadeY + 0.026 * S, pZ);
            rackGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
    }

    // 10. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.islandH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerLOff) {
        addSocket('interior_socket', drawerLOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    addSocket('slot_1', animGroup, [L.cabW * 0.22, L.plinthH + L.doorZoneH * 0.48 + 0.012 * S, L.cabCenterZ - 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_island_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_island_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}