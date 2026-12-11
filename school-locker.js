// Asset: school_locker | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Modular 1-3 bay hallway locker with true recessed cavities, hinged louver doors, combination dials & interior props.

export const meta = {
    id: 'school_locker',
    name: 'School Hallway Locker',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'surface_placement'],
    sceneTags: ['locker', 'school', 'campus', 'hallway', 'cabinet', 'furniture', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_blue', options: ['classic_blue', 'varsity_crimson', 'campus_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTopSlope: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Twin Locker', values: { colorway: 'classic_blue', accentColor: '', bayCount: 2, hasTopSlope: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Flat-Top Locker', values: { colorway: 'campus_sage', accentColor: '', bayCount: 1, hasTopSlope: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Varsity Triple Bank', values: { colorway: 'varsity_crimson', accentColor: '', bayCount: 3, hasTopSlope: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'After-Hours Hallway', values: { colorway: 'classic_blue', accentColor: '#00E5FF', bayCount: 2, hasTopSlope: false, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solo Sloped Locker', values: { colorway: 'varsity_crimson', accentColor: '#FF9E2C', bayCount: 1, hasTopSlope: true, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['school_student_desk', 'campus_chalkboard_stand', 'hallway_water_fountain', 'classroom_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_blue', 'varsity_crimson', 'campus_sage'], 'classic_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayCount = clampInt(options.bayCount, 1, 3, 2);
    const hasTopSlope = options.hasTopSlope !== undefined ? Boolean(options.hasTopSlope) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayCount, hasTopSlope, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_blue: { body: '#3B6FA8', frame: '#29486E', interior: '#C8D3DF', chrome: '#C6D1DC', bookA: '#C93B4B', bookB: '#D4A24C', glow: '#00E5FF' },
        varsity_crimson: { body: '#A83842', frame: '#6E222A', interior: '#D6CFC8', chrome: '#D4B46A', bookA: '#2F6FD6', bookB: '#3B8C5A', glow: '#FF9E2C' },
        campus_sage: { body: '#4E8268', frame: '#325444', interior: '#D4DBD6', chrome: '#BFC9D2', bookA: '#D97B38', bookB: '#2F6FD6', glow: '#FFF2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.42 * S;
    const bayGap = 0.008 * S;
    const totalW = bayCount * bayW + (bayCount - 1) * bayGap;
    const footH = 0.032 * S;
    const plinthH = 0.085 * S;
    const bayH = 1.64 * S;
    const cabD = 0.48 * S;
    const wallT = 0.022 * S;
    const slopeH = 0.13 * S;
    const bayBotY = footH + plinthH - 0.006 * S;
    const cabTopY = bayBotY + bayH;

    const L = strictLayout({
        S, bayCount, hasTopSlope,
        bayW, bayGap, totalW, footH, plinthH, bayH, cabD, wallT, slopeH,
        bayBotY, cabTopY,
        doorW: bayW - 0.016 * S,
        doorH: bayH - 0.020 * S,
        doorThick: 0.022 * S,
        rDial: 0.028 * S,
        rHinge: 0.009 * S,
        rHook: 0.006 * S,
        rBottle: 0.032 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_locker_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.46,
        microKind: 'metal', weathering: 'subtle'
    });
    const matInterior = makeMat('mat_locker_interior', 'primary_surface', {
        color: pal.interior, roughness: 0.56, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_locker_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBookA = makeMat('mat_locker_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_locker_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_locker_paper', 'secondary_trim', {
        color: '#F4EDE0', roughness: 0.84, metalness: 0.0
    });
    const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const dialDecalMat = makeCanvasDecal('decal_combo_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EE';
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            const isMajor = i % 6 === 0;
            const r0 = rOuter * (isMajor ? 0.62 : 0.76);
            const r1 = rOuter * 0.90;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.96);
        ctx.lineTo(cx - w * 0.05, cy - rOuter * 0.74);
        ctx.lineTo(cx + w * 0.05, cy - rOuter * 0.74);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#A8B5C4';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.28, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    const stickerDecalMat = makeCanvasDecal('decal_campus_sticker', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#2F6FD6';
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.28 : w * 0.12;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_frame) matByName.mat_locker_frame.color.set(p.frame);
        if (matByName.mat_locker_interior) matByName.mat_locker_interior.color.set(p.interior);
        if (matByName.mat_locker_chrome) matByName.mat_locker_chrome.color.set(p.chrome);
        if (matByName.mat_locker_book_a) matByName.mat_locker_book_a.color.set(p.bookA);
        if (matByName.mat_locker_book_b) matByName.mat_locker_book_b.color.set(p.bookB);
        if (matByName.mat_locker_glow) {
            matByName.mat_locker_glow.color.set(g);
            setDayEmissive(matByName.mat_locker_glow, g, 0.20);
            setNightEmissive(matByName.mat_locker_glow, g, 1.45);
        }
    });

    // Plinth & 4 Corner Rubber Feet (Zero Floating)
    const plinthMesh = markNamedPart(makeMesh(
        'locker_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.016 * S, L.plinthH, L.cabD - 0.032 * S, 0.008 * S, 2, L.smooth)),
        matFrame
    ));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, -0.008 * S);
    animGroup.add(plinthMesh);

    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.022 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`locker_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.totalW * 0.5 - 0.055 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S) - 0.008 * S);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Shared geometries for hardware
    const hingeGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rHinge, -0.028 * S], [L.rHinge, 0.028 * S], [0, 0.028 * S]
    ], 8);
    const dialBodyGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.010 * S], [L.rDial * 0.86, 0.016 * S], [0, 0.016 * S]
    ], 14);
    dialBodyGeo.rotateX(Math.PI * 0.5);

    const hookCurve = [
        [0, 0.024 * S, 0],
        [0, -0.012 * S, 0.006 * S],
        [0, -0.024 * S, 0.024 * S],
        [0, -0.008 * S, 0.036 * S]
    ];
    const hookGeo = makeTaperedTube(hookCurve, [L.rHook, L.rHook * 0.9, L.rHook * 0.85, L.rHook * 0.65], 10, 6, { capEnds: true });

    const pivotNames = L.bayCount === 1
        ? ['door_l_pivot']
        : L.bayCount === 2
            ? ['door_l_pivot', 'door_r_pivot']
            : ['door_l_pivot', 'door_mid_pivot', 'door_r_pivot'];

    // Build Locker Bays (left +X to right -X)
    for (let i = 0; i < L.bayCount; i++) {
        const bayCenterX = (L.bayCount - 1) * 0.5 * (L.bayW + L.bayGap) - i * (L.bayW + L.bayGap);
        const bayCenterY = L.bayBotY + L.bayH * 0.5;
        const innerW = L.bayW - L.wallT * 2 - 0.008 * S;
        const innerD = L.cabD - L.wallT - 0.024 * S;

        // True hollow recessed cabinet bay (zero BLIND_SEALED_DOOR)
        const bayShell = markNamedPart(makeMesh(
            `locker_bay_${i + 1}`,
            makeRecessedPanel(L.bayW, L.bayH, L.cabD, L.wallT, L.cabD - L.wallT, 0.008 * S, { upAxis: '+z' }),
            matBody
        ));
        bayShell.position.set(bayCenterX, bayCenterY, 0);
        animGroup.add(bayShell);

        // Interior Shelves
        const upperShelfY = L.bayBotY + L.bayH * 0.74;
        const lowerShelfY = L.bayBotY + L.bayH * 0.16;
        const shelfGeo = makeRoundedBox(innerW, 0.018 * S, innerD, 0.004 * S, 1, 2.5);
        const upperShelf = makeMesh(`locker_shelf_upper_${i + 1}`, shelfGeo, matInterior);
        upperShelf.position.set(bayCenterX, upperShelfY, -0.006 * S);
        const lowerShelf = makeMesh(`locker_shelf_lower_${i + 1}`, shelfGeo, matInterior);
        lowerShelf.position.set(bayCenterX, lowerShelfY, -0.006 * S);
        animGroup.add(upperShelf, lowerShelf);
        shelfGeo.dispose();

        // Interior Back Coat Hook & Ceiling LED Strip
        const hookBack = makeMesh(`locker_hook_${i + 1}`, hookGeo, matChrome);
        hookBack.position.set(bayCenterX, L.bayBotY + L.bayH * 0.58, -L.cabD * 0.5 + L.wallT + 0.004 * S);
        animGroup.add(hookBack);

        const lightBar = makeMesh(
            `locker_interior_led_${i + 1}`,
            makeRoundedBox(innerW * 0.56, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4),
            matGlow,
            false
        );
        lightBar.position.set(bayCenterX, L.cabTopY - L.wallT - 0.008 * S, 0.04 * S);
        animGroup.add(lightBar);

        // Interior Props in Hero Bay (i === 0)
        if (i === 0) {
            const bookW = 0.18 * S, bookH = 0.036 * S, bookD = 0.24 * S;
            const book1 = makeMesh('locker_textbook_1', makeRoundedBox(bookW, bookH, bookD, 0.005 * S, 1, 2.5), matBookA);
            book1.position.set(bayCenterX - 0.03 * S, upperShelfY + 0.009 * S + bookH * 0.5, -0.01 * S);
            book1.rotation.y = (rand() - 0.5) * 0.14;
            const pages1 = makeMesh('locker_textbook_1_pages', makeRoundedBox(bookW - 0.014 * S, bookH - 0.008 * S, bookD - 0.012 * S, 0.002 * S, 1, 2.4), matPaper);
            pages1.position.set(0.004 * S, 0, 0.004 * S);
            book1.add(pages1);

            const book2 = makeMesh('locker_textbook_2', makeRoundedBox(bookW * 0.90, bookH * 0.85, bookD * 0.92, 0.005 * S, 1, 2.5), matBookB);
            book2.position.set(bayCenterX - 0.02 * S, upperShelfY + 0.009 * S + bookH + bookH * 0.425, -0.02 * S);
            book2.rotation.y = 0.18 + (rand() - 0.5) * 0.10;
            animGroup.add(book1, book2);

            const bottleGeo = makeLatheProfile([
                [0, 0], [L.rBottle, 0], [L.rBottle, 0.14 * S], [L.rBottle * 0.55, 0.175 * S],
                [L.rBottle * 0.55, 0.20 * S], [L.rBottle * 0.62, 0.205 * S], [L.rBottle * 0.62, 0.22 * S], [0, 0.22 * S]
            ], 12);
            const bottle = makeMesh('locker_water_bottle', bottleGeo, matChrome);
            bottle.position.set(bayCenterX + 0.09 * S, lowerShelfY + 0.009 * S, 0.02 * S);
            animGroup.add(bottle);
            bottleGeo.dispose();
        }

        // Inter-Bay Mullion Bridge (eliminates any gap or coplanar seam between bays)
        if (i < L.bayCount - 1) {
            const mullionX = bayCenterX - (L.bayW + L.bayGap) * 0.5;
            const mullion = makeMesh(
                `locker_mullion_${i + 1}`,
                makeRoundedBox(L.bayGap + 0.010 * S, L.bayH - 0.012 * S, L.cabD + 0.008 * S, 0.004 * S, 1, 2.5),
                matFrame
            );
            mullion.position.set(mullionX, bayCenterY, 0);
            animGroup.add(mullion);
        }

        // Articulated Hinged Door (hinged on +X edge, swings outward toward +Z with +Y rotation)
        const pName = pivotNames[i];
        const doorOpenRatio = i === 0 ? openAmount : openAmount * (i === 1 ? 0.52 : 0.28);
        const openRad = doorOpenRatio * (102 * Math.PI / 180);
        const hingeX = bayCenterX + L.doorW * 0.5;
        const hingeZ = L.cabD * 0.5 + 0.008 * S;

        const doorPivot = markNamedPart(mountPivotAtLocal(pName, animGroup, [hingeX, bayCenterY, hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [0, 110] }, defaultOpenRatio: doorOpenRatio
        }));
        const doorOff = makeOffsetGroup(doorPivot, `${pName}_offset`, { rot: [0, openRad, 0] });

        // Door Leaf
        const doorLeaf = markNamedPart(makeMesh(
            `locker_door_leaf_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.007 * S, 2, L.smooth)),
            matBody
        ));
        doorLeaf.position.set(-L.doorW * 0.5, 0, L.doorThick * 0.5);
        doorOff.add(doorLeaf);

        // Two Barrel Hinges along local X = 0
        for (const hy of [L.doorH * 0.32, -L.doorH * 0.32]) {
            const knuckle = makeMesh(`locker_hinge_${i + 1}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matChrome);
            knuckle.position.set(0, hy, 0.004 * S);
            doorOff.add(knuckle);
        }

        // Upper & Lower Louvered Vents
        const louverGeo = makeRoundedBox(L.doorW * 0.64, 0.015 * S, 0.012 * S, 0.003 * S, 1, 2.4);
        for (let k = 0; k < 4; k++) {
            const louvTop = makeMesh(`locker_louver_top_${i + 1}_${k + 1}`, louverGeo, matFrame);
            louvTop.position.set(-L.doorW * 0.5, L.doorH * 0.25 - k * 0.032 * S, L.doorThick + 0.004 * S);
            louvTop.rotation.x = 0.28;
            doorOff.add(louvTop);
        }
        for (let k = 0; k < 3; k++) {
            const louvBot = makeMesh(`locker_louver_bot_${i + 1}_${k + 1}`, louverGeo, matFrame);
            louvBot.position.set(-L.doorW * 0.5, -L.doorH * 0.26 - k * 0.032 * S, L.doorThick + 0.004 * S);
            louvBot.rotation.x = 0.28;
            doorOff.add(louvBot);
        }
        louverGeo.dispose();

        // Recessed Handle Pocket, Lift Latch & Combination Dial
        const handleX = -L.doorW + 0.072 * S;
        const handleY = 0.02 * S;
        const pocket = makeMesh(
            `locker_handle_pocket_${i + 1}`,
            makeRecessedPanel(0.068 * S, 0.145 * S, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
            matFrame
        );
        pocket.position.set(handleX, handleY, L.doorThick + 0.007 * S);
        const latch = makeMesh(
            `locker_latch_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
            matChrome
        );
        latch.position.set(handleX, handleY + 0.018 * S, L.doorThick + 0.018 * S);

        const dialMesh = makeMesh(`locker_dial_${i + 1}`, dialBodyGeo, matChrome);
        dialMesh.position.set(handleX, handleY - 0.115 * S, L.doorThick + 0.002 * S);

        const statusLed = makeMesh(
            `locker_status_led_${i + 1}`,
            makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4),
            matGlow,
            false
        );
        statusLed.position.set(handleX, handleY + 0.092 * S, L.doorThick + 0.005 * S);
        doorOff.add(pocket, latch, dialMesh, statusLed);

        mountSurfaceDecal(`locker_dial_face_${i + 1}`, dialMesh, dialDecalMat, [L.rDial * 1.65, L.rDial * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Numbered Nameplate Plaque (above upper louvers)
        const plateW = 0.115 * S, plateH = 0.052 * S;
        const plateFrame = makeMesh(
            `locker_nameplate_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.012 * S, 0.004 * S, 1, 2.5)),
            matChrome
        );
        plateFrame.position.set(-L.doorW * 0.5, L.doorH * 0.38, L.doorThick + 0.006 * S);
        doorOff.add(plateFrame);

        const lockerNum = String(101 + i);
        const plateDecalMat = makeCanvasDecal(`decal_plate_${lockerNum}`, (ctx, w, h) => {
            ctx.fillStyle = '#1E242E';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = h * 0.07;
            ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = `bold ${Math.round(h * 0.56)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(lockerNum, w * 0.5, h * 0.54, w * 0.82);
        }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

        mountSurfaceDecal(`locker_plate_num_${i + 1}`, plateFrame, plateDecalMat, [plateW * 0.86, plateH * 0.78], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Hero Asymmetry: Campus Star Sticker on Bay 0 Door
        if (i === 0) {
            mountSurfaceDecal('locker_hero_sticker', doorLeaf, stickerDecalMat, [0.082 * S, 0.082 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045,
                offsetUV: [0.065 * S, 0.03 * S], rollDeg: -14
            });
        }
    }
    hingeGeo.dispose();
    dialBodyGeo.dispose();
    hookGeo.dispose();

    // Top Hood (Sloped Anti-Clutter Hood OR Flat Stackable Cap with Rails)
    let topStackY = L.cabTopY;
    if (L.hasTopSlope) {
        const slopePts = [
            [-L.cabD * 0.5, 0],
            [L.cabD * 0.5, 0],
            [L.cabD * 0.5, 0.016 * S],
            [-L.cabD * 0.5, L.slopeH]
        ];
        const slopeGeo = makeBeveledExtrude(slopePts, L.totalW - 0.012 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        const slopeMesh = markNamedPart(makeMesh('locker_top_slope_hood', slopeGeo, matBody));
        slopeMesh.position.set(0, L.cabTopY + 0.002 * S, 0);
        const ridgeTrim = makeMesh(
            'locker_top_ridge_trim',
            makeRoundedBox(L.totalW + 0.006 * S, 0.020 * S, 0.028 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        ridgeTrim.position.set(0, L.cabTopY + L.slopeH - 0.004 * S, -L.cabD * 0.5 + 0.012 * S);
        animGroup.add(slopeMesh, ridgeTrim);
        topStackY = L.cabTopY + L.slopeH * 0.55;
    } else {
        const flatCap = markNamedPart(makeMesh(
            'locker_top_flat_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.012 * S, 0.024 * S, L.cabD - 0.012 * S, 0.006 * S, 2, L.smooth)),
            matFrame
        ));
        flatCap.position.set(0, L.cabTopY + 0.012 * S, 0);
        const backRail = makeMesh(
            'locker_top_back_rail',
            makeRoundedBox(L.totalW - 0.036 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.5),
            matChrome
        );
        backRail.position.set(0, L.cabTopY + 0.032 * S, -L.cabD * 0.5 + 0.024 * S);
        animGroup.add(flatCap, backRail);
        topStackY = L.cabTopY + 0.024 * S;
    }

    // Side Trim Bumper Rails (Left & Right Outer Walls)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const ry of [0.30, 0.72]) {
            const sideRail = makeMesh(
                `locker_side_rail_${tag}_${ry > 0.5 ? 'up' : 'low'}`,
                makeRoundedBox(0.014 * S, 0.032 * S, L.cabD - 0.06 * S, 0.005 * S, 1, 2.5),
                matFrame
            );
            sideRail.position.set(sx * (L.totalW * 0.5 + 0.004 * S), L.bayBotY + L.bayH * ry, 0);
            animGroup.add(sideRail);
        }
    }

    // Rear Service Panel & Stiffening Ribs (Back 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'locker_rear_service_panel',
        makeRecessedPanel(L.totalW - 0.04 * S, L.bayH - 0.08 * S, 0.024 * S, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matFrame
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.bayBotY + L.bayH * 0.5, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    for (const ry of [0.28, 0.52, 0.76]) {
        const rib = makeMesh(
            `locker_rear_rib_${Math.round(ry * 100)}`,
            makeRoundedBox(L.totalW - 0.12 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matBody
        );
        rib.position.set(0, L.bayBotY + L.bayH * ry, -L.cabD * 0.5 - 0.016 * S);
        animGroup.add(rib);
    }

    // Sockets & Analytical Collider
    const heroBayX = (L.bayCount - 1) * 0.5 * (L.bayW + L.bayGap);
    addSocket('interior_socket', animGroup, [heroBayX, L.bayBotY + L.bayH * 0.45, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('slot_1', animGroup, [heroBayX, L.bayBotY + L.bayH * 0.74 + 0.012 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_2', animGroup, [heroBayX, L.bayBotY + L.bayH * 0.16 + 0.012 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_locker_body', type: 'box', parentNode: animGroup, layer: 'prop' });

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