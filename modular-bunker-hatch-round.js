// Asset: modular_bunker_hatch_round | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked reinforced bunker deck with hollow ladder shaft, bolted coaming collar, hinged round hatch lid, spoked locking wheel, and optional side hazard rails.

export const meta = {
    id: 'modular_bunker_hatch_round',
    name: 'Modular Round Bunker Hatch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'locking_wheel', 'tiling_deck'],
    sceneTags: ['bunker', 'hatch', 'round', 'modular', 'industrial', 'shelter', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_bunker', options: ['olive_bunker', 'arctic_silo', 'rust_fallout'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coamingHeight: { type: 'number', group: 'proportion', default: 0.28, min: 0.18, max: 0.42, step: 0.04 },
        hasHazardRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sealed Bunker Hatch', values: { colorway: 'olive_bunker', accentColor: '', coamingHeight: 0.28, hasHazardRail: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Flush Hatch', values: { colorway: 'olive_bunker', accentColor: '', coamingHeight: 0.18, hasHazardRail: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Silo Hatch', values: { colorway: 'arctic_silo', accentColor: '', coamingHeight: 0.42, hasHazardRail: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Alert Beacon Night', values: { colorway: 'olive_bunker', accentColor: '#FF9E2C', coamingHeight: 0.24, hasHazardRail: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Wasteland Open Hatch', values: { colorway: 'rust_fallout', accentColor: '#00E5FF', coamingHeight: 0.34, hasHazardRail: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_bunker_wall_bulkhead', 'modular_bunker_vent_tower', 'industrial_blast_door_2m', 'bunker_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_bunker', 'arctic_silo', 'rust_fallout'], 'olive_bunker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coamingHeight = clamp(options.coamingHeight, 0.18, 0.42, 0.28);
    const hasHazardRail = options.hasHazardRail !== undefined ? Boolean(options.hasHazardRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, coamingHeight, hasHazardRail, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_bunker: { concrete: '#727982', armor: '#4E5D4E', darkSteel: '#343B44', brass: '#D4A24C', hazard: '#E5A93B', beacon: '#FF9E2C' },
        arctic_silo: { concrete: '#9DA7B2', armor: '#5B6B7C', darkSteel: '#323A46', brass: '#C7CFD9', hazard: '#E06D3B', beacon: '#00E5FF' },
        rust_fallout: { concrete: '#6A6560', armor: '#7C4D3B', darkSteel: '#3B3432', brass: '#C48A47', hazard: '#D99B2E', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_bunker;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: 0.18,
        wellSpan: 1.04,
        coamingH: coamingHeight,
        coamingTopY: 0.18 + coamingHeight,
        rOuterFlange: 0.73,
        rCoaming: 0.63,
        rInnerShaft: 0.49,
        rLid: 0.60,
        lidThick: 0.072,
        hingeZ: -0.64,
        hingeY: 0.18 + coamingHeight + 0.036,
        rWheel: 0.24,
        hasHazardRail: hasHazardRail ? 1 : 0
    });

    const aoTopH = L.coamingTopY + 0.14;
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, aoTopH], weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.42,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, aoTopH], weathering: roleProfile.weatheringPreset
    });
    const matDarkSteel = makeMat('mat_bunker_dark_steel', 'secondary_trim', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal'
    });
    const matHardware = makeMat('mat_bunker_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_bunker_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.42, metalness: 0.16
    });
    const matRubber = makeMat('mat_bunker_gasket', 'secondary_trim', {
        color: '#23272D', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#A7D8F0', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A30';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#E5A93B';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E5A93B';
        for (let i = -h; i < w; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 12);
            ctx.lineTo(i + 20, 12);
            ctx.lineTo(i + 4, 42);
            ctx.lineTo(i - 16, 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF2F6';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BKR-04 HATCH', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 160, roughness: 0.56, metalness: 0.10 });

    const decalGauge = makeCanvasDecal('mat_bunker_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#F2EFE6';
        ctx.fill();
        ctx.lineWidth = 12;
        ctx.strokeStyle = '#323842';
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#D94336' : '#262B32';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.34);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fillStyle = '#2B313A';
        ctx.fill();
        ctx.fillStyle = '#2B313A';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.54, r * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_bunker;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_dark_steel) matByName.mat_bunker_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_bunker_hardware) matByName.mat_bunker_hardware.color.set(p.brass);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(b);
            setDayEmissive(matByName.mat_bunker_beacon, b, 0.35);
            setNightEmissive(matByName.mat_bunker_beacon, b, 1.65);
        }
    });

    const sideStripD = (L.tileD - L.wellSpan) * 0.5;
    const stripFBGeo = makeRoundedBox(L.tileW, L.slabH, sideStripD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const slabFront = markNamedPart(makeMesh('deck_slab_front', stripFBGeo, matConcrete));
    slabFront.position.set(0, L.slabH * 0.5, L.tileD * 0.5 - sideStripD * 0.5);
    const slabRear = markNamedPart(makeMesh('deck_slab_rear', stripFBGeo, matConcrete));
    slabRear.position.set(0, L.slabH * 0.5, -L.tileD * 0.5 + sideStripD * 0.5);
    animGroup.add(slabFront, slabRear);
    stripFBGeo.dispose();

    const stripLRGeo = makeRoundedBox(sideStripD, L.slabH, L.wellSpan, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const slabLeft = markNamedPart(makeMesh('deck_slab_left', stripLRGeo, matConcrete));
    slabLeft.position.set(L.tileW * 0.5 - sideStripD * 0.5, L.slabH * 0.5, 0);
    const slabRight = markNamedPart(makeMesh('deck_slab_right', stripLRGeo, matConcrete));
    slabRight.position.set(-L.tileW * 0.5 + sideStripD * 0.5, L.slabH * 0.5, 0);
    animGroup.add(slabLeft, slabRight);
    stripLRGeo.dispose();

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.022, 0.36, 0.008, 1, 2.5));
    const cornerCoords = [[0.76, 0.76], [-0.76, 0.76], [0.76, -0.76], [-0.76, -0.76]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const tp = makeMesh(`deck_corner_plate_${i + 1}`, treadGeo, matDarkSteel);
        tp.position.set(cornerCoords[i][0], L.slabH + 0.004, cornerCoords[i][1]);
        animGroup.add(tp);
    }
    treadGeo.dispose();

    const frontPlaque = markNamedPart(makeMesh('deck_front_plaque', makeRoundedBox(0.70, 0.022, 0.22, 0.008, 1, 2.5), matDarkSteel));
    frontPlaque.position.set(0, L.slabH + 0.004, 0.84);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('decal_front_stencil', frontPlaque, decalStencil, [0.64, 0.18], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045
    });

    const shaftFloorGeo = makeLatheProfile([[0, 0], [0.55, 0], [0.55, 0.024], [0, 0.024]], 24);
    const shaftFloor = markNamedPart(makeMesh('shaft_recess_floor', shaftFloorGeo, matRubber));
    shaftFloor.position.set(0, 0.002, 0);
    shaftFloor.userData.aoOccluder = false;
    animGroup.add(shaftFloor);
    shaftFloorGeo.dispose();

    const shaftWallGeo = makeLatheProfile([
        [L.rInnerShaft, 0.02], [L.rInnerShaft + 0.045, 0.02],
        [L.rInnerShaft + 0.045, L.coamingTopY - 0.015], [L.rInnerShaft, L.coamingTopY - 0.015],
        [L.rInnerShaft, 0.02]
    ], 28);
    const shaftWall = markNamedPart(makeMesh('shaft_inner_liner', shaftWallGeo, matDarkSteel));
    shaftWall.userData.aoOccluder = false;
    animGroup.add(shaftWall);
    shaftWallGeo.dispose();

    const rungYs = [0.09, 0.09 + (L.coamingTopY - 0.16) * 0.5, L.coamingTopY - 0.09];
    for (let i = 0; i < rungYs.length; i++) {
        const ry = rungYs[i];
        const rung = makeStrutBetween(`shaft_ladder_rung_${i + 1}`, [-0.18, ry, 0.43], [0.18, ry, 0.43], 0.014, matHardware, { embed: 0.025, parent: animGroup });
        rung.userData.aoOccluder = false;
        makeStrutBetween(`shaft_rung_standoff_l_${i + 1}`, [-0.16, ry, 0.43], [-0.16, ry, 0.50], 0.012, matDarkSteel, { embed: 0.015, parent: animGroup });
        makeStrutBetween(`shaft_rung_standoff_r_${i + 1}`, [0.16, ry, 0.43], [0.16, ry, 0.50], 0.012, matDarkSteel, { embed: 0.015, parent: animGroup });
    }

    const coamingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInnerShaft, L.slabH - 0.01],
        [L.rOuterFlange, L.slabH - 0.01],
        [L.rOuterFlange, L.slabH + 0.048],
        [L.rCoaming + 0.03, L.slabH + 0.068],
        [L.rCoaming, L.coamingTopY - 0.032],
        [L.rCoaming + 0.028, L.coamingTopY - 0.024],
        [L.rCoaming + 0.028, L.coamingTopY],
        [L.rInnerShaft + 0.02, L.coamingTopY],
        [L.rInnerShaft, L.coamingTopY - 0.022],
        [L.rInnerShaft, L.slabH - 0.01]
    ], 32));
    const coamingRing = markNamedPart(makeMesh('bunker_coaming_collar', coamingGeo, matArmor));
    animGroup.add(coamingRing);
    coamingGeo.dispose();

    const gasketGeo = new THREE.TorusGeometry(L.rInnerShaft + 0.065, 0.014, 8, 28);
    const gasketRing = markNamedPart(makeMesh('coaming_seal_gasket', gasketGeo, matRubber));
    gasketRing.rotation.x = Math.PI * 0.5;
    gasketRing.position.set(0, L.coamingTopY + 0.004, 0);
    animGroup.add(gasketRing);
    gasketGeo.dispose();

    const rBolt = 0.024;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.08, 0.032, 6);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const b = makeMesh(`coaming_flange_bolt_${i + 1}`, boltGeo, matHardware);
        b.position.set(Math.cos(ang) * (L.rOuterFlange - 0.042), L.slabH + 0.056, Math.sin(ang) * (L.rOuterFlange - 0.042));
        animGroup.add(b);
    }
    boltGeo.dispose();

    const gussetPts = [[0, 0], [0.16, 0], [0.16, 0.04], [0.03, L.coamingH - 0.04], [0, L.coamingH - 0.04]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.048, 0.008, { axis: 'z', cornerRadius: 0.006 }));
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const g = makeMesh(`coaming_gusset_${i + 1}`, gussetGeo, matDarkSteel);
        g.position.set(Math.cos(ang) * (L.rCoaming - 0.02), L.slabH - 0.005, Math.sin(ang) * (L.rCoaming - 0.02));
        g.rotation.y = -ang;
        animGroup.add(g);
    }
    gussetGeo.dispose();

    const striker = markNamedPart(makeMesh('coaming_front_striker', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.08, 0.09, 0.010, 1, 2.5)), matDarkSteel));
    striker.position.set(0, L.coamingTopY - 0.032, L.rCoaming + 0.035);
    animGroup.add(striker);

    const gaugePod = markNamedPart(makeMesh('coaming_pressure_gauge', makeLatheProfile([[0, -0.028], [0.072, -0.028], [0.072, 0.028], [0, 0.028]], 20), matDarkSteel));
    gaugePod.position.set(-0.56, L.slabH + L.coamingH * 0.62, 0.44);
    gaugePod.rotation.set(Math.PI * 0.34, -Math.PI * 0.26, 0);
    animGroup.add(gaugePod);
    makeStrutBetween('gauge_pipe_neck', [-0.50, L.slabH + L.coamingH * 0.56, 0.38], [-0.56, L.slabH + L.coamingH * 0.62, 0.44], 0.022, matHardware, { embed: 0.02, parent: animGroup });
    mountSurfaceDecal('decal_pressure_dial', gaugePod, decalGauge, [0.115, 0.115], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const flushIndicatorBase = makeMesh('coaming_status_lamp_base', makeRoundedBox(0.11, 0.042, 0.11, 0.008, 1, 2.5), matDarkSteel);
    flushIndicatorBase.position.set(0.56, L.slabH + 0.048, 0.48);
    const flushIndicatorLens = markNamedPart(makeMesh('coaming_status_lamp_core', makeLatheProfile([[0, 0], [0.034, 0], [0.030, 0.024], [0, 0.032]], 14), matBeacon, false));
    flushIndicatorLens.position.set(0.56, L.slabH + 0.068, 0.48);
    animGroup.add(flushIndicatorBase, flushIndicatorLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clevis = markNamedPart(makeMesh(`hinge_clevis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.11, 0.14, 0.010, 1, 2.5)), matDarkSteel));
        clevis.position.set(sgn * 0.135, L.hingeY - 0.025, L.hingeZ + 0.025);
        animGroup.add(clevis);
    }
    const hingePin = makeStrutBetween('hinge_axle_pin', [-0.20, L.hingeY, L.hingeZ], [0.20, L.hingeY, L.hingeZ], 0.024, matHardware, { embed: 0.01, parent: animGroup });
    markNamedPart(hingePin);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'hatch_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const lidCenterZ = -L.hingeZ;

    const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028],
        [L.rInnerShaft - 0.015, -0.028],
        [L.rInnerShaft - 0.015, -0.012],
        [L.rLid, -0.012],
        [L.rLid, 0.022],
        [L.rLid - 0.042, 0.048],
        [0.24, 0.062],
        [0.14, 0.072],
        [0, 0.072]
    ], 32));
    const lidDome = markNamedPart(makeMesh('hatch_lid_dome', lidDomeGeo, matArmor));
    lidDome.position.set(0, -0.016, lidCenterZ);
    lidOff.add(lidDome);
    lidDomeGeo.dispose();

    const lidRimTrimGeo = new THREE.TorusGeometry(L.rLid - 0.032, 0.018, 8, 32);
    const lidRimTrim = makeMesh('hatch_lid_rim_band', lidRimTrimGeo, matDarkSteel);
    lidRimTrim.rotation.x = Math.PI * 0.5;
    lidRimTrim.position.set(0, 0.026, lidCenterZ);
    lidOff.add(lidRimTrim);
    lidRimTrimGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strap = makeMesh(`hatch_hinge_strap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.042, 0.34, 0.008, 1, 2.5)), matDarkSteel);
        strap.position.set(sgn * 0.072, 0.028, 0.14);
        lidOff.add(strap);
    }

    const lidFrontClasp = makeMesh('hatch_front_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.068, 0.085, 0.008, 1, 2.5)), matHazard);
    lidFrontClasp.position.set(0, 0.002, lidCenterZ + L.rLid + 0.008);
    lidOff.add(lidFrontClasp);

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const dog = makeMesh(`hatch_inner_dog_${i + 1}`, makeRoundedBox(0.044, 0.024, 0.36, 0.006, 1, 2.5), matHardware);
        dog.position.set(Math.sin(ang) * 0.24, -0.048, lidCenterZ + Math.cos(ang) * 0.24);
        dog.rotation.y = ang;
        lidOff.add(dog);
    }

    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', lidOff, [0, 0.088, lidCenterZ], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_spin_offset', { rot: [0, openAmount * Math.PI * 1.5, 0] });

    const wheelHubGeo = makeLatheProfile([[0, -0.04], [0.056, -0.04], [0.064, 0.018], [0.048, 0.042], [0, 0.046]], 16);
    const wheelHub = markNamedPart(makeMesh('hatch_wheel_hub', wheelHubGeo, matDarkSteel));
    wheelOff.add(wheelHub);
    wheelHubGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, 10, 28);
    const wheelRim = markNamedPart(makeMesh('hatch_wheel_rim', wheelRimGeo, matHazard));
    wheelRim.rotation.x = Math.PI * 0.5;
    wheelRim.position.set(0, 0.026, 0);
    wheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        makeStrutBetween(
            `hatch_wheel_spoke_${i + 1}`,
            [0, 0.018, 0],
            [Math.cos(ang) * L.rWheel, 0.026, Math.sin(ang) * L.rWheel],
            0.015, matHardware, { embed: 0.014, parent: wheelOff }
        );
    }

    if (hasHazardRail) {
        const railH = 0.54;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * 0.86;
            const railLoopGeo = makeTaperedTube([
                [rx, L.slabH - 0.01, -0.50],
                [rx, L.slabH + railH, -0.50],
                [rx, L.slabH + railH, 0.50],
                [rx, L.slabH - 0.01, 0.50]
            ], 0.022, 24, 10, { profile: 'round' });
            const railMesh = markNamedPart(makeMesh(`hazard_rail_${tag}`, railLoopGeo, matHazard));
            animGroup.add(railMesh);
            railLoopGeo.dispose();

            makeStrutBetween(`hazard_midbar_${tag}`, [rx, L.slabH + railH * 0.52, -0.50], [rx, L.slabH + railH * 0.52, 0.50], 0.014, matDarkSteel, { embed: 0.012, parent: animGroup });

            for (const [pi, pz] of [[1, -0.50], [2, 0.50]]) {
                const foot = makeMesh(`hazard_foot_${tag}_${pi}`, makeRoundedBox(0.09, 0.026, 0.09, 0.006, 1, 2.5), matDarkSteel);
                foot.position.set(rx, L.slabH + 0.012, pz);
                animGroup.add(foot);
            }
        }

        const bx = 0.78, bz = -0.78;
        const beaconPost = makeStrutBetween('beacon_post', [bx, L.slabH - 0.01, bz], [bx, L.slabH + 0.68, bz], 0.026, matDarkSteel, { embed: 0.01, parent: animGroup });
        markNamedPart(beaconPost);
        const beaconCap = makeMesh('beacon_collar', makeLatheProfile([[0, 0], [0.056, 0], [0.056, 0.042], [0, 0.042]], 16), matDarkSteel);
        beaconCap.position.set(bx, L.slabH + 0.66, bz);
        const beaconCore = markNamedPart(makeMesh('beacon_emissive_core', makeLatheProfile([[0, 0], [0.032, 0], [0.032, 0.075], [0, 0.088]], 14), matBeacon, false));
        beaconCore.position.set(bx, L.slabH + 0.70, bz);
        const beaconGlobe = markNamedPart(makeMesh('beacon_glass_dome', makeLatheProfile([[0, 0], [0.048, 0], [0.048, 0.082], [0.034, 0.112], [0, 0.118]], 16), matGlass, false));
        beaconGlobe.position.set(bx, L.slabH + 0.70, bz);
        animGroup.add(beaconCap, beaconCore, beaconGlobe);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.04, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, 0.135, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([slabFront, slabRear, slabLeft, slabRight, coamingRing], { name: 'col_bunker_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lidDome, wheelRim], { name: 'col_hatch_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}