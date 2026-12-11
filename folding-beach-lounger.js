// Asset: folding_beach_lounger | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Reclining backrest (lid_pivot), folding footrest, slide-out drink tray, striped canopy & solar beach lantern

export const meta = {
    id: 'folding_beach_lounger',
    name: 'Folding Beach Lounger',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'reclining_backrest', 'slide_out_tray', 'night_lantern'],
    sceneTags: ['beach', 'lounger', 'chair', 'folding', 'outdoor', 'resort', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_blue', options: ['riviera_blue', 'coral_sunset', 'tropical_palm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.74, min: 0.64, max: 0.86, step: 0.04 },
        hasSunCanopy: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Riviera Beach Lounger', values: { colorway: 'riviera_blue', accentColor: '', widthSpan: 0.74, hasSunCanopy: true, reclineAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sun Chair', values: { colorway: 'tropical_palm', accentColor: '', widthSpan: 0.64, hasSunCanopy: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Resort Cabana Bed', values: { colorway: 'coral_sunset', accentColor: '', widthSpan: 0.86, hasSunCanopy: true, reclineAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Twilight Beach Glow', values: { colorway: 'riviera_blue', accentColor: '#FF9E2C', widthSpan: 0.76, hasSunCanopy: true, reclineAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat Sunbathing Bed', values: { colorway: 'coral_sunset', accentColor: '#00E5FF', widthSpan: 0.80, hasSunCanopy: false, reclineAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['striped_beach_umbrella', 'woven_picnic_cooler', 'wooden_surfboard_rack', 'coastal_tiki_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_blue', 'coral_sunset', 'tropical_palm'], 'riviera_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.64, 0.86, 0.74);
    const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSunCanopy, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        riviera_blue: {
            wood: '#9E6E3E', woodDark: '#744D28',
            fabric: '#2E77C9', stripe: '#FFF6E5', pillow: '#E85D54',
            brass: '#D4A24C', rubber: '#323842', drink: '#49C6E5', glow: '#FF9E2C'
        },
        coral_sunset: {
            wood: '#B6834C', woodDark: '#855A2E',
            fabric: '#E05A47', stripe: '#FFF3DF', pillow: '#2B8E9B',
            brass: '#D9AC54', rubber: '#3A3533', drink: '#FFAA3B', glow: '#FF9E2C'
        },
        tropical_palm: {
            wood: '#8D5E34', woodDark: '#634020',
            fabric: '#368C58', stripe: '#FBF5E4', pillow: '#F2B84B',
            brass: '#C9A45A', rubber: '#2F3633', drink: '#FF6B7B', glow: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: widthSpan * S,
        seatY: 0.38 * S,
        railW: 0.044 * S,
        railH: 0.056 * S,
        seatLen: 0.62 * S,
        hingeZ: -0.22 * S,
        frontHingeZ: 0.36 * S,
        backLen: 0.72 * S,
        footLen: 0.48 * S,
        cushH: 0.068 * S,
        slatThick: 0.018 * S,
        legSpreadZ: 0.06 * S,
        legTopY: 0.355 * S,
        armH: 0.56 * S,
        trayW: 0.24 * S,
        trayD: 0.28 * S,
        trayH: 0.036 * S,
        trayStroke: 0.20 * S,
        rFoot: 0.024 * S,
        rBolster: 0.068 * S,
        rRivet: 0.011 * S,
        rCup: 0.038 * S,
        rLantern: 0.042 * S,
        hasSunCanopy: hasSunCanopy ? 1 : 0,
        reclineAmount
    });

    const halfW = L.seatW * 0.5;
    const innerW = L.seatW - L.railW * 2;
    const smooth = roleProfile.smoothness || 2.35;

    const matWood = makeMat('mat_lounger_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_lounger_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matFabric = makeMat('mat_lounger_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_lounger_pillow', 'secondary_trim', {
        color: pal.pillow, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCream = makeMat('mat_lounger_cream', 'cloth_accent', {
        color: pal.stripe, roughness: 0.85, metalness: 0.02, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_lounger_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_lounger_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lounger_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matDrink = makeMat('mat_lounger_drink', 'primary_surface', {
        color: pal.drink, roughness: 0.22, metalness: 0.04
    });
    const matGlow = makeMat('mat_lounger_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const stripeDecalMat = makeCanvasDecal('decal_cabana_stripes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const stripeCount = 7;
        const sw = w / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            ctx.fillStyle = i % 2 === 0 ? pal.stripe : pal.fabric;
            ctx.fillRect(i * sw, 0, sw + 1, h);
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.setLineDash([]);
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.02, transparent: true });

    const badgeDecalMat = makeCanvasDecal('decal_resort_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUN', w * 0.5, h * 0.40, w * 0.65);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CLUB', w * 0.5, h * 0.64, w * 0.65);
    }, { width: 128, height: 128, roughness: 0.34, metalness: 0.38, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lounger_wood) matByName.mat_lounger_wood.color.set(p.wood);
        if (matByName.mat_lounger_wood_dark) matByName.mat_lounger_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lounger_fabric) matByName.mat_lounger_fabric.color.set(p.fabric);
        if (matByName.mat_lounger_pillow) matByName.mat_lounger_pillow.color.set(p.pillow);
        if (matByName.mat_lounger_cream) matByName.mat_lounger_cream.color.set(p.stripe);
        if (matByName.mat_lounger_brass) matByName.mat_lounger_brass.color.set(p.brass);
        if (matByName.mat_lounger_drink) matByName.mat_lounger_drink.color.set(p.drink);
        if (matByName.mat_lounger_glow) {
            matByName.mat_lounger_glow.color.set(g);
            setDayEmissive(matByName.mat_lounger_glow, g, 0.22);
            setNightEmissive(matByName.mat_lounger_glow, g, 1.55);
        }
    });

    // ---- 1. MAIN FOLDING WOODEN BASE FRAME & LEGS ----
    const frameCenterZ = (L.hingeZ + L.frontHingeZ) * 0.5;
    const frameLen = (L.frontHingeZ - L.hingeZ) + 0.14 * S;
    const railX = halfW - L.railW * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = markNamedPart(makeMesh(
            `lounger_side_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, frameLen, 0.012 * S, 2, smooth)),
            matWood
        ));
        sideRail.position.set(sgn * railX, L.seatY - L.railH * 0.35, frameCenterZ);
        animGroup.add(sideRail);

        // Rear ratchet rack rail (carved under-frame bar for backrest prop bar)
        const rackBar = makeMesh(
            `lounger_ratchet_rail_${tag}`,
            makeRoundedBox(0.024 * S, 0.032 * S, 0.34 * S, 0.006 * S, 1, 2.4),
            matWoodDark
        );
        rackBar.position.set(sgn * (railX - 0.026 * S), L.seatY - 0.044 * S, L.hingeZ - 0.15 * S);
        animGroup.add(rackBar);

        for (let n = 0; n < 4; n++) {
            const notch = makeMesh(
                `lounger_ratchet_tooth_${tag}_${n}`,
                makeRoundedBox(0.028 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.4),
                matBrass
            );
            notch.position.set(sgn * (railX - 0.026 * S), L.seatY - 0.026 * S, L.hingeZ - 0.05 * S - n * 0.072 * S);
            animGroup.add(notch);
        }

        // Front & Rear folding splayed A-frame legs (planted solidly at y = 0)
        const legX = sgn * (railX + 0.014 * S);
        const fTop = [legX, L.legTopY, L.frontHingeZ - 0.04 * S];
        const fBot = [legX + sgn * 0.024 * S, 0.022 * S, L.frontHingeZ + L.legSpreadZ];
        const rTop = [legX, L.legTopY, L.hingeZ + 0.02 * S];
        const rBot = [legX + sgn * 0.024 * S, 0.022 * S, L.hingeZ - 0.24 * S];

        makeStrutBetween(`lounger_leg_front_${tag}`, fTop, fBot, [0.022 * S, 0.018 * S], matWood, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`lounger_leg_rear_${tag}`, rTop, rBot, [0.022 * S, 0.018 * S], matWood, { parent: animGroup, embed: 0.012 * S });
        // Diagonal folding cross-brace
        makeStrutBetween(`lounger_xbrace_${tag}`, [legX, L.legTopY - 0.04 * S, L.hingeZ + 0.05 * S], [legX + sgn * 0.014 * S, 0.14 * S, L.frontHingeZ - 0.02 * S], 0.013 * S, matWoodDark, { parent: animGroup, embed: 0.012 * S });

        // Rubber anti-sand feet at y = 0
        const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.024 * S], [L.rFoot * 0.72, 0.040 * S], [0, 0.040 * S]], 10);
        const footF = makeMesh(`lounger_foot_f_${tag}`, footGeo, matRubber);
        footF.position.set(fBot[0], 0, fBot[2]);
        const footR = makeMesh(`lounger_foot_r_${tag}`, footGeo, matRubber);
        footR.position.set(rBot[0], 0, rBot[2]);
        animGroup.add(footF, footR);
        footGeo.dispose();

        // Sculpted curved wooden armrest & twin stanchions
        const armStanchionF = makeStrutBetween(`lounger_arm_post_f_${tag}`, [sgn * railX, L.seatY - 0.01 * S, L.frontHingeZ - 0.08 * S], [sgn * (railX + 0.01 * S), L.armH - 0.015 * S, L.frontHingeZ - 0.12 * S], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.012 * S });
        const armStanchionR = makeStrutBetween(`lounger_arm_post_r_${tag}`, [sgn * railX, L.seatY - 0.01 * S, L.hingeZ + 0.06 * S], [sgn * (railX + 0.01 * S), L.armH - 0.015 * S, L.hingeZ + 0.04 * S], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.012 * S });
        const armPad = markNamedPart(makeMesh(
            `lounger_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.028 * S, 0.52 * S, 0.012 * S, 2, smooth)),
            matWood
        ));
        armPad.position.set(sgn * (railX + 0.012 * S), L.armH, frameCenterZ - 0.02 * S);
        animGroup.add(armPad);

        // Brass pivot bolts along outer rail
        const boltGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.014 * S], [L.rRivet * 0.55, 0.022 * S], [0, 0.022 * S]], 8);
        for (const [idx, bz] of [L.hingeZ, frameCenterZ, L.frontHingeZ].entries()) {
            const bolt = makeMesh(`lounger_bolt_${tag}_${idx}`, boltGeo, matBrass);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sgn * (railX + L.railW * 0.5 - 0.004 * S), L.seatY - 0.016 * S, bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
        void armStanchionF;
        void armStanchionR;
    }

    // Cross-stretchers linking left & right legs (floor stability & back-3/4 silhouette)
    makeStrutBetween('lounger_stretcher_front', [-(railX + 0.028 * S), 0.14 * S, L.frontHingeZ + 0.02 * S], [railX + 0.028 * S, 0.14 * S, L.frontHingeZ + 0.02 * S], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('lounger_stretcher_rear', [-(railX + 0.028 * S), 0.14 * S, L.hingeZ - 0.14 * S], [railX + 0.028 * S, 0.14 * S, L.hingeZ - 0.14 * S], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('lounger_rear_rack_bar', [-(railX - 0.01 * S), L.seatY - 0.044 * S, L.hingeZ - 0.30 * S], [railX - 0.01 * S, L.seatY - 0.044 * S, L.hingeZ - 0.30 * S], 0.014 * S, matWood, { parent: animGroup, embed: 0.015 * S });

    // Wooden seat slats & plump quilted seat cushion
    for (let i = 0; i < 5; i++) {
        const sz = L.hingeZ + 0.07 * S + i * 0.11 * S;
        const slat = makeMesh(`lounger_seat_slat_${i}`, makeRoundedBox(innerW + 0.024 * S, L.slatThick, 0.072 * S, 0.005 * S, 1, 2.4), matWoodDark);
        slat.position.set(0, L.seatY - 0.010 * S, sz);
        animGroup.add(slat);
    }

    const seatCush = markNamedPart(makeMesh(
        'lounger_seat_cushion',
        makeRoundedBox(innerW + 0.012 * S, L.cushH, L.seatLen - 0.04 * S, 0.028 * S, 3, 2.2),
        matFabric
    ));
    seatCush.position.set(0, L.seatY + L.cushH * 0.42, frameCenterZ);
    animGroup.add(seatCush);
    mountSurfaceDecal('lounger_seat_stripes', seatCush, stripeDecalMat, [innerW * 0.88, (L.seatLen - 0.08 * S) * 0.86], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 2. ARTICULATED RECLINING BACKREST (lid_pivot at rear hinge Z <= 0) ----
    const backAngleRad = (54 - reclineAmount * 42) * (Math.PI / 180);
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatY, L.hingeZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 22] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(lidPivot, 'backrest_offset', { rot: [backAngleRad, 0, 0] });

    const backRailX = halfW - L.railW * 0.62;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(
            `lounger_back_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.86, L.railH * 0.82, L.backLen, 0.010 * S, 2, smooth)),
            matWood
        ));
        stile.position.set(sgn * backRailX, 0, -L.backLen * 0.5);
        backrestOff.add(stile);

        // Brass hinge knuckle at pivot origin
        const knuckle = makeMesh(`lounger_back_hinge_${tag}`, makeRoundedBox(0.032 * S, 0.046 * S, 0.064 * S, 0.010 * S, 1, 2.4), matBrass);
        knuckle.position.set(sgn * (backRailX + 0.012 * S), -0.008 * S, -0.014 * S);
        backrestOff.add(knuckle);
    }

    const headRail = markNamedPart(makeMesh(
        'lounger_head_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.02 * S, L.railH * 0.86, 0.056 * S, 0.014 * S, 2, smooth)),
        matWood
    ));
    headRail.position.set(0, 0, -L.backLen + 0.015 * S);
    backrestOff.add(headRail);
    mountSurfaceDecal('lounger_resort_badge', headRail, badgeDecalMat, [0.042 * S, 0.042 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: backrestOff
    });

    // Rear wooden slats on backrest (rich back-3/4 visual detail)
    for (let i = 0; i < 4; i++) {
        const bz = -0.14 * S - i * 0.145 * S;
        const bSlat = makeMesh(`lounger_back_slat_${i}`, makeRoundedBox(innerW + 0.016 * S, L.slatThick, 0.068 * S, 0.005 * S, 1, 2.4), matWoodDark);
        bSlat.position.set(0, -0.012 * S, bz);
        backrestOff.add(bSlat);
    }

    // Articulated backrest support prop bar (angled down toward rear ratchet rail)
    const propLen = 0.24 * S;
    const propStartZ = -L.backLen * 0.44;
    const propTipY = -Math.sin(backAngleRad) * propLen * 0.92;
    const propTipZ = propStartZ + Math.cos(backAngleRad) * propLen * 0.45;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`lounger_prop_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * (backRailX - 0.02 * S), -0.018 * S, propStartZ], [sgn * (backRailX - 0.02 * S), propTipY, propTipZ], 0.012 * S, matBrass, { parent: backrestOff, embed: 0.010 * S });
    }
    makeStrutBetween('lounger_prop_crossbar', [-(backRailX - 0.01 * S), propTipY, propTipZ], [backRailX - 0.01 * S, propTipY, propTipZ], 0.013 * S, matWoodDark, { parent: backrestOff, embed: 0.012 * S });

    // Quilted backrest cushion + cabana stripes
    const backCush = markNamedPart(makeMesh(
        'lounger_back_cushion',
        makeRoundedBox(innerW + 0.010 * S, L.cushH, L.backLen - 0.08 * S, 0.028 * S, 3, 2.2),
        matFabric
    ));
    backCush.position.set(0, L.cushH * 0.44, -L.backLen * 0.49);
    backrestOff.add(backCush);
    mountSurfaceDecal('lounger_back_stripes', backCush, stripeDecalMat, [innerW * 0.88, (L.backLen - 0.14 * S) * 0.84], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backrestOff
    });

    // Plump tie-on neck bolster pillow with cream piping & straps
    const pillowHalfW = innerW * 0.36;
    const bolsterGeo = makeLatheProfile([
        [0, -pillowHalfW], [L.rBolster * 0.55, -pillowHalfW + 0.02 * S],
        [L.rBolster * 0.96, -pillowHalfW * 0.65], [L.rBolster, 0],
        [L.rBolster * 0.96, pillowHalfW * 0.65], [L.rBolster * 0.55, pillowHalfW - 0.02 * S],
        [0, pillowHalfW]
    ], 14, [1.0, 1.0, 0.78]);
    const bolster = markNamedPart(makeMesh('lounger_neck_bolster', bolsterGeo, matPillow));
    bolster.rotation.z = Math.PI * 0.5;
    bolster.position.set(0, L.cushH * 0.95 + L.rBolster * 0.52, -L.backLen * 0.78);
    bolster.rotation.y = (rand() - 0.5) * 0.04;
    backrestOff.add(bolster);
    bolsterGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapPts = [
            [sgn * pillowHalfW * 0.62, L.cushH * 0.95, -L.backLen * 0.78],
            [sgn * pillowHalfW * 0.62, L.cushH * 0.75, -L.backLen * 0.95],
            [sgn * pillowHalfW * 0.62, -0.022 * S, -L.backLen + 0.015 * S]
        ];
        const strap = makeMesh(`lounger_bolster_strap_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(strapPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.4 }), matCream);
        backrestOff.add(strap);
    }

    // ---- 2B. OPTIONAL FOLDING STRIPED SUN CANOPY (Structure Knob) ----
    if (hasSunCanopy) {
        const canopyPivotY = 0.014 * S;
        const canopyPivotZ = -L.backLen * 0.74;
        const canopyH = 0.34 * S;
        const canopyDepth = 0.38 * S;
        const bowX = backRailX + 0.016 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bowPts = [
                [sgn * bowX, canopyPivotY, canopyPivotZ],
                [sgn * bowX, canopyPivotY + canopyH * 0.62, canopyPivotZ - 0.04 * S],
                [sgn * bowX, canopyPivotY + canopyH, canopyPivotZ + canopyDepth * 0.55]
            ];
            const bow = makeMesh(`lounger_canopy_bow_${tag}`, makeTaperedTube(bowPts, 0.011 * S, 12, 8), matBrass);
            backrestOff.add(bow);
        }
        makeStrutBetween('lounger_canopy_front_bar', [-bowX, canopyPivotY + canopyH, canopyPivotZ + canopyDepth * 0.55], [bowX, canopyPivotY + canopyH, canopyPivotZ + canopyDepth * 0.55], 0.010 * S, matBrass, { parent: backrestOff, embed: 0.008 * S });
        makeStrutBetween('lounger_canopy_rear_bar', [-bowX, canopyPivotY + canopyH * 0.78, canopyPivotZ - 0.09 * S], [bowX, canopyPivotY + canopyH * 0.78, canopyPivotZ - 0.09 * S], 0.010 * S, matBrass, { parent: backrestOff, embed: 0.008 * S });

        const canopyGeo = makeCurvedPatch(L.seatW + 0.02 * S, canopyDepth, 0.016 * S, 0.14, 0.08, { segX: 10, segY: 8 });
        const canopyMesh = markNamedPart(makeMesh('lounger_sun_canopy', canopyGeo, matFabric));
        canopyMesh.rotation.x = -Math.PI * 0.44;
        canopyMesh.position.set(0, canopyPivotY + canopyH * 0.94, canopyPivotZ + canopyDepth * 0.22);
        backrestOff.add(canopyMesh);

        // Cute scalloped front valance trim
        const valance = makeMesh('lounger_canopy_valance', makeRoundedBox(L.seatW + 0.01 * S, 0.055 * S, 0.014 * S, 0.006 * S, 1, 2.4), matCream);
        valance.position.set(0, canopyPivotY + canopyH - 0.024 * S, canopyPivotZ + canopyDepth * 0.55);
        backrestOff.add(valance);
    }

    // ---- 3. ARTICULATED FOLDING FOOTREST (footrest_pivot at front hinge +Z) ----
    const footAngleRad = (14 - reclineAmount * 12) * (Math.PI / 180);
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, L.seatY, L.frontHingeZ], {
        role: 'footrest_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-15, 45] }, defaultOpenRatio: reclineAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_offset', { rot: [footAngleRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fRail = makeMesh(
            `lounger_foot_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.86, L.railH * 0.80, L.footLen, 0.010 * S, 2, smooth)),
            matWood
        );
        fRail.position.set(sgn * backRailX, 0, L.footLen * 0.5);
        footrestOff.add(fRail);
    }

    const footEndBar = makeMesh(
        'lounger_foot_end_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.02 * S, L.railH * 0.82, 0.048 * S, 0.012 * S, 2, smooth)),
        matWood
    );
    footEndBar.position.set(0, 0, L.footLen - 0.016 * S);
    footrestOff.add(footEndBar);

    for (let i = 0; i < 3; i++) {
        const fSlat = makeMesh(`lounger_foot_slat_${i}`, makeRoundedBox(innerW + 0.016 * S, L.slatThick, 0.068 * S, 0.005 * S, 1, 2.4), matWoodDark);
        fSlat.position.set(0, -0.012 * S, 0.11 * S + i * 0.13 * S);
        footrestOff.add(fSlat);
    }

    const footCush = markNamedPart(makeMesh(
        'lounger_foot_cushion',
        makeRoundedBox(innerW + 0.010 * S, L.cushH * 0.92, L.footLen - 0.06 * S, 0.026 * S, 3, 2.2),
        matFabric
    ));
    footCush.position.set(0, L.cushH * 0.40, L.footLen * 0.49);
    footrestOff.add(footCush);
    mountSurfaceDecal('lounger_foot_stripes', footCush, stripeDecalMat, [innerW * 0.88, (L.footLen - 0.12 * S) * 0.82], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: footrestOff
    });

    // Asymmetric rolled beach towel resting across the footrest corner
    const towelGeo = makeLatheProfile([
        [0, -0.16 * S], [0.046 * S, -0.15 * S], [0.052 * S, 0], [0.046 * S, 0.15 * S], [0, 0.16 * S]
    ], 12);
    const towel = makeMesh('lounger_rolled_towel', towelGeo, matCream);
    towel.rotation.set(0, 0.22, Math.PI * 0.5);
    towel.position.set(-innerW * 0.16, L.cushH * 0.88 + 0.042 * S, L.footLen * 0.72);
    footrestOff.add(towel);
    towelGeo.dispose();

    // ---- 4. SLIDE-OUT SIDE DRINK TRAY (prismatic_slide) + TROPICAL DRINK & SOLAR LANTERN ----
    const trayOpen = clamp(0.35 + reclineAmount * 0.55, 0.25, 0.95, 0.5);
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [railX - 0.02 * S, L.seatY - 0.058 * S, 0.08 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.trayStroke] }, defaultOpenRatio: trayOpen
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [trayOpen * L.trayStroke, 0, 0] });

    const trayBox = markNamedPart(makeMesh(
        'lounger_side_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.55, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    trayBox.position.set(L.trayW * 0.22, 0, 0);
    const trayKnob = makeMesh('lounger_tray_knob', makeRoundedBox(0.018 * S, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.5), matBrass);
    trayKnob.position.set(L.trayW * 0.72 + 0.008 * S, 0, 0);
    trayOff.add(trayBox, trayKnob);

    // Tropical iced drink tumbler + bent straw on the slide-out tray
    const cupX = L.trayW * 0.34;
    const cupZ = 0.055 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.72, 0], [L.rCup, 0.115 * S], [L.rCup * 0.92, 0.122 * S], [0, 0.122 * S]
    ], 12);
    const cup = makeMesh('lounger_drink_cup', cupGeo, matDrink);
    cup.position.set(cupX, 0.002 * S, cupZ);
    const cupRim = makeMesh('lounger_drink_lid', makeLatheProfile([[0, 0], [L.rCup * 1.04, 0], [L.rCup * 0.85, 0.024 * S], [0, 0.024 * S]], 12), matGlass, false);
    cupRim.position.set(cupX, 0.116 * S, cupZ);
    const strawPts = [
        [cupX, 0.11 * S, cupZ],
        [cupX + 0.008 * S, 0.175 * S, cupZ],
        [cupX - 0.028 * S, 0.195 * S, cupZ - 0.012 * S]
    ];
    const straw = makeMesh('lounger_drink_straw', makeTaperedTube(strawPts, 0.005 * S, 8, 6), matPillow);
    trayOff.add(cup, cupRim, straw);
    cupGeo.dispose();

    // Compact brass solar beach lantern on rear half of tray (localized nightEmissive focal point)
    const lanX = L.trayW * 0.32;
    const lanZ = -0.068 * S;
    const lanBase = makeMesh('lounger_lantern_base', makeLatheProfile([[0, 0], [L.rLantern, 0], [L.rLantern * 0.92, 0.022 * S], [0, 0.022 * S]], 10), matBrass);
    lanBase.position.set(lanX, 0.002 * S, lanZ);
    const lanCore = makeMesh('lounger_lantern_core', makeLatheProfile([[0, 0], [L.rLantern * 0.45, 0], [L.rLantern * 0.45, 0.068 * S], [0, 0.068 * S]], 10), matGlow, false);
    lanCore.position.set(lanX, 0.020 * S, lanZ);
    const lanGlass = makeMesh('lounger_lantern_glass', makeLatheProfile([[0, 0], [L.rLantern * 0.84, 0], [L.rLantern * 0.84, 0.082 * S], [0, 0.082 * S]], 12), matGlass, false);
    lanGlass.position.set(lanX, 0.020 * S, lanZ);
    const lanCap = makeMesh('lounger_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.55, 0.028 * S], [0, 0.032 * S]], 10), matBrass);
    lanCap.position.set(lanX, 0.098 * S, lanZ);
    trayOff.add(lanBase, lanCore, lanGlass, lanCap);

    // ---- 5. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('seat_point', animGroup, [0, L.seatY + L.cushH * 0.90, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', trayOff, [L.trayW * 0.34, 0.012 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', backrestOff, [0, L.cushH + 0.04 * S, -L.backLen * 0.45], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider([seatCush, footCush], { name: 'col_lounger_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backCush, { name: 'col_lounger_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}