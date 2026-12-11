// Asset: library_rolling_ladder | Pack: interior | OpenPoly3D V1.0 Recipe
// Leaning hardwood library rolling ladder with brass rail carriage, casters, sliding drawer, flip book-rest, and optional lantern & book tote.
export const meta = {
    id: 'library_rolling_ladder',
    name: 'Library Rolling Ladder',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['climbable_ladder', 'openable_drawer', 'hinged_book_rest', 'rolling_rail'],
    sceneTags: ['library', 'ladder', 'rolling', 'furniture', 'interior', 'wood', 'brass', 'study', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_iron', 'walnut_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepCount: { type: 'integer', group: 'structure', default: 6, min: 5, max: 7, step: 1 },
        hasLanternAndBooks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Brass Hero', values: { colorway: 'mahogany_brass', accentColor: '', stepCount: 6, hasLanternAndBooks: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak 5-Step', values: { colorway: 'oak_iron', accentColor: '', stepCount: 5, hasLanternAndBooks: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Archive 7-Step', values: { colorway: 'walnut_emerald', accentColor: '', stepCount: 7, hasLanternAndBooks: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Reading Glow', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', stepCount: 6, hasLanternAndBooks: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimalist Tall Oak', values: { colorway: 'oak_iron', accentColor: '#00E5FF', stepCount: 7, hasLanternAndBooks: false, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['victorian_library_bookcase', 'mahogany_reading_desk', 'brass_bankers_lamp', 'leather_wingback_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_iron', 'walnut_emerald'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepCount = clampInt(options.stepCount, 5, 7, 6);
    const hasLanternAndBooks = options.hasLanternAndBooks !== undefined ? Boolean(options.hasLanternAndBooks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stepCount, hasLanternAndBooks, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#743B24', darkWood: '#4E2617', metal: '#D4A24C', iron: '#353B44', leather: '#4D2B1F', bookA: '#A8323E', bookB: '#2A5B47', glow: '#FF9E2C' },
        oak_iron: { wood: '#AD8052', darkWood: '#7A5634', metal: '#B8C2CC', iron: '#2F353D', leather: '#5A3A22', bookA: '#2F6FD6', bookB: '#8E4332', glow: '#FFF0A8' },
        walnut_emerald: { wood: '#5C3D26', darkWood: '#3D2718', metal: '#CFA049', iron: '#2B323A', leather: '#234C3E', bookA: '#B8423B', bookB: '#27594A', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseLadderH = 1.80 + (stepCount - 5) * 0.16;
    const leanRad = 0.24;
    const yBot = 0.105 * S;
    const yTop = (baseLadderH - 0.13) * S;
    const zBot = 0.34 * S;
    const zTop = zBot - (yTop - yBot) * Math.tan(leanRad);

    const L = strictLayout({
        S,
        stepCount,
        ladderH: baseLadderH * S,
        ladderW: 0.54 * S,
        stileW: 0.044 * S,
        stileD: 0.082 * S,
        stileX: 0.248 * S,
        innerW: 0.452 * S,
        leanRad,
        yBot,
        yTop,
        zBot,
        zTop,
        stileLen: Math.hypot(yTop - yBot, zTop - zBot),
        stepThick: 0.032 * S,
        stepD: 0.138 * S,
        rCaster: 0.040 * S,
        rRail: 0.017 * S,
        rTopRoller: 0.034 * S,
        rRod: 0.008 * S,
        yRail: (baseLadderH - 0.055) * S,
        zRail: zTop - 0.052 * S,
        railHalfW: 0.42 * S,
        caddyW: 0.38 * S,
        caddyH: 0.092 * S,
        caddyD: 0.175 * S,
        drawerStroke: 0.145 * S,
        topBoxW: 0.41 * S,
        topBoxH: 0.052 * S,
        topBoxD: 0.142 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const evalStile = (t) => [L.yBot + t * (L.yTop - L.yBot), L.zBot + t * (L.zTop - L.zBot)];

    const matWood = makeMat('mat_ladder_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matDarkWood = makeMat('mat_ladder_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_ladder_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_ladder_leather', 'cloth_accent', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matRubber = makeMat('mat_ladder_rubber', 'primary_surface', { color: '#272B32', roughness: 0.88, metalness: 0.01, microKind: 'rubber' });
    const matBookA = makeMat('mat_ladder_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_ladder_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matPages = makeMat('mat_ladder_pages', 'secondary_trim', { color: '#F3E7CC', roughness: 0.88, metalness: 0.01 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_ladder_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5D68B';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE IV', w * 0.5, h * 0.40, w - 36);
        ctx.font = 'bold 16px Georgia, serif';
        ctx.fillStyle = '#D9B166';
        ctx.fillText('ROLLING ACCESS', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
        if (matByName.mat_ladder_dark_wood) matByName.mat_ladder_dark_wood.color.set(p.darkWood);
        if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.metal);
        if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
        if (matByName.mat_ladder_leather) matByName.mat_ladder_leather.color.set(p.leather);
        if (matByName.mat_ladder_book_a) matByName.mat_ladder_book_a.color.set(p.bookA);
        if (matByName.mat_ladder_book_b) matByName.mat_ladder_book_b.color.set(p.bookB);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Twin Leaning Hardwood Stiles + Decorative Brass Side End-Caps
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.stileLen + 0.03 * S, L.stileD, 0.011 * S, 2, L.smooth));
    const midY = (L.yBot + L.yTop) * 0.5;
    const midZ = (L.zBot + L.zTop) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`ladder_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sgn * L.stileX, midY, midZ);
        stile.rotation.x = -L.leanRad;
        animGroup.add(stile);
    }
    stileGeo.dispose();

    // 2. Sculpted Treads, Anti-Slip Leather Inlays, Under-Tread Brass Tie Rods & Acorn Cap Nuts
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.022 * S, L.stepThick, L.stepD, 0.009 * S, 2, L.smooth));
    const padGeo = makeRoundedBox(L.innerW - 0.05 * S, 0.006 * S, L.stepD * 0.62, 0.003 * S, 1, 2.5);
    const nutGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.012 * S, 0.008 * S], [0.009 * S, 0.015 * S], [0, 0.019 * S]
    ], 8);
    const stepCoords = [];
    for (let i = 0; i < L.stepCount; i++) {
        const t = 0.12 + (i / (L.stepCount - 1)) * 0.74;
        const [sy, sz] = evalStile(t);
        stepCoords.push({ t, y: sy, z: sz });
        const stepMesh = markNamedPart(makeMesh(`ladder_step_${i + 1}`, treadGeo, matWood));
        stepMesh.position.set(0, sy, sz + 0.014 * S);
        const padMesh = makeMesh(`ladder_step_pad_${i + 1}`, padGeo, matLeather);
        padMesh.position.set(0, sy + L.stepThick * 0.5 + 0.003 * S, sz + 0.016 * S);
        animGroup.add(stepMesh, padMesh);

        const rodY = sy - L.stepThick * 0.5 - 0.010 * S;
        const rodZ = sz + 0.004 * S;
        makeStrutBetween(
            `ladder_tie_rod_${i + 1}`,
            [-L.stileX - L.stileW * 0.5 - 0.006 * S, rodY, rodZ],
            [L.stileX + L.stileW * 0.5 + 0.006 * S, rodY, rodZ],
            L.rRod, matBrass, { parent: animGroup, embed: 0.004 * S, radialSeg: 8 }
        );
        for (const sgn of [-1, 1]) {
            const nut = makeMesh(`ladder_nut_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, nutGeo, matBrass);
            nut.position.set(sgn * (L.stileX + L.stileW * 0.5 + 0.002 * S), rodY, rodZ);
            nut.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(nut);
        }
    }
    treadGeo.dispose(); padGeo.dispose(); nutGeo.dispose();

    // 3. Bottom Brass Caster Boots, Fork Yokes, Rolling Wheels & Floor-Lock Brake Lever
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.016 * S, 0.095 * S, L.stileD + 0.016 * S, 0.010 * S, 2, L.smooth));
    const wheelHubGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rCaster * 0.68, -0.015 * S], [L.rCaster * 0.72, -0.011 * S],
        [L.rCaster * 0.72, 0.011 * S], [L.rCaster * 0.68, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const tireGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rCaster * 0.96, -0.010 * S], [L.rCaster, -0.006 * S],
        [L.rCaster, 0.006 * S], [L.rCaster * 0.96, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const cheekGeo = makeRoundedBox(0.009 * S, 0.072 * S, 0.044 * S, 0.004 * S, 1, 2.5);
    const axleGeo = makeLatheProfile([[0, -0.026 * S], [0.007 * S, -0.026 * S], [0.007 * S, 0.026 * S], [0, 0.026 * S]], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.stileX;
        const cz = L.zBot + 0.012 * S;
        const boot = markNamedPart(makeMesh(`caster_boot_${tag}`, bootGeo, matBrass));
        boot.position.set(cx, L.yBot + 0.012 * S, L.zBot - 0.004 * S);
        boot.rotation.x = -L.leanRad;
        animGroup.add(boot);

        for (const sideCheek of [-1, 1]) {
            const cheek = makeMesh(`caster_yoke_${tag}_${sideCheek > 0 ? 'o' : 'i'}`, cheekGeo, matBrass);
            cheek.position.set(cx + sideCheek * 0.018 * S, L.rCaster + 0.028 * S, cz);
            animGroup.add(cheek);
        }
        const tire = markNamedPart(makeMesh(`caster_tire_${tag}`, tireGeo, matRubber));
        tire.position.set(cx, L.rCaster, cz);
        tire.rotation.z = Math.PI * 0.5;
        const hub = makeMesh(`caster_hub_${tag}`, wheelHubGeo, matBrass);
        hub.position.set(cx, L.rCaster, cz);
        hub.rotation.z = Math.PI * 0.5;
        const axle = makeMesh(`caster_axle_${tag}`, axleGeo, matIron);
        axle.position.set(cx, L.rCaster, cz);
        axle.rotation.z = Math.PI * 0.5;
        animGroup.add(tire, hub, axle);
    }
    bootGeo.dispose(); wheelHubGeo.dispose(); tireGeo.dispose(); cheekGeo.dispose(); axleGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.stileX - 0.026 * S, L.rCaster + 0.036 * S, L.zBot + 0.024 * S], {
        role: 'brake_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_lock_offset', { rot: [openAmount * 0.52, 0, 0] });
    const leverArm = makeMesh('caster_brake_arm', makeRoundedBox(0.012 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.5), matBrass);
    leverArm.position.set(0, 0, 0.028 * S);
    const leverPad = makeMesh('caster_brake_pad', makeRoundedBox(0.026 * S, 0.012 * S, 0.028 * S, 0.005 * S, 1, 2.5), matRubber);
    leverPad.position.set(0, 0.006 * S, 0.058 * S);
    leverOff.add(leverArm, leverPad);

    // 4. Top Horizontal Brass Library Rail, Wall-Mount Standoffs, End Finials & Gooseneck Roller Hooks
    makeStrutBetween(
        'library_top_rail',
        [-L.railHalfW, L.yRail, L.zRail],
        [L.railHalfW, L.yRail, L.zRail],
        L.rRail, matBrass, { parent: animGroup, embed: 0.005 * S, radialSeg: 14 }
    );
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rRail * 1.15, 0], [L.rRail * 1.38, 0.016 * S],
        [L.rRail * 1.10, 0.034 * S], [L.rRail * 1.48, 0.052 * S],
        [L.rRail * 0.85, 0.072 * S], [0, 0.082 * S]
    ], 12);
    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.010 * S],
        [0.026 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const rollerGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rTopRoller, -0.016 * S], [L.rTopRoller, -0.011 * S],
        [L.rTopRoller * 0.72, -0.005 * S], [L.rTopRoller * 0.72, 0.005 * S],
        [L.rTopRoller, 0.011 * S], [L.rTopRoller, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.014 * S, 0.13 * S, L.stileD + 0.014 * S, 0.008 * S, 2, L.smooth));
    const rollerY = L.yRail + L.rRail + L.rTopRoller * 0.76;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fin = makeMesh(`rail_finial_${tag}`, finialGeo, matBrass);
        fin.position.set(sgn * L.railHalfW, L.yRail, L.zRail);
        fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fin);

        const bx = sgn * (L.railHalfW - 0.065 * S);
        makeStrutBetween(`rail_standoff_${tag}`, [bx, L.yRail, L.zRail], [bx, L.yRail, L.zRail - 0.088 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.008 * S, radialSeg: 10 });
        const ros = makeMesh(`rail_wall_rosette_${tag}`, rosetteGeo, matBrass);
        ros.position.set(bx, L.yRail, L.zRail - 0.092 * S);
        ros.rotation.x = Math.PI * 0.5;
        animGroup.add(ros);

        const sx = sgn * L.stileX;
        const plate = markNamedPart(makeMesh(`hook_collar_${tag}`, plateGeo, matBrass));
        plate.position.set(sx, L.yTop - 0.035 * S, L.zTop + 0.008 * S);
        plate.rotation.x = -L.leanRad;
        animGroup.add(plate);

        const roller = markNamedPart(makeMesh(`top_roller_${tag}`, rollerGeo, matBrass));
        roller.position.set(sx, rollerY, L.zRail);
        roller.rotation.z = Math.PI * 0.5;
        animGroup.add(roller);

        const hookPts = [
            [sx, L.yTop - 0.04 * S, L.zTop + 0.01 * S],
            [sx, L.yTop + 0.045 * S, L.zTop - 0.012 * S],
            [sx, rollerY + 0.036 * S, L.zRail + 0.016 * S],
            [sx, rollerY + 0.042 * S, L.zRail - 0.022 * S],
            [sx, L.yRail + 0.005 * S, L.zRail - 0.042 * S],
            [sx, L.yRail - 0.026 * S, L.zRail - 0.018 * S]
        ];
        const hookGeo = makeTaperedTube(hookPts, 0.013 * S, 18, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
        const hookMesh = markNamedPart(makeMesh(`top_gooseneck_hook_${tag}`, hookGeo, matBrass));
        animGroup.add(hookMesh);
        hookGeo.dispose();

        makeStrutBetween(`top_roller_axle_${tag}`, [sx - 0.024 * S, rollerY, L.zRail], [sx + 0.024 * S, rollerY, L.zRail], 0.007 * S, matIron, { parent: animGroup, radialSeg: 8 });
    }
    finialGeo.dispose(); rosetteGeo.dispose(); rollerGeo.dispose(); plateGeo.dispose();

    // 5. Upper Archive Crossbar, Engraved Brass Plaque & Rear Diagonal Cross-Braces
    const [barY, barZ] = evalStile(0.955);
    const crossbar = markNamedPart(makeMesh('ladder_header_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.018 * S, 0.095 * S, 0.044 * S, 0.008 * S, 2, L.smooth)), matDarkWood));
    crossbar.position.set(0, barY, barZ);
    crossbar.rotation.x = -L.leanRad;
    animGroup.add(crossbar);

    const plaqueFrame = makeMesh('ladder_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, crossbar, '+z', 0.002 * S, [0, 0, 0], crossbar);
    mountSurfaceDecal('ladder_plaque_decal', plaqueFrame, matPlaque, [0.195 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    const [bLowY, bLowZ] = evalStile(0.22);
    const [bHighY, bHighZ] = evalStile(0.76);
    makeStrutBetween('rear_brace_a', [-L.stileX, bLowY, bLowZ - L.stileD * 0.44], [L.stileX, bHighY, bHighZ - L.stileD * 0.44], 0.0085 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
    makeStrutBetween('rear_brace_b', [L.stileX, bLowY, bLowZ - L.stileD * 0.44 - 0.014 * S], [-L.stileX, bHighY, bHighZ - L.stileD * 0.44 - 0.014 * S], 0.0085 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });

    // 6. Mid-Height Ergonomic Sliding Librarian's Drawer (prismatic_slide)
    const drawerStepIdx = Math.min(2, L.stepCount - 2);
    const drawerStep = stepCoords[drawerStepIdx];
    const caddyY = drawerStep.y - L.stepThick * 0.5 - L.caddyH * 0.5 + 0.006 * S;
    const caddyZ = drawerStep.z - 0.016 * S;
    const caddySleeve = markNamedPart(makeMesh('drawer_housing_sleeve', makeRecessedPanel(L.caddyW + 0.024 * S, L.caddyH + 0.018 * S, L.caddyD + 0.016 * S, 0.014 * S, L.caddyD * 0.88, 0.005 * S, { upAxis: '+z' }), matDarkWood));
    caddySleeve.position.set(0, caddyY, caddyZ);
    animGroup.add(caddySleeve);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`drawer_mount_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.caddyW * 0.5 + 0.004 * S), caddyY, caddyZ], [sgn * L.stileX, caddyY, drawerStep.z], 0.010 * S, matBrass, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_caddy_pivot', animGroup, [0, caddyY, caddyZ + L.caddyD * 0.5 + 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_caddy_box', makeRecessedPanel(L.caddyW - 0.010 * S, L.caddyH - 0.010 * S, L.caddyD - 0.012 * S, 0.014 * S, (L.caddyH - 0.010 * S) * 0.78, 0.004 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -(L.caddyD - 0.012 * S) * 0.5);
    const drawerFront = makeMesh('drawer_caddy_front', bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.010 * S, L.caddyH + 0.006 * S, 0.018 * S, 0.005 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('drawer_caddy_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.020 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 7. Top Platform Book-Rest Caddy & Hinged Flip Lid (lid_pivot, clear sky sweep)
    const topStep = stepCoords[L.stepCount - 1];
    const topBoxY = topStep.y + L.stepThick * 0.5 + L.topBoxH * 0.5 - 0.006 * S;
    const topBoxZ = topStep.z + 0.014 * S;
    const topCaddy = markNamedPart(makeMesh('top_book_caddy', makeRecessedPanel(L.topBoxW, L.topBoxH, L.topBoxD, 0.016 * S, L.topBoxH * 0.76, 0.005 * S, { upAxis: '+y' }), matDarkWood));
    topCaddy.position.set(0, topBoxY, topBoxZ);
    animGroup.add(topCaddy);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, topBoxY + L.topBoxH * 0.5, topBoxZ - L.topBoxD * 0.5 + 0.006 * S], {
        role: 'book_rest_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });
    const lidSlab = markNamedPart(makeMesh('book_rest_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.topBoxW + 0.014 * S, 0.018 * S, L.topBoxD + 0.012 * S, 0.006 * S, 2, L.smooth)), matWood));
    lidSlab.position.set(0, 0.009 * S, L.topBoxD * 0.5);
    const lidInlay = makeMesh('book_rest_inlay', makeRoundedBox(L.topBoxW - 0.04 * S, 0.005 * S, L.topBoxD - 0.036 * S, 0.002 * S, 1, 2.5), matLeather);
    lidInlay.position.set(0, 0.020 * S, L.topBoxD * 0.5);
    const lidLip = makeMesh('book_rest_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.topBoxW - 0.02 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    lidLip.position.set(0, 0.022 * S, L.topBoxD - 0.004 * S);
    lidOff.add(lidSlab, lidInlay, lidLip);

    // 8. Optional Hanging Brass Reading Lantern (Left Stile) & Side Book Tote Basket (Right Stile)
    if (hasLanternAndBooks) {
        const [lanY, lanZ] = evalStile(0.76);
        const lanX = L.stileX + L.stileW * 0.5;
        const hookArmPts = [
            [lanX - 0.008 * S, lanY, lanZ],
            [lanX + 0.065 * S, lanY + 0.048 * S, lanZ + 0.025 * S],
            [lanX + 0.135 * S, lanY + 0.056 * S, lanZ + 0.042 * S],
            [lanX + 0.145 * S, lanY + 0.022 * S, lanZ + 0.044 * S]
        ];
        const lanBracketGeo = makeTaperedTube(hookArmPts, 0.0085 * S, 14, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('lantern_hook_arm', lanBracketGeo, matBrass)));
        lanBracketGeo.dispose();

        const lx = lanX + 0.145 * S;
        const lz = lanZ + 0.044 * S;
        const lyTop = lanY + 0.018 * S;
        const hoodGeo = makeLatheProfile([
            [0, 0.064 * S], [0.018 * S, 0.056 * S], [0.030 * S, 0.036 * S],
            [0.062 * S, 0.012 * S], [0.068 * S, 0], [0, 0]
        ], 14);
        const baseCupGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.054 * S, 0.018 * S], [0.050 * S, 0.030 * S], [0, 0.030 * S]
        ], 14);
        const globeGeo = makeLatheProfile([
            [0.038 * S, 0], [0.048 * S, 0.035 * S], [0.048 * S, 0.088 * S], [0.038 * S, 0.122 * S]
        ], 14);

        const hood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matBrass));
        hood.position.set(lx, lyTop - 0.064 * S, lz);
        const globe = makeMesh('lantern_glass_globe', globeGeo, matGlass, false);
        globe.position.set(lx, lyTop - 0.184 * S, lz);
        const baseCup = makeMesh('lantern_base_cup', baseCupGeo, matBrass);
        baseCup.position.set(lx, lyTop - 0.212 * S, lz);
        const coreBulb = makeMesh('lantern_glow_core', makeRoundedBox(0.034 * S, 0.058 * S, 0.034 * S, 0.016 * S, 2, 2.2), matGlow, false);
        coreBulb.position.set(lx, lyTop - 0.132 * S, lz);
        animGroup.add(hood, globe, baseCup, coreBulb);
        hoodGeo.dispose(); baseCupGeo.dispose(); globeGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rCage = 0.054 * S;
            makeStrutBetween(
                `lantern_cage_${k + 1}`,
                [lx + Math.cos(ang) * rCage, lyTop - 0.064 * S, lz + Math.sin(ang) * rCage],
                [lx + Math.cos(ang) * rCage * 0.92, lyTop - 0.186 * S, lz + Math.sin(ang) * rCage * 0.92],
                0.004 * S, matBrass, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
            );
        }

        // Right-Stile Side Leather & Brass Book Tote Basket with 3 Hardcover Volumes
        const [totY, totZ] = evalStile(0.56);
        const totX = -L.stileX - L.stileW * 0.5 - 0.072 * S;
        const basket = markNamedPart(makeMesh('side_book_tote', makeRecessedPanel(0.115 * S, 0.165 * S, 0.215 * S, 0.014 * S, 0.140 * S, 0.006 * S, { upAxis: '+y' }), matLeather));
        basket.position.set(totX, totY, totZ);
        animGroup.add(basket);
        for (const dz of [-0.068 * S, 0.068 * S]) {
            makeStrutBetween(`tote_strap_${dz > 0 ? 'f' : 'b'}`, [totX + 0.052 * S, totY + 0.068 * S, totZ + dz], [-L.stileX, totY + 0.068 * S, totZ + dz * 0.45], 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
        }
        const bookSpecs = [
            { x: -0.022 * S, z: -0.022 * S, h: 0.195 * S, d: 0.135 * S, mat: matBookA, tilt: (rand() - 0.5) * 0.08 + 0.04 },
            { x: 0.004 * S, z: 0.010 * S, h: 0.178 * S, d: 0.125 * S, mat: matBookB, tilt: (rand() - 0.5) * 0.08 - 0.03 },
            { x: 0.028 * S, z: -0.008 * S, h: 0.162 * S, d: 0.118 * S, mat: matBookA, tilt: (rand() - 0.5) * 0.06 + 0.05 }
        ];
        bookSpecs.forEach((b, idx) => {
            const bookCover = makeMesh(`tote_book_${idx + 1}`, makeRoundedBox(0.024 * S, b.h, b.d, 0.004 * S, 1, 2.5), b.mat);
            bookCover.position.set(totX + b.x, totY + 0.048 * S, totZ + b.z);
            bookCover.rotation.set(b.tilt, (rand() - 0.5) * 0.06, b.tilt * 0.5);
            const bookPages = makeMesh(`tote_book_pages_${idx + 1}`, makeRoundedBox(0.018 * S, b.h - 0.014 * S, b.d - 0.012 * S, 0.002 * S, 1, 2.5), matPages);
            bookPages.position.set(0, 0.006 * S, 0.005 * S);
            bookCover.add(bookPages);
            animGroup.add(bookCover);
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('top_stack', lidOff, [0, 0.024 * S, L.topBoxD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('tabletop_center', lidOff, [0, 0.024 * S, L.topBoxD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.caddyD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, drawerStep.y + L.stepThick * 0.5, drawerStep.z + 0.014 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_library_ladder', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}