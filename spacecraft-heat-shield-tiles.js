// Asset: spacecraft_heat_shield_tiles | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Thermal Protection System (TPS) curved hexagonal ceramic heat shield tile array on a precision aerospace service cradle
// Rig: rotary_mechanism (rotor_pivot rear coolant impeller + gear_pivot tilt drive + optional tile_hatch_pivot inspection tile)

export const meta = {
    id: 'spacecraft_heat_shield_tiles',
    name: 'Spacecraft Heat Shield Tiles',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'inspection_hatch'],
    sceneTags: ['spacecraft', 'heat_shield', 'tps', 'tiles', 'aerospace', 'orbital', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_carbon', options: ['orbital_carbon', 'shuttle_ceramic', 'mars_ablative'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileCols: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSensorGantry: { type: 'boolean', group: 'structure', default: true },
        hasInspectionTile: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Carbon TPS Array',
            values: { colorway: 'orbital_carbon', accentColor: '', tileCols: 3, hasSensorGantry: true, hasInspectionTile: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Shuttle Segment',
            values: { colorway: 'shuttle_ceramic', accentColor: '', tileCols: 2, hasSensorGantry: false, hasInspectionTile: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Mars Ablative Array',
            values: { colorway: 'mars_ablative', accentColor: '', tileCols: 4, hasSensorGantry: true, hasInspectionTile: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Reentry Thermal Diagnostic',
            values: { colorway: 'orbital_carbon', accentColor: '#FF6B2B', tileCols: 3, hasSensorGantry: true, hasInspectionTile: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Hatch Ceramic Array',
            values: { colorway: 'shuttle_ceramic', accentColor: '#00E5FF', tileCols: 4, hasSensorGantry: false, hasInspectionTile: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'orbital_reentry_capsule',
        'cryogenic_fuel_manifold',
        'space_station_airlock_hatch',
        'aerospace_thermal_test_rig'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_carbon', 'shuttle_ceramic', 'mars_ablative'], 'orbital_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileCols = clampInt(options.tileCols, 2, 4, 3);
    const hasSensorGantry = options.hasSensorGantry !== undefined ? Boolean(options.hasSensorGantry) : true;
    const hasInspectionTile = options.hasInspectionTile !== undefined ? Boolean(options.hasInspectionTile) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tileCols, hasSensorGantry, hasInspectionTile, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_carbon: {
            tileA: '#252A32',
            tileB: '#333B47',
            bulkhead: '#464F5C',
            hardware: '#B8C4D0',
            foil: '#D4A24C',
            base: '#20252D',
            sip: '#5C4D42',
            glow: '#FF6B2B'
        },
        shuttle_ceramic: {
            tileA: '#20242B',
            tileB: '#3A424E',
            bulkhead: '#CFD8E3',
            hardware: '#8C9AA8',
            foil: '#C99B42',
            base: '#272C35',
            sip: '#6E5A49',
            glow: '#00E5FF'
        },
        mars_ablative: {
            tileA: '#3A2E2B',
            tileB: '#513E37',
            bulkhead: '#4D5560',
            hardware: '#C2CCD6',
            foil: '#D67F3C',
            base: '#242122',
            sip: '#63493B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileRows = 3;
    const rTile = 0.165 * S;
    const tileGap = 0.014 * S;
    const hexDx = 1.5 * rTile + tileGap * 0.866;
    const hexDy = Math.sqrt(3) * rTile + tileGap;
    const arraySpanX = (tileCols - 1) * hexDx + 2 * rTile;
    const arraySpanY = (tileRows - 0.5) * hexDy + Math.sqrt(3) * rTile;
    const panelW = arraySpanX + 0.28 * S;
    const panelH = arraySpanY + 0.34 * S;

    const L = strictLayout({
        S,
        tileCols,
        tileRows,
        rTile,
        tileGap,
        hexDx,
        hexDy,
        tileD: 0.068 * S,
        panelW,
        panelH,
        panelD: 0.14 * S,
        panelCenterY: 0.96 * S,
        panelTiltX: -0.24,
        baseW: Math.max(1.24 * S, panelW + 0.24 * S),
        baseH: 0.16 * S,
        baseD: 0.98 * S,
        cradleX: panelW * 0.43,
        axleY: 0.72 * S,
        rGear: 0.20 * S,
        rRotor: 0.24 * S,
        rFlange: 0.11 * S
    });

    const matBase = makeMat('mat_tps_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matTileA = makeMat('mat_tps_tile_primary', 'primary_surface', {
        color: pal.tileA, roughness: 0.84, metalness: 0.05, microKind: 'carbon_weave',
        weathering: roleProfile.weatheringPreset
    });
    const matTileB = makeMat('mat_tps_tile_scorched', 'primary_surface', {
        color: pal.tileB, roughness: 0.78, metalness: 0.08, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSip = makeMat('mat_tps_sip_pad', 'cloth_accent', {
        color: pal.sip, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBulkhead = makeMat('mat_tps_bulkhead', 'secondary_trim', {
        color: pal.bulkhead, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_tps_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_tps_gear', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tps_rotor', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matFoil = makeMat('mat_tps_mli_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_tps_thermal_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_carbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tps_base) matByName.mat_tps_base.color.set(p.base);
        if (matByName.mat_tps_tile_primary) matByName.mat_tps_tile_primary.color.set(p.tileA);
        if (matByName.mat_tps_tile_scorched) matByName.mat_tps_tile_scorched.color.set(p.tileB);
        if (matByName.mat_tps_sip_pad) matByName.mat_tps_sip_pad.color.set(p.sip);
        if (matByName.mat_tps_bulkhead) matByName.mat_tps_bulkhead.color.set(p.bulkhead);
        if (matByName.mat_tps_hardware) matByName.mat_tps_hardware.color.set(p.hardware);
        if (matByName.mat_tps_gear) matByName.mat_tps_gear.color.set(p.hardware);
        if (matByName.mat_tps_rotor) matByName.mat_tps_rotor.color.set(p.hardware);
        if (matByName.mat_tps_mli_foil) matByName.mat_tps_mli_foil.color.set(p.foil);
        if (matByName.mat_tps_thermal_led) {
            matByName.mat_tps_thermal_led.color.set(g);
            setDayEmissive(matByName.mat_tps_thermal_led, g, 0.28);
            setNightEmissive(matByName.mat_tps_thermal_led, g, 1.55);
        }
    });

    // 1. Floor Plinth, Isolation Feet, Bolts & Pipe Ports
    const baseSlab = markNamedPart(makeMesh(
        'tps_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5 + 0.025 * S, 0);
    animGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`tps_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBulkhead);
            foot.position.set(sx * (L.baseW * 0.42), 0.025 * S, sz * (L.baseD * 0.38));
            animGroup.add(foot);

            const bolt = makeMesh(`tps_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.02 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // Service Cradle Uprights & Diagonal Braces
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.78 * S, 0.24 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const upright = markNamedPart(makeMesh(`tps_cradle_upright_${tag}`, uprightGeo, matBulkhead));
        upright.position.set(sx * L.cradleX, L.baseH + 0.38 * S, -0.04 * S);
        animGroup.add(upright);

        makeStrutBetween(
            `tps_cradle_brace_fwd_${tag}`,
            [sx * L.cradleX, L.baseH + 0.02 * S, 0.34 * S],
            [sx * L.cradleX, L.baseH + 0.56 * S, 0.04 * S],
            [0.036 * S, 0.032 * S],
            matBulkhead,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `tps_cradle_brace_aft_${tag}`,
            [sx * L.cradleX, L.baseH + 0.02 * S, -0.38 * S],
            [sx * L.cradleX, L.baseH + 0.62 * S, -0.10 * S],
            [0.036 * S, 0.032 * S],
            matBulkhead,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    uprightGeo.dispose();

    const crossBeam = makeMesh('tps_cradle_crossbar', makeRoundedBox(L.cradleX * 2.0 + 0.08 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matBulkhead);
    crossBeam.position.set(0, L.baseH + 0.22 * S, -0.06 * S);
    animGroup.add(crossBeam);

    // Flanged Coolant Manifold Ports (Left / Right)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.02 * S], [L.rFlange, 0.02 * S],
        [L.rFlange, 0.055 * S], [0.08 * S, 0.055 * S], [0.08 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`tps_coolant_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matHardware));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.cradleX + 0.04 * S), L.baseH + 0.22 * S, -0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Side Tilt-Drive Bevel Gear (gear_pivot on +X cradle outer face, radial_x AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.cradleX + 0.115 * S, L.axleY, -0.04 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.065 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('tps_tilt_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.072 * S, -0.055 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]], 10);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('tps_tilt_gear_hub', gearHubGeo, matBulkhead));
    gearHubGeo.dispose();

    // Opposite Trunnion Cap on -X cradle
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.075 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const trunnionCap = makeMesh('tps_trunnion_cap_r', trunnionCapGeo, matHardware);
    trunnionCap.rotation.z = Math.PI * 0.5;
    trunnionCap.position.set(-(L.cradleX + 0.06 * S), L.axleY, -0.04 * S);
    animGroup.add(trunnionCap);
    trunnionCapGeo.dispose();

    // 2. Tilted Spacecraft Heat Shield Bulkhead Assembly
    const panelGroup = makeGroup('tps_panel_assembly');
    panelGroup.position.set(0, L.panelCenterY, 0.02 * S);
    panelGroup.rotation.x = L.panelTiltX;
    animGroup.add(panelGroup);

    const bulkhead = markNamedPart(makeMesh(
        'tps_hull_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.036 * S, 2, 2.5)),
        matBulkhead
    ));
    panelGroup.add(bulkhead);

    // Strain Isolation Pad (SIP) Felt Backing Mat proud of bulkhead front face (+0.07*S)
    const sipPad = markNamedPart(makeMesh(
        'tps_sip_felt_mat',
        makeRoundedBox(L.panelW - 0.14 * S, L.panelH - 0.20 * S, 0.024 * S, 0.010 * S, 1, 2.5),
        matSip
    ));
    sipPad.position.set(0, 0.03 * S, L.panelD * 0.5 + 0.008 * S);
    panelGroup.add(sipPad);

    // Front Lower Titanium Apron + Stencil Spec Plate Decal
    const matStencil = makeCanvasDecal('mat_tps_spec_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(10, 10, 18, h - 20);
        ctx2d.fillRect(w - 28, 10, 18, h - 20);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(36, 12, w - 72, h - 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TPS-HRSI // 1650C', w * 0.5, h * 0.42, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('ORBITAL SHIELD LOT-042', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.15 });
    mountSurfaceDecal('tps_spec_plate_decal', bulkhead, matStencil, [Math.min(0.62 * S, L.panelW * 0.56), 0.11 * S], {
        face: '+z',
        offsetUV: [0, -(L.panelH * 0.5 - 0.075 * S)],
        surfaceOffset: 0.005 * S,
        parent: panelGroup
    });

    // 3. Interlocking Hexagonal Ceramic Heat Shield Tiles
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const ang = (k * Math.PI) / 3;
        hexPts.push([Math.cos(ang) * L.rTile, Math.sin(ang) * L.rTile]);
    }
    const hexTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.tileD, 0.014 * S, {
        axis: 'z',
        bevelSegments: 2,
        cornerRadius: 0.012 * S
    }));
    const pinGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.010 * S, 0.020 * S], [0, 0.020 * S]], 8);
    pinGeo.rotateX(Math.PI * 0.5);

    const tileZCenter = L.panelD * 0.5 + 0.020 * S + L.tileD * 0.5 - 0.010 * S;
    const inspectCol = Math.floor(L.tileCols * 0.5);
    const inspectRow = 1;
    const startX = -((L.tileCols - 1) * L.hexDx) * 0.5;
    const startY = -((L.tileRows - 1) * L.hexDy) * 0.5 + 0.01 * S;

    for (let c = 0; c < L.tileCols; c++) {
        for (let r = 0; r < L.tileRows; r++) {
            const tx = startX + c * L.hexDx;
            const ty = startY + r * L.hexDy + ((c % 2 === 1) ? L.hexDy * 0.42 : -L.hexDy * 0.14);
            const isInspect = hasInspectionTile && c === inspectCol && r === inspectRow;
            const tileMat = ((c + r) % 2 === 0) ? matTileA : matTileB;

            if (isInspect) {
                // Recessed Gold MLI Thermal Blanket & Standoffs inside openable inspection bay
                const mliPts = hexPts.map(([px, py]) => [px * 0.86, py * 0.86]);
                const mliGeo = makeBeveledExtrude(mliPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
                const mliPlate = markNamedPart(makeMesh('tps_inspection_mli_foil', mliGeo, matFoil));
                mliPlate.position.set(tx, ty, L.panelD * 0.5 + 0.026 * S);
                panelGroup.add(mliPlate);
                mliGeo.dispose();

                for (let k = 0; k < 3; k++) {
                    const ang = (k * Math.PI * 2) / 3 + Math.PI / 6;
                    const standoff = makeMesh(`tps_inspection_standoff_${k + 1}`, pinGeo, matHardware);
                    standoff.position.set(tx + Math.cos(ang) * L.rTile * 0.48, ty + Math.sin(ang) * L.rTile * 0.48, L.panelD * 0.5 + 0.032 * S);
                    panelGroup.add(standoff);
                }

                // Articulated Inspection Tile Pivot (hinged at top edge of hex; preview open angle in offset group)
                const hingeY = ty + Math.sqrt(3) * 0.5 * L.rTile;
                const tileHatchPivot = markNamedPart(mountPivotAtLocal('tile_hatch_pivot', panelGroup, [tx, hingeY, tileZCenter - L.tileD * 0.35], {
                    role: 'inspection_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
                }));
                const tileHatchOffset = makeOffsetGroup(tileHatchPivot, 'tile_hatch_offset', { rot: [-0.46, 0, 0] });
                const hatchMesh = markNamedPart(makeMesh('tps_inspection_tile', hexTileGeo, matTileB));
                hatchMesh.position.set(0, -Math.sqrt(3) * 0.5 * L.rTile, L.tileD * 0.35);
                tileHatchOffset.add(hatchMesh);
            } else {
                const tileMesh = makeMesh(`tps_hex_tile_${c}_${r}`, hexTileGeo, tileMat);
                tileMesh.position.set(tx, ty, tileZCenter);
                panelGroup.add(tileMesh);

                if ((c + r) % 2 === 1) {
                    const retainer = makeMesh(`tps_tile_retainer_${c}_${r}`, pinGeo, matHardware);
                    retainer.position.set(tx, ty, tileZCenter + L.tileD * 0.5 - 0.004 * S);
                    panelGroup.add(retainer);
                }
            }
        }
    }
    hexTileGeo.dispose();
    pinGeo.dispose();

    // 4 Corner Titanium Thermal Clamps & Localized Thermal Seam LEDs
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.06 * S, 0.014 * S, 1, 2.5));
    const ledGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cl = makeMesh(`tps_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clampGeo, matHardware);
            cl.position.set(sx * (L.panelW * 0.5 - 0.045 * S), sy * (L.panelH * 0.5 - 0.045 * S), L.panelD * 0.5 + 0.012 * S);
            panelGroup.add(cl);
        }
        const led = makeMesh(`tps_thermal_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * (L.panelW * 0.5 - 0.055 * S), 0.0, L.panelD * 0.5 + 0.010 * S);
        panelGroup.add(led);
    }
    clampGeo.dispose();
    ledGeo.dispose();

    // Top Lifting Lugs
    const lugGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 14);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`tps_lifting_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matHardware);
        lug.position.set(sx * (L.panelW * 0.32), L.panelH * 0.5 + 0.025 * S, 0);
        panelGroup.add(lug);
    }
    lugGeo.dispose();

    // 4. Detailed Rear Bulkhead (Back-3/4 View): Structural Ribs, Rotary Coolant Impeller, Telemetry Box + Circular Gauge
    const ribGeo = makeRoundedBox(0.055 * S, L.panelH - 0.16 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`tps_rear_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBulkhead);
        rib.position.set(sx * (L.panelW * 0.34), 0, -(L.panelD * 0.5 + 0.022 * S));
        panelGroup.add(rib);
    }
    ribGeo.dispose();

    // Circular Impeller Shroud on Rear Center
    const shroudGeo = new THREE.TorusGeometry(L.rRotor + 0.025 * S, 0.032 * S, 10, 20);
    const shroud = markNamedPart(makeMesh('tps_rear_impeller_shroud', shroudGeo, matBulkhead));
    shroud.position.set(0, 0.06 * S, -(L.panelD * 0.5 + 0.055 * S));
    panelGroup.add(shroud);
    shroudGeo.dispose();

    // Concentric Rotary Rear Coolant Impeller (rotor_pivot, Z-axis, radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', panelGroup, [0, 0.06 * S, -(L.panelD * 0.5 + 0.055 * S)], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.045 * S], [0.065 * S, -0.045 * S], [0.065 * S, 0.045 * S], [0, 0.045 * S]], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('tps_rotor_hub', rotorHubGeo, matBulkhead)));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.052 * S, L.rRotor * 0.84, 0.018 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b * Math.PI * 2) / 6;
        const blade = makeMesh(`tps_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * L.rRotor * 0.46, Math.sin(ang) * L.rRotor * 0.46, 0);
        blade.rotation.z = ang - Math.PI * 0.5;
        blade.rotation.y = 0.28;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Rear Lower Telemetry Junction Box + Circular Thermal Gauge
    const teleBox = markNamedPart(makeMesh(
        'tps_rear_telemetry_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.10 * S, 0.02 * S, 2, 2.5)),
        matBulkhead
    ));
    teleBox.position.set(0, -(L.panelH * 0.5 - 0.18 * S), -(L.panelD * 0.5 + 0.042 * S));
    panelGroup.add(teleBox);

    const dialPodGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.026 * S], [0.072 * S, 0.032 * S], [0, 0.032 * S]], 16);
    dialPodGeo.rotateX(-Math.PI * 0.5);
    const dialPod = makeMesh('tps_rear_gauge_bezel', dialPodGeo, matHardware);
    dialPod.position.set(-0.11 * S, -(L.panelH * 0.5 - 0.18 * S), -(L.panelD * 0.5 + 0.088 * S));
    panelGroup.add(dialPod);
    dialPodGeo.dispose();

    const matGauge = makeCanvasDecal('mat_tps_thermal_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('1650C', w * 0.5, h * 0.78, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30
    });
    mountSurfaceDecal('tps_rear_gauge_face', dialPod, matGauge, [0.125 * S, 0.125 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: panelGroup
    });

    // 5. Optional Asymmetric Top-Right Infrared Pyrometer Sensor Gantry (hasSensorGantry)
    if (hasSensorGantry) {
        const gantryX = L.panelW * 0.5 + 0.055 * S;
        const mast = markNamedPart(makeMesh(
            'tps_sensor_mast',
            makeRoundedBox(0.065 * S, 0.52 * S, 0.065 * S, 0.012 * S, 1, 2.5),
            matBulkhead
        ));
        mast.position.set(gantryX, L.panelH * 0.34, 0.02 * S);
        panelGroup.add(mast);

        makeStrutBetween(
            'tps_sensor_bracket',
            [L.panelW * 0.46, L.panelH * 0.24, 0.0],
            [gantryX, L.panelH * 0.24, 0.02 * S],
            0.024 * S,
            matHardware,
            { embed: 0.02 * S, radialSeg: 8, parent: panelGroup }
        );

        const pyrometer = markNamedPart(makeMesh(
            'tps_ir_pyrometer',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.16 * S, 0.018 * S, 2, 2.5)),
            matHardware
        ));
        pyrometer.position.set(gantryX - 0.03 * S, L.panelH * 0.5 + 0.10 * S, 0.12 * S);
        pyrometer.rotation.y = -0.35;
        pyrometer.rotation.x = 0.22;
        panelGroup.add(pyrometer);

        const beaconDome = makeMesh('tps_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        beaconDome.position.set(gantryX, L.panelH * 0.5 + 0.18 * S, 0.02 * S);
        panelGroup.add(beaconDome);
    }

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.cradleX + 0.20 * S), L.baseH + 0.22 * S, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cradleX + 0.20 * S, L.baseH + 0.22 * S, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('mount_top', panelGroup, [0, L.panelH * 0.5 + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_tps_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bulkhead, { name: 'col_tps_panel', type: 'box', parentNode: panelGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}