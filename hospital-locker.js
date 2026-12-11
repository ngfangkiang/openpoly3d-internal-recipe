// Asset: hospital_locker | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical Lab Pro double-bay hospital staff locker with articulated doors, sliding scrub drawer, and side sanitizer station.

export const meta = {
    id: 'hospital_locker',
    name: 'Hospital Locker',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['locker', 'hospital', 'clinic', 'medical', 'cabinet', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'sterile_white', 'icu_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.90, min: 0.78, max: 1.06, step: 0.04 },
        hasSideStation: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Mint Locker', values: { colorway: 'clinical_mint', accentColor: '', widthSpan: 0.90, hasSideStation: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ward Locker', values: { colorway: 'sterile_white', accentColor: '', widthSpan: 0.78, hasSideStation: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Staff Bay', values: { colorway: 'icu_navy', accentColor: '', widthSpan: 1.06, hasSideStation: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Open', values: { colorway: 'clinical_mint', accentColor: '#00E5FF', widthSpan: 0.94, hasSideStation: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Sterile Cabinet', values: { colorway: 'sterile_white', accentColor: '#2F6FD6', widthSpan: 0.98, hasSideStation: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_bed', 'medical_crash_cart', 'clinic_exam_desk', 'iv_drip_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'sterile_white', 'icu_navy'], 'clinical_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.78, 1.06, 0.90);
    const hasSideStation = options.hasSideStation !== undefined ? Boolean(options.hasSideStation) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideStation, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: { body: '#DDEEE9', trim: '#3FA796', steel: '#C2CDD8', rubber: '#323A44', scrub: '#2F8F9D', accent: '#C93B4B', glow: '#00E5FF' },
        sterile_white: { body: '#EEF3F7', trim: '#4A8FE7', steel: '#C8D2DC', rubber: '#3A414A', scrub: '#3B7DD8', accent: '#D64550', glow: '#38E8FF' },
        icu_navy: { body: '#3B4F6B', trim: '#63B3ED', steel: '#BCC8D4', rubber: '#252B33', scrub: '#48A9A6', accent: '#F05D5E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.52 * S;
    const legH = 0.11 * S;
    const plinthH = 0.055 * S;
    const lowerH = 0.30 * S;
    const upperH = 1.32 * S;
    const wallT = 0.032 * S;
    const doorT = 0.026 * S;
    const slopeH = 0.11 * S;
    const plinthTopY = legH + plinthH;
    const lowerCenterY = plinthTopY + lowerH * 0.5;
    const upperBotY = plinthTopY + lowerH;
    const upperCenterY = upperBotY + upperH * 0.5;
    const cabTopY = upperBotY + upperH;
    const frontZ = cabD * 0.5;
    const doorW = (cabW - wallT * 2.0 - 0.012 * S) * 0.5;
    const doorH = upperH - wallT * 1.6;

    const L = strictLayout({
        S, cabW, cabD, legH, plinthH, lowerH, upperH, wallT, doorT, slopeH,
        plinthTopY, lowerCenterY, upperBotY, upperCenterY, cabTopY, frontZ,
        recessD: cabD - 0.045 * S,
        doorW, doorH,
        doorHingeX: cabW * 0.5 - wallT * 0.85,
        drawerW: cabW - wallT * 2.4,
        drawerH: lowerH - wallT * 1.8,
        drawerD: cabD - 0.09 * S,
        drawerStroke: 0.30 * S,
        rFootTop: 0.024 * S,
        rFootBot: 0.028 * S,
        rRod: 0.011 * S,
        rBottle: 0.024 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.40, metalness: 0.14, hdrMetalness: 0.30, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_locker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.08
    });
    const matSteel = makeMat('mat_locker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matScrub = makeMat('mat_locker_scrub', 'cloth_accent', {
        color: pal.scrub, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_locker_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.06
    });
    const matGlass = makeMat('mat_locker_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const decalSign = makeCanvasDecal('decal_hospital_sign', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const cx = w * 0.22, cy = h * 0.50, arm = Math.min(w, h) * 0.26;
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(cx - arm * 0.34, cy - arm, arm * 0.68, arm * 2.0);
        ctx.fillRect(cx - arm, cy - arm * 0.34, arm * 2.0, arm * 0.68);
        ctx.fillStyle = '#24303C';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD 04 · PPE', w * 0.42, h * 0.38, w * 0.52);
        ctx.fillStyle = '#526273';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.fillText('STAFF LOCKER', w * 0.42, h * 0.68, w * 0.52);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.02, transparent: false });

    const decalBadge = makeCanvasDecal('decal_locker_badge', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h * 0.34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLINIC BAY A-12', w * 0.5, h * 0.18, w * 0.88);
        ctx.fillStyle = '#1E293B';
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.fillText('DR. H. LIN', w * 0.5, h * 0.68, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_trim) matByName.mat_locker_trim.color.set(p.trim);
        if (matByName.mat_locker_steel) matByName.mat_locker_steel.color.set(p.steel);
        if (matByName.mat_locker_rubber) matByName.mat_locker_rubber.color.set(p.rubber);
        if (matByName.mat_locker_scrub) matByName.mat_locker_scrub.color.set(p.scrub);
        if (matByName.mat_locker_accent) matByName.mat_locker_accent.color.set(p.accent);
        if (matByName.mat_locker_glow) {
            matByName.mat_locker_glow.color.set(g);
            setDayEmissive(matByName.mat_locker_glow, g, 0.35);
            setNightEmissive(matByName.mat_locker_glow, g, 1.60);
        }
    });

    // Base plinth & 4 leveling stainless legs
    const plinth = markNamedPart(makeMesh('locker_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.plinthH, L.cabD + 0.016 * S, 0.012 * S, 2, smooth)), matSteel));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFootBot, 0], [L.rFootBot, 0.018 * S], [L.rFootTop * 0.85, 0.028 * S],
        [L.rFootTop, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 12);
    const padGeo = makeLatheProfile([[0, 0], [L.rFootBot * 1.06, 0], [L.rFootBot * 1.06, 0.016 * S], [0, 0.016 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.065 * S);
            const fz = sz * (L.cabD * 0.5 - 0.065 * S);
            const leg = markNamedPart(makeMesh(`locker_leg_${tag}`, footGeo, matSteel));
            leg.position.set(fx, 0, fz);
            const pad = makeMesh(`locker_foot_pad_${tag}`, padGeo, matRubber);
            pad.position.set(fx, 0, fz);
            animGroup.add(leg, pad);
        }
        makeStrutBetween(`locker_base_rail_${sx > 0 ? 'l' : 'r'}`, [sx * (L.cabW * 0.5 - 0.065 * S), L.legH * 0.55, -L.cabD * 0.5 + 0.065 * S], [sx * (L.cabW * 0.5 - 0.065 * S), L.legH * 0.55, L.cabD * 0.5 - 0.065 * S], 0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    }
    footGeo.dispose(); padGeo.dispose();

    // Lower recessed drawer bay & upper recessed locker shell
    const lowerCarcass = markNamedPart(makeMesh('locker_lower_bay', makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.wallT, L.recessD, 0.010 * S, { upAxis: '+z' }), matBody));
    lowerCarcass.position.set(0, L.lowerCenterY, 0);
    const upperCarcass = markNamedPart(makeMesh('locker_upper_shell', makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallT, L.recessD, 0.012 * S, { upAxis: '+z' }), matBody));
    upperCarcass.position.set(0, L.upperCenterY, 0);
    animGroup.add(lowerCarcass, upperCarcass);

    // Recessed interior divider, shelves, coat rod, interior LED bar & clinical props
    const innerD = L.recessD - 0.022 * S;
    const innerZ = L.frontZ - L.recessD + innerD * 0.5 + 0.008 * S;
    const divider = markNamedPart(makeMesh('locker_center_divider', makeRoundedBox(0.022 * S, L.upperH - L.wallT * 2.0 + 0.012 * S, innerD, 0.005 * S, 1, 2.5), matBody));
    divider.position.set(0, L.upperCenterY, innerZ);
    animGroup.add(divider);

    const bayW = (L.cabW - L.wallT * 2.0 - 0.022 * S) * 0.5;
    const shelfGeo = makeRoundedBox(bayW + 0.010 * S, 0.020 * S, innerD - 0.016 * S, 0.005 * S, 1, 2.5);
    const shelfYs = [L.upperBotY + L.upperH * 0.74, L.upperBotY + L.upperH * 0.28];
    for (const sgn of [-1, 1]) {
        const bx = sgn * (bayW * 0.5 + 0.011 * S);
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < shelfYs.length; i++) {
            const shelf = makeMesh(`locker_shelf_${sideTag}_${i + 1}`, shelfGeo, matSteel);
            shelf.position.set(bx, shelfYs[i], innerZ - 0.004 * S);
            animGroup.add(shelf);
        }
        makeStrutBetween(`locker_coat_rod_${sideTag}`, [bx - bayW * 0.46, shelfYs[0] - 0.08 * S, innerZ], [bx + bayW * 0.46, shelfYs[0] - 0.08 * S, innerZ], L.rRod, matSteel, { parent: animGroup, embed: 0.010 * S });
    }
    shelfGeo.dispose();

    // Interior motion-activated LED strip along upper inner ceiling
    const ledHousing = makeMesh('locker_interior_led_bar', makeRoundedBox(L.cabW - L.wallT * 3.0, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5), matRubber);
    ledHousing.position.set(0, L.cabTopY - L.wallT - 0.008 * S, L.frontZ - 0.065 * S);
    const ledGlow = makeMesh('locker_interior_led_glow', makeRoundedBox(L.cabW - L.wallT * 3.6, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
    ledGlow.position.set(0, L.cabTopY - L.wallT - 0.015 * S, L.frontZ - 0.065 * S);
    animGroup.add(ledHousing, ledGlow);

    // Interior storytelling props (folded scrubs, first-aid kit, medicine bottles)
    const scrubStack = makeMesh('locker_interior_scrubs', makeRoundedBox(bayW * 0.64, 0.075 * S, innerD * 0.54, 0.016 * S, 2, 2.2), matScrub);
    scrubStack.position.set(bayW * 0.5 + 0.011 * S, shelfYs[0] + 0.045 * S, innerZ);
    const medKit = makeMesh('locker_interior_firstaid', makeRoundedBox(bayW * 0.58, 0.11 * S, innerD * 0.48, 0.014 * S, 2, 2.4), matAccent);
    medKit.position.set(-(bayW * 0.5 + 0.011 * S), shelfYs[1] + 0.062 * S, innerZ);
    const bottleGeo = makeLatheProfile([[0, 0], [L.rBottle, 0], [L.rBottle, 0.065 * S], [L.rBottle * 0.55, 0.085 * S], [L.rBottle * 0.55, 0.105 * S], [0, 0.105 * S]], 10);
    const bottle1 = makeMesh('locker_med_bottle_1', bottleGeo, matGlass);
    bottle1.position.set(-(bayW * 0.5 + 0.011 * S) - 0.04 * S, shelfYs[0] + 0.008 * S, innerZ + 0.02 * S);
    const bottle2 = makeMesh('locker_med_bottle_2', bottleGeo, matTrim);
    bottle2.position.set(-(bayW * 0.5 + 0.011 * S) + 0.045 * S, shelfYs[0] + 0.008 * S, innerZ - 0.02 * S);
    animGroup.add(scrubStack, medKit, bottle1, bottle2);
    bottleGeo.dispose();

    // Sloped hygienic top hood (extruded along X so slope descends toward +Z)
    const slopePts = [
        [-L.cabD * 0.5, 0],
        [L.cabD * 0.5, 0],
        [L.cabD * 0.5, 0.022 * S],
        [-L.cabD * 0.5, L.slopeH]
    ];
    const slopedHood = markNamedPart(makeMesh('locker_sloped_top', bakeConvexEdgeHighlight(makeBeveledExtrude(slopePts, L.cabW + 0.012 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 })), matTrim));
    slopedHood.position.set(0, L.cabTopY - 0.006 * S, 0);
    animGroup.add(slopedHood);

    // Side gurney bumper rails on both sides
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bumper = makeMesh(`locker_side_bumper_${tag}`, makeRoundedBox(0.022 * S, 0.042 * S, L.cabD - 0.04 * S, 0.009 * S, 2, 2.5), matRubber);
        bumper.position.set(sgn * (L.cabW * 0.5 + 0.008 * S), L.upperBotY + 0.08 * S, 0);
        animGroup.add(bumper);
    }

    // Rear service panel, vent grille & anti-tip brackets (-Z face, zero blank back)
    const rearPanel = markNamedPart(makeMesh('locker_rear_service_panel', makeRecessedPanel(L.cabW - 0.12 * S, L.upperH * 0.72, 0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S), matBody));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.upperCenterY, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`locker_rear_vent_${i + 1}`, makeRoundedBox(L.cabW * 0.54, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
        slat.position.set(0, L.upperCenterY + (0.34 - i * 0.042) * S, -L.cabD * 0.5 - 0.018 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }
    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(`locker_rear_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.056 * S, 0.032 * S, 0.006 * S, 1, 2.5), matSteel);
        bracket.position.set(sgn * (L.cabW * 0.5 - 0.08 * S), L.cabTopY - 0.05 * S, -L.cabD * 0.5 - 0.012 * S);
        animGroup.add(bracket);
    }

    // Hinged Left & Right Doors (+X hinge opens +Y outward; -X hinge opens -Y outward)
    const maxDoorRad = 1.65;
    for (const sgn of [1, -1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, L.upperCenterY, L.frontZ + 0.004 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 108] : [-108, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(pivot, `door_${tag}_offset`, { rot: [0, (isLeft ? 1 : -1) * openAmount * maxDoorRad, 0] });

        const doorPanel = markNamedPart(makeMesh(`locker_door_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.012 * S, 2, smooth)), matBody));
        doorPanel.position.set(-sgn * L.doorW * 0.5, 0, L.doorT * 0.5);
        doorOff.add(doorPanel);

        // Trim accent strip along door top
        const topBand = makeMesh(`locker_door_band_${tag}`, makeRoundedBox(L.doorW - 0.03 * S, 0.038 * S, 0.010 * S, 0.004 * S, 1, 2.5), matTrim);
        topBand.position.set(-sgn * L.doorW * 0.5, L.doorH * 0.5 - 0.045 * S, L.doorT + 0.003 * S);
        doorOff.add(topBand);

        // Upper & lower sculpted louver vent slats
        for (let v = 0; v < 4; v++) {
            const louverTop = makeMesh(`locker_louver_top_${tag}_${v + 1}`, makeRoundedBox(L.doorW * 0.62, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5), matSteel);
            louverTop.position.set(-sgn * L.doorW * 0.5, L.doorH * 0.34 - v * 0.028 * S, L.doorT + 0.005 * S);
            louverTop.rotation.x = -0.28;
            const louverBot = makeMesh(`locker_louver_bot_${tag}_${v + 1}`, makeRoundedBox(L.doorW * 0.62, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5), matSteel);
            louverBot.position.set(-sgn * L.doorW * 0.5, -L.doorH * 0.30 - v * 0.028 * S, L.doorT + 0.005 * S);
            louverBot.rotation.x = -0.28;
            doorOff.add(louverTop, louverBot);
        }

        // Plaque frame mounted cleanly on door outer face + CanvasDecal
        const plaqueW = L.doorW * 0.66;
        const plaqueH = 0.095 * S;
        const plaqueFrame = makeMesh(`locker_plaque_frame_${tag}`, makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.5), matSteel);
        mountOnBounds(plaqueFrame, doorPanel, '+z', 0.002 * S, [0, L.doorH * 0.14, 0], doorOff);
        mountSurfaceDecal(`locker_plaque_decal_${tag}`, plaqueFrame, isLeft ? decalBadge : decalSign, [plaqueW * 0.90, plaqueH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
        });

        // Chunky brushed stainless D-handle + keypad lock module with status LED
        const hx = -sgn * (L.doorW - 0.055 * S);
        const hBar = makeMesh(`locker_handle_bar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.16 * S, 0.020 * S, 0.007 * S, 2, 2.5)), matSteel);
        hBar.position.set(hx, -0.02 * S, L.doorT + 0.032 * S);
        const hPostT = makeMesh(`locker_handle_post_t_${tag}`, makeRoundedBox(0.020 * S, 0.020 * S, 0.034 * S, 0.005 * S, 1, 2.5), matSteel);
        hPostT.position.set(hx, 0.045 * S, L.doorT + 0.016 * S);
        const hPostB = makeMesh(`locker_handle_post_b_${tag}`, makeRoundedBox(0.020 * S, 0.020 * S, 0.034 * S, 0.005 * S, 1, 2.5), matSteel);
        hPostB.position.set(hx, -0.085 * S, L.doorT + 0.016 * S);
        const keypad = makeMesh(`locker_keypad_${tag}`, makeRoundedBox(0.044 * S, 0.074 * S, 0.016 * S, 0.006 * S, 1, 2.5), matRubber);
        keypad.position.set(hx, 0.115 * S, L.doorT + 0.006 * S);
        const statusLed = makeMesh(`locker_led_${tag}`, makeRoundedBox(0.022 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        statusLed.position.set(hx, 0.138 * S, L.doorT + 0.014 * S);
        doorOff.add(hBar, hPostT, hPostB, keypad, statusLed);

        // Exposed barrel hinges
        for (const hy of [L.doorH * 0.36, -L.doorH * 0.36]) {
            const hinge = makeMesh(`locker_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.018 * S, 0.055 * S, 0.022 * S, 0.005 * S, 1, 2.5), matSteel);
            hinge.position.set(0, hy, 0.004 * S);
            doorOff.add(hinge);
        }
    }

    // Lower sliding scrub/supply drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.lowerCenterY, L.frontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bottom_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('locker_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matSteel));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('locker_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, L.doorT, 0.010 * S, 2, smooth)), matBody);
    drawerFront.position.set(0, 0, L.doorT * 0.5);
    const drawerPull = makeMesh('locker_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, 2.5)), matSteel);
    drawerPull.position.set(0, 0.02 * S, L.doorT + 0.016 * S);
    const drawerScrubs = makeMesh('locker_drawer_towels', makeRoundedBox(L.drawerW * 0.72, L.drawerH * 0.52, L.drawerD * 0.64, 0.016 * S, 2, 2.2), matScrub);
    drawerScrubs.position.set(0, -L.drawerH * 0.10, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerScrubs);

    // Optional Side Hygiene Station (Hand Sanitizer Dispenser + Glove Box Rack on +X side)
    if (hasSideStation) {
        const sx = L.cabW * 0.5;
        const backplate = markNamedPart(makeMesh('locker_side_station_plate', makeRoundedBox(0.018 * S, 0.46 * S, 0.24 * S, 0.006 * S, 1, 2.5), matSteel));
        backplate.position.set(sx + 0.006 * S, L.upperCenterY + 0.06 * S, 0.04 * S);
        const dispBody = makeMesh('locker_sanitizer_body', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.21 * S, 0.12 * S, 0.016 * S, 2, 2.4)), matTrim);
        dispBody.position.set(sx + 0.056 * S, L.upperCenterY + 0.16 * S, 0.04 * S);
        const dispWindow = makeMesh('locker_sanitizer_window', makeRoundedBox(0.012 * S, 0.09 * S, 0.045 * S, 0.004 * S, 1, 2.5), matGlass);
        dispWindow.position.set(sx + 0.102 * S, L.upperCenterY + 0.17 * S, 0.04 * S);
        const dispNozzle = makeMesh('locker_sanitizer_nozzle', makeRoundedBox(0.032 * S, 0.030 * S, 0.032 * S, 0.006 * S, 1, 2.5), matRubber);
        dispNozzle.position.set(sx + 0.062 * S, L.upperCenterY + 0.045 * S, 0.04 * S);
        const dripTray = makeMesh('locker_sanitizer_tray', makeRoundedBox(0.11 * S, 0.018 * S, 0.13 * S, 0.006 * S, 1, 2.5), matRubber);
        dripTray.position.set(sx + 0.060 * S, L.upperCenterY - 0.03 * S, 0.04 * S);
        const gloveBox = makeMesh('locker_glove_box', makeRoundedBox(0.085 * S, 0.13 * S, 0.21 * S, 0.010 * S, 2, 2.4), matScrub);
        gloveBox.position.set(sx + 0.052 * S, L.upperCenterY - 0.11 * S, 0.04 * S);
        animGroup.add(backplate, dispBody, dispWindow, dispNozzle, dripTray, gloveBox);
    }

    // Standard Sockets & Collider
    addSocket('interior_socket', animGroup, [bayW * 0.5 + 0.011 * S, shelfYs[1] + 0.012 * S, innerZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [bayW * 0.5 + 0.011 * S, shelfYs[0] + 0.012 * S, innerZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [-(bayW * 0.5 + 0.011 * S), shelfYs[0] + 0.012 * S, innerZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', drawerOff, [0, 0.01 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.cabTopY + L.slopeH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_locker_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}