// Asset: hospital_medicine_shelf | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Clinical Pharmacy Cabinet

export const meta = {
    id: 'hospital_medicine_shelf',
    name: 'Hospital Medicine Shelf',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['hospital', 'clinic', 'medical', 'pharmacy', 'medicine', 'shelf', 'cabinet', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'surgical_mint', 'emergency_slate'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.04, min: 0.86, max: 1.24, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGlassDoors: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Pharmacy Cabinet', values: { colorway: 'clinical_white', widthSpan: 1.04, shelfTiers: 3, hasGlassDoors: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Unit', values: { colorway: 'surgical_mint', widthSpan: 0.86, shelfTiers: 2, hasGlassDoors: true, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Dispensary', values: { colorway: 'clinical_white', widthSpan: 1.24, shelfTiers: 4, hasGlassDoors: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night ER Shift', values: { colorway: 'emergency_slate', widthSpan: 1.04, shelfTiers: 4, hasGlassDoors: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Quick-Access Rack', values: { colorway: 'surgical_mint', widthSpan: 1.14, shelfTiers: 3, hasGlassDoors: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_iv_stand', 'medical_crash_cart', 'clinic_exam_table', 'pharmacy_dispensing_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'emergency_slate'], 'clinical_white');
    const widthSpan = clamp(options.widthSpan, 0.86, 1.24, 1.04);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasGlassDoors = options.hasGlassDoors !== undefined ? Boolean(options.hasGlassDoors) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasGlassDoors, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { body: '#EDF2F7', trim: '#2E86AB', steel: '#B8C4D0', dark: '#39424E', box: '#DDE8F0', red: '#D64550', glow: '#00E5FF' },
        surgical_mint: { body: '#DDF0EB', trim: '#2A7F74', steel: '#BCC8D4', dark: '#344644', box: '#E8F3EF', red: '#D94B57', glow: '#38F2C6' },
        emergency_slate: { body: '#495360', trim: '#C93B4B', steel: '#B6C2CE', dark: '#29303A', box: '#CBD4DF', red: '#E24B58', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const legH = 0.11 * S;
    const plinthH = 0.075 * S;
    const lowerH = 0.34 * S;
    const ledgeH = 0.036 * S;
    const upperH = 1.12 * S;
    const crownH = 0.135 * S;
    const cabW = widthSpan * S;
    const cabD = 0.46 * S;
    const wallThick = 0.034 * S;

    const L = strictLayout({
        S,
        cabW,
        cabD,
        wallThick,
        legH,
        plinthH,
        lowerH,
        ledgeH,
        upperH,
        crownH,
        cabH: legH + plinthH + lowerH + ledgeH + upperH + crownH,
        plinthY: legH + plinthH * 0.5,
        lowerBaseY: legH + plinthH,
        lowerMidY: legH + plinthH + lowerH * 0.5,
        ledgeY: legH + plinthH + lowerH + ledgeH * 0.5,
        ledgeTopY: legH + plinthH + lowerH + ledgeH,
        upperBaseY: legH + plinthH + lowerH + ledgeH,
        upperMidY: legH + plinthH + lowerH + ledgeH + upperH * 0.5,
        upperTopY: legH + plinthH + lowerH + ledgeH + upperH,
        crownY: legH + plinthH + lowerH + ledgeH + upperH + crownH * 0.5,
        innerW: cabW - wallThick * 2,
        innerH: upperH - wallThick * 2,
        innerD: cabD - 0.052 * S,
        drawerW: cabW - wallThick * 2 - 0.018 * S,
        drawerH: lowerH - wallThick * 2 - 0.016 * S,
        drawerD: cabD - 0.075 * S,
        drawerStroke: 0.28 * S,
        doorW: (cabW - 0.020 * S) * 0.5,
        doorH: upperH - 0.020 * S,
        doorThick: 0.022 * S,
        doorHingeX: cabW * 0.5 - 0.008 * S,
        plaqueW: Math.min(cabW * 0.54, 0.56 * S),
        plaqueH: crownH * 0.64,
        shelfTiers,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.50)
    });

    const matBody = makeMat('mat_cabinet_body', 'primary_surface', { color: pal.body, roughness: 0.40, metalness: 0.04, aoMode: 'cool' });
    const matTrim = makeMat('mat_cabinet_trim', 'secondary_trim', { color: pal.trim, roughness: 0.52, metalness: 0.06 });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_rubber_dark', 'secondary_trim', { color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_glass_door', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matAmber = makeMat('mat_bottle_amber', 'primary_surface', { color: '#C66B1E', roughness: 0.16, metalness: 0.06 });
    const matCobalt = makeMat('mat_bottle_cobalt', 'cloth_accent', { color: '#2F6FD6', roughness: 0.18, metalness: 0.06 });
    const matMedBox = makeMat('mat_med_box', 'secondary_trim', { color: pal.box, roughness: 0.78, metalness: 0.02 });
    const matMedRed = makeMat('mat_med_red', 'cloth_accent', { color: pal.red, roughness: 0.46, metalness: 0.04 });
    const matCapWhite = makeMat('mat_cap_white', 'primary_surface', { color: '#F7FAFC', roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_clinical_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_header_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E11D48';
        ctx.fillRect(30, h * 0.22, h * 0.56, h * 0.56);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(30 + h * 0.20, h * 0.30, h * 0.16, h * 0.40);
        ctx.fillRect(30 + h * 0.08, h * 0.42, h * 0.40, h * 0.16);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PHARMACY', 124, h * 0.39, w - 160);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '600 24px monospace';
        ctx.fillText('RX STORAGE · UNIT 04', 126, h * 0.72, w - 160);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.05,
        dayEmissive: '#0B1726', dayEmissiveIntensity: 0.12,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabinet_body) matByName.mat_cabinet_body.color.set(p.body);
        if (matByName.mat_cabinet_trim) matByName.mat_cabinet_trim.color.set(p.trim);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
        if (matByName.mat_rubber_dark) matByName.mat_rubber_dark.color.set(p.dark);
        if (matByName.mat_med_box) matByName.mat_med_box.color.set(p.box);
        if (matByName.mat_med_red) matByName.mat_med_red.color.set(p.red);
        if (matByName.mat_clinical_led) {
            matByName.mat_clinical_led.color.set(g);
            setDayEmissive(matByName.mat_clinical_led, g, 0.25);
            setNightEmissive(matByName.mat_clinical_led, g, 1.55);
        }
    });

    // 1. Leveling Legs & Plinth Base
    const plinthMesh = markNamedPart(makeMesh(
        'shelf_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.020 * S, L.plinthH, L.cabD - 0.020 * S, 0.012 * S, 2, L.smooth)),
        matTrim
    ));
    plinthMesh.position.set(0, L.plinthY, 0);
    animGroup.add(plinthMesh);

    const rFootPad = 0.030 * S;
    const rLegCol = 0.020 * S;
    const footPadGeo = makeLatheProfile([[0, 0], [rFootPad, 0], [rFootPad * 0.94, 0.022 * S], [rLegCol * 1.1, 0.028 * S], [0, 0.028 * S]], 12);
    const legColGeo = makeLatheProfile([[0, 0.022 * S], [rLegCol, 0.022 * S], [rLegCol * 1.15, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.cabW * 0.5 - 0.085 * S);
            const lz = sz * (L.cabD * 0.5 - 0.075 * S);
            const pad = makeMesh(`shelf_foot_pad_${tag}`, footPadGeo, matRubber);
            pad.position.set(lx, 0, lz);
            const leg = markNamedPart(makeMesh(`shelf_leg_${tag}`, legColGeo, matSteel));
            leg.position.set(lx, 0, lz);
            animGroup.add(pad, leg);
        }
    }
    footPadGeo.dispose();
    legColGeo.dispose();

    // 2. Lower Recessed Drawer Housing & Sliding Supply Drawer
    const lowerCarcass = markNamedPart(makeMesh(
        'shelf_lower_carcass',
        makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.wallThick, L.cabD - 0.048 * S, 0.010 * S, { upAxis: '+z' }),
        matBody
    ));
    lowerCarcass.position.set(0, L.lowerMidY, 0);
    animGroup.add(lowerCarcass);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.lowerMidY, L.cabD * 0.5 - 0.014 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'shelf_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matBody
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFace = makeMesh(
        'shelf_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, L.smooth)),
        matBody
    );
    drawerFace.position.set(0, 0, 0.010 * S);

    const drawerStripe = makeMesh(
        'shelf_drawer_stripe',
        makeRoundedBox(L.drawerW * 0.86, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matTrim
    );
    drawerStripe.position.set(0, -L.drawerH * 0.30, 0.024 * S);

    const handleSpan = Math.min(L.drawerW * 0.38, 0.26 * S);
    const drawerHandleBar = makeMesh(
        'shelf_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(handleSpan, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5)),
        matSteel
    );
    drawerHandleBar.position.set(0, L.drawerH * 0.14, 0.044 * S);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`shelf_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.5), matSteel);
        post.position.set(sx * (handleSpan * 0.5 - 0.014 * S), L.drawerH * 0.14, 0.030 * S);
        drawerOff.add(post);
    }

    // Sterile supplies inside the bottom drawer
    const drawerFloorY = -L.drawerH * 0.5 + L.drawerH * 0.22;
    const gauze1 = makeMesh('drawer_gauze_pack_1', makeRoundedBox(L.drawerW * 0.28, 0.055 * S, L.drawerD * 0.42, 0.008 * S, 1, 2.4), matMedBox);
    gauze1.position.set(-L.drawerW * 0.24, drawerFloorY + 0.026 * S, -L.drawerD * 0.46);
    const gauze2 = makeMesh('drawer_gauze_pack_2', makeRoundedBox(L.drawerW * 0.24, 0.048 * S, L.drawerD * 0.36, 0.008 * S, 1, 2.4), matMedRed);
    gauze2.position.set(L.drawerW * 0.22, drawerFloorY + 0.022 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFace, drawerStripe, drawerHandleBar, gauze1, gauze2);

    // 3. Mid Counter Dispensing Ledge & Upper Recessed Medicine Showcase
    const midLedge = markNamedPart(makeMesh(
        'shelf_mid_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.022 * S, L.ledgeH, L.cabD + 0.026 * S, 0.010 * S, 2, L.smooth)),
        matSteel
    ));
    midLedge.position.set(0, L.ledgeY, 0.008 * S);
    animGroup.add(midLedge);

    const upperCarcass = markNamedPart(makeMesh(
        'shelf_upper_carcass',
        makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallThick, L.cabD - 0.046 * S, 0.012 * S, { upAxis: '+z' }),
        matBody
    ));
    upperCarcass.position.set(0, L.upperMidY, 0);
    animGroup.add(upperCarcass);

    // Under-ceiling LED task light strip inside the cabinet
    const ledHousing = makeMesh('shelf_led_housing', makeRoundedBox(L.innerW * 0.84, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5), matRubber);
    ledHousing.position.set(0, L.upperTopY - L.wallThick - 0.008 * S, L.cabD * 0.22);
    const ledStrip = markNamedPart(makeMesh('shelf_interior_led_strip', makeRoundedBox(L.innerW * 0.78, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, L.upperTopY - L.wallThick - 0.016 * S, L.cabD * 0.22);
    animGroup.add(ledHousing, ledStrip);

    // 4. Internal Shelves & Medicine Bottle / Box Inventory
    const rBottleSmall = 0.026 * S;
    const bottleTallGeo = makeLatheProfile([
        [0, 0], [rBottleSmall, 0], [rBottleSmall, 0.088 * S],
        [rBottleSmall * 0.56, 0.112 * S], [rBottleSmall * 0.56, 0.132 * S], [0, 0.132 * S]
    ], 10);
    const rBottleWide = 0.033 * S;
    const bottleWideGeo = makeLatheProfile([
        [0, 0], [rBottleWide, 0], [rBottleWide, 0.068 * S],
        [rBottleWide * 0.65, 0.086 * S], [rBottleWide * 0.65, 0.102 * S], [0, 0.102 * S]
    ], 10);
    const rCapSmall = 0.018 * S;
    const capSmallGeo = makeLatheProfile([[0, 0], [rCapSmall, 0], [rCapSmall, 0.022 * S], [0, 0.022 * S]], 10);
    const rCapWide = 0.024 * S;
    const capWideGeo = makeLatheProfile([[0, 0], [rCapWide, 0], [rCapWide, 0.022 * S], [0, 0.022 * S]], 10);

    const shelfThick = 0.018 * S;
    const shelfDepth = L.innerD - 0.024 * S;
    const shelfZ = -0.006 * S;
    const baseFloorTopY = L.upperBaseY + L.wallThick;
    const tierSpanY = L.innerH / L.shelfTiers;

    for (let t = 0; t < L.shelfTiers; t++) {
        let surfaceTopY = baseFloorTopY;
        if (t > 0) {
            const shelfY = baseFloorTopY + tierSpanY * t;
            const board = markNamedPart(makeMesh(
                `shelf_board_${t}`,
                makeRoundedBox(L.innerW + 0.006 * S, shelfThick, shelfDepth, 0.004 * S, 1, 2.5),
                matSteel
            ));
            board.position.set(0, shelfY, shelfZ);
            animGroup.add(board);

            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const clip = makeMesh(`shelf_clip_${t}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.020 * S, 0.003 * S, 1, 2.5), matRubber);
                    clip.position.set(sx * (L.innerW * 0.5 - 0.006 * S), shelfY - shelfThick * 0.5 - 0.006 * S, shelfZ + sz * (shelfDepth * 0.34));
                    animGroup.add(clip);
                }
            }
            surfaceTopY = shelfY + shelfThick * 0.5;
        }

        // Populate each shelf with medicine bottles, pill jars & sterile boxes
        const usableW = L.innerW - 0.14 * S;
        const leftClusterX = -usableW * 0.33;
        const midClusterX = 0;
        const rightClusterX = usableW * 0.33;

        // Left group: tall amber & cobalt prescription bottles
        for (let b = 0; b < 3; b++) {
            const bx = leftClusterX + (b - 1) * 0.068 * S;
            const bz = shelfZ + (b === 1 ? -0.055 * S : 0.032 * S);
            const bMat = (b + t) % 2 === 0 ? matAmber : matCobalt;
            const bottle = makeMesh(`med_bottle_t${t}_${b}`, bottleTallGeo, bMat);
            bottle.position.set(bx, surfaceTopY - 0.002 * S, bz);
            bottle.rotation.y = (rand() - 0.5) * 0.35;
            const cap = makeMesh(`med_cap_t${t}_${b}`, capSmallGeo, matCapWhite);
            cap.position.set(bx, surfaceTopY + 0.126 * S, bz);
            animGroup.add(bottle, cap);
        }

        // Center group: sterile medicine cartons & first-aid case
        const boxW = Math.min(usableW * 0.24, 0.17 * S);
        const boxH = Math.min(tierSpanY * 0.44, 0.115 * S);
        const boxD = 0.12 * S;
        const medBoxA = makeMesh(`med_box_main_t${t}`, makeRoundedBox(boxW, boxH, boxD, 0.008 * S, 1, 2.4), t % 2 === 0 ? matMedBox : matMedRed);
        medBoxA.position.set(midClusterX - 0.025 * S, surfaceTopY + boxH * 0.5 - 0.002 * S, shelfZ + 0.010 * S);
        medBoxA.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(medBoxA);

        const medBoxB = makeMesh(`med_box_side_t${t}`, makeRoundedBox(boxW * 0.68, boxH * 0.72, boxD * 0.76, 0.006 * S, 1, 2.4), t % 2 === 0 ? matTrim : matMedBox);
        medBoxB.position.set(midClusterX + boxW * 0.56, surfaceTopY + boxH * 0.36 - 0.002 * S, shelfZ - 0.035 * S);
        medBoxB.rotation.y = (rand() - 0.5) * 0.16;
        animGroup.add(medBoxB);

        // Right group: wide pill jars with white safety lids
        for (let j = 0; j < 2; j++) {
            const jx = rightClusterX + (j === 0 ? -0.044 * S : 0.046 * S);
            const jz = shelfZ + (j === 0 ? 0.042 * S : -0.038 * S);
            const jar = makeMesh(`med_jar_t${t}_${j}`, bottleWideGeo, j === 0 ? matAmber : matCapWhite);
            jar.position.set(jx, surfaceTopY - 0.002 * S, jz);
            const jCap = makeMesh(`med_jar_cap_t${t}_${j}`, capWideGeo, j === 0 ? matCapWhite : matTrim);
            jCap.position.set(jx, surfaceTopY + 0.098 * S, jz);
            animGroup.add(jar, jCap);
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, surfaceTopY, shelfZ + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    bottleTallGeo.dispose();
    bottleWideGeo.dispose();
    capSmallGeo.dispose();
    capWideGeo.dispose();

    // 5. Crown Header, Top-Down Detail & Pharmacy Plaque
    const crownMesh = markNamedPart(makeMesh(
        'shelf_crown_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.crownH, L.cabD + 0.016 * S, 0.014 * S, 2, L.smooth)),
        matBody
    ));
    crownMesh.position.set(0, L.crownY, 0);
    animGroup.add(crownMesh);

    const topTrimRail = makeMesh(
        'shelf_crown_top_rail',
        makeRecessedPanel(L.cabW - 0.06 * S, 0.024 * S, L.cabD - 0.08 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
        matTrim
    );
    topTrimRail.position.set(0, L.cabH + 0.004 * S, -0.01 * S);
    animGroup.add(topTrimRail);

    const plaqueFrame = markNamedPart(makeMesh(
        'shelf_header_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.016 * S, 0.005 * S, 1, 2.5)),
        matSteel
    ));
    mountOnBounds(plaqueFrame, crownMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('shelf_header_decal', plaqueFrame, matHeaderDecal, [L.plaqueW * 0.92, L.plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    const statusLed = makeMesh('shelf_status_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
    statusLed.position.set(L.plaqueW * 0.5 + 0.045 * S, L.crownY, L.cabD * 0.5 + 0.008 * S);
    animGroup.add(statusLed);

    // 6. Optional Hinged Double Glass Doors (Outward +Z Swing)
    if (hasGlassDoors) {
        const openRad = openAmount * 1.48;
        const railW = 0.036 * S;
        const rHinge = 0.010 * S;
        const hingeGeo = makeLatheProfile([[0, -0.022 * S], [rHinge, -0.022 * S], [rHinge, 0.022 * S], [0, 0.022 * S]], 10);

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pivotName = `door_${tag}_pivot`;
            const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.doorHingeX, L.upperMidY, L.cabD * 0.5 + 0.004 * S], {
                role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
                limitsDeg: { y: sgn > 0 ? [0, 110] : [-110, 0] },
                defaultOpenRatio: openAmount
            }));
            const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openRad, 0] });

            // Local leaf extends inward from hinge (x=0) toward cabinet center (-sgn * L.doorW)
            const leafCenterX = -sgn * (L.doorW * 0.5);
            const stileOuter = makeMesh(`door_${tag}_stile_outer`, makeRoundedBox(railW, L.doorH, L.doorThick, 0.005 * S, 1, 2.5), matBody);
            stileOuter.position.set(-sgn * (railW * 0.5), 0, L.doorThick * 0.5);

            const stileInner = makeMesh(`door_${tag}_stile_inner`, makeRoundedBox(railW, L.doorH, L.doorThick, 0.005 * S, 1, 2.5), matBody);
            stileInner.position.set(-sgn * (L.doorW - railW * 0.5), 0, L.doorThick * 0.5);

            const innerSpanW = L.doorW - railW * 2 + 0.004 * S;
            const railTop = makeMesh(`door_${tag}_rail_top`, makeRoundedBox(innerSpanW, railW, L.doorThick - 0.004 * S, 0.004 * S, 1, 2.5), matBody);
            railTop.position.set(leafCenterX, L.doorH * 0.5 - railW * 0.5, L.doorThick * 0.5);

            const railBot = makeMesh(`door_${tag}_rail_bot`, makeRoundedBox(innerSpanW, railW, L.doorThick - 0.004 * S, 0.004 * S, 1, 2.5), matBody);
            railBot.position.set(leafCenterX, -L.doorH * 0.5 + railW * 0.5, L.doorThick * 0.5);

            const glassW = L.doorW - railW * 2 + 0.006 * S;
            const glassH = L.doorH - railW * 2 + 0.006 * S;
            const glassPane = markNamedPart(makeMesh(`door_${tag}_glass`, makeRoundedBox(glassW, glassH, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false));
            glassPane.position.set(leafCenterX, 0, L.doorThick * 0.5);

            // Vertical brushed-steel bar handle on meeting stile
            const handleX = -sgn * (L.doorW - railW * 0.52);
            const handleBar = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.18 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matSteel);
            handleBar.position.set(handleX, -0.06 * S, L.doorThick + 0.026 * S);
            for (const sy of [-1, 1]) {
                const stand = makeMesh(`door_${tag}_handle_stand_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.028 * S, 0.003 * S, 1, 2.5), matSteel);
                stand.position.set(handleX, -0.06 * S + sy * 0.072 * S, L.doorThick + 0.012 * S);
                doorOff.add(stand);
            }

            // Twin barrel hinges mounted on the hinge axis
            for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
                const hinge = makeMesh(`door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matSteel);
                hinge.position.set(0, hy, 0);
                doorOff.add(hinge);
            }

            doorOff.add(stileOuter, stileInner, railTop, railBot, glassPane, handleBar);
        }
        hingeGeo.dispose();
    }

    // 7. Back 3/4 Service Panel, Ventilation Louvers, Cable Channel & Anti-Tip Brackets
    const rearPanel = markNamedPart(makeMesh(
        'shelf_rear_service_panel',
        makeRecessedPanel(L.cabW * 0.72, L.upperH * 0.68, 0.020 * S, 0.026 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matBody
    ));
    rearPanel.position.set(0, L.upperMidY, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`shelf_rear_louver_${i}`, makeRoundedBox(L.cabW * 0.44, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5), matRubber);
        louver.position.set(0, L.upperTopY - 0.18 * S - i * 0.042 * S, -L.cabD * 0.5 - 0.016 * S);
        louver.rotation.x = 0.32;
        animGroup.add(louver);
    }

    const cableX = -L.cabW * 0.36;
    makeStrutBetween('shelf_rear_cable_conduit', [cableX, L.lowerBaseY + 0.06 * S, -L.cabD * 0.5 - 0.014 * S], [cableX, L.upperTopY - 0.08 * S, -L.cabD * 0.5 - 0.014 * S], 0.011 * S, matSteel, { parent: animGroup, embed: 0.008 * S });

    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`shelf_antitip_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.042 * S, 0.045 * S, 0.005 * S, 1, 2.5), matSteel);
        bracket.position.set(sx * (L.cabW * 0.38), L.cabH - 0.032 * S, -L.cabD * 0.5 - 0.018 * S);
        animGroup.add(bracket);
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, L.cabD * 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_medicine_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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