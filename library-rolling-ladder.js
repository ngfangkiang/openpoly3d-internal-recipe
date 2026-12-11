// Asset: library_rolling_ladder | Pack: interior | OpenPoly3D V1.0 Recipe
// Classic hardwood & brass library rolling ladder with grooved top rail rollers, caster wheels, foot brake, hinged book-rest tray, and clip-on banker's reading lamp.

export const meta = {
    id: 'library_rolling_ladder',
    name: 'Library Rolling Ladder',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['climbing_ladder', 'rolling_rail_carriage', 'foldable_book_tray', 'foot_brake_lever'],
    sceneTags: ['library', 'ladder', 'rolling', 'furniture', 'study', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_iron', 'walnut_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 5, max: 7, step: 1 },
        hasHandrails: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Mahogany & Brass Classic', values: { colorway: 'mahogany_brass', accentColor: '', stepCount: 6, hasHandrails: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Step Ladder', values: { colorway: 'oak_iron', accentColor: '', stepCount: 5, hasHandrails: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Archive 7-Step', values: { colorway: 'walnut_emerald', accentColor: '', stepCount: 7, hasHandrails: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Reading Lamp', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', stepCount: 6, hasHandrails: true, openAmount: 0.6, nightMode: true, scale: 0.96 } },
        alt_silhouette: { label: 'Minimalist Oak Rail', values: { colorway: 'oak_iron', accentColor: '#48D1CC', stepCount: 6, hasHandrails: false, openAmount: 0.3, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['grand_oak_bookcase', 'library_reading_desk', 'brass_bankers_lamp', 'tufted_reading_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_iron', 'walnut_emerald'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepCount = clampInt(options.stepCount, 5, 7, 6);
    const hasHandrails = options.hasHandrails !== undefined ? Boolean(options.hasHandrails) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stepCount, hasHandrails, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3B26', woodTrim: '#4E2819', metal: '#D4A24C', darkMetal: '#3A414A', rubber: '#2B2F36', shade: '#246B48', glow: '#FF9E2C' },
        oak_iron: { wood: '#B07D4B', woodTrim: '#8A5D33', metal: '#9AA6B4', darkMetal: '#343A42', rubber: '#262A30', shade: '#2F6FD6', glow: '#FFE599' },
        walnut_emerald: { wood: '#5C3E2B', woodTrim: '#3E291C', metal: '#CFA052', darkMetal: '#2E3634', rubber: '#232829', shade: '#1F7A5A', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const leanRad = 0.22;
    const cosLean = Math.cos(leanRad);
    const sinLean = Math.sin(leanRad);
    const tanLean = Math.tan(leanRad);
    const stepRise = 0.275 * S;
    const rWheel = 0.042 * S;
    const wheelY = rWheel;
    const stileBotY = wheelY + 0.048 * S;
    const stileTopY = stileBotY + (stepCount + 0.55) * stepRise;
    const midY = (stileBotY + stileTopY) * 0.5;
    const zBot = (midY - stileBotY) * tanLean;
    const zTop = (midY - stileTopY) * tanLean;

    const L = strictLayout({
        S, stepCount, hasHandrails, leanRad, cosLean, sinLean, tanLean,
        stepRise, rWheel, wheelY, stileBotY, stileTopY, midY, zBot, zTop,
        ladderW: 0.44 * S, halfW: 0.22 * S,
        stileW: 0.036 * S, stileD: 0.088 * S,
        stileLen: (stileTopY - stileBotY) / cosLean,
        stepW: (0.44 - 0.036 + 0.018) * S, stepD: 0.116 * S, stepH: 0.028 * S,
        rRail: 0.016 * S, rRoller: 0.026 * S,
        railLen: (0.44 + 0.56) * S,
        railY: stileTopY - 0.045 * S,
        railZ: zTop - 0.088 * S,
        trayW: 0.376 * S, trayD: 0.22 * S, trayH: 0.024 * S,
        trayY: stileTopY - 0.175 * S,
        trayZ: (midY - (stileTopY - 0.175 * S)) * tanLean + 0.048 * S,
        rRod: 0.0055 * S, rHandrail: 0.013 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_ladder_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodTrim = makeMat('mat_ladder_wood_trim', 'secondary_trim', { color: pal.woodTrim, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matMetal = makeMat('mat_ladder_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_ladder_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_ladder_rubber', 'primary_surface', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y' });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', { color: pal.shade, roughness: 0.14, metalness: 0.08 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2614';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX LIBRIS', w * 0.5, h * 0.38, w - 36);
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('ARCHIVE · IV', w * 0.5, h * 0.70, w - 44);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
        if (matByName.mat_ladder_wood_trim) matByName.mat_ladder_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_ladder_metal) matByName.mat_ladder_metal.color.set(p.metal);
        if (matByName.mat_ladder_dark_metal) matByName.mat_ladder_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    const evalStileZ = (y) => (L.midY - y) * L.tanLean;

    // 1. Primary Side Stiles + Brass Top Caps & Bottom Caster Shoes
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.stileLen, L.stileD, 0.008 * S, 2, smooth));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.014 * S, 0.098 * S, L.stileD + 0.014 * S, 0.006 * S, 2, 2.5));
    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.010 * S, 0.028 * S, L.stileD + 0.010 * S, 0.006 * S, 2, 2.5));
    const tireGeo = makeLatheProfile([
        [0.024 * S, -0.012 * S], [L.rWheel, -0.010 * S], [L.rWheel, 0.010 * S], [0.024 * S, 0.012 * S], [0.024 * S, -0.012 * S]
    ], 16);
    const hubGeo = makeLatheProfile([
        [0, -0.014 * S], [0.028 * S, -0.014 * S], [0.028 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const axleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.048 * S, 8);
    const yokeCheekGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    const rollerGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rRoller, -0.016 * S], [L.rRoller, -0.010 * S],
        [L.rRoller * 0.72, 0], [L.rRoller, 0.010 * S], [L.rRoller, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.halfW;

        const stile = markNamedPart(makeMesh(`ladder_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx, L.midY, 0);
        stile.rotation.x = -L.leanRad;
        animGroup.add(stile);

        const shoe = markNamedPart(makeMesh(`caster_shoe_${tag}`, shoeGeo, matMetal));
        shoe.position.set(sx, L.stileBotY + 0.032 * S, evalStileZ(L.stileBotY + 0.032 * S));
        shoe.rotation.x = -L.leanRad;
        animGroup.add(shoe);

        const topCap = makeMesh(`stile_cap_${tag}`, topCapGeo, matMetal);
        topCap.position.set(sx, L.stileTopY + 0.006 * S, evalStileZ(L.stileTopY + 0.006 * S));
        topCap.rotation.x = -L.leanRad;
        animGroup.add(topCap);

        // Caster yoke cheeks bridging brass shoe down to wheel axle
        const yokeCrown = makeMesh(`caster_yoke_crown_${tag}`, makeRoundedBox(0.044 * S, 0.018 * S, 0.052 * S, 0.004 * S, 1, 2.5), matMetal);
        yokeCrown.position.set(sx, L.stileBotY - 0.004 * S, L.zBot);
        animGroup.add(yokeCrown);

        for (const zc of [-1, 1]) {
            const cheek = makeMesh(`caster_cheek_${tag}_${zc > 0 ? 'f' : 'b'}`, yokeCheekGeo, matMetal);
            cheek.position.set(sx, L.wheelY + 0.022 * S, L.zBot + zc * 0.020 * S);
            animGroup.add(cheek);
        }

        // Bottom rolling caster wheel pivot (rolls sideways along X -> rotates around Z)
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx, L.wheelY, L.zBot], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const tire = makeMesh(`caster_tire_${tag}`, tireGeo, matRubber);
        tire.rotation.x = Math.PI * 0.5;
        const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matMetal);
        hub.rotation.x = Math.PI * 0.5;
        const axle = makeMesh(`caster_axle_${tag}`, axleGeo, matDarkMetal);
        axle.rotation.x = Math.PI * 0.5;
        wheelPivot.add(tire, hub, axle);

        // Top gooseneck brass hook carriage sweeping from stile over the horizontal rail
        const hookPts = [
            [sx, L.stileTopY - 0.14 * S, evalStileZ(L.stileTopY - 0.14 * S) + L.stileD * 0.52],
            [sx, L.stileTopY - 0.02 * S, L.zTop + 0.024 * S],
            [sx, L.stileTopY + 0.052 * S, L.zTop - 0.025 * S],
            [sx, L.railY + L.rRail + L.rRoller * 2.05, L.railZ],
            [sx, L.railY + 0.022 * S, L.railZ - 0.044 * S],
            [sx, L.railY - 0.032 * S, L.railZ - 0.030 * S]
        ];
        const hookGeo = makeTaperedTube(hookPts, 0.015 * S, 20, 10, { profile: 'strap', aspect: 0.45, normalHint: [1, 0, 0] });
        const hookMesh = markNamedPart(makeMesh(`carriage_hook_${tag}`, hookGeo, matMetal));
        animGroup.add(hookMesh);

        // Hook mounting rivets on outer/front stile collar
        for (const ry of [L.stileTopY - 0.12 * S, L.stileTopY - 0.05 * S]) {
            const riv = makeMesh(`hook_rivet_${tag}_${Math.round(ry * 100)}`, rivetGeo, matDarkMetal);
            riv.position.set(sx + sgn * (L.stileW * 0.52), ry, evalStileZ(ry) + 0.016 * S);
            animGroup.add(riv);
        }

        // Top grooved brass carriage roller riding on track rail
        const rollerY = L.railY + L.rRail + L.rRoller * 0.72;
        const rollerPivot = markNamedPart(mountPivotAtLocal(`roller_${tag}_pivot`, animGroup, [sx, rollerY, L.railZ], {
            role: 'rail_roller', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const rollerWheel = makeMesh(`carriage_roller_${tag}`, rollerGeo, matMetal);
        rollerWheel.rotation.x = Math.PI * 0.5;
        const rollerAxle = makeMesh(`carriage_roller_axle_${tag}`, axleGeo, matDarkMetal);
        rollerAxle.rotation.x = Math.PI * 0.5;
        rollerPivot.add(rollerWheel, rollerAxle);

        // Roller side keeper cheek straps linking hook arch to roller axle
        makeStrutBetween(`roller_stay_f_${tag}`, [sx, L.railY + L.rRail + L.rRoller * 1.9, L.railZ + 0.018 * S], [sx, rollerY, L.railZ + 0.020 * S], 0.006 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween(`roller_stay_b_${tag}`, [sx, L.railY + L.rRail + L.rRoller * 1.9, L.railZ - 0.018 * S], [sx, rollerY, L.railZ - 0.020 * S], 0.006 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
    }
    stileGeo.dispose(); shoeGeo.dispose(); topCapGeo.dispose(); tireGeo.dispose();
    hubGeo.dispose(); axleGeo.dispose(); yokeCheekGeo.dispose(); rollerGeo.dispose(); rivetGeo.dispose();

    // 2. Horizontal Top Brass Track Rail, Turned Finials & Rear Wall-Mount Brackets
    const railGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, L.railLen, 14);
    const railBar = markNamedPart(makeMesh('track_rail_bar', railGeo, matMetal));
    railBar.rotation.z = Math.PI * 0.5;
    railBar.position.set(0, L.railY, L.railZ);
    animGroup.add(railBar);
    railGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rRail * 1.15, 0], [L.rRail * 1.45, 0.014 * S],
        [L.rRail * 0.90, 0.030 * S], [L.rRail * 1.30, 0.048 * S], [0, 0.068 * S]
    ], 12);
    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.008 * S], [0.020 * S, 0.016 * S], [0, 0.018 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fin = makeMesh(`rail_finial_${tag}`, finialGeo, matMetal);
        fin.position.set(sgn * (L.railLen * 0.5 - 0.004 * S), L.railY, L.railZ);
        fin.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(fin);

        const bx = sgn * (L.railLen * 0.41);
        makeStrutBetween(`rail_wall_bracket_${tag}`, [bx, L.railY, L.railZ], [bx, L.railY, L.railZ - 0.088 * S], 0.009 * S, matDarkMetal, { parent: animGroup, embed: 0.008 * S });
        const collar = makeMesh(`rail_collar_${tag}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5), matMetal);
        collar.position.set(bx, L.railY, L.railZ);
        const ros = makeMesh(`rail_wall_rosette_${tag}`, rosetteGeo, matMetal);
        ros.position.set(bx, L.railY, L.railZ - 0.092 * S);
        ros.rotation.x = Math.PI * 0.5;
        animGroup.add(collar, ros);
    }
    finialGeo.dispose(); rosetteGeo.dispose();

    // 3. Ergonomic Hardwood Steps, Anti-Slip Tread Pads & Brass Under-Step Tie Rods
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.008 * S, 2, smooth));
    const padGeo = makeRoundedBox(L.stepW - 0.044 * S, 0.006 * S, L.stepD * 0.42, 0.002 * S, 1, 2.5);
    const nutGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 6);

    let seatStepY = L.stileBotY + 1.68 * L.stepRise;
    let seatStepZ = evalStileZ(seatStepY);
    for (let i = 0; i < L.stepCount; i++) {
        const sy = L.stileBotY + (i + 0.68) * L.stepRise;
        const sz = evalStileZ(sy);
        if (i === 1) { seatStepY = sy; seatStepZ = sz; }

        const stepMesh = markNamedPart(makeMesh(`ladder_step_${i + 1}`, stepGeo, matWood));
        stepMesh.position.set(0, sy, sz);
        const padMesh = makeMesh(`step_grip_pad_${i + 1}`, padGeo, matRubber);
        padMesh.position.set(0, sy + L.stepH * 0.5 + 0.002 * S, sz + 0.018 * S);
        animGroup.add(stepMesh, padMesh);

        const rodY = sy - L.stepH * 0.68;
        makeStrutBetween(`step_tie_rod_${i + 1}`, [-L.halfW - L.stileW * 0.55, rodY, sz], [L.halfW + L.stileW * 0.55, rodY, sz], L.rRod, matMetal, { parent: animGroup, embed: 0.006 * S });
        for (const sgn of [-1, 1]) {
            const nut = makeMesh(`step_nut_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, nutGeo, matMetal);
            nut.rotation.z = Math.PI * 0.5;
            nut.position.set(sgn * (L.halfW + L.stileW * 0.58), rodY, sz);
            animGroup.add(nut);
        }
    }
    stepGeo.dispose(); padGeo.dispose(); nutGeo.dispose();

    // 4. Hinged Fold-Up Top Book-Rest Tray (lid_pivot at Z <= 0, swings upward via -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.trayY, L.trayZ], {
        role: 'book_tray_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

    const trayBody = markNamedPart(makeMesh('book_tray_panel', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.52, 0.005 * S, { upAxis: '+y' }), matWoodTrim));
    trayBody.position.set(0, 0, L.trayD * 0.5);
    const trayLip = makeMesh('book_tray_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.008 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matMetal);
    trayLip.position.set(0, 0.006 * S, L.trayD + 0.004 * S);
    lidOff.add(trayBody, trayLip);

    // Brass hinge barrels & front EX LIBRIS plaque decal
    const hingeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.042 * S, 8);
    for (const sgn of [-1, 1]) {
        const hBar = makeMesh(`tray_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
        hBar.rotation.z = Math.PI * 0.5;
        hBar.position.set(sgn * (L.trayW * 0.34), 0, 0);
        lidOff.add(hBar);
    }
    hingeGeo.dispose();

    const plaqueFrame = makeMesh('tray_plaque_frame', makeRoundedBox(0.115 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.5), matMetal);
    plaqueFrame.position.set(0, 0.006 * S, L.trayD + 0.013 * S);
    lidOff.add(plaqueFrame);
    mountSurfaceDecal('tray_plaque_decal', plaqueFrame, matPlaqueDecal, [0.104 * S, 0.020 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 5. Right Lower Foot Brake Lever (lever_pivot)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.halfW - L.stileW * 0.62, L.stileBotY + 0.024 * S, L.zBot + 0.014 * S], {
        role: 'foot_brake_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-35, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.55, 0, 0] });
    const leverArm = makeMesh('brake_lever_arm', makeRoundedBox(0.014 * S, 0.016 * S, 0.088 * S, 0.004 * S, 1, 2.5), matDarkMetal);
    leverArm.position.set(-0.004 * S, 0, 0.038 * S);
    const brakePedal = makeMesh('brake_foot_pedal', makeRoundedBox(0.046 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.5), matRubber);
    brakePedal.position.set(-0.018 * S, 0.004 * S, 0.078 * S);
    leverOff.add(leverArm, brakePedal);

    // 6. Optional Tubular Brass Side Handrails (hasHandrails structure knob)
    if (L.hasHandrails) {
        const yLow = L.stileBotY + 0.34 * S;
        const yHigh = L.stileTopY - 0.14 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const innerX = sgn * (L.halfW + L.stileW * 0.42);
            const outerX = sgn * (L.halfW + L.stileW * 0.5 + 0.056 * S);
            const railPts = [
                [innerX, yLow, evalStileZ(yLow) + 0.012 * S],
                [outerX, yLow + 0.04 * S, evalStileZ(yLow + 0.04 * S) + 0.012 * S],
                [outerX, (yLow + yHigh) * 0.5, evalStileZ((yLow + yHigh) * 0.5) + 0.012 * S],
                [outerX, yHigh - 0.04 * S, evalStileZ(yHigh - 0.04 * S) + 0.012 * S],
                [innerX, yHigh, evalStileZ(yHigh) + 0.012 * S]
            ];
            const hrMesh = markNamedPart(makeMesh(`side_handrail_${tag}`, makeTaperedTube(railPts, L.rHandrail, 20, 10), matMetal));
            animGroup.add(hrMesh);

            for (const frac of [0.22, 0.52, 0.80]) {
                const sy = yLow + (yHigh - yLow) * frac;
                const sz = evalStileZ(sy) + 0.012 * S;
                makeStrutBetween(`handrail_stanchion_${tag}_${Math.round(frac * 10)}`, [innerX, sy, sz], [outerX, sy, sz], 0.008 * S, matMetal, { parent: animGroup, embed: 0.010 * S });
            }
        }
    }

    // 7. Asymmetric Hero Accent: Upper-Left Clip-On Brass Banker's Reading Lamp
    const lampY = L.stileTopY - 0.28 * S;
    const lampZ = evalStileZ(lampY);
    const lampX = L.halfW + L.stileW * 0.5;
    const lampClamp = markNamedPart(makeMesh('reading_lamp_clamp', makeRoundedBox(0.028 * S, 0.048 * S, 0.056 * S, 0.006 * S, 1, 2.5), matMetal));
    lampClamp.position.set(lampX + 0.004 * S, lampY, lampZ);
    lampClamp.rotation.x = -L.leanRad;
    animGroup.add(lampClamp);

    const neckPts = [
        [lampX + 0.014 * S, lampY + 0.010 * S, lampZ],
        [lampX + 0.072 * S, lampY + 0.085 * S, lampZ + 0.042 * S],
        [lampX + 0.095 * S, lampY + 0.118 * S, lampZ + 0.115 * S],
        [lampX + 0.070 * S, lampY + 0.095 * S, lampZ + 0.155 * S]
    ];
    const lampNeck = makeMesh('reading_lamp_neck', makeTaperedTube(neckPts, 0.0065 * S, 14, 8), matMetal);
    const shadeGeo = makeLatheProfile([
        [0, 0.074 * S], [0.022 * S, 0.072 * S], [0.056 * S, 0.012 * S],
        [0.058 * S, 0], [0.048 * S, 0], [0.016 * S, 0.062 * S], [0, 0.064 * S]
    ], 14);
    const lampShade = markNamedPart(makeMesh('reading_lamp_shade', shadeGeo, matShade));
    lampShade.position.set(lampX + 0.064 * S, lampY + 0.038 * S, lampZ + 0.168 * S);
    lampShade.rotation.set(0.32, 0, -0.20);
    const lampBulb = makeMesh('reading_lamp_bulb', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlow, false);
    lampBulb.position.set(lampX + 0.068 * S, lampY + 0.052 * S, lampZ + 0.172 * S);
    animGroup.add(lampNeck, lampShade, lampBulb);
    shadeGeo.dispose();

    // 8. Standard Sockets & Analytical OBB Colliders
    addSocket('top_stack', lidOff, [0, L.trayH * 0.5, L.trayD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('seat_point', animGroup, [0, seatStepY + L.stepH * 0.5, seatStepZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.stileBotY + 2.68 * L.stepRise + L.stepH * 0.5, evalStileZ(L.stileBotY + 2.68 * L.stepRise)], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_ladder_frame', type: 'box', parentNode: animGroup,
        center: [0, L.midY, 0], rot: [-L.leanRad, 0, 0],
        halfExtents: [L.halfW + (L.hasHandrails ? 0.08 * S : 0.03 * S), L.stileLen * 0.52, L.stepD * 0.65],
        layer: 'prop'
    });
    addCollider({
        name: 'col_track_rail', type: 'box', parentNode: animGroup,
        center: [0, L.railY, L.railZ - 0.03 * S],
        halfExtents: [L.railLen * 0.52, 0.05 * S, 0.07 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}