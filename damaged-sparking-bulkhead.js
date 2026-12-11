// Asset: damaged_sparking_bulkhead | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked sci-fi/industrial bulkhead with recessed conduit bay, hinged warped hatch, snapped cables & live sparks
// Rig: hinge_mechanism (door_l_pivot + core_pivot) | Align: locked | Snap: [-1,0,0] / [+1,0,0]

export const meta = {
    id: 'damaged_sparking_bulkhead',
    name: 'Damaged Sparking Bulkhead',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'hazard_sparks', 'tiling_wall'],
    sceneTags: ['scifi', 'industrial', 'bulkhead', 'damaged', 'sparking', 'modular', 'hazard', 'corridor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hull_slate', options: ['hull_slate', 'hazard_rust', 'lab_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasActiveSparks: { type: 'boolean', group: 'structure', default: true },
        hasUpperPipes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Breached Hull Bulkhead', values: { colorway: 'hull_slate', accentColor: '', wallHeight: 3.0, hasActiveSparks: true, hasUpperPipes: true, openAmount: 0.4, nightMode: false } },
        compact_min: { label: 'Low Sealed Bulkhead', values: { colorway: 'hull_slate', accentColor: '', wallHeight: 2.6, hasActiveSparks: false, hasUpperPipes: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Blown-Out Sector', values: { colorway: 'hazard_rust', accentColor: '', wallHeight: 3.4, hasActiveSparks: true, hasUpperPipes: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Blackout Arc Fault', values: { colorway: 'hull_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasActiveSparks: true, hasUpperPipes: false, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom Conduit Wall', values: { colorway: 'lab_white', accentColor: '#FF9E2C', wallHeight: 3.2, hasActiveSparks: false, hasUpperPipes: true, openAmount: 0.3, nightMode: false } }
    },
    relatedAssets: ['reinforced_airlock_bulkhead', 'broken_corridor_floor_grate', 'emergency_power_junction_box', 'leaking_coolant_pipe_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hull_slate', 'hazard_rust', 'lab_white'], 'hull_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasActiveSparks = options.hasActiveSparks !== undefined ? Boolean(options.hasActiveSparks) : true;
    const hasUpperPipes = options.hasUpperPipes !== undefined ? Boolean(options.hasUpperPipes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasActiveSparks, hasUpperPipes, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hull_slate: { armor: '#5A6573', trim: '#3D4550', char: '#252930', steel: '#8B97A6', copper: '#C97B3A', cableA: '#C93B4B', cableB: '#2F6FD6', spark: '#00E5FF', beacon: '#FF5A2C', hazard: '#E5A823' },
        hazard_rust: { armor: '#6E5B50', trim: '#4A3C35', char: '#26201E', steel: '#7D828A', copper: '#D48A42', cableA: '#D97724', cableB: '#3A6B7C', spark: '#FF9E2C', beacon: '#FF3B3B', hazard: '#E8B327' },
        lab_white: { armor: '#C8D1DA', trim: '#7D8894', char: '#2E343D', steel: '#9AA6B4', copper: '#C77E3C', cableA: '#2F6FD6', cableB: '#3B8C5A', spark: '#00E5FF', beacon: '#FF9E2C', hazard: '#E5A823' }
    };
    const pal = PALETTES[colorway] || PALETTES.hull_slate;
    const sparkHex = resolveHex(accentColor, pal.spark);
    const sm = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.24,
        bayW: 1.04,
        bayBotY: 0.78,
        bayTopY: 2.02,
        bayH: 1.24,
        bayCenterY: 1.40,
        sidePierW: 0.48,
        rPipe: 0.048,
        rCable: 0.022,
        rValve: 0.088
    });

    const matArmor = makeMat('mat_bulkhead_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.72, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bulkhead_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.62,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matChar = makeMat('mat_bulkhead_char', 'stone_mineral', {
        color: pal.char, roughness: 0.90, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_bulkhead_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, aoYRange: [0, L.wallH]
    });
    const matCopper = makeMat('mat_bulkhead_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCableA = makeMat('mat_bulkhead_cable_a', 'cloth_accent', {
        color: pal.cableA, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matCableB = makeMat('mat_bulkhead_cable_b', 'cloth_accent', {
        color: pal.cableB, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.55, depthWrite: false
    });
    const matSpark = makeMat('mat_spark_arc', 'emissive_core', {
        color: sparkHex, roughness: 0.10, metalness: 0.04,
        emissive: sparkHex, emissiveIntensity: nightMode ? 2.1 : 0.85,
        dayEmissive: sparkHex, dayEmissiveIntensity: 0.85,
        nightEmissive: sparkHex, nightEmissiveIntensity: 2.1, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.04,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
    });

    registerMaterialEffect(matSpark, { pulseHz: 6.5, pulseAmpRange: [0.45, 1.85] });
    registerMaterialEffect(matBeacon, { pulseHz: 1.8, pulseAmpRange: [0.35, 1.65] });

    const decalHatchMat = makeCanvasDecal('decal_hatch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(16, 18, w - 32, 34);
        ctx.fillStyle = '#1B1F26';
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 18);
            ctx.lineTo(i * 44 + 22, 18);
            ctx.lineTo(i * 44 + 6, 52);
            ctx.lineTo(i * 44 - 16, 52);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(22, 26, 32, 0.86)';
        ctx.fillRect(16, 62, w - 32, h - 80);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 64, w - 36, h - 84);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HV-04 BREACH', w * 0.5, 126, w - 56);
        ctx.fillStyle = '#E6EDF3';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ISOLATE CONDUIT', w * 0.5, 174, w - 56);
        ctx.fillStyle = 'rgba(18, 18, 22, 0.55)';
        ctx.beginPath();
        ctx.arc(w * 0.82, h * 0.78, 44, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.05 });

    const decalHazardMat = makeCanvasDecal('decal_sill_hazard', (ctx, w, h) => {
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2128';
        for (let i = -2; i < 16; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 42, 0);
            ctx.lineTo(i * 42 + 20, 0);
            ctx.lineTo(i * 42 - 12, h);
            ctx.lineTo(i * 42 - 32, h);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 96, roughness: 0.72, metalness: 0.04 });

    const decalDiagMat = makeCanvasDecal('decal_pier_diag', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B5868';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FF5A2C';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FAULT', w * 0.5, 68, w - 32);
        ctx.fillStyle = sparkHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('440V ARC', w * 0.5, 118, w - 32);
        ctx.fillStyle = '#2B3642';
        ctx.fillRect(28, 146, w - 56, 26);
        ctx.fillStyle = '#FF5A2C';
        ctx.fillRect(28, 146, (w - 56) * 0.78, 26);
        ctx.fillStyle = '#9FB0C2';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SEC B-12', w * 0.5, 214, w - 32);
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.1,
        emissive: '#FF5A2C', emissiveIntensity: nightMode ? 0.55 : 0.18,
        dayEmissive: '#FF5A2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF5A2C', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hull_slate;
        const sHex = rHex(applied.accentColor, p.spark);
        if (matByName.mat_bulkhead_armor) matByName.mat_bulkhead_armor.color.set(p.armor);
        if (matByName.mat_bulkhead_trim) matByName.mat_bulkhead_trim.color.set(p.trim);
        if (matByName.mat_bulkhead_char) matByName.mat_bulkhead_char.color.set(p.char);
        if (matByName.mat_bulkhead_steel) matByName.mat_bulkhead_steel.color.set(p.steel);
        if (matByName.mat_bulkhead_cable_a) matByName.mat_bulkhead_cable_a.color.set(p.cableA);
        if (matByName.mat_bulkhead_cable_b) matByName.mat_bulkhead_cable_b.color.set(p.cableB);
        if (matByName.mat_spark_arc) {
            matByName.mat_spark_arc.color.set(sHex);
            setDayEmissive(matByName.mat_spark_arc, sHex, 0.85);
            setNightEmissive(matByName.mat_spark_arc, sHex, 2.1);
        }
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_glow, p.beacon, 0.35);
            setNightEmissive(matByName.mat_beacon_glow, p.beacon, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Bulkhead Structure (Flat X Mating Faces) ----
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const midZoneH = L.wallH - L.corniceH - L.dadoH;
    const pierGeo = makeRoundedBox(L.sidePierW, midZoneH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const wallPierL = markNamedPart(makeMesh('wall_pier_l', pierGeo, matArmor));
    wallPierL.position.set(-(L.wallW * 0.5 - L.sidePierW * 0.5), L.dadoH + midZoneH * 0.5, 0);
    const wallPierR = markNamedPart(makeMesh('wall_pier_r', pierGeo, matArmor));
    wallPierR.position.set(L.wallW * 0.5 - L.sidePierW * 0.5, L.dadoH + midZoneH * 0.5, 0);
    animGroup.add(wallPierL, wallPierR);
    pierGeo.dispose();

    const sillH = L.bayBotY - L.dadoH;
    const wallSill = markNamedPart(makeMesh(
        'wall_sill',
        makeRoundedBox(L.bayW, sillH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matArmor
    ));
    wallSill.position.set(0, L.dadoH + sillH * 0.5, 0);
    animGroup.add(wallSill);

    const headerH = L.wallH - L.corniceH - L.bayTopY;
    const wallHeader = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.bayW, headerH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matArmor
    ));
    wallHeader.position.set(0, L.bayTopY + headerH * 0.5, 0);
    animGroup.add(wallHeader);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // Front vertical armored pilasters & chamfered bay collar (inset strictly inside |x| <= 0.992m)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, midZoneH - 0.04, 0.048, 0.010, 1, sm));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`front_armor_rib_${tag}`, ribGeo, matTrim);
        rib.position.set(sgn * 0.89, L.dadoH + midZoneH * 0.5, L.wallD * 0.5 + 0.014);
        animGroup.add(rib);

        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.04, 0], [0.04, 0], [0.028, 0.16], [-0.028, 0.16]],
            0.056, 0.008, { axis: 'z', cornerRadius: 0.008 }
        ));
        const gusset = makeMesh(`dado_gusset_${tag}`, gussetGeo, matSteel);
        gusset.position.set(sgn * 0.68, L.dadoH - 0.01, L.wallD * 0.5 + 0.012);
        animGroup.add(gusset);
        gussetGeo.dispose();
    }
    ribGeo.dispose();

    // ---- 2. Recessed Internal Conduit Bay & Damaged Electrical Guts ----
    const bayRecess = markNamedPart(makeMesh(
        'bay_recess_liner',
        makeRecessedPanel(L.bayW, L.bayH, L.wallD - 0.02, 0.055, 0.24, 0.010),
        matChar
    ));
    bayRecess.position.set(0, L.bayCenterY, 0);
    bayRecess.userData.aoOccluder = false;
    animGroup.add(bayRecess);

    const frameVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.bayH + 0.08, 0.044, 0.008, 1, sm));
    const frameHorzGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.06, 0.064, 0.044, 0.008, 1, sm));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fv = makeMesh(`bay_frame_${tag}`, frameVertGeo, matSteel);
        fv.position.set(sgn * (L.bayW * 0.5 + 0.018), L.bayCenterY, L.wallD * 0.5 + 0.012);
        animGroup.add(fv);
    }
    for (const [tag, fy] of [['top', L.bayTopY + 0.018], ['bot', L.bayBotY - 0.018]]) {
        const fh = makeMesh(`bay_frame_${tag}`, frameHorzGeo, matSteel);
        fh.position.set(0, fy, L.wallD * 0.5 + 0.012);
        animGroup.add(fh);
    }
    frameVertGeo.dispose();
    frameHorzGeo.dispose();

    // Internal junction box, copper busbars & blown fuses inside recessed cavity
    const junctionBox = markNamedPart(makeMesh(
        'bay_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.42, 0.14, 0.012, 1, sm)),
        matTrim
    ));
    junctionBox.position.set(-0.22, L.bayCenterY + 0.16, -0.02);
    animGroup.add(junctionBox);

    const busbarGeo = makeRoundedBox(0.54, 0.042, 0.036, 0.006, 1, sm);
    for (const [idx, by] of [[1, L.bayCenterY + 0.34], [2, L.bayCenterY - 0.34]]) {
        const bar = makeMesh(`bay_busbar_${idx}`, busbarGeo, matCopper);
        bar.position.set(0.12, by, -0.04);
        animGroup.add(bar);
    }
    busbarGeo.dispose();

    const fuseGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.14, 8);
    for (let i = 0; i < 3; i++) {
        const fuse = makeMesh(`bay_fuse_${i + 1}`, fuseGeo, i === 1 ? matCopper : matSteel);
        fuse.position.set(0.16 + i * 0.09, L.bayCenterY + 0.18, -0.03);
        if (i === 1) fuse.rotation.z = 0.28;
        animGroup.add(fuse);
    }
    fuseGeo.dispose();

    // Snapped dangling power conduits with exposed copper wire tips
    const cableDefs = [
        { name: 'cable_snapped_1', mat: matCableA, pts: [[-0.36, L.bayTopY - 0.06, -0.02], [-0.30, L.bayCenterY + 0.24, 0.06], [-0.14, L.bayCenterY + 0.06, 0.13], [-0.04, L.bayCenterY - 0.04, 0.18]] },
        { name: 'cable_snapped_2', mat: matCableB, pts: [[0.34, L.bayTopY - 0.06, -0.02], [0.28, L.bayCenterY + 0.18, 0.05], [0.16, L.bayCenterY + 0.04, 0.14], [0.06, L.bayCenterY - 0.02, 0.17]] },
        { name: 'cable_snapped_3', mat: matCableA, pts: [[-0.28, L.bayBotY + 0.05, -0.02], [-0.20, L.bayCenterY - 0.22, 0.07], [-0.08, L.bayCenterY - 0.14, 0.15]] },
        { name: 'cable_snapped_4', mat: matCableB, pts: [[0.24, L.bayBotY + 0.05, -0.02], [0.22, L.bayCenterY - 0.24, 0.06], [0.12, L.bayCenterY - 0.18, 0.14]] }
    ];
    const coreTipGeo = new THREE.CylinderGeometry(0.011, 0.008, 0.048, 6);
    for (let i = 0; i < cableDefs.length; i++) {
        const cd = cableDefs[i];
        const tubeGeo = makeTaperedTube(cd.pts, [L.rCable, L.rCable * 0.94, L.rCable * 0.88], 12, 7);
        const cableMesh = markNamedPart(makeMesh(cd.name, tubeGeo, cd.mat));
        animGroup.add(cableMesh);
        tubeGeo.dispose();

        const tip = cd.pts[cd.pts.length - 1];
        const coreTip = makeMesh(`cable_copper_tip_${i + 1}`, coreTipGeo, matCopper);
        coreTip.position.set(tip[0], tip[1], tip[2] + 0.012);
        coreTip.rotation.set(Math.PI * 0.42, 0, (i % 2 === 0 ? -0.35 : 0.35));
        animGroup.add(coreTip);
    }
    coreTipGeo.dispose();

    // ---- 3. Hinged Warped Armored Service Hatch (door_l_pivot) ----
    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [-L.bayW * 0.5 + 0.02, L.bayBotY, L.wallD * 0.5 + 0.02],
        { role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafW = L.bayW - 0.04;
    const leafH = L.bayH - 0.04;
    const hatchLeaf = markNamedPart(makeMesh(
        'hatch_door_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.056, 0.012, 2, sm)),
        matArmor
    ));
    hatchLeaf.position.set(leafW * 0.5, leafH * 0.5 + 0.02, 0.028);
    doorOff.add(hatchLeaf);

    const hatchRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.068, 0.028, 0.008, 1, sm));
    for (const [tag, ry] of [['top', leafH - 0.12], ['bot', 0.16]]) {
        const hr = makeMesh(`hatch_rib_${tag}`, hatchRibGeo, matTrim);
        hr.position.set(leafW * 0.5, ry, 0.058);
        doorOff.add(hr);
    }
    hatchRibGeo.dispose();

    const latchBar = makeMesh('hatch_latch_bar', makeRoundedBox(0.052, 0.24, 0.046, 0.008, 1, sm), matSteel);
    latchBar.position.set(leafW - 0.08, leafH * 0.5 + 0.02, 0.064);
    latchBar.rotation.z = 0.14;
    doorOff.add(latchBar);

    const hingeGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.14, 8);
    for (const [tag, hy] of [['top', leafH - 0.18], ['bot', 0.22]]) {
        const hg = makeMesh(`hatch_hinge_${tag}`, hingeGeo, matSteel);
        hg.position.set(0.006, hy, 0.024);
        doorOff.add(hg);
    }
    hingeGeo.dispose();

    // ---- 4. Core Energy Node & Live Electric Arc Sparks ----
    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [0.01, L.bayCenterY - 0.04, 0.16],
        { role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] } }
    ));

    if (hasActiveSparks) {
        const arcPairs = [
            [[-0.05, 0.01, 0.02], [0.06, 0.02, 0.01]],
            [[-0.09, -0.10, -0.01], [0.05, 0.01, 0.02]],
            [[0.06, 0.02, 0.01], [0.11, -0.13, -0.02]]
        ];
        for (let i = 0; i < arcPairs.length; i++) {
            const boltGeo = makeLightningBoltGeo(arcPairs[i][0], arcPairs[i][1], {
                segments: 7, jaggedness: 0.042, radius: 0.010, branches: 2, seed: 31 + i * 17
            });
            const bolt = markNamedPart(makeMesh(`spark_arc_${i + 1}`, boltGeo, matSpark, false));
            bolt.userData.allowFloat = true;
            corePivot.add(bolt);
            boltGeo.dispose();
        }

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        const sparkCore = markNamedPart(makeMesh('spark_core_node', coreGeo, matSpark, false));
        sparkCore.userData.allowFloat = true;
        corePivot.add(sparkCore);
        coreGeo.dispose();

        const fleckGeo = makeFaceted(new THREE.OctahedronGeometry(0.016, 0));
        const fleckOffsets = [
            [-0.14, 0.14, 0.08], [0.15, 0.11, 0.09], [-0.18, -0.12, 0.11],
            [0.14, -0.18, 0.10], [0.02, -0.24, 0.14], [-0.08, 0.22, 0.06]
        ];
        for (let i = 0; i < fleckOffsets.length; i++) {
            const fl = makeMesh(`spark_fleck_${i + 1}`, fleckGeo, matSpark, false);
            fl.position.set(
                fleckOffsets[i][0] + (rand() - 0.5) * 0.02,
                fleckOffsets[i][1] + (rand() - 0.5) * 0.02,
                fleckOffsets[i][2]
            );
            fl.scale.set(0.7, 1.4, 0.7);
            fl.rotation.set(rand() * 2.2, rand() * 2.2, rand() * 2.2);
            fl.userData.allowFloat = true;
            corePivot.add(fl);
        }
        fleckGeo.dispose();
    }

    // ---- 5. Emergency Beacon, Top Lifting Lugs & Optional Overhead Pipes ----
    const beaconY = L.bayTopY + headerH * 0.48;
    const beaconHousing = markNamedPart(makeMesh(
        'beacon_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.11, 0.08, 0.012, 1, sm)),
        matTrim
    ));
    beaconHousing.position.set(0, beaconY, L.wallD * 0.5 + 0.032);
    animGroup.add(beaconHousing);

    const beaconCore = makeMesh('beacon_core', makeRoundedBox(0.22, 0.056, 0.044, 0.008, 1, sm), matBeacon, false);
    beaconCore.position.set(0, beaconY, L.wallD * 0.5 + 0.052);
    const beaconLens = makeMesh('beacon_lens', makeRoundedBox(0.25, 0.072, 0.058, 0.010, 1, sm), matGlass, false);
    beaconLens.position.set(0, beaconY, L.wallD * 0.5 + 0.058);
    animGroup.add(beaconCore, beaconLens);

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.06, 0], [0.06, 0], [0.04, 0.07], [-0.04, 0.07]],
        0.044, 0.006, { axis: 'z', cornerRadius: 0.006 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`cornice_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.72, L.wallH - 0.01, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    if (hasUpperPipes) {
        const pipeY1 = L.wallH - L.corniceH - 0.14;
        const pipeY2 = pipeY1 - 0.11;
        const pipeZ = L.wallD * 0.5 + 0.068;
        const mainPipeGeo = makeTaperedTube([[-0.985, pipeY1, pipeZ], [0, pipeY1, pipeZ], [0.985, pipeY1, pipeZ]], L.rPipe, 8, 8);
        const auxPipeGeo = makeTaperedTube([[-0.985, pipeY2, pipeZ - 0.01], [0, pipeY2, pipeZ - 0.01], [0.985, pipeY2, pipeZ - 0.01]], L.rPipe * 0.64, 8, 7);
        const upperPipeMain = markNamedPart(makeMesh('upper_pipe_main', mainPipeGeo, matSteel));
        const upperPipeAux = makeMesh('upper_pipe_aux', auxPipeGeo, matCopper);
        animGroup.add(upperPipeMain, upperPipeAux);
        mainPipeGeo.dispose();
        auxPipeGeo.dispose();

        const clampGeo = makeRoundedBox(0.056, 0.22, 0.12, 0.008, 1, sm);
        for (const [ci, cx] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
            const cl = makeMesh(`upper_pipe_clamp_${ci}`, clampGeo, matTrim);
            cl.position.set(cx, (pipeY1 + pipeY2) * 0.5, L.wallD * 0.5 + 0.042);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.014, 6, 12);
        const valveRim = markNamedPart(makeMesh('upper_valve_wheel', valveRimGeo, matCableA));
        valveRim.position.set(-0.56, pipeY1, pipeZ + 0.072);
        const valveStem = makeMesh('upper_valve_stem', new THREE.CylinderGeometry(0.016, 0.016, 0.072, 6), matSteel);
        valveStem.position.set(-0.56, pipeY1, pipeZ + 0.036);
        valveStem.rotation.x = Math.PI * 0.5;
        animGroup.add(valveRim, valveStem);
        valveRimGeo.dispose();
    }

    // ---- 6. Back-3/4 Industrial Reinforcement & Coolant Manifold ----
    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, midZoneH - 0.04, 0.068, 0.010, 1, sm));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rr = makeMesh(`rear_rib_${tag}`, rearRibGeo, matTrim);
        rr.position.set(sgn * 0.76, L.dadoH + midZoneH * 0.5, -(L.wallD * 0.5 + 0.026));
        animGroup.add(rr);
    }
    rearRibGeo.dispose();

    const rearManifold = markNamedPart(makeMesh(
        'rear_manifold_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.62, 0.056, 0.012, 1, sm)),
        matTrim
    ));
    rearManifold.position.set(0, L.bayCenterY, -(L.wallD * 0.5 + 0.020));
    animGroup.add(rearManifold);

    const rearPipeGeo = makeTaperedTube(
        [[-0.985, 1.02, -(L.wallD * 0.5 + 0.072)], [0, 1.02, -(L.wallD * 0.5 + 0.072)], [0.985, 1.02, -(L.wallD * 0.5 + 0.072)]],
        L.rPipe * 0.82, 8, 8
    );
    const rearPipe = makeMesh('rear_coolant_pipe', rearPipeGeo, matSteel);
    animGroup.add(rearPipe);
    rearPipeGeo.dispose();

    const rearClampGeo = makeRoundedBox(0.064, 0.14, 0.10, 0.008, 1, sm);
    for (const [ci, cx] of [[1, -0.46], [2, 0.46]]) {
        const rc = makeMesh(`rear_pipe_clamp_${ci}`, rearClampGeo, matCopper);
        rc.position.set(cx, 1.02, -(L.wallD * 0.5 + 0.048));
        animGroup.add(rc);
    }
    rearClampGeo.dispose();

    // ---- 7. Surface Decals (Unobstructed Outer Faces) ----
    mountSurfaceDecal('decal_hatch_warning', hatchLeaf, decalHatchMat, [leafW * 0.74, leafH * 0.36], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });
    mountSurfaceDecal('decal_sill_hazard', wallSill, decalHazardMat, [L.bayW * 0.90, sillH * 0.46], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_pier_diag', wallPierR, decalDiagMat, [0.24, 0.24], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.04, 0.18], conformToSurface: 'auto'
    });

    // ---- 8. Standard Modular Sockets & Physics Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.bayBotY + 0.06, 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.74, 1.56, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([dadoMesh, wallPierL, wallPierR, wallHeader, wallCornice], {
        name: 'col_bulkhead_wall', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(hatchLeaf, {
        name: 'col_bulkhead_hatch', type: 'box', parentNode: doorOff, layer: 'mechanism'
    });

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