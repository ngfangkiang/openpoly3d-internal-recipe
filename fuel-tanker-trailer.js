// Asset: fuel_tanker_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'fuel_tanker_trailer',
    name: 'Fuel Tanker Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'industrial_tanker', 'openable_valve_box'],
    sceneTags: ['vehicle', 'trailer', 'tanker', 'fuel', 'logistics', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'petrol_chrome', options: ['petrol_chrome', 'hazmat_amber', 'aviation_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankLength: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.4, step: 0.5 },
        axleCount: { type: 'select', group: 'structure', default: 'tandem_2', options: ['tandem_2', 'tri_axle_3'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Petrol Chrome Tandem', values: { colorway: 'petrol_chrome', accentColor: '', tankLength: 7.4, axleCount: 'tandem_2', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Aviation Rig', values: { colorway: 'aviation_white', accentColor: '', tankLength: 6.4, axleCount: 'tandem_2', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Hazmat Tri-Axle', values: { colorway: 'hazmat_amber', accentColor: '', tankLength: 8.4, axleCount: 'tri_axle_3', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Haul Tri-Axle', values: { colorway: 'petrol_chrome', accentColor: '#FF9E2C', tankLength: 7.4, axleCount: 'tri_axle_3', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Service Valve Open', values: { colorway: 'hazmat_amber', accentColor: '#00E5FF', tankLength: 6.9, axleCount: 'tandem_2', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_semi_tractor', 'fuel_depot_gantry', 'highway_weigh_station', 'hazmat_service_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildVehicleWheel, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['petrol_chrome', 'hazmat_amber', 'aviation_white'], 'petrol_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankLength = clamp(options.tankLength, 6.4, 8.4, 7.4);
    const axleCount = pick(options.axleCount, ['tandem_2', 'tri_axle_3'], 'tandem_2');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tankLength, axleCount, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        petrol_chrome: { tank: '#CFD8E2', stripe: '#C93B4B', chassis: '#252A34', steel: '#AEB9C6', rim: '#C6D1DC', marker: '#FF9E2C', decalBg: '#B8323F', decalText: '#FFF6E5' },
        hazmat_amber: { tank: '#D98C2B', stripe: '#222730', chassis: '#232730', steel: '#B4BFC9', rim: '#C4CCD4', marker: '#FF9E2C', decalBg: '#232730', decalText: '#FFCA3A' },
        aviation_white: { tank: '#EEF4FA', stripe: '#2F6FD6', chassis: '#2B313C', steel: '#BCC6D1', rim: '#D2DCE6', marker: '#FF9E2C', decalBg: '#2359B5', decalText: '#FFFFFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.petrol_chrome;
    const markerHex = resolveHex(accentColor, pal.marker);
    const isTriAxle = axleCount === 'tri_axle_3';

    const rWheel = 0.44 * S;
    const tireW = 0.34 * S;
    const length = tankLength * S;
    const halfL = length * 0.5;
    const width = 2.16 * S;
    const frameBotY = rWheel * 2 + 0.08 * S;
    const frameTopY = frameBotY + 0.18 * S;
    const tankRx = 0.98 * S;
    const tankRy = 0.74 * S;
    const tankCenterY = frameTopY + tankRy + 0.05 * S;
    const tankTopY = tankCenterY + tankRy;
    const axleSpacing = 1.08 * S;
    const rearMostAxleZ = -halfL + 1.02 * S;
    const axleZs = isTriAxle
        ? [rearMostAxleZ, rearMostAxleZ + axleSpacing, rearMostAxleZ + axleSpacing * 2]
        : [rearMostAxleZ, rearMostAxleZ + axleSpacing];
    const rearAxleCenterZ = axleZs.reduce((a, b) => a + b, 0) / axleZs.length;
    const kingpinZ = halfL - 0.62 * S;

    const L = strictLayout({
        S, length, halfL, width, rWheel, tireW,
        frameBotY, frameTopY, railHalfX: 0.48 * S, trackHalfW: 0.88 * S,
        tankRx, tankRy, tankCenterY, tankTopY,
        tankLen: length - 0.36 * S, tankHalfLen: (length - 0.36 * S) * 0.5,
        kingpinZ, landingGearZ: halfL - 1.78 * S,
        rearMostAxleZ, axleSpacing, rearAxleCenterZ,
        valveBoxZ: 0.25 * S, valveBoxW: 1.08 * S, valveBoxH: 0.54 * S, valveBoxD: 0.34 * S,
        isTriAxle: isTriAxle ? 1 : 0,
        domeCount: isTriAxle ? 4 : 3
    });

    const matTank = makeMat('mat_tank_shell', 'primary_surface', {
        color: pal.tank, roughness: 0.22, metalness: 0.42, hdrMetalness: 0.88, hdrClearcoat: 0.74, microKind: 'metal'
    });
    const matChassis = makeMat('mat_trailer_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.74, metalness: 0.12, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_trailer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_safety_accent', 'secondary_trim', {
        color: pal.stripe, roughness: 0.36, metalness: 0.14
    });
    const matSafetyRed = makeMat('mat_safety_red', 'primary_surface', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.12
    });
    const matSafetyBlue = makeMat('mat_safety_blue', 'primary_surface', {
        color: '#2F6FD6', roughness: 0.34, metalness: 0.12
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: '#C93B4B', roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matMarker = makeMat('mat_marker_amber', 'emissive_core', {
        color: markerHex, roughness: 0.14, metalness: 0.05,
        emissive: markerHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: markerHex, dayEmissiveIntensity: 0.28, nightEmissive: markerHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tail_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const sideLiveryDecal = makeCanvasDecal('decal_tank_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(12, h * 0.26, w - 24, h * 0.48);
        ctx.fillStyle = '#FFCA3A';
        ctx.fillRect(12, h * 0.22, w - 24, h * 0.05);
        ctx.fillRect(12, h * 0.73, w - 24, h * 0.05);
        ctx.fillStyle = pal.decalText;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLAMMABLE  ·  UN 1203', w * 0.5, h * 0.50, w - 60);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.08 });

    const rearPlacardDecal = makeCanvasDecal('decal_hazmat_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(Math.PI * 0.25);
        const s = w * 0.62;
        ctx.fillStyle = '#D62828';
        ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(-s * 0.44, -s * 0.44, s * 0.88, s * 0.88);
        ctx.restore();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.24, h * 0.40, w * 0.52, h * 0.20);
        ctx.fillStyle = '#191D24';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1203', w * 0.5, h * 0.50, w * 0.46);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FLAMMABLE', w * 0.5, h * 0.28, w * 0.52);
        ctx.fillText('3', w * 0.5, h * 0.74, w * 0.22);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.06 });

    const gaugeDialDecal = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#F6F4EC';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#252A34';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, Math.PI * 0.8, Math.PI * 1.9);
        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, Math.PI * 1.9, Math.PI * 2.2);
        ctx.strokeStyle = '#D62828';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#252A34';
        ctx.fill();
        ctx.fillStyle = '#252A34';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.48, r * 0.8);
    }, { width: 192, height: 192, roughness: 0.28, metalness: 0.04, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.petrol_chrome;
        const mx = rHex(applied.accentColor, p.marker);
        if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.tank);
        if (matByName.mat_trailer_chassis) matByName.mat_trailer_chassis.color.set(p.chassis);
        if (matByName.mat_trailer_steel) matByName.mat_trailer_steel.color.set(p.steel);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_safety_accent) matByName.mat_safety_accent.color.set(p.stripe);
        if (matByName.mat_marker_amber) {
            matByName.mat_marker_amber.color.set(mx);
            setDayEmissive(matByName.mat_marker_amber, mx, 0.28);
            setNightEmissive(matByName.mat_marker_amber, mx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Primary Underframe: Twin Steel I-Beam Rails, Crossmembers, Kingpin Hitch & Gladhands
    const railLen = L.length - 0.34 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, railLen, 0.016 * S, 2, 2.5));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rail = markNamedPart(makeMesh(`chassis_rail_${side}`, railGeo, matChassis));
        rail.position.set(sgn * L.railHalfX, L.frameBotY + 0.09 * S, -0.02 * S);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossGeo = makeRoundedBox(L.railHalfX * 2 + 0.16 * S, 0.13 * S, 0.12 * S, 0.014 * S, 2, 2.5);
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const cz = -L.halfL + 0.42 * S + u * (L.length - 0.92 * S);
        const cm = makeMesh(`chassis_crossmember_${i}`, crossGeo, matChassis);
        cm.position.set(0, L.frameBotY + 0.085 * S, cz);
        chassisPivot.add(cm);
    }
    crossGeo.dispose();

    const apron = markNamedPart(makeMesh('kingpin_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.10 * S, 1.05 * S, 0.018 * S, 2, 2.5)), matChassis));
    apron.position.set(0, L.frameBotY + 0.04 * S, L.kingpinZ);
    const kingpinGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S], [0.042 * S, 0.06 * S], [0.042 * S, 0.13 * S], [0.062 * S, 0.14 * S], [0.062 * S, 0.17 * S], [0, 0.17 * S]], lodSeg(12, 8));
    const kingpin = markNamedPart(makeMesh('kingpin_stud', kingpinGeo, matSteel));
    kingpin.position.set(0, L.frameBotY - 0.15 * S, L.kingpinZ);
    kingpinGeo.dispose();

    const gladBox = makeMesh('gladhand_manifold', makeRoundedBox(0.42 * S, 0.18 * S, 0.14 * S, 0.016 * S, 2, 2.4), matChassis);
    gladBox.position.set(0, L.frameBotY + 0.18 * S, L.halfL - 0.16 * S);
    const gladRed = makeMesh('gladhand_port_red', makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.014 * S, 2, 2.4), matSafetyRed);
    gladRed.position.set(0.11 * S, L.frameBotY + 0.18 * S, L.halfL - 0.08 * S);
    const gladBlue = makeMesh('gladhand_port_blue', makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.014 * S, 2, 2.4), matSafetyBlue);
    gladBlue.position.set(-0.11 * S, L.frameBotY + 0.18 * S, L.halfL - 0.08 * S);
    chassisPivot.add(apron, kingpin, gladBox, gladRed, gladBlue);

    // 2. Grounded Landing Gear Legs + Crank Handle (supports front at y = 0)
    const legTopY = L.frameBotY + 0.04 * S;
    const shoeH = 0.05 * S;
    const upperLegH = (legTopY - shoeH) * 0.56;
    const lowerLegH = (legTopY - shoeH) * 0.52;
    const upperLegGeo = makeRoundedBox(0.11 * S, upperLegH, 0.11 * S, 0.014 * S, 2, 2.5);
    const lowerLegGeo = makeRoundedBox(0.08 * S, lowerLegH, 0.08 * S, 0.012 * S, 2, 2.5);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, shoeH, 0.34 * S, 0.012 * S, 2, 2.5));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lx = sgn * (L.railHalfX + 0.08 * S);
        const uLeg = makeMesh(`landing_leg_upper_${side}`, upperLegGeo, matChassis);
        uLeg.position.set(lx, legTopY - upperLegH * 0.5, L.landingGearZ);
        const lLeg = makeMesh(`landing_leg_lower_${side}`, lowerLegGeo, matSteel);
        lLeg.position.set(lx, shoeH + lowerLegH * 0.5 - 0.02 * S, L.landingGearZ);
        const shoe = markNamedPart(makeMesh(`landing_shoe_${side}`, shoeGeo, matChassis));
        shoe.position.set(lx, shoeH * 0.5, L.landingGearZ);
        makeStrutBetween(`landing_brace_${side}`, [lx, legTopY - upperLegH * 0.72, L.landingGearZ], [lx, L.frameBotY + 0.04 * S, L.landingGearZ + 0.42 * S], 0.024 * S, matChassis, { parent: chassisPivot });
        chassisPivot.add(uLeg, lLeg, shoe);
    }
    upperLegGeo.dispose();
    lowerLegGeo.dispose();
    shoeGeo.dispose();
    makeStrutBetween('landing_cross_bar', [-(L.railHalfX + 0.08 * S), legTopY - upperLegH * 0.62, L.landingGearZ], [L.railHalfX + 0.08 * S, legTopY - upperLegH * 0.62, L.landingGearZ], 0.026 * S, matChassis, { parent: chassisPivot });

    const crankPivot = markNamedPart(mountPivotAtLocal('landing_crank_pivot', chassisPivot, [-(L.railHalfX + 0.14 * S), legTopY - 0.24 * S, L.landingGearZ], {
        role: 'crank_handle', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const crankArm = makeMesh('landing_crank_arm', makeRoundedBox(0.03 * S, 0.22 * S, 0.035 * S, 0.008 * S, 1, 2.4), matSteel);
    crankArm.position.set(-0.04 * S, -0.09 * S, 0);
    const crankKnob = makeMesh('landing_crank_knob', makeRoundedBox(0.10 * S, 0.036 * S, 0.036 * S, 0.01 * S, 1, 2.4), matSafetyRed);
    crankKnob.position.set(-0.09 * S, -0.18 * S, 0);
    crankPivot.add(crankArm, crankKnob);

    // 3. Elliptical Domed Tank Barrel + Circumferential Baffle Rings + Frame Saddles
    const domeDepth = 0.46 * S;
    const straightHalf = L.tankHalfLen - domeDepth;
    const tankPairs = [
        [0, -L.tankHalfLen],
        [L.tankRx * 0.42, -L.tankHalfLen + domeDepth * 0.14],
        [L.tankRx * 0.78, -L.tankHalfLen + domeDepth * 0.44],
        [L.tankRx * 0.96, -L.tankHalfLen + domeDepth * 0.78],
        [L.tankRx, -straightHalf],
        [L.tankRx, straightHalf],
        [L.tankRx * 0.96, L.tankHalfLen - domeDepth * 0.78],
        [L.tankRx * 0.78, L.tankHalfLen - domeDepth * 0.44],
        [L.tankRx * 0.42, L.tankHalfLen - domeDepth * 0.14],
        [0, L.tankHalfLen]
    ];
    const tankGeo = makeLatheProfile(tankPairs, lodSeg(28, 18), [1.0, 1.0, L.tankRy / L.tankRx]);
    tankGeo.rotateX(Math.PI * 0.5);
    const tankBarrel = markNamedPart(makeMesh('tank_barrel', tankGeo, matTank));
    tankBarrel.position.set(0, L.tankCenterY, 0);
    chassisPivot.add(tankBarrel);
    tankGeo.dispose();

    const ringCount = isTriAxle ? 5 : 4;
    const ringGeo = makeLatheProfile([
        [L.tankRx - 0.01 * S, -0.055 * S],
        [L.tankRx + 0.038 * S, -0.042 * S],
        [L.tankRx + 0.038 * S, 0.042 * S],
        [L.tankRx - 0.01 * S, 0.055 * S]
    ], lodSeg(24, 16), [1.0, 1.0, L.tankRy / L.tankRx]);
    ringGeo.rotateX(Math.PI * 0.5);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 + 0.34 * S, 0.24 * S, 0.16 * S, 0.018 * S, 2, 2.5));
    for (let i = 0; i < ringCount; i++) {
        const u = (i + 0.5) / ringCount;
        const rz = -straightHalf * 0.86 + u * (straightHalf * 1.72);
        const ring = makeMesh(`tank_baffle_ring_${i}`, ringGeo, matSteel);
        ring.position.set(0, L.tankCenterY, rz);
        const saddle = makeMesh(`tank_saddle_${i}`, saddleGeo, matChassis);
        saddle.position.set(0, L.frameTopY + 0.07 * S, rz);
        chassisPivot.add(ring, saddle);
    }
    ringGeo.dispose();
    saddleGeo.dispose();

    // 4. Top Spill-Containment Coaming, Manhole Inspection Domes & Top Catwalk
    const coamingLen = straightHalf * 1.66;
    const coamingHalfW = 0.34 * S;
    const coamingY = L.tankTopY + 0.05 * S;
    const coamSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, coamingLen, 0.012 * S, 2, 2.4));
    const coamEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(coamingHalfW * 2 + 0.055 * S, 0.14 * S, 0.055 * S, 0.012 * S, 2, 2.4));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cRail = makeMesh(`coaming_rail_${side}`, coamSideGeo, matSteel);
        cRail.position.set(sgn * coamingHalfW, coamingY, 0);
        chassisPivot.add(cRail);
    }
    const cFront = makeMesh('coaming_front', coamEndGeo, matSteel);
    cFront.position.set(0, coamingY, coamingLen * 0.5);
    const cRear = makeMesh('coaming_rear', coamEndGeo, matSteel);
    cRear.position.set(0, coamingY, -coamingLen * 0.5);
    chassisPivot.add(cFront, cRear);
    coamSideGeo.dispose();
    coamEndGeo.dispose();

    const rDome = 0.21 * S;
    const domeCollarGeo = makeLatheProfile([[0, 0], [rDome, 0], [rDome, 0.11 * S], [rDome * 0.88, 0.13 * S], [0, 0.13 * S]], lodSeg(14, 10));
    const domeLidGeo = makeLatheProfile([[0, 0], [rDome * 0.94, 0], [rDome * 0.94, 0.04 * S], [rDome * 0.72, 0.065 * S], [0, 0.072 * S]], lodSeg(14, 10));
    let frontDomeZ = 0;
    for (let i = 0; i < L.domeCount; i++) {
        const u = L.domeCount > 1 ? i / (L.domeCount - 1) : 0.5;
        const dz = -coamingLen * 0.36 + u * (coamingLen * 0.72);
        const collar = makeMesh(`manhole_collar_${i}`, domeCollarGeo, matChassis);
        collar.position.set(0, L.tankTopY - 0.04 * S, dz);
        chassisPivot.add(collar);
        if (i === L.domeCount - 1) {
            frontDomeZ = dz;
            const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_front_pivot', chassisPivot, [0, L.tankTopY + 0.09 * S, dz - rDome * 0.88], {
                role: 'inspection_hatch', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
            }));
            const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_front_offset', { rot: [-openAmount * 1.15, 0, 0] });
            const lid = markNamedPart(makeMesh('manhole_hatch_front', domeLidGeo, matSteel));
            lid.position.set(0, 0, rDome * 0.88);
            const latch = makeMesh('manhole_hatch_latch', makeRoundedBox(0.12 * S, 0.035 * S, 0.05 * S, 0.008 * S, 1, 2.4), matBrass);
            latch.position.set(0, 0.045 * S, rDome * 1.72);
            hatchOffset.add(lid, latch);
        } else {
            const lid = makeMesh(`manhole_lid_${i}`, domeLidGeo, matSteel);
            lid.position.set(0, L.tankTopY + 0.09 * S, dz);
            const vent = makeMesh(`manhole_vent_${i}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.01 * S, 1, 2.4), matBrass);
            vent.position.set(0, L.tankTopY + 0.16 * S, dz);
            chassisPivot.add(lid, vent);
        }
    }
    domeCollarGeo.dispose();
    domeLidGeo.dispose();

    const catwalkX = 0.52 * S;
    const catwalkY = L.tankCenterY + L.tankRy * 0.88;
    const catwalkDeck = markNamedPart(makeMesh('top_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.045 * S, coamingLen + 0.42 * S, 0.01 * S, 2, 2.5)), matSteel));
    catwalkDeck.position.set(catwalkX, catwalkY, -0.14 * S);
    chassisPivot.add(catwalkDeck);

    const postX = catwalkX + 0.11 * S;
    const railTopY = catwalkY + 0.34 * S;
    const postCount = 5;
    for (let i = 0; i < postCount; i++) {
        const u = i / (postCount - 1);
        const pz = -coamingLen * 0.5 - 0.24 * S + u * (coamingLen + 0.28 * S);
        makeStrutBetween(`catwalk_post_${i}`, [postX, catwalkY, pz], [postX, railTopY, pz], 0.014 * S, matSteel, { parent: chassisPivot });
    }
    makeStrutBetween('catwalk_top_rail', [postX, railTopY, -coamingLen * 0.5 - 0.24 * S], [postX, railTopY, coamingLen * 0.5 + 0.04 * S], 0.016 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('catwalk_mid_rail', [postX, catwalkY + 0.18 * S, -coamingLen * 0.5 - 0.24 * S], [postX, catwalkY + 0.18 * S, coamingLen * 0.5 + 0.04 * S], 0.012 * S, matSteel, { parent: chassisPivot });

    // 5. Right-Side (-X) Recessed API Bottom-Loading Valve Cabinet + Articulated Door
    const boxCenterX = -(L.railHalfX + L.valveBoxD * 0.5 + 0.06 * S);
    const boxCenterY = L.frameBotY - 0.10 * S;
    const valveBox = markNamedPart(makeMesh('valve_cabinet_bay', makeRecessedPanel(L.valveBoxD, L.valveBoxH, L.valveBoxW, 0.04 * S, L.valveBoxD * 0.72, 0.012 * S, { upAxis: '-x' }), matChassis));
    valveBox.position.set(boxCenterX, boxCenterY, L.valveBoxZ);
    chassisPivot.add(valveBox);

    const valveColors = [matSafetyRed, matBrass, matSafetyBlue];
    const valveGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.14 * S], [0.042 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(10, 8));
    valveGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const vz = L.valveBoxZ - 0.28 * S + i * 0.24 * S;
        const vBody = makeMesh(`api_valve_port_${i}`, valveGeo, matBrass);
        vBody.position.set(boxCenterX - 0.02 * S, boxCenterY - 0.06 * S, vz);
        const vHandle = makeMesh(`api_valve_lever_${i}`, makeRoundedBox(0.03 * S, 0.12 * S, 0.03 * S, 0.006 * S, 1, 2.4), valveColors[i]);
        vHandle.position.set(boxCenterX - 0.08 * S, boxCenterY + 0.06 * S, vz);
        chassisPivot.add(vBody, vHandle);
    }
    valveGeo.dispose();

    const gaugeGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.045 * S], [0, 0.045 * S]], lodSeg(12, 8));
    gaugeGeo.rotateZ(Math.PI * 0.5);
    const gaugeBody = makeMesh('pressure_gauge_housing', gaugeGeo, matSteel);
    gaugeBody.position.set(boxCenterX - 0.05 * S, boxCenterY + 0.11 * S, L.valveBoxZ + 0.36 * S);
    chassisPivot.add(gaugeBody);
    gaugeGeo.dispose();
    mountSurfaceDecal('pressure_gauge_face', gaugeBody, gaugeDialDecal, [0.118 * S, 0.118 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: chassisPivot
    });

    const doorHingeX = boxCenterX - L.valveBoxD * 0.5;
    const doorHingeY = boxCenterY + L.valveBoxH * 0.44;
    const valveDoorPivot = markNamedPart(mountPivotAtLocal('valve_door_pivot', chassisPivot, [doorHingeX, doorHingeY, L.valveBoxZ], {
        role: 'cabinet_door', axes: ['z'], limitsDeg: { z: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const valveDoorOffset = makeOffsetGroup(valveDoorPivot, 'valve_door_offset', { rot: [0, 0, -openAmount * 1.48] });
    const doorPanel = markNamedPart(makeMesh('valve_cabinet_door', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.valveBoxH * 0.92, L.valveBoxW * 0.94, 0.01 * S, 2, 2.5)), matSteel));
    doorPanel.position.set(-0.012 * S, -L.valveBoxH * 0.44, 0);
    const doorHandle = makeMesh('valve_door_handle', makeRoundedBox(0.035 * S, 0.045 * S, 0.16 * S, 0.008 * S, 1, 2.4), matChassis);
    doorHandle.position.set(-0.038 * S, -L.valveBoxH * 0.78, 0);
    const doorStripe = makeMesh('valve_door_stripe', makeRoundedBox(0.014 * S, 0.08 * S, L.valveBoxW * 0.84, 0.004 * S, 1, 2.4), matAccent);
    doorStripe.position.set(-0.030 * S, -L.valveBoxH * 0.44, 0);
    valveDoorOffset.add(doorPanel, doorHandle, doorStripe);

    // 6. Left-Side (+X) Asymmetric Hose Storage Tube & Fire Extinguisher Bracket
    const hoseLen = L.length * 0.50;
    const rHose = 0.095 * S;
    const hoseGeo = makeLatheProfile([[0, -hoseLen * 0.5], [rHose, -hoseLen * 0.5], [rHose, hoseLen * 0.5], [0, hoseLen * 0.5]], lodSeg(14, 10));
    hoseGeo.rotateX(Math.PI * 0.5);
    const hoseTube = markNamedPart(makeMesh('side_hose_tube_l', hoseGeo, matSteel));
    hoseTube.position.set(L.width * 0.44, L.frameTopY + 0.06 * S, 0.18 * S);
    chassisPivot.add(hoseTube);
    hoseGeo.dispose();

    const strapGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.05 * S, 0.01 * S, 1, 2.4);
    for (const sz of [-hoseLen * 0.34, hoseLen * 0.34]) {
        const strap = makeMesh(`hose_tube_bracket_${sz > 0 ? 'f' : 'r'}`, strapGeo, matChassis);
        strap.position.set(L.width * 0.41, L.frameTopY + 0.05 * S, 0.18 * S + sz);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    const extGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.36 * S], [0.045 * S, 0.42 * S], [0.025 * S, 0.45 * S], [0, 0.45 * S]], lodSeg(10, 8));
    const extinguisher = markNamedPart(makeMesh('fire_extinguisher', extGeo, matSafetyRed));
    extinguisher.position.set(L.railHalfX + 0.26 * S, L.frameBotY - 0.24 * S, L.landingGearZ - 0.64 * S);
    const extBracket = makeMesh('fire_extinguisher_bracket', makeRoundedBox(0.16 * S, 0.42 * S, 0.16 * S, 0.012 * S, 2, 2.4), matChassis);
    extBracket.position.set(L.railHalfX + 0.22 * S, L.frameBotY - 0.02 * S, L.landingGearZ - 0.64 * S);
    chassisPivot.add(extinguisher, extBracket);
    extGeo.dispose();

    // 7. Rear ICC Bumper, LED Taillights, Mudflaps, Asymmetric Rear Ladder & Strobe Beacon
    const rearBumperZ = -L.halfL + 0.08 * S;
    const rearBumper = markNamedPart(makeMesh('rear_icc_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.16 * S, 0.016 * S, 2, 2.5)), matChassis));
    rearBumper.position.set(0, L.rWheel + 0.10 * S, rearBumperZ);
    chassisPivot.add(rearBumper);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`bumper_strut_${side}`, [sgn * L.railHalfX, L.frameBotY + 0.04 * S, rearBumperZ + 0.14 * S], [sgn * L.railHalfX, L.rWheel + 0.12 * S, rearBumperZ + 0.04 * S], 0.036 * S, matChassis, { parent: chassisPivot });
        const tlBezel = makeMesh(`taillight_bezel_${side}`, makeRecessedPanel(0.42 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S, { upAxis: '-z' }), matChassis);
        tlBezel.position.set(sgn * 0.68 * S, L.frameBotY + 0.08 * S, rearBumperZ + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${side}`, makeRoundedBox(0.34 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.68 * S, L.frameBotY + 0.08 * S, rearBumperZ - 0.018 * S);
        const mudflap = makeMesh(`rear_mudflap_${side}`, makeRoundedBox(0.44 * S, 0.42 * S, 0.025 * S, 0.006 * S, 1, 2.4), matChassis);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel * 0.72, L.rearMostAxleZ - L.rWheel - 0.08 * S);
        chassisPivot.add(tlBezel, tlLens, mudflap);
    }

    const ladderX = 0.50 * S;
    const ladderW = 0.32 * S;
    const ladderZ = -L.halfL - 0.04 * S;
    const ladderBotY = L.rWheel + 0.14 * S;
    const ladderTopY = catwalkY + 0.18 * S;
    for (const sgn of [-1, 1]) {
        const railTag = sgn > 0 ? 'outer' : 'inner';
        const rx = ladderX + sgn * ladderW * 0.5;
        const railGeoL = makeTaperedTube([[rx, ladderBotY, ladderZ], [rx, L.tankCenterY, ladderZ - 0.04 * S], [rx, ladderTopY, ladderZ + 0.18 * S]], 0.018 * S, lodSeg(10, 6), 6);
        chassisPivot.add(markNamedPart(makeMesh(`rear_ladder_rail_${railTag}`, railGeoL, matSteel)));
        railGeoL.dispose();
    }
    for (let i = 0; i < 6; i++) {
        const u = (i + 0.5) / 6;
        const ry = ladderBotY + u * (ladderTopY - ladderBotY - 0.12 * S);
        const rz = ladderZ + (u > 0.65 ? (u - 0.65) * 0.42 * S : -0.02 * S);
        makeStrutBetween(`rear_ladder_rung_${i}`, [ladderX - ladderW * 0.5, ry, rz], [ladderX + ladderW * 0.5, ry, rz], 0.013 * S, matSteel, { parent: chassisPivot });
    }

    const beaconBase = makeMesh('rear_beacon_base', makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.4), matChassis);
    beaconBase.position.set(0, L.tankTopY + 0.10 * S, -coamingLen * 0.5 - 0.06 * S);
    const beaconLens = makeMesh('rear_beacon_lens', makeRoundedBox(0.10 * S, 0.11 * S, 0.10 * S, 0.024 * S, 2, 2.5), matMarker, false);
    beaconLens.position.set(0, L.tankTopY + 0.17 * S, -coamingLen * 0.5 - 0.06 * S);
    chassisPivot.add(beaconBase, beaconLens);

    const markerGeo = makeRoundedBox(0.032 * S, 0.055 * S, 0.12 * S, 0.008 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 3; i++) {
            const mz = -L.halfL + 0.65 * S + i * ((L.length - 1.3 * S) * 0.5);
            const marker = makeMesh(`side_marker_${side}_${i}`, markerGeo, matMarker, false);
            marker.position.set(sgn * (L.railHalfX + 0.08 * S), L.frameBotY + 0.09 * S, mz);
            chassisPivot.add(marker);
        }
    }
    markerGeo.dispose();

    // 8. Rear Tandem / Tri-Axle Bogie, Air-Ride Suspension, Fenders & Wheels
    const fenderSpanZ = (axleZs[axleZs.length - 1] - axleZs[0]) + L.rWheel * 2.28;
    const fenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW + 0.14 * S, 0.065 * S, fenderSpanZ, 0.014 * S, 2, 2.5));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fender = markNamedPart(makeMesh(`bogie_fender_${side}`, fenderGeo, matSteel));
        fender.position.set(sgn * L.trackHalfW, L.rWheel * 2 + 0.07 * S, L.rearAxleCenterZ);
        chassisPivot.add(fender);
    }
    fenderGeo.dispose();

    const bagGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.115 * S, 0.12 * S], [0.095 * S, 0.22 * S], [0, 0.24 * S]], lodSeg(10, 8));
    for (let idx = 0; idx < axleZs.length; idx++) {
        const zPos = axleZs[idx];
        const axleTag = `r${idx + 1}`;
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matChassis, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const airBag = makeMesh(`susp_airbag_${axleTag}${side}`, bagGeo, matChassis);
            airBag.position.set(sgn * L.railHalfX, L.frameBotY - 0.22 * S, zPos);
            makeStrutBetween(`susp_arm_${axleTag}${side}`, [sgn * L.railHalfX, L.rWheel, zPos], [sgn * L.railHalfX, L.frameBotY + 0.02 * S, zPos + 0.26 * S], 0.032 * S, matChassis, { parent: chassisPivot });
            chassisPivot.add(airBag);

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    bagGeo.dispose();

    // 9. Side Tank Livery & Rear Hazmat Placard Decals
    mountSurfaceDecal('decal_livery_l', tankBarrel, sideLiveryDecal, [L.tankLen * 0.44, 0.44 * S], {
        face: '+x', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_livery_r', tankBarrel, sideLiveryDecal, [L.tankLen * 0.44, 0.44 * S], {
        face: '-x', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_hazmat_rear_sign', tankBarrel, rearPlacardDecal, [0.44 * S, 0.44 * S], {
        face: '-z', surfaceOffset: 0.012 * S, offsetUV: [-0.22 * S, 0.02 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // 10. Hardware Sockets & Analytical Physics Collider
    addSocket('fuel_manifold_port', chassisPivot, [boxCenterX - L.valveBoxD * 0.52, boxCenterY - 0.06 * S, L.valveBoxZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_fill_port', chassisPivot, [0, L.tankTopY + 0.14 * S, frontDomeZ], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('custom_kingpin_hitch', chassisPivot, [0, L.frameBotY - 0.14 * S, L.kingpinZ], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider(chassisPivot, { name: 'col_tanker_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.kingpinZ - L.rearAxleCenterZ).toFixed(4))
        }
    });
}