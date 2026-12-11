// Asset: tactical_folding_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'tactical_folding_desk',
    name: 'Tactical Folding Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_compartment', 'folding_frame', 'surface_placement'],
    sceneTags: ['desk', 'tactical', 'folding', 'workstation', 'industrial', 'heavy', 'office', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.36, min: 1.10, max: 1.62, step: 0.08 },
        hasCommsRiser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Ops Olive', values: { colorway: 'olive_drab', accentColor: '', widthSpan: 1.36, hasCommsRiser: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desert Recon', values: { colorway: 'desert_tan', accentColor: '', widthSpan: 1.10, hasCommsRiser: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Command Center Max', values: { colorway: 'night_ops', accentColor: '', widthSpan: 1.62, hasCommsRiser: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ops Telemetry', values: { colorway: 'night_ops', accentColor: '#00E5FF', widthSpan: 1.44, hasCommsRiser: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Map Table', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', widthSpan: 1.54, hasCommsRiser: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_folding_chair', 'rugged_comms_terminal', 'field_equipment_locker', 'portable_generator_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'night_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.62, 1.36);
    const hasCommsRiser = options.hasCommsRiser !== undefined ? Boolean(options.hasCommsRiser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCommsRiser, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.50);

    const PALETTES = {
        olive_drab: { body: '#4D5844', frame: '#2E333B', trim: '#C8A24A', rubber: '#25292E', cloth: '#5B624E', glow: '#FF9E2C', hud: '#66FF99' },
        desert_tan: { body: '#A89474', frame: '#3C3A35', trim: '#D4A24C', rubber: '#2D2B28', cloth: '#877456', glow: '#FF9E2C', hud: '#FFD166' },
        night_ops: { body: '#363E4A', frame: '#21252C', trim: '#AEB9C6', rubber: '#1C2026', cloth: '#2D343E', glow: '#00E5FF', hud: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hudHex = resolveHex(accentColor, pal.hud);

    const deskW = widthSpan * S;
    const deskH = 0.75 * S;
    const deskD = 0.72 * S;
    const topThick = 0.056 * S;
    const apronH = 0.125 * S;
    const L = strictLayout({
        S,
        deskW,
        deskH,
        deskD,
        topThick,
        apronH,
        apronY: deskH - topThick - apronH * 0.5 + 0.008 * S,
        legH: deskH - topThick + 0.012 * S,
        legInsetX: deskW * 0.5 - 0.11 * S,
        legInsetZ: deskD * 0.5 - 0.10 * S,
        drawerW: Math.min(0.42 * S, deskW * 0.34),
        drawerH: 0.102 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.30 * S,
        lidW: Math.min(0.40 * S, deskW * 0.32),
        lidD: 0.32 * S,
        lidThick: 0.022 * S,
        lidCenterX: -deskW * 0.24,
        lidCenterZ: 0.08 * S,
        riserZ: -deskD * 0.5 + 0.085 * S,
        riserH: 0.28 * S,
        rLeg: 0.021 * S,
        rFoot: 0.032 * S,
        rPin: 0.014 * S,
        rAnt: 0.008 * S
    });

    const matBody = makeMat('mat_tact_body', 'primary_surface', {
        color: pal.body, roughness: 0.58, metalness: 0.24, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_tact_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tact_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_tact_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_tact_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_tact_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('mat_tact_map_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(218, 228, 210, 0.42)';
        ctx.lineWidth = 2;
        const step = 48;
        for (let x = 24; x < w - 20; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, h - 24); ctx.stroke();
        }
        for (let y = 24; y < h - 20; y += step) {
            ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(w - 24, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255, 198, 92, 0.72)';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.beginPath();
        ctx.arc(w * 0.54, h * 0.50, 78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.54 - 96, h * 0.50); ctx.lineTo(w * 0.54 + 96, h * 0.50);
        ctx.moveTo(w * 0.54, h * 0.50 - 96); ctx.lineTo(w * 0.54, h * 0.50 + 96);
        ctx.stroke();
        ctx.fillStyle = 'rgba(235, 240, 228, 0.85)';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SECTOR 04 // GRID 1:500', 36, 58, w - 72);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('CM  10   20   30   40   50', 36, h - 34, w - 72);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02, transparent: true });

    const matScreenDecal = makeCanvasDecal('mat_tact_hud_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B141A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
        ctx.lineWidth = 2;
        for (let x = 32; x < w; x += 48) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 32; y < h; y += 48) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.strokeStyle = hudHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath(); ctx.arc(w * 0.36, h * 0.54, 110, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.36, h * 0.54, 62, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = hudHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('TAC-LINK V4', 38, 72, w - 76);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SIG: 98%', w * 0.62, 190, w * 0.34);
        ctx.fillText('BAT: 84%', w * 0.62, 240, w * 0.34);
        ctx.fillText('LINK: OK', w * 0.62, 290, w * 0.34);
        ctx.fillRect(w * 0.62, 330, 128, 22);
        ctx.fillRect(w * 0.62, 368, 96, 22);
    }, {
        width: 512, height: 512, roughness: 0.14, metalness: 0.10, transparent: false,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.10 : 0.32,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.32,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.hud);
        if (matByName.mat_tact_body) matByName.mat_tact_body.color.set(p.body);
        if (matByName.mat_tact_frame) matByName.mat_tact_frame.color.set(p.frame);
        if (matByName.mat_tact_trim) matByName.mat_tact_trim.color.set(p.trim);
        if (matByName.mat_tact_rubber) matByName.mat_tact_rubber.color.set(p.rubber);
        if (matByName.mat_tact_cloth) matByName.mat_tact_cloth.color.set(p.cloth);
        if (matByName.mat_tact_glow) {
            matByName.mat_tact_glow.color.set(g);
            setDayEmissive(matByName.mat_tact_glow, g, 0.24);
            setNightEmissive(matByName.mat_tact_glow, g, 1.55);
        }
        if (matByName.mat_tact_hud_screen) {
            setDayEmissive(matByName.mat_tact_hud_screen, h, 0.32);
            setNightEmissive(matByName.mat_tact_hud_screen, h, 1.10);
        }
    });

    // 1. Primary Tabletop Slab + Corner Bumpers + Center Seam Hinges
    const topMesh = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, smooth)), matBody));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.topThick + 0.016 * S, 0.088 * S, 0.014 * S, 2, 2.35));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bump = makeMesh(`desk_corner_bumper_${tag}`, bumperGeo, matRubber);
            bump.position.set(sx * (L.deskW * 0.5 - 0.026 * S), L.deskH - L.topThick * 0.5, sz * (L.deskD * 0.5 - 0.026 * S));
            animGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    const seamBar = makeMesh('desk_fold_seam_bar', makeRoundedBox(0.024 * S, 0.012 * S, L.deskD - 0.04 * S, 0.004 * S, 1, 2.6), matFrame);
    seamBar.position.set(0, L.deskH - L.topThick - 0.002 * S, 0);
    animGroup.add(seamBar);

    const deskMatW = L.deskW * 0.44;
    const deskMatD = L.deskD * 0.58;
    const tacticalMat = markNamedPart(makeMesh('desk_tactical_mat', makeRoundedBox(deskMatW, 0.009 * S, deskMatD, 0.004 * S, 1, 2.6), matRubber));
    tacticalMat.position.set(L.deskW * 0.22, L.deskH + 0.0045 * S, 0.05 * S);
    animGroup.add(tacticalMat);
    mountSurfaceDecal('desk_mat_grid_decal', tacticalMat, matMapDecal, [deskMatW * 0.90, deskMatD * 0.88], {
        face: '+y', surfaceOffset: 0.0045 * S
    });

    // 2. Recessed Tabletop Storage Bay + Flip-Up Tactical Lid (lid_pivot)
    const bayWell = markNamedPart(makeMesh('desk_gear_bay', makeRecessedPanel(L.lidW, 0.044 * S, L.lidD, 0.018 * S, 0.034 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    bayWell.position.set(L.lidCenterX, L.deskH - 0.012 * S, L.lidCenterZ);
    animGroup.add(bayWell);

    const bayDivider = makeMesh('desk_gear_bay_divider', makeRoundedBox(0.012 * S, 0.026 * S, L.lidD - 0.044 * S, 0.003 * S, 1, 2.6), matRubber);
    bayDivider.position.set(L.lidCenterX, L.deskH - 0.016 * S, L.lidCenterZ);
    animGroup.add(bayDivider);

    const lidHingeZ = L.lidCenterZ - L.lidD * 0.5;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lidCenterX, L.deskH + 0.011 * S, lidHingeZ], {
        role: 'storage_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const lidSlab = markNamedPart(makeMesh('desk_gear_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW + 0.014 * S, L.lidThick, L.lidD + 0.010 * S, 0.006 * S, 2, smooth)), matBody));
    lidSlab.position.set(0, 0, L.lidD * 0.5);
    const lidRibL = makeMesh('desk_lid_rib_l', makeRoundedBox(0.024 * S, 0.009 * S, L.lidD * 0.72, 0.003 * S, 1, 2.5), matFrame);
    lidRibL.position.set(L.lidW * 0.34, L.lidThick * 0.5 + 0.003 * S, L.lidD * 0.5);
    const lidRibR = makeMesh('desk_lid_rib_r', makeRoundedBox(0.024 * S, 0.009 * S, L.lidD * 0.72, 0.003 * S, 1, 2.5), matFrame);
    lidRibR.position.set(-L.lidW * 0.34, L.lidThick * 0.5 + 0.003 * S, L.lidD * 0.5);
    const lidLatch = makeMesh('desk_lid_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6)), matTrim);
    lidLatch.position.set(0, L.lidThick * 0.5 + 0.004 * S, L.lidD - 0.022 * S);
    lidOff.add(lidSlab, lidRibL, lidRibR, lidLatch);

    const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.044 * S], [0, 0.044 * S]], 8);
    for (const sgn of [-1, 1]) {
        const kn = makeMesh(`desk_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(L.lidCenterX + sgn * L.lidW * 0.30 + 0.022 * S, L.deskH + 0.010 * S, lidHingeZ);
        animGroup.add(kn);
    }
    hingeKnuckleGeo.dispose();

    // 3. Structural Apron Rails, Rear Service Panel, Cable Trough & Carry Handle (Back-3/4 Polish)
    const apronBack = markNamedPart(makeMesh('desk_apron_rear_panel', makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.006 * S), matFrame));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.deskD * 0.5 + 0.062 * S);
    animGroup.add(apronBack);

    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(L.deskW * 0.52, 0.072 * S, 0.088 * S, 0.012 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, L.apronY - 0.056 * S, -L.deskD * 0.5 + 0.108 * S);
    animGroup.add(cableTray);

    const carryHandle = makeMesh('desk_rear_carry_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.5)), matRubber);
    carryHandle.position.set(0, L.apronY, -L.deskD * 0.5 + 0.012 * S);
    animGroup.add(carryHandle);
    for (const sgn of [-1, 1]) {
        const hBracket = makeMesh(`desk_carry_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.042 * S, 0.005 * S, 1, 2.5), matTrim);
        hBracket.position.set(sgn * 0.082 * S, L.apronY, -L.deskD * 0.5 + 0.032 * S);
        animGroup.add(hBracket);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`desk_apron_side_${tag}`, makeRoundedBox(0.042 * S, L.apronH, L.deskD - 0.16 * S, 0.008 * S, 1, 2.5), matFrame);
        sideApron.position.set(sgn * (L.deskW * 0.5 - 0.085 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Side MOLLE Utility Pouch on Right Flank (-X) for Hero Asymmetry
    const pouchX = -(L.deskW * 0.5 - 0.056 * S);
    const mollePlate = makeMesh('desk_side_molle_plate', makeRoundedBox(0.020 * S, L.apronH * 0.85, 0.28 * S, 0.004 * S, 1, 2.5), matFrame);
    mollePlate.position.set(pouchX, L.apronY, 0.04 * S);
    const sidePouch = markNamedPart(makeMesh('desk_side_tactical_pouch', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.145 * S, 0.21 * S, 0.016 * S, 2, 2.25)), matCloth));
    sidePouch.position.set(pouchX - 0.036 * S, L.apronY - 0.02 * S, 0.04 * S);
    const pouchFlap = makeMesh('desk_side_pouch_flap', makeRoundedBox(0.078 * S, 0.046 * S, 0.218 * S, 0.012 * S, 2, 2.3), matCloth);
    pouchFlap.position.set(pouchX - 0.038 * S, L.apronY + 0.032 * S, 0.04 * S);
    const pouchBuckle = makeMesh('desk_side_pouch_buckle', makeRoundedBox(0.016 * S, 0.034 * S, 0.038 * S, 0.004 * S, 1, 2.6), matTrim);
    pouchBuckle.position.set(pouchX - 0.076 * S, L.apronY + 0.008 * S, 0.04 * S);
    animGroup.add(mollePlate, sidePouch, pouchFlap, pouchBuckle);

    // 4. Articulated Folding Tactical A-Frame Legs (leg_l_pivot / leg_r_pivot) + Locking Pins + Stretcher
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.028 * S], [L.rLeg * 1.15, 0.052 * S], [0, 0.052 * S]], 10);
    const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.032 * S], [L.rPin * 1.35, 0.036 * S], [L.rPin * 1.35, 0.052 * S], [0, 0.052 * S]], 8);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hingeY = L.deskH - L.topThick - 0.018 * S;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${tag}_pivot`, animGroup, [sx * L.legInsetX, hingeY, 0], {
            role: 'folding_leg', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sx > 0 ? [0, 88] : [-88, 0] }
        }));

        const yokeBar = makeMesh(`desk_leg_yoke_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.046 * S, L.legInsetZ * 2 + 0.06 * S, 0.010 * S, 2, 2.5)), matFrame);
        yokeBar.position.set(0, -0.010 * S, 0);
        legPivot.add(yokeBar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`desk_leg_post_${tag}_${zTag}`, [0, -0.01 * S, sz * L.legInsetZ], [0, -hingeY + 0.03 * S, sz * L.legInsetZ], [L.rLeg, L.rLeg * 0.92], matFrame, { parent: legPivot, embed: 0.018 * S });
            const foot = makeMesh(`desk_leg_foot_${tag}_${zTag}`, footGeo, matRubber);
            foot.position.set(0, -hingeY, sz * L.legInsetZ);
            legPivot.add(foot);

            const lockPin = makeMesh(`desk_leg_lockpin_${tag}_${zTag}`, pinGeo, matTrim);
            lockPin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            lockPin.position.set(sx * 0.012 * S, -0.010 * S, sz * (L.legInsetZ - 0.03 * S));
            legPivot.add(lockPin);
        }

        // Cross-bracing on each side leg frame (X-truss + lower tie bar)
        makeStrutBetween(`desk_leg_tie_${tag}`, [0, -hingeY + 0.16 * S, -L.legInsetZ], [0, -hingeY + 0.16 * S, L.legInsetZ], 0.015 * S, matFrame, { parent: legPivot, embed: 0.016 * S });
        makeStrutBetween(`desk_leg_brace_a_${tag}`, [0, -0.04 * S, -L.legInsetZ], [0, -hingeY + 0.18 * S, L.legInsetZ], 0.011 * S, matTrim, { parent: legPivot, embed: 0.015 * S });
        makeStrutBetween(`desk_leg_brace_b_${tag}`, [0, -0.04 * S, L.legInsetZ], [0, -hingeY + 0.18 * S, -L.legInsetZ], 0.011 * S, matTrim, { parent: legPivot, embed: 0.015 * S });
    }
    footGeo.dispose();
    pinGeo.dispose();

    // Rear lower stabilizer bar connecting left and right rear legs
    makeStrutBetween('desk_rear_stabilizer', [-L.legInsetX, 0.22 * S, -L.legInsetZ], [L.legInsetX, 0.22 * S, -L.legInsetZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.018 * S });

    // 5. Sliding Under-Desk Tactical Drawer (prismatic_slide)
    const drawerX = L.deskW * 0.5 - L.drawerW * 0.5 - 0.15 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, L.apronY, L.deskD * 0.5 - 0.06 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, smooth)), matBody);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('desk_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matTrim);
    drawerHandle.position.set(0, 0, 0.028 * S);
    const foamDivA = makeMesh('desk_drawer_foam_a', makeRoundedBox(L.drawerW - 0.056 * S, 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.6), matRubber);
    foamDivA.position.set(0, -0.018 * S, -L.drawerD * 0.34);
    const foamDivB = makeMesh('desk_drawer_foam_b', makeRoundedBox(L.drawerW - 0.056 * S, 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.6), matRubber);
    foamDivB.position.set(0, -0.018 * S, -L.drawerD * 0.66);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, foamDivA, foamDivB);

    // 6. Optional Rear Tactical Comms Riser, Rugged HUD Tablet, LED Task Bar & Whip Antennas
    if (hasCommsRiser) {
        const riserSpan = L.deskW - 0.24 * S;
        const postX = riserSpan * 0.5 - 0.04 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampBase = makeMesh(`comms_clamp_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.082 * S, 0.008 * S, 2, 2.5)), matFrame);
            clampBase.position.set(sgn * postX, L.deskH + 0.016 * S, L.riserZ);
            animGroup.add(clampBase);
            makeStrutBetween(`comms_post_${tag}`, [sgn * postX, L.deskH + 0.02 * S, L.riserZ], [sgn * postX, L.deskH + L.riserH, L.riserZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        }

        const railBeam = markNamedPart(makeMesh('comms_molle_rail', makeRecessedPanel(riserSpan, 0.092 * S, 0.038 * S, 0.016 * S, 0.016 * S, 0.005 * S), matBody));
        railBeam.position.set(0, L.deskH + L.riserH - 0.035 * S, L.riserZ);
        animGroup.add(railBeam);

        // Ruggedized Command Tablet (angled slightly forward toward +Z, mounted cleanly on rail)
        const tabW = 0.26 * S;
        const tabH = 0.18 * S;
        const tabletCase = markNamedPart(makeMesh('comms_hud_tablet', bakeConvexEdgeHighlight(makeRoundedBox(tabW, tabH, 0.028 * S, 0.010 * S, 2, 2.4)), matRubber));
        tabletCase.position.set(-L.deskW * 0.18, L.deskH + L.riserH + 0.035 * S, L.riserZ + 0.032 * S);
        tabletCase.rotation.x = -0.14;
        animGroup.add(tabletCase);
        mountSurfaceDecal('comms_hud_screen_decal', tabletCase, matScreenDecal, [tabW * 0.84, tabH * 0.78], {
            face: '+z', surfaceOffset: 0.0045 * S
        });

        // Localized Night-Ops LED Task Light Bar (<= 10% accent rule)
        const lightHood = makeMesh('comms_led_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.032 * S, 0.056 * S, 0.008 * S, 2, 2.5)), matFrame);
        lightHood.position.set(L.deskW * 0.16, L.deskH + L.riserH + 0.022 * S, L.riserZ + 0.026 * S);
        const lightLens = makeMesh('comms_led_strip', makeRoundedBox(0.26 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.6), matGlow, false);
        mountOnBounds(lightLens, lightHood, '-y', 0.002 * S, [0, 0, 0.010 * S], animGroup);
        animGroup.add(lightHood);

        // Dual Asymmetric Tactical Whip Antennas on Right-Rear Clamp (-X)
        const antBaseGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.048 * S], [0, 0.048 * S]], 8);
        for (const [idx, xOff] of [-0.022 * S, 0.026 * S].entries()) {
            const ax = -postX + xOff;
            const ay = L.deskH + L.riserH;
            const antBase = makeMesh(`comms_ant_base_${idx}`, antBaseGeo, matTrim);
            antBase.position.set(ax, ay, L.riserZ);
            const whipH = (idx === 0 ? 0.34 : 0.22) * S;
            const whipGeo = makeTaperedTube([[ax, ay + 0.035 * S, L.riserZ], [ax - 0.012 * S, ay + whipH * 0.55, L.riserZ - 0.01 * S], [ax - 0.024 * S, ay + whipH, L.riserZ - 0.02 * S]], [L.rAnt, L.rAnt * 0.62, L.rAnt * 0.34], 8, 6);
            const whip = makeMesh(`comms_ant_whip_${idx}`, whipGeo, matFrame);
            animGroup.add(antBase, whip);
        }
        antBaseGeo.dispose();

        // Status Beacon LED on Left Clamp (+X)
        const beacon = makeMesh('comms_status_beacon', makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4), matGlow, false);
        beacon.position.set(postX, L.deskH + L.riserH + 0.018 * S, L.riserZ);
        animGroup.add(beacon);
    }

    // 7. Strongly-Bound Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('slot_1', animGroup, [L.deskW * 0.28, L.deskH + 0.009 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.lidThick * 0.5, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topMesh, { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_desk_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}