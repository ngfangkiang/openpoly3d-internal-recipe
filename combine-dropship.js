// Asset: combine_dropship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Bio-mechanical synth VTOL armored troop dropship with 4 articulating vector-thrust nacelles,
// open-bay pilot cockpit, chin pulse turret, landing bogies, and optional underslung troop container.

export const meta = {
    id: 'combine_dropship',
    name: 'Combine Dropship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'vtol_aircraft', 'troop_transport', 'articulated_turret'],
    sceneTags: ['aircraft', 'dropship', 'vtol', 'synth', 'military', 'scifi', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'overwatch_slate', options: ['overwatch_slate', 'citadel_obsidian', 'outland_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpanScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTroopPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Overwatch Carrier', values: { colorway: 'overwatch_slate', accentColor: '', wingSpanScale: 1.0, hasTroopPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outland Scout Unladen', values: { colorway: 'outland_olive', accentColor: '', wingSpanScale: 0.85, hasTroopPod: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Deploy Open', values: { colorway: 'overwatch_slate', accentColor: '', wingSpanScale: 1.15, hasTroopPod: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Citadel Night Raid', values: { colorway: 'citadel_obsidian', accentColor: '#00E5FF', wingSpanScale: 1.05, hasTroopPod: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Span Gunship', values: { colorway: 'citadel_obsidian', accentColor: '#FF9E2C', wingSpanScale: 1.2, hasTroopPod: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['combine_apc_carrier', 'overwatch_strider_walker', 'citadel_dropship_pad', 'synth_hunter_gunship'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['overwatch_slate', 'citadel_obsidian', 'outland_olive'], 'overwatch_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanScale = clamp(options.wingSpanScale, 0.85, 1.2, 1.0);
    const hasTroopPod = options.hasTroopPod !== undefined ? Boolean(options.hasTroopPod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpanScale, hasTroopPod, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        overwatch_slate: { carapace: '#4A545E', chitin: '#2C333B', pod: '#5E6872', metal: '#8E9AA6', glow: '#00E5FF', stencil: '#E6F4FA' },
        citadel_obsidian: { carapace: '#2A303A', chitin: '#1B1F26', pod: '#3B424E', metal: '#768392', glow: '#00E5FF', stencil: '#D4E4F0' },
        outland_olive: { carapace: '#4E5846', chitin: '#2E342A', pod: '#636D59', metal: '#8F9684', glow: '#FF9E2C', stencil: '#F2E8D0' }
    };
    const pal = PALETTES[colorway] || PALETTES.overwatch_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wingSpanScale,
        fuselageLen: 5.80 * S,
        bellyY: 1.46 * S,
        beltlineY: 2.12 * S,
        cockpitFrontZ: 1.88 * S,
        cockpitRearZ: 0.48 * S,
        cockpitW: 0.86 * S,
        tubDepth: 0.44 * S,
        nacelleX: 2.08 * wingSpanScale * S,
        nacelleFwdZ: 0.92 * S,
        nacelleAftZ: -1.24 * S,
        nacelleY: 1.98 * S,
        rNacelle: 0.34 * S,
        nacelleLen: 1.18 * S,
        rWheel: 0.24 * S,
        tireW: 0.20 * S,
        gearFrontZ: 1.72 * S,
        gearRearZ: -1.16 * S,
        gearRearX: 1.24 * S,
        podW: 1.38 * S,
        podH: 0.96 * S,
        podL: 2.52 * S,
        podCenterY: 0.84 * S,
        podCenterZ: -0.18 * S,
        rBarrel: 0.042 * S
    });

    const matCarapace = makeMat('mat_ds_carapace', 'primary_surface', {
        color: pal.carapace, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.26,
        hdrMetalness: 0.54, hdrClearcoat: 0.42, microKind: 'panel_lines'
    });
    const matChitin = makeMat('mat_ds_chitin', 'secondary_trim', {
        color: pal.chitin, roughness: 0.72, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matPod = makeMat('mat_ds_pod', 'primary_surface', {
        color: pal.pod, roughness: 0.56, metalness: 0.22, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_ds_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_ds_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_ds_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_ds_rim', 'metal_hardware', {
        color: '#8894A0', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_ds_rotor', 'metal_hardware', {
        color: '#5C646E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_ds_caliper', 'primary_surface', {
        color: '#C93B4B', roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_ds_glass', 'glass_clear', {
        color: '#6BB8D9', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_ds_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_ds_beacon', 'emissive_core', {
        color: '#FF453A', roughness: 0.14, metalness: 0.05,
        emissive: '#FF453A', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF453A', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF453A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalStencil = makeCanvasDecal('decal_ds_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.5);
        ctx.lineTo(108, 42);
        ctx.lineTo(170, h * 0.5);
        ctx.lineTo(108, h - 42);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(108, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.fillRect(198, 56, 260, 14);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('OVW-07', 198, h * 0.54, 270);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SYNTH CARRIER', 198, h * 0.80, 270);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.overwatch_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ds_carapace) matByName.mat_ds_carapace.color.set(p.carapace);
        if (matByName.mat_ds_chitin) matByName.mat_ds_chitin.color.set(p.chitin);
        if (matByName.mat_ds_pod) matByName.mat_ds_pod.color.set(p.pod);
        if (matByName.mat_ds_metal) matByName.mat_ds_metal.color.set(p.metal);
        if (matByName.mat_ds_glow) {
            matByName.mat_ds_glow.color.set(gx);
            setDayEmissive(matByName.mat_ds_glow, gx, 0.34);
            setNightEmissive(matByName.mat_ds_glow, gx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-20, 20], z: [-15, 15] }
    }));

    const sTailTip = makeFuselageCockpitSection(0.24 * S, 2.02 * S, 2.02 * S, 1.72 * S, 0.14 * S, { closed: true, crownY: 2.12 * S });
    const sAft = makeFuselageCockpitSection(0.68 * S, 2.14 * S, 2.14 * S, 1.54 * S, 0.34 * S, { closed: true, crownY: 2.34 * S });
    const sMidRear = makeFuselageCockpitSection(0.92 * S, 2.16 * S, 2.16 * S, L.bellyY, 0.42 * S, { closed: true, crownY: 2.38 * S });
    const sBulkRear = makeFuselageCockpitSection(0.90 * S, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitW * 0.5, { closed: true, crownY: L.beltlineY + 0.14 * S });
    const sCockpitRear = makeFuselageCockpitSection(0.88 * S, L.beltlineY, L.beltlineY - L.tubDepth, L.bellyY, L.cockpitW * 0.5, { chineY: 1.84 * S });
    const sCockpitMid = makeFuselageCockpitSection(0.84 * S, L.beltlineY, L.beltlineY - L.tubDepth, L.bellyY + 0.04 * S, L.cockpitW * 0.5, { chineY: 1.84 * S });
    const sCockpitFwd = makeFuselageCockpitSection(0.74 * S, L.beltlineY - 0.02 * S, L.beltlineY - L.tubDepth + 0.04 * S, L.bellyY + 0.10 * S, L.cockpitW * 0.46, { chineY: 1.82 * S });
    const sBulkFwd = makeFuselageCockpitSection(0.68 * S, L.beltlineY - 0.04 * S, L.beltlineY - 0.04 * S, L.bellyY + 0.14 * S, L.cockpitW * 0.42, { closed: true, crownY: L.beltlineY + 0.04 * S });
    const sNose = makeFuselageCockpitSection(0.42 * S, 1.96 * S, 1.96 * S, 1.64 * S, 0.24 * S, { closed: true, crownY: 2.04 * S });
    const sProw = makeFuselageCockpitSection(0.18 * S, 1.82 * S, 1.82 * S, 1.66 * S, 0.10 * S, { closed: true, crownY: 1.86 * S });

    const hullPts = [
        [0, 0, -2.92 * S],
        [0, 0, -1.78 * S],
        [0, 0, -0.45 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 2.52 * S],
        [0, 0, 2.90 * S]
    ];
    const hullStations = [
        { t: 0.00, profile: sTailTip },
        { t: 0.18, profile: sAft },
        { t: 0.42, profile: sMidRear },
        { t: 0.56, profile: sBulkRear },
        { t: 0.59, profile: sCockpitRear },
        { t: 0.70, profile: sCockpitMid },
        { t: 0.81, profile: sCockpitFwd },
        { t: 0.84, profile: sBulkFwd },
        { t: 0.94, profile: sNose },
        { t: 1.00, profile: sProw }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 26, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const hullMesh = markNamedPart(makeMesh('dropship_fuselage_hull', hullGeo, matCarapace));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    const spinePts = [
        [0, 2.12 * S, -2.76 * S],
        [0, 2.34 * S, -1.62 * S],
        [0, 2.40 * S, -0.52 * S],
        [0, 2.26 * S, L.cockpitRearZ - 0.14 * S]
    ];
    const spineGeo = makeLoftSurface(spinePts, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.24 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.48 * S },
        { t: 0.74, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.44 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.30 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const spineMesh = markNamedPart(makeMesh('dorsal_carapace_spine', spineGeo, matChitin));
    fuselagePivot.add(spineMesh);
    spineGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const zRib = (-0.18 - i * 0.56) * S;
        const wRib = (0.96 - i * 0.14) * S;
        const rib = makeMesh(`carapace_rib_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(wRib, 0.12 * S, 0.28 * S, 0.028 * S, 2, 2.5)), matCarapace);
        rib.position.set(0, (2.42 - i * 0.06) * S, zRib);
        rib.rotation.x = -0.14;
        fuselagePivot.add(rib);
    }

    const cockpit = buildAircraftCockpit('dropship', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, { trim: matChitin, tub: matChitin, interior: matChitin, seat: matCarapace, dark: matChitin, accent: matGlow, glass: matGlass });

    const canopy = buildVehicleCanopy('dropship_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matChitin, frame: matChitin, body: matCarapace });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.20 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matChitin, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const opticBezel = makeMesh('prow_optic_bezel', makeRecessedPanel(0.68 * S, 0.16 * S, 0.10 * S, 0.022 * S, 0.042 * S, 0.008 * S), matChitin);
    opticBezel.position.set(0, 1.80 * S, 2.78 * S);
    const opticBar = makeMesh('prow_optic_core', makeRoundedBox(0.56 * S, 0.08 * S, 0.04 * S, 0.014 * S, 1, 2.8), matGlow, false);
    opticBar.position.set(0, 1.80 * S, 2.83 * S);
    fuselagePivot.add(opticBezel, opticBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mandible = makeMesh(`prow_mandible_${tag}`, makeTaperedTube([
            [sgn * 0.28 * S, 1.74 * S, 2.46 * S],
            [sgn * 0.36 * S, 1.70 * S, 2.88 * S],
            [sgn * 0.24 * S, 1.66 * S, 3.16 * S]
        ], [0.055 * S, 0.042 * S, 0.018 * S], 10, 8, { profile: 'd_trim' }), matChitin);
        fuselagePivot.add(mandible);
    }

    const commMastBase = makeMesh('port_comm_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matChitin);
    commMastBase.position.set(0.38 * S, 2.44 * S, -0.96 * S);
    const commDishGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.18 * S, 0.07 * S], [0.04 * S, 0.09 * S], [0, 0.09 * S]], 12);
    commDishGeo.rotateX(Math.PI * 0.42);
    const commDish = makeMesh('port_sensor_dish', commDishGeo, matMetal);
    commDish.position.set(0.42 * S, 2.66 * S, -0.84 * S);
    commDishGeo.dispose();
    const commAntenna = makeStrutBetween('port_comm_whip', [0.38 * S, 2.62 * S, -1.04 * S], [0.44 * S, 3.08 * S, -1.24 * S], [0.016 * S, 0.008 * S], matChrome, { parent: fuselagePivot });
    fuselagePivot.add(commMastBase, commDish, commAntenna);

    const flirMount = makeMesh('stbd_flir_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.38 * S, 0.03 * S, 2, 2.4)), matChitin);
    flirMount.position.set(-0.62 * S, 1.64 * S, 1.88 * S);
    const flirLens = makeMesh('stbd_flir_lens', makeRoundedBox(0.11 * S, 0.09 * S, 0.04 * S, 0.014 * S, 1, 2.6), matGlow, false);
    flirLens.position.set(-0.62 * S, 1.64 * S, 2.07 * S);
    fuselagePivot.add(flirMount, flirLens);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, 1.54 * S, 2.28 * S], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-65, 65] }
    }));
    const turretRingGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.14 * S], [0.18 * S, 0.18 * S], [0, 0.18 * S]], 12);
    const turretRing = makeMesh('chin_turret_housing', turretRingGeo, matChitin);
    turretRing.position.set(0, -0.10 * S, 0);
    turretPivot.add(turretRing);
    turretRingGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.06 * S, 0.08 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
    }));
    const receiver = makeMesh('pulse_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.36 * S, 0.022 * S, 2, 2.4)), matMetal);
    receiver.position.set(0, 0, 0.14 * S);
    barrelPitchPivot.add(receiver);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.28 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([[0, 0], [L.rBarrel, 0], [L.rBarrel, 0.44 * S], [L.rBarrel * 1.25, 0.48 * S], [L.rBarrel * 0.9, 0.54 * S], [0, 0.54 * S]], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = makeMesh('pulse_cannon_barrel', barrelGeo, matChrome);
    const muzzleRing = makeMesh('pulse_muzzle_glow', makeRoundedBox(0.095 * S, 0.095 * S, 0.04 * S, 0.014 * S, 1, 2.4), matGlow, false);
    muzzleRing.position.set(0, 0, 0.50 * S);
    recoilPivot.add(barrelMesh, muzzleRing);
    barrelGeo.dispose();

    const nacelleCowlingGeo = makeLatheProfile([
        [0, -L.nacelleLen * 0.5],
        [L.rNacelle * 0.86, -L.nacelleLen * 0.5],
        [L.rNacelle * 1.06, -L.nacelleLen * 0.22],
        [L.rNacelle * 1.04, L.nacelleLen * 0.26],
        [L.rNacelle * 0.84, L.nacelleLen * 0.5],
        [0, L.nacelleLen * 0.5]
    ], 14);
    nacelleCowlingGeo.rotateX(Math.PI * 0.5);

    const thrusterCoreGeo = makeLatheProfile([
        [0, 0], [L.rNacelle * 0.62, 0], [L.rNacelle * 0.66, 0.08 * S], [0, 0.08 * S]
    ], 12);
    thrusterCoreGeo.rotateX(Math.PI * 0.5);

    const thrusterConfigs = [
        { tag: 'fl', sgn: 1, z: L.nacelleFwdZ, rootX: 0.78 * S, idx: 1 },
        { tag: 'fr', sgn: -1, z: L.nacelleFwdZ, rootX: 0.78 * S, idx: 2 },
        { tag: 'rl', sgn: 1, z: L.nacelleAftZ, rootX: 0.72 * S, idx: 3 },
        { tag: 'rr', sgn: -1, z: L.nacelleAftZ, rootX: 0.72 * S, idx: 4 }
    ];

    for (const cfg of thrusterConfigs) {
        const wingPts = [
            [cfg.sgn * cfg.rootX, L.nacelleY - 0.04 * S, cfg.z],
            [cfg.sgn * (L.nacelleX - L.rNacelle * 0.8), L.nacelleY + 0.04 * S, cfg.z - 0.08 * S]
        ];
        const wingGeo = makeLoftSurface(wingPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 0.72 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.16 * S, chord: 0.48 * S }
        ], { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`outrigger_pylon_${cfg.tag}`, wingGeo, matCarapace));
        wingGeo.dispose();

        makeStrutBetween(
            `pylon_brace_${cfg.tag}`,
            [cfg.sgn * (cfg.rootX - 0.06 * S), L.bellyY + 0.16 * S, cfg.z],
            [cfg.sgn * (L.nacelleX - L.rNacelle * 0.9), L.nacelleY - 0.02 * S, cfg.z - 0.06 * S],
            [0.055 * S, 0.042 * S],
            matChitin,
            { parent: fuselagePivot }
        );

        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${cfg.tag}_pivot`, fuselagePivot, [cfg.sgn * L.nacelleX, L.nacelleY, cfg.z - 0.06 * S], {
            role: 'vtol_thruster', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 20] }
        }));
        const tHost = makeOffsetGroup(tPivot, `thruster_${cfg.tag}_offset`, { rot: [-openAmount * 0.65, 0, 0] });

        const podShell = makeMesh(`nacelle_shell_${cfg.tag}`, nacelleCowlingGeo, matCarapace);
        const podCollar = makeMesh(`nacelle_collar_${cfg.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rNacelle * 2.18, L.rNacelle * 0.76, 0.36 * S, 0.04 * S, 2, 2.4)), matChitin);
        const exhaustCore = makeMesh(`thruster_exhaust_${cfg.tag}`, thrusterCoreGeo, matGlow, false);
        exhaustCore.position.set(0, 0, -L.nacelleLen * 0.5 - 0.03 * S);
        const intakeCore = makeMesh(`thruster_intake_${cfg.tag}`, thrusterCoreGeo, matChitin);
        intakeCore.position.set(0, 0, L.nacelleLen * 0.5 - 0.05 * S);
        const tipStrobe = makeMesh(`nav_strobe_${cfg.tag}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.14 * S, 0.016 * S, 1, 2.6), cfg.sgn > 0 ? matGlow : matBeacon, false);
        tipStrobe.position.set(cfg.sgn * (L.rNacelle + 0.05 * S), 0.02 * S, 0.08 * S);

        tHost.add(podShell, podCollar, exhaustCore, intakeCore, tipStrobe);
        addSocket(`thruster_fx_${cfg.idx}`, tHost, [0, 0, -L.nacelleLen * 0.54], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    }
    nacelleCowlingGeo.dispose();
    thrusterCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const finPts = [
            [sgn * 0.30 * S, 2.02 * S, -2.38 * S],
            [sgn * 1.18 * S, 2.78 * S, -2.92 * S]
        ];
        const finGeo = makeLoftSurface(finPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.88 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.42 * S }
        ], { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`vtail_fin_${tag}`, finGeo, matCarapace));
        finGeo.dispose();

        const rPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, fuselagePivot, [sgn * 0.72 * S, 2.38 * S, -2.96 * S], {
            role: 'control_surface', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));
        const rHost = makeOffsetGroup(rPivot, `rudder_${tag}_offset`, { rot: [0, 0, -sgn * 0.78] });
        const rBlade = makeMesh(`rudder_blade_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.74 * S, 0.22 * S, 0.012 * S, 2, 2.5)), matChitin);
        rBlade.position.set(0, 0, -0.10 * S);
        rHost.add(rBlade);
    }

    const aftExhaustGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.26 * S, 0.18 * S], [0.18 * S, 0.24 * S], [0, 0.24 * S]], 12);
    aftExhaustGeo.rotateX(Math.PI * 0.5);
    const aftExhaust = makeMesh('aft_fusion_nozzle', aftExhaustGeo, matChitin);
    aftExhaust.position.set(0, 1.88 * S, -2.96 * S);
    const aftCore = makeMesh('aft_fusion_glow', makeRoundedBox(0.24 * S, 0.16 * S, 0.05 * S, 0.02 * S, 1, 2.6), matGlow, false);
    aftCore.position.set(0, 1.88 * S, -3.02 * S);
    fuselagePivot.add(aftExhaust, aftCore);
    aftExhaustGeo.dispose();

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.06 * S, L.gearFrontZ], {
        role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }
    }));
    makeStrutBetween('gear_front_oleo', [0, 0, 0], [0, -(L.bellyY - L.rWheel + 0.06 * S), -0.08 * S], [0.055 * S, 0.042 * S], matChrome, { parent: gearFrontPivot });
    makeStrutBetween('gear_front_fork_l', [0, -(L.bellyY - L.rWheel - 0.14 * S), -0.06 * S], [L.tireW * 0.68, -(L.bellyY - L.rWheel + 0.06 * S), -0.08 * S], 0.026 * S, matChitin, { parent: gearFrontPivot });
    makeStrutBetween('gear_front_fork_r', [0, -(L.bellyY - L.rWheel - 0.14 * S), -0.06 * S], [-L.tireW * 0.68, -(L.bellyY - L.rWheel + 0.06 * S), -0.08 * S], 0.026 * S, matChitin, { parent: gearFrontPivot });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -(L.bellyY - L.rWheel + 0.06 * S), -0.08 * S], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l' }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_r${side}_pivot`, fuselagePivot, [sgn * 0.72 * S, L.bellyY + 0.04 * S, L.gearRearZ], {
            role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }
        }));
        const dx = sgn * (L.gearRearX - 0.72 * S);
        const dy = -(L.bellyY - L.rWheel + 0.04 * S);
        makeStrutBetween(`gear_r${side}_leg`, [0, 0, 0], [dx, dy, 0], [0.068 * S, 0.050 * S], matChitin, { parent: gPivot });
        makeStrutBetween(`gear_r${side}_brace`, [0, -0.04 * S, 0.36 * S], [dx * 0.75, dy * 0.68, 0.02 * S], 0.034 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`gear_r${side}_axle`, [dx - sgn * 0.06 * S, dy, 0], [dx + sgn * 0.12 * S, dy, 0], 0.036 * S, matMetal, { parent: gPivot });
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, gPivot, [dx + sgn * 0.12 * S, dy, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }

    const clampPositions = [
        { tag: 'fl', sgn: 1, z: 0.62 * S },
        { tag: 'fr', sgn: -1, z: 0.62 * S },
        { tag: 'rl', sgn: 1, z: -0.96 * S },
        { tag: 'rr', sgn: -1, z: -0.96 * S }
    ];
    for (const c of clampPositions) {
        const anchorX = c.sgn * 0.64 * S;
        const tipX = c.sgn * (hasTroopPod ? L.podW * 0.5 + 0.04 * S : 0.74 * S);
        const tipY = hasTroopPod ? L.podCenterY + 0.14 * S : L.bellyY - 0.32 * S;
        makeStrutBetween(`ventral_clamp_arm_${c.tag}`, [anchorX, L.bellyY + 0.04 * S, c.z], [tipX, tipY, c.z], [0.052 * S, 0.038 * S], matChitin, { parent: fuselagePivot });
        const claw = makeMesh(`ventral_clamp_claw_${c.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matMetal);
        claw.position.set(tipX - c.sgn * 0.04 * S, tipY - 0.06 * S, c.z);
        fuselagePivot.add(claw);
    }

    if (hasTroopPod) {
        const podBody = markNamedPart(makeMesh('troop_carrier_pod', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podL, 0.08 * S, 2, 2.35)), matPod));
        podBody.position.set(0, L.podCenterY, L.podCenterZ);
        fuselagePivot.add(podBody);

        const podFrontCap = makeMesh('pod_front_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.82, L.podH * 0.76, 0.24 * S, 0.05 * S, 2, 2.4)), matChitin);
        podFrontCap.position.set(0, L.podCenterY, L.podCenterZ + L.podL * 0.5 + 0.06 * S);
        const podHeadlight = makeMesh('pod_front_lamp', makeRoundedBox(0.56 * S, 0.10 * S, 0.04 * S, 0.014 * S, 1, 2.6), matGlow, false);
        podHeadlight.position.set(0, L.podCenterY + 0.20 * S, L.podCenterZ + L.podL * 0.5 + 0.18 * S);
        fuselagePivot.add(podFrontCap, podHeadlight);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideSlit = makeMesh(`pod_viewport_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 1.44 * S, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matChitin);
            sideSlit.position.set(sgn * (L.podW * 0.5 + 0.015 * S), L.podCenterY + 0.18 * S, L.podCenterZ + 0.08 * S);
            fuselagePivot.add(sideSlit);

            mountSurfaceDecal(`pod_insignia_${tag}`, podBody, decalStencil, [0.92 * S, 0.34 * S], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0, -0.18 * S], parent: fuselagePivot
            });
        }

        const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', fuselagePivot, [0, L.podCenterY - L.podH * 0.42, L.podCenterZ - L.podL * 0.5 + 0.04 * S], {
            role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 75] }
        }));
        const rampHost = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [openAmount * 0.95, 0, 0] });
        const rampDoor = makeMesh('pod_deploy_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.78, L.podH * 0.78, 0.10 * S, 0.02 * S, 2, 2.4)), matChitin);
        rampDoor.position.set(0, L.podH * 0.39, -0.04 * S);
        rampHost.add(rampDoor);
    }

    mountSurfaceDecal('hull_dorsal_stencil', spineMesh, decalStencil, [0.68 * S, 0.26 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, 0.24 * S], parent: fuselagePivot
    });

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.56 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('cargo_bay_center', fuselagePivot, [0, L.podCenterY, L.podCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(hullMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_thruster_span', type: 'box', parentNode: fuselagePivot,
        center: [0, L.nacelleY, -0.16 * S], halfExtents: [L.nacelleX + L.rNacelle, 0.44 * S, 1.56 * S], layer: 'vehicle'
    });
    if (hasTroopPod) {
        addCollider({
            name: 'col_troop_pod', type: 'box', parentNode: fuselagePivot,
            center: [0, L.podCenterY, L.podCenterZ], halfExtents: [L.podW * 0.52, L.podH * 0.52, L.podL * 0.52], layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(((L.nacelleX + L.rNacelle) * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}