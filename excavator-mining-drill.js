// Asset: excavator_mining_drill | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked Excavator Mining Drill

export const meta = {
    id: 'excavator_mining_drill',
    name: 'Excavator Mining Drill',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'tracked_excavator', 'rotary_mining_drill', 'articulated_boom'],
    sceneTags: ['excavator', 'mining', 'drill', 'construction', 'tracked', 'heavy_machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_amber', options: ['caterpillar_amber', 'subterranean_orange', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        drillDeploy: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quarry Amber Rig', values: { colorway: 'caterpillar_amber', accentColor: '', boomReach: 1.0, hasRollCage: true, drillDeploy: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tunnel Bore', values: { colorway: 'subterranean_orange', accentColor: '', boomReach: 0.85, hasRollCage: false, drillDeploy: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Deep Shaft Heavy', values: { colorway: 'caterpillar_amber', accentColor: '', boomReach: 1.2, hasRollCage: true, drillDeploy: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Shift Arctic', values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', boomReach: 1.05, hasRollCage: true, drillDeploy: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Cab Striker', values: { colorway: 'subterranean_orange', accentColor: '#FF9E2C', boomReach: 1.1, hasRollCage: false, drillDeploy: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_dump_truck', 'mining_ore_crusher', 'tunnel_boring_shield', 'portable_generator_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        buildTrackAssembly, buildTelescopingPiston, wrapRibbonOnSurface,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_amber', 'subterranean_orange', 'arctic_cobalt'], 'caterpillar_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.85, 1.2, 1.0);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const drillDeploy = clamp(options.drillDeploy, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasRollCage, drillDeploy, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_amber: { body: '#E5A31A', trim: '#2A3038', frame: '#3B424D', accent: '#FF9E2C', stripe: '#1A1D22' },
        subterranean_orange: { body: '#D95D24', trim: '#252930', frame: '#3A3E46', accent: '#FFBE0B', stripe: '#181B20' },
        arctic_cobalt: { body: '#2F6FD6', trim: '#222832', frame: '#364152', accent: '#00E5FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_amber;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        boomReach,
        trackFrontZ: 1.12 * S,
        trackRearZ: -1.12 * S,
        trackHalfX: 0.96 * S,
        trackW: 0.46 * S,
        rSprocket: 0.34 * S,
        trackCenterY: 0.39 * S,
        slewY: 0.84 * S,
        slewZ: -0.06 * S,
        deckW: 2.14 * S,
        deckH: 0.22 * S,
        deckD: 2.28 * S,
        cabX: 0.64 * S,
        cabZ: 0.36 * S,
        cabW: 0.84 * S,
        cabH: 1.24 * S,
        cabD: 1.16 * S,
        cabFloorY: 0.22 * S,
        boomX: -0.08 * S,
        boomFootY: 0.36 * S,
        boomFootZ: 0.44 * S,
        boomTipY: 1.38 * S * boomReach,
        boomTipZ: 1.22 * S * boomReach,
        stickTipY: -0.78 * S * boomReach,
        stickTipZ: 0.72 * S * boomReach,
        gearboxH: 0.34 * S,
        augerLen: 0.86 * S,
        rAuger: 0.16 * S,
        drillHubY: -0.34 * S,
        drillTipY: -1.20 * S,
        exhaustX: -0.72 * S,
        exhaustZ: -0.58 * S,
        exhaustTopY: 1.56 * S,
        boomPosePitch: -0.14 + drillDeploy * 0.32,
        stickPosePitch: 0.22 - drillDeploy * 0.30
    });
    const headPosePitch = -(L.boomPosePitch + L.stickPosePitch);

    const matBody = makeMat('mat_exc_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.52, weathering: 'subtle' });
    const matFrame = makeMat('mat_exc_frame', 'metal_hardware', { color: pal.frame, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_exc_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave' });
    const matTrackBelt = makeMat('mat_exc_track_belt', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matTrackPad = makeMat('mat_exc_track_pad', 'metal_hardware', { color: '#333942', roughness: 0.64, metalness: 0.38, hdrMetalness: 0.72 });
    const matSprocket = makeMat('mat_exc_sprocket', 'metal_hardware', { color: '#4B5360', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_exc_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matDrillSteel = makeMat('mat_exc_drill_steel', 'metal_hardware', { color: '#9CA8B6', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matCarbide = makeMat('mat_exc_carbide', 'metal_hardware', { color: '#D4A24C', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_exc_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_exc_light', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_exc_taillight', 'emissive_core', {
        color: '#FF3B30', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.24, nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_amber;
        const gx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_exc_body) matByName.mat_exc_body.color.set(p.body);
        if (matByName.mat_exc_frame) matByName.mat_exc_frame.color.set(p.frame);
        if (matByName.mat_exc_trim) matByName.mat_exc_trim.color.set(p.trim);
        if (matByName.mat_exc_light) {
            matByName.mat_exc_light.color.set(gx);
            setDayEmissive(matByName.mat_exc_light, gx, 0.28);
            setNightEmissive(matByName.mat_exc_light, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Undercarriage H-Frame & Track Assemblies
    const hCenter = markNamedPart(makeMesh('undercarriage_center', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.30 * S, 1.18 * S, 0.03 * S, 2, 2.5)), matFrame));
    hCenter.position.set(0, L.trackCenterY + 0.10 * S, L.slewZ);
    chassisPivot.add(hCenter);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trackX = sgn * L.trackHalfX;
        const trackAsm = buildTrackAssembly(`track_${tag}`, chassisPivot, L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rSprocket, L.trackW, 0.055 * S, 12, matTrackBelt, matTrackPad);
        trackAsm.position.x = trackX;

        const sideBeam = makeMesh(`track_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackW * 0.62, 0.30 * S, 2.14 * S, 0.025 * S, 2, 2.5)), matFrame);
        sideBeam.position.set(trackX, L.trackCenterY, 0);
        chassisPivot.add(sideBeam);

        const crossBeamF = makeMesh(`undercarriage_cross_f_${tag}`, makeRoundedBox(0.56 * S, 0.20 * S, 0.26 * S, 0.02 * S, 1, 2.5), matFrame);
        crossBeamF.position.set(sgn * 0.64 * S, L.trackCenterY + 0.04 * S, 0.42 * S);
        const crossBeamR = makeMesh(`undercarriage_cross_r_${tag}`, makeRoundedBox(0.56 * S, 0.20 * S, 0.26 * S, 0.02 * S, 1, 2.5), matFrame);
        crossBeamR.position.set(sgn * 0.64 * S, L.trackCenterY + 0.04 * S, -0.46 * S);
        chassisPivot.add(crossBeamF, crossBeamR);

        const stepPlate = makeMesh(`track_step_${tag}`, makeRoundedBox(0.18 * S, 0.045 * S, 0.52 * S, 0.008 * S, 1, 2.5), matTrim);
        stepPlate.position.set(sgn * (L.trackHalfX + L.trackW * 0.5 + 0.04 * S), L.trackCenterY + 0.02 * S, 0.08 * S);
        chassisPivot.add(stepPlate);

        for (const [axleTag, zPos] of [['f', L.trackFrontZ], ['r', L.trackRearZ]]) {
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${tag}_pivot`, chassisPivot, [trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            const drumGeo = makeLatheProfile([
                [0, -L.trackW * 0.44], [L.rSprocket * 0.72, -L.trackW * 0.44], [L.rSprocket * 0.90, -L.trackW * 0.34],
                [L.rSprocket * 0.90, L.trackW * 0.34], [L.rSprocket * 0.72, L.trackW * 0.44], [0, L.trackW * 0.44]
            ], 14);
            drumGeo.rotateZ(Math.PI * 0.5);
            wPivot.add(makeMesh(`sprocket_${axleTag}${tag}`, drumGeo, matSprocket));
            drumGeo.dispose();

            const hubCapGeo = makeLatheProfile([
                [0, 0], [L.rSprocket * 0.44, 0], [L.rSprocket * 0.36, 0.06 * S], [0, 0.06 * S]
            ], 10);
            hubCapGeo.rotateZ(-sgn * Math.PI * 0.5);
            const hubCap = makeMesh(`sprocket_cap_${axleTag}${tag}`, hubCapGeo, matBody);
            hubCap.position.x = sgn * L.trackW * 0.44;
            wPivot.add(hubCap);
            hubCapGeo.dispose();
        }
    }

    // Front Stabilizer Dozer Blade
    const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', chassisPivot, [0, L.trackCenterY - 0.06 * S, L.trackFrontZ + 0.22 * S], {
        role: 'dozer_blade', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 22] }
    }));
    const bladeOffset = makeOffsetGroup(bladePivot, 'blade_offset', { rot: [0.06, 0, 0] });
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`blade_arm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.52 * S, 0.014 * S, 1, 2.5), matFrame);
        arm.position.set(sgn * 0.56 * S, -0.02 * S, 0.18 * S);
        bladeOffset.add(arm);
    }
    const bladeProfile = [[0.0, -0.18 * S], [0.16 * S, -0.18 * S], [0.10 * S, 0.04 * S], [0.14 * S, 0.24 * S], [0.02 * S, 0.24 * S], [-0.02 * S, 0.02 * S]];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, 2.26 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    const bladeMesh = makeMesh('stabilizer_dozer_blade', bladeGeo, matBody);
    bladeMesh.position.set(0, 0.04 * S, 0.40 * S);
    bladeOffset.add(bladeMesh);
    bladeGeo.dispose();

    // Slew Ring Pedestal (compensated height for -0.02 * S embed)
    const slewGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.58 * S, 0.08 * S], [0.50 * S, 0.10 * S],
        [0.50 * S, 0.22 * S], [0.56 * S, 0.24 * S], [0.56 * S, 0.30 * S], [0, 0.30 * S]
    ], 18);
    const slewRing = markNamedPart(makeMesh('slew_ring_pedestal', slewGeo, matFrame));
    slewRing.position.set(0, L.slewY - 0.26 * S, L.slewZ);
    chassisPivot.add(slewRing);
    slewGeo.dispose();

    // Upper Rotating House (Turret)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewY, L.slewZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const upperDeck = markNamedPart(makeMesh('turret_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.55)), matFrame));
    upperDeck.position.set(0, L.deckH * 0.5, -0.10 * S);
    turretPivot.add(upperDeck);

    // Rear Counterweight + 512px Hazard Chevron Decal
    const counterweight = markNamedPart(makeMesh('rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(2.08 * S, 0.78 * S, 0.64 * S, 0.08 * S, 2, 2.4)), matBody));
    counterweight.position.set(0, L.deckH + 0.38 * S, -0.96 * S);
    turretPivot.add(counterweight);

    const matHazardDecal = makeCanvasDecal('mat_exc_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 52, 0);
            ctx2d.lineTo(i * 52 + 26, 0);
            ctx2d.lineTo(i * 52 - 14, h);
            ctx2d.lineTo(i * 52 - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#14171D';
        ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.25, h * 0.19, w * 0.50, h * 0.62);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MINING EX-90', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.12 });
    mountSurfaceDecal('counterweight_hazard_decal', counterweight, matHazardDecal, [1.56 * S, 0.36 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: turretPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`rear_lamp_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.deckH + 0.64 * S, -1.27 * S);
        const tlLens = makeMesh(`rear_lamp_lens_${tag}`, makeRoundedBox(0.18 * S, 0.07 * S, 0.022 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.deckH + 0.64 * S, -1.295 * S);
        turretPivot.add(tlBezel, tlLens);
    }

    // Engine Hood & Right-Lane Hydraulic Tank / Exhaust
    const engineHood = markNamedPart(makeMesh('engine_hood_bay', bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.70 * S, 1.02 * S, 0.05 * S, 2, 2.5)), matBody));
    engineHood.position.set(-0.38 * S, L.deckH + 0.34 * S, -0.20 * S);
    turretPivot.add(engineHood);

    const hydTank = makeMesh('hydraulic_tank_right', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.56 * S, 0.94 * S, 0.04 * S, 2, 2.5)), matBody);
    hydTank.position.set(-0.72 * S, L.deckH + 0.28 * S, 0.42 * S);
    turretPivot.add(hydTank);

    const sideGrille = makeMesh('engine_radiator_grille', makeRecessedPanel(0.08 * S, 0.38 * S, 0.68 * S, 0.025 * S, 0.042 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    sideGrille.position.set(-1.02 * S, L.deckH + 0.36 * S, -0.20 * S);
    turretPivot.add(sideGrille);

    const matSideBadge = makeCanvasDecal('mat_exc_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EX-90D', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.40, metalness: 0.14 });
    mountSurfaceDecal('side_unit_badge', hydTank, matSideBadge, [0.46 * S, 0.22 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: turretPivot });

    const topLouver = makeMesh('engine_top_intake', makeRecessedPanel(0.76 * S, 0.07 * S, 0.56 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    topLouver.position.set(-0.38 * S, L.deckH + 0.69 * S, -0.20 * S);
    turretPivot.add(topLouver);

    // Exhaust Muffler Stack (Asymmetric Right Focal Accent)
    const mufflerGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.34 * S], [0.055 * S, 0.38 * S], [0.055 * S, 0.64 * S], [0, 0.64 * S]], 12);
    const muffler = makeMesh('exhaust_muffler_stack', mufflerGeo, matTrim);
    muffler.position.set(L.exhaustX, L.deckH + 0.64 * S, L.exhaustZ);
    turretPivot.add(muffler);
    mufflerGeo.dispose();

    const exhaustTipGeo = makeTaperedTube([[0, 0, 0], [0, 0.12 * S, -0.02 * S], [-0.06 * S, 0.18 * S, -0.08 * S]], [0.052 * S, 0.048 * S, 0.044 * S], 8, 10);
    const exhaustTip = makeMesh('exhaust_chrome_tip', exhaustTipGeo, matChrome);
    exhaustTip.position.set(L.exhaustX, L.deckH + 1.24 * S, L.exhaustZ);
    turretPivot.add(exhaustTip);
    exhaustTipGeo.dispose();

    // Right-Side Whip Antenna
    const antBase = makeMesh('comms_antenna_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.028 * S, 0.07 * S], [0, 0.07 * S]], 8), matTrim);
    antBase.position.set(-0.88 * S, L.deckH + 0.76 * S, -0.84 * S);
    const antWhip = makeStrutBetween('comms_antenna_whip', [-0.88 * S, L.deckH + 0.80 * S, -0.84 * S], [-0.94 * S, L.deckH + 1.62 * S, -0.94 * S], [0.012 * S, 0.005 * S], matTrim, { parent: turretPivot });
    turretPivot.add(antBase, antWhip);

    // Left-Lane Operator Cab (Open-Pillar Glazed Cabin + Interior Controls)
    const cabBase = markNamedPart(makeMesh('operator_cab_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 0.42 * S, L.cabD, 0.03 * S, 2, 2.5)), matBody));
    cabBase.position.set(L.cabX, L.cabFloorY + 0.20 * S, L.cabZ);
    turretPivot.add(cabBase);

    const cabRoof = markNamedPart(makeMesh('operator_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, 0.11 * S, L.cabD + 0.04 * S, 0.026 * S, 2, 2.5)), matBody));
    cabRoof.position.set(L.cabX, L.cabFloorY + L.cabH, L.cabZ - 0.02 * S);
    turretPivot.add(cabRoof);

    const cabPillarBotY = L.cabFloorY + 0.38 * S;
    const cabPillarTopY = L.cabFloorY + L.cabH - 0.02 * S;
    for (const [px, pz, tag] of [
        [-L.cabW * 0.44, L.cabD * 0.44, 'fr'],
        [L.cabW * 0.44, L.cabD * 0.44, 'fl'],
        [-L.cabW * 0.44, -L.cabD * 0.44, 'rr'],
        [L.cabW * 0.44, -L.cabD * 0.44, 'rl']
    ]) {
        makeStrutBetween(`cab_pillar_${tag}`, [L.cabX + px, cabPillarBotY, L.cabZ + pz], [L.cabX + px, cabPillarTopY, L.cabZ + pz - (pz > 0 ? 0.08 * S : 0)], 0.036 * S, matTrim, { parent: turretPivot });
    }

    const cabRearWall = makeMesh('cab_rear_bulkhead', makeRoundedBox(L.cabW - 0.04 * S, 0.80 * S, 0.07 * S, 0.012 * S, 1, 2.5), matTrim);
    cabRearWall.position.set(L.cabX, L.cabFloorY + 0.78 * S, L.cabZ - L.cabD * 0.46);
    turretPivot.add(cabRearWall);

    const windshield = makeMesh('cab_windshield_glass', makeRoundedBox(L.cabW - 0.10 * S, 0.78 * S, 0.022 * S, 0.008 * S, 1, 2.6), matGlass, false);
    windshield.position.set(L.cabX, L.cabFloorY + 0.79 * S, L.cabZ + L.cabD * 0.41);
    windshield.rotation.x = -0.10;
    windshield.userData.aoOccluder = false;
    const sideGlassL = makeMesh('cab_glass_l', makeRoundedBox(0.022 * S, 0.74 * S, L.cabD - 0.18 * S, 0.008 * S, 1, 2.6), matGlass, false);
    sideGlassL.position.set(L.cabX + L.cabW * 0.45, L.cabFloorY + 0.79 * S, L.cabZ - 0.02 * S);
    sideGlassL.userData.aoOccluder = false;
    const sideGlassR = makeMesh('cab_glass_r', makeRoundedBox(0.022 * S, 0.74 * S, L.cabD - 0.18 * S, 0.008 * S, 1, 2.6), matGlass, false);
    sideGlassR.position.set(L.cabX - L.cabW * 0.45, L.cabFloorY + 0.79 * S, L.cabZ - 0.02 * S);
    sideGlassR.userData.aoOccluder = false;
    turretPivot.add(windshield, sideGlassL, sideGlassR);

    // Operator Interior Seat, Dual Joysticks & Telemetry HUD
    const seatCushion = makeMesh('cab_operator_seat', makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.024 * S, 2, 2.5), matTrim);
    seatCushion.position.set(L.cabX, L.cabFloorY + 0.36 * S, L.cabZ - 0.10 * S);
    const seatBack = makeMesh('cab_seat_backrest', makeRoundedBox(0.40 * S, 0.52 * S, 0.11 * S, 0.024 * S, 2, 2.5), matTrim);
    seatBack.position.set(L.cabX, L.cabFloorY + 0.64 * S, L.cabZ - 0.28 * S);
    seatBack.rotation.x = -0.12;
    const dashPod = makeMesh('cab_console_pod', makeRoundedBox(0.56 * S, 0.26 * S, 0.24 * S, 0.02 * S, 1, 2.5), matFrame);
    dashPod.position.set(L.cabX, L.cabFloorY + 0.48 * S, L.cabZ + 0.30 * S);
    turretPivot.add(seatCushion, seatBack, dashPod);

    const matCabHud = makeCanvasDecal('mat_exc_cab_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RPM 720', 22, 48, w - 44);
        ctx2d.fillStyle = '#56D364';
        ctx2d.fillRect(22, 72, w * 0.62, 24);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('cab_hud_screen', dashPod, matCabHud, [0.32 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: turretPivot });

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`cab_joystick_${sgn > 0 ? 'l' : 'r'}`, [L.cabX + sgn * 0.22 * S, L.cabFloorY + 0.36 * S, L.cabZ + 0.06 * S], [L.cabX + sgn * 0.22 * S, L.cabFloorY + 0.56 * S, L.cabZ + 0.12 * S], 0.016 * S, matTrim, { parent: turretPivot });
    }

    // Roof Warning Beacon
    const beaconBase = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.045 * S], [0, 0.045 * S]], 10), matTrim);
    beaconBase.position.set(L.cabX - 0.24 * S, L.cabFloorY + L.cabH + 0.05 * S, L.cabZ - 0.32 * S);
    const beaconDome = makeMesh('roof_beacon_dome', new THREE.SphereGeometry(0.058 * S, 10, 8), matLight, false);
    beaconDome.position.set(L.cabX - 0.24 * S, L.cabFloorY + L.cabH + 0.12 * S, L.cabZ - 0.32 * S);
    turretPivot.add(beaconBase, beaconDome);

    // Optional FOPS/ROPS Heavy Roll-Cage, Roof Floodlights & Rear Spare Auger Rack (hasRollCage)
    if (hasRollCage) {
        const cageY = L.cabFloorY + L.cabH + 0.09 * S;
        const cageFrame = makeMesh('fops_roof_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.14 * S, 0.05 * S, L.cabD + 0.16 * S, 0.012 * S, 1, 2.5)), matFrame);
        cageFrame.position.set(L.cabX, cageY, L.cabZ);
        turretPivot.add(cageFrame);

        for (let b = 0; b < 3; b++) {
            const bar = makeMesh(`fops_front_bar_${b + 1}`, makeRoundedBox(L.cabW + 0.06 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5), matFrame);
            bar.position.set(L.cabX, L.cabFloorY + 0.54 * S + b * 0.24 * S, L.cabZ + L.cabD * 0.52);
            turretPivot.add(bar);
        }
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`fops_front_post_${sgn > 0 ? 'l' : 'r'}`, [L.cabX + sgn * (L.cabW * 0.52), L.cabFloorY + 0.38 * S, L.cabZ + L.cabD * 0.52], [L.cabX + sgn * (L.cabW * 0.52), cageY, L.cabZ + L.cabD * 0.52], 0.024 * S, matFrame, { parent: turretPivot });
            const floodHousing = makeMesh(`roof_flood_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.11 * S, 0.014 * S, 1, 2.5), matTrim);
            floodHousing.position.set(L.cabX + sgn * 0.24 * S, cageY + 0.07 * S, L.cabZ + L.cabD * 0.44);
            const floodLens = makeMesh(`roof_flood_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 2.6), matLight, false);
            floodLens.position.set(L.cabX + sgn * 0.24 * S, cageY + 0.07 * S, L.cabZ + L.cabD * 0.50);
            turretPivot.add(floodHousing, floodLens);
        }

        const spareRack = makeMesh('rear_spare_bit_rack', makeRoundedBox(0.76 * S, 0.12 * S, 0.26 * S, 0.016 * S, 1, 2.5), matFrame);
        spareRack.position.set(0.24 * S, L.deckH + 0.80 * S, -0.96 * S);
        turretPivot.add(spareRack);
        const spareBitGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.14 * S], [0.02 * S, 0.32 * S], [0, 0.34 * S]], 10);
        for (const ox of [-0.20 * S, 0.20 * S]) {
            const bit = makeMesh(`spare_drill_bit_${ox > 0 ? 'l' : 'r'}`, spareBitGeo, matCarbide);
            bit.position.set(0.24 * S + ox, L.deckH + 0.84 * S, -0.96 * S);
            turretPivot.add(bit);
        }
        spareBitGeo.dispose();
    }

    // Center-Lane Boom Trunnion Yoke
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`boom_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.56 * S, 0.62 * S, 0.018 * S, 2, 2.5)), matFrame);
        cheek.position.set(L.boomX + sgn * 0.19 * S, L.deckH + 0.24 * S, L.boomFootZ - 0.04 * S);
        turretPivot.add(cheek);
    }

    // Articulated Gooseneck Main Boom (Nested Parent -> Child Chain)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [L.boomX, L.boomFootY, L.boomFootZ], {
        role: 'excavator_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 22] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPosePitch, 0, 0] });

    const boomShape = [
        [-0.14 * S, -0.14 * S],
        [0.42 * S * boomReach, 0.72 * S * boomReach],
        [L.boomTipZ + 0.12 * S, L.boomTipY + 0.10 * S],
        [L.boomTipZ + 0.08 * S, L.boomTipY - 0.12 * S],
        [0.52 * S * boomReach, 0.42 * S * boomReach],
        [0.14 * S, -0.14 * S]
    ];
    const boomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boomShape, 0.28 * S, 0.022 * S, { axis: 'x', bevelSegments: 1 }));
    boomOffset.add(markNamedPart(makeMesh('excavator_main_boom', boomGeo, matBody)));
    boomGeo.dispose();

    const boomPinGeo = makeLatheProfile([[0, -0.25 * S], [0.068 * S, -0.25 * S], [0.068 * S, 0.25 * S], [0, 0.25 * S]], 10);
    boomPinGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('boom_foot_pin', boomPinGeo, matChrome));
    const boomTipPin = makeMesh('boom_tip_pin', boomPinGeo, matChrome);
    boomTipPin.position.set(0, L.boomTipY, L.boomTipZ);
    boomOffset.add(boomTipPin);
    boomPinGeo.dispose();

    // Twin Luffing Hydraulic Pistons (Turret -> Boom)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_luff_piston_${tag}`,
            turretPivot, [L.boomX + sgn * 0.23 * S, L.deckH + 0.14 * S, L.boomFootZ + 0.36 * S],
            boomOffset, [sgn * 0.18 * S, 0.68 * S * boomReach, 0.62 * S * boomReach],
            [0.056 * S, 0.034 * S],
            { cylinder: matFrame, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // Dipper Stick (Child of Boom)
    const stickPivot = markNamedPart(mountPivotAtLocal('stick_pivot', boomOffset, [0, L.boomTipY, L.boomTipZ], {
        role: 'excavator_stick', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 45] }
    }));
    const stickOffset = makeOffsetGroup(stickPivot, 'stick_offset', { rot: [L.stickPosePitch, 0, 0] });

    const stickShape = [
        [-0.22 * S, 0.26 * S],
        [0.14 * S, 0.20 * S],
        [L.stickTipZ + 0.12 * S, L.stickTipY + 0.06 * S],
        [L.stickTipZ - 0.10 * S, L.stickTipY - 0.08 * S],
        [-0.14 * S, -0.04 * S]
    ];
    const stickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stickShape, 0.22 * S, 0.018 * S, { axis: 'x', bevelSegments: 1 }));
    stickOffset.add(markNamedPart(makeMesh('excavator_dipper_stick', stickGeo, matBody)));
    stickGeo.dispose();

    // Stick Crowd Hydraulic Piston (Boom -> Stick Heel)
    buildTelescopingPiston(
        'stick_crowd_piston',
        boomOffset, [0, 0.94 * S * boomReach, 0.44 * S * boomReach],
        stickOffset, [0, 0.20 * S, -0.14 * S],
        [0.062 * S, 0.038 * S],
        { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // Hydraulic Mining Drill Head (Child of Stick)
    const drillHeadPivot = markNamedPart(mountPivotAtLocal('drill_head_pivot', stickOffset, [0, L.stickTipY, L.stickTipZ], {
        role: 'drill_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 55] }
    }));
    const drillHeadOffset = makeOffsetGroup(drillHeadPivot, 'drill_head_offset', { rot: [headPosePitch, 0, 0] });

    const drillMountYoke = makeMesh('drill_head_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.30 * S, 0.02 * S, 2, 2.5)), matFrame);
    drillMountYoke.position.set(0, 0.02 * S, 0);
    const drillGearbox = markNamedPart(makeMesh('drill_percussion_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.gearboxH, 0.38 * S, 0.035 * S, 2, 2.4)), matBody));
    drillGearbox.position.set(0, -L.gearboxH * 0.5, 0);
    const dustCollarGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, -0.06 * S], [0.20 * S, -0.10 * S], [0, -0.10 * S]
    ], 14);
    const dustCollar = makeMesh('drill_dust_shroud', dustCollarGeo, matFrame);
    dustCollar.position.set(0, -L.gearboxH + 0.02 * S, 0);
    dustCollarGeo.dispose();
    drillHeadOffset.add(drillMountYoke, drillGearbox, dustCollar);

    // Drill-Tilt Hydraulic Piston (Stick -> Drill Head)
    buildTelescopingPiston(
        'drill_tilt_piston',
        stickOffset, [0, L.stickTipY * 0.35 + 0.14 * S, L.stickTipZ * 0.35 + 0.12 * S],
        drillHeadOffset, [0, 0.06 * S, 0.14 * S],
        [0.046 * S, 0.028 * S],
        { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // Continuous Rotary Mining Auger (Centered strictly at local [0,0,0] on Y spin axis)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', drillHeadOffset, [0, L.drillHubY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 72, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const augerCoreGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rAuger * 0.96, 0.04 * S],
        [L.rAuger * 0.88, -0.14 * S],
        [L.rAuger * 0.68, -0.46 * S],
        [L.rAuger * 0.38, -0.72 * S],
        [L.rAuger * 0.12, -L.augerLen],
        [0, -L.augerLen]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('mining_auger_core', augerCoreGeo, matDrillSteel)));
    augerCoreGeo.dispose();

    const evalAugerR = (y, t) => L.rAuger * (0.94 - 0.80 * t);
    for (let f = 0; f < 2; f++) {
        const fluteGeo = wrapRibbonOnSurface(evalAugerR, -0.06 * S, -L.augerLen + 0.08 * S, {
            turns: 2.2, samples: 28, thickness: 0.036 * S, width: 0.056 * S, embed: 0.016 * S,
            startDeg: f * 180, profile: 'strap'
        });
        rotorPivot.add(makeMesh(`mining_auger_flute_${f + 1}`, fluteGeo, matCarbide));
        fluteGeo.dispose();
    }

    const toothGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.016 * S, -0.075 * S], [0, -0.09 * S]], 6);
    for (let t = 0; t < 6; t++) {
        const ang = (t / 6) * Math.PI * 2;
        const tooth = makeMesh(`auger_carbide_tooth_${t + 1}`, toothGeo, matCarbide);
        tooth.position.set(Math.cos(ang) * L.rAuger * 0.82, -0.10 * S, Math.sin(ang) * L.rAuger * 0.82);
        tooth.rotation.z = -Math.cos(ang) * 0.28;
        tooth.rotation.x = Math.sin(ang) * 0.28;
        rotorPivot.add(tooth);
    }
    toothGeo.dispose();

    // Sockets & Colliders
    addSocket('driver_seat', turretPivot, [L.cabX, L.cabFloorY + 0.38 * S, L.cabZ - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', drillHeadOffset, [0, L.drillTipY, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_impact', 'vfx_muzzle'] });
    addSocket('vfx_exhaust', turretPivot, [L.exhaustX, L.exhaustTopY, L.exhaustZ], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_excavator_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(boomOffset, { name: 'col_excavator_boom', type: 'box', parentNode: boomOffset, layer: 'vehicle' });
    addAutoCollider(drillHeadOffset, { name: 'col_excavator_drill', type: 'capsule', axis: 'y', parentNode: drillHeadOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rSprocket.toFixed(4)), wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4)) }
    });
}