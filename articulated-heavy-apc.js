// Asset: articulated_heavy_apc | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle (6x6 Articulated APC)
// Features: Dual-hull articulated hitch + coupled steering pistons, 6x6 wheels, elevated 30mm RWS turret, rear hydraulic ramp.

export const meta = {
    id: 'articulated_heavy_apc',
    name: 'Articulated Six-Wheeled Heavy Armored APC',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_weapon', 'openable_ramp', 'articulated_steering'],
    sceneTags: ['vehicle', 'military', 'apc', 'armored', 'six_wheeled', 'articulated', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'urban_slate', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.9, max: 5.9, step: 0.25 },
        hasRemoteTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical 6x6', values: { colorway: 'olive_drab', accentColor: '', hullLength: 5.4, hasRemoteTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Carrier', values: { colorway: 'desert_sand', accentColor: '', hullLength: 4.9, hasRemoteTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Assault Ramp Open', values: { colorway: 'urban_slate', accentColor: '', hullLength: 5.9, hasRemoteTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Urban Patrol', values: { colorway: 'urban_slate', accentColor: '#00E5FF', hullLength: 5.65, hasRemoteTurret: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Command Carrier', values: { colorway: 'arctic_camo', accentColor: '#FF9E2C', hullLength: 5.15, hasRemoteTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_command_tank', 'tactical_recon_buggy', 'mobile_radar_truck', 'armored_logistics_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, buildTelescopingPiston, buildElevatedTurret,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_slate', 'arctic_camo'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.9, 5.9, 5.4);
    const hasRemoteTurret = options.hasRemoteTurret !== undefined ? Boolean(options.hasRemoteTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasRemoteTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4F5D46', secondary: '#3B4535', trim: '#252A2E', rim: '#5A6652', cloth: '#6E634B', optic: '#00E5FF', stripe: '#D4A24C', unit: 'APC-06' },
        desert_sand: { armor: '#C2A87E', secondary: '#9B8460', trim: '#2E2B27', rim: '#8C7A5B', cloth: '#6B563E', optic: '#FF9E2C', stripe: '#3A3228', unit: 'DES-64' },
        urban_slate: { armor: '#4A525C', secondary: '#333A42', trim: '#1F2329', rim: '#697380', cloth: '#3E4652', optic: '#00E5FF', stripe: '#E07A2F', unit: 'URB-09' },
        arctic_camo: { armor: '#D6DEE6', secondary: '#8E9AA6', trim: '#283038', rim: '#7C8794', cloth: '#54626F', optic: '#FF9E2C', stripe: '#C93B4B', unit: 'ARC-12' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const opticHex = resolveHex(accentColor, pal.optic);

    const totalLen = hullLength * S;
    const hitchGap = 0.24 * S;
    const frontLen = totalLen * 0.38;
    const rearLen = totalLen - frontLen - hitchGap;
    const frontHullFrontZ = totalLen * 0.5;
    const frontHullRearZ = frontHullFrontZ - frontLen;
    const frontHullCenterZ = (frontHullFrontZ + frontHullRearZ) * 0.5;
    const hitchZ = frontHullRearZ - hitchGap * 0.5;
    const rearHullFrontZ = frontHullRearZ - hitchGap;
    const rearHullRearZ = -totalLen * 0.5;
    const rearHullCenterZ = (rearHullFrontZ + rearHullRearZ) * 0.5;
    const frontAxleZ = frontHullCenterZ + 0.08 * S;
    const midAxleZ = rearHullCenterZ + rearLen * 0.235;
    const rearAxleZ = rearHullCenterZ - rearLen * 0.235;

    const L = strictLayout({
        S, length: totalLen, width: 2.26 * S, groundClearance: 0.38 * S,
        beltlineY: 1.24 * S, roofY: 1.88 * S, rWheel: 0.48 * S, tireW: 0.38 * S,
        trackHalfW: 1.00 * S, hitchGap, frontLen, rearLen,
        frontHullFrontZ, frontHullRearZ, frontHullCenterZ,
        hitchZ, hitchY: 0.78 * S,
        rearHullFrontZ, rearHullRearZ, rearHullCenterZ,
        frontAxleZ, midAxleZ, rearAxleZ,
        hasRemoteTurret
    });

    const roughArmor = roleProfile?.roughnessLadder?.armorOrPaint ?? 0.62;
    const matArmor = makeMat('mat_apc_armor', 'primary_surface', { color: pal.armor, roughness: roughArmor, metalness: 0.16, microKind: 'panel_lines' });
    const matArmorSub = makeMat('mat_apc_armor_sub', 'secondary_trim', { color: pal.secondary, roughness: 0.70, metalness: 0.12, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_apc_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'carbon_weave' });
    const matMetal = makeMat('mat_apc_metal', 'metal_hardware', { color: '#58626E', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matChrome = makeMat('mat_apc_chrome', 'metal_hardware', { color: '#D2DCE6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_apc_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_apc_rim', 'metal_hardware', { color: pal.rim, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_apc_rotor', 'metal_hardware', { color: '#69727E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_apc_caliper', 'primary_surface', { color: '#B84A39', roughness: 0.32, metalness: 0.22, aoAxis: 'radial_x' });
    const matCloth = makeMat('mat_apc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_apc_glass', 'glass_clear', { color: '#7BB8CC', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_apc_headlight', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF0C8', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF0C8', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF0C8', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matOptic = makeMat('mat_apc_optic', 'emissive_core', {
        color: opticHex, roughness: 0.10, metalness: 0.10,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.32, nightEmissive: opticHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_apc_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('mat_apc_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.16, h * 0.68);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unit, w * 0.28, h * 0.44, w * 0.66);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.28, h * 0.70, w * 0.58, h * 0.10);
    }, { width: 512, height: 192, roughness: 0.68, metalness: 0.05 });

    const roofDecalMat = makeCanvasDecal('mat_apc_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F5F8';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.82, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('6X6', w * 0.50, h * 0.84, w * 0.64);
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_apc_armor) matByName.mat_apc_armor.color.set(p.armor);
        if (matByName.mat_apc_armor_sub) matByName.mat_apc_armor_sub.color.set(p.secondary);
        if (matByName.mat_apc_rim) matByName.mat_apc_rim.color.set(p.rim);
        if (matByName.mat_apc_cloth) matByName.mat_apc_cloth.color.set(p.cloth);
        if (matByName.mat_apc_optic) {
            matByName.mat_apc_optic.color.set(ox);
            setDayEmissive(matByName.mat_apc_optic, ox, 0.32);
            setNightEmissive(matByName.mat_apc_optic, ox, 1.45);
        }
    });

    // ---- 1. Single-Root Kinematic Tree: Front Tractor Module (chassis_pivot) ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const frontLowerGeo = makeWheelWellChassis({
        length: L.frontLen, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.16 * S, hoodLength: 0.58 * S, trunkSlopeDrop: 0.02 * S, trunkLength: 0.14 * S,
        axles: [{ z: L.frontAxleZ - L.frontHullCenterZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }]
    });
    const frontLowerMesh = markNamedPart(makeMesh('apc_front_lower_hull', frontLowerGeo, matArmor));
    frontLowerMesh.position.set(0, 0, L.frontHullCenterZ);
    chassisPivot.add(frontLowerMesh);
    frontLowerGeo.dispose();

    const upperH = L.roofY - L.beltlineY;
    const frontUpperProfile = [
        [L.frontHullRearZ + 0.03 * S, L.beltlineY - 0.04 * S],
        [L.frontHullFrontZ - 0.24 * S, L.beltlineY - 0.04 * S],
        [L.frontHullFrontZ - 0.68 * S, L.roofY],
        [L.frontHullRearZ + 0.08 * S, L.roofY]
    ];
    const frontUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontUpperProfile, L.width * 0.84, 0.04 * S, { axis: 'x', bevelSegments: 2 }));
    const frontUpperMesh = markNamedPart(makeMesh('apc_front_upper_cab', frontUpperGeo, matArmor));
    chassisPivot.add(frontUpperMesh);
    frontUpperGeo.dispose();

    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.12 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matArmorSub);
    frontSkid.position.set(0, L.groundClearance + 0.06 * S, L.frontHullFrontZ - 0.06 * S);
    frontSkid.rotation.x = -0.34;
    const frontBumper = makeMesh('front_bullbar_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.24 * S, L.frontHullFrontZ + 0.04 * S);
    const frontGrille = makeMesh('front_armor_louvers', makeRecessedPanel(L.width * 0.54, 0.28 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.56 * S, L.frontHullFrontZ - 0.01 * S);
    chassisPivot.add(frontSkid, frontBumper, frontGrille);

    const windshieldBay = makeMesh('driver_windshield_bay', makeRecessedPanel(L.width * 0.68, 0.34 * S, 0.10 * S, 0.032 * S, 0.052 * S, 0.008 * S), matTrim);
    windshieldBay.position.set(0, L.beltlineY + upperH * 0.46, L.frontHullFrontZ - 0.46 * S);
    windshieldBay.rotation.x = -0.58;
    const windshieldGlass = makeMesh('driver_ballistic_glass', makeRoundedBox(L.width * 0.58, 0.24 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlass, false);
    windshieldGlass.position.set(0, L.beltlineY + upperH * 0.46, L.frontHullFrontZ - 0.47 * S);
    windshieldGlass.rotation.x = -0.58;
    const windshieldDivider = makeMesh('windshield_center_pillar', makeRoundedBox(0.065 * S, 0.32 * S, 0.07 * S, 0.01 * S, 1, 2.4), matArmorSub);
    windshieldDivider.position.set(0, L.beltlineY + upperH * 0.46, L.frontHullFrontZ - 0.44 * S);
    windshieldDivider.rotation.x = -0.58;
    chassisPivot.add(windshieldBay, windshieldGlass, windshieldDivider);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.10 * S, 0.02 * S, 0.038 * S, 0.008 * S), matTrim);
        hlPod.position.set(sgn * 0.78 * S, L.groundClearance + 0.56 * S, L.frontHullFrontZ + 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.078 * S, 0.028 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.56 * S, L.frontHullFrontZ + 0.048 * S);
        const shackle = makeMesh(`tow_shackle_${tag}`, new THREE.TorusGeometry(0.068 * S, 0.022 * S, 6, 12), matMetal);
        shackle.rotation.y = Math.PI * 0.5;
        shackle.position.set(sgn * 0.62 * S, L.groundClearance + 0.24 * S, L.frontHullFrontZ + 0.15 * S);
        const sideVision = makeMesh(`front_side_slit_${tag}`, makeRecessedPanel(0.08 * S, 0.22 * S, 0.44 * S, 0.022 * S, 0.038 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVision.position.set(sgn * (L.width * 0.42 + 0.01 * S), L.beltlineY + upperH * 0.48, L.frontHullCenterZ - 0.12 * S);
        chassisPivot.add(hlPod, hlLens, shackle, sideVision);
    }

    // Front hull hero asymmetry: Left (+X) exhaust stack + heat shield; Right (-X) jerrycan + pioneer rack
    const exhaustStack = makeMesh('exhaust_stack_l', makeTaperedTube([
        [L.width * 0.46, L.beltlineY - 0.04 * S, L.frontHullRearZ + 0.28 * S],
        [L.width * 0.50, L.beltlineY + 0.28 * S, L.frontHullRearZ + 0.24 * S],
        [L.width * 0.48, L.roofY + 0.14 * S, L.frontHullRearZ + 0.20 * S],
        [L.width * 0.54, L.roofY + 0.24 * S, L.frontHullRearZ + 0.14 * S]
    ], [0.065 * S, 0.062 * S, 0.058 * S, 0.052 * S], 10, 8), matMetal);
    const heatShield = makeMesh('exhaust_heat_shield_l', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.52 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matTrim);
    heatShield.position.set(L.width * 0.50, L.beltlineY + 0.34 * S, L.frontHullRearZ + 0.24 * S);
    const jerryCan = makeMesh('jerrycan_rack_r', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.32 * S, 0.024 * S, 2, 2.5)), matArmorSub);
    jerryCan.position.set(-L.width * 0.48, L.beltlineY + 0.24 * S, L.frontHullRearZ + 0.36 * S);
    const frontEngineGrille = makeMesh('front_deck_grille', makeRecessedPanel(0.76 * S, 0.07 * S, 0.44 * S, 0.025 * S, 0.036 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    frontEngineGrille.position.set(-0.34 * S, L.roofY + 0.012 * S, L.frontHullRearZ + 0.46 * S);
    chassisPivot.add(exhaustStack, heatShield, jerryCan, frontEngineGrille);

    // Driver roof hatch (articulated pivot on front roof)
    const driverHatchPivot = markNamedPart(mountPivotAtLocal('driver_hatch_pivot', chassisPivot, [0.38 * S, L.roofY + 0.03 * S, L.frontHullRearZ + 0.28 * S], {
        role: 'roof_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const driverHatchOff = makeOffsetGroup(driverHatchPivot, 'driver_hatch_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const driverHatchLid = makeMesh('driver_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.07 * S, 0.48 * S, 0.02 * S, 2, 2.4)), matArmorSub);
    driverHatchLid.position.set(0, 0.02 * S, 0.24 * S);
    driverHatchOff.add(driverHatchLid);

    // ---- 2. Articulated Waist Joint & Rear Troop Module (rear_hull_pivot) ----
    const rearHullPivot = markNamedPart(mountPivotAtLocal('rear_hull_pivot', chassisPivot, [0, L.hitchY, L.hitchZ], {
        role: 'articulated_hitch', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-12, 12] }
    }));
    const rearHullHost = makeOffsetGroup(rearHullPivot, 'rear_hull_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const rBellowsOuter = 0.36 * S;
    const rBellowsInner = 0.28 * S;
    const bHalf = (L.hitchGap * 0.5) + 0.06 * S;
    const bellowsGeo = makeLatheProfile([
        [0, -bHalf], [rBellowsInner, -bHalf], [rBellowsOuter, -bHalf * 0.65],
        [rBellowsInner, -bHalf * 0.3], [rBellowsOuter, 0], [rBellowsInner, bHalf * 0.3],
        [rBellowsOuter, bHalf * 0.65], [rBellowsInner, bHalf], [0, bHalf]
    ], 14);
    bellowsGeo.rotateX(Math.PI * 0.5);
    const bellowsMesh = makeMesh('articulated_waist_bellows', bellowsGeo, matTrim);
    bellowsMesh.position.set(0, L.hitchY, L.hitchZ);
    const kingpinHousing = makeMesh('articulated_kingpin_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.46 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matMetal);
    kingpinHousing.position.set(0, L.hitchY - 0.14 * S, L.hitchZ);
    chassisPivot.add(bellowsMesh, kingpinHousing);
    bellowsGeo.dispose();

    // Twin coupled hydraulic articulation steering pistons bridging chassis_pivot -> rearHullHost
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `artic_steer_piston_${tag}`,
            chassisPivot, [sgn * 0.58 * S, L.hitchY - 0.06 * S, L.frontHullRearZ + 0.14 * S],
            rearHullHost, [sgn * 0.58 * S, -0.06 * S, L.rearHullFrontZ - L.hitchZ - 0.14 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 1.8 }
        );
    }

    // Rear Lower Hull (2 Rear Axles with Arch Cutouts)
    const rearLowerGeo = makeWheelWellChassis({
        length: L.rearLen, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.02 * S, hoodLength: 0.14 * S, trunkSlopeDrop: 0.06 * S, trunkLength: 0.22 * S,
        axles: [
            { z: L.midAxleZ - L.rearHullCenterZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ - L.rearHullCenterZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }
        ]
    });
    const rearLowerMesh = markNamedPart(makeMesh('apc_rear_lower_hull', rearLowerGeo, matArmor));
    rearLowerMesh.position.set(0, -L.hitchY, L.rearHullCenterZ - L.hitchZ);
    rearHullHost.add(rearLowerMesh);
    rearLowerGeo.dispose();

    // Rear Upper Troop Hull
    const rearFrontLocalZ = L.rearHullFrontZ - L.hitchZ;
    const rearBackLocalZ = L.rearHullRearZ - L.hitchZ;
    const rearUpperProfile = [
        [rearBackLocalZ + 0.06 * S, L.beltlineY - 0.04 * S - L.hitchY],
        [rearFrontLocalZ - 0.04 * S, L.beltlineY - 0.04 * S - L.hitchY],
        [rearFrontLocalZ - 0.14 * S, L.roofY - L.hitchY],
        [rearBackLocalZ + 0.18 * S, L.roofY - L.hitchY]
    ];
    const rearUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearUpperProfile, L.width * 0.86, 0.04 * S, { axis: 'x', bevelSegments: 2 }));
    const rearUpperMesh = markNamedPart(makeMesh('apc_rear_upper_hull', rearUpperGeo, matArmor));
    rearHullHost.add(rearUpperMesh);
    rearUpperGeo.dispose();

    // Side reactive armor (ERA) blocks & recessed firing ports
    const eraCount = 4;
    const eraSpan = L.rearLen * 0.72;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < eraCount; i++) {
            const zOff = (L.rearHullCenterZ - L.hitchZ) + ((i / (eraCount - 1)) - 0.5) * eraSpan;
            const eraBlock = makeMesh(`era_armor_${tag}_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.34 * S, eraSpan / eraCount * 0.84, 0.016 * S, 2, 2.5)), matArmorSub);
            eraBlock.position.set(sgn * (L.width * 0.46 + 0.01 * S), L.beltlineY + upperH * 0.42 - L.hitchY, zOff);
            rearHullHost.add(eraBlock);
        }
        const portPanel = makeMesh(`troop_firing_port_${tag}`, makeRecessedPanel(0.08 * S, 0.18 * S, 0.54 * S, 0.022 * S, 0.036 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        portPanel.position.set(sgn * (L.width * 0.43 + 0.06 * S), L.beltlineY + upperH * 0.76 - L.hitchY, L.rearHullCenterZ - L.hitchZ - 0.22 * S);
        rearHullHost.add(portPanel);
    }

    // Rear hull asymmetry: Left (+X) stowage basket + rolled tarp + rear whip antenna; Right (-X) spare fuel pods
    const stowBasket = makeMesh('rear_stowage_basket_l', makeRecessedPanel(0.22 * S, 0.26 * S, 0.88 * S, 0.025 * S, 0.12 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    stowBasket.position.set(L.width * 0.46, L.roofY - 0.08 * S - L.hitchY, L.rearHullCenterZ - L.hitchZ - 0.62 * S);
    const rolledTarp = makeMesh('camo_tarp_roll_l', makeTaperedTube([
        [L.width * 0.47, L.roofY + 0.02 * S - L.hitchY, L.rearHullCenterZ - L.hitchZ - 0.96 * S],
        [L.width * 0.47, L.roofY + 0.02 * S - L.hitchY, L.rearHullCenterZ - L.hitchZ - 0.28 * S]
    ], [0.095 * S, 0.098 * S], 8, 10), matCloth);
    const antennaBase = makeMesh('comms_antenna_base_l', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.015 * S, 1, 2.4), matTrim);
    antennaBase.position.set(L.width * 0.36, L.roofY + 0.04 * S - L.hitchY, rearBackLocalZ + 0.26 * S);
    const whipAntenna = makeMesh('comms_whip_antenna_l', makeTaperedTube([
        [L.width * 0.36, L.roofY + 0.08 * S - L.hitchY, rearBackLocalZ + 0.26 * S],
        [L.width * 0.38, L.roofY + 0.68 * S - L.hitchY, rearBackLocalZ + 0.16 * S],
        [L.width * 0.42, L.roofY + 1.18 * S - L.hitchY, rearBackLocalZ - 0.04 * S]
    ], [0.016 * S, 0.010 * S, 0.005 * S], 10, 6), matTrim);
    rearHullHost.add(stowBasket, rolledTarp, antennaBase, whipAntenna);

    for (let i = 0; i < 2; i++) {
        const pod = makeMesh(`aux_fuel_pod_r_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.30 * S, 0.42 * S, 0.028 * S, 2, 2.5)), matArmorSub);
        pod.position.set(-L.width * 0.48, L.roofY - 0.14 * S - L.hitchY, L.rearHullCenterZ - L.hitchZ - 0.46 * S - i * 0.50 * S);
        rearHullHost.add(pod);
    }

    // Rear Recessed Troop Bay + Articulated Hydraulic Ramp (rear_ramp_pivot)
    const troopAlcove = makeMesh('rear_troop_bay_alcove', makeRecessedPanel(L.width * 0.66, 1.12 * S, 0.28 * S, 0.06 * S, 0.22 * S, 0.01 * S, { upAxis: '-z' }), matTrim);
    troopAlcove.position.set(0, L.groundClearance + 0.66 * S - L.hitchY, rearBackLocalZ + 0.14 * S);
    rearHullHost.add(troopAlcove);

    const rearRampPivot = markNamedPart(mountPivotAtLocal('rear_ramp_pivot', rearHullHost, [0, L.groundClearance + 0.08 * S - L.hitchY, rearBackLocalZ + 0.02 * S], {
        role: 'rear_ramp', axes: ['x'], limitsDeg: { x: [-100, 0] }
    }));
    const rampOffset = makeOffsetGroup(rearRampPivot, 'rear_ramp_offset', { rot: [-openAmount * 1.42, 0, 0] });
    const rampSlab = makeMesh('rear_troop_ramp_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.64, 1.12 * S, 0.11 * S, 0.02 * S, 2, 2.5)), matArmor);
    rampSlab.position.set(0, 0.56 * S, -0.04 * S);
    rampOffset.add(rampSlab);
    for (let r = 0; r < 4; r++) {
        const rib = makeMesh(`ramp_tread_rib_${r + 1}`, makeRoundedBox(L.width * 0.54, 0.045 * S, 0.03 * S, 0.006 * S, 1, 2.4), matArmorSub);
        rib.position.set(0, (0.20 + r * 0.24) * S, -0.105 * S);
        rampOffset.add(rib);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.08 * S, 0.02 * S, 0.032 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.84 * S, L.beltlineY - 0.16 * S - L.hitchY, rearBackLocalZ + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.064 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.84 * S, L.beltlineY - 0.16 * S - L.hitchY, rearBackLocalZ - 0.022 * S);
        rearHullHost.add(tlBezel, tlLens);
    }

    // ---- 3. Elevated Remote Autocannon Turret (or Command Cupola when disabled) ----
    const turretLocalZ = L.rearHullCenterZ - L.hitchZ + 0.28 * S;
    let turretMuzzleParent = rearHullHost;
    let turretMuzzlePos = [0, L.roofY + 0.34 * S - L.hitchY, turretLocalZ + 0.22 * S];
    let turretColliderNode = null;

    if (L.hasRemoteTurret) {
        const turret = buildElevatedTurret(rearHullHost, {
            scale: S, baseY: L.roofY - L.hitchY, turretZ: turretLocalZ,
            cockpitRoofY: L.roofY - L.hitchY, barrelOffsetZ: 0.14 * S,
            trunnionHeight: 0.34 * S, cradleHalfW: 0.24 * S, recoilStroke: 0.18 * S
        }, { frame: matTrim, trim: matMetal, armor: matArmor });
        turretColliderNode = turret.turretYaw;

        const receiverW = Math.min(0.42 * S, turret.cradleInnerHalfW * 1.82);
        const receiver = markNamedPart(makeMesh('autocannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.26 * S, 0.68 * S, 0.025 * S, 2, 2.5)), matArmorSub));
        receiver.position.set(0, 0.02 * S, 0.04 * S);
        const ammoBox = makeMesh('turret_ammo_box_l', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.36 * S, 0.02 * S, 2, 2.4)), matArmor);
        ammoBox.position.set(receiverW * 0.5 + 0.12 * S, -0.02 * S, -0.04 * S);
        const opticPod = makeMesh('turret_optic_pod_r', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.28 * S, 0.02 * S, 2, 2.4)), matTrim);
        opticPod.position.set(-(receiverW * 0.5 + 0.11 * S), 0.08 * S, 0.06 * S);
        const opticLens = makeMesh('turret_optic_lens_r', makeRoundedBox(0.12 * S, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
        opticLens.position.set(-(receiverW * 0.5 + 0.11 * S), 0.08 * S, 0.21 * S);
        turret.barrelPitch.add(receiver, ammoBox, opticPod, opticLens);

        for (const sgn of [-1, 1]) {
            const smokeRack = makeMesh(`smoke_launcher_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.24 * S, 0.016 * S, 2, 2.4)), matTrim);
            smokeRack.position.set(sgn * 0.38 * S, 0.16 * S, 0.18 * S);
            smokeRack.rotation.set(-0.42, sgn * 0.28, 0);
            turret.turretYaw.add(smokeRack);
        }

        const rBarrel = 0.046 * S;
        const barrelLen = 1.48 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 1.35, 0], [rBarrel * 1.35, 0.36 * S],
            [rBarrel * 0.92, 0.42 * S], [rBarrel * 0.78, barrelLen - 0.18 * S],
            [rBarrel * 1.25, barrelLen - 0.14 * S], [rBarrel * 1.25, barrelLen], [0, barrelLen]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('autocannon_barrel', barrelGeo, matMetal));
        barrelMesh.position.set(0, 0.02 * S, 0.24 * S);
        turret.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        turretMuzzleParent = turret.recoilPivot;
        turretMuzzlePos = [0, 0.02 * S, 0.24 * S + barrelLen + 0.02 * S];
    } else {
        const cupolaRing = makeMesh('command_cupola_ring', makeLatheProfile([
            [0, 0], [0.44 * S, 0], [0.42 * S, 0.16 * S], [0.36 * S, 0.22 * S], [0, 0.22 * S]
        ], 16), matArmorSub);
        cupolaRing.position.set(0, L.roofY - 0.02 * S - L.hitchY, turretLocalZ);
        const sensorMast = makeMesh('panoramic_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.025 * S, 2, 2.4)), matTrim);
        sensorMast.position.set(0, L.roofY + 0.28 * S - L.hitchY, turretLocalZ);
        const sensorLens = makeMesh('panoramic_sensor_lens', makeRoundedBox(0.16 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
        sensorLens.position.set(0, L.roofY + 0.28 * S - L.hitchY, turretLocalZ + 0.125 * S);
        rearHullHost.add(cupolaRing, sensorMast, sensorLens);
    }

    // Roof Rear Troop Hatches + 512px Livery Decals
    for (const sgn of [-1, 1]) {
        const rearHatch = makeMesh(`rear_roof_hatch_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.065 * S, 0.54 * S, 0.018 * S, 2, 2.4)), matArmorSub);
        rearHatch.position.set(sgn * 0.34 * S, L.roofY + 0.02 * S - L.hitchY, rearBackLocalZ + 0.56 * S);
        rearHullHost.add(rearHatch);
    }
    mountSurfaceDecal('decal_apc_side_l', frontUpperMesh, sideDecalMat, [0.58 * S, 0.22 * S], { face: '+x', offsetUV: [0.06 * S, -0.04 * S], surfaceOffset: 0.005 });
    mountSurfaceDecal('decal_apc_side_r', frontUpperMesh, sideDecalMat, [0.58 * S, 0.22 * S], { face: '-x', offsetUV: [-0.06 * S, -0.04 * S], surfaceOffset: 0.005 });
    mountSurfaceDecal('decal_apc_roof_id', rearUpperMesh, roofDecalMat, [0.52 * S, 0.52 * S], { face: '+y', offsetUV: [0, 0.62 * S], surfaceOffset: 0.005 });

    // ---- 4. Six Heavy Armored Wheels (2 Front Steer + 4 Rear Drive) ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    const axleConfigs = [
        { tag: 'f', parent: chassisPivot, yWheel: L.rWheel, zPos: L.frontAxleZ, canSteer: true },
        { tag: 'm', parent: rearHullHost, yWheel: L.rWheel - L.hitchY, zPos: L.midAxleZ - L.hitchZ, canSteer: false },
        { tag: 'r', parent: rearHullHost, yWheel: L.rWheel - L.hitchY, zPos: L.rearAxleZ - L.hitchZ, canSteer: false }
    ];
    for (const ax of axleConfigs) {
        makeStrutBetween(`axle_shaft_${ax.tag}`, [-L.trackHalfW, ax.yWheel, ax.zPos], [L.trackHalfW, ax.yWheel, ax.zPos], 0.068 * S, matTrim, { parent: ax.parent });
        const diffBox = makeMesh(`axle_diff_${ax.tag}`, makeRoundedBox(0.28 * S, 0.24 * S, 0.24 * S, 0.04 * S, 2, 2.4), matTrim);
        diffBox.position.set(0, ax.yWheel, ax.zPos);
        ax.parent.add(diffBox);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${ax.tag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), ax.yWheel, ax.zPos);
            ax.parent.add(flare);

            const wheelHost = ax.canSteer
                ? mountPivotAtLocal(`steer_${ax.tag}${side}_pivot`, ax.parent, [sgn * L.trackHalfW, ax.yWheel, ax.zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : ax.parent;
            const wPivot = mountPivotAtLocal(`wheel_${ax.tag}${side}_pivot`, wheelHost, ax.canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, ax.yWheel, ax.zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${ax.tag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // ---- 5. Standard Sockets, Colliders & Finalize ----
    addSocket('driver_seat', chassisPivot, [0.36 * S, L.groundClearance + 0.44 * S, L.frontHullCenterZ - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    if (L.hasRemoteTurret) {
        addSocket('turret_muzzle', turretMuzzleParent, turretMuzzlePos, [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        addSocket('pintle_mount', rearHullHost, [0, L.roofY + 0.24 * S - L.hitchY, turretLocalZ], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }
    for (let p = 0; p < 4; p++) {
        const sgn = p % 2 === 0 ? 1 : -1;
        const zSeat = (L.rearHullCenterZ - L.hitchZ) + (p < 2 ? 0.34 * S : -0.34 * S);
        addSocket(`passenger_seat_${p + 1}`, rearHullHost, [sgn * 0.56 * S, L.groundClearance + 0.42 * S - L.hitchY, zSeat], [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    }

    addAutoCollider([frontLowerMesh, frontUpperMesh], { name: 'col_apc_front_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([rearLowerMesh, rearUpperMesh], { name: 'col_apc_rear_hull', type: 'box', parentNode: rearHullHost, layer: 'vehicle' });
    if (turretColliderNode) {
        addAutoCollider(turretColliderNode, { name: 'col_apc_turret', type: 'box', parentNode: turretColliderNode, layer: 'vehicle' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}