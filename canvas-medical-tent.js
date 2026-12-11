// Asset: canvas_medical_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Vinyl-chibi field hospital canvas medical tent with flared ridge roof, recessed vestibule, guy ropes, and optional triage awning & field gear.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'canvas_medical_tent',
    name: 'Canvas Medical Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'medical', 'canvas', 'field_hospital', 'triage', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_aid', options: ['olive_aid', 'desert_sand', 'arctic_relief'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentLength: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasSideAwning: { type: 'boolean', group: 'structure', default: true },
        hasFieldGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Field Hospital', values: { colorway: 'olive_aid', accentColor: '', tentLength: 4.4, hasSideAwning: true, hasFieldGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Aid Tent', values: { colorway: 'olive_aid', accentColor: '', tentLength: 3.6, hasSideAwning: false, hasFieldGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Desert Triage', values: { colorway: 'desert_sand', accentColor: '', tentLength: 5.2, hasSideAwning: true, hasFieldGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Relief', values: { colorway: 'arctic_relief', accentColor: '#FF9E2C', tentLength: 4.4, hasSideAwning: false, hasFieldGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Triage Canopy', values: { colorway: 'desert_sand', accentColor: '#FF5A4E', tentLength: 4.8, hasSideAwning: true, hasFieldGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_supply_crate', 'tactical_radio_tower', 'portable_field_generator', 'emergency_stretcher_cot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_aid', 'desert_sand', 'arctic_relief'], 'olive_aid');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentLength = clamp(options.tentLength, 3.6, 5.2, 4.4);
    const hasSideAwning = options.hasSideAwning !== undefined ? Boolean(options.hasSideAwning) : true;
    const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentLength, hasSideAwning, hasFieldGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_aid: { canvas: '#C9C4A8', trim: '#5E6B4B', skirt: '#4A553B', soil: '#7B6F5E', wood: '#8E623A', cross: '#C93B4B', glow: '#FF9E2C' },
        desert_sand: { canvas: '#DFCCA8', trim: '#9B7C54', skirt: '#7D6342', soil: '#B59B76', wood: '#7E5532', cross: '#C93B4B', glow: '#FFAD42' },
        arctic_relief: { canvas: '#E8EEF2', trim: '#53728A', skirt: '#3D5568', soil: '#8F9EA8', wood: '#7D5C43', cross: '#D63848', glow: '#FFB14A' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_aid;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentLength + 1.55) * S,
        plinthH: 0.22 * S,
        plinthD: 4.85 * S,
        deckW: (tentLength + 0.24) * S,
        deckH: 0.11 * S,
        deckD: 3.55 * S,
        wallW: tentLength * S,
        wallH: 1.68 * S,
        wallD: 3.16 * S,
        roofW: (tentLength + 0.62) * S,
        roofD: 3.86 * S,
        pitchH: 1.38 * S,
        roofThick: 0.13 * S,
        roofSag: 0.08 * S,
        entryX: -0.42 * S,
        entryW: 1.32 * S,
        entryH: 1.56 * S,
        rPole: 0.045 * S,
        rFlap: 0.11 * S,
        rRope: 0.012 * S,
        rStake: 0.032 * S,
        rLantern: 0.095 * S,
        wallTaper: roleProfile.wallTaper || 0.94
    });

    const matSoil = makeMat('mat_tent_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle' });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matSkirt = makeMat('mat_tent_skirt', 'secondary_trim', { color: pal.skirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matLeather = makeMat('mat_tent_leather', 'cloth_accent', { color: '#5A3A22', roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_tent_rope', 'cloth_accent', { color: '#D6C6A5', roughness: 0.84, metalness: 0.02 });
    const matMedWhite = makeMat('mat_tent_med_white', 'primary_surface', { color: '#F5F7FA', roughness: 0.42, metalness: 0.05 });
    const matCrossRed = makeMat('mat_tent_cross_red', 'cloth_accent', { color: pal.cross, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matMetal = makeMat('mat_tent_metal', 'metal_hardware', { color: '#B4C0CC', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_tent_beacon', 'emissive_core', {
        color: '#FF4B4B', roughness: 0.12, metalness: 0.08,
        emissive: '#FF4B4B', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF4B4B', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF4B4B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const drawMedicalCrossBadge = (ctx2d, w, h, labelText) => {
        ctx2d.clearRect(0, 0, w, h);
        const pad = w * 0.06;
        ctx2d.fillStyle = '#F7F8FA';
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = Math.max(4, w * 0.025);
        ctx2d.beginPath();
        ctx2d.roundRect(pad, pad, w - pad * 2, h - pad * 2, w * 0.10);
        ctx2d.fill();
        ctx2d.stroke();

        const cx = w * 0.5;
        const cy = labelText ? h * 0.43 : h * 0.5;
        const armL = Math.min(w, h) * (labelText ? 0.26 : 0.31);
        const armT = armL * 0.36;
        ctx2d.fillStyle = pal.cross;
        ctx2d.fillRect(cx - armT, cy - armL, armT * 2, armL * 2);
        ctx2d.fillRect(cx - armL, cy - armT, armL * 2, armT * 2);

        if (labelText) {
            ctx2d.fillStyle = '#2E343C';
            ctx2d.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(labelText, cx, h * 0.83, w * 0.80);
        }
    };

    const matCrossRoofDecal = makeCanvasDecal('mat_tent_cross_roof_decal', (ctx2d, w, h) => {
        drawMedicalCrossBadge(ctx2d, w, h, '');
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.02 });

    const matHeaderDecal = makeCanvasDecal('mat_tent_header_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F7F8FA';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = pal.cross;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        const cx = w * 0.16, cy = h * 0.5, aL = h * 0.28, aT = aL * 0.36;
        ctx2d.fillStyle = pal.cross;
        ctx2d.fillRect(cx - aT, cy - aL, aT * 2, aL * 2);
        ctx2d.fillRect(cx - aL, cy - aT, aL * 2, aT * 2);
        ctx2d.fillStyle = '#2B313A';
        ctx2d.font = `bold ${Math.round(h * 0.40)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MEDICAL AID', w * 0.58, h * 0.52, w * 0.66);
    }, { width: 512, height: 160, roughness: 0.54, metalness: 0.02 });

    const matMedkitDecal = makeCanvasDecal('mat_tent_medkit_decal', (ctx2d, w, h) => {
        drawMedicalCrossBadge(ctx2d, w, h, 'FIRST AID');
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_aid;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_skirt) matByName.mat_tent_skirt.color.set(p.skirt);
        if (matByName.mat_tent_soil) matByName.mat_tent_soil.color.set(p.soil);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.20);
            setNightEmissive(matByName.mat_tent_glow, g, 1.40);
        }
        if (matByName.mat_tent_beacon) {
            setDayEmissive(matByName.mat_tent_beacon, '#FF4B4B', 0.30);
            setNightEmissive(matByName.mat_tent_beacon, '#FF4B4B', 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH - 0.015 * S;
    const deck = markNamedPart(makeMesh('tent_duckboard_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5)), matWood));
    deck.position.set(0, deckY + L.deckH * 0.5, 0);
    animGroup.add(deck);

    const wallBaseY = deckY + L.deckH - 0.02 * S;
    const walls = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.35, L.wallTaper), matCanvas));
    walls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(walls);

    const skirtH = 0.34 * S;
    const skirt = makeMesh('tent_mud_skirt', makeRoundedBox(L.wallW + 0.07 * S, skirtH, L.wallD + 0.07 * S, 0.04 * S, 2, 2.45), matSkirt);
    skirt.position.set(0, wallBaseY + skirtH * 0.5, 0);
    animGroup.add(skirt);

    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanvas));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh('tent_ridge_cap', makeRoundedBox(L.roofW + 0.08 * S, 0.14 * S, 0.24 * S, 0.04 * S, 2, 2.4), matTrim);
    ridgeCap.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeCap);

    const ridgePoleGeo = makeLatheProfile([[0, -L.roofW * 0.54], [L.rPole, -L.roofW * 0.54], [L.rPole, L.roofW * 0.54], [0, L.roofW * 0.54]], 10);
    const ridgePole = makeMesh('tent_ridge_pole', ridgePoleGeo, matMetal);
    ridgePole.rotation.z = Math.PI * 0.5;
    ridgePole.position.set(0, roofBaseY + L.pitchH - 0.03 * S, 0);
    animGroup.add(ridgePole);

    const ventHood = markNamedPart(makeMesh('tent_vent_hood', makeRoundedBox(L.wallW * 0.42, 0.20 * S, 0.48 * S, 0.05 * S, 2, 2.4), matTrim));
    ventHood.position.set(0, roofBaseY + L.pitchH + 0.15 * S, 0);
    animGroup.add(ventHood);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const gablePoleH = L.wallH + L.pitchH + 0.06 * S;
    const gablePoleGeo = makeLatheProfile([[0, 0], [L.rPole * 1.15, 0], [L.rPole * 0.95, gablePoleH], [0, gablePoleH]], 10);
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gMesh.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gMesh);

        const gPole = makeMesh(`tent_gable_pole_${sgn > 0 ? 'l' : 'r'}`, gablePoleGeo, matMetal);
        gPole.position.set(sgn * (L.wallW * 0.5 + 0.05 * S), wallBaseY - 0.04 * S, 0);
        animGroup.add(gPole);
    }
    gableGeo.dispose();
    gablePoleGeo.dispose();

    const valanceGeo = makeRoundedBox(L.roofW - 0.06 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const val = makeMesh(`tent_eave_valance_${sz > 0 ? 'f' : 'b'}`, valanceGeo, matTrim);
        val.position.set(0, roofBaseY - 0.04 * S, sz * (L.roofD * 0.5 - 0.04 * S));
        animGroup.add(val);
    }
    valanceGeo.dispose();

    const slopeZMid = L.roofD * 0.25;
    const slopeY1 = evalFlaredRoofY(0, slopeZMid - 0.35 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    const slopeY2 = evalFlaredRoofY(0, slopeZMid + 0.35 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    const slopeAngle = Math.atan2(slopeY1 - slopeY2, 0.70 * S);
    const slopeYMid = evalFlaredRoofY(0, slopeZMid, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    const emblemPanelGeo = makeRoundedBox(0.92 * S, 0.05 * S, 0.92 * S, 0.015 * S, 1, 2.5);
    for (const sz of [1, -1]) {
        const panel = markNamedPart(makeMesh(`tent_roof_emblem_panel_${sz > 0 ? 'f' : 'b'}`, emblemPanelGeo, matMedWhite));
        panel.position.set(0, roofBaseY + slopeYMid + L.roofThick * 0.42, sz * slopeZMid);
        panel.rotation.x = sz * slopeAngle;
        animGroup.add(panel);
        mountSurfaceDecal(`tent_roof_cross_${sz > 0 ? 'f' : 'b'}`, panel, matCrossRoofDecal, [0.82 * S, 0.82 * S], {
            face: '+y', surfaceOffset: 0.006 * S, parent: panel
        });
    }
    emblemPanelGeo.dispose();

    const entryFrame = markNamedPart(makeMesh('tent_entry_frame', makeRecessedPanel(L.entryW, L.entryH, 0.28 * S, 0.11 * S, 0.18 * S, 0.022 * S), matTrim));
    entryFrame.position.set(L.entryX, wallBaseY + L.entryH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(entryFrame);

    const entryBackdrop = makeMesh('tent_entry_backdrop', makeRoundedBox(L.entryW - 0.24 * S, L.entryH - 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    entryBackdrop.position.set(L.entryX, wallBaseY + L.entryH * 0.5, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(entryBackdrop);

    const flapH = L.entryH - 0.10 * S;
    const flapGeo = makeLatheProfile([[0, -flapH * 0.5], [L.rFlap, -flapH * 0.48], [L.rFlap * 0.88, 0], [L.rFlap, flapH * 0.48], [0, flapH * 0.5]], 10);
    const tieGeo = makeLatheProfile([[0, -0.04 * S], [L.rFlap * 1.12, -0.04 * S], [L.rFlap * 1.12, 0.04 * S], [0, 0.04 * S]], 10);
    for (const sgn of [-1, 1]) {
        const fx = L.entryX + sgn * (L.entryW * 0.46);
        const fz = L.wallD * 0.5 + 0.15 * S;
        const flap = makeMesh(`tent_entry_flap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matCanvas);
        flap.position.set(fx, wallBaseY + L.entryH * 0.5, fz);
        animGroup.add(flap);

        const tie = makeMesh(`tent_entry_tie_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matLeather);
        tie.position.set(fx, wallBaseY + L.entryH * 0.5, fz);
        animGroup.add(tie);
    }
    flapGeo.dispose();
    tieGeo.dispose();

    const entryStep = makeMesh('tent_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(L.entryW + 0.16 * S, 0.10 * S, 0.44 * S, 0.025 * S, 2, 2.5)), matWood);
    entryStep.position.set(L.entryX, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(entryStep);

    const headerSign = markNamedPart(makeMesh('tent_entry_header_sign', makeRoundedBox(1.48 * S, 0.40 * S, 0.08 * S, 0.02 * S, 1, 2.5), matMedWhite));
    headerSign.position.set(L.entryX, roofBaseY + 0.10 * S, L.roofD * 0.5 + 0.02 * S);
    animGroup.add(headerSign);
    mountSurfaceDecal('tent_entry_header_decal', headerSign, matHeaderDecal, [1.40 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: headerSign
    });

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.66 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.66 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winRollGeo = makeLatheProfile([[0, -0.44 * S], [0.065 * S, -0.44 * S], [0.065 * S, 0.44 * S], [0, 0.44 * S]], 10);
    const winY = wallBaseY + 1.06 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const winZ = L.wallD * 0.5 * taperWin + 0.02 * S;
    const winSlots = [
        [1, L.wallW * 0.27, winZ, 0],
        [2, -L.wallW * 0.24, -winZ, Math.PI],
        [3, L.wallW * 0.24, -winZ, Math.PI]
    ];
    for (const [wi, wx, wz, ry] of winSlots) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`tent_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.y = ry;
        const wr = makeMesh(`tent_win_roll_${wi}`, winRollGeo, matCanvas);
        wr.rotation.z = Math.PI * 0.5;
        wr.position.set(wx, winY + 0.36 * S, wz + Math.cos(ry) * 0.08 * S);
        animGroup.add(wf, wg, wr);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winRollGeo.dispose();

    const stakeGeo = makeLatheProfile([[0, 0], [L.rStake, 0.06 * S], [L.rStake * 1.1, 0.26 * S], [0, 0.28 * S]], 8);
    const maxStakeX = L.plinthW * 0.5 - 0.16 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.16 * S;
    const ropeXs = [-L.wallW * 0.42, 0, L.wallW * 0.42];
    for (const sz of [-1, 1]) {
        for (const [ri, rx] of ropeXs.entries()) {
            const sx = clamp(rx * 1.04, -maxStakeX, maxStakeX, rx);
            const szPos = sz * Math.min(L.roofD * 0.5 + 0.36 * S, maxStakeZ);
            const eavePt = [rx, roofBaseY - 0.02 * S, sz * (L.roofD * 0.5 - 0.04 * S)];
            const stakePt = [sx, L.plinthH + 0.12 * S, szPos];
            makeStrutBetween(`tent_guy_rope_${sz > 0 ? 'f' : 'b'}_${ri + 1}`, eavePt, stakePt, L.rRope, matRope, { parent: animGroup, embed: 0.02 * S });

            const stake = makeMesh(`tent_stake_${sz > 0 ? 'f' : 'b'}_${ri + 1}`, stakeGeo, matIron);
            stake.position.set(sx, L.plinthH - 0.05 * S, szPos);
            stake.rotation.x = -sz * 0.26;
            animGroup.add(stake);
        }
    }
    stakeGeo.dispose();

    if (hasSideAwning) {
        const awW = 1.62 * S;
        const awD = 0.86 * S;
        const awX = L.wallW * 0.26;
        const awZ = L.roofD * 0.5 + awD * 0.46;
        const awTopY = roofBaseY + 0.02 * S;

        const awning = markNamedPart(makeMesh('triage_awning_canopy', makeRoundedBox(awW, 0.07 * S, awD, 0.02 * S, 2, 2.4), matTrim));
        awning.position.set(awX, awTopY - 0.08 * S, awZ);
        awning.rotation.x = 0.18;
        animGroup.add(awning);

        const poleZ = Math.min(awZ + awD * 0.42, maxStakeZ);
        for (const sgn of [-1, 1]) {
            const px = clamp(awX + sgn * (awW * 0.44), -maxStakeX, maxStakeX, awX);
            makeStrutBetween(`triage_awning_pole_${sgn > 0 ? 'l' : 'r'}`, [px, L.plinthH - 0.03 * S, poleZ], [px, awTopY - 0.16 * S, poleZ], L.rPole * 0.72, matMetal, { parent: animGroup, embed: 0.025 * S });
        }

        const tableW = 1.12 * S, tableH = 0.76 * S, tableD = 0.52 * S;
        const tableZ = Math.min(L.wallD * 0.5 + 0.42 * S, maxStakeZ - tableD * 0.5);
        const tableTop = markNamedPart(makeMesh('triage_table_top', bakeConvexEdgeHighlight(makeRoundedBox(tableW, 0.07 * S, tableD, 0.02 * S, 2, 2.5)), matWood));
        tableTop.position.set(awX, L.plinthH + tableH, tableZ);
        animGroup.add(tableTop);

        for (const sgn of [-1, 1]) {
            const lx = awX + sgn * (tableW * 0.42);
            makeStrutBetween(`triage_table_leg_a_${sgn > 0 ? 'l' : 'r'}`, [lx, L.plinthH - 0.02 * S, tableZ - 0.18 * S], [lx, L.plinthH + tableH - 0.02 * S, tableZ + 0.18 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`triage_table_leg_b_${sgn > 0 ? 'l' : 'r'}`, [lx, L.plinthH - 0.02 * S, tableZ + 0.18 * S], [lx, L.plinthH + tableH - 0.02 * S, tableZ - 0.18 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const medkit = markNamedPart(makeMesh('triage_medkit_box', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.30 * S, 0.03 * S, 2, 2.5)), matMedWhite));
        medkit.position.set(awX - 0.18 * S, L.plinthH + tableH + 0.13 * S, tableZ);
        medkit.rotation.y = 0.16;
        animGroup.add(medkit);
        mountSurfaceDecal('triage_medkit_cross', medkit, matMedkitDecal, [0.24 * S, 0.22 * S], {
            face: '+y', surfaceOffset: 0.005 * S, parent: medkit
        });

        const lanternX = clamp(awX + awW * 0.44, -maxStakeX, maxStakeX, awX);
        const lanternY = awTopY - 0.36 * S;
        makeStrutBetween('triage_lantern_hook', [lanternX, awTopY - 0.16 * S, poleZ], [lanternX, lanternY + 0.12 * S, poleZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanternCap = makeMesh('triage_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.55, 0.08 * S], [0, 0.10 * S]], 10), matIron);
        lanternCap.position.set(lanternX, lanternY + 0.07 * S, poleZ);
        const lanternCore = markNamedPart(makeMesh('triage_lantern_core', makeLatheProfile([[0, -0.09 * S], [L.rLantern * 0.82, -0.08 * S], [L.rLantern * 0.92, 0], [L.rLantern * 0.78, 0.08 * S], [0, 0.09 * S]], 10), matGlow, false));
        lanternCore.position.set(lanternX, lanternY, poleZ);
        const lanternBase = makeMesh('triage_lantern_base', makeLatheProfile([[0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.95, 0.05 * S], [0, 0.05 * S]], 10), matIron);
        lanternBase.position.set(lanternX, lanternY - 0.12 * S, poleZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        addSocket('tabletop_center', animGroup, [awX + 0.22 * S, L.plinthH + tableH + 0.035 * S, tableZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    if (hasFieldGear) {
        const gearX = -(L.wallW * 0.5 + 0.42 * S);
        const crateX = clamp(gearX, -maxStakeX + 0.28 * S, maxStakeX - 0.28 * S, gearX);

        const crateBot = markNamedPart(makeMesh('field_supply_crate_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.44 * S, 0.74 * S, 0.03 * S, 2, 2.5)), matWood));
        crateBot.position.set(crateX, L.plinthH + 0.20 * S, 0.52 * S);
        crateBot.rotation.y = 0.08;
        const crateBand = makeMesh('field_supply_crate_band', makeRoundedBox(0.61 * S, 0.10 * S, 0.77 * S, 0.02 * S, 1, 2.6), matIron);
        crateBand.position.set(crateX, L.plinthH + 0.20 * S, 0.52 * S);
        crateBand.rotation.y = 0.08;
        const crateTop = makeMesh('field_supply_crate_top', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.54 * S, 0.03 * S, 2, 2.5)), matTrim);
        crateTop.position.set(crateX + 0.02 * S, L.plinthH + 0.57 * S, 0.50 * S);
        crateTop.rotation.y = -0.14;
        animGroup.add(crateBot, crateBand, crateTop);

        const can = makeMesh('field_water_jerrycan', makeRoundedBox(0.24 * S, 0.46 * S, 0.34 * S, 0.04 * S, 2, 2.4), matSkirt);
        can.position.set(crateX + 0.04 * S, L.plinthH + 0.22 * S, -0.34 * S);
        can.rotation.y = 0.24;
        const canCap = makeMesh('field_water_jerrycan_cap', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5), matIron);
        canCap.position.set(crateX + 0.04 * S, L.plinthH + 0.47 * S, -0.30 * S);
        animGroup.add(can, canCap);

        const mastX = clamp(-(L.wallW * 0.5 + 0.34 * S), -maxStakeX + 0.10 * S, maxStakeX - 0.10 * S, -(L.wallW * 0.5 + 0.30 * S));
        const mastZ = -(L.wallD * 0.46);
        const mastH = L.wallH + L.pitchH + 1.05 * S;
        const mastBase = makeMesh('field_mast_base', makeRoundedBox(0.26 * S, 0.14 * S, 0.26 * S, 0.03 * S, 2, 2.5), matIron);
        mastBase.position.set(mastX, L.plinthH + 0.06 * S, mastZ);
        const mastPole = markNamedPart(makeMesh('field_flag_mast', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.026 * S, mastH], [0, mastH]], 10), matMetal));
        mastPole.position.set(mastX, L.plinthH + 0.04 * S, mastZ);
        const beacon = markNamedPart(makeMesh('beacon_core', makeLatheProfile([[0, 0], [0.065 * S, 0.02 * S], [0.065 * S, 0.11 * S], [0, 0.14 * S]], 10), matBeacon, false));
        beacon.position.set(mastX, L.plinthH + mastH + 0.01 * S, mastZ);
        animGroup.add(mastBase, mastPole, beacon);

        const flagMount = makeGroup('flag_mount');
        flagMount.position.set(mastX + 0.02 * S, L.plinthH + mastH - 0.28 * S, mastZ);
        animGroup.add(flagMount);
        const flagGeo = makeSubdividedSheet(0.76 * S, 0.46 * S, 0.018 * S, { segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92, pleatAmp: 0.025 * S, pleatCount: 2, centered: true });
        flagGeo.translate(0.38 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('medical_pennant_flag', flagGeo, matCrossRed, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagMount, shadow: true
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
        }
    }

    addSocket('front_entry', animGroup, [L.entryX, L.plinthH + 0.09 * S, L.wallD * 0.5 + 0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider([plinth, deck, walls], { name: 'col_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_tent_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}