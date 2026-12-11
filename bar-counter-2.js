// Asset: bar_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Scale: 1:1 meters

export const meta = {
    id: 'bar_counter',
    name: 'Artisan Bar Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bar', 'counter', 'tavern', 'cafe', 'interior', 'furniture', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'bistro_marble', 'neon_lounge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        barEquipment: { type: 'select', group: 'structure', default: 'full_rack_and_taps', options: ['full_rack_and_taps', 'taps_only', 'clean_counter'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Brass Pub Bar', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 2.00, barEquipment: 'full_rack_and_taps', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bistro Counter', values: { colorway: 'bistro_marble', accentColor: '', widthSpan: 1.60, barEquipment: 'clean_counter', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Tavern Bar', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 2.40, barEquipment: 'full_rack_and_taps', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Neon Lounge', values: { colorway: 'neon_lounge', accentColor: '#00E5FF', widthSpan: 2.00, barEquipment: 'taps_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marble Tap Counter', values: { colorway: 'bistro_marble', accentColor: '#FF9E2C', widthSpan: 1.80, barEquipment: 'taps_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bar_stool', 'back_bar_liquor_shelf', 'hanging_pendant_lamp', 'cocktail_shaker_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'bistro_marble', 'neon_lounge'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const barEquipment = pick(options.barEquipment, ['full_rack_and_taps', 'taps_only', 'clean_counter'], 'full_rack_and_taps');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, barEquipment, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6E3F24', woodDark: '#4B2A17', top: '#8C5832',
            metal: '#D4A24C', steel: '#B8C4D0', pad: '#2C3D36',
            glow: '#FF9E2C', plaqueBg: '#2A1A11', plaqueText: '#F5D07A'
        },
        bistro_marble: {
            wood: '#8E6B47', woodDark: '#5E442C', top: '#EAE6DF',
            metal: '#C8A35A', steel: '#C2CDD8', pad: '#36454F',
            glow: '#FFF0B8', plaqueBg: '#2F3640', plaqueText: '#F2E7C9'
        },
        neon_lounge: {
            wood: '#2F3542', woodDark: '#1E222B', top: '#3B4252',
            metal: '#B8C4D0', steel: '#9AA7B4', pad: '#3D2645',
            glow: '#00E5FF', plaqueBg: '#161A24', plaqueText: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTaps = barEquipment === 'full_rack_and_taps' || barEquipment === 'taps_only';
    const hasRack = barEquipment === 'full_rack_and_taps';
    const smooth = clamp(roleProfile.smoothness, 2.20, 2.60, 2.40);

    const L = strictLayout({
        S,
        barW: widthSpan * S,
        barH: 1.05 * S,
        bodyD: 0.62 * S,
        topD: 0.78 * S,
        topThick: 0.065 * S,
        plinthH: 0.11 * S,
        plinthInset: 0.032 * S,
        bodyH: (1.05 - 0.11 - 0.065) * S,
        overhangFront: 0.12 * S,
        overhangRear: 0.04 * S,
        railY: 0.19 * S,
        railOffsetZ: 0.14 * S,
        rRail: 0.018 * S,
        rPost: 0.022 * S,
        rackH: 0.78 * S,
        rackTopD: 0.36 * S,
        rackFrameH: 0.075 * S,
        recessDepth: 0.44 * S,
        wallBorder: 0.065 * S,
        drawerW: 0.46 * S,
        drawerH: 0.13 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.28 * S,
        doorH: 0.56 * S,
        doorThick: 0.028 * S,
        maxDoorRad: (102 * Math.PI) / 180
    });

    const topZCenter = (L.overhangFront - L.overhangRear) * 0.5;
    const bodyBotY = L.plinthH;
    const bodyCenterY = bodyBotY + L.bodyH * 0.5;
    const frontZ = L.bodyD * 0.5;
    const rearZ = -L.bodyD * 0.5;

    const matWood = makeMat('mat_bar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_bar_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matTop = makeMat('mat_bar_countertop', 'primary_surface', {
        color: pal.top,
        roughness: colorway === 'bistro_marble' ? 0.34 : 0.48,
        metalness: 0.04,
        microKind: colorway === 'bistro_marble' ? 'stone' : 'wood'
    });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matSteel = makeMat('mat_bar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matPad = makeMat('mat_bar_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBottleEmerald = makeMat('mat_bar_bottle_green', 'glass_clear', {
        color: '#2B7A4B', roughness: 0.14, metalness: 0.15
    });
    const matBottleAmber = makeMat('mat_bar_bottle_amber', 'glass_clear', {
        color: '#B8651B', roughness: 0.14, metalness: 0.15
    });
    const matBottleRuby = makeMat('mat_bar_bottle_ruby', 'glass_clear', {
        color: '#9E2A3B', roughness: 0.14, metalness: 0.15
    });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bar_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueText;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.plaqueText;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('THE BRASS TAP', w * 0.5, h * 0.40, w - 72);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CRAFT SPIRITS · EST. 1928', w * 0.5, h * 0.70, w - 84);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.18,
        transparent: false,
        dayEmissive: pal.plaqueText, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_bar_wood_dark) matByName.mat_bar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bar_countertop) matByName.mat_bar_countertop.color.set(p.top);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.metal);
        if (matByName.mat_bar_steel) matByName.mat_bar_steel.color.set(p.steel);
        if (matByName.mat_bar_pad) matByName.mat_bar_pad.color.set(p.pad);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.22);
            setNightEmissive(matByName.mat_bar_glow, g, 1.55);
        }
        if (matByName.mat_bar_sign_decal) {
            setNightEmissive(matByName.mat_bar_sign_decal, g, 0.35);
        }
    });

    // ---- 1. Primary Massing: Kick Plinth, Hollow Rear-Cavity Cabinet Body & Countertop ----
    const plinth = markNamedPart(makeMesh(
        'bar_kick_plinth',
        makeRoundedBox(L.barW - L.plinthInset * 2, L.plinthH + 0.012 * S, L.bodyD - L.plinthInset * 2, 0.012 * S, 2, smooth),
        matWoodDark
    ));
    plinth.position.set(0, (L.plinthH + 0.012 * S) * 0.5, 0);
    animGroup.add(plinth);

    const bodyCarcass = markNamedPart(makeMesh(
        'bar_body_carcass',
        makeRecessedPanel(L.barW - 0.02 * S, L.bodyH, L.bodyD, L.wallBorder, L.recessDepth, 0.010 * S, { upAxis: '-z' }),
        matWood
    ));
    bodyCarcass.position.set(0, bodyCenterY, 0);
    animGroup.add(bodyCarcass);

    const countertop = markNamedPart(makeMesh(
        'bar_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.06 * S, L.topThick, L.topD, 0.022 * S, 2, smooth)),
        matTop
    ));
    countertop.position.set(0, L.barH - L.topThick * 0.5, topZCenter);
    animGroup.add(countertop);

    const frontLipTrim = makeMesh(
        'bar_front_edge_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.072 * S, 0.020 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matBrass
    );
    frontLipTrim.position.set(0, L.barH - L.topThick * 0.5, topZCenter + L.topD * 0.5 + 0.002 * S);
    animGroup.add(frontLipTrim);

    const underGlowStrip = markNamedPart(makeMesh(
        'bar_undercounter_led',
        makeRoundedBox(L.barW - 0.14 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matGlow,
        false
    ));
    underGlowStrip.position.set(0, L.barH - L.topThick - 0.008 * S, frontZ + 0.036 * S);
    animGroup.add(underGlowStrip);

    // ---- 2. Front (+Z) Guest Facade: Wainscoting Panels, Pilasters, Pub Crest Plaque & Footrail ----
    const panelCount = 3;
    const pilasterW = 0.062 * S;
    const usableW = L.barW - 0.10 * S;
    const bayW = (usableW - pilasterW * (panelCount + 1)) / panelCount;
    const panelH = L.bodyH - 0.12 * S;
    let centerPanelMesh = null;

    for (let i = 0; i <= panelCount; i++) {
        const px = -usableW * 0.5 + pilasterW * 0.5 + i * (bayW + pilasterW);
        const pilaster = makeMesh(
            `bar_front_pilaster_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.bodyH - 0.02 * S, 0.034 * S, 0.008 * S, 2, smooth)),
            matWoodDark
        );
        pilaster.position.set(px, bodyCenterY, frontZ + 0.008 * S);
        const cap = makeMesh(
            `bar_pilaster_cap_${i}`,
            makeRoundedBox(pilasterW + 0.016 * S, 0.034 * S, 0.044 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        cap.position.set(px, bodyBotY + L.bodyH - 0.03 * S, frontZ + 0.012 * S);
        animGroup.add(pilaster, cap);

        if (i < panelCount) {
            const cx = px + (bayW + pilasterW) * 0.5;
            const wainscot = makeMesh(
                `bar_wainscot_panel_${i}`,
                makeRecessedPanel(bayW - 0.016 * S, panelH, 0.028 * S, 0.036 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
                matWood
            );
            wainscot.position.set(cx, bodyCenterY, frontZ + 0.004 * S);
            animGroup.add(wainscot);
            if (i === 1) centerPanelMesh = wainscot;

            const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
            for (const sx of [-1, 1]) {
                for (const sy of [-1, 1]) {
                    const stud = makeMesh(`bar_stud_${i}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matBrass, false);
                    stud.position.set(cx + sx * (bayW * 0.5 - 0.032 * S), bodyCenterY + sy * (panelH * 0.5 - 0.032 * S), frontZ + 0.018 * S);
                    animGroup.add(stud);
                }
            }
            studGeo.dispose();
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `bar_side_wainscot_${tag}`,
            makeRecessedPanel(0.028 * S, panelH, L.bodyD - 0.14 * S, 0.034 * S, 0.015 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sgn * (L.barW * 0.5 - 0.006 * S), bodyCenterY, 0);
        animGroup.add(sidePanel);
    }

    if (centerPanelMesh) {
        const plaqueW = Math.min(bayW * 0.84, 0.46 * S);
        const plaqueH = plaqueW * 0.50;
        const plaqueFrame = markNamedPart(makeMesh(
            'bar_front_sign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, centerPanelMesh, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
        mountSurfaceDecal('bar_front_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.88, plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // Brass Footrail along +Z Guest Side
    const railZ = frontZ + L.railOffsetZ;
    const railSpan = L.barW - 0.14 * S;
    const footrail = markNamedPart(makeStrutBetween(
        'bar_brass_footrail',
        [-railSpan * 0.5, L.railY, railZ],
        [railSpan * 0.5, L.railY, railZ],
        L.rRail, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 12 }
    ));
    const endCapGeo = new THREE.SphereGeometry(L.rRail * 1.18, 10, 8);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`bar_footrail_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sgn * (railSpan * 0.5 + 0.008 * S), L.railY, railZ);
        animGroup.add(cap);
    }
    endCapGeo.dispose();

    const stanchionGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.040 * S, 0.018 * S], [0.020 * S, 0.032 * S],
        [0.016 * S, L.railY - 0.01 * S], [0.026 * S, L.railY], [0.020 * S, L.railY + 0.018 * S], [0, L.railY + 0.020 * S]
    ], 12);
    for (const [idx, sx] of [-1, 0, 1].entries()) {
        const bx = sx * (railSpan * 0.44);
        const stanchion = makeMesh(`bar_footrail_stanchion_${idx}`, stanchionGeo, matBrass);
        stanchion.position.set(bx, 0, railZ);
        animGroup.add(stanchion);
        makeStrutBetween(
            `bar_footrail_brace_${idx}`,
            [bx, L.railY, railZ],
            [bx, L.railY, frontZ - 0.015 * S],
            0.014 * S, matBrass, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
        );
    }
    stanchionGeo.dispose();

    // ---- 3. Rear (-Z) Bartender Service Cavity: Shelves, Bottles, Sliding Drawer & Outward Doors ----
    const innerW = L.barW - 0.02 * S - L.wallBorder * 2;
    const innerD = L.recessDepth - 0.03 * S;
    const innerZCenter = rearZ + L.recessDepth * 0.5 + 0.015 * S;
    const midShelfY = bodyBotY + 0.31 * S;
    const upperApronY = bodyBotY + L.doorH + 0.035 * S;

    const midShelf = makeMesh(
        'bar_rear_interior_shelf',
        makeRoundedBox(innerW - 0.01 * S, 0.026 * S, innerD - 0.04 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    midShelf.position.set(0, midShelfY, innerZCenter + 0.02 * S);
    const upperDivider = makeMesh(
        'bar_rear_upper_divider',
        makeRoundedBox(innerW - 0.01 * S, 0.028 * S, innerD - 0.02 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    upperDivider.position.set(0, upperApronY, innerZCenter + 0.01 * S);
    animGroup.add(midShelf, upperDivider);

    // Stylized Liquor Bottles on Interior Shelf (visible when doors open & from back 3/4)
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.14 * S], [0.016 * S, 0.19 * S],
        [0.014 * S, 0.24 * S], [0.017 * S, 0.25 * S], [0, 0.255 * S]
    ], 10);
    const bottleMats = [matBottleEmerald, matBottleAmber, matBottleRuby, matBottleEmerald];
    for (let i = 0; i < 4; i++) {
        const bx = -innerW * 0.34 + i * (innerW * 0.22);
        const bz = innerZCenter + 0.04 * S + (i % 2) * 0.03 * S;
        const bottle = makeMesh(`bar_shelf_bottle_${i}`, bottleGeo, bottleMats[i]);
        bottle.position.set(bx, midShelfY + 0.010 * S, bz);
        bottle.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(bottle);
    }
    bottleGeo.dispose();

    // Rear Sliding Cash/Utensil Drawer (prismatic_slide outward toward -Z)
    const drawerY = upperApronY + 0.02 * S + L.drawerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_till_pivot', animGroup, [0, drawerY, rearZ + 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_till_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bar_till_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bar_till_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh(
        'bar_till_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Rear Outward-Swinging Cabinet Doors (-Z face, outer-hinged, swinging cleanly into -Z)
    const cabSpanW = Math.min(innerW * 0.92, 1.18 * S);
    const doorW = cabSpanW * 0.5 - 0.008 * S;
    const doorY = bodyBotY + L.wallBorder * 0.35 + L.doorH * 0.5;
    const doorConfigs = [
        { tag: 'l', hingeX: cabSpanW * 0.5, panelSign: -1, limitsY: [-102, 0], openSign: -1 },
        { tag: 'r', hingeX: -cabSpanW * 0.5, panelSign: 1, limitsY: [0, 102], openSign: 1 }
    ];
    for (const cfg of doorConfigs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${cfg.tag}_pivot`, animGroup, [cfg.hingeX, doorY, rearZ - 0.004 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: cfg.limitsY }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${cfg.tag}_offset`, { rot: [0, cfg.openSign * openAmount * L.maxDoorRad, 0] });
        const dPanel = markNamedPart(makeMesh(
            `bar_rear_door_${cfg.tag}`,
            makeRecessedPanel(doorW, L.doorH, L.doorThick, 0.036 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
            matWood
        ));
        dPanel.position.set(cfg.panelSign * doorW * 0.5, 0, -L.doorThick * 0.5);
        const dPull = makeMesh(
            `bar_rear_door_pull_${cfg.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        dPull.position.set(cfg.panelSign * (doorW - 0.048 * S), 0.06 * S, -L.doorThick - 0.012 * S);
        dOff.add(dPanel, dPull);

        for (const hy of [-0.18 * S, 0.18 * S]) {
            const hinge = makeMesh(
                `bar_rear_hinge_${cfg.tag}_${hy > 0 ? 't' : 'b'}`,
                makeRoundedBox(0.018 * S, 0.048 * S, 0.018 * S, 0.004 * S, 1, 2.5),
                matBrass
            );
            hinge.position.set(cfg.panelSign * 0.008 * S, hy, -0.006 * S);
            dOff.add(hinge);
        }
    }

    // ---- 4. Countertop Accents: Spill Mat, Cocktail Shaker & Coasters (Hero Asymmetry) ----
    const spillMat = makeMesh(
        'bar_spill_mat',
        makeRoundedBox(0.42 * S, 0.010 * S, 0.16 * S, 0.004 * S, 1, 2.5),
        matPad
    );
    spillMat.position.set(-L.barW * 0.24, L.barH + 0.004 * S, topZCenter - 0.14 * S);
    animGroup.add(spillMat);

    const shakerGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.044 * S, 0.13 * S], [0.040 * S, 0.165 * S],
        [0.026 * S, 0.195 * S], [0.024 * S, 0.215 * S], [0, 0.220 * S]
    ], 12);
    const shaker = markNamedPart(makeMesh('bar_cocktail_shaker', shakerGeo, matSteel));
    shaker.position.set(-L.barW * 0.30, L.barH + 0.006 * S, topZCenter - 0.14 * S);
    animGroup.add(shaker);
    shakerGeo.dispose();

    const coasterGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.008 * S], [0, 0.008 * S]], 12);
    for (const [idx, cx] of [L.barW * 0.26, L.barW * 0.36].entries()) {
        const coaster = makeMesh(`bar_coaster_${idx}`, coasterGeo, matBrass);
        coaster.position.set(cx, L.barH - 0.001 * S, topZCenter + 0.16 * S + idx * 0.03 * S);
        animGroup.add(coaster);
    }
    coasterGeo.dispose();

    // ---- 5. Optional Twin-Tap Draft Beer Tower (barEquipment: full_rack_and_taps | taps_only) ----
    if (hasTaps) {
        const tapX = L.barW * 0.14;
        const tapZ = topZCenter - 0.08 * S;
        const dripTray = markNamedPart(makeMesh(
            'bar_draft_drip_tray',
            makeRecessedPanel(0.32 * S, 0.022 * S, 0.16 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
            matSteel
        ));
        dripTray.position.set(tapX, L.barH + 0.009 * S, tapZ + 0.08 * S);
        animGroup.add(dripTray);

        const colGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.064 * S, 0.024 * S], [0.044 * S, 0.045 * S],
            [0.038 * S, 0.29 * S], [0.052 * S, 0.315 * S], [0.048 * S, 0.335 * S], [0, 0.340 * S]
        ], 14);
        const towerCol = markNamedPart(makeMesh('bar_draft_tower_column', colGeo, matBrass));
        towerCol.position.set(tapX, L.barH - 0.005 * S, tapZ - 0.03 * S);
        const towerCross = makeMesh(
            'bar_draft_tower_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.064 * S, 0.016 * S, 2, smooth)),
            matBrass
        );
        towerCross.position.set(tapX, L.barH + 0.31 * S, tapZ - 0.03 * S);
        animGroup.add(towerCol, towerCross);
        colGeo.dispose();

        const handleGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.012 * S, 0.03 * S], [0.020 * S, 0.11 * S],
            [0.016 * S, 0.135 * S], [0, 0.140 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = tapX + sgn * 0.072 * S;
            const faucet = makeStrutBetween(
                `bar_tap_faucet_${tag}`,
                [fx, L.barH + 0.31 * S, tapZ - 0.01 * S],
                [fx, L.barH + 0.275 * S, tapZ + 0.065 * S],
                [0.014 * S, 0.010 * S], matSteel, { parent: animGroup, embed: 0.010 * S, radialSeg: 10 }
            );
            const handle = makeMesh(`bar_tap_handle_${tag}`, handleGeo, matWoodDark);
            handle.position.set(fx, L.barH + 0.32 * S, tapZ + 0.045 * S);
            handle.rotation.set(-0.22 + (sgn > 0 ? 0.04 : -0.02), 0, sgn * 0.06);
            animGroup.add(handle);
        }
        handleGeo.dispose();
    }

    // ---- 6. Optional Overhead Brass Stemware Rack & Hanging Glasses (full_rack_and_taps) ----
    let rackGroup = null;
    if (hasRack) {
        rackGroup = makeGroup('bar_overhead_rack_group');
        animGroup.add(rackGroup);
        const postX = L.barW * 0.43;
        const postZ = topZCenter - 0.04 * S;
        const rackTopY = L.barH + L.rackH;

        const postFlangeGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.052 * S, 0.020 * S], [0.032 * S, 0.036 * S], [0, 0.038 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const flange = makeMesh(`bar_rack_flange_${tag}`, postFlangeGeo, matBrass);
            flange.position.set(sgn * postX, L.barH - 0.004 * S, postZ);
            rackGroup.add(flange);
            makeStrutBetween(
                `bar_rack_post_${tag}`,
                [sgn * postX, L.barH, postZ],
                [sgn * postX, rackTopY, postZ],
                L.rPost, matBrass, { parent: rackGroup, embed: 0.016 * S, radialSeg: 12 }
            );
        }
        postFlangeGeo.dispose();

        const rackCanopy = markNamedPart(makeMesh(
            'bar_rack_canopy_frame',
            makeRecessedPanel(L.barW - 0.04 * S, L.rackFrameH, L.rackTopD, 0.048 * S, L.rackFrameH * 0.65, 0.008 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        rackCanopy.position.set(0, rackTopY, postZ);
        const rackTrim = makeMesh(
            'bar_rack_brass_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.02 * S, 0.018 * S, L.rackTopD + 0.016 * S, 0.006 * S, 2, 2.5)),
            matBrass
        );
        rackTrim.position.set(0, rackTopY + L.rackFrameH * 0.5, postZ);
        rackGroup.add(rackCanopy, rackTrim);

        // Warm Canopy Downlights
        const puckGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.012 * S], [0, 0.014 * S]], 10);
        for (const [idx, lx] of [-L.barW * 0.26, 0, L.barW * 0.26].entries()) {
            const puck = makeMesh(`bar_rack_downlight_${idx}`, puckGeo, matGlow, false);
            puck.position.set(lx, rackTopY - L.rackFrameH * 0.5 - 0.008 * S, postZ + 0.08 * S);
            rackGroup.add(puck);
        }
        puckGeo.dispose();

        // Hanging Stemmed Wine Glasses (inverted on brass tracks)
        const wineGlassGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.034 * S, 0.006 * S], [0.005 * S, 0.012 * S],
            [0.005 * S, 0.082 * S], [0.038 * S, 0.115 * S], [0.040 * S, 0.165 * S],
            [0.032 * S, 0.178 * S], [0, 0.178 * S]
        ], 10);
        const glassCount = 4;
        for (let i = 0; i < glassCount; i++) {
            const gx = -L.barW * 0.28 + i * (L.barW * 0.56 / (glassCount - 1));
            makeStrutBetween(
                `bar_stem_track_${i}`,
                [gx, rackTopY - L.rackFrameH * 0.45, postZ - L.rackTopD * 0.36],
                [gx, rackTopY - L.rackFrameH * 0.45, postZ + L.rackTopD * 0.12],
                0.006 * S, matBrass, { parent: rackGroup, embed: 0.006 * S, radialSeg: 8 }
            );
            const wGlass = makeMesh(`bar_hanging_glass_${i}`, wineGlassGeo, matGlass, false);
            wGlass.position.set(gx, rackTopY - L.rackFrameH * 0.48, postZ - 0.04 * S);
            wGlass.rotation.x = Math.PI;
            rackGroup.add(wGlass);
        }
        wineGlassGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.barH, topZCenter + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.barW * 0.30, L.barH, topZCenter + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.barW * 0.30, L.barH, topZCenter + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [-L.barW * 0.14, L.barH + 0.008 * S, topZCenter - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, bodyCarcass, countertop], { name: 'col_bar_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_bar_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}