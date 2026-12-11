// Asset: bar_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Artisan Bar Counter (ergonomic_furniture / hinge_mechanism)

export const meta = {
    id: 'bar_counter',
    name: 'Artisan Bar Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement', 'draft_tap'],
    sceneTags: ['bar', 'counter', 'tavern', 'cafe', 'furniture', 'interior', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'speakeasy_slate', 'coastal_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.80, max: 2.60, step: 0.20 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mahogany Brass Bar',
            values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 2.20, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bistro Counter',
            values: { colorway: 'coastal_oak', accentColor: '', widthSpan: 1.80, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Speakeasy Open',
            values: { colorway: 'speakeasy_slate', accentColor: '', widthSpan: 2.60, hasOverheadRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Lounge Glow',
            values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 2.20, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Coastal Bar',
            values: { colorway: 'coastal_oak', accentColor: '#00E5FF', widthSpan: 2.40, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bar_stool', 'back_bar_liquor_shelf', 'cafe_espresso_machine', 'pendant_brass_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'speakeasy_slate', 'coastal_oak'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.80, 2.60, 2.20);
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
        mahogany_brass: {
            wood: '#7A4428', woodDark: '#4D2A18', top: '#5B331D',
            brass: '#D4A24C', steel: '#B8C4D0', leather: '#3B2820',
            bottleA: '#C96A2B', bottleB: '#2E6F40', glow: '#FF9E2C', plaqueBg: '#2A1A12'
        },
        speakeasy_slate: {
            wood: '#3E4652', woodDark: '#262B33', top: '#2E343E',
            brass: '#D9AE5B', steel: '#C2CDD8', leather: '#6E2630',
            bottleA: '#D4A24C', bottleB: '#2F6FD6', glow: '#FFB84D', plaqueBg: '#1D222A'
        },
        coastal_oak: {
            wood: '#B98B5A', woodDark: '#7C5735', top: '#E8DFD1',
            brass: '#C99B52', steel: '#B8C4D0', leather: '#2F5C6E',
            bottleA: '#3B8C5A', bottleB: '#E08A3C', glow: '#FFF0B8', plaqueBg: '#283B44'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barW = widthSpan * S;
    const bodyW = barW - 0.12 * S;
    const bodyD = 0.60 * S;
    const topD = 0.78 * S;
    const counterH = 1.06 * S;
    const topThick = 0.064 * S;
    const plinthH = 0.11 * S;
    const bodyH = counterH - topThick - plinthH;
    const panelCount = widthSpan >= 2.40 ? 4 : 3;

    const L = strictLayout({
        S, barW, bodyW, bodyD, topD, counterH, topThick, plinthH, bodyH,
        bodyHalfW: bodyW * 0.5, bodyHalfD: bodyD * 0.5,
        topZShift: 0.06 * S,
        panelCount,
        footRailY: 0.19 * S,
        footRailZ: bodyD * 0.5 + 0.14 * S,
        rFootRail: 0.019 * S,
        cabBayW: bodyW * 0.48,
        cabBayH: bodyH - 0.09 * S,
        cabBayX: -bodyW * 0.21,
        drawerBayW: bodyW * 0.36,
        drawerH: 0.14 * S,
        drawerD: 0.40 * S,
        drawerStroke: 0.28 * S,
        drawerBayX: bodyW * 0.26,
        rackH: 0.90 * S,
        rackPostX: barW * 0.5 - 0.18 * S,
        rackPostZ: -0.06 * S,
        rackFrameD: 0.34 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_bar_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_bar_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matTop = makeMat('mat_bar_top', 'primary_surface', { color: pal.top, roughness: 0.42, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28 });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_bar_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_bar_leather', 'cloth_accent', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBottleA = makeMat('mat_bar_bottle_a', 'secondary_trim', { color: pal.bottleA, roughness: 0.16, metalness: 0.08 });
    const matBottleB = makeMat('mat_bar_bottle_b', 'secondary_trim', { color: pal.bottleB, roughness: 0.18, metalness: 0.08 });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bar_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.brass;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('THE GOLDEN BAR', w * 0.5, h * 0.42, w - 76);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('EST. 1924  •  FINE SPIRITS', w * 0.5, h * 0.70, w - 84);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_bar_wood_dark) matByName.mat_bar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bar_top) matByName.mat_bar_top.color.set(p.top);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.brass);
        if (matByName.mat_bar_leather) matByName.mat_bar_leather.color.set(p.leather);
        if (matByName.mat_bar_bottle_a) matByName.mat_bar_bottle_a.color.set(p.bottleA);
        if (matByName.mat_bar_bottle_b) matByName.mat_bar_bottle_b.color.set(p.bottleB);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.22);
            setNightEmissive(matByName.mat_bar_glow, g, 1.55);
        }
    });

    const barBodyGroup = makeGroup('bar_body_group');
    animGroup.add(barBodyGroup);

    // 1. Plinth & Base Core
    const plinth = markNamedPart(makeMesh('bar_plinth', makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH, L.bodyD - 0.05 * S, 0.012 * S, 2, L.smooth), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    barBodyGroup.add(plinth);

    const kickPlate = makeMesh('bar_front_kickplate', makeRoundedBox(L.bodyW - 0.08 * S, L.plinthH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    kickPlate.position.set(0, L.plinthH * 0.44, (L.bodyD - 0.05 * S) * 0.5 + 0.004 * S);
    barBodyGroup.add(kickPlate);

    // Structural carcass walls (front wall, two side end walls, interior divider so rear cavities are genuine)
    const bodyCenterY = L.plinthH + L.bodyH * 0.5;
    const frontWallThick = 0.08 * S;
    const frontWall = markNamedPart(makeMesh('bar_front_wall', makeRoundedBox(L.bodyW, L.bodyH, frontWallThick, 0.012 * S, 2, L.smooth), matWood));
    frontWall.position.set(0, bodyCenterY, L.bodyHalfD - frontWallThick * 0.5);
    barBodyGroup.add(frontWall);

    const sideWallThick = 0.065 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`bar_side_wall_${tag}`, makeRoundedBox(sideWallThick, L.bodyH, L.bodyD - 0.02 * S, 0.012 * S, 2, L.smooth), matWood));
        sideWall.position.set(sgn * (L.bodyHalfW - sideWallThick * 0.5), bodyCenterY, 0);
        const sideTrim = makeMesh(`bar_side_panel_${tag}`, makeRecessedPanel(0.028 * S, L.bodyH - 0.14 * S, L.bodyD - 0.16 * S, 0.036 * S, 0.016 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sideTrim.position.set(sgn * (L.bodyHalfW + 0.008 * S), bodyCenterY, 0);
        barBodyGroup.add(sideWall, sideTrim);
    }

    const centerDivider = makeMesh('bar_center_divider', makeRoundedBox(0.045 * S, L.bodyH, L.bodyD - frontWallThick, 0.008 * S, 1, 2.5), matWoodDark);
    centerDivider.position.set(0.055 * S, bodyCenterY, -frontWallThick * 0.5);
    barBodyGroup.add(centerDivider);

    // 2. Front Wainscoting Coffered Panels, Pilasters & Nameplate
    const usableFrontW = L.bodyW - 0.16 * S;
    const slotW = usableFrontW / L.panelCount;
    const panelW = slotW - 0.075 * S;
    const panelH = L.bodyH - 0.16 * S;
    let centerPanelMesh = null;
    for (let i = 0; i < L.panelCount; i++) {
        const px = -usableFrontW * 0.5 + slotW * (i + 0.5);
        const coffer = makeMesh(`bar_front_coffer_${i + 1}`, makeRecessedPanel(panelW, panelH, 0.034 * S, 0.044 * S, 0.020 * S, 0.006 * S, { face: '+z' }), matWoodDark);
        coffer.position.set(px, bodyCenterY, L.bodyHalfD + 0.011 * S);
        barBodyGroup.add(coffer);
        if (i === Math.floor(L.panelCount * 0.5)) centerPanelMesh = coffer;
    }

    for (let i = 0; i <= L.panelCount; i++) {
        const pilX = -usableFrontW * 0.5 + slotW * i;
        const pilaster = makeMesh(`bar_pilaster_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.bodyH + 0.01 * S, 0.044 * S, 0.010 * S, 2, 2.5)), matWood);
        pilaster.position.set(pilX, bodyCenterY, L.bodyHalfD + 0.016 * S);
        const cap = makeMesh(`bar_pilaster_cap_${i + 1}`, makeRoundedBox(0.074 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.5), matBrass);
        cap.position.set(pilX, L.plinthH + L.bodyH - 0.022 * S, L.bodyHalfD + 0.020 * S);
        barBodyGroup.add(pilaster, cap);
    }

    // Front brass nameplate mounted cleanly proud of the center wainscoting panel
    const plaqueW = Math.min(0.46 * S, panelW * 0.84);
    const plaqueH = 0.16 * S;
    const plaqueFrame = markNamedPart(makeMesh('bar_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerPanelMesh, '+z', 0.002 * S, [0, 0.12 * S, 0], barBodyGroup);
    mountSurfaceDecal('bar_front_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Under-counter warm cove light strip
    const coveStrip = makeMesh('bar_cove_led_strip', makeRoundedBox(L.bodyW - 0.10 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6), matGlow, false);
    coveStrip.position.set(0, L.counterH - L.topThick - 0.014 * S, L.bodyHalfD + 0.048 * S);
    barBodyGroup.add(coveStrip);

    // 3. Brass Foot Rail & Floor-Plinth Brackets
    const footRail = markNamedPart(makeStrutBetween(
        'bar_brass_foot_rail',
        [-L.bodyHalfW + 0.08 * S, L.footRailY, L.footRailZ],
        [L.bodyHalfW - 0.08 * S, L.footRailY, L.footRailZ],
        L.rFootRail, matBrass, { parent: barBodyGroup, embed: 0.0, radialSeg: 12 }
    ));
    const endCapGeo = new THREE.SphereGeometry(L.rFootRail * 1.18, 10, 8);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`bar_foot_rail_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sgn * (L.bodyHalfW - 0.08 * S), L.footRailY, L.footRailZ);
        barBodyGroup.add(cap);
    }
    endCapGeo.dispose();

    const bracketCount = L.panelCount + 1;
    const flangeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.016 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]], 10);
    for (let i = 0; i < bracketCount; i++) {
        const bx = -L.bodyHalfW + 0.14 * S + ((L.bodyW - 0.28 * S) * i) / (bracketCount - 1);
        makeStrutBetween(`bar_foot_post_${i + 1}`, [bx, 0, L.footRailZ], [bx, L.footRailY, L.footRailZ], 0.012 * S, matBrass, { parent: barBodyGroup, embedA: 0.0, embedB: 0.008 * S, radialSeg: 8 });
        makeStrutBetween(`bar_foot_arm_${i + 1}`, [bx, L.footRailY, L.bodyHalfD - 0.02 * S], [bx, L.footRailY, L.footRailZ], 0.011 * S, matBrass, { parent: barBodyGroup, embed: 0.008 * S, radialSeg: 8 });
        const flange = makeMesh(`bar_foot_flange_${i + 1}`, flangeGeo, matBrass);
        flange.position.set(bx, 0, L.footRailZ);
        barBodyGroup.add(flange);
    }
    flangeGeo.dispose();

    // 4. Sculpted Countertop, Leather Armrest Bolster & Drink Rail
    const counterTop = markNamedPart(makeMesh('bar_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.topThick, L.topD, 0.024 * S, 2, L.smooth)), matTop));
    counterTop.position.set(0, L.counterH - L.topThick * 0.5, L.topZShift);
    barBodyGroup.add(counterTop);

    const bolster = makeMesh('bar_guest_bolster', makeRoundedBox(L.barW - 0.04 * S, 0.032 * S, 0.056 * S, 0.014 * S, 2, 2.3), matLeather);
    bolster.position.set(0, L.counterH + 0.006 * S, L.topZShift + L.topD * 0.5 - 0.036 * S);
    barBodyGroup.add(bolster);

    const drinkMat = makeMesh('bar_drink_mat', makeRoundedBox(L.barW * 0.34, 0.010 * S, 0.22 * S, 0.005 * S, 1, 2.5), matLeather);
    drinkMat.position.set(L.barW * 0.16, L.counterH + 0.004 * S, L.topZShift + 0.08 * S);
    barBodyGroup.add(drinkMat);

    // 5. Rear Service Side (-Z): Recessed Bottle Cabinet with Outward-Swinging Twin Doors
    const cabRecessD = L.bodyD - frontWallThick - 0.04 * S;
    const cabShell = markNamedPart(makeMesh('bar_rear_cabinet_cavity', makeRecessedPanel(L.cabBayW, L.cabBayH, cabRecessD, 0.032 * S, cabRecessD - 0.035 * S, 0.006 * S, { face: '-z' }), matWoodDark));
    cabShell.position.set(L.cabBayX, bodyCenterY, -L.bodyHalfD + cabRecessD * 0.5 + 0.012 * S);
    barBodyGroup.add(cabShell);

    const innerShelf = makeMesh('bar_cabinet_shelf', makeRoundedBox(L.cabBayW - 0.072 * S, 0.024 * S, cabRecessD - 0.06 * S, 0.005 * S, 1, 2.5), matWood);
    innerShelf.position.set(L.cabBayX, L.plinthH + L.bodyH * 0.46, -L.bodyHalfD + cabRecessD * 0.5 + 0.016 * S);
    barBodyGroup.add(innerShelf);

    // Stored bottles inside rear cabinet
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.14 * S], [0.026 * S, 0.19 * S],
        [0.013 * S, 0.22 * S], [0.013 * S, 0.27 * S], [0.016 * S, 0.28 * S], [0, 0.28 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const bMat = i % 2 === 0 ? matBottleA : matBottleB;
        const bx = L.cabBayX - 0.16 * S + i * 0.15 * S;
        const storedBottle = makeMesh(`bar_cabinet_bottle_${i + 1}`, bottleGeo, bMat);
        storedBottle.position.set(bx, L.plinthH + L.bodyH * 0.46 + 0.010 * S, -L.bodyHalfD + 0.22 * S);
        barBodyGroup.add(storedBottle);
    }

    // Twin rear doors hinged at left (-X) and right (+X) edges of cabinet opening, swinging OUTWARD toward -Z
    const doorW = (L.cabBayW - 0.068 * S) * 0.5 - 0.006 * S;
    const doorH = L.cabBayH - 0.068 * S;
    const doorZ = -L.bodyHalfD + 0.012 * S;
    const doorOpenRad = openAmount * (100 * Math.PI / 180);

    // Door Left (hinge at X = cabBayX - halfInnerW; panel extends +X; +Y rotation swings outward toward -Z)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cabBayX - (L.cabBayW * 0.5 - 0.034 * S), bodyCenterY, doorZ], {
        role: 'cabinet_door_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, doorOpenRad, 0] });
    const doorLPanel = markNamedPart(makeMesh('bar_door_l_panel', makeRecessedPanel(doorW, doorH, 0.026 * S, 0.034 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWood));
    doorLPanel.position.set(doorW * 0.5, 0, -0.012 * S);
    const doorLPull = makeMesh('bar_door_l_pull', makeRoundedBox(0.018 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    doorLPull.position.set(doorW - 0.038 * S, 0.06 * S, -0.030 * S);
    doorLOff.add(doorLPanel, doorLPull);

    // Door Right (hinge at X = cabBayX + halfInnerW; panel extends -X; -Y rotation swings outward toward -Z)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.cabBayX + (L.cabBayW * 0.5 - 0.034 * S), bodyCenterY, doorZ], {
        role: 'cabinet_door_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -doorOpenRad, 0] });
    const doorRPanel = markNamedPart(makeMesh('bar_door_r_panel', makeRecessedPanel(doorW, doorH, 0.026 * S, 0.034 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWood));
    doorRPanel.position.set(-doorW * 0.5, 0, -0.012 * S);
    const doorRPull = makeMesh('bar_door_r_pull', makeRoundedBox(0.018 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    doorRPull.position.set(-doorW + 0.038 * S, 0.06 * S, -0.030 * S);
    doorROff.add(doorRPanel, doorRPull);

    // 6. Rear Right Bay (-Z): Prismatic Cash/Utensil Drawer + Lower Speed-Rail Cubby
    const drawerY = L.plinthH + L.bodyH - L.drawerH * 0.5 - 0.05 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.drawerBayX, drawerY, doorZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bar_drawer_box', makeRecessedPanel(L.drawerBayW - 0.04 * S, L.drawerH - 0.016 * S, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('bar_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerBayW, L.drawerH, 0.026 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('bar_drawer_pull', makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    drawerPull.position.set(0, 0, -0.030 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const cubbyH = L.bodyH - L.drawerH - 0.12 * S;
    const cubbyY = L.plinthH + cubbyH * 0.5 + 0.035 * S;
    const cubby = makeMesh('bar_rear_speed_cubby', makeRecessedPanel(L.drawerBayW, cubbyH, cabRecessD, 0.030 * S, cabRecessD - 0.04 * S, 0.006 * S, { face: '-z' }), matWoodDark);
    cubby.position.set(L.drawerBayX, cubbyY, -L.bodyHalfD + cabRecessD * 0.5 + 0.012 * S);
    barBodyGroup.add(cubby);

    makeStrutBetween(
        'bar_speed_rail_bar',
        [L.drawerBayX - L.drawerBayW * 0.42, cubbyY + 0.02 * S, -L.bodyHalfD - 0.02 * S],
        [L.drawerBayX + L.drawerBayW * 0.42, cubbyY + 0.02 * S, -L.bodyHalfD - 0.02 * S],
        0.010 * S, matSteel, { parent: barBodyGroup, embed: 0.012 * S, radialSeg: 8 }
    );

    // 7. Countertop Hero Props: Brass Dual-Tap Draft Beer Tower + Drip Tray + Cocktail Set
    const towerX = -L.barW * 0.24;
    const towerZ = L.topZShift - 0.04 * S;
    const dripTray = markNamedPart(makeMesh('bar_drip_tray', makeRecessedPanel(0.34 * S, 0.028 * S, 0.18 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
    dripTray.position.set(towerX, L.counterH + 0.012 * S, towerZ + 0.14 * S);
    barBodyGroup.add(dripTray);

    const towerColGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.048 * S, 0.040 * S],
        [0.042 * S, 0.30 * S], [0.050 * S, 0.34 * S], [0, 0.34 * S]
    ], 14);
    const towerCol = markNamedPart(makeMesh('bar_draft_tower_col', towerColGeo, matBrass));
    towerCol.position.set(towerX, L.counterH - 0.006 * S, towerZ);
    const towerHead = makeMesh('bar_draft_tower_head', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.088 * S, 0.024 * S, 2, 2.4)), matBrass);
    towerHead.position.set(towerX, L.counterH + 0.34 * S, towerZ);
    barBodyGroup.add(towerCol, towerHead);
    towerColGeo.dispose();

    const handleGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.010 * S, 0.04 * S], [0.018 * S, 0.13 * S], [0.014 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const tx = towerX + (i === 0 ? -0.062 * S : 0.062 * S);
        const spout = makeMesh(`bar_tap_spout_${i + 1}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5), matSteel);
        spout.position.set(tx, L.counterH + 0.335 * S, towerZ + 0.064 * S);
        barBodyGroup.add(spout);

        if (i === 0) {
            const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [tx, L.counterH + 0.36 * S, towerZ + 0.056 * S], {
                role: 'draft_tap_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
                limitsDeg: { x: [0, 40] }, defaultOpenRatio: openAmount
            }));
            const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.55, 0, 0] });
            const tapHandle = markNamedPart(makeMesh('bar_tap_handle_1', handleGeo, matWoodDark));
            leverOff.add(tapHandle);
        } else {
            const tapHandle = makeMesh('bar_tap_handle_2', handleGeo, matWoodDark);
            tapHandle.position.set(tx, L.counterH + 0.36 * S, towerZ + 0.056 * S);
            barBodyGroup.add(tapHandle);
        }
    }
    handleGeo.dispose();

    // Cocktail shaker & display bottles on right side of bar top
    const shakerGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.044 * S, 0.14 * S], [0.038 * S, 0.175 * S],
        [0.022 * S, 0.205 * S], [0.020 * S, 0.225 * S], [0, 0.225 * S]
    ], 12);
    const shaker = markNamedPart(makeMesh('bar_cocktail_shaker', shakerGeo, matSteel));
    shaker.position.set(L.barW * 0.22, L.counterH - 0.002 * S, L.topZShift + 0.06 * S);
    shaker.rotation.y = (rand() - 0.5) * 0.4;
    barBodyGroup.add(shaker);
    shakerGeo.dispose();

    const counterBottle1 = makeMesh('bar_top_bottle_1', bottleGeo, matBottleA);
    counterBottle1.position.set(L.barW * 0.34, L.counterH - 0.002 * S, L.topZShift - 0.12 * S);
    const counterBottle2 = makeMesh('bar_top_bottle_2', bottleGeo, matBottleB);
    counterBottle2.position.set(L.barW * 0.40, L.counterH - 0.002 * S, L.topZShift - 0.06 * S);
    barBodyGroup.add(counterBottle1, counterBottle2);
    bottleGeo.dispose();

    const bellGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.012 * S], [0.036 * S, 0.042 * S], [0.012 * S, 0.056 * S], [0, 0.058 * S]], 12);
    const serviceBell = makeMesh('bar_service_bell', bellGeo, matBrass);
    serviceBell.position.set(L.barW * 0.06, L.counterH + 0.006 * S, L.topZShift + 0.11 * S);
    barBodyGroup.add(serviceBell);
    bellGeo.dispose();

    // 8. Optional Overhead Brass Glass-Hanger Gantry Rack & Pendant Lamps
    let rackGroup = null;
    if (hasOverheadRack) {
        rackGroup = makeGroup('bar_overhead_rack_group');
        animGroup.add(rackGroup);

        const postGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.046 * S, 0.022 * S], [0.026 * S, 0.042 * S],
            [0.024 * S, L.rackH - 0.04 * S], [0.038 * S, L.rackH], [0, L.rackH]
        ], 12);
        for (const sgn of [-1, 1]) {
            const post = markNamedPart(makeMesh(`bar_rack_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matBrass));
            post.position.set(sgn * L.rackPostX, L.counterH - 0.012 * S, L.rackPostZ);
            rackGroup.add(post);
        }
        postGeo.dispose();

        const rackTopY = L.counterH + L.rackH;
        const rackFrameW = L.rackPostX * 2 + 0.18 * S;
        const rackFrame = markNamedPart(makeMesh('bar_rack_valance', makeRecessedPanel(rackFrameW, 0.095 * S, L.rackFrameD, 0.038 * S, 0.062 * S, 0.008 * S, { upAxis: '+y' }), matWood));
        rackFrame.position.set(0, rackTopY + 0.030 * S, L.rackPostZ);
        rackGroup.add(rackFrame);

        const rackTrim = makeMesh('bar_rack_brass_trim', makeRoundedBox(rackFrameW + 0.022 * S, 0.022 * S, L.rackFrameD + 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
        rackTrim.position.set(0, rackTopY - 0.014 * S, L.rackPostZ);
        rackGroup.add(rackTrim);

        // Inverted hanging stemmed wine glasses under the rack
        const glassGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.034 * S, 0.008 * S], [0.006 * S, 0.014 * S],
            [0.006 * S, 0.088 * S], [0.036 * S, 0.125 * S], [0.038 * S, 0.175 * S], [0.032 * S, 0.175 * S],
            [0.030 * S, 0.128 * S], [0, 0.095 * S]
        ], 10);
        const glassCount = 4;
        for (let i = 0; i < glassCount; i++) {
            const gx = -L.rackPostX * 0.62 + (L.rackPostX * 1.24 * i) / (glassCount - 1);
            makeStrutBetween(
                `bar_glass_rail_${i + 1}`,
                [gx, rackTopY - 0.024 * S, L.rackPostZ - L.rackFrameD * 0.40],
                [gx, rackTopY - 0.024 * S, L.rackPostZ + L.rackFrameD * 0.40],
                0.006 * S, matBrass, { parent: rackGroup, embed: 0.008 * S, radialSeg: 6 }
            );
            const wineGlass = makeMesh(`bar_hanging_glass_${i + 1}`, glassGeo, matGlass, false);
            wineGlass.position.set(gx, rackTopY - 0.028 * S, L.rackPostZ + (i % 2 === 0 ? -0.05 * S : 0.05 * S));
            rackGroup.add(wineGlass);
        }
        glassGeo.dispose();

        // Twin suspended warm brass pendant lamps
        const shadeGeo = makeLatheProfile([
            [0, 0.12 * S], [0.026 * S, 0.12 * S], [0.044 * S, 0.085 * S],
            [0.105 * S, 0], [0.092 * S, 0], [0.036 * S, 0.078 * S], [0, 0.082 * S]
        ], 14);
        const bulbGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const px = sgn * (L.rackPostX * 0.42);
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `bar_pendant_rod_${tag}`,
                [px, rackTopY - 0.02 * S, L.rackPostZ + 0.05 * S],
                [px, rackTopY - 0.18 * S, L.rackPostZ + 0.05 * S],
                0.008 * S, matBrass, { parent: rackGroup, embed: 0.010 * S, radialSeg: 8 }
            );
            const shade = markNamedPart(makeMesh(`bar_pendant_shade_${tag}`, shadeGeo, matBrass));
            shade.position.set(px, rackTopY - 0.28 * S, L.rackPostZ + 0.05 * S);
            const bulb = makeMesh(`bar_pendant_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(px, rackTopY - 0.255 * S, L.rackPostZ + 0.05 * S);
            rackGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, L.topZShift], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, L.topZShift + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.barW * 0.34, L.counterH, L.topZShift + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0, L.counterH, L.topZShift + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [L.barW * 0.34, L.counterH, L.topZShift + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(barBodyGroup, { name: 'col_bar_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_bar_overhead_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}