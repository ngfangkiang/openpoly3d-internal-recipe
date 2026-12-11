// Asset: school_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (flip-top desktop lid + recessed book cubby)
// 1:1 physical space, zeroed rest pose, cozy_artisan_wood campus workstation

export const meta = {
    id: 'school_desk',
    name: 'Classic School Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_lid', 'classroom_storage', 'surface_placement'],
    sceneTags: ['school', 'desk', 'classroom', 'campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_sage', options: ['oak_sage', 'maple_navy', 'walnut_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.74, min: 0.64, max: 0.88, step: 0.04 },
        hasStudyKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak & Sage Classroom',
            values: { colorway: 'oak_sage', accentColor: '', widthSpan: 0.74, hasStudyKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Empty Desk',
            values: { colorway: 'maple_navy', accentColor: '', widthSpan: 0.64, hasStudyKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Open Study Desk',
            values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.88, hasStudyKit: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Study Lamp',
            values: { colorway: 'oak_sage', accentColor: '#FF9E2C', widthSpan: 0.76, hasStudyKit: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Exam Desk',
            values: { colorway: 'maple_navy', accentColor: '#00E5FF', widthSpan: 0.80, hasStudyKit: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['student_chair', 'classroom_chalkboard', 'school_locker', 'teacher_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_sage', 'maple_navy', 'walnut_brass'], 'oak_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.64, 0.88, 0.74);
    const hasStudyKit = options.hasStudyKit !== undefined ? Boolean(options.hasStudyKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasStudyKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_sage: {
            wood: '#B5834B', woodDark: '#7C542D', frame: '#4C6B5B', trim: '#D4A24C',
            rubber: '#2E333B', bookA: '#C93B4B', bookB: '#2F6FD6', cup: '#FFF6E5', glow: '#FF9E2C'
        },
        maple_navy: {
            wood: '#D7B584', woodDark: '#9A7648', frame: '#324A6D', trim: '#B8C4D0',
            rubber: '#2B3038', bookA: '#3B8C5A', bookB: '#D96B27', cup: '#EEF5FB', glow: '#FFF2A6'
        },
        walnut_brass: {
            wood: '#7A4F2B', woodDark: '#52331A', frame: '#363C46', trim: '#D8A84E',
            rubber: '#242830', bookA: '#8E3B46', bookB: '#36687A', cup: '#E8DFCA', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.56 * S;
    const lidThick = 0.030 * S;
    const rearLedgeD = 0.145 * S;
    const hingeGap = 0.012 * S;
    const lidD = deskD - rearLedgeD - hingeGap;
    const cubbyW = deskW - 0.075 * S;
    const cubbyH = 0.140 * S;
    const cubbyD = deskD - 0.075 * S;
    const cubbyBotY = deskH - lidThick - cubbyH;
    const legH = cubbyBotY + 0.022 * S;
    const lidHingeY = deskH - lidThick;
    const lidHingeZ = -deskD * 0.5 + rearLedgeD + hingeGap * 0.5;
    const rearLedgeZ = -deskD * 0.5 + rearLedgeD * 0.5;

    const L = strictLayout({
        S, deskW, deskH, deskD, lidThick, rearLedgeD, hingeGap, lidD,
        cubbyW, cubbyH, cubbyD, cubbyBotY, cubbyFloorY: cubbyBotY + 0.026 * S,
        legH, legX: deskW * 0.5 - 0.068 * S, legZFront: deskD * 0.5 - 0.072 * S, legZRear: -deskD * 0.5 + 0.072 * S,
        lidHingeY, lidHingeZ, rearLedgeZ,
        rLegBot: 0.016 * S, rLegTop: 0.022 * S, rFerrule: 0.019 * S, rCup: 0.036 * S, rBulb: 0.024 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFrame = makeMat('mat_desk_frame', 'primary_surface', { color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.58 });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBookA = makeMat('mat_desk_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_desk_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_desk_paper', 'secondary_trim', { color: '#F6EFE0', roughness: 0.86, metalness: 0.0 });
    const matCup = makeMat('mat_desk_cup', 'secondary_trim', { color: pal.cup, roughness: 0.38, metalness: 0.06 });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_desk_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EFE0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASS 3-B', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#8C5A2B';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('DESK NO. 14', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_book_a) matByName.mat_desk_book_a.color.set(p.bookA);
        if (matByName.mat_desk_book_b) matByName.mat_desk_book_b.color.set(p.bookB);
        if (matByName.mat_desk_cup) matByName.mat_desk_cup.color.set(p.cup);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
    });

    // Primary: Recessed upward-opening book cubby box
    const cubbyMesh = markNamedPart(makeMesh(
        'desk_book_cubby',
        makeRecessedPanel(L.cubbyW, L.cubbyH, L.cubbyD, 0.022 * S, L.cubbyH * 0.80, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    cubbyMesh.position.set(0, L.cubbyBotY + L.cubbyH * 0.5, 0);
    animGroup.add(cubbyMesh);

    // Front brass nameplate mounted cleanly proud of cubby front wall + decal
    const plaqueBezel = markNamedPart(makeMesh(
        'desk_nameplate_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.056 * S, 0.012 * S, 0.004 * S, 2, 2.5)),
        matTrim
    ));
    mountOnBounds(plaqueBezel, cubbyMesh, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);
    mountSurfaceDecal('desk_nameplate_decal', plaqueBezel, matPlaqueDecal, [0.128 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Rear modesty panel on -Z face for Back-3/4 visual richness
    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(L.cubbyW - 0.04 * S, 0.21 * S, 0.024 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    modestyPanel.position.set(0, L.cubbyBotY - 0.095 * S, L.legZRear);
    animGroup.add(modestyPanel);

    // Tubular legs + rubber floor glides + brass ferrules + continuous stretchers
    const legGeo = makeLatheProfile([
        [0, 0.022 * S], [L.rLegBot, 0.022 * S], [L.rLegBot * 1.08, 0.08 * S],
        [L.rLegTop, L.legH], [0, L.legH]
    ], 10);
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.15, 0], [L.rLegBot * 1.22, 0.016 * S],
        [L.rLegBot * 1.06, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0.024 * S], [L.rFerrule, 0.024 * S], [L.rFerrule * 1.06, 0.068 * S], [0, 0.068 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lx = sx * L.legX;
            const lz = sz > 0 ? L.legZFront : L.legZRear;
            const leg = markNamedPart(makeMesh(`desk_leg_${sTag}_${zTag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const glide = makeMesh(`desk_glide_${sTag}_${zTag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, lz);
            const fer = makeMesh(`desk_ferrule_${sTag}_${zTag}`, ferruleGeo, matTrim);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, glide, fer);
        }
        makeStrutBetween(
            `desk_stretcher_${sTag}`,
            [sx * L.legX, 0.16 * S, L.legZRear],
            [sx * L.legX, 0.16 * S, L.legZFront],
            0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S }
        );
        makeStrutBetween(
            `desk_rear_gusset_${sTag}`,
            [sx * L.legX, L.cubbyBotY - 0.16 * S, L.legZRear],
            [sx * (L.legX - 0.12 * S), L.cubbyBotY + 0.01 * S, L.legZRear],
            0.010 * S, matTrim, { parent: animGroup, embed: 0.012 * S }
        );
    }
    makeStrutBetween(
        'desk_rear_crossbar',
        [-L.legX, 0.16 * S, L.legZRear],
        [L.legX, 0.16 * S, L.legZRear],
        0.015 * S, matFrame, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose(); glideGeo.dispose(); ferruleGeo.dispose();

    // Asymmetric side satchel hook on right (-X) outer cubby wall
    const hookFlange = markNamedPart(makeMesh(
        'desk_satchel_hook_flange',
        makeRoundedBox(0.014 * S, 0.056 * S, 0.036 * S, 0.004 * S, 1, 2.5),
        matTrim
    ));
    hookFlange.position.set(-L.cubbyW * 0.5 - 0.003 * S, L.cubbyBotY + L.cubbyH * 0.48, 0.02 * S);
    const hookGeo = makeTaperedTube([
        [0, 0.010 * S, 0], [-0.028 * S, 0.004 * S, 0],
        [-0.046 * S, -0.020 * S, 0], [-0.044 * S, -0.042 * S, 0], [-0.026 * S, -0.036 * S, 0]
    ], [0.006 * S, 0.006 * S, 0.0055 * S, 0.005 * S, 0.0065 * S], 12, 8);
    const hookMesh = markNamedPart(makeMesh('desk_satchel_hook', hookGeo, matFrame));
    hookMesh.position.set(-L.cubbyW * 0.5 - 0.004 * S, L.cubbyBotY + L.cubbyH * 0.45, 0.02 * S);
    animGroup.add(hookFlange, hookMesh);

    // Static rear shelf / lamp rail behind hinge clearance zone
    const rearLedge = markNamedPart(makeMesh(
        'desk_rear_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.lidThick, L.rearLedgeD, 0.009 * S, 2, L.smoothness)),
        matWood
    ));
    rearLedge.position.set(0, L.deskH - L.lidThick * 0.5, L.rearLedgeZ);
    animGroup.add(rearLedge);

    // Two chunky brass barrel hinges along the hinge axis
    const hingeGeo = makeLatheProfile([[0, -0.034 * S], [0.009 * S, -0.034 * S], [0.009 * S, 0.034 * S], [0, 0.034 * S]], 8);
    for (const sx of [-1, 1]) {
        const hinge = makeMesh(`desk_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sx * (L.deskW * 0.28), L.lidHingeY + L.lidThick * 0.52, L.lidHingeZ);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    // Articulated flip-top desktop lid (lid_pivot stays zeroed; openAmount goes into lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-62, 0] }, defaultOpenRatio: openAmount
    }));
    const openRad = -openAmount * (56 * Math.PI / 180);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openRad, 0, 0] });

    const lidMesh = markNamedPart(makeMesh(
        'desk_flip_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.lidThick, L.lidD, 0.011 * S, 2, L.smoothness)),
        matWood
    ));
    lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5 + 0.005 * S);
    lidOff.add(lidMesh);

    const grooveTrim = makeMesh(
        'desk_pencil_groove',
        makeRoundedBox(L.deskW * 0.62, 0.007 * S, 0.022 * S, 0.003 * S, 1, 2.5),
        matWoodDark
    );
    grooveTrim.position.set(0, L.lidThick + 0.001 * S, 0.048 * S);
    lidOff.add(grooveTrim);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const guard = makeMesh(`desk_corner_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.lidThick + 0.004 * S, 0.052 * S, 0.007 * S, 1, 2.5)), matTrim);
        guard.position.set(sx * (L.deskW * 0.5 - 0.022 * S), L.lidThick * 0.5, L.lidD - 0.018 * S);
        const bumper = makeMesh(`desk_lid_bumper_${tag}`, makeRoundedBox(0.024 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.5), matRubber);
        bumper.position.set(sx * (L.cubbyW * 0.42), -0.003 * S, L.lidD - 0.045 * S);
        lidOff.add(guard, bumper);
    }

    // Stored items inside the recessed cubby (visible when lid opens)
    const cubbyBook1 = makeMesh('desk_cubby_book_a', makeRoundedBox(0.21 * S, 0.028 * S, 0.27 * S, 0.005 * S, 1, 2.4), matBookA);
    cubbyBook1.position.set(-L.cubbyW * 0.18, L.cubbyFloorY + 0.014 * S, 0.01 * S);
    cubbyBook1.rotation.y = (rand() - 0.5) * 0.09;
    const cubbyBook2 = makeMesh('desk_cubby_book_b', makeRoundedBox(0.19 * S, 0.022 * S, 0.25 * S, 0.004 * S, 1, 2.4), matBookB);
    cubbyBook2.position.set(-L.cubbyW * 0.16, L.cubbyFloorY + 0.039 * S, 0.02 * S);
    cubbyBook2.rotation.y = (rand() - 0.5) * 0.14;
    const cubbyRuler = makeMesh('desk_cubby_ruler', makeRoundedBox(0.26 * S, 0.007 * S, 0.030 * S, 0.002 * S, 1, 2.5), matPaper);
    cubbyRuler.position.set(L.cubbyW * 0.18, L.cubbyFloorY + 0.004 * S, 0.04 * S);
    cubbyRuler.rotation.y = 0.16;
    animGroup.add(cubbyBook1, cubbyBook2, cubbyRuler);

    // Optional Study Kit on the static rear ledge (stays level when lid opens)
    if (hasStudyKit) {
        const lampX = L.deskW * 0.34;
        const lampZ = L.rearLedgeZ - 0.010 * S;
        const lampClamp = markNamedPart(makeMesh('desk_lamp_clamp', makeRoundedBox(0.088 * S, 0.030 * S, 0.084 * S, 0.008 * S, 2, 2.5), matFrame));
        lampClamp.position.set(lampX, L.deskH + 0.012 * S, lampZ);
        animGroup.add(lampClamp);

        const elbowPt = [lampX + 0.028 * S, L.deskH + 0.21 * S, lampZ - 0.022 * S];
        const headPt = [lampX - 0.068 * S, L.deskH + 0.31 * S, lampZ + 0.062 * S];
        makeStrutBetween('desk_lamp_arm_low', [lampX, L.deskH + 0.022 * S, lampZ], elbowPt, 0.008 * S, matTrim, { parent: animGroup });
        makeStrutBetween('desk_lamp_arm_up', elbowPt, headPt, 0.007 * S, matTrim, { parent: animGroup });

        const shadeGeo = makeLatheProfile([
            [0, 0.076 * S], [0.024 * S, 0.076 * S], [0.070 * S, 0],
            [0.062 * S, 0], [0.018 * S, 0.068 * S], [0, 0.068 * S]
        ], 12);
        const shade = markNamedPart(makeMesh('desk_lamp_shade', shadeGeo, matFrame));
        shade.position.set(headPt[0] - 0.010 * S, headPt[1] - 0.056 * S, headPt[2] + 0.010 * S);
        shade.rotation.set(0.32, 0, 0.24);
        const bulb = makeMesh('desk_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        bulb.position.set(headPt[0] - 0.012 * S, headPt[1] - 0.042 * S, headPt[2] + 0.012 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();

        // Ceramic pencil cup + 3 tilted pencils on rear-right static ledge
        const cupX = -L.deskW * 0.34;
        const cupZ = L.rearLedgeZ;
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.88, 0], [L.rCup, 0.088 * S],
            [L.rCup * 0.86, 0.088 * S], [L.rCup * 0.78, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const cupMesh = markNamedPart(makeMesh('desk_pencil_cup', cupGeo, matCup));
        cupMesh.position.set(cupX, L.deskH - 0.002 * S, cupZ);
        animGroup.add(cupMesh);
        cupGeo.dispose();

        const pencilGeo = makeLatheProfile([
            [0, 0], [0.0045 * S, 0], [0.0045 * S, 0.118 * S], [0.0012 * S, 0.136 * S], [0, 0.136 * S]
        ], 6);
        const pencilMats = [matBookA, matBookB, matTrim];
        for (const [i, pMat] of pencilMats.entries()) {
            const ang = (i - 1) * 0.16;
            const pMesh = makeMesh(`desk_pencil_${i + 1}`, pencilGeo, pMat);
            pMesh.position.set(cupX + (i - 1) * 0.012 * S, L.deskH + 0.012 * S, cupZ + (i === 1 ? -0.008 * S : 0.006 * S));
            pMesh.rotation.set(0.10 * (i - 1), 0, ang);
            animGroup.add(pMesh);
        }
        pencilGeo.dispose();

        // Upright reference books + brass bookend near center-rear ledge
        const bookGroup = makeGroup('desk_rear_books');
        bookGroup.position.set(-L.deskW * 0.05, L.deskH - 0.002 * S, L.rearLedgeZ);
        const standBookA = makeMesh('desk_ref_book_a', makeRoundedBox(0.032 * S, 0.185 * S, 0.115 * S, 0.004 * S, 1, 2.4), matBookB);
        standBookA.position.set(-0.020 * S, 0.092 * S, 0);
        const standBookB = makeMesh('desk_ref_book_b', makeRoundedBox(0.026 * S, 0.165 * S, 0.108 * S, 0.004 * S, 1, 2.4), matBookA);
        standBookB.position.set(0.014 * S, 0.082 * S, 0.002 * S);
        standBookB.rotation.z = -0.06;
        const bookend = makeMesh('desk_bookend', makeRoundedBox(0.010 * S, 0.120 * S, 0.090 * S, 0.003 * S, 1, 2.5), matTrim);
        bookend.position.set(-0.044 * S, 0.060 * S, 0);
        bookGroup.add(standBookA, standBookB, bookend);
        animGroup.add(bookGroup);
    }

    // Standard Sockets
    addSocket('tabletop_center', lidOff, [0, L.lidThick, L.lidD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.deskH, L.rearLedgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cubbyFloorY + 0.004 * S, 0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('cup_slot', animGroup, [-L.deskW * 0.34, L.deskH, L.rearLedgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical Colliders
    addAutoCollider([cubbyMesh, rearLedge, modestyPanel], { name: 'col_desk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidMesh, { name: 'col_desk_lid', type: 'box', parentNode: lidOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}