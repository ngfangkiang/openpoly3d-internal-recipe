// Asset: padded_cell_wall_panel | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m quilted vinyl padded isolation cell wall with recessed observation viewport, hinged steel inspection hatch, and corridor service backing.

export const meta = {
    id: 'padded_cell_wall_panel',
    name: 'Padded Cell Wall Panel',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall'],
    sceneTags: ['prison', 'cell', 'padded', 'isolation', 'wall', 'modular', 'asylum', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_ivory', options: ['clinical_ivory', 'asylum_sage', 'containment_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        padRows: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasCallIntercom: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Clinical Isolation Panel', values: { colorway: 'clinical_ivory', accentColor: '', wallHeight: 3.0, padRows: 4, hasCallIntercom: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Padded Wall', values: { colorway: 'clinical_ivory', accentColor: '', wallHeight: 2.6, padRows: 3, hasCallIntercom: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Containment Open', values: { colorway: 'containment_slate', accentColor: '', wallHeight: 3.4, padRows: 5, hasCallIntercom: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Watch Alert', values: { colorway: 'clinical_ivory', accentColor: '#FF9E2C', wallHeight: 3.0, padRows: 4, hasCallIntercom: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Asylum Sage Module', values: { colorway: 'asylum_sage', accentColor: '#00E5FF', wallHeight: 3.2, padRows: 3, hasCallIntercom: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['padded_cell_door_unit', 'padded_cell_corner_pillar', 'prison_corridor_floor_tile', 'security_observation_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_ivory', 'asylum_sage', 'containment_slate'], 'clinical_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const padRows = clampInt(options.padRows, 3, 5, 4);
    const hasCallIntercom = options.hasCallIntercom !== undefined ? Boolean(options.hasCallIntercom) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, padRows, hasCallIntercom, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        clinical_ivory: { pad: '#E6DFCE', button: '#C8BFA9', core: '#7C848E', seam: '#495059', steel: '#B2BCC7', iron: '#3A414A', status: '#FF9E2C' },
        asylum_sage: { pad: '#B8C6B6', button: '#95A693', core: '#64706A', seam: '#3E4843', steel: '#A8B2B8', iron: '#343B3E', status: '#00E5FF' },
        containment_slate: { pad: '#9AA3AE', button: '#78828E', core: '#525A64', seam: '#30363E', steel: '#9CA8B5', iron: '#2A3038', status: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_ivory;
    const statusHex = resolveHex(accentColor, pal.status);

    const dadoH = 0.28;
    const corniceH = 0.24;
    const padAreaH = wallHeight - dadoH - corniceH;
    const padCols = 3;
    const padSpanW = 1.90;
    const seamGap = 0.022;
    const cellW = (padSpanW - seamGap * (padCols - 1)) / padCols;
    const cellH = (padAreaH - seamGap * (padRows + 1)) / padRows;
    const viewportRow = Math.max(1, padRows - 2);
    const viewportY = dadoH + seamGap + (viewportRow + 0.5) * cellH + viewportRow * seamGap;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        dadoH,
        corniceH,
        padAreaH,
        padCols,
        padRows,
        padSpanW,
        seamGap,
        cellW,
        cellH,
        padThick: 0.078,
        padEmbed: 0.018,
        viewportRow,
        viewportY,
        viewportW: Math.min(0.54, cellW - 0.03),
        viewportH: Math.min(0.38, cellH - 0.03),
        viewportDepth: 0.22,
        viewportFrontZ: 0.14 + 0.078 + 0.014,
        smooth: roleProfile.smoothness || 2.35
    });

    const matPad = makeMat('mat_pad_vinyl', 'primary_surface', {
        color: pal.pad, roughness: 0.46, metalness: 0.02,
        microTexture: true, microKind: 'leather', normalScale: 0.35,
        aoYRange: [0, L.wallH]
    });
    const matButton = makeMat('mat_tuft_button', 'cloth_accent', {
        color: pal.button, roughness: 0.58, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matCore = makeMat('mat_wall_core', 'stone_mineral', {
        color: pal.core, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.3,
        aoYRange: [0, L.wallH]
    });
    const matSeam = makeMat('mat_seam_rubber', 'secondary_trim', {
        color: pal.seam, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.25,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_steel_trim', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.22,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_glass_view', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matStatus = makeMat('mat_status_glow', 'emissive_core', {
        color: statusHex, roughness: 0.14, metalness: 0.06,
        emissive: statusHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: statusHex, dayEmissiveIntensity: 0.32,
        nightEmissive: statusHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlacard = makeCanvasDecal('mat_cell_placard', (ctx, w, h) => {
        ctx.fillStyle = '#262C34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 24, w - 48, 52);
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ISOLATION UNIT', w * 0.5, 51, w - 72);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 76px sans-serif';
        ctx.fillText('CELL 04-B', w * 0.5, h * 0.58, w - 64);
        ctx.fillStyle = '#A8B4C0';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SEC-LEVEL 3 // PADDED', w * 0.5, h - 42, w - 64);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_ivory;
        const s = rHex(applied.accentColor, p.status);
        if (matByName.mat_pad_vinyl) matByName.mat_pad_vinyl.color.set(p.pad);
        if (matByName.mat_tuft_button) matByName.mat_tuft_button.color.set(p.button);
        if (matByName.mat_wall_core) matByName.mat_wall_core.color.set(p.core);
        if (matByName.mat_seam_rubber) matByName.mat_seam_rubber.color.set(p.seam);
        if (matByName.mat_steel_trim) matByName.mat_steel_trim.color.set(p.steel);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(s);
            setDayEmissive(matByName.mat_status_glow, s, 0.32);
            setNightEmissive(matByName.mat_status_glow, s, 1.55);
        }
    });

    // --- Tier 1: Core Structural Wall Slab + Base Dado + Top Cornice (Strict 2.000m Flat X Mating) ---
    const wallCore = markNamedPart(makeMesh(
        'wall_core_slab',
        makeRoundedBox(L.wallW, L.padAreaH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matCore
    ));
    wallCore.position.set(0, L.dadoH + L.padAreaH * 0.5, 0);
    animGroup.add(wallCore);

    const wallDado = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSteel
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const scuffBumper = makeMesh(
        'dado_scuff_bumper',
        makeRoundedBox(L.wallW - 0.016, 0.085, 0.028, 0.008, 1, 2.4),
        matSeam
    );
    scuffBumper.position.set(0, 0.065, L.wallD * 0.5 + 0.022);
    animGroup.add(scuffBumper);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice_header',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSteel
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // Cornice Recessed Vent Grille & Localized Night Status Beacon
    const ventGrille = markNamedPart(makeMesh(
        'cornice_vent_grille',
        makeRecessedPanel(0.56, 0.13, 0.055, 0.024, 0.032, 0.006),
        matIron
    ));
    ventGrille.position.set(-0.48, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.018);
    animGroup.add(ventGrille);

    const slatGeo = makeRoundedBox(0.50, 0.014, 0.022, 0.004, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const slat = makeMesh(`vent_slat_${si + 1}`, slatGeo, matSteel);
        slat.position.set(-0.48, L.wallH - L.corniceH * 0.5 + (si - 1) * 0.026, L.wallD * 0.5 + 0.032);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const statusHousing = markNamedPart(makeMesh(
        'status_light_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.095, 0.068, 0.012, 1, 2.5)),
        matIron
    ));
    statusHousing.position.set(0.52, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.024);
    animGroup.add(statusHousing);

    const statusLens = markNamedPart(makeMesh(
        'status_light_lens',
        makeRoundedBox(0.24, 0.046, 0.026, 0.008, 1, 2.4),
        matStatus,
        false
    ));
    statusLens.position.set(0.52, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.056);
    animGroup.add(statusLens);

    // --- Tier 2: Quilted Vinyl Cushion Grid & Recessed Seam Channels (+Z Interior Face) ---
    const seamVertGeo = makeRoundedBox(0.026, L.padAreaH - 0.02, 0.032, 0.005, 1, 2.5);
    for (let ci = 0; ci < L.padCols - 1; ci++) {
        const sx = -L.padSpanW * 0.5 + (ci + 1) * L.cellW + (ci + 0.5) * L.seamGap;
        const sv = makeMesh(`pad_seam_v_${ci + 1}`, seamVertGeo, matSeam);
        sv.position.set(sx, L.dadoH + L.padAreaH * 0.5, L.wallD * 0.5 + 0.004);
        animGroup.add(sv);
    }
    seamVertGeo.dispose();

    const seamHorizGeo = makeRoundedBox(L.padSpanW - 0.01, 0.024, 0.032, 0.005, 1, 2.5);
    for (let ri = 0; ri < L.padRows - 1; ri++) {
        const sy = L.dadoH + L.seamGap + (ri + 1) * L.cellH + (ri + 0.5) * L.seamGap;
        const sh = makeMesh(`pad_seam_h_${ri + 1}`, seamHorizGeo, matSeam);
        sh.position.set(0, sy, L.wallD * 0.5 + 0.004);
        animGroup.add(sh);
    }
    seamHorizGeo.dispose();

    const rButton = 0.034;
    const buttonGeo = new THREE.CylinderGeometry(rButton, rButton * 1.12, 0.024, 8);
    buttonGeo.rotateX(Math.PI * 0.5);
    const dimpleRingGeo = new THREE.TorusGeometry(rButton * 1.25, 0.009, 6, 10);

    for (let ri = 0; ri < L.padRows; ri++) {
        const cy = L.dadoH + L.seamGap + (ri + 0.5) * L.cellH + ri * L.seamGap;
        for (let ci = 0; ci < L.padCols; ci++) {
            const cx = -L.padSpanW * 0.5 + (ci + 0.5) * L.cellW + ci * L.seamGap;
            if (ri === L.viewportRow && ci === 1) continue;

            const thickVar = (rand() - 0.5) * 0.006;
            const padD = L.padThick + L.padEmbed + thickVar;
            const cushionGeo = makeRoundedBox(
                L.cellW - 0.006,
                L.cellH - 0.006,
                padD,
                Math.min(0.044, L.cellH * 0.14),
                { segments: 2, smoothness: L.smooth }
            );
            const cushion = makeMesh(`pad_cushion_r${ri + 1}_c${ci + 1}`, cushionGeo, matPad);
            cushion.position.set(cx, cy, L.wallD * 0.5 - L.padEmbed + padD * 0.5);
            cushion.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.012);
            animGroup.add(cushion);
            cushionGeo.dispose();

            const frontZ = L.wallD * 0.5 + L.padThick + thickVar;
            const dimple = makeMesh(`pad_dimple_r${ri + 1}_c${ci + 1}`, dimpleRingGeo, matSeam);
            dimple.position.set(cx, cy, frontZ - 0.003);
            animGroup.add(dimple);

            const tuftBtn = makeMesh(`pad_tuft_r${ri + 1}_c${ci + 1}`, buttonGeo, matButton);
            tuftBtn.position.set(cx, cy, frontZ + 0.002);
            animGroup.add(tuftBtn);
        }
    }
    buttonGeo.dispose();
    dimpleRingGeo.dispose();

    // --- Recessed Observation Viewport Alcove & Hinged Steel Inspection Hatch ---
    const viewportAlcove = markNamedPart(makeMesh(
        'viewport_alcove',
        makeRecessedPanel(L.viewportW, L.viewportH, L.viewportDepth, 0.046, 0.18, 0.010),
        matSteel
    ));
    viewportAlcove.position.set(0, L.viewportY, L.viewportFrontZ - L.viewportDepth * 0.5);
    viewportAlcove.userData.aoOccluder = false;
    animGroup.add(viewportAlcove);

    const viewportGlass = markNamedPart(makeMesh(
        'viewport_glass',
        makeRoundedBox(L.viewportW - 0.095, L.viewportH - 0.095, 0.016, 0.004, 1, 2.4),
        matGlass,
        false
    ));
    viewportGlass.position.set(0, L.viewportY, L.viewportFrontZ - 0.11);
    animGroup.add(viewportGlass);

    const rBar = 0.011;
    const secBarGeo = new THREE.CylinderGeometry(rBar, rBar, L.viewportH - 0.08, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bar = makeMesh(`viewport_bar_${tag}`, secBarGeo, matIron);
        bar.position.set(sgn * (L.viewportW * 0.16), L.viewportY, L.viewportFrontZ - 0.065);
        animGroup.add(bar);
    }
    secBarGeo.dispose();

    const hatchW = L.viewportW - 0.04;
    const hatchH = L.viewportH - 0.04;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
        -hatchW * 0.5,
        L.viewportY,
        L.viewportFrontZ + 0.012
    ], {
        role: 'hatch_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const hatchLeaf = markNamedPart(makeMesh(
        'hatch_door_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.028, 0.008, 1, 2.5)),
        matSteel
    ));
    hatchLeaf.position.set(hatchW * 0.5, 0, 0.010);
    doorOff.add(hatchLeaf);

    const hatchRim = makeMesh(
        'hatch_bevel_plate',
        makeRoundedBox(hatchW - 0.06, hatchH - 0.06, 0.014, 0.006, 1, 2.4),
        matIron
    );
    hatchRim.position.set(hatchW * 0.5, 0, 0.024);
    doorOff.add(hatchRim);

    const hatchHandle = markNamedPart(makeMesh(
        'hatch_handle_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.11, 0.036, 0.008, 1, 2.4)),
        matIron
    ));
    hatchHandle.position.set(hatchW - 0.055, 0, 0.038);
    doorOff.add(hatchHandle);

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.055, 8);
    for (const [hi, hy] of [['top', hatchH * 0.30], ['bot', -hatchH * 0.30]]) {
        const knuckle = makeMesh(`hatch_hinge_${hi}`, hingeKnuckleGeo, matIron);
        knuckle.position.set(0.0, hy, 0.008);
        doorOff.add(knuckle);
    }
    hingeKnuckleGeo.dispose();

    // --- Optional Structure Knob: Armored Call Intercom, Conduit & Safety Rail ---
    if (hasCallIntercom) {
        const intercomX = 0.68;
        const intercomY = Math.min(L.viewportY - 0.06, 1.38);
        const intercomZ = L.wallD * 0.5 + L.padThick + 0.024;

        const intercomBox = markNamedPart(makeMesh(
            'intercom_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.28, 0.064, 0.012, 1, 2.5)),
            matSteel
        ));
        intercomBox.position.set(intercomX, intercomY, intercomZ);
        animGroup.add(intercomBox);

        const speakerGrille = makeMesh(
            'intercom_speaker_grille',
            makeRecessedPanel(0.12, 0.10, 0.024, 0.014, 0.012, 0.004),
            matIron
        );
        speakerGrille.position.set(intercomX, intercomY + 0.055, intercomZ + 0.028);
        animGroup.add(speakerGrille);

        const callBtn = makeMesh(
            'intercom_call_button',
            makeRoundedBox(0.056, 0.044, 0.022, 0.008, 1, 2.4),
            matIron
        );
        callBtn.position.set(intercomX, intercomY - 0.055, intercomZ + 0.032);
        animGroup.add(callBtn);

        const intercomLed = makeMesh(
            'intercom_status_led',
            makeRoundedBox(0.032, 0.016, 0.014, 0.004, 1, 2.4),
            matStatus,
            false
        );
        intercomLed.position.set(intercomX, intercomY - 0.098, intercomZ + 0.032);
        animGroup.add(intercomLed);

        const conduitLen = (L.wallH - L.corniceH * 0.5) - (intercomY + 0.12);
        const rConduit = 0.016;
        const conduit = makeMesh(
            'intercom_conduit_pipe',
            new THREE.CylinderGeometry(rConduit, rConduit, conduitLen, 8),
            matIron
        );
        conduit.position.set(intercomX, intercomY + 0.12 + conduitLen * 0.5, L.wallD * 0.5 + L.padThick + 0.008);
        animGroup.add(conduit);

        const railY = L.dadoH + 0.64;
        const railZ = L.wallD * 0.5 + L.padThick + 0.058;
        const rRail = 0.018;
        const railGeo = new THREE.CylinderGeometry(rRail, rRail, 0.86, 8);
        railGeo.rotateZ(Math.PI * 0.5);
        const safetyRail = markNamedPart(makeMesh('safety_grab_rail', railGeo, matSteel));
        safetyRail.position.set(-0.42, railY, railZ);
        animGroup.add(safetyRail);
        railGeo.dispose();

        const bracketGeo = makeRoundedBox(0.045, 0.058, 0.095, 0.008, 1, 2.4);
        for (const [bi, bx] of [['l', -0.78], ['r', -0.06]]) {
            const brk = makeMesh(`safety_rail_bracket_${bi}`, bracketGeo, matIron);
            brk.position.set(bx, railY, railZ - 0.042);
            animGroup.add(brk);
        }
        bracketGeo.dispose();
    }

    // --- Back (-Z) Corridor Service Face & Top (+Y) Architectural Polish ---
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, L.padAreaH - 0.02, 0.055, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const rib = markNamedPart(makeMesh(`corridor_rib_${tag}`, ribGeo, matSteel));
        rib.position.set(sgn * 0.82, L.dadoH + L.padAreaH * 0.5, -L.wallD * 0.5 - 0.018);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rearFrame = markNamedPart(makeMesh(
        'corridor_viewport_frame',
        makeRecessedPanel(L.viewportW + 0.04, L.viewportH + 0.04, 0.055, 0.045, 0.032, 0.008, { face: '-z' }),
        matIron
    ));
    rearFrame.position.set(0, L.viewportY, -L.wallD * 0.5 - 0.018);
    animGroup.add(rearFrame);

    const rearConduit = makeMesh(
        'corridor_service_conduit',
        new THREE.CylinderGeometry(0.018, 0.018, L.padAreaH - 0.04, 8),
        matIron
    );
    rearConduit.position.set(-0.62, L.dadoH + L.padAreaH * 0.5, -L.wallD * 0.5 - 0.022);
    animGroup.add(rearConduit);

    const rearJunction = makeMesh(
        'corridor_junction_box',
        makeRoundedBox(0.14, 0.16, 0.062, 0.010, 1, 2.5),
        matSteel
    );
    rearJunction.position.set(-0.62, L.wallH - L.corniceH - 0.24, -L.wallD * 0.5 - 0.026);
    animGroup.add(rearJunction);

    mountSurfaceDecal('corridor_cell_placard', wallCore, matPlacard, [0.46, 0.23], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0.0, L.dadoH + 0.56 - (L.dadoH + L.padAreaH * 0.5)]
    });

    const topRaceway = markNamedPart(makeMesh(
        'top_cable_raceway',
        makeRoundedBox(L.wallW - 0.024, 0.048, 0.12, 0.008, 1, 2.5),
        matIron
    ));
    topRaceway.position.set(0, L.wallH - 0.012, 0);
    animGroup.add(topRaceway);

    const lugGeo = makeRoundedBox(0.085, 0.052, 0.085, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const lug = makeMesh(`top_anchor_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.72, L.wallH - 0.008, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // --- Modular 2.0m Snap Sockets & Corridor Wall Mount ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.42, 1.55, -L.wallD * 0.5], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}