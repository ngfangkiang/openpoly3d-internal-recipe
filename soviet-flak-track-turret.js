// Asset: soviet_flak_track_turret | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Soviet armored AA half-track with front steered wheels, rear caterpillar tracks, and elevated flak autocannon turret.
export const meta = {
    id: 'soviet_flak_track_turret',
    name: 'Soviet Flak Track Turret',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'recoil_fire', 'tracked_halftrack'],
    sceneTags: ['military', 'soviet', 'flak_track', 'anti_aircraft', 'halftrack', 'turret', 'tracked'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_army_olive', options: ['red_army_olive', 'winter_whitewash', 'parade_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.8, step: 0.2 },
        barrelConfig: { type: 'select', group: 'structure', default: 'twin_flak', options: ['twin_flak', 'quad_flak'] },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Army Twin Flak', values: { colorway: 'red_army_olive', accentColor: '', chassisLength: 4.4, barrelConfig: 'twin_flak', hasRadarDish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Flak', values: { colorway: 'red_army_olive', accentColor: '', chassisLength: 4.0, barrelConfig: 'twin_flak', hasRadarDish: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Quad AA', values: { colorway: 'parade_crimson', accentColor: '', chassisLength: 4.8, barrelConfig: 'quad_flak', hasRadarDish: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Air-Defense', values: { colorway: 'winter_whitewash', accentColor: '#FF9E2C', chassisLength: 4.4, barrelConfig: 'quad_flak', hasRadarDish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winter Assault Quad', values: { colorway: 'winter_whitewash', accentColor: '#FF3B30', chassisLength: 4.2, barrelConfig: 'quad_flak', hasRadarDish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['soviet_heavy_tank', 'military_radar_truck', 'aa_ammo_supply_crate', 'concrete_bunker_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, attachCenteredSpinMesh,
        makeWheelWellChassis, buildVehicleWheel, buildTrackAssembly, buildElevatedTurret,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_army_olive', 'winter_whitewash', 'parade_crimson'], 'red_army_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.0, 4.8, 4.4);
    const barrelConfig = pick(options.barrelConfig, ['twin_flak', 'quad_flak'], 'twin_flak');
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, barrelConfig, hasRadarDish, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_army_olive: { hull: '#4E5D42', armorAlt: '#333C2D', rim: '#44503B', star: '#D62828', light: '#FFB347', optic: '#38E878' },
        winter_whitewash: { hull: '#D4D9D2', armorAlt: '#5C645E', rim: '#7C857E', star: '#C92A2A', light: '#FF9E2C', optic: '#00E5FF' },
        parade_crimson: { hull: '#8B2626', armorAlt: '#2B2F36', rim: '#C89B42', star: '#F4C430', light: '#FFBE0B', optic: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.red_army_olive;
    const lightHex = resolveHex(accentColor, pal.light);
    const opticHex = resolveHex(accentColor, pal.optic);

    const lenS = chassisLength * S;
    const halfLen = lenS * 0.5;
    const L = strictLayout({
        S,
        length: lenS,
        halfLen,
        width: 2.08 * S,
        halfW: 1.04 * S,
        groundClearance: 0.30 * S,
        beltlineY: 1.12 * S,
        deckTopY: 1.14 * S,
        rWheel: 0.44 * S,
        tireW: 0.30 * S,
        frontAxleZ: halfLen - 0.72 * S,
        frontTrackHalfW: 0.94 * S,
        rTrackWheel: 0.34 * S,
        trackW: 0.38 * S,
        trackZFront: 0.14 * S,
        trackZRear: -halfLen + 0.50 * S,
        rearTrackHalfW: 0.96 * S,
        cabFrontZ: halfLen - 0.88 * S,
        cabRearZ: 0.18 * S,
        cabCenterZ: (halfLen - 0.88 * S + 0.18 * S) * 0.5,
        cabRoofY: 1.82 * S,
        cabW: 1.82 * S,
        turretZ: -halfLen * 0.42,
        barrelLen: (barrelConfig === 'quad_flak' ? 1.62 : 1.84) * S,
        rBarrel: (barrelConfig === 'quad_flak' ? 0.036 : 0.048) * S,
        rDrum: 0.21 * S,
        rDish: 0.38 * S
    });

    const matHull = makeMat('mat_flak_hull', 'primary_surface', { color: pal.hull, roughness: 0.62, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle' });
    const matArmorAlt = makeMat('mat_flak_armor_alt', 'secondary_trim', { color: pal.armorAlt, roughness: 0.56, metalness: 0.22, microKind: 'metal', weathering: 'subtle' });
    const matDarkIron = makeMat('mat_flak_iron', 'metal_hardware', { color: '#313740', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBarrelSteel = makeMat('mat_flak_barrel', 'metal_hardware', { color: '#6E7884', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', { color: '#C89B42', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matTire = makeMat('mat_flak_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_flak_rim', 'metal_hardware', { color: pal.rim, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_flak_rotor', 'metal_hardware', { color: '#5A626D', roughness: 0.38, metalness: 0.52, aoAxis: 'radial_x' });
    const matTrackBelt = makeMat('mat_flak_track_belt', 'secondary_trim', { color: '#272B31', roughness: 0.82, metalness: 0.18, microKind: 'metal' });
    const matTrackPad = makeMat('mat_flak_track_pad', 'secondary_trim', { color: '#1A1D22', roughness: 0.90, metalness: 0.02, microKind: 'rubber' });
    const matRadar = makeMat('mat_flak_radar', 'metal_hardware', { color: '#9BA5B0', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y' });
    const matCanvas = makeMat('mat_flak_canvas', 'cloth_accent', { color: '#7D6E52', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_flak_glass', 'glass_clear', { color: '#7BB8C9', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_flak_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_flak_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOptic = makeMat('mat_flak_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.10,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.35, nightEmissive: opticHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const decalSideStar = makeCanvasDecal('decal_flak_star', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.26;
        const cy = h * 0.5;
        const rOut = h * 0.38;
        const rIn = rOut * 0.40;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? rOut : rIn;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = pal.star;
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#F2EFE6';
        ctx.stroke();

        ctx.fillStyle = '#F2EFE6';
        ctx.font = 'bold 118px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('314', w * 0.48, cy + 6, w * 0.46);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04 });

    const decalFrontId = makeCanvasDecal('decal_flak_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2EFE6';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.84, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = pal.star;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AA-04', w * 0.5, h * 0.80, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_army_olive;
        const lx = rHex(applied.accentColor, p.light);
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_flak_hull) matByName.mat_flak_hull.color.set(p.hull);
        if (matByName.mat_flak_armor_alt) matByName.mat_flak_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_flak_rim) matByName.mat_flak_rim.color.set(p.rim);
        if (matByName.mat_flak_headlight) {
            matByName.mat_flak_headlight.color.set(lx);
            setDayEmissive(matByName.mat_flak_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_flak_headlight, lx, 1.55);
        }
        if (matByName.mat_flak_optic) {
            matByName.mat_flak_optic.color.set(ox);
            setDayEmissive(matByName.mat_flak_optic, ox, 0.35);
            setNightEmissive(matByName.mat_flak_optic, ox, 1.40);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Lower Armored Hull with Carved Front Wheel Arches
    const hullGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width * 0.84,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: 0.96 * S,
        trunkLength: 0.40 * S,
        bevel: 0.032 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW }
        ]
    });
    const hullMesh = markNamedPart(makeMesh('flak_lower_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Rear Fighting Deck Armored Side Walls (flush with track fenders)
    const deckLen = L.cabRearZ - (-L.halfLen + 0.08 * S);
    const deckCenterZ = (L.cabRearZ + (-L.halfLen + 0.08 * S)) * 0.5;
    const deckUpper = markNamedPart(makeMesh('rear_fighting_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.30 * S, deckLen, 0.025 * S, 2, 2.4)), matHull));
    deckUpper.position.set(0, L.deckTopY - 0.14 * S, deckCenterZ);
    chassisPivot.add(deckUpper);

    // Front Armored Hood & Sloped Glacis
    const hoodNose = makeMesh('armored_hood_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, 0.42 * S, 0.84 * S, 0.028 * S, 2, 2.4, 0.92)), matHull);
    hoodNose.position.set(0, L.beltlineY + 0.04 * S, L.frontAxleZ + 0.08 * S);
    const radiatorGrille = makeMesh('armored_radiator_grille', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.08 * S, 0.028 * S, 0.042 * S, 0.008 * S), matArmorAlt);
    radiatorGrille.position.set(0, L.groundClearance + 0.48 * S, L.halfLen - 0.02 * S);
    const frontBumper = makeMesh('heavy_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.16 * S, 0.20 * S, 0.022 * S, 2, 2.4)), matDarkIron);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfLen + 0.05 * S);
    chassisPivot.add(hoodNose, radiatorGrille, frontBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.14 * S, 0.018 * S, 2, 2.4), matDarkIron);
        towHook.position.set(sgn * 0.52 * S, L.groundClearance + 0.12 * S, L.halfLen + 0.14 * S);
        const frontFender = makeMesh(`front_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.07 * S, 0.96 * S, 0.016 * S, 2, 2.4)), matArmorAlt);
        frontFender.position.set(sgn * (L.frontTrackHalfW - 0.02 * S), L.rWheel * 2 + 0.09 * S, L.frontAxleZ);
        const trackSkirt = makeMesh(`track_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.08 * S, 0.10 * S, (L.trackZFront - L.trackZRear) + L.rTrackWheel * 2 + 0.18 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
        trackSkirt.position.set(sgn * L.rearTrackHalfW, L.rTrackWheel * 2 + 0.14 * S, (L.trackZFront + L.trackZRear) * 0.5);
        const mudFlap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.trackW + 0.02 * S, 0.24 * S, 0.04 * S, 0.008 * S, 1, 2.6), matDarkIron);
        mudFlap.position.set(sgn * L.rearTrackHalfW, L.rTrackWheel + 0.12 * S, -L.halfLen - 0.01 * S);
        chassisPivot.add(towHook, frontFender, trackSkirt, mudFlap);
    }

    // 2. Sloped Armored Soviet Cab (Forward of Fighting Deck)
    const cabLen = L.cabFrontZ - L.cabRearZ;
    const cabH = L.cabRoofY - L.beltlineY;
    const cabBody = markNamedPart(makeMesh('armored_cab_casemate', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, cabH, cabLen, 0.04 * S, 2, 2.3, 0.88)), matHull));
    cabBody.position.set(0, L.beltlineY + cabH * 0.48, L.cabCenterZ);
    const cabRoof = makeMesh('armored_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.86, 0.08 * S, cabLen * 0.86, 0.02 * S, 2, 2.4)), matArmorAlt);
    cabRoof.position.set(0, L.cabRoofY + 0.02 * S, L.cabCenterZ);
    const visorFrame = makeMesh('cab_visor_frame', makeRecessedPanel(L.cabW * 0.74, 0.26 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.010 * S), matArmorAlt);
    visorFrame.position.set(0, L.beltlineY + cabH * 0.56, L.cabFrontZ - 0.02 * S);
    const visorGlass = makeMesh('cab_ballistic_glass', makeRoundedBox(L.cabW * 0.64, 0.16 * S, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    visorGlass.position.set(0, L.beltlineY + cabH * 0.56, L.cabFrontZ + 0.012 * S);
    const browShield = makeMesh('cab_brow_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.055 * S, 0.16 * S, 0.012 * S, 2, 2.5)), matHull);
    browShield.position.set(0, L.beltlineY + cabH * 0.76, L.cabFrontZ + 0.05 * S);
    browShield.rotation.x = 0.24;
    const cupolaGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.08 * S], [0.20 * S, 0.11 * S], [0, 0.11 * S]], 12);
    const commanderHatch = makeMesh('cab_commander_hatch', cupolaGeo, matArmorAlt);
    commanderHatch.position.set(0.34 * S, L.cabRoofY + 0.05 * S, L.cabCenterZ - 0.06 * S);
    cupolaGeo.dispose();
    chassisPivot.add(cabBody, cabRoof, visorFrame, visorGlass, browShield, commanderHatch);

    // Side Cab Doors & Vision Slits
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideDoor = makeMesh(`cab_side_door_${tag}`, makeRecessedPanel(0.06 * S, cabH * 0.82, cabLen * 0.66, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmorAlt);
        sideDoor.position.set(sgn * (L.cabW * 0.47), L.beltlineY + cabH * 0.46, L.cabCenterZ);
        const sideSlit = makeMesh(`cab_side_slit_${tag}`, makeRoundedBox(0.03 * S, 0.11 * S, 0.30 * S, 0.006 * S, 1, 2.6), matGlass, false);
        sideSlit.position.set(sgn * (L.cabW * 0.485), L.beltlineY + cabH * 0.62, L.cabCenterZ + 0.04 * S);
        chassisPivot.add(sideDoor, sideSlit);
    }

    // Asymmetric Military Stowage (Outside 360° Turret Sweep Cylinder)
    const jerryCan = makeMesh('side_jerrycan_l', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.38 * S, 0.30 * S, 0.026 * S, 2, 2.4)), matArmorAlt);
    jerryCan.position.set(L.halfW - 0.02 * S, L.deckTopY - 0.14 * S, L.cabRearZ + 0.24 * S);
    const jerryStrap = makeMesh('side_jerrycan_strap_l', makeRoundedBox(0.18 * S, 0.05 * S, 0.32 * S, 0.008 * S, 1, 2.6), matDarkIron);
    jerryStrap.position.set(L.halfW - 0.02 * S, L.deckTopY - 0.14 * S, L.cabRearZ + 0.24 * S);
    const tarpGeo = makeLatheProfile([[0, -0.34 * S], [0.11 * S, -0.34 * S], [0.12 * S, 0], [0.11 * S, 0.34 * S], [0, 0.34 * S]], 10);
    tarpGeo.rotateX(Math.PI * 0.5);
    const rolledTarp = makeMesh('side_rolled_tarp_r', tarpGeo, matCanvas);
    rolledTarp.position.set(-(L.halfW - 0.04 * S), L.deckTopY + 0.04 * S, L.cabRearZ + 0.26 * S);
    tarpGeo.dispose();
    const antBase = makeMesh('radio_antenna_base_r', makeRoundedBox(0.10 * S, 0.14 * S, 0.10 * S, 0.018 * S, 2, 2.5), matDarkIron);
    antBase.position.set(-(L.cabW * 0.42), L.cabRoofY + 0.08 * S, L.cabFrontZ - 0.12 * S);
    const antWhip = makeStrutBetween('radio_whip_antenna_r', [-(L.cabW * 0.42), L.cabRoofY + 0.12 * S, L.cabFrontZ - 0.12 * S], [-(L.cabW * 0.46), L.cabRoofY + 1.18 * S, L.cabFrontZ - 0.22 * S], [0.016 * S, 0.006 * S], matDarkIron, { parent: chassisPivot });
    chassisPivot.add(jerryCan, jerryStrap, rolledTarp, antBase);
    void antWhip;

    // Rear Exhaust Stacks, Rear Access Doors & Military Lights
    const exhaustGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.52 * S], [0.040 * S, 0.56 * S], [0, 0.56 * S]], 10);
    const hlGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.095 * S, 0.13 * S], [0, 0.13 * S]], 10);
    hlGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhaust = makeMesh(`exhaust_stack_${tag}`, exhaustGeo, matDarkIron);
        exhaust.position.set(sgn * (L.width * 0.36), L.groundClearance + 0.16 * S, -L.halfLen - 0.03 * S);
        const rearDoor = makeMesh(`rear_ammo_door_${tag}`, makeRecessedPanel(0.42 * S, 0.56 * S, 0.07 * S, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }), matArmorAlt);
        rearDoor.position.set(sgn * 0.24 * S, L.groundClearance + 0.46 * S, -L.halfLen + 0.02 * S);
        const hlHousing = makeMesh(`headlight_housing_${tag}`, hlGeo, matDarkIron);
        hlHousing.position.set(sgn * 0.68 * S, L.beltlineY - 0.08 * S, L.halfLen - 0.06 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.03 * S, 0.03 * S, 2, 2.4), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, L.beltlineY - 0.08 * S, L.halfLen + 0.075 * S);
        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.06 * S, 0.014 * S, 2, 2.5), matDarkIron);
        tlHousing.position.set(sgn * 0.66 * S, L.deckTopY - 0.10 * S, -L.halfLen - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.deckTopY - 0.10 * S, -L.halfLen - 0.042 * S);
        chassisPivot.add(exhaust, rearDoor, hlHousing, hlLens, tlHousing, tlLens);
    }
    exhaustGeo.dispose();
    hlGeo.dispose();

    // 3. Front Steered Off-Road Wheels & Axle
    makeStrutBetween('front_axle_shaft', [-L.frontTrackHalfW, L.rWheel, L.frontAxleZ], [L.frontTrackHalfW, L.rWheel, L.frontAxleZ], 0.06 * S, matDarkIron, { parent: chassisPivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.frontTrackHalfW, L.rWheel, L.frontAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
        }));
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${side}`, wheelPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matDarkIron });
    }

    // 4. Rear Armored Caterpillar Tracks + Drive Sprockets & Road Wheels
    const sprocketGeo = makeLatheProfile([[0, -L.trackW * 0.44], [L.rTrackWheel * 0.86, -L.trackW * 0.44], [L.rTrackWheel * 0.86, L.trackW * 0.44], [0, L.trackW * 0.44]], 12);
    sprocketGeo.rotateZ(Math.PI * 0.5);
    const roadWheelGeo = makeLatheProfile([[0, -L.trackW * 0.42], [L.rTrackWheel * 0.72, -L.trackW * 0.42], [L.rTrackWheel * 0.72, L.trackW * 0.42], [0, L.trackW * 0.42]], 12);
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    makeStrutBetween('rear_drive_axle', [-L.rearTrackHalfW, L.rTrackWheel, L.trackZRear], [L.rearTrackHalfW, L.rTrackWheel, L.trackZRear], 0.065 * S, matDarkIron, { parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackX = sgn * L.rearTrackHalfW;
        const trackGrp = buildTrackAssembly(
            `track_${side}`, chassisPivot, L.trackZFront, L.trackZRear, L.rTrackWheel, L.rTrackWheel,
            L.trackW, 0.065 * S, 12, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = trackX;

        const drivePivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [trackX, L.rTrackWheel, L.trackZRear], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        drivePivot.add(makeMesh(`drive_sprocket_${side}`, sprocketGeo, matRim));

        const midZ1 = L.trackZRear + (L.trackZFront - L.trackZRear) * 0.34;
        const midZ2 = L.trackZRear + (L.trackZFront - L.trackZRear) * 0.68;
        for (const [idx, rz] of [midZ1, midZ2, L.trackZFront].entries()) {
            const rw = makeMesh(`road_wheel_${side}_${idx + 1}`, roadWheelGeo, matRim);
            rw.position.set(trackX, L.rTrackWheel, rz);
            chassisPivot.add(rw);
        }
    }
    sprocketGeo.dispose();
    roadWheelGeo.dispose();

    // 5. Elevated Rotary Soviet Flak Turret (Self-Shot-Safe over Armored Cab)
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.deckTopY,
        turretZ: L.turretZ,
        cockpitRoofY: L.cabRoofY,
        driverSeatTopY: L.cabRoofY - 0.14 * S,
        driverSeatZ: L.cabCenterZ,
        barrelOffsetZ: 0.16 * S,
        trunnionHeight: 0.46 * S,
        cradleHalfW: 0.44 * S,
        recoilStroke: 0.24 * S
    }, { frame: matDarkIron, trim: matArmorAlt, armor: matHull });

    const { turretYaw, barrelPitch, recoilPivot, cradleInnerHalfW } = turret;
    markNamedPart(turretYaw);
    markNamedPart(barrelPitch);
    markNamedPart(recoilPivot);

    // Armored Turret Cheek Shields & Counterweight Bustle on turretYaw
    const shieldPts = [
        [-0.44 * S, 0.02 * S],
        [0.44 * S, 0.02 * S],
        [0.34 * S, 0.56 * S],
        [-0.36 * S, 0.52 * S]
    ];
    const cheekShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.075 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shield = makeMesh(`turret_cheek_shield_${tag}`, cheekShieldGeo, matHull);
        shield.position.set(sgn * (cradleInnerHalfW + 0.095 * S), 0.02 * S, 0.02 * S);
        turretYaw.add(shield);
    }
    cheekShieldGeo.dispose();

    const bustleBox = markNamedPart(makeMesh('turret_ammo_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.42 * S, 0.54 * S, 0.028 * S, 2, 2.3)), matHull));
    bustleBox.position.set(0, 0.24 * S, -0.58 * S);
    const bustleLid = makeMesh('turret_bustle_lid', makeRoundedBox(0.84 * S, 0.06 * S, 0.46 * S, 0.014 * S, 2, 2.4), matArmorAlt);
    bustleLid.position.set(0, 0.47 * S, -0.58 * S);
    const opticHousing = makeMesh('aa_targeting_optic_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.26 * S, 0.02 * S, 2, 2.4)), matArmorAlt);
    opticHousing.position.set(-(cradleInnerHalfW + 0.16 * S), 0.48 * S, 0.16 * S);
    const opticLens = makeMesh('aa_targeting_optic_lens', makeRoundedBox(0.12 * S, 0.12 * S, 0.03 * S, 0.018 * S, 2, 2.4), matOptic, false);
    opticLens.position.set(-(cradleInnerHalfW + 0.16 * S), 0.48 * S, 0.295 * S);
    const rearBeacon = makeMesh('turret_warning_beacon', makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.024 * S, 2, 2.4), matTailLight, false);
    rearBeacon.position.set(-0.30 * S, 0.54 * S, -0.74 * S);
    turretYaw.add(bustleBox, bustleLid, opticHousing, opticLens, rearBeacon);

    // Optional Rotating AA Fire-Control Radar Dish on Turret Bustle
    if (hasRadarDish) {
        const radarMast = makeMesh('radar_mast', makeRoundedBox(0.10 * S, 0.34 * S, 0.10 * S, 0.016 * S, 2, 2.5), matDarkIron);
        radarMast.position.set(0.26 * S, 0.62 * S, -0.66 * S);
        turretYaw.add(radarMast);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', turretYaw, [0.26 * S, 0.80 * S, -0.66 * S], {
            role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));
        const dishGroup = makeOffsetGroup(radarPivot, 'radar_dish_offset', [0.16, 0, 0], [0, 0, 0]);
        const dishGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0.01 * S], [L.rDish * 0.65, 0.06 * S], [L.rDish, 0.14 * S],
            [L.rDish, 0.17 * S], [L.rDish * 0.60, 0.09 * S], [0, 0.035 * S]
        ], 14, [1.0, 1.0, 0.62]);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = makeMesh('aa_radar_dish', dishGeo, matRadar);
        const feedHorn = makeStrutBetween('aa_radar_feed_horn', [0, 0, 0.02 * S], [0, 0.02 * S, 0.24 * S], [0.022 * S, 0.012 * S], matDarkIron, { parent: dishGroup });
        const feedTip = makeMesh('aa_radar_feed_tip', makeRoundedBox(0.055 * S, 0.055 * S, 0.065 * S, 0.012 * S, 1, 2.5), matBrass);
        feedTip.position.set(0, 0.02 * S, 0.25 * S);
        dishGroup.add(dishMesh, feedTip);
        attachCenteredSpinMesh(radarPivot, dishGroup, 'y', { autoRecenter: false });
        dishGeo.dispose();
        void feedHorn;
    }

    // Breech Receiver, Gun Mantlet & Twin Side Drum Magazines on barrelPitch
    const receiverW = Math.min(cradleInnerHalfW * 1.72, 0.68 * S);
    const receiver = markNamedPart(makeMesh('flak_breech_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.34 * S, 0.72 * S, 0.028 * S, 2, 2.4)), matDarkIron));
    receiver.position.set(0, 0.02 * S, -0.06 * S);
    const frontMantlet = makeMesh('flak_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(receiverW * 1.08, 0.38 * S, 0.14 * S, 0.024 * S, 2, 2.4)), matArmorAlt);
    frontMantlet.position.set(0, 0.02 * S, 0.30 * S);
    const topSightRail = makeMesh('flak_top_sight_rail', makeRoundedBox(0.14 * S, 0.06 * S, 0.58 * S, 0.012 * S, 1, 2.6), matBrass);
    topSightRail.position.set(0, 0.21 * S, -0.02 * S);
    barrelPitch.add(receiver, frontMantlet, topSightRail);

    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum, 0], [L.rDrum, 0.17 * S], [L.rDrum * 0.88, 0.20 * S], [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`ammo_drum_${tag}`, drumGeo, matArmorAlt);
        drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        drum.position.set(sgn * (receiverW * 0.5 + 0.01 * S), 0.04 * S, -0.14 * S);
        barrelPitch.add(drum);
    }
    drumGeo.dispose();

    // Twin or Quad Flak Autocannon Barrels on recoilPivot
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.48, 0], [L.rBarrel * 1.42, L.barrelLen * 0.36],
        [L.rBarrel * 1.08, L.barrelLen * 0.38], [L.rBarrel * 0.96, L.barrelLen * 0.88],
        [L.rBarrel * 1.52, L.barrelLen * 0.92], [L.rBarrel * 1.72, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen], [0, L.barrelLen * 0.96]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);

    const barrelOffsets = barrelConfig === 'quad_flak'
        ? [[-0.17 * S, 0.09 * S], [0.17 * S, 0.09 * S], [-0.17 * S, -0.08 * S], [0.17 * S, -0.08 * S]]
        : [[-0.15 * S, 0.02 * S], [0.15 * S, 0.02 * S]];

    for (const [idx, [bx, by]] of barrelOffsets.entries()) {
        const barrelMesh = makeMesh(`flak_barrel_${idx + 1}`, barrelGeo, matBarrelSteel);
        barrelMesh.position.set(bx, by, 0.20 * S);
        recoilPivot.add(barrelMesh);
    }
    barrelGeo.dispose();

    const clampH = barrelConfig === 'quad_flak' ? 0.28 * S : 0.14 * S;
    const barrelClamp = makeMesh('flak_barrel_clamp', makeRoundedBox(0.46 * S, clampH, 0.10 * S, 0.016 * S, 2, 2.5), matDarkIron);
    barrelClamp.position.set(0, barrelConfig === 'quad_flak' ? 0.005 * S : 0.02 * S, 0.20 * S + L.barrelLen * 0.44);
    recoilPivot.add(barrelClamp);

    // 6. Mount 512px Soviet Military Stencils
    mountSurfaceDecal('decal_hull_star_l', deckUpper, decalSideStar, [0.84 * S, 0.42 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.06 * S, 0]
    });
    mountSurfaceDecal('decal_hull_star_r', deckUpper, decalSideStar, [0.84 * S, 0.42 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.06 * S, 0]
    });
    mountSurfaceDecal('decal_cab_front_id', hoodNose, decalFrontId, [0.42 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.04 * S]
    });

    // 7. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.34 * S, L.beltlineY + 0.14 * S, L.cabCenterZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0.02 * S, 0.20 * S + L.barrelLen + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYaw, [0, 0.54 * S, -0.44 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_flak_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_flak_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider(barrelPitch, { name: 'col_flak_barrels', type: 'box', parentNode: barrelPitch, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.trackZRear).toFixed(4))
        }
    });
}