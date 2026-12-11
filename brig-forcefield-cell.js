// Asset: brig_forcefield_cell | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism
// Features: Recessed containment vestibule, articulated forcefield emitter gate, overhead energy core, optional biometric console.

export const meta = {
    id: 'brig_forcefield_cell',
    name: 'Brig Forcefield Cell',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'forcefield_containment', 'openable_gate', 'tiling_wall'],
    sceneTags: ['brig', 'forcefield', 'cell', 'prison', 'scifi', 'modular', 'security', 'containment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'starfleet_slate', options: ['starfleet_slate', 'hazard_foundry', 'clinical_brig'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        emitterBars: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSecurityConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Starfleet Brig Active',
            values: { colorway: 'starfleet_slate', accentColor: '', wallHeight: 3.0, emitterBars: 4, hasSecurityConsole: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Deck Holding Bay',
            values: { colorway: 'starfleet_slate', accentColor: '', wallHeight: 2.6, emitterBars: 3, hasSecurityConsole: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Foundry Open Cell',
            values: { colorway: 'hazard_foundry', accentColor: '', wallHeight: 3.4, emitterBars: 5, hasSecurityConsole: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Red Alert Lockdown',
            values: { colorway: 'starfleet_slate', accentColor: '#FF3B6B', wallHeight: 3.0, emitterBars: 5, hasSecurityConsole: true, openAmount: 0.2, nightMode: true }
        },
        alt_silhouette: {
            label: 'Clinical Detention Wing',
            values: { colorway: 'clinical_brig', accentColor: '#00E5FF', wallHeight: 3.2, emitterBars: 3, hasSecurityConsole: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['security_blast_door', 'detention_bunk_module', 'brig_control_desk', 'corridor_bulkhead_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, registerMaterialEffect, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['starfleet_slate', 'hazard_foundry', 'clinical_brig'], 'starfleet_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const emitterBars = clampInt(options.emitterBars, 3, 5, 4);
    const hasSecurityConsole = options.hasSecurityConsole !== undefined ? Boolean(options.hasSecurityConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, emitterBars, hasSecurityConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        starfleet_slate: {
            hull: '#5A6575', trim: '#3B4350', dark: '#282E38', metal: '#A6B4C4',
            field: '#00E5FF', alert: '#FF9E2C', stencilBg: '#232933'
        },
        hazard_foundry: {
            hull: '#525860', trim: '#3D424A', dark: '#262A30', metal: '#B8A88A',
            field: '#FF9E2C', alert: '#FF3B6B', stencilBg: '#2B241E'
        },
        clinical_brig: {
            hull: '#C6D0DC', trim: '#788596', dark: '#384250', metal: '#B8C4D0',
            field: '#2F9BFF', alert: '#FF9E2C', stencilBg: '#273140'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.starfleet_slate;
    const fieldHex = resolveHex(accentColor, pal.field);
    const alertHex = pal.alert;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.12,
        doorH: 2.06,
        sidePierW: 0.44,
        headerH: wallHeight - 0.24 - 2.06,
        emitterBars,
        hasSecurityConsole
    });

    const matHull = makeMat('mat_brig_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.78, metalness: 0.10,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_brig_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.24,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.28,
        aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_brig_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.22, aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_brig_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmitterGlow = makeMat('mat_brig_emitter', 'emissive_core', {
        color: fieldHex, roughness: 0.12, metalness: 0.08,
        emissive: fieldHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: fieldHex, dayEmissiveIntensity: 0.42,
        nightEmissive: fieldHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matAlert = makeMat('mat_brig_alert', 'emissive_core', {
        color: alertHex, roughness: 0.14, metalness: 0.06,
        emissive: alertHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: alertHex, dayEmissiveIntensity: 0.30,
        nightEmissive: alertHex, nightEmissiveIntensity: 1.45
    });

    const fieldAlphaTex = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 128, wrap: 'repeat', steps: 6, colorRamp: [fieldHex, '#FFFFFF', fieldHex, '#0A2540']
    });
    const matFieldGlass = makeMat('mat_brig_field', 'glass_clear', {
        color: fieldHex, map: fieldAlphaTex, transparent: true,
        opacity: openAmount > 0.5 ? 0.14 : 0.34,
        roughness: 0.10, metalness: 0.12, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 2, transparentLayer: 'outer',
        emissive: fieldHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: fieldHex, dayEmissiveIntensity: 0.28,
        nightEmissive: fieldHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    registerMaterialEffect(matFieldGlass, {
        scrollUV: [0, 0.24], pulseHz: 0.75, pulseAmpRange: [0.80, 1.0]
    });

    const headerDecalMat = makeCanvasDecal('decal_brig_header', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = fieldHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8F1FA';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BRIG CELL 04 // CONTAINMENT', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = fieldHex;
        ctx.font = 'bold 30px monospace';
        ctx.fillText('FORCEFIELD EMITTER ONLINE', w * 0.5, h * 0.72, w - 44);
    }, {
        width: 512, height: 128, roughness: 0.35, metalness: 0.12,
        transparent: false,
        dayEmissive: fieldHex, dayEmissiveIntensity: 0.18,
        nightEmissive: fieldHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('decal_brig_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#242933';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + 22, h);
            ctx.lineTo(sx + 22 + h * 0.6, 0);
            ctx.lineTo(sx + h * 0.6, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(w * 0.12, h * 0.22, w * 0.76, h * 0.56);
        ctx.fillStyle = '#F2C14E';
        ctx.font = 'bold 32px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, h * 0.52, w * 0.70);
    }, { width: 256, height: 96, roughness: 0.62, metalness: 0.08, transparent: false });

    const consoleDecalMat = makeCanvasDecal('decal_brig_console', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = fieldHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = fieldHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-LOCK', w * 0.5, h * 0.22, w - 32);
        ctx.fillStyle = '#19354D';
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillRect(38 + c * 62, 86 + r * 46, 48, 34);
            }
        }
        ctx.fillStyle = alertHex;
        ctx.fillRect(38, 228, w - 76, 18);
    }, {
        width: 256, height: 256, roughness: 0.22, metalness: 0.08,
        transparent: false,
        dayEmissive: fieldHex, dayEmissiveIntensity: 0.25,
        nightEmissive: fieldHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.starfleet_slate;
        const f = rHex(applied.accentColor, p.field);
        if (matByName.mat_brig_hull) matByName.mat_brig_hull.color.set(p.hull);
        if (matByName.mat_brig_trim) matByName.mat_brig_trim.color.set(p.trim);
        if (matByName.mat_brig_dark) matByName.mat_brig_dark.color.set(p.dark);
        if (matByName.mat_brig_metal) matByName.mat_brig_metal.color.set(p.metal);
        if (matByName.mat_brig_emitter) {
            matByName.mat_brig_emitter.color.set(f);
            setDayEmissive(matByName.mat_brig_emitter, f, 0.42);
            setNightEmissive(matByName.mat_brig_emitter, f, 1.65);
        }
        if (matByName.mat_brig_field) {
            matByName.mat_brig_field.color.set(f);
            setDayEmissive(matByName.mat_brig_field, f, 0.28);
            setNightEmissive(matByName.mat_brig_field, f, 0.95);
        }
        if (matByName.mat_brig_alert) {
            matByName.mat_brig_alert.color.set(p.alert);
            setDayEmissive(matByName.mat_brig_alert, p.alert, 0.30);
            setNightEmissive(matByName.mat_brig_alert, p.alert, 1.45);
        }
    });

    // ---- 1. Primary 2.000m Locked Bulkhead Frame (Piers, Header, Cornice) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: 2.55, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.036, 0.012, 1, 2.5));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, 2.55));
    const ribGeo = makeRoundedBox(L.sidePierW - 0.036, 0.068, L.wallD + 0.024, 0.008, 1, 2.5);
    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`brig_pier_${tag}`, pierGeo, matHull));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`brig_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`brig_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        // Armor belt rib & rivets on front/back
        const midRib = makeMesh(`brig_rib_${tag}`, ribGeo, matTrim);
        midRib.position.set(pierX, L.dadoH + 0.72, 0);
        animGroup.add(midRib);

        for (const [ri, ry] of [0.58, 1.56, 2.18].entries()) {
            if (ry < pierH - 0.12) {
                const riv = makeMesh(`brig_rivet_${tag}_${ri + 1}`, rivetGeo, matMetal);
                riv.position.set(sgn * 0.88, ry, L.wallD * 0.5 + 0.006);
                animGroup.add(riv);
            }
        }

        // Front hazard decal on lower dado
        mountSurfaceDecal(`decal_hazard_${tag}`, dado, hazardDecalMat, [0.28, 0.105], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [sgn * 0.03, 0.0]
        });

        // Back (-Z) cell interior vertical conduit pipe + rear louver detail
        const rPipe = 0.022;
        const pipePts = [
            [sgn * 0.84, 0.14, -L.wallD * 0.5 - 0.028],
            [sgn * 0.84, pierH - 0.18, -L.wallD * 0.5 - 0.028]
        ];
        const rearPipe = makeMesh(`rear_conduit_${tag}`, makeTaperedTube(pipePts, rPipe, 8, 8, { capEnds: true }), matMetal);
        animGroup.add(rearPipe);

        for (const [ci, cy] of [0.64, 1.48, 2.22].entries()) {
            if (cy < pierH - 0.24) {
                const clampRing = makeMesh(`rear_clamp_${tag}_${ci + 1}`, makeRoundedBox(0.072, 0.032, 0.056, 0.006, 1, 2.4), matDark);
                clampRing.position.set(sgn * 0.84, cy, -L.wallD * 0.5 - 0.022);
                animGroup.add(clampRing);
            }
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    ribGeo.dispose();
    rivetGeo.dispose();

    // Rear (-Z) ventilation louver bay on right pier back face
    const rearVent = makeMesh('rear_vent_louver', makeRecessedPanel(0.24, 0.36, 0.05, 0.024, 0.032, 0.006, { face: '-z' }), matDark);
    rearVent.position.set(-0.74, 1.56, -L.wallD * 0.5 - 0.018);
    animGroup.add(rearVent);

    // Header bulkhead & upper cornice (flatAxes: ['x'] for exact 2.000m seam lock)
    const headerMesh = markNamedPart(makeMesh(
        'brig_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.55, flatAxes: ['x'] }),
        matHull
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const headerPlate = makeMesh('brig_header_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.12, Math.min(0.24, L.headerH - 0.06), 0.028, 0.008, 1, 2.5)), matTrim);
    headerPlate.position.set(0, L.doorH + L.headerH * 0.5, L.wallD * 0.5 + 0.012);
    animGroup.add(headerPlate);

    mountSurfaceDecal('decal_header_sign', headerPlate, headerDecalMat, [0.84, Math.min(0.18, L.headerH - 0.10)], {
        face: '+z', surfaceOffset: 0.0045
    });

    const cornice = markNamedPart(makeMesh(
        'brig_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: 2.55, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down roof conduit channels & power junction boxes (strictly inset |x| <= 0.96)
    const roofChannelGeo = makeRoundedBox(1.88, 0.026, 0.08, 0.006, 1, 2.5);
    const roofChanF = makeMesh('roof_conduit_front', roofChannelGeo, matDark);
    roofChanF.position.set(0, L.wallH + 0.010, 0.09);
    const roofChanB = makeMesh('roof_conduit_back', roofChannelGeo, matDark);
    roofChanB.position.set(0, L.wallH + 0.010, -0.09);
    animGroup.add(roofChanF, roofChanB);
    roofChannelGeo.dispose();

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.052, 0.18, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const jBox = makeMesh(`roof_junction_${sgn > 0 ? 'l' : 'r'}`, jBoxGeo, matMetal);
        jBox.position.set(sgn * 0.68, L.wallH + 0.022, 0);
        animGroup.add(jBox);
    }
    jBoxGeo.dispose();

    // ---- 2. Hollow Recessed Cell Vestibule & Threshold Grate ----
    const vestibule = markNamedPart(makeMesh(
        'cell_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.052, 0.20, 0.008),
        matDark
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const sillPlate = makeMesh('cell_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.04, 0.048, L.wallD + 0.04, 0.008, 1, 2.5)), matMetal);
    sillPlate.position.set(0, 0.024, 0);
    animGroup.add(sillPlate);

    const lintelTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.doorW * 0.5 - 0.06, 0.08], [L.doorW * 0.5 + 0.06, 0.08],
        [L.doorW * 0.5 + 0.02, -0.04], [-L.doorW * 0.5 - 0.02, -0.04]
    ], L.wallD + 0.072, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const lintelTrim = markNamedPart(makeMesh('cell_lintel_hood', lintelTrimGeo, matTrim));
    lintelTrim.position.set(0, L.doorH + 0.02, 0);
    animGroup.add(lintelTrim);
    lintelTrimGeo.dispose();

    // ---- 3. Overhead Energy Core Generator (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.058], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.088, 0.012, 1, 2.5));
    const coreCage = makeMesh('core_emitter_housing', coreCageGeo, matMetal);
    coreCage.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.044);
    animGroup.add(coreCage);
    coreCageGeo.dispose();

    const rCore = 0.042;
    const coreCrystal = markNamedPart(makeMesh('core_plasma_cell', makeFaceted(new THREE.OctahedronGeometry(rCore, 0)), matEmitterGlow, false));
    coreCrystal.scale.set(1.35, 0.85, 0.85);
    corePivot.add(coreCrystal);

    // Power feeder struts from core housing into both pilasters
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const feedStrut = makeStrutBetween(
            `core_feeder_${tag}`,
            [sgn * 0.14, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.048],
            [sgn * (L.doorW * 0.5 + 0.055), L.doorH + 0.06, L.wallD * 0.5 + 0.036],
            0.016, matMetal, { embed: 0.015, radialSeg: 8, parent: animGroup }
        );
        feedStrut.castShadow = true;
    }

    // ---- 4. Articulated Forcefield Emitter Gate (door_l_pivot) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.wallD * 0.5 - 0.03], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.08;
    const leafH = L.doorH - 0.08;
    const frameThick = 0.064;
    const stileW = 0.082;
    const railH = 0.095;

    // Gate outer armored frame (left hinge stile, right latch stile, bottom kick rail, top emitter rail)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, leafH, frameThick, 0.010, 1, 2.5));
    const leftStile = markNamedPart(makeMesh('gate_stile_hinge', stileGeo, matTrim));
    leftStile.position.set(stileW * 0.5, 0.05 + leafH * 0.5, 0);
    const rightStile = markNamedPart(makeMesh('gate_stile_latch', stileGeo, matTrim));
    rightStile.position.set(leafW - stileW * 0.5, 0.05 + leafH * 0.5, 0);
    doorOff.add(leftStile, rightStile);
    stileGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - stileW * 2 + 0.016, railH, frameThick - 0.008, 0.008, 1, 2.5));
    const botRail = makeMesh('gate_rail_bottom', railGeo, matTrim);
    botRail.position.set(leafW * 0.5, 0.05 + railH * 0.5, 0);
    const topRail = makeMesh('gate_rail_top', railGeo, matTrim);
    topRail.position.set(leafW * 0.5, 0.05 + leafH - railH * 0.5, 0);
    doorOff.add(botRail, topRail);
    railGeo.dispose();

    // Heavy hinge knuckles on left stile
    const knuckleGeo = makeLatheProfile([[0, -0.055], [0.024, -0.055], [0.028, -0.038], [0.028, 0.038], [0.024, 0.055], [0, 0.055]], 10);
    for (const [hi, hy] of [0.38, 1.06, 1.72].entries()) {
        const knuckle = makeMesh(`gate_hinge_${hi + 1}`, knuckleGeo, matMetal);
        knuckle.position.set(0.0, hy, 0.022);
        doorOff.add(knuckle);
    }
    knuckleGeo.dispose();

    // Mag-lock clasp & manual override handle on right stile
    const magLock = markNamedPart(makeMesh('gate_maglock_block', bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.22, 0.088, 0.010, 1, 2.5)), matMetal));
    magLock.position.set(leafW - 0.042, 1.06, 0.012);
    doorOff.add(magLock);

    const lockLed = makeMesh('gate_maglock_led', makeRoundedBox(0.026, 0.068, 0.016, 0.004, 1, 2.4), matAlert, false);
    lockLed.position.set(leafW - 0.042, 1.06, 0.056);
    doorOff.add(lockLed);

    const handlePts = [
        [leafW - 0.042, 0.88, 0.028],
        [leafW - 0.042, 0.88, 0.078],
        [leafW - 0.042, 1.24, 0.078],
        [leafW - 0.042, 1.24, 0.028]
    ];
    const overrideHandle = makeMesh('gate_override_handle', makeTaperedTube(handlePts, 0.012, 10, 8, { capEnds: true }), matMetal);
    doorOff.add(overrideHandle);

    // Parametric Horizontal Forcefield Emitter Bars + Projectors (structure knob: emitterBars)
    const innerSpanW = leafW - stileW * 2;
    const fieldBotY = 0.05 + railH + 0.06;
    const fieldTopY = 0.05 + leafH - railH - 0.06;
    const rNozzle = 0.024;
    const nozzleGeo = makeLatheProfile([
        [0, 0], [rNozzle, 0], [rNozzle * 0.92, 0.032], [rNozzle * 0.62, 0.062], [0, 0.062]
    ], 10);
    const beamGeo = makeRoundedBox(innerSpanW - 0.08, 0.022, 0.022, 0.006, 1, 2.4);

    for (let i = 0; i < L.emitterBars; i++) {
        const t = L.emitterBars === 1 ? 0.5 : i / (L.emitterBars - 1);
        const by = fieldBotY + t * (fieldTopY - fieldBotY);

        const nozL = makeMesh(`emitter_nozzle_l_${i + 1}`, nozzleGeo, matMetal);
        nozL.rotation.z = -Math.PI * 0.5;
        nozL.position.set(stileW - 0.006, by, 0);

        const nozR = makeMesh(`emitter_nozzle_r_${i + 1}`, nozzleGeo, matMetal);
        nozR.rotation.z = Math.PI * 0.5;
        nozR.position.set(leafW - stileW + 0.006, by, 0);

        const beam = makeMesh(`emitter_beam_${i + 1}`, beamGeo, matEmitterGlow, false);
        beam.position.set(leafW * 0.5, by, 0);

        doorOff.add(nozL, nozR, beam);
    }
    nozzleGeo.dispose();
    beamGeo.dispose();

    // Holographic Containment Field Membrane
    const fieldPane = markNamedPart(makeMesh(
        'forcefield_membrane',
        makeRoundedBox(innerSpanW - 0.016, fieldTopY - fieldBotY + 0.10, 0.010, 0.002, 1, 2.2),
        matFieldGlass,
        false
    ));
    fieldPane.receiveShadow = false;
    fieldPane.position.set(leafW * 0.5, (fieldBotY + fieldTopY) * 0.5, 0);
    doorOff.add(fieldPane);

    // ---- 5. Optional Security Console, Surveillance Cam & Alert Beacon (hasSecurityConsole) ----
    if (L.hasSecurityConsole) {
        const consoleX = 0.78;
        const consoleY = 1.18;
        const consoleBase = markNamedPart(makeMesh(
            'security_console_box',
            makeRecessedPanel(0.24, 0.34, 0.095, 0.022, 0.032, 0.008),
            matTrim
        ));
        consoleBase.position.set(consoleX, consoleY, L.wallD * 0.5 + 0.038);
        animGroup.add(consoleBase);

        const consoleScreen = makeMesh('security_console_screen', makeRoundedBox(0.185, 0.255, 0.014, 0.003, 1, 2.2), consoleDecalMat, false);
        consoleScreen.position.set(consoleX, consoleY + 0.015, L.wallD * 0.5 + 0.064);
        animGroup.add(consoleScreen);

        const consoleLedge = makeMesh('security_console_ledge', bakeConvexEdgeHighlight(makeRoundedBox(0.25, 0.036, 0.12, 0.008, 1, 2.5)), matMetal);
        consoleLedge.position.set(consoleX, consoleY - 0.175, L.wallD * 0.5 + 0.052);
        animGroup.add(consoleLedge);

        // Surveillance camera module on left-upper pier
        const camMount = markNamedPart(makeMesh('security_cam_mount', makeRoundedBox(0.085, 0.085, 0.06, 0.008, 1, 2.5), matMetal));
        camMount.position.set(-0.78, L.doorH + 0.08, L.wallD * 0.5 + 0.022);
        const camBody = makeMesh('security_cam_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, 0.16, 0.014, 1, 2.5)), matDark);
        camBody.position.set(-0.78, L.doorH + 0.04, L.wallD * 0.5 + 0.11);
        camBody.rotation.set(0.28, 0.22, 0);
        const rLens = 0.026;
        const camLens = makeMesh('security_cam_lens', makeLatheProfile([[0, 0], [rLens, 0], [rLens, 0.028], [rLens * 0.65, 0.036], [0, 0.036]], 10), matAlert, false);
        camLens.rotation.x = Math.PI * 0.5 + 0.28;
        camLens.position.set(-0.76, L.doorH + 0.018, L.wallD * 0.5 + 0.175);
        animGroup.add(camMount, camBody, camLens);

        // Upper pier alert strobe beacon
        const beaconBase = makeMesh('alert_beacon_base', makeRoundedBox(0.09, 0.04, 0.07, 0.008, 1, 2.5), matMetal);
        beaconBase.position.set(0.78, L.doorH + 0.12, L.wallD * 0.5 + 0.028);
        const beaconDome = makeMesh('alert_beacon_dome', makeLatheProfile([[0, 0], [0.034, 0], [0.032, 0.042], [0.018, 0.062], [0, 0.068]], 10), matAlert, false);
        beaconDome.position.set(0.78, L.doorH + 0.14, L.wallD * 0.5 + 0.034);
        animGroup.add(beaconBase, beaconDome);
    }

    // ---- 6. Modular 2.0m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.05, -0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.78, 1.54, L.wallD * 0.5 + 0.016], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_brig_cell_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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