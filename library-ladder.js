// Asset: library_ladder | Pack: interior | OpenPoly3D V1.0 Recipe
// Rolling Library Ladder with brass upper carriage, optional wall track, hinged top book-caddy, and clip-on reading lantern.

export const meta = {
    id: 'library_ladder',
    name: 'Rolling Library Ladder',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['climbing_ladder', 'openable_book_caddy', 'surface_placement', 'reading_lamp'],
    sceneTags: ['library', 'ladder', 'furniture', 'interior', 'study', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'mahogany_bronze', 'oak_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ladderWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.60, step: 0.02 },
        stepCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 8, step: 1 },
        hasTrackRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Walnut & Brass Archive', values: { colorway: 'walnut_brass', accentColor: '', ladderWidth: 0.48, stepCount: 6, hasTrackRail: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Leaning Oak', values: { colorway: 'oak_iron', accentColor: '', ladderWidth: 0.40, stepCount: 5, hasTrackRail: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Gallery Tall', values: { colorway: 'mahogany_bronze', accentColor: '', ladderWidth: 0.60, stepCount: 8, hasTrackRail: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Midnight Reading Lamp', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', ladderWidth: 0.50, stepCount: 7, hasTrackRail: true, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Freestanding Studio', values: { colorway: 'oak_iron', accentColor: '#FFE082', ladderWidth: 0.54, stepCount: 6, hasTrackRail: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['grand_library_bookshelf', 'reading_armchair', 'librarian_book_cart', 'brass_banker_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'mahogany_bronze', 'oak_iron'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ladderWidth = clamp(options.ladderWidth, 0.40, 0.60, 0.48);
    const stepCount = clampInt(options.stepCount, 5, 8, 6);
    const hasTrackRail = options.hasTrackRail !== undefined ? Boolean(options.hasTrackRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ladderWidth, stepCount, hasTrackRail, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7C4F2B', woodDark: '#5A361C', metal: '#D4A24C', iron: '#363C45', velvet: '#2E5A4C', leather: '#6B3426', glow: '#FF9E2C' },
        mahogany_bronze: { wood: '#692C22', woodDark: '#471C15', metal: '#C48B4B', iron: '#2D2B30', velvet: '#7A2535', leather: '#4D2B1E', glow: '#FFB74D' },
        oak_iron: { wood: '#C49A64', woodDark: '#967042', metal: '#9AA4B0', iron: '#3A414A', velvet: '#2F557A', leather: '#5C3D28', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const leanDeg = 13.0;
    const leanRad = leanDeg * Math.PI / 180;
    const stepRise = 0.265;
    const firstStepY = 0.24;
    const topStepY = firstStepY + (stepCount - 1) * stepRise;
    const caddyH = 0.092;
    const caddyD = 0.158;
    const caddyBotY = topStepY + 0.165;
    const caddyCenterY = caddyBotY + caddyH * 0.5;
    const caddyTopY = caddyBotY + caddyH;
    const yStart = 0.068;
    const yTop = caddyTopY + 0.24;
    const yMid = yTop * 0.5;
    const stileW = 0.038;
    const stileD = 0.092;

    const L = strictLayout({
        ladderW: ladderWidth,
        stepCount,
        hasTrackRail: hasTrackRail ? 1 : 0,
        leanRad,
        tanLean: Math.tan(leanRad),
        cosLean: Math.cos(leanRad),
        stepRise,
        firstStepY,
        topStepY,
        yStart,
        yTop,
        yMid,
        stileW,
        stileD,
        stileX: ladderWidth * 0.5 - stileW * 0.5,
        innerW: ladderWidth - stileW * 2,
        stileLen: (yTop - yStart) / Math.cos(leanRad),
        rWheel: 0.036,
        wheelW: 0.024,
        caddyH,
        caddyD,
        caddyBotY,
        caddyCenterY,
        caddyTopY,
        yRail: yTop + 0.036,
        rRail: 0.016,
        rRoller: 0.032,
        railSpan: ladderWidth + 0.56,
        smooth: roleProfile.smoothness || 2.35
    });

    const zAtY = (y) => (L.yMid - y) * L.tanLean;

    const matWood = makeMat('mat_ladder_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_ladder_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_ladder_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_ladder_rubber', 'secondary_trim', { color: '#2B2F36', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matVelvet = makeMat('mat_ladder_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_ladder_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_ladder_glass', 'glass_clear', { color: '#FFF4D8', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false });
    const matGlow = makeMat('mat_ladder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ladder_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#B88938';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F6D788';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVES · SEC. IV', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
        if (matByName.mat_ladder_wood_dark) matByName.mat_ladder_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.metal);
        if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
        if (matByName.mat_ladder_velvet) matByName.mat_ladder_velvet.color.set(p.velvet);
        if (matByName.mat_ladder_leather) matByName.mat_ladder_leather.color.set(p.leather);
        if (matByName.mat_ladder_glow) {
            matByName.mat_ladder_glow.color.set(g);
            setDayEmissive(matByName.mat_ladder_glow, g, 0.24);
            setNightEmissive(matByName.mat_ladder_glow, g, 1.65);
        }
    });

    // 1. Primary Sculpted Side Stiles & Bottom Brass Rolling Casters
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.stileLen, L.stileD, 0.009, 2, L.smooth));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.012, 0.088, L.stileD + 0.016, 0.008, 2, 2.4));
    const casterHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.78, -L.wheelW * 0.5], [L.rWheel * 0.84, -L.wheelW * 0.34],
        [L.rWheel * 0.84, L.wheelW * 0.34], [L.rWheel * 0.78, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    const tireBandGeo = makeLatheProfile([
        [L.rWheel * 0.82, -L.wheelW * 0.42], [L.rWheel, -L.wheelW * 0.36],
        [L.rWheel, L.wheelW * 0.36], [L.rWheel * 0.82, L.wheelW * 0.42]
    ], 14);
    const capGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.008, 0.007], [0.004, 0.010], [0, 0.010]], 8);

    const stileMidY = (L.yStart + L.yTop) * 0.5;
    const stileMidZ = zAtY(stileMidY);
    const botFootZ = zAtY(L.yStart);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stileX;

        const stile = markNamedPart(makeMesh(`ladder_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx, stileMidY, stileMidZ);
        stile.rotation.x = -L.leanRad;
        animGroup.add(stile);

        const shoe = markNamedPart(makeMesh(`caster_shoe_${tag}`, shoeGeo, matBrass));
        shoe.position.set(sx, L.yStart + 0.018, botFootZ - 0.004);
        shoe.rotation.x = -L.leanRad;
        animGroup.add(shoe);

        for (const sideCheek of [-1, 1]) {
            const cheek = makeMesh(`caster_fork_${tag}_${sideCheek > 0 ? 'a' : 'b'}`, makeRoundedBox(0.008, 0.056, 0.044, 0.003, 1, 2.5), matBrass);
            cheek.position.set(sx + sideCheek * (L.wheelW * 0.5 + 0.006), L.rWheel + 0.016, botFootZ + 0.012);
            animGroup.add(cheek);
        }

        const wheelHub = markNamedPart(makeMesh(`caster_wheel_${tag}`, casterHubGeo, matBrass));
        wheelHub.position.set(sx, L.rWheel, botFootZ + 0.012);
        wheelHub.rotation.z = Math.PI * 0.5;
        const tire = makeMesh(`caster_tire_${tag}`, tireBandGeo, matRubber);
        tire.position.set(sx, L.rWheel, botFootZ + 0.012);
        tire.rotation.z = Math.PI * 0.5;
        const axle = makeMesh(`caster_axle_${tag}`, makeRoundedBox(L.wheelW + 0.024, 0.010, 0.010, 0.004, 1, 2.4), matIron);
        axle.position.set(sx, L.rWheel, botFootZ + 0.012);
        const glideFoot = makeMesh(`caster_brake_pad_${tag}`, makeRoundedBox(L.stileW * 0.92, 0.022, 0.036, 0.006, 1, 2.4), matRubber);
        glideFoot.position.set(sx, 0.011, botFootZ - 0.032);
        animGroup.add(wheelHub, tire, axle, glideFoot);
    }
    stileGeo.dispose(); shoeGeo.dispose(); casterHubGeo.dispose(); tireBandGeo.dispose();

    // 2. Sculpted Horizontal Treads, Brass Anti-Slip Nosings & Under-Tread Tie Rods
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.018, 0.030, 0.116, 0.007, 2, 2.4));
    const nosingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.006, 0.011, 0.016, 0.003, 1, 2.5));
    const grooveGeo = makeRoundedBox(L.innerW - 0.04, 0.005, 0.012, 0.002, 1, 2.5);

    for (let i = 0; i < L.stepCount; i++) {
        const yStep = L.firstStepY + i * L.stepRise;
        const zStep = zAtY(yStep);

        const tread = markNamedPart(makeMesh(`ladder_step_${i + 1}`, treadGeo, matWood));
        tread.position.set(0, yStep, zStep);
        const nosing = makeMesh(`step_nosing_${i + 1}`, nosingGeo, matBrass);
        nosing.position.set(0, yStep + 0.011, zStep + 0.053);
        const gripStrip = makeMesh(`step_grip_${i + 1}`, grooveGeo, matWoodDark);
        gripStrip.position.set(0, yStep + 0.014, zStep + 0.018);
        animGroup.add(tread, nosing, gripStrip);

        makeStrutBetween(`step_tie_rod_${i + 1}`, [-L.stileX, yStep - 0.022, zStep - 0.004], [L.stileX, yStep - 0.022, zStep - 0.004], 0.006, matIron, { parent: animGroup, embed: 0.012 });

        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`step_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
            bolt.position.set(sgn * (L.ladderW * 0.5 - 0.002), yStep - 0.022, zStep - 0.004);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    treadGeo.dispose(); nosingGeo.dispose(); grooveGeo.dispose();

    // Rear lower cross-brace strut for structural rigidity & back_34 visual depth
    makeStrutBetween('rear_brace_a', [-L.stileX, L.firstStepY + 0.02, zAtY(L.firstStepY) - 0.036], [L.stileX, L.firstStepY + L.stepRise * 1.4, zAtY(L.firstStepY + L.stepRise * 1.4) - 0.036], 0.008, matBrass, { parent: animGroup, embed: 0.015 });
    makeStrutBetween('rear_brace_b', [L.stileX, L.firstStepY + 0.02, zAtY(L.firstStepY) - 0.036], [-L.stileX, L.firstStepY + L.stepRise * 1.4, zAtY(L.firstStepY + L.stepRise * 1.4) - 0.036], 0.008, matBrass, { parent: animGroup, embed: 0.015 });

    // 3. Recessed Top Librarian's Book-Caddy & Hinged Reading-Ledge Lid (lid_pivot)
    const zCaddy = zAtY(L.caddyCenterY) + 0.012;
    const caddyBox = markNamedPart(makeMesh('book_caddy_box', makeRecessedPanel(L.innerW + 0.014, L.caddyH, L.caddyD, 0.016, L.caddyH * 0.76, 0.005, { upAxis: '+y' }), matWood));
    caddyBox.position.set(0, L.caddyCenterY, zCaddy);
    const caddyVelvet = makeMesh('book_caddy_liner', makeRoundedBox(L.innerW - 0.024, 0.008, L.caddyD - 0.036, 0.003, 1, 2.5), matVelvet);
    caddyVelvet.position.set(0, L.caddyBotY + 0.026, zCaddy);
    const ledgerBook = makeMesh('caddy_index_ledger', makeRoundedBox(L.innerW * 0.42, 0.022, L.caddyD * 0.62, 0.004, 1, 2.4), matLeather);
    ledgerBook.position.set(-L.innerW * 0.16, L.caddyBotY + 0.041, zCaddy + 0.004);
    ledgerBook.rotation.y = 0.08;
    const ledgerClasp = makeMesh('caddy_ledger_clasp', makeRoundedBox(0.016, 0.024, 0.024, 0.003, 1, 2.5), matBrass);
    ledgerClasp.position.set(-L.innerW * 0.16 + L.innerW * 0.21, L.caddyBotY + 0.041, zCaddy + 0.004);
    animGroup.add(caddyBox, caddyVelvet, ledgerBook, ledgerClasp);

    // Decorative front brass plaque mounted cleanly on front of caddy box
    const plaqueFrame = makeMesh('archive_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.68, 0.044, 0.010, 0.003, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, caddyBox, '+z', 0.002, [0, 0, 0], animGroup);
    mountSurfaceDecal('archive_plaque_text', plaqueFrame, matPlaqueDecal, [L.innerW * 0.62, 0.034], { face: '+z', surfaceOffset: 0.0045 });

    // Hinged lid_pivot at upper-rear rim (Z <= baseCenter.z, opens upward -X)
    const lidHingeZ = zCaddy - L.caddyD * 0.5 + 0.006;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.caddyTopY + 0.004, lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (72 * Math.PI / 180), 0, 0] });
    const lidD = L.caddyD + 0.014;
    const lidMesh = markNamedPart(makeMesh('book_caddy_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.022, 0.020, lidD, 0.006, 2, 2.4)), matWoodDark));
    lidMesh.position.set(0, 0.010, lidD * 0.5 - 0.006);
    const lidLip = makeMesh('book_ledge_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012, 0.016, 0.014, 0.004, 1, 2.5)), matBrass);
    lidLip.position.set(0, 0.024, lidD - 0.014);
    const lidPull = makeMesh('book_lid_pull', makeRoundedBox(0.064, 0.012, 0.018, 0.004, 1, 2.5), matBrass);
    lidPull.position.set(0, 0.008, lidD + 0.002);
    lidOff.add(lidMesh, lidLip, lidPull);

    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`caddy_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032, 0.014, 0.022, 0.004, 1, 2.4), matBrass);
        hinge.position.set(sgn * (L.innerW * 0.34), L.caddyTopY + 0.002, lidHingeZ - 0.004);
        animGroup.add(hinge);
    }

    // 4. Upper Brass Rolling Carriage Hooks & Grooved Track Rollers
    const zTop = zAtY(L.yTop);
    const zRail = zTop - 0.044;
    const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.014, 0.072, L.stileD + 0.014, 0.007, 2, 2.4));
    const rollerGeo = makeLatheProfile([
        [0, -0.016], [L.rRoller, -0.016], [L.rRoller, -0.009], [L.rRoller * 0.72, -0.004],
        [L.rRoller * 0.72, 0.004], [L.rRoller, 0.009], [L.rRoller, 0.016], [0, 0.016]
    ], 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stileX;

        const collar = markNamedPart(makeMesh(`carriage_collar_${tag}`, topCollarGeo, matBrass));
        collar.position.set(sx, L.yTop - 0.028, zTop + 0.006);
        collar.rotation.x = -L.leanRad;
        animGroup.add(collar);

        const hookGeo = makeTaperedTube([
            [sx, L.yTop - 0.015, zTop + 0.008],
            [sx, L.yTop + 0.048, zTop - 0.008],
            [sx, L.yRail + 0.042, zRail],
            [sx, L.yRail + 0.014, zRail - 0.042],
            [sx, L.yRail - 0.022, zRail - 0.036]
        ], [0.014, 0.013, 0.012, 0.011, 0.010], 14, 8, { profile: 'rect', aspect: 0.75 });
        const hook = markNamedPart(makeMesh(`carriage_hook_${tag}`, hookGeo, matBrass));
        animGroup.add(hook);

        const roller = markNamedPart(makeMesh(`carriage_roller_${tag}`, rollerGeo, matBrass));
        roller.position.set(sx, L.yRail + L.rRail + L.rRoller * 0.62, zRail);
        roller.rotation.z = Math.PI * 0.5;
        const rollerPin = makeMesh(`carriage_pin_${tag}`, makeRoundedBox(0.046, 0.012, 0.012, 0.004, 1, 2.4), matIron);
        rollerPin.position.set(sx, L.yRail + L.rRail + L.rRoller * 0.62, zRail);
        animGroup.add(roller, rollerPin);
    }
    topCollarGeo.dispose(); rollerGeo.dispose();

    // Upper brass stabilizer bar tying the two carriage collars
    makeStrutBetween('upper_carriage_bar', [-L.stileX, L.yTop - 0.022, zTop + 0.006], [L.stileX, L.yTop - 0.022, zTop + 0.006], 0.011, matBrass, { parent: animGroup, embed: 0.015 });

    // 5. Optional Upper Brass Wall Track Rail, Finials & Wall-Mount Brackets
    let trackGroup = null;
    if (hasTrackRail) {
        const railGeo = makeLatheProfile([
            [0, -L.railSpan * 0.5], [L.rRail, -L.railSpan * 0.5],
            [L.rRail, L.railSpan * 0.5], [0, L.railSpan * 0.5]
        ], 14);
        const rail = markNamedPart(makeMesh('wall_track_rail', railGeo, matBrass));
        rail.position.set(0, L.yRail, zRail);
        rail.rotation.z = Math.PI * 0.5;
        animGroup.add(rail);
        railGeo.dispose();
        trackGroup = rail;

        const finialGeo = makeLatheProfile([
            [0, 0], [L.rRail * 1.15, 0], [L.rRail * 1.15, 0.014],
            [L.rRail * 1.55, 0.032], [L.rRail * 1.25, 0.052], [0, 0.060]
        ], 12);
        const rosetteGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.034, 0.012], [0.022, 0.020], [0, 0.020]
        ], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const finial = makeMesh(`track_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(sgn * (L.railSpan * 0.5 - 0.004), L.yRail, zRail);
            finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(finial);

            const bx = sgn * (L.ladderW * 0.5 + 0.16);
            const bracketRing = makeMesh(`track_bracket_ring_${tag}`, makeRoundedBox(0.026, 0.044, 0.044, 0.008, 1, 2.4), matIron);
            bracketRing.position.set(bx, L.yRail, zRail);
            animGroup.add(bracketRing);

            makeStrutBetween(`track_standoff_${tag}`, [bx, L.yRail, zRail - 0.014], [bx, L.yRail, zRail - 0.115], 0.011, matIron, { parent: animGroup, embed: 0.012 });

            const rosette = markNamedPart(makeMesh(`track_wall_rosette_${tag}`, rosetteGeo, matBrass));
            rosette.position.set(bx, L.yRail, zRail - 0.118);
            rosette.rotation.x = Math.PI * 0.5;
            animGroup.add(rosette);
        }
        finialGeo.dispose(); rosetteGeo.dispose();
    }

    // 6. Asymmetric Hero Accents: Clip-On Brass Reading Lantern (+X) & Ergonomic Side Hand-Grip (-X)
    const lampY = L.caddyBotY - 0.03;
    const lampZ = zAtY(lampY);
    const lampClamp = markNamedPart(makeMesh('reading_lamp_clamp', makeRoundedBox(L.stileW + 0.016, 0.048, L.stileD + 0.016, 0.007, 1, 2.4), matBrass));
    lampClamp.position.set(L.stileX, lampY, lampZ);
    lampClamp.rotation.x = -L.leanRad;
    animGroup.add(lampClamp);

    const lampArmGeo = makeTaperedTube([
        [L.stileX + 0.016, lampY + 0.005, lampZ],
        [L.stileX + 0.095, lampY + 0.085, lampZ + 0.025],
        [L.stileX + 0.115, lampY + 0.165, lampZ + 0.068],
        [L.stileX + 0.082, lampY + 0.185, lampZ + 0.095]
    ], [0.009, 0.008, 0.007, 0.007], 12, 8);
    const lampArm = makeMesh('reading_lamp_arm', lampArmGeo, matBrass);
    animGroup.add(lampArm);

    const shadeGeo = makeLatheProfile([
        [0, 0.085], [0.024, 0.082], [0.052, 0.046], [0.068, 0.0],
        [0.060, 0.0], [0.044, 0.044], [0.018, 0.074], [0, 0.074]
    ], 14);
    const lampShade = markNamedPart(makeMesh('reading_lamp_shade', shadeGeo, matBrass));
    lampShade.position.set(L.stileX + 0.076, lampY + 0.125, lampZ + 0.098);
    lampShade.rotation.set(0.28, 0, 0.24);
    const lampBulb = makeMesh('reading_lamp_bulb', new THREE.SphereGeometry(0.024, 10, 8), matGlow, false);
    lampBulb.position.set(L.stileX + 0.074, lampY + 0.142, lampZ + 0.102);
    const lampLens = makeMesh('reading_lamp_glass', new THREE.SphereGeometry(0.032, 10, 8), matGlass, false);
    lampLens.position.set(L.stileX + 0.072, lampY + 0.136, lampZ + 0.104);
    animGroup.add(lampShade, lampBulb, lampLens);
    shadeGeo.dispose();

    // Right-side (-X) sculpted brass climbing handrail grip
    const gripBotY = L.firstStepY + L.stepRise * 1.8;
    const gripTopY = gripBotY + 0.42;
    const gripGeo = makeTaperedTube([
        [-L.stileX - 0.014, gripBotY, zAtY(gripBotY)],
        [-L.stileX - 0.056, gripBotY + 0.03, zAtY(gripBotY + 0.03)],
        [-L.stileX - 0.058, gripTopY - 0.03, zAtY(gripTopY - 0.03)],
        [-L.stileX - 0.014, gripTopY, zAtY(gripTopY)]
    ], [0.010, 0.011, 0.011, 0.010], 14, 8);
    const gripBar = markNamedPart(makeMesh('side_climbing_grip', gripGeo, matBrass));
    animGroup.add(gripBar);

    capGeo.dispose();

    // 7. Standard Sockets & Colliders
    addSocket('top_stack', lidOff, [0, 0.022, lidD * 0.5 - 0.006], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', animGroup, [L.innerW * 0.14, L.caddyBotY + 0.032, zCaddy], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [0, L.firstStepY + L.stepRise * 2 + 0.016, zAtY(L.firstStepY + L.stepRise * 2)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.firstStepY + L.stepRise + 0.016, zAtY(L.firstStepY + L.stepRise)], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_ladder_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (trackGroup) {
        addAutoCollider(trackGroup, { name: 'col_track_rail', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}