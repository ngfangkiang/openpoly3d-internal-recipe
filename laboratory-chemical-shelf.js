// Asset: laboratory_chemical_shelf | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical laboratory chemical storage shelf with recessed lower safety cabinet, hinged twin doors,
// pull-out spill-containment tray, tiered reagent glassware, and optional fume-extraction canopy.

export const meta = {
    id: 'laboratory_chemical_shelf',
    name: 'Laboratory Chemical Shelf',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['laboratory', 'chemical', 'shelf', 'science', 'cabinet', 'clinical', 'reagents', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'hazard_steel', 'bio_teal'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHazardCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Standard', values: { colorway: 'clinical_white', widthSpan: 1.20, shelfTiers: 3, hasHazardCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench Rack', values: { colorway: 'bio_teal', widthSpan: 0.95, shelfTiers: 2, hasHazardCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Hazard Vault', values: { colorway: 'hazard_steel', widthSpan: 1.50, shelfTiers: 4, hasHazardCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Bio-Lab', values: { colorway: 'clinical_white', widthSpan: 1.25, shelfTiers: 3, hasHazardCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Reagent Frame', values: { colorway: 'hazard_steel', widthSpan: 1.35, shelfTiers: 3, hasHazardCanopy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lab_fume_hood', 'microscope_workstation', 'reagent_bottle_rack', 'biohazard_storage_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'hazard_steel', 'bio_teal'], 'clinical_white');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasHazardCanopy = options.hasHazardCanopy !== undefined ? Boolean(options.hasHazardCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasHazardCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: {
            body: '#E8EEF2', frame: '#3C4652', metal: '#B8C4D0', rubber: '#2C3138',
            hazard: '#E8A825', amber: '#B8621E', liquidA: '#1CA9C9', liquidB: '#46B86C',
            glow: '#00E5FF', beacon: '#FF9E2C'
        },
        hazard_steel: {
            body: '#525B66', frame: '#2E343D', metal: '#C2CDD8', rubber: '#22262C',
            hazard: '#F2B824', amber: '#A8521A', liquidA: '#E85D2A', liquidB: '#38B2AC',
            glow: '#FF9E2C', beacon: '#FF3B6B'
        },
        bio_teal: {
            body: '#D8EBE8', frame: '#2B4C54', metal: '#B8C8CC', rubber: '#263236',
            hazard: '#2F9E8F', amber: '#B06020', liquidA: '#3FD68A', liquidB: '#2F6FD6',
            glow: '#00E5FF', beacon: '#3FD68A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;

    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        shelfD: 0.48 * S,
        footH: 0.055 * S,
        baseCabH: 0.56 * S,
        trayBayH: 0.135 * S,
        workDeckThick: 0.036 * S,
        tierGap: 0.305 * S,
        shelfThick: 0.032 * S,
        postW: 0.044 * S,
        canopyH: 0.165 * S,
        trayStroke: 0.28 * S,
        shelfTiers,
        hasHazardCanopy,
        cabBottomY: 0.055 * S,
        cabTopY: (0.055 + 0.56) * S,
        workDeckY: (0.055 + 0.56 + 0.135) * S,
        frameTopY: (0.055 + 0.56 + 0.135 + 0.036 + shelfTiers * 0.305) * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_shelf_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06, hdrMetalness: 0.14,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_shelf_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.62, metalness: 0.22, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_shelf_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_shelf_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_shelf_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.05
    });
    const matAmber = makeMat('mat_reagent_amber', 'primary_surface', {
        color: pal.amber, roughness: 0.14, metalness: 0.12
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#CBEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquidA = makeMat('mat_liquid_a', 'primary_surface', {
        color: pal.liquidA, roughness: 0.12, metalness: 0.08
    });
    const matLiquidB = makeMat('mat_liquid_b', 'primary_surface', {
        color: pal.liquidB, roughness: 0.14, metalness: 0.08
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_lab_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
    });

    const matDecalHazard = makeCanvasDecal('mat_decal_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(20, 20, w - 40, h - 40);
        const cx = 92, cy = h * 0.5, d = 32;
        const drawDia = (x, y, col, txt) => {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.moveTo(x, y - d); ctx.lineTo(x + d, y); ctx.lineTo(x, y + d); ctx.lineTo(x - d, y);
            ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#14181D'; ctx.lineWidth = 4; ctx.stroke();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(txt, x, y + 2, d * 1.4);
        };
        drawDia(cx, cy - d, '#D9383A', '3');
        drawDia(cx - d, cy, '#2A6FD6', '2');
        drawDia(cx + d, cy, '#E8B824', '1');
        drawDia(cx, cy + d, '#F2F5F7', 'W');
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText('CHEMICAL STORAGE', 180, h * 0.36, w - 210);
        ctx.fillStyle = '#D5DEE6';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CORROSIVE & REAGENT CLASS IV', 180, h * 0.68, w - 210);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.05, transparent: false });

    const matDecalDoorLabel = makeCanvasDecal('mat_decal_door', (ctx, w, h) => {
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1B2026';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#1B2026';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42); ctx.lineTo(w * 0.72, 138); ctx.lineTo(w * 0.28, 138);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, 108, 60);
        ctx.fillStyle = '#1B2026';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('ACIDS / BASES', w * 0.5, 186, w - 48);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('KEEP DOOR LATCHED', w * 0.5, 224, w - 48);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        if (matByName.mat_shelf_body) matByName.mat_shelf_body.color.set(p.body);
        if (matByName.mat_shelf_frame) matByName.mat_shelf_frame.color.set(p.frame);
        if (matByName.mat_shelf_metal) matByName.mat_shelf_metal.color.set(p.metal);
        if (matByName.mat_shelf_hazard) matByName.mat_shelf_hazard.color.set(p.hazard);
        if (matByName.mat_liquid_a) matByName.mat_liquid_a.color.set(p.liquidA);
        if (matByName.mat_liquid_b) matByName.mat_liquid_b.color.set(p.liquidB);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lab_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_lab_glow, p.glow, 1.55);
        }
        if (matByName.mat_lab_beacon) {
            matByName.mat_lab_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_lab_beacon, p.beacon, 0.30);
            setNightEmissive(matByName.mat_lab_beacon, p.beacon, 1.65);
        }
    });

    // 1. Leveling Feet & Plinth Base
    const footPadGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.016 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(12, 8));
    const footStemGeo = makeLatheProfile([
        [0, 0.018 * S], [0.015 * S, 0.018 * S], [0.015 * S, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
    ], lodSeg(10, 6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.shelfW * 0.5 - 0.065 * S);
            const fz = sz * (L.shelfD * 0.5 - 0.065 * S);
            const pad = makeMesh(`shelf_foot_pad_${tag}`, footPadGeo, matRubber);
            pad.position.set(fx, 0, fz);
            const stem = makeMesh(`shelf_foot_stem_${tag}`, footStemGeo, matMetal);
            stem.position.set(fx, 0, fz);
            animGroup.add(pad, stem);
        }
    }
    footPadGeo.dispose();
    footStemGeo.dispose();

    const plinthRail = makeMesh('shelf_base_plinth', makeRoundedBox(L.shelfW - 0.04 * S, 0.032 * S, L.shelfD - 0.04 * S, 0.008 * S, 2, smooth), matFrame);
    plinthRail.position.set(0, L.footH + 0.004 * S, 0);
    animGroup.add(plinthRail);

    // 2. Recessed Lower Safety Cabinet (True Cavity + Interior Carboys)
    const lowerCab = markNamedPart(makeMesh(
        'lab_lower_cabinet',
        makeRecessedPanel(L.shelfW, L.baseCabH, L.shelfD, 0.038 * S, L.shelfD * 0.80, 0.010 * S, { upAxis: '+z' }),
        matBody
    ));
    lowerCab.position.set(0, L.cabBottomY + L.baseCabH * 0.5, 0);
    animGroup.add(lowerCab);

    const cabInnerShelf = makeMesh('cab_interior_shelf', makeRoundedBox(L.shelfW - 0.092 * S, 0.022 * S, L.shelfD * 0.72, 0.006 * S, 1, 2.5), matFrame);
    cabInnerShelf.position.set(0, L.cabBottomY + L.baseCabH * 0.50, -0.02 * S);
    animGroup.add(cabInnerShelf);

    const carboyGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.092 * S, 0.02 * S], [0.092 * S, 0.165 * S],
        [0.048 * S, 0.21 * S], [0.032 * S, 0.22 * S], [0.032 * S, 0.242 * S], [0, 0.242 * S]
    ], lodSeg(14, 10));
    const capGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(10, 6));
    for (const [idx, cx] of [-L.shelfW * 0.22, L.shelfW * 0.18].entries()) {
        const jug = makeMesh(`cab_carboy_${idx + 1}`, carboyGeo, idx === 0 ? matAmber : matBody);
        jug.position.set(cx, L.cabBottomY + 0.036 * S, -0.03 * S);
        const cap = makeMesh(`cab_carboy_cap_${idx + 1}`, capGeo, matHazard);
        cap.position.set(cx, L.cabBottomY + 0.274 * S, -0.03 * S);
        animGroup.add(jug, cap);
    }
    carboyGeo.dispose();
    capGeo.dispose();

    // Twin Outward-Swinging Front Safety Doors (+X hinge opens +Y; -X hinge opens -Y)
    const doorW = (L.shelfW - 0.088 * S) * 0.5 - 0.004 * S;
    const doorH = L.baseCabH - 0.084 * S;
    const doorD = 0.028 * S;
    const doorCenterY = L.cabBottomY + L.baseCabH * 0.5;
    const doorFrontZ = L.shelfD * 0.5 + 0.008 * S;
    const maxDoorRad = 1.65;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.shelfW * 0.5 - 0.044 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorCenterY, doorFrontZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * maxDoorRad, 0] });
        const panel = markNamedPart(makeMesh(
            `cab_door_${tag}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, doorD, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' })),
            matBody
        ));
        panel.position.set(-sgn * (doorW * 0.5 + 0.002 * S), 0, doorD * 0.5);
        doorOff.add(panel);

        const handle = makeMesh(`cab_door_handle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.030 * S, 0.006 * S, 1, 2.5)), matMetal);
        handle.position.set(-sgn * (doorW - 0.036 * S), 0.02 * S, doorD + 0.014 * S);
        doorOff.add(handle);

        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const knuckle = makeMesh(`cab_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.018 * S, 0.038 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
            knuckle.position.set(-sgn * 0.006 * S, hy, 0.006 * S);
            doorOff.add(knuckle);
        }

        if (sgn > 0) {
            const plaqueW = Math.min(doorW * 0.62, 0.22 * S);
            const plaqueH = Math.min(doorH * 0.44, 0.20 * S);
            const doorPlaque = makeMesh('cab_door_hazard_plaque', makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.004 * S, 1, 2.5), matFrame);
            mountOnBounds(doorPlaque, panel, '+z', 0.002 * S, [0, 0.02 * S, 0], doorOff);
            mountSurfaceDecal('decal_door_hazard', doorPlaque, matDecalDoorLabel, [plaqueW * 0.90, plaqueH * 0.90], { face: '+z', surfaceOffset: 0.0045 });
        } else {
            for (let v = 0; v < 3; v++) {
                const vent = makeMesh(`cab_door_vent_${v + 1}`, makeRoundedBox(doorW * 0.56, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5), matFrame);
                vent.position.set(-sgn * (doorW * 0.5 + 0.002 * S), -doorH * 0.26 + v * 0.026 * S, doorD + 0.002 * S);
                doorOff.add(vent);
            }
        }
    }

    // 3. Mid-Level Spill-Containment Pull-Out Tray (Prismatic Slide)
    const trayBay = makeMesh(
        'lab_tray_bay',
        makeRecessedPanel(L.shelfW, L.trayBayH, L.shelfD, 0.036 * S, L.shelfD * 0.84, 0.008 * S, { upAxis: '+z' }),
        matFrame
    );
    trayBay.position.set(0, L.cabTopY + L.trayBayH * 0.5, 0);
    animGroup.add(trayBay);

    const trayW = L.shelfW - 0.088 * S;
    const trayH = L.trayBayH - 0.036 * S;
    const trayD = L.shelfD * 0.78;
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.cabTopY + L.trayBayH * 0.5, L.shelfD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'spill_tray_box',
        makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, trayH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matBody
    ));
    trayBox.position.set(0, 0, -trayD * 0.5);
    const trayFront = makeMesh('spill_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.012 * S, trayH + 0.010 * S, 0.024 * S, 0.007 * S, 2, smooth)), matHazard);
    trayFront.position.set(0, 0, 0.008 * S);
    const trayPull = makeMesh('spill_tray_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matMetal);
    trayPull.position.set(0, 0, 0.026 * S);
    trayOff.add(trayBox, trayFront, trayPull);

    // Mini test-tube vials inside the spill tray
    const vialGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.056 * S], [0, 0.056 * S]], lodSeg(8, 6));
    const vialStopGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0, 0.014 * S]], lodSeg(8, 6));
    for (let i = 0; i < 4; i++) {
        const vx = -0.10 * S + i * 0.066 * S;
        const vz = -trayD * 0.44;
        const vial = makeMesh(`tray_vial_${i + 1}`, vialGeo, i % 2 === 0 ? matLiquidA : matLiquidB);
        vial.position.set(vx, -trayH * 0.28, vz);
        const stop = makeMesh(`tray_vial_cap_${i + 1}`, vialStopGeo, matRubber);
        stop.position.set(vx, -trayH * 0.28 + 0.054 * S, vz);
        trayOff.add(vial, stop);
    }
    vialGeo.dispose();
    vialStopGeo.dispose();

    // 4. Chemical-Resistant Work Deck & Upper Structural Frame
    const workDeck = markNamedPart(makeMesh(
        'lab_work_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.024 * S, L.workDeckThick, L.shelfD + 0.024 * S, 0.010 * S, 2, smooth)),
        matFrame
    ));
    workDeck.position.set(0, L.workDeckY + L.workDeckThick * 0.5, 0);
    animGroup.add(workDeck);

    const upperBaseY = L.workDeckY + L.workDeckThick;
    const upperH = L.frameTopY - upperBaseY;

    // Four Corner Upright Stanchions
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.shelfW * 0.5 - L.postW * 0.5 - 0.008 * S);
            const pz = sz * (L.shelfD * 0.5 - L.postW * 0.5 - 0.008 * S);
            const post = markNamedPart(makeMesh(`shelf_post_${tag}`, makeRoundedBox(L.postW, upperH + 0.02 * S, L.postW, 0.009 * S, 2, smooth), matFrame));
            post.position.set(px, upperBaseY + upperH * 0.5 - 0.008 * S, pz);
            animGroup.add(post);
        }
    }

    // Rear Perforated Backboard + Rear Service Louver & Duct Channel (BACK 3/4 polish)
    const backPanel = markNamedPart(makeMesh(
        'shelf_rear_backboard',
        makeRecessedPanel(L.shelfW - L.postW * 1.6, upperH - 0.02 * S, 0.028 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matBody
    ));
    backPanel.position.set(0, upperBaseY + upperH * 0.5, -L.shelfD * 0.5 + 0.024 * S);
    animGroup.add(backPanel);

    const rearConduit = makeMesh('shelf_rear_conduit', makeRoundedBox(0.068 * S, L.frameTopY - L.cabBottomY - 0.08 * S, 0.036 * S, 0.008 * S, 2, smooth), matFrame);
    rearConduit.position.set(L.shelfW * 0.24, (L.cabBottomY + L.frameTopY) * 0.5, -L.shelfD * 0.5 - 0.014 * S);
    animGroup.add(rearConduit);

    for (const by of [L.cabBottomY + 0.16 * S, L.workDeckY + 0.06 * S, L.frameTopY - 0.10 * S]) {
        const clampBar = makeMesh(`rear_conduit_clamp_${Math.round(by * 100)}`, makeRoundedBox(0.092 * S, 0.024 * S, 0.044 * S, 0.005 * S, 1, 2.5), matMetal);
        clampBar.position.set(L.shelfW * 0.24, by, -L.shelfD * 0.5 - 0.016 * S);
        animGroup.add(clampBar);
    }

    // 5. Shared Glassware Lathe Geometries (Watertight Capped)
    const bottleGlassGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.040 * S, 0.012 * S], [0.040 * S, 0.112 * S],
        [0.022 * S, 0.142 * S], [0.016 * S, 0.150 * S], [0.016 * S, 0.172 * S], [0, 0.172 * S]
    ], lodSeg(12, 8));
    const bottleCapGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(10, 6));
    const flaskGlassGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, 0.014 * S], [0.018 * S, 0.115 * S],
        [0.016 * S, 0.162 * S], [0.022 * S, 0.168 * S], [0, 0.168 * S]
    ], lodSeg(14, 8));
    const flaskLiquidGeo = makeLatheProfile([
        [0, 0.005 * S], [0.042 * S, 0.005 * S], [0.045 * S, 0.016 * S], [0.028 * S, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(12, 8));
    const jarGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.012 * S], [0.036 * S, 0.105 * S],
        [0.028 * S, 0.118 * S], [0, 0.118 * S]
    ], lodSeg(12, 8));
    const stopperGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.016 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(8, 6));

    // Helper: populate reagent props cleanly on each shelf surface
    const innerSpanW = L.shelfW - L.postW * 2 - 0.14 * S;
    const numCols = Math.max(3, Math.floor(innerSpanW / (0.19 * S)));

    const populateTier = (tierIdx, deckTopY) => {
        for (let c = 0; c < numCols; c++) {
            const frac = numCols === 1 ? 0 : (c / (numCols - 1)) - 0.5;
            const px = frac * (innerSpanW - 0.08 * S) + (rand() - 0.5) * 0.014 * S;
            const pz = ((c + tierIdx) % 2 === 0 ? 0.035 : -0.045) * S + (rand() - 0.5) * 0.012 * S;
            const kind = (tierIdx * 3 + c) % 4;
            const tiltY = (rand() - 0.5) * 0.25;

            if (kind === 0) {
                const b = makeMesh(`reagent_amber_${tierIdx}_${c}`, bottleGlassGeo, matAmber);
                b.position.set(px, deckTopY - 0.002 * S, pz);
                b.rotation.y = tiltY;
                const cap = makeMesh(`reagent_amber_cap_${tierIdx}_${c}`, bottleCapGeo, matRubber);
                cap.position.set(px, deckTopY + 0.168 * S, pz);
                animGroup.add(b, cap);
            } else if (kind === 1) {
                const isGlowFlask = tierIdx === 1 && c === 1;
                const liqMat = isGlowFlask ? matGlow : (c % 2 === 0 ? matLiquidA : matLiquidB);
                const liq = makeMesh(`flask_liquid_${tierIdx}_${c}`, flaskLiquidGeo, liqMat, !isGlowFlask);
                liq.position.set(px, deckTopY - 0.002 * S, pz);
                const fl = makeMesh(`flask_glass_${tierIdx}_${c}`, flaskGlassGeo, matGlass, false);
                fl.position.set(px, deckTopY - 0.002 * S, pz);
                const st = makeMesh(`flask_stopper_${tierIdx}_${c}`, stopperGeo, matRubber);
                st.position.set(px, deckTopY + 0.156 * S, pz);
                animGroup.add(liq, fl, st);
            } else if (kind === 2) {
                const jar = makeMesh(`reagent_jar_${tierIdx}_${c}`, jarGeo, matBody);
                jar.position.set(px, deckTopY - 0.002 * S, pz);
                const jCap = makeMesh(`reagent_jar_cap_${tierIdx}_${c}`, bottleCapGeo, matHazard);
                jCap.scale.set(1.45, 1.0, 1.45);
                jCap.position.set(px, deckTopY + 0.114 * S, pz);
                animGroup.add(jar, jCap);
            } else {
                const b2 = makeMesh(`reagent_clear_${tierIdx}_${c}`, bottleGlassGeo, matGlass, false);
                b2.position.set(px, deckTopY - 0.002 * S, pz);
                const core = makeMesh(`reagent_core_${tierIdx}_${c}`, flaskLiquidGeo, c % 2 === 0 ? matLiquidB : matLiquidA);
                core.scale.set(0.76, 1.25, 0.76);
                core.position.set(px, deckTopY - 0.002 * S, pz);
                const cap2 = makeMesh(`reagent_clear_cap_${tierIdx}_${c}`, bottleCapGeo, matFrame);
                cap2.position.set(px, deckTopY + 0.168 * S, pz);
                animGroup.add(core, b2, cap2);
            }
        }
    };

    // Populate work deck (tier 0) + asymmetric lab clipboard on right corner
    populateTier(0, upperBaseY);
    const clipBoard = makeMesh('lab_clipboard', makeRoundedBox(0.11 * S, 0.014 * S, 0.16 * S, 0.004 * S, 1, 2.5), matHazard);
    clipBoard.position.set(L.shelfW * 0.5 - 0.11 * S, upperBaseY + 0.006 * S, L.shelfD * 0.24);
    clipBoard.rotation.y = -0.18;
    animGroup.add(clipBoard);

    // Upper Shelf Tiers + Anti-Seismic Retaining Rails + Side Guards
    for (let t = 1; t <= L.shelfTiers; t++) {
        const tierY = upperBaseY + t * L.tierGap;
        const isTopCrown = t === L.shelfTiers;
        const deck = markNamedPart(makeMesh(
            `shelf_tier_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.018 * S, L.shelfThick, L.shelfD - 0.018 * S, 0.008 * S, 2, smooth)),
            isTopCrown ? matFrame : matBody
        ));
        deck.position.set(0, tierY - L.shelfThick * 0.5, 0);
        animGroup.add(deck);

        // Front anti-seismic stainless guard rail + side guards (for open reagent tiers)
        if (!isTopCrown) {
            const railY = tierY + 0.052 * S;
            const railZ = L.shelfD * 0.5 - L.postW * 0.5 - 0.008 * S;
            const postX = L.shelfW * 0.5 - L.postW * 0.5 - 0.008 * S;
            makeStrutBetween(`tier_front_rail_${t}`, [-postX, railY, railZ], [postX, railY, railZ], 0.007 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
            for (const sx of [-1, 1]) {
                makeStrutBetween(`tier_side_rail_${t}_${sx > 0 ? 'l' : 'r'}`, [sx * postX, railY, -railZ], [sx * postX, railY, railZ], 0.007 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
            }
            populateTier(t, tierY);
        } else {
            // Localized under-shelf LED strip on underside of top tier
            const ledBar = makeMesh('shelf_under_led_bar', makeRoundedBox(L.shelfW * 0.68, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5), matGlow, false);
            ledBar.position.set(0, tierY - L.shelfThick - 0.005 * S, L.shelfD * 0.28);
            animGroup.add(ledBar);
        }
    }

    bottleGlassGeo.dispose();
    bottleCapGeo.dispose();
    flaskGlassGeo.dispose();
    flaskLiquidGeo.dispose();
    jarGeo.dispose();
    stopperGeo.dispose();

    // 6. Optional Upper Fume Extraction Canopy + NFPA Hazard Placard + Beacon
    let topStackY = L.frameTopY;
    if (L.hasHazardCanopy) {
        const canopyY = L.frameTopY + L.canopyH * 0.5 - 0.006 * S;
        const canopy = markNamedPart(makeMesh(
            'lab_hazard_canopy',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.026 * S, L.canopyH, L.shelfD + 0.020 * S, 0.014 * S, 2, smooth)),
            matBody
        ));
        canopy.position.set(0, canopyY, 0);
        animGroup.add(canopy);

        const hazardTrim = makeMesh('canopy_hazard_stripe', makeRoundedBox(L.shelfW + 0.034 * S, 0.022 * S, L.shelfD + 0.028 * S, 0.006 * S, 1, 2.5), matHazard);
        hazardTrim.position.set(0, L.frameTopY + 0.014 * S, 0);
        animGroup.add(hazardTrim);

        // Front chemical hazard placard (mounted cleanly in front of canopy)
        const signW = Math.min(L.shelfW * 0.62, 0.64 * S);
        const signH = L.canopyH * 0.64;
        const signFrame = makeMesh('canopy_hazard_plaque', makeRoundedBox(signW, signH, 0.012 * S, 0.004 * S, 1, 2.5), matFrame);
        mountOnBounds(signFrame, canopy, '+z', 0.002 * S, [-L.shelfW * 0.06, 0.008 * S, 0], animGroup);
        mountSurfaceDecal('decal_canopy_hazard', signFrame, matDecalHazard, [signW * 0.94, signH * 0.90], { face: '+z', surfaceOffset: 0.0045 });

        // Top exhaust duct flange + asymmetric warning beacon (hero asymmetry + top-down detail)
        const ductGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.018 * S], [0.072 * S, 0.024 * S], [0.072 * S, 0.095 * S], [0, 0.095 * S]
        ], lodSeg(14, 10));
        const duct = markNamedPart(makeMesh('canopy_exhaust_duct', ductGeo, matMetal));
        duct.position.set(-L.shelfW * 0.22, L.frameTopY + L.canopyH - 0.014 * S, -0.04 * S);
        animGroup.add(duct);
        ductGeo.dispose();

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.022 * S], [0, 0.022 * S]], lodSeg(10, 8));
        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.036 * S], [0.016 * S, 0.054 * S], [0, 0.058 * S]], lodSeg(10, 8));
        const bBase = makeMesh('canopy_beacon_base', beaconBaseGeo, matFrame);
        bBase.position.set(L.shelfW * 0.34, L.frameTopY + L.canopyH - 0.010 * S, L.shelfD * 0.22);
        const bDome = makeMesh('canopy_beacon_dome', beaconDomeGeo, matBeacon, false);
        bDome.position.set(L.shelfW * 0.34, L.frameTopY + L.canopyH + 0.010 * S, L.shelfD * 0.22);
        animGroup.add(bBase, bDome);
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();

        topStackY = L.frameTopY + L.canopyH - 0.006 * S;
    }

    // 7. Strongly-Bound Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, upperBaseY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, -0.01 * S, -trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    for (let s = 1; s <= Math.min(3, L.shelfTiers); s++) {
        addSocket(`slot_${s}`, animGroup, [0, upperBaseY + (s - 1) * L.tierGap, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }

    addAutoCollider(animGroup, { name: 'col_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}