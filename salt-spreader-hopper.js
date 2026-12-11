// Asset: salt_spreader_hopper | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Y-spinner + Z-auger gear)

export const meta = {
    id: 'salt_spreader_hopper',
    name: 'Salt Spreader Hopper',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'winter_maintenance'],
    sceneTags: ['salt_spreader', 'hopper', 'machinery', 'industrial', 'winter', 'municipal', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_yellow', options: ['municipal_yellow', 'highway_orange', 'arctic_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaneCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasTopGrate: { type: 'boolean', group: 'structure', default: true },
        hasBrineTanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Municipal Yellow Full Rig', values: { colorway: 'municipal_yellow', accentColor: '', vaneCount: 6, hasTopGrate: true, hasBrineTanks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Hopper', values: { colorway: 'highway_orange', accentColor: '', vaneCount: 4, hasTopGrate: false, hasBrineTanks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Arctic 8-Vane Unit', values: { colorway: 'arctic_blue', accentColor: '', vaneCount: 8, hasTopGrate: true, hasBrineTanks: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Snowstorm Ops', values: { colorway: 'municipal_yellow', accentColor: '#FF9E2C', vaneCount: 6, hasTopGrate: true, hasBrineTanks: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Brine Spreader', values: { colorway: 'highway_orange', accentColor: '#00E5FF', vaneCount: 5, hasTopGrate: false, hasBrineTanks: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['snow_plow_blade', 'hydraulic_power_pack', 'industrial_auger_conveyor', 'road_salt_storage_silo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_yellow', 'highway_orange', 'arctic_blue'], 'municipal_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaneCount = clampInt(options.vaneCount, 4, 8, 6);
    const hasTopGrate = options.hasTopGrate !== undefined ? Boolean(options.hasTopGrate) : true;
    const hasBrineTanks = options.hasBrineTanks !== undefined ? Boolean(options.hasBrineTanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vaneCount, hasTopGrate, hasBrineTanks, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        municipal_yellow: { hopper: '#E5A922', frame: '#343B44', steel: '#BCC8D4', brass: '#D4A24C', brine: '#6ED4F0', glow: '#FF9E2C' },
        highway_orange: { hopper: '#DF6424', frame: '#2E343D', steel: '#C2CDD8', brass: '#D8A852', brine: '#7CE0C3', glow: '#FF9E2C' },
        arctic_blue: { hopper: '#2F6FD6', frame: '#2A313B', steel: '#DCE4EC', brass: '#C8A252', brine: '#8FD3F4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const skidW = 0.13 * S;
    const skidH = 0.11 * S;
    const skidD = 1.66 * S;
    const skidSpanX = 0.92 * S;
    const padH = 0.032 * S;
    const skidY = padH + skidH * 0.5 - 0.008 * S;
    const skidTopY = skidY + skidH * 0.5;

    const hopperHalfD = 0.72 * S;
    const troughHalfW = 0.21 * S;
    const topHalfW = 0.64 * S;
    const troughBotY = skidTopY + 0.10 * S;
    const hopperTopY = troughBotY + 0.82 * S;
    const wallDx = topHalfW - troughHalfW;
    const wallDy = hopperTopY - troughBotY;
    const wallLen = Math.hypot(wallDx, wallDy);
    const wallTiltRad = Math.atan2(wallDx, wallDy);

    const L = strictLayout({
        S,
        skidW,
        skidH,
        skidD,
        skidSpanX,
        padH,
        skidY,
        skidTopY,
        hopperHalfD,
        troughHalfW,
        topHalfW,
        troughBotY,
        hopperTopY,
        wallLen,
        wallTiltRad,
        wallThick: 0.055 * S,
        rimH: 0.068 * S,
        augerY: troughBotY + 0.09 * S,
        spinnerY: 0.22 * S,
        spinnerZ: hopperHalfD + 0.34 * S,
        rSpinner: 0.22 * S,
        gearZ: -hopperHalfD - 0.32 * S,
        rGear: 0.165 * S,
        rTank: 0.145 * S,
        rBeacon: 0.064 * S
    });

    const matHopper = makeMat('mat_spreader_hopper', 'primary_surface', {
        color: pal.hopper, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.26, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_spreader_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matSpinner = makeMat('mat_spreader_spinner', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_spreader_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_spreader_hardware', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_spreader_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSalt = makeMat('mat_spreader_salt', 'stone_mineral', {
        color: '#EBF1F6', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matBrineShell = makeMat('mat_spreader_brine_glass', 'glass_clear', {
        color: '#DDEEF6', roughness: 0.14, metalness: 0.10, transparent: true, opacity: 0.46,
        side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matBrineFluid = makeMat('mat_spreader_brine_fluid', 'cloth_accent', {
        color: pal.brine, roughness: 0.16, metalness: 0.06
    });
    const matBeacon = makeMat('mat_spreader_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spreader_hopper) matByName.mat_spreader_hopper.color.set(p.hopper);
        if (matByName.mat_spreader_frame) matByName.mat_spreader_frame.color.set(p.frame);
        if (matByName.mat_spreader_spinner) matByName.mat_spreader_spinner.color.set(p.steel);
        if (matByName.mat_spreader_hardware) matByName.mat_spreader_hardware.color.set(p.steel);
        if (matByName.mat_spreader_gear) matByName.mat_spreader_gear.color.set(p.brass);
        if (matByName.mat_spreader_brine_fluid) matByName.mat_spreader_brine_fluid.color.set(p.brine);
        if (matByName.mat_spreader_beacon) {
            matByName.mat_spreader_beacon.color.set(g);
            setDayEmissive(matByName.mat_spreader_beacon, g, 0.35);
            setNightEmissive(matByName.mat_spreader_beacon, g, 1.65);
        }
    });

    // 1. Heavy Skid Base, Rubber Pads & Crossbeams
    const padGeo = makeRoundedBox(L.skidW + 0.03 * S, L.padH, 0.24 * S, 0.008 * S, 1, 2.5);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.02 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const railX = sx * (L.skidSpanX * 0.5);
        const rail = markNamedPart(makeMesh(`skid_rail_${tagX}`, railGeo, matFrame));
        rail.position.set(railX, L.skidY, 0);
        animGroup.add(rail);

        for (const sz of [-1, 1]) {
            const tagZ = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`skid_pad_${tagX}_${tagZ}`, padGeo, matRubber);
            pad.position.set(railX, L.padH * 0.5, sz * (L.skidD * 0.40));
            animGroup.add(pad);

            const bolt = makeMesh(`skid_bolt_${tagX}_${tagZ}`, boltGeo, matHardware);
            bolt.position.set(railX, L.skidTopY + 0.012 * S, sz * (L.skidD * 0.44));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    railGeo.dispose();
    boltGeo.dispose();

    const crossGeo = makeRoundedBox(L.skidSpanX - L.skidW + 0.03 * S, L.skidH - 0.022 * S, 0.11 * S, 0.016 * S, 1, 2.5);
    for (const [idx, zPos] of [-0.58 * S, 0, 0.58 * S].entries()) {
        const beam = makeMesh(`skid_crossbeam_${idx + 1}`, crossGeo, matFrame);
        beam.position.set(0, L.skidY, zPos);
        animGroup.add(beam);
    }
    crossGeo.dispose();

    // 2. Auger Trough & V-Hopper Body (Hollow interior for top-down salt view)
    const troughMesh = markNamedPart(makeMesh(
        'hopper_auger_trough',
        bakeConvexEdgeHighlight(makeRoundedBox(L.troughHalfW * 2.08, 0.16 * S, L.hopperHalfD * 2.04, 0.025 * S, 2, 2.4)),
        matFrame
    ));
    troughMesh.position.set(0, L.troughBotY + 0.04 * S, 0);
    animGroup.add(troughMesh);

    const cradlePts = [-0.46 * S, 0.46 * S];
    for (const sx of [-1, 1]) {
        for (const [ci, cz] of cradlePts.entries()) {
            makeStrutBetween(
                `hopper_cradle_strut_${sx > 0 ? 'l' : 'r'}_${ci + 1}`,
                [sx * (L.skidSpanX * 0.5), L.skidTopY - 0.01 * S, cz],
                [sx * (L.troughHalfW + 0.16 * S), L.troughBotY + 0.28 * S, cz],
                [0.034 * S, 0.03 * S],
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.wallLen + 0.04 * S, L.hopperHalfD * 2.02, 0.016 * S, 2, 2.5));
    const midWallX = (L.troughHalfW + L.topHalfW) * 0.5;
    const midWallY = (L.troughBotY + L.hopperTopY) * 0.5;
    for (const sx of [-1, 1]) {
        const wall = markNamedPart(makeMesh(`hopper_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matHopper));
        wall.position.set(sx * midWallX, midWallY, 0);
        wall.rotation.z = -sx * L.wallTiltRad;
        animGroup.add(wall);
    }
    sideWallGeo.dispose();

    const endTrapPts = [
        [-L.troughHalfW + 0.01 * S, L.troughBotY],
        [L.troughHalfW - 0.01 * S, L.troughBotY],
        [L.topHalfW - 0.02 * S, L.hopperTopY],
        [-L.topHalfW + 0.02 * S, L.hopperTopY]
    ];
    const endWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endTrapPts, L.wallThick, 0.012 * S, { axis: 'z', bevelSegments: 2 }));
    const frontWall = markNamedPart(makeMesh('hopper_wall_front', endWallGeo, matHopper));
    frontWall.position.set(0, 0, L.hopperHalfD - L.wallThick * 0.35);
    const rearWall = markNamedPart(makeMesh('hopper_wall_rear', endWallGeo, matHopper));
    rearWall.position.set(0, 0, -L.hopperHalfD + L.wallThick * 0.35);
    animGroup.add(frontWall, rearWall);
    endWallGeo.dispose();

    // Top Rolled Rim Collar (Stepped non-coplanar rails)
    const rimSideGeo = makeRoundedBox(0.075 * S, L.rimH, L.hopperHalfD * 2.12, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rim = makeMesh(`hopper_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matHopper);
        rim.position.set(sx * (L.topHalfW + 0.008 * S), L.hopperTopY + L.rimH * 0.35, 0);
        animGroup.add(rim);
    }
    rimSideGeo.dispose();

    const rimEndGeo = makeRoundedBox(L.topHalfW * 2.02 - 0.05 * S, L.rimH - 0.012 * S, 0.072 * S, 0.015 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const rimEnd = makeMesh(`hopper_rim_${sz > 0 ? 'front' : 'rear'}`, rimEndGeo, matHopper);
        rimEnd.position.set(0, L.hopperTopY + L.rimH * 0.35, sz * (L.hopperHalfD + 0.01 * S));
        animGroup.add(rimEnd);
    }
    rimEndGeo.dispose();

    // External Sloped Reinforcing Ribs along Hopper Sides
    const ribGeo = makeRoundedBox(0.052 * S, L.wallLen * 0.88, 0.062 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const [ri, rz] of [-0.46 * S, 0, 0.46 * S].entries()) {
            const rib = makeMesh(`hopper_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matHopper);
            rib.position.set(sx * (midWallX + 0.032 * S), midWallY, rz);
            rib.rotation.z = -sx * L.wallTiltRad;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Sculpted Crystalline Rock Salt Mound inside the Hopper
    const saltMainGeo = makeSmoothBlob(0.46 * S, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.08, scaleY: 0.56, scaleZ: 1.35, seed: 41 });
    const saltMound = markNamedPart(makeMesh('hopper_salt_mound', saltMainGeo, matSalt));
    saltMound.position.set(0, L.hopperTopY - 0.14 * S, 0);
    animGroup.add(saltMound);
    saltMainGeo.dispose();

    // Optional Top Protective Screen Grate (Structure Knob 1)
    if (hasTopGrate) {
        const grateY = L.hopperTopY + L.rimH * 0.82;
        const grateOuterW = L.topHalfW * 1.94;
        const grateOuterD = L.hopperHalfD * 1.92;
        const gSideGeo = makeRoundedBox(0.036 * S, 0.032 * S, grateOuterD, 0.008 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            const gs = makeMesh(`grate_frame_${sx > 0 ? 'l' : 'r'}`, gSideGeo, matHardware);
            gs.position.set(sx * (grateOuterW * 0.5 - 0.018 * S), grateY, 0);
            animGroup.add(gs);
        }
        gSideGeo.dispose();

        const gEndGeo = makeRoundedBox(grateOuterW - 0.072 * S, 0.026 * S, 0.036 * S, 0.007 * S, 1, 2.6);
        for (const sz of [-1, 1]) {
            const ge = makeMesh(`grate_frame_${sz > 0 ? 'f' : 'b'}`, gEndGeo, matHardware);
            ge.position.set(0, grateY, sz * (grateOuterD * 0.5 - 0.018 * S));
            animGroup.add(ge);
        }
        gEndGeo.dispose();

        const longBarGeo = makeRoundedBox(0.018 * S, 0.016 * S, grateOuterD - 0.05 * S, 0.004 * S, 1, 2.6);
        for (const [bi, bx] of [-0.38 * S, -0.19 * S, 0, 0.19 * S, 0.38 * S].entries()) {
            const bar = makeMesh(`grate_bar_long_${bi + 1}`, longBarGeo, matHardware);
            bar.position.set(bx, grateY - 0.004 * S, 0);
            animGroup.add(bar);
        }
        longBarGeo.dispose();

        const crossBarGeo = makeRoundedBox(grateOuterW - 0.06 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6);
        for (const [ci, cz] of [-0.42 * S, -0.14 * S, 0.14 * S, 0.42 * S].entries()) {
            const cbar = makeMesh(`grate_bar_cross_${ci + 1}`, crossBarGeo, matHardware);
            cbar.position.set(0, grateY + 0.010 * S, cz);
            animGroup.add(cbar);
        }
        crossBarGeo.dispose();
    }

    // 3. Front Discharge Chute & Rotary Broadcast Spinner (+Z Hero Face)
    const chuteHousing = markNamedPart(makeMesh(
        'discharge_chute_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.34 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    chuteHousing.position.set(0, L.troughBotY + 0.06 * S, L.hopperHalfD + 0.16 * S);
    animGroup.add(chuteHousing);

    const chuteHood = makeMesh(
        'discharge_chute_hood',
        makeRoundedBox(0.42 * S, 0.055 * S, 0.42 * S, 0.014 * S, 2, 2.5),
        matHopper
    );
    chuteHood.position.set(0, L.troughBotY + 0.24 * S, L.hopperHalfD + 0.22 * S);
    animGroup.add(chuteHood);

    const deflGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.34 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const defl = makeMesh(`spinner_deflector_${sx > 0 ? 'l' : 'r'}`, deflGeo, matRubber);
        defl.position.set(sx * (L.rSpinner + 0.065 * S), L.spinnerY + 0.04 * S, L.spinnerZ - 0.04 * S);
        defl.rotation.y = sx * 0.18;
        animGroup.add(defl);
    }
    deflGeo.dispose();

    const shaftGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const spinnerShaft = makeMesh('spinner_drive_shaft', shaftGeo, matHardware);
    spinnerShaft.position.set(0, L.spinnerY, L.spinnerZ);
    animGroup.add(spinnerShaft);
    shaftGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.spinnerY, L.spinnerZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const discGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rSpinner * 0.85, -0.018 * S],
        [L.rSpinner, -0.006 * S],
        [L.rSpinner, 0.012 * S],
        [L.rSpinner * 0.92, 0.018 * S],
        [0, 0.018 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('spinner_disc', discGeo, matSpinner)));
    discGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.032 * S], [0.055 * S, -0.032 * S], [0.055 * S, 0.042 * S], [0.035 * S, 0.052 * S], [0, 0.052 * S]], 12);
    rotorPivot.add(makeMesh('spinner_hub_cap', hubGeo, matSpinner));
    hubGeo.dispose();

    const vaneGeo = makeRoundedBox(0.018 * S, 0.046 * S, L.rSpinner * 0.72, 0.005 * S, 1, 2.6);
    for (let i = 0; i < vaneCount; i++) {
        const ang = (i / vaneCount) * Math.PI * 2;
        const vane = makeMesh(`spinner_vane_${i + 1}`, vaneGeo, matSpinner);
        const rMid = L.rSpinner * 0.56;
        vane.position.set(Math.sin(ang) * rMid, 0.034 * S, Math.cos(ang) * rMid);
        vane.rotation.y = ang + 0.16;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 4. Rear Hydraulic Motor Housing, Cooling Fins, Pipe Flanges & Auger Drive Gear (-Z Back View)
    const motorHousing = markNamedPart(makeMesh(
        'rear_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.28 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    motorHousing.position.set(0, L.augerY + 0.04 * S, -L.hopperHalfD - 0.14 * S);
    animGroup.add(motorHousing);

    const finGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`motor_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.augerY - 0.07 * S + f * 0.08 * S, -L.hopperHalfD - 0.28 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.082 * S, 0.035 * S], [0.082 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`hydraulic_port_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * 0.28 * S, L.augerY, -L.hopperHalfD - 0.14 * S);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.augerY, L.gearZ], {
        role: 'auger_drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.064 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('auger_drive_sprocket', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.06 * S, -0.055 * S], [0.06 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('auger_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // 5. Optional Twin Side Brine Pre-Wetting Tanks (Structure Knob 2)
    if (hasBrineTanks) {
        const tankLen = 0.88 * S;
        const tankGeo = makeLatheProfile([
            [0, -tankLen * 0.5],
            [L.rTank * 0.86, -tankLen * 0.5],
            [L.rTank, -tankLen * 0.42],
            [L.rTank, tankLen * 0.42],
            [L.rTank * 0.86, tankLen * 0.5],
            [0, tankLen * 0.5]
        ], 14);
        tankGeo.rotateX(Math.PI * 0.5);

        const fluidGeo = makeLatheProfile([
            [0, -tankLen * 0.44],
            [L.rTank * 0.84, -tankLen * 0.44],
            [L.rTank * 0.84, tankLen * 0.36],
            [0, tankLen * 0.36]
        ], 12);
        fluidGeo.rotateX(Math.PI * 0.5);

        const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.012 * S, 6, 16);
        const capGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0, 0.036 * S]], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const tx = sx * (L.skidSpanX * 0.5 + 0.04 * S);
            const ty = L.skidTopY + L.rTank + 0.025 * S;

            const fluid = makeMesh(`brine_tank_fluid_${tag}`, fluidGeo, matBrineFluid);
            fluid.position.set(tx, ty - 0.012 * S, -0.02 * S);
            const tank = markNamedPart(makeMesh(`brine_tank_shell_${tag}`, tankGeo, matBrineShell, false));
            tank.position.set(tx, ty, -0.02 * S);
            animGroup.add(fluid, tank);

            for (const [si, sz] of [-0.28 * S, 0.24 * S].entries()) {
                const strap = makeMesh(`brine_tank_strap_${tag}_${si + 1}`, strapGeo, matFrame);
                strap.position.set(tx, ty, sz);
                animGroup.add(strap);
            }

            const cap = makeMesh(`brine_tank_cap_${tag}`, capGeo, matFrame);
            cap.position.set(tx, ty + L.rTank - 0.006 * S, 0.28 * S);
            animGroup.add(cap);
        }
        tankGeo.dispose();
        fluidGeo.dispose();
        strapGeo.dispose();
        capGeo.dispose();
    }

    // 6. Hero Asymmetry: +X Side Control Console + Gauge + Conduit, -X Front Amber Strobe Beacon
    const ctrlX = L.topHalfW + 0.08 * S;
    const ctrlY = L.troughBotY + 0.54 * S;
    const ctrlZ = 0.24 * S;
    const ctrlBox = markNamedPart(makeMesh(
        'side_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, 0.24 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);

    makeStrutBetween(
        'control_console_mount',
        [midWallX, ctrlY - 0.02 * S, ctrlZ],
        [ctrlX - 0.05 * S, ctrlY - 0.02 * S, ctrlZ],
        [0.028 * S, 0.028 * S],
        matFrame,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const conduitGeo = makeTaperedTube([
        [ctrlX - 0.02 * S, ctrlY - 0.11 * S, ctrlZ - 0.04 * S],
        [ctrlX - 0.08 * S, L.augerY + 0.14 * S, -0.25 * S],
        [0.24 * S, L.augerY + 0.12 * S, -L.hopperHalfD - 0.10 * S]
    ], 0.018 * S, 12, 8);
    animGroup.add(makeMesh('control_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.072 * S, 0.011 * S, 8, 16);
    bezelGeo.rotateY(Math.PI * 0.5);
    const gaugeBezel = makeMesh('control_gauge_bezel', bezelGeo, matGear);
    gaugeBezel.position.set(ctrlX + 0.072 * S, ctrlY + 0.02 * S, ctrlZ);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const ledMesh = makeMesh('control_status_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matBeacon, false);
    ledMesh.position.set(ctrlX + 0.072 * S, ctrlY - 0.08 * S, ctrlZ + 0.055 * S);
    animGroup.add(ledMesh);

    const beaconX = -L.topHalfW + 0.06 * S;
    const beaconZ = L.hopperHalfD - 0.06 * S;
    const mastH = 0.24 * S;
    const mastGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, mastH], [0, mastH]], 10);
    const beaconMast = makeMesh('strobe_beacon_mast', mastGeo, matFrame);
    beaconMast.position.set(beaconX, L.hopperTopY + L.rimH * 0.5, beaconZ);
    animGroup.add(beaconMast);
    mastGeo.dispose();

    const beaconBaseY = L.hopperTopY + L.rimH * 0.5 + mastH - 0.01 * S;
    const bBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.042 * S], [0.058 * S, 0.056 * S], [0, 0.056 * S]], 12);
    const beaconBase = makeMesh('strobe_beacon_base', bBaseGeo, matFrame);
    beaconBase.position.set(beaconX, beaconBaseY, beaconZ);
    animGroup.add(beaconBase);
    bBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('strobe_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
    beaconDome.scale.set(1, 1.15, 1);
    beaconDome.position.set(beaconX, beaconBaseY + 0.088 * S, beaconZ);
    animGroup.add(beaconDome);

    // 7. Canvas Decals (Circular Feed Gauge, Rear Hazard Chevron Stencil, Front Chute Plate)
    const matGaugeDecal = makeCanvasDecal('mat_spreader_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D25';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.6);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('decal_control_gauge', ctrlBox, matGaugeDecal, [0.132 * S, 0.132 * S], {
        face: '+x', shape: 'circle', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matRearHazard = makeCanvasDecal('mat_spreader_rear_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2B824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1F26';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 80, 0);
            ctx2d.lineTo(i * 80 + 42, 0);
            ctx2d.lineTo(i * 80 - 24, h);
            ctx2d.lineTo(i * 80 - 66, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(46, h * 0.24, w - 92, h * 0.52);
        ctx2d.fillStyle = '#F2B824';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SALT SPREADER', w * 0.5, h * 0.58, w - 120);
    }, { width: 512, height: 192, roughness: 0.52 });
    mountSurfaceDecal('decal_rear_hazard_plate', rearWall, matRearHazard, [0.76 * S, 0.24 * S], {
        face: '-z', shape: 'rect', offsetUV: [0, 0.16 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matFrontBadge = makeCanvasDecal('mat_spreader_front_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2B824';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2B824';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STAY BACK 15M', w * 0.5, h * 0.62, w - 56);
    }, { width: 512, height: 160, roughness: 0.48 });
    mountSurfaceDecal('decal_front_chute_badge', frontWall, matFrontBadge, [0.72 * S, 0.22 * S], {
        face: '+z', shape: 'rect', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-0.42 * S, L.augerY, -L.hopperHalfD - 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.42 * S, L.augerY, -L.hopperHalfD - 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_spreader_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_spinner_rotor', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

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