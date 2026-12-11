// Asset: urban_gun_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban tactical retail gun display counter with vitrine showcase, outward rear service doors, sliding supply drawer & optional POS terminal.

export const meta = {
    id: 'urban_gun_counter',
    name: 'Urban Gun Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_counter', 'glass_display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['gun_counter', 'armory', 'retail', 'shop', 'urban', 'tactical', 'display_case', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'mahogany_armory', 'cyber_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.25, step: 0.20 },
        hasPosTerminal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Slate Counter', values: { colorway: 'tactical_slate', accentColor: '', widthSpan: 1.85, hasPosTerminal: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Armory Case', values: { colorway: 'mahogany_armory', accentColor: '', widthSpan: 1.45, hasPosTerminal: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Cyber Armory', values: { colorway: 'cyber_steel', accentColor: '', widthSpan: 2.25, hasPosTerminal: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Showcase', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', widthSpan: 2.05, hasPosTerminal: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Mahogany Display', values: { colorway: 'mahogany_armory', accentColor: '#00E5FF', widthSpan: 1.65, hasPosTerminal: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_wall_gun_rack', 'armory_ammo_crate_stack', 'bulletproof_shop_safe', 'urban_security_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'mahogany_armory', 'cyber_steel'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.25, 1.85);
    const hasPosTerminal = options.hasPosTerminal !== undefined ? Boolean(options.hasPosTerminal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPosTerminal, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: {
            body: '#3C434E', trim: '#B8C4D0', dark: '#242830', foam: '#2E3A36',
            brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C', propBody: '#4B535E'
        },
        mahogany_armory: {
            body: '#6E4229', trim: '#D4A24C', dark: '#2E2420', foam: '#4A2B2B',
            brass: '#E0B25A', rubber: '#2C2724', glow: '#FFD27A', propBody: '#3E454E'
        },
        cyber_steel: {
            body: '#525C6B', trim: '#C6D4E2', dark: '#1E232B', foam: '#243547',
            brass: '#7FA6C4', rubber: '#22262E', glow: '#00E5FF', propBody: '#353C47'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterD = 0.68 * S;
    const counterH = 0.84 * S;
    const plinthH = 0.095 * S;
    const baseH = 0.365 * S;
    const deckY = plinthH + baseH;
    const caseH = 0.335 * S;
    const topThick = 0.045 * S;
    const sideWallT = 0.048 * S;
    const caseW = counterW * (hasPosTerminal ? 0.66 : 0.92);
    const caseCenterX = hasPosTerminal ? -(counterW - caseW) * 0.5 + 0.03 * S : 0;
    const drawerW = (hasPosTerminal ? (counterW - caseW - 0.10 * S) : counterW * 0.40);

    const L = strictLayout({
        S, counterW, counterD, counterH, plinthH, baseH, deckY, caseH, topThick,
        sideWallT, caseW, caseCenterX,
        caseInnerW: caseW - sideWallT * 2,
        caseMidY: deckY + caseH * 0.5,
        drawerW: Math.max(0.36 * S, drawerW),
        drawerH: 0.24 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.30 * S,
        rFoot: 0.028 * S,
        rRivet: 0.008 * S,
        rLock: 0.014 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_counter_body', colorway === 'mahogany_armory' ? 'wood_natural' : 'primary_surface', {
        color: pal.body,
        roughness: colorway === 'mahogany_armory' ? 0.68 : 0.56,
        metalness: colorway === 'mahogany_armory' ? 0.04 : 0.16,
        microKind: colorway === 'mahogany_armory' ? 'wood' : 'panel_lines'
    });
    const matDark = makeMat('mat_counter_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matTrim = makeMat('mat_counter_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_counter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoam = makeMat('mat_display_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_counter_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPropMetal = makeMat('mat_prop_metal', 'metal_hardware', {
        color: pal.propBody, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_counter_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const decalSignMat = makeCanvasDecal('mat_sign_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1D222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#8FA0B5';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(72, h * 0.5, 28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(72, h * 0.5 - 38); ctx.lineTo(72, h * 0.5 + 38);
        ctx.moveTo(34, h * 0.5); ctx.lineTo(110, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#F2F5F9';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO ARMORY', 124, h * 0.40, w - 152);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('TACTICAL SUPPLY · COUNTER 04', 126, h * 0.70, w - 154);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.28, transparent: false });

    const decalPosMat = makeCanvasDecal('mat_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0F1822';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2E40';
        ctx.fillRect(14, 14, w - 28, 48);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARMORY POS // v4.2', 26, 38, w - 52);
        const rows = [
            ['CARBINE MK-IV', 'IN STOCK', 0.82],
            ['SIDEARM COMPACT', 'IN STOCK', 0.65],
            ['OPTIC MODULE X2', 'LOW QTY', 0.34]
        ];
        rows.forEach((row, idx) => {
            const ry = 92 + idx * 62;
            ctx.fillStyle = '#182432';
            ctx.fillRect(18, ry, w - 36, 48);
            ctx.fillStyle = '#E6F1FA';
            ctx.font = 'bold 20px monospace';
            ctx.fillText(row[0], 30, ry + 24, 240);
            ctx.fillStyle = idx === 2 ? '#FF9E2C' : '#52E5A8';
            ctx.fillText(row[1], 295, ry + 24, 110);
            ctx.fillStyle = '#25394D';
            ctx.fillRect(410, ry + 16, 72, 16);
            ctx.fillStyle = idx === 2 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(410, ry + 16, Math.round(72 * row[2]), 16);
        });
        ctx.fillStyle = '#23384D';
        ctx.fillRect(18, h - 46, w - 36, 30);
        ctx.fillStyle = '#B8D4E8';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('LICENSE VERIFIED · READY TO SCAN', 30, h - 31, w - 60);
    }, {
        width: 512, height: 320, roughness: 0.16, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_dark) matByName.mat_counter_dark.color.set(p.dark);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
        if (matByName.mat_display_foam) matByName.mat_display_foam.color.set(p.foam);
        if (matByName.mat_prop_metal) matByName.mat_prop_metal.color.set(p.propBody);
        if (matByName.mat_counter_led) {
            matByName.mat_counter_led.color.set(g);
            setDayEmissive(matByName.mat_counter_led, g, 0.28);
            setNightEmissive(matByName.mat_counter_led, g, 1.50);
        }
        if (matByName.mat_pos_screen) {
            setDayEmissive(matByName.mat_pos_screen, g, 0.32);
            setNightEmissive(matByName.mat_pos_screen, g, 1.15);
        }
    });

    // ---- 1. Heavy Recessed Toe-Kick Plinth & Corner Feet ----
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.counterW - 0.06 * S, L.plinthH, L.counterD - 0.06 * S, 0.012 * S, 2, L.smooth), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const kickStrip = makeMesh('counter_kick_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.04 * S, L.plinthH * 0.62, 0.014 * S, 0.004 * S, 1, 2.5)), matTrim);
    kickStrip.position.set(0, L.plinthH * 0.45, (L.counterD - 0.06 * S) * 0.5 + 0.006 * S);
    animGroup.add(kickStrip);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 1.12, 0.022 * S], [L.rFoot * 0.85, 0.036 * S], [0, 0.036 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            ft.position.set(sx * (L.counterW * 0.5 - 0.07 * S), 0, sz * (L.counterD * 0.5 - 0.07 * S));
            animGroup.add(ft);
        }
    }
    footGeo.dispose();

    // ---- 2. Armored Lower Cabinet Core & Front Wainscoting ----
    const lowerCore = markNamedPart(makeMesh('counter_lower_body', makeRoundedBox(L.counterW - 0.016 * S, L.baseH, L.counterD - 0.04 * S, 0.014 * S, 2, L.smooth), matBody));
    lowerCore.position.set(0, L.plinthH + L.baseH * 0.5, 0);
    animGroup.add(lowerCore);

    const bayCount = widthSpan >= 2.0 ? 3 : 2;
    const bayGap = 0.036 * S;
    const bayW = (L.counterW - 0.14 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.baseH - 0.056 * S;
    const frontFaceZ = (L.counterD - 0.04 * S) * 0.5;
    let centerBayMesh = null;

    for (let i = 0; i < bayCount; i++) {
        const bx = -(L.counterW - 0.14 * S) * 0.5 + bayW * 0.5 + i * (bayW + bayGap);
        const bay = makeMesh(`front_wainscot_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matBody);
        bay.position.set(bx, L.plinthH + L.baseH * 0.5, frontFaceZ + 0.008 * S);
        animGroup.add(bay);
        if (i === Math.floor(bayCount / 2)) centerBayMesh = bay;
    }

    // Corner armored pilasters + chunky rivets on front and sides
    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.008 * S], [L.rRivet * 0.6, 0.012 * S], [0, 0.012 * S]], 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pil = makeMesh(`front_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.baseH + 0.012 * S, 0.042 * S, 0.008 * S, 2, 2.5)), matDark);
        pil.position.set(sx * (L.counterW * 0.5 - 0.032 * S), L.plinthH + L.baseH * 0.5, frontFaceZ + 0.010 * S);
        animGroup.add(pil);
        for (const ry of [L.plinthH + 0.055 * S, L.deckY - 0.055 * S]) {
            const rv = makeMesh(`pilaster_rivet_${tag}_${ry > 0.25 * S ? 't' : 'b'}`, rivetGeo, matBrass);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(sx * (L.counterW * 0.5 - 0.032 * S), ry, frontFaceZ + 0.029 * S);
            animGroup.add(rv);
        }
        const sidePanel = makeMesh(`side_armor_panel_${tag}`, makeRecessedPanel(0.026 * S, bayH, L.counterD - 0.14 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matBody);
        sidePanel.position.set(sx * (L.counterW * 0.5 - 0.006 * S), L.plinthH + L.baseH * 0.5, 0);
        animGroup.add(sidePanel);
    }

    // Front Signboard Plaque mounted strictly IN FRONT of wainscoting via mountOnBounds + mountSurfaceDecal
    const plaqueW = Math.min(0.62 * S, bayW * 0.88);
    const plaqueH = 0.19 * S;
    const plaqueFrame = markNamedPart(makeMesh('front_armory_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, 2.5)), matDark));
    mountOnBounds(plaqueFrame, centerBayMesh || lowerCore, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('decal_front_sign', plaqueFrame, decalSignMat, [plaqueW * 0.92, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Mid-belt horizontal brushed steel molding
    const beltTrim = markNamedPart(makeMesh('counter_mid_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.016 * S, 0.032 * S, L.counterD + 0.012 * S, 0.008 * S, 2, 2.5)), matTrim));
    beltTrim.position.set(0, L.deckY, 0);
    animGroup.add(beltTrim);

    // ---- 3. Rear Lower Cubby & Prismatic Sliding Supply Drawer (-Z Clerk Side) ----
    const rearFaceZ = -frontFaceZ;
    const cubbyW = L.counterW - L.drawerW - 0.16 * S;
    const cubbyX = -L.counterW * 0.5 + 0.06 * S + cubbyW * 0.5;
    const rearCubby = markNamedPart(makeMesh('rear_storage_cubby', makeRecessedPanel(cubbyW, L.baseH - 0.05 * S, 0.16 * S, 0.026 * S, 0.135 * S, 0.006 * S, { upAxis: '-z' }), matDark));
    rearCubby.position.set(cubbyX, L.plinthH + L.baseH * 0.5, rearFaceZ + 0.065 * S);
    animGroup.add(rearCubby);

    // Supply boxes tucked inside the open rear cubby
    for (let b = 0; b < 2; b++) {
        const sBox = makeMesh(`rear_supply_box_${b + 1}`, makeRoundedBox(0.18 * S, 0.095 * S, 0.11 * S, 0.008 * S, 1, 2.5), b === 0 ? matFoam : matBrass);
        sBox.position.set(cubbyX - cubbyW * 0.22 + b * 0.21 * S, L.plinthH + 0.08 * S, rearFaceZ + 0.045 * S);
        sBox.rotation.y = b === 0 ? 0.05 : -0.06;
        animGroup.add(sBox);
    }

    // Rear Sliding Drawer (slides OUTWARD toward -Z)
    const drawerX = L.counterW * 0.5 - L.drawerW * 0.5 - 0.06 * S;
    const drawerY = L.plinthH + L.baseH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_rear_pivot', animGroup, [drawerX, drawerY, rearFaceZ - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_rear_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rear_drawer_box', makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.016 * S, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matDark));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('rear_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matBody);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerHandle = makeMesh('rear_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matTrim);
    drawerHandle.position.set(0, 0, -0.028 * S);
    const drawerAmmo = makeMesh('rear_drawer_ammo_tray', makeRoundedBox(L.drawerW * 0.55, 0.065 * S, 0.16 * S, 0.008 * S, 1, 2.5), matBrass);
    drawerAmmo.position.set(0, -L.drawerH * 0.16, 0.16 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerAmmo);

    // ---- 4. Upper Glass Vitrine Showcase & Right POS Deck ----
    const postW = 0.036 * S;
    const caseHalfW = L.caseW * 0.5;
    const caseHalfD = (L.counterD - 0.04 * S) * 0.5;
    const postPositions = [
        [L.caseCenterX - caseHalfW + postW * 0.5, caseHalfD - postW * 0.5, 'fl'],
        [L.caseCenterX + caseHalfW - postW * 0.5, caseHalfD - postW * 0.5, 'fr'],
        [L.caseCenterX - caseHalfW + postW * 0.5, -caseHalfD + postW * 0.5, 'bl'],
        [L.caseCenterX + caseHalfW - postW * 0.5, -caseHalfD + postW * 0.5, 'br']
    ];
    for (const [px, pz, tag] of postPositions) {
        const post = makeMesh(`vitrine_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(postW, L.caseH, postW, 0.007 * S, 2, 2.5)), matDark);
        post.position.set(px, L.caseMidY, pz);
        animGroup.add(post);
    }

    // Perimeter Top Frame around the Glass Showcase (leaves center open for top viewing glass)
    const railH = L.topThick;
    const railW = 0.044 * S;
    const topY = L.counterH - railH * 0.5;
    const topFrontBar = markNamedPart(makeMesh('vitrine_top_front_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.012 * S, railH, railW, 0.009 * S, 2, 2.5)), matDark));
    topFrontBar.position.set(L.caseCenterX, topY, caseHalfD - railW * 0.5 + 0.004 * S);
    const topRearBar = makeMesh('vitrine_top_rear_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.012 * S, railH, railW, 0.009 * S, 2, 2.5)), matDark);
    topRearBar.position.set(L.caseCenterX, topY, -caseHalfD + railW * 0.5 - 0.004 * S);
    animGroup.add(topFrontBar, topRearBar);

    for (const sx of [-1, 1]) {
        const sideBar = makeMesh(`vitrine_top_side_rail_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(railW, railH, L.counterD - 0.04 * S - railW * 1.9, 0.008 * S, 2, 2.5)), matDark);
        sideBar.position.set(L.caseCenterX + sx * (caseHalfW - railW * 0.5 + 0.004 * S), topY, 0);
        animGroup.add(sideBar);
    }

    // Glass Panes (Front, Left, Right, Top — FrontSide, depthWrite: false, stepped inward from frame)
    const glassT = 0.010 * S;
    const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.caseW - postW * 1.9, L.caseH - 0.018 * S, glassT, 0.003 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(L.caseCenterX, L.caseMidY, caseHalfD - postW * 0.5);
    const topGlass = markNamedPart(makeMesh('vitrine_glass_top', makeRoundedBox(L.caseW - railW * 1.85, glassT, L.counterD - 0.04 * S - railW * 1.85, 0.003 * S, 1, 2.5), matGlass, false));
    topGlass.position.set(L.caseCenterX, L.counterH - railH * 0.42, 0);
    animGroup.add(frontGlass, topGlass);

    for (const sx of [-1, 1]) {
        const sideGlass = makeMesh(`vitrine_glass_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(glassT, L.caseH - 0.018 * S, L.counterD - 0.04 * S - postW * 1.9, 0.003 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(L.caseCenterX + sx * (caseHalfW - postW * 0.5), L.caseMidY, 0);
        animGroup.add(sideGlass);
    }

    // Localized LED Showcase Light Strip tucked under top-front lip
    const ledBar = markNamedPart(makeMesh('vitrine_led_strip', makeRoundedBox(L.caseW - postW * 2.4, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false));
    ledBar.position.set(L.caseCenterX, L.counterH - railH - 0.008 * S, caseHalfD - railW * 0.85);
    animGroup.add(ledBar);

    // ---- 5. Interior Angled Tactical Foam Display Deck & Stylized Replica Props ----
    const innerDeck = markNamedPart(makeMesh('vitrine_foam_deck', makeRoundedBox(L.caseW - postW * 2.1, 0.024 * S, L.counterD - 0.14 * S, 0.008 * S, 1, 2.5), matFoam));
    innerDeck.position.set(L.caseCenterX, L.deckY + 0.022 * S, 0);
    animGroup.add(innerDeck);

    const riser = makeMesh('vitrine_display_riser', makeRoundedBox(L.caseW - postW * 2.6, 0.048 * S, 0.28 * S, 0.010 * S, 2, 2.4), matFoam);
    riser.position.set(L.caseCenterX, L.deckY + 0.072 * S, -0.04 * S);
    riser.rotation.x = 0.24;
    animGroup.add(riser);

    // Stylized chunky game-prop silhouettes resting cleanly on cradles inside the glass case
    const slotCount = L.caseW >= 1.30 * S ? 3 : 2;
    const slotSpan = (L.caseW - 0.28 * S) / slotCount;
    for (let k = 0; k < slotCount; k++) {
        const sx = L.caseCenterX - (slotCount - 1) * 0.5 * slotSpan + k * slotSpan;
        const propGrp = makeGroup(`display_prop_slot_${k + 1}`);
        propGrp.position.set(sx, L.deckY + 0.118 * S, -0.04 * S);
        propGrp.rotation.x = 0.24;

        // Twin display cradle stands
        for (const cx of [-0.08 * S, 0.08 * S]) {
            const stand = makeMesh(`display_cradle_${k + 1}_${cx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.042 * S, 0.046 * S, 0.004 * S, 1, 2.5), matBrass);
            stand.position.set(cx, -0.016 * S, 0);
            propGrp.add(stand);
        }
        // Chunky stylized receiver + barrel + grip + optic block
        const recLen = (k === 1 ? 0.28 : 0.22) * S;
        const receiver = makeMesh(`display_replica_body_${k + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(recLen, 0.048 * S, 0.036 * S, 0.008 * S, 2, 2.5)), matPropMetal);
        receiver.position.set(0, 0.016 * S, 0);
        const barrel = makeMesh(`display_replica_barrel_${k + 1}`, makeRoundedBox(recLen * 0.45, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matTrim);
        barrel.position.set(recLen * 0.58, 0.022 * S, 0);
        const grip = makeMesh(`display_replica_grip_${k + 1}`, makeRoundedBox(0.036 * S, 0.068 * S, 0.028 * S, 0.006 * S, 1, 2.5), matRubber);
        grip.position.set(-recLen * 0.26, -0.016 * S, 0);
        grip.rotation.z = -0.26;
        const optic = makeMesh(`display_replica_optic_${k + 1}`, makeRoundedBox(0.068 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBrass);
        optic.position.set(0.01 * S, 0.048 * S, 0);
        propGrp.add(receiver, barrel, grip, optic);
        animGroup.add(propGrp);

        // Small price tag plaque in front of each cradle
        const tag = makeMesh(`display_price_tag_${k + 1}`, makeRoundedBox(0.068 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.5), matTrim);
        tag.position.set(sx, L.deckY + 0.046 * S, 0.16 * S);
        tag.rotation.x = -0.45;
        animGroup.add(tag);
    }

    // ---- 6. Outward-Swinging Rear Glass Service Doors (-Z Face) ----
    const doorW = (L.caseW - postW * 2) * 0.5 - 0.006 * S;
    const doorH = L.caseH - 0.022 * S;
    const doorT = 0.024 * S;
    const doorZ = -caseHalfD + postW * 0.5;
    const doorSpecs = [
        { tag: 'l', hingeX: L.caseCenterX + caseHalfW - postW, dirX: -1, limits: [-105, 0], openSign: -1 },
        { tag: 'r', hingeX: L.caseCenterX - caseHalfW + postW, dirX: 1, limits: [0, 105], openSign: 1 }
    ];
    const lockGeo = makeLatheProfile([[0, 0], [L.rLock, 0], [L.rLock, 0.016 * S], [L.rLock * 0.7, 0.020 * S], [0, 0.020 * S]], 10);
    for (const ds of doorSpecs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${ds.tag}_pivot`, animGroup, [ds.hingeX, L.caseMidY, doorZ], {
            role: 'service_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: ds.limits }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${ds.tag}_open_offset`, { rot: [0, ds.openSign * openAmount * 1.15, 0] });
        const dFrame = markNamedPart(makeMesh(`rear_door_frame_${ds.tag}`, makeRecessedPanel(doorW, doorH, doorT, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matDark));
        dFrame.position.set(ds.dirX * doorW * 0.5, 0, 0);
        const dHandle = makeMesh(`rear_door_handle_${ds.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matTrim);
        dHandle.position.set(ds.dirX * (doorW - 0.042 * S), 0, -doorT * 0.5 - 0.010 * S);
        const dLock = makeMesh(`rear_door_lock_${ds.tag}`, lockGeo, matBrass);
        dLock.rotation.x = -Math.PI * 0.5;
        dLock.position.set(ds.dirX * (doorW - 0.042 * S), -doorH * 0.28, -doorT * 0.5);
        dOff.add(dFrame, dHandle, dLock);
    }
    lockGeo.dispose();

    // ---- 7. Right-Side Solid Countertop Deck & Optional Rugged POS Terminal ----
    if (hasPosTerminal) {
        const deckW = L.counterW - L.caseW - 0.04 * S;
        const deckX = L.counterW * 0.5 - deckW * 0.5;
        const posPedestal = markNamedPart(makeMesh('pos_counter_pedestal', makeRoundedBox(deckW, L.caseH + L.topThick, L.counterD - 0.02 * S, 0.014 * S, 2, L.smooth), matBody));
        posPedestal.position.set(deckX, L.deckY + (L.caseH + L.topThick) * 0.5, 0);
        animGroup.add(posPedestal);

        const workMat = makeMesh('counter_work_mat', makeRoundedBox(deckW - 0.06 * S, 0.010 * S, L.counterD - 0.14 * S, 0.004 * S, 1, 2.6), matRubber);
        workMat.position.set(deckX, L.counterH + 0.005 * S, 0.02 * S);
        animGroup.add(workMat);

        // Rugged POS Terminal angled slightly for clerk readability + customer price readout
        const posX = deckX + 0.02 * S;
        const posZ = -0.08 * S;
        const posBase = makeMesh('pos_terminal_base', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.032 * S, 0.18 * S, 0.008 * S, 2, 2.5)), matDark);
        posBase.position.set(posX, L.counterH + 0.022 * S, posZ);
        animGroup.add(posBase);
        makeStrutBetween('pos_terminal_neck', [posX, L.counterH + 0.030 * S, posZ], [posX, L.counterH + 0.145 * S, posZ - 0.01 * S], 0.020 * S, matTrim, { parent: animGroup, embed: 0.012 * S });

        const posScreenBody = markNamedPart(makeMesh('pos_terminal_screen', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.19 * S, 0.036 * S, 0.010 * S, 2, 2.5)), matDark));
        posScreenBody.position.set(posX, L.counterH + 0.20 * S, posZ - 0.01 * S);
        posScreenBody.rotation.set(-0.28, -0.22, 0);
        animGroup.add(posScreenBody);
        mountSurfaceDecal('decal_pos_screen', posScreenBody, decalPosMat, [0.245 * S, 0.155 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: posScreenBody
        });

        // Barcode scanner & card reader beside the POS
        const cardReader = makeMesh('pos_card_reader', makeRoundedBox(0.085 * S, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.5), matDark);
        cardReader.position.set(deckX - deckW * 0.22, L.counterH + 0.026 * S, 0.12 * S);
        cardReader.rotation.x = 0.22;
        const cardSlotLed = makeMesh('pos_card_led', makeRoundedBox(0.056 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
        cardSlotLed.position.set(deckX - deckW * 0.22, L.counterH + 0.044 * S, 0.16 * S);
        animGroup.add(cardReader, cardSlotLed);
    }

    // Asymmetric left-side tabletop clipboard/ledger tray for top-down & silhouette interest
    const trayX = L.caseCenterX - caseHalfW + 0.16 * S;
    const counterTray = makeMesh('counter_top_tray', makeRecessedPanel(0.22 * S, 0.022 * S, 0.16 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matDark);
    counterTray.position.set(trayX, L.counterH + 0.011 * S, 0.04 * S);
    counterTray.rotation.y = 0.12;
    const trayPad = makeMesh('counter_tray_liner', makeRoundedBox(0.18 * S, 0.006 * S, 0.12 * S, 0.003 * S, 1, 2.5), matBrass);
    trayPad.position.set(trayX, L.counterH + 0.014 * S, 0.04 * S);
    trayPad.rotation.y = 0.12;
    animGroup.add(counterTray, trayPad);
    rivetGeo.dispose();

    // ---- 8. Strongly-Bound Sockets & Analytical Collider ----
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.caseCenterX, L.deckY + 0.06 * S, 0], [0, 0, 0], { accepts: ['weapon_ranged', 'weapon_melee', 'pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [L.caseCenterX + 0.22 * S, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_urban_gun_counter', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}