// Asset: school_locker_row | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Modular articulated row of campus hallway steel lockers with recessed bays, louvers, number plates, combination padlocks, and interior student props.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'school_locker_row',
    name: 'Row of School Lockers',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'campus_fixture', 'surface_placement'],
    sceneTags: ['locker', 'school', 'campus', 'hallway', 'storage', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_blue', options: ['classic_blue', 'varsity_red', 'sage_campus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lockerCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasSlopedTop: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Campus Blue', values: { colorway: 'classic_blue', accentColor: '', lockerCount: 3, hasSlopedTop: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pair Flat-Top', values: { colorway: 'sage_campus', accentColor: '', lockerCount: 2, hasSlopedTop: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Varsity Five-Bay Open', values: { colorway: 'varsity_red', accentColor: '', lockerCount: 5, hasSlopedTop: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Hallway', values: { colorway: 'classic_blue', accentColor: '#FF9E2C', lockerCount: 4, hasSlopedTop: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sage Flat-Top Study', values: { colorway: 'sage_campus', accentColor: '#00E5FF', lockerCount: 3, hasSlopedTop: false, openAmount: 0.3, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['campus_wooden_bench', 'school_hallway_bulletin_board', 'classroom_student_desk', 'school_drinking_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_blue', 'varsity_red', 'sage_campus'], 'classic_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lockerCount = clampInt(options.lockerCount, 2, 5, 3);
    const hasSlopedTop = options.hasSlopedTop !== undefined ? Boolean(options.hasSlopedTop) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lockerCount, hasSlopedTop, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_blue: { paint: '#2F63A8', interior: '#DCE3EC', plinth: '#363E4A', fabric: '#C93B4B', bookA: '#D4A24C', bookB: '#3B8C5A', glow: '#FF9E2C' },
        varsity_red: { paint: '#B53844', interior: '#EFE8DC', plinth: '#333842', fabric: '#2F6FD6', bookA: '#2E6F40', bookB: '#D4A24C', glow: '#FFE082' },
        sage_campus: { paint: '#4B7F66', interior: '#E8ECE6', plinth: '#3B4248', fabric: '#D97B38', bookA: '#2F6FD6', bookB: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.38 * S;
    const totalW = bayW * lockerCount;
    const plinthH = 0.11 * S;
    const bodyH = 1.66 * S;
    const bodyD = 0.48 * S;
    const topY = plinthH + bodyH;
    const slopeH = 0.14 * S;

    const L = strictLayout({
        S,
        lockerCount,
        hasSlopedTop,
        bayW,
        totalW,
        plinthH,
        bodyH,
        bodyD,
        topY,
        slopeH,
        wallT: 0.022 * S,
        doorT: 0.024 * S,
        doorGap: 0.012 * S,
        doorW: bayW - 0.022 * S,
        doorH: bodyH - 0.026 * S,
        shelfY: plinthH + bodyH * 0.74,
        rFoot: 0.022 * S,
        rHinge: 0.008 * S,
        rBottle: 0.032 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPaint = makeMat('mat_locker_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matInterior = makeMat('mat_locker_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.28
    });
    const matPlinth = makeMat('mat_locker_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.72, metalness: 0.28, hdrMetalness: 0.50,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_locker_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFabric = makeMat('mat_locker_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookA = makeMat('mat_locker_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.76, metalness: 0.02
    });
    const matBookB = makeMat('mat_locker_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.76, metalness: 0.02
    });
    const matPaper = makeMat('mat_locker_paper', 'wood_natural', {
        color: '#F5EFE2', roughness: 0.84, metalness: 0.01
    });
    const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_paint) matByName.mat_locker_paint.color.set(p.paint);
        if (matByName.mat_locker_interior) matByName.mat_locker_interior.color.set(p.interior);
        if (matByName.mat_locker_plinth) matByName.mat_locker_plinth.color.set(p.plinth);
        if (matByName.mat_locker_fabric) matByName.mat_locker_fabric.color.set(p.fabric);
        if (matByName.mat_locker_book_a) matByName.mat_locker_book_a.color.set(p.bookA);
        if (matByName.mat_locker_book_b) matByName.mat_locker_book_b.color.set(p.bookB);
        if (matByName.mat_locker_glow) {
            matByName.mat_locker_glow.color.set(g);
            setDayEmissive(matByName.mat_locker_glow, g, 0.20);
            setNightEmissive(matByName.mat_locker_glow, g, 1.45);
        }
    });

    const dialDecalMat = makeCanvasDecal('decal_padlock_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EE';
        ctx.lineWidth = w * 0.035;
        for (let t = 0; t < 12; t++) {
            const ang = (t / 12) * Math.PI * 2;
            const r0 = t % 3 === 0 ? r * 0.66 : r * 0.76;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.92, cy + Math.sin(ang) * r * 0.92);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.86, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B8C4D0';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    const bodyColliderNodes = [];

    // 1. Base Plinth & Leveling Feet
    const plinthBase = markNamedPart(makeMesh(
        'locker_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.014 * S, L.plinthH - 0.018 * S, L.bodyD - 0.024 * S, 0.008 * S, 2, L.smooth)),
        matPlinth
    ));
    plinthBase.position.set(0, 0.018 * S + (L.plinthH - 0.018 * S) * 0.5, -0.010 * S);
    animGroup.add(plinthBase);
    bodyColliderNodes.push(plinthBase);

    const toeKickStrip = makeMesh(
        'locker_toe_kick_strip',
        makeRoundedBox(L.totalW - 0.012 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matRubber
    );
    toeKickStrip.position.set(0, 0.036 * S, L.bodyD * 0.5 - 0.020 * S);
    animGroup.add(toeKickStrip);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.022 * S], [L.rFoot * 0.65, 0.028 * S], [0, 0.028 * S]], 10);
    const footCols = lockerCount >= 4 ? [-1, 0, 1] : [-1, 1];
    for (const fx of footCols) {
        for (const fz of [-1, 1]) {
            const foot = makeMesh(`locker_foot_${fx}_${fz}`, footGeo, matRubber);
            foot.position.set(fx * (L.totalW * 0.5 - 0.055 * S), 0, fz * (L.bodyD * 0.5 - 0.065 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Outer Side Trim Frames (stepped outward so zero Z-fighting with recessed bays)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endCap = markNamedPart(makeMesh(
            `locker_side_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH + 0.008 * S, L.bodyD + 0.008 * S, 0.006 * S, 2, L.smooth)),
            matPaint
        ));
        endCap.position.set(sgn * (L.totalW * 0.5 + 0.006 * S), L.plinthH + L.bodyH * 0.5, 0);
        animGroup.add(endCap);
        bodyColliderNodes.push(endCap);

        const sideTrim = makeMesh(
            `locker_side_bumper_${tag}`,
            makeRoundedBox(0.010 * S, 0.045 * S, L.bodyD - 0.06 * S, 0.004 * S, 1, 2.5),
            matPlinth
        );
        sideTrim.position.set(sgn * (L.totalW * 0.5 + 0.015 * S), L.plinthH + 0.22 * S, 0);
        animGroup.add(sideTrim);
    }

    // 3. Rear Service Panel, Stiffening Ribs & Wall Anchor Brackets (Back 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'locker_rear_service_panel',
        makeRecessedPanel(L.totalW - 0.024 * S, L.bodyH - 0.06 * S, 0.024 * S, 0.032 * S, 0.012 * S, 0.005 * S),
        matPlinth
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH + L.bodyH * 0.5, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);
    bodyColliderNodes.push(rearPanel);

    for (let i = 1; i < lockerCount; i++) {
        const rx = -L.totalW * 0.5 + i * L.bayW;
        const rearRib = makeMesh(`locker_rear_rib_${i}`, makeRoundedBox(0.022 * S, L.bodyH - 0.08 * S, 0.016 * S, 0.004 * S, 1, 2.5), matPaint);
        rearRib.position.set(rx, L.plinthH + L.bodyH * 0.5, -L.bodyD * 0.5 - 0.014 * S);
        animGroup.add(rearRib);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`locker_wall_bracket_${tag}`, makeRoundedBox(0.055 * S, 0.042 * S, 0.028 * S, 0.005 * S, 1, 2.5), matSteel);
        bracket.position.set(sgn * (L.totalW * 0.5 - 0.07 * S), L.topY - 0.08 * S, -L.bodyD * 0.5 - 0.016 * S);
        animGroup.add(bracket);
    }

    // Shared reusable small geometries
    const hingeGeo = makeLatheProfile([[0, 0], [L.rHinge, 0], [L.rHinge, 0.048 * S], [0, 0.048 * S]], 8);
    const shackleGeo = makeTaperedTube(
        [[-0.012 * S, 0, 0], [-0.012 * S, 0.020 * S, 0], [0, 0.028 * S, 0], [0.012 * S, 0.020 * S, 0], [0.012 * S, 0, 0]],
        0.0036 * S, 10, 6
    );
    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle, 0.14 * S], [L.rBottle * 0.65, 0.175 * S],
        [L.rBottle * 0.65, 0.205 * S], [0, 0.205 * S]
    ], 10);

    // 4. Per-Bay Recessed Cavities, Interior Props & Articulated Doors
    for (let i = 0; i < lockerCount; i++) {
        // Order bays from +X (asset-left, index 0) to -X (asset-right, index lockerCount-1)
        const cx = L.totalW * 0.5 - (i + 0.5) * L.bayW;
        const bayCenterY = L.plinthH + L.bodyH * 0.5;
        const bayNum = 101 + i;

        const bayShell = markNamedPart(makeMesh(
            `locker_bay_shell_${i + 1}`,
            makeRecessedPanel(L.bayW - 0.004 * S, L.bodyH, L.bodyD, L.wallT, L.bodyD - 0.036 * S, 0.006 * S, { upAxis: '+z' }),
            matInterior
        ));
        bayShell.position.set(cx, bayCenterY, 0);
        animGroup.add(bayShell);
        bodyColliderNodes.push(bayShell);

        // Front painted frame surround strips (inset cleanly around recess)
        const innerW = L.bayW - L.wallT * 2 - 0.010 * S;
        const innerD = L.bodyD - 0.060 * S;

        // Upper interior shelf + coat rod
        const shelf = makeMesh(
            `locker_shelf_${i + 1}`,
            makeRoundedBox(innerW, 0.016 * S, innerD - 0.02 * S, 0.004 * S, 1, 2.5),
            matInterior
        );
        shelf.position.set(cx, L.shelfY, -0.016 * S);
        animGroup.add(shelf);

        makeStrutBetween(
            `locker_coat_rod_${i + 1}`,
            [cx - innerW * 0.46, L.shelfY - 0.055 * S, -0.04 * S],
            [cx + innerW * 0.46, L.shelfY - 0.055 * S, -0.04 * S],
            0.007 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
        );

        // Interior storytelling props (strictly inside bay cavity, behind closed door plane)
        const bookYaw = (rand() - 0.5) * 0.14;
        const book1 = makeMesh(`locker_book_a_${i + 1}`, makeRoundedBox(0.16 * S, 0.032 * S, 0.22 * S, 0.005 * S, 1, 2.5), matBookA);
        book1.position.set(cx - 0.03 * S, L.shelfY + 0.024 * S, -0.03 * S);
        book1.rotation.y = bookYaw;
        const book2 = makeMesh(`locker_book_b_${i + 1}`, makeRoundedBox(0.15 * S, 0.028 * S, 0.21 * S, 0.005 * S, 1, 2.5), matBookB);
        book2.position.set(cx - 0.025 * S, L.shelfY + 0.054 * S, -0.035 * S);
        book2.rotation.y = -bookYaw * 0.8 + 0.05;
        animGroup.add(book1, book2);

        if (i % 2 === 0) {
            // Chunky vinyl student backpack resting on locker floor
            const packY = L.plinthH + L.wallT + 0.175 * S;
            const packBody = makeMesh(`locker_backpack_${i + 1}`, makeRoundedBox(0.22 * S, 0.34 * S, 0.15 * S, 0.042 * S, 2, 2.2), matFabric);
            packBody.position.set(cx + 0.01 * S, packY, -0.04 * S);
            packBody.rotation.set(-0.08, (rand() - 0.5) * 0.18, 0);
            const packPocket = makeMesh(`locker_backpack_pocket_${i + 1}`, makeRoundedBox(0.17 * S, 0.13 * S, 0.055 * S, 0.020 * S, 2, 2.2), matBookA);
            packPocket.position.set(0, -0.07 * S, 0.075 * S);
            packBody.add(packPocket);
            animGroup.add(packBody);
        } else {
            // Thermos flask on shelf + storage crate on floor
            const bottle = makeMesh(`locker_thermos_${i + 1}`, bottleGeo, matSteel);
            bottle.position.set(cx + 0.08 * S, L.shelfY + 0.008 * S, -0.04 * S);
            const crate = makeMesh(`locker_floor_box_${i + 1}`, makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.016 * S, 2, 2.4), matBookB);
            crate.position.set(cx, L.plinthH + L.wallT + 0.08 * S, -0.03 * S);
            crate.rotation.y = (rand() - 0.5) * 0.12;
            const notebook = makeMesh(`locker_floor_pad_${i + 1}`, makeRoundedBox(0.18 * S, 0.022 * S, 0.22 * S, 0.004 * S, 1, 2.5), matPaper);
            notebook.position.set(cx, L.plinthH + L.wallT + 0.171 * S, -0.025 * S);
            notebook.rotation.y = 0.08;
            animGroup.add(bottle, crate, notebook);
        }

        // Articulated door pivot on +X edge of each bay (+Y rotation swings outward toward +Z)
        const pivotName = i === 0
            ? 'door_l_pivot'
            : (i === lockerCount - 1 ? 'door_r_pivot' : `door_mid_${i}_pivot`);

        const openFactor = i === 0 ? 1.0 : (i === lockerCount - 1 ? 0.45 : (i === 1 ? 0.72 : 0.20));
        const openRad = openAmount * openFactor * (92 * Math.PI / 180);

        const hingeX = cx + L.doorW * 0.5;
        const hingeZ = L.bodyD * 0.5 + 0.002 * S;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, bayCenterY, hingeZ], {
            role: 'cabinet_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [0, 105] },
            defaultOpenRatio: openAmount * openFactor
        }));
        const doorOff = makeOffsetGroup(doorPivot, `${pivotName}_offset`, { rot: [0, openRad, 0] });

        // Hinge knuckles at +X seam
        for (const hy of [-L.doorH * 0.36, 0, L.doorH * 0.36]) {
            const hKnuckle = makeMesh(`locker_hinge_${i + 1}_${hy > 0 ? 't' : (hy < 0 ? 'b' : 'm')}`, hingeGeo, matSteel);
            hKnuckle.position.set(0.002 * S, hy - 0.024 * S, 0.004 * S);
            doorOff.add(hKnuckle);
        }

        // Door slab extends from x=0 to x=-L.doorW
        const doorSlab = markNamedPart(makeMesh(
            `locker_door_slab_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.008 * S, 2, L.smooth)),
            matPaint
        ));
        doorSlab.position.set(-L.doorW * 0.5, 0, L.doorT * 0.5);
        doorOff.add(doorSlab);

        // Upper & lower sculpted louver slats protruding cleanly on +Z face
        const louverW = L.doorW * 0.64;
        for (let lv = 0; lv < 3; lv++) {
            const slat = makeMesh(`locker_louver_top_${i + 1}_${lv}`, makeRoundedBox(louverW, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matPlinth);
            slat.position.set(-L.doorW * 0.5, L.doorH * 0.32 - lv * 0.036 * S, L.doorT + 0.004 * S);
            slat.rotation.x = 0.28;
            doorOff.add(slat);
        }
        for (let lv = 0; lv < 2; lv++) {
            const slat = makeMesh(`locker_louver_bot_${i + 1}_${lv}`, makeRoundedBox(louverW, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matPlinth);
            slat.position.set(-L.doorW * 0.5, -L.doorH * 0.35 - lv * 0.036 * S, L.doorT + 0.004 * S);
            slat.rotation.x = 0.28;
            doorOff.add(slat);
        }

        // Raised metal number plate + crisp 256px canvas decal
        const plateW = 0.078 * S, plateH = 0.038 * S;
        const numPlate = makeMesh(
            `locker_num_plate_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.009 * S, 0.003 * S, 1, 2.5)),
            matSteel
        );
        numPlate.position.set(-L.doorW * 0.5, L.doorH * 0.415, L.doorT + 0.004 * S);
        doorOff.add(numPlate);

        const numDecalMat = makeCanvasDecal(`decal_locker_num_${bayNum}`, (ctx, w, h) => {
            ctx.fillStyle = '#242A33';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = Math.max(4, w * 0.03);
            ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
            ctx.fillStyle = '#F5F7FA';
            ctx.font = `bold ${Math.round(h * 0.56)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(bayNum), w * 0.5, h * 0.53, w * 0.80);
        }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

        mountSurfaceDecal(`locker_num_decal_${i + 1}`, numPlate, numDecalMat, [plateW * 0.90, plateH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, parent: doorOff
        });

        // Recessed handle cup, lift latch & combination padlock on -X side of door
        const handleX = -L.doorW + 0.054 * S;
        const handleY = 0.03 * S;
        const handleCup = makeMesh(
            `locker_handle_cup_${i + 1}`,
            makeRecessedPanel(0.056 * S, 0.135 * S, 0.016 * S, 0.010 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }),
            matSteel
        );
        handleCup.position.set(handleX, handleY, L.doorT + 0.004 * S);
        const latchPull = makeMesh(
            `locker_latch_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
            matPlinth
        );
        latchPull.position.set(handleX, handleY + 0.018 * S, L.doorT + 0.014 * S);
        doorOff.add(handleCup, latchPull);

        // Combination padlock hanging from latch hasp (omit on wide-open bay 0 when openAmount > 0.6)
        if (!(i === 0 && openAmount > 0.6)) {
            const lockBody = makeMesh(
                `locker_padlock_body_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.018 * S, 0.012 * S, 2, 2.3)),
                i % 2 === 0 ? matBrass : matSteel
            );
            lockBody.position.set(handleX, handleY - 0.044 * S, L.doorT + 0.020 * S);
            const shackle = makeMesh(`locker_padlock_shackle_${i + 1}`, shackleGeo, matSteel);
            shackle.position.set(handleX, handleY - 0.024 * S, L.doorT + 0.018 * S);
            doorOff.add(lockBody, shackle);

            mountSurfaceDecal(`locker_padlock_dial_${i + 1}`, lockBody, dialDecalMat, [0.030 * S, 0.030 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: doorOff
            });
        }

        // Indexed interior shelf sockets (up to 3)
        if (i < 3) {
            addSocket(`slot_${i + 1}`, animGroup, [cx, L.shelfY + 0.010 * S, -0.02 * S], [0, 0, 0], {
                accepts: ['pickup', 'prop_small', 'vfx_status']
            });
        }
    }

    hingeGeo.dispose();
    shackleGeo.dispose();
    bottleGeo.dispose();

    // 5. Top Cap Structure (hasSlopedTop adds/removes sloped campus hood vs flat shelf + props)
    let topStackY = L.topY + 0.022 * S;
    if (L.hasSlopedTop) {
        // Sloped dust-proof hood extruded along X: u -> +Z, v -> +Y
        const halfD = L.bodyD * 0.5 + 0.008 * S;
        const slopePts = [
            [-halfD, 0],
            [halfD, 0],
            [halfD, 0.028 * S],
            [-halfD, L.slopeH]
        ];
        const slopeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slopePts, L.totalW + 0.028 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }));
        const slopeHood = markNamedPart(makeMesh('locker_sloped_top_hood', slopeGeo, matPaint));
        slopeHood.position.set(0, L.topY + 0.002 * S, 0);
        animGroup.add(slopeHood);
        bodyColliderNodes.push(slopeHood);

        // Front fascia corridor indicator light unit (localized emissive <= 10% accent rule)
        const lightHousing = markNamedPart(makeMesh(
            'locker_hallway_beacon_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.034 * S, 0.036 * S, 0.008 * S, 2, 2.4)),
            matPlinth
        ));
        lightHousing.position.set(0, L.topY + 0.044 * S, halfD - 0.038 * S);
        const lightLens = makeMesh(
            'locker_hallway_beacon_lens',
            makeRoundedBox(0.125 * S, 0.016 * S, 0.012 * S, 0.005 * S, 1, 2.5),
            matGlow, false
        );
        lightLens.position.set(0, L.topY + 0.044 * S, halfD - 0.018 * S);
        animGroup.add(lightHousing, lightLens);
        topStackY = L.topY + L.slopeH;
    } else {
        // Flat rolled-edge steel top cap + campus hardcover books & mini varsity trophy
        const flatTop = markNamedPart(makeMesh(
            'locker_flat_top_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.028 * S, 0.028 * S, L.bodyD + 0.020 * S, 0.008 * S, 2, L.smooth)),
            matPaint
        ));
        flatTop.position.set(0, L.topY + 0.014 * S, 0);
        animGroup.add(flatTop);
        bodyColliderNodes.push(flatTop);
        topStackY = L.topY + 0.028 * S;

        // Stacked books on left side of flat top
        const topBook1 = makeMesh('locker_top_book_1', makeRoundedBox(0.20 * S, 0.036 * S, 0.25 * S, 0.006 * S, 1, 2.5), matBookA);
        topBook1.position.set(L.totalW * 0.28, topStackY + 0.018 * S, 0.02 * S);
        topBook1.rotation.y = 0.14;
        const topBook2 = makeMesh('locker_top_book_2', makeRoundedBox(0.18 * S, 0.030 * S, 0.23 * S, 0.006 * S, 1, 2.5), matFabric);
        topBook2.position.set(L.totalW * 0.27, topStackY + 0.050 * S, 0.015 * S);
        topBook2.rotation.y = -0.09;
        animGroup.add(topBook1, topBook2);

        // Mini brass varsity trophy cup on right side
        const cupGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.042 * S, 0.024 * S], [0.016 * S, 0.040 * S],
            [0.018 * S, 0.072 * S], [0.054 * S, 0.125 * S], [0.050 * S, 0.135 * S], [0, 0.125 * S]
        ], 12);
        const trophy = makeMesh('locker_top_trophy', cupGeo, matBrass);
        trophy.position.set(-L.totalW * 0.26, topStackY, -0.02 * S);
        animGroup.add(trophy);
        cupGeo.dispose();

        // Compact corridor status LED bar mounted on front cornice
        const ledPod = makeMesh('locker_top_led_pod', makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5), matPlinth);
        ledPod.position.set(0, topStackY + 0.010 * S, L.bodyD * 0.5 - 0.014 * S);
        const ledLens = makeMesh('locker_top_led_lens', makeRoundedBox(0.082 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        ledLens.position.set(0, topStackY + 0.010 * S, L.bodyD * 0.5 - 0.001 * S);
        animGroup.add(ledPod, ledLens);
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('interior_socket', animGroup, [L.totalW * 0.5 - 0.5 * L.bayW, L.plinthH + L.wallT + 0.02 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(bodyColliderNodes, {
        name: 'col_locker_row_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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