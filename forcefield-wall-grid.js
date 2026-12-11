// Asset: forcefield_wall_grid | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked sci-fi containment forcefield wall with emitter pylons, hex-grid barrier, stabilizer rods & overdrive capacitors.
export const meta = {
    id: 'forcefield_wall_grid',
    name: 'Forcefield Wall Grid',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'energy_barrier', 'tiling_wall'],
    sceneTags: ['scifi', 'forcefield', 'wall', 'grid', 'barrier', 'modular', 'security', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cyan', options: ['aegis_cyan', 'sentinel_amber', 'crimson_lockdown'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.4, step: 0.2 },
        gridRows: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasOverdriveCapacitors: { type: 'boolean', group: 'structure', default: true },
        fieldActive: { type: 'boolean', group: 'state', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Aegis Containment Grid',
            values: { colorway: 'aegis_cyan', accentColor: '', wallHeight: 3.0, gridRows: 4, hasOverdriveCapacitors: true, fieldActive: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Perimeter Barrier',
            values: { colorway: 'aegis_cyan', accentColor: '', wallHeight: 2.4, gridRows: 2, hasOverdriveCapacitors: false, fieldActive: true, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Lockdown Wall',
            values: { colorway: 'sentinel_amber', accentColor: '', wallHeight: 3.4, gridRows: 6, hasOverdriveCapacitors: true, fieldActive: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Patrol Active',
            values: { colorway: 'aegis_cyan', accentColor: '#00E5FF', wallHeight: 3.0, gridRows: 5, hasOverdriveCapacitors: true, fieldActive: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Standby Maintenance Bay',
            values: { colorway: 'crimson_lockdown', accentColor: '#FF3B6B', wallHeight: 2.8, gridRows: 3, hasOverdriveCapacitors: false, fieldActive: false, nightMode: false }
        }
    },
    relatedAssets: ['scifi_blast_door_2m', 'security_turret_pylon', 'modular_corridor_floor_2m', 'holographic_control_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cyan', 'sentinel_amber', 'crimson_lockdown'], 'aegis_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.4, 3.0);
    const gridRows = clampInt(options.gridRows, 2, 6, 4);
    const hasOverdriveCapacitors = options.hasOverdriveCapacitors !== undefined ? Boolean(options.hasOverdriveCapacitors) : true;
    const fieldActive = options.fieldActive !== undefined ? Boolean(options.fieldActive) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, gridRows, hasOverdriveCapacitors, fieldActive, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aegis_cyan: { body: '#DCE3EC', trim: '#384250', steel: '#A8B6C6', brass: '#D4A24C', energy: '#00E5FF', hazard: '#FF9E2C' },
        sentinel_amber: { body: '#C7CCD4', trim: '#343A42', steel: '#95A2B2', brass: '#C8963E', energy: '#FF9E2C', hazard: '#FFD166' },
        crimson_lockdown: { body: '#525964', trim: '#2A3038', steel: '#8B98A8', brass: '#C28B44', energy: '#FF3B6B', hazard: '#FF5A5F' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cyan;
    const energyHex = resolveHex(accentColor, pal.energy);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        baseH: 0.38,
        headerH: 0.28,
        pylonW: 0.26,
        pylonD: 0.32,
        apertureW: 1.48,
        apertureBotY: 0.38,
        apertureTopY: wallHeight - 0.28,
        apertureH: wallHeight - 0.66,
        rEmitter: 0.044,
        rBeam: 0.014,
        rRod: 0.016,
        rCap: 0.072,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matBody = makeMat('mat_fw_body', 'primary_surface', {
        color: pal.body, roughness: 0.76, metalness: 0.06,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_fw_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_fw_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_fw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86,
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_fw_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matEnergy = makeMat('mat_fw_energy', 'emissive_core', {
        color: energyHex, roughness: 0.14, metalness: 0.08,
        emissive: energyHex,
        emissiveIntensity: fieldActive ? (nightMode ? 1.50 : 0.65) : (nightMode ? 0.25 : 0.05),
        dayEmissive: energyHex, dayEmissiveIntensity: fieldActive ? 0.65 : 0.05,
        nightEmissive: energyHex, nightEmissiveIntensity: fieldActive ? 1.50 : 0.25,
        nightUseAccent: true
    });

    const fieldTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42,
        colorRamp: ['#FFFFFF', energyHex, energyHex, '#0A2538']
    });
    const matField = makeMat('mat_fw_barrier', 'glass_clear', {
        color: energyHex, map: fieldTex, roughness: 0.16, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide,
        emissive: energyHex, emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.35,
        nightEmissive: energyHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matField, { scrollUV: [0.0, 0.14], pulseHz: 0.75, pulseAmpRange: [0.75, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cyan;
        const eHex = rHex(applied.accentColor, p.energy);
        const active = applied.fieldActive !== undefined ? Boolean(applied.fieldActive) : true;
        if (matByName.mat_fw_body) matByName.mat_fw_body.color.set(p.body);
        if (matByName.mat_fw_trim) matByName.mat_fw_trim.color.set(p.trim);
        if (matByName.mat_fw_steel) matByName.mat_fw_steel.color.set(p.steel);
        if (matByName.mat_fw_brass) matByName.mat_fw_brass.color.set(p.brass);
        if (matByName.mat_fw_energy) {
            matByName.mat_fw_energy.color.set(eHex);
            setDayEmissive(matByName.mat_fw_energy, eHex, active ? 0.65 : 0.05);
            setNightEmissive(matByName.mat_fw_energy, eHex, active ? 1.50 : 0.25);
        }
        if (matByName.mat_fw_barrier) {
            matByName.mat_fw_barrier.color.set(eHex);
            setDayEmissive(matByName.mat_fw_barrier, eHex, 0.35);
            setNightEmissive(matByName.mat_fw_barrier, eHex, 0.85);
        }
    });

    // 1. Primary 2.000m Grid-Locked Plinth & Overhead Containment Header (flatAxes: ['x'])
    const plinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.baseH, L.wallD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const kickplateGeo = makeRoundedBox(L.wallW - 0.016, 0.07, L.wallD + 0.024, 0.008, 1, 2.5);
    const kickplate = markNamedPart(makeMesh('base_steel_kickplate', kickplateGeo, matSteel));
    kickplate.position.set(0, 0.045, 0);
    animGroup.add(kickplate);
    kickplateGeo.dispose();

    const sillRail = markNamedPart(makeMesh(
        'aperture_sill_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.apertureW - 0.016, 0.055, L.pylonD - 0.06, 0.010, 1, 2.5)),
        matSteel
    ));
    sillRail.position.set(0, L.baseH + 0.022, 0);
    animGroup.add(sillRail);

    const header = markNamedPart(makeMesh(
        'wall_top_header',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matBody
    ));
    header.position.set(0, L.wallH - L.headerH * 0.5, 0);
    animGroup.add(header);

    const headerTrim = markNamedPart(makeMesh(
        'header_fascia_band',
        makeRoundedBox(L.wallW - 0.016, 0.068, L.wallD + 0.026, 0.010, 1, 2.6),
        matTrim
    ));
    headerTrim.position.set(0, L.wallH - L.headerH + 0.046, 0);
    animGroup.add(headerTrim);

    // Recessed diagnostic bays on front & back of base plinth (strictly proud of plinth Z)
    for (const [tag, zSgn, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const bay = markNamedPart(makeMesh(
            `plinth_service_bay_${tag}`,
            makeRecessedPanel(0.96, 0.21, 0.042, 0.032, 0.024, 0.008, { upAxis: faceName }),
            matBody
        ));
        bay.position.set(0, 0.21, zSgn * (L.wallD * 0.5 + 0.018));
        animGroup.add(bay);
    }

    // Decals on front and rear service bays
    const frontDecalMat = makeCanvasDecal('decal_sec_front', (ctx, w, h) => {
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - 12, 30);
            ctx.lineTo(i - 32, 30);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HV-GRID // SEC-04', w * 0.5, h * 0.62, w - 32);
        ctx.fillStyle = energyHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(fieldActive ? 'CONTAINMENT ACTIVE' : 'STANDBY MODE', w * 0.5, h * 0.86, w - 32);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05, transparent: false });

    const backDecalMat = makeCanvasDecal('decal_sec_back', (ctx, w, h) => {
        ctx.fillStyle = '#222831';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A8696';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BUS-240kV // ACCESS PANEL', w * 0.5, h * 0.46, w - 40);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('LOCKOUT BEFORE SERVICE', w * 0.5, h * 0.78, w - 40);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05, transparent: false });

    const frontBayMesh = animGroup.getObjectByName('plinth_service_bay_front');
    if (frontBayMesh) {
        mountSurfaceDecal('decal_plinth_front', frontBayMesh, frontDecalMat, [0.82, 0.13], {
            face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.024, conformToSurface: 'auto'
        });
    }
    const backBayMesh = animGroup.getObjectByName('plinth_service_bay_back');
    if (backBayMesh) {
        mountSurfaceDecal('decal_plinth_back', backBayMesh, backDecalMat, [0.82, 0.13], {
            face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.024, conformToSurface: 'auto'
        });
    }

    // 2. Twin Armored Side Emitter Pylons (strictly within x in [-1.000, +1.000])
    const pylonGeo = makeRoundedBox(L.pylonW, L.apertureH, L.pylonD, 0.012, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW - 0.016, 0.11, L.wallD + 0.028, 0.012, 1, 2.6));
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.apertureH - 0.18, 0.048, 0.010, 1, 2.5));
    const clampGeo = makeRoundedBox(0.16, 0.09, 0.10, 0.010, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pylonX = sgn * (L.wallW * 0.5 - L.pylonW * 0.5);
        const pylonY = L.apertureBotY + L.apertureH * 0.5;

        const pylon = markNamedPart(makeMesh(`emitter_pylon_${tag}`, pylonGeo, matBody));
        pylon.position.set(pylonX, pylonY, 0);
        animGroup.add(pylon);

        const botCollar = makeMesh(`pylon_collar_bot_${tag}`, collarGeo, matTrim);
        botCollar.position.set(sgn * (L.wallW * 0.5 - L.pylonW * 0.5 - 0.004), L.apertureBotY + 0.048, 0);
        animGroup.add(botCollar);

        const topCollar = makeMesh(`pylon_collar_top_${tag}`, collarGeo, matTrim);
        topCollar.position.set(sgn * (L.wallW * 0.5 - L.pylonW * 0.5 - 0.004), L.apertureTopY - 0.048, 0);
        animGroup.add(topCollar);

        // Front & Back armored pylon shrouds (inset from x = ±1.0)
        for (const [fTag, zSgn] of [['front', 1], ['back', -1]]) {
            const shroud = makeMesh(`pylon_shroud_${tag}_${fTag}`, shroudGeo, matTrim);
            shroud.position.set(sgn * 0.85, pylonY, zSgn * (L.pylonD * 0.5 + 0.018));
            animGroup.add(shroud);
        }

        // Back-face copper power busbar conduit for rich back-3/4 silhouette
        const busPts = [
            [sgn * 0.85, L.baseH - 0.02, -(L.pylonD * 0.5 + 0.056)],
            [sgn * 0.85, L.apertureBotY + L.apertureH * 0.5, -(L.pylonD * 0.5 + 0.068)],
            [sgn * 0.85, L.apertureTopY + 0.02, -(L.pylonD * 0.5 + 0.056)]
        ];
        const busbar = makeMesh(`pylon_busbar_back_${tag}`, makeTaperedTube(busPts, 0.018, 10, 8), matBrass);
        animGroup.add(busbar);

        // Front vertical status light strip (localized accent)
        const strip = makeMesh(`pylon_status_strip_${tag}`, makeRoundedBox(0.022, L.apertureH * 0.58, 0.016, 0.004, 1, 2.2), matEnergy, false);
        strip.position.set(sgn * 0.85, pylonY, L.pylonD * 0.5 + 0.044);
        animGroup.add(strip);

        // Floor anchor clamps (front & back)
        for (const [cTag, zSgn] of [['f', 1], ['b', -1]]) {
            const clampMesh = makeMesh(`floor_anchor_${tag}_${cTag}`, clampGeo, matSteel);
            clampMesh.position.set(sgn * 0.84, 0.045, zSgn * (L.wallD * 0.5 + 0.036));
            animGroup.add(clampMesh);
        }
    }
    pylonGeo.dispose();
    collarGeo.dispose();
    shroudGeo.dispose();
    clampGeo.dispose();

    // 3. Central Overhead Energy Projector Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.apertureTopY - 0.03, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const emitterHousingGeo = makeLatheProfile([
        [0, 0.05], [0.11, 0.05], [0.13, 0.02], [0.09, -0.04], [0.06, -0.06], [0, -0.06]
    ], 16);
    const emitterHousing = markNamedPart(makeMesh('overhead_projector_housing', emitterHousingGeo, matSteel));
    emitterHousing.position.set(0, L.apertureTopY, 0);
    animGroup.add(emitterHousing);
    emitterHousingGeo.dispose();

    const coreCrystal = markNamedPart(makeMesh('projector_core_crystal', makeFaceted(new THREE.OctahedronGeometry(0.048, 0)), matEnergy, false));
    coreCrystal.position.set(0, -0.04, 0);
    corePivot.add(coreCrystal);

    const coreRingGeo = new THREE.TorusGeometry(0.076, 0.010, 6, 16);
    const coreRing = makeMesh('projector_core_ring', coreRingGeo, matBrass);
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.position.set(0, -0.036, 0);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 4. Vertical Containment Stabilizer Rods (always present for crisp architectural grid silhouette)
    const rodGeo = makeLatheProfile([
        [0, 0], [L.rRod, 0], [L.rRod, L.apertureH + 0.04], [0, L.apertureH + 0.04]
    ], 10);
    const nodeRingGeo = makeLatheProfile([
        [0, -0.022], [0.028, -0.022], [0.034, 0], [0.028, 0.022], [0, 0.022]
    ], 12);

    const rodXs = [-0.28, 0.28];
    for (let r = 0; r < rodXs.length; r++) {
        const rx = rodXs[r];
        const rod = markNamedPart(makeMesh(`stabilizer_rod_${r + 1}`, rodGeo, matSteel));
        rod.position.set(rx, L.apertureBotY - 0.02, 0.022);
        animGroup.add(rod);
    }
    rodGeo.dispose();

    // 5. Emitter Nozzles & Dynamic Horizontal Grid Rows (driven by gridRows)
    const nozzleGeo = makeLatheProfile([
        [0, -0.015], [L.rEmitter, -0.015], [L.rEmitter * 0.92, 0.032],
        [L.rEmitter * 0.62, 0.056], [L.rEmitter * 0.45, 0.062], [0, 0.062]
    ], 12);
    const lensGeo = makeLatheProfile([
        [0, 0], [L.rEmitter * 0.44, 0], [L.rEmitter * 0.36, 0.018], [0, 0.024]
    ], 10);
    const beamSpan = L.apertureW - 0.09;
    const beamGeo = makeRoundedBox(beamSpan, L.rBeam * 2, L.rBeam * 2, L.rBeam * 0.6, 1, 2.2);

    const marginY = 0.24;
    const usableH = Math.max(0.4, L.apertureH - marginY * 2);
    for (let i = 0; i < gridRows; i++) {
        const frac = gridRows === 1 ? 0.5 : i / (gridRows - 1);
        const rowY = L.apertureBotY + marginY + frac * usableH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const innerWallX = sgn * (L.apertureW * 0.5);

            const nozzle = makeMesh(`emitter_nozzle_${tag}_${i + 1}`, nozzleGeo, matSteel);
            nozzle.position.set(innerWallX, rowY, -0.012);
            nozzle.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(nozzle);

            const lens = makeMesh(`emitter_lens_${tag}_${i + 1}`, lensGeo, matEnergy, false);
            lens.position.set(innerWallX - sgn * 0.056, rowY, -0.012);
            lens.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(lens);
        }

        for (let r = 0; r < rodXs.length; r++) {
            const collar = makeMesh(`rod_grid_node_${r + 1}_${i + 1}`, nodeRingGeo, matBrass);
            collar.position.set(rodXs[r], rowY, 0.022);
            animGroup.add(collar);
        }

        if (fieldActive) {
            const beam = markNamedPart(makeMesh(`forcefield_beam_${i + 1}`, beamGeo, matEnergy, false));
            beam.position.set(0, rowY, -0.012);
            animGroup.add(beam);
        }
    }
    nozzleGeo.dispose();
    lensGeo.dispose();
    beamGeo.dispose();
    nodeRingGeo.dispose();

    // Active translucent forcefield hex-grid barrier sheet (offset cleanly in Z from rods & beams)
    if (fieldActive) {
        const barrierPane = markNamedPart(makeMesh(
            'forcefield_energy_pane',
            makeRoundedBox(L.apertureW - 0.02, L.apertureH - 0.03, 0.012, 0.004, 1, 2.0),
            matField,
            false
        ));
        barrierPane.position.set(0, L.apertureBotY + L.apertureH * 0.5, -0.038);
        animGroup.add(barrierPane);
    }

    // 6. Top-Down Detail: Cooling Louver Rack (always present) + Optional Overdrive Capacitors
    const louverGeo = makeRoundedBox(0.84, 0.032, 0.036, 0.006, 1, 2.4);
    for (let k = -1; k <= 1; k++) {
        const louver = makeMesh(`header_top_louver_${k + 2}`, louverGeo, matTrim);
        louver.position.set(0, L.wallH + 0.012, k * 0.072);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    if (hasOverdriveCapacitors) {
        const capGeo = makeLatheProfile([
            [0, 0], [L.rCap, 0], [L.rCap, 0.04], [L.rCap * 0.86, 0.06],
            [L.rCap * 0.86, 0.19], [L.rCap, 0.21], [L.rCap * 0.72, 0.25], [0, 0.25]
        ], 14);
        const domeGeo = makeLatheProfile([
            [0, 0], [0.038, 0], [0.036, 0.026], [0.020, 0.048], [0, 0.054]
        ], 12);
        const finGeo = makeRoundedBox(0.052, 0.024, 0.22, 0.004, 1, 2.2);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cap = markNamedPart(makeMesh(`overdrive_capacitor_${tag}`, capGeo, matSteel));
            cap.position.set(sgn * 0.66, L.wallH - 0.012, 0);
            animGroup.add(cap);

            const beaconDome = makeMesh(`capacitor_beacon_${tag}`, domeGeo, matGlass, false);
            beaconDome.position.set(sgn * 0.66, L.wallH + 0.236, 0);
            animGroup.add(beaconDome);

            const beaconLed = makeMesh(`capacitor_led_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.020, 0)), matEnergy, false);
            beaconLed.position.set(sgn * 0.66, L.wallH + 0.258, 0);
            animGroup.add(beaconLed);

            // Curved conduit linking capacitor to central header junction
            const conduitPts = [
                [sgn * 0.66, L.wallH + 0.12, -0.055],
                [sgn * 0.44, L.wallH + 0.14, -0.095],
                [sgn * 0.24, L.wallH + 0.02, -0.075]
            ];
            const conduit = makeMesh(`capacitor_conduit_${tag}`, makeTaperedTube(conduitPts, 0.016, 10, 8), matBrass);
            animGroup.add(conduit);

            // Outer shoulder heat-sink fins (inset strictly within |x| <= 0.990m)
            for (let f = 0; f < 3; f++) {
                const fin = makeMesh(`pylon_heatsink_${tag}_${f + 1}`, finGeo, matSteel);
                fin.position.set(sgn * 0.962, L.apertureTopY - 0.20 - f * 0.068, 0);
                animGroup.add(fin);
            }
        }
        capGeo.dispose();
        domeGeo.dispose();
        finGeo.dispose();
    }

    // 7. Standard 2.0m Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_forcefield_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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