// Asset: heavy_transport_helicopter | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tandem-rotor heavy-lift military/rescue transport helicopter with recessed cargo bay,
// hydraulic rear ramp, sliding crew hatch, counter-rotating airfoil rotors, and quad landing gear.

export const meta = {
    id: 'heavy_transport_helicopter',
    name: 'Heavy Transport Helicopter',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_ramp', 'rotating_rotors'],
    sceneTags: ['aircraft', 'helicopter', 'transport', 'military', 'heavy_lift', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_rescue', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.6, max: 6.8, step: 0.2 },
        hasHeavyKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Heavy Lift', values: { colorway: 'tactical_olive', accentColor: '', fuselageLength: 6.2, hasHeavyKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Utility', values: { colorway: 'desert_sand', accentColor: '', fuselageLength: 5.6, hasHeavyKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cargo Open', values: { colorway: 'tactical_olive', accentColor: '', fuselageLength: 6.8, hasHeavyKit: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Insertion', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', fuselageLength: 6.4, hasHeavyKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic SAR Open', values: { colorway: 'arctic_rescue', accentColor: '#FF9E2C', fuselageLength: 6.0, hasHeavyKit: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_supply_truck', 'mobile_radar_trailer', 'helipad_landing_deck', 'tactical_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_rescue', 'desert_sand'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 5.6, 6.8, 6.2);
    const hasHeavyKit = options.hasHeavyKit !== undefined ? Boolean(options.hasHeavyKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasHeavyKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: {
            body: '#4B5947', secondary: '#353F35', trim: '#262B30', stripe: '#D4A24C',
            rim: '#7E878E', caliper: '#C93B4B', hud: '#00E5FF', code: 'HT-07'
        },
        arctic_rescue: {
            body: '#EEF5FB', secondary: '#C93B4B', trim: '#252B33', stripe: '#FF9E2C',
            rim: '#B8C4D0', caliper: '#FF9E2C', hud: '#00E5FF', code: 'SAR-4'
        },
        desert_sand: {
            body: '#C9B189', secondary: '#8E7855', trim: '#2E2B27', stripe: '#D95D39',
            rim: '#9A9387', caliper: '#D95D39', hud: '#FF9E2C', code: 'DS-12'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const hudHex = resolveHex(accentColor, pal.hud);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        len: fuselageLength * S,
        halfL: fuselageLength * 0.5 * S,
        bodyW: 1.88 * S,
        bodyHalfW: 0.94 * S,
        sponsonW: 0.44 * S,
        sponsonH: 0.56 * S,
        sponsonHalfW: 1.22 * S,
        bellyY: 0.62 * S,
        roofY: 2.04 * S,
        rWheel: 0.27 * S,
        tireW: 0.20 * S,
        frontAxleZ: fuselageLength * 0.22 * S,
        rearAxleZ: -fuselageLength * 0.24 * S,
        trackHalfW: 1.08 * S,
        frontHubZ: fuselageLength * 0.22 * S,
        frontHubY: 2.66 * S,
        rearHubZ: -fuselageLength * 0.36 * S,
        rearHubY: 3.16 * S,
        rRotor: fuselageLength * 0.35 * S,
        cargoBayZ: -fuselageLength * 0.35 * S,
        rampHingeY: 0.72 * S,
        rampLen: 0.98 * S,
        doorZ: fuselageLength * 0.10 * S,
        hasHeavyKit: hasHeavyKit ? 1 : 0
    });

    const matBody = makeMat('mat_heli_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.44, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSecondary = makeMat('mat_heli_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_heli_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_heli_interior', 'secondary_trim', {
        color: '#2C3138', roughness: 0.84, metalness: 0.06, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_heli_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.38, metalness: 0.08
    });
    const matMetal = makeMat('mat_heli_metal', 'metal_hardware', {
        color: '#8E98A4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_heli_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkMetal = makeMat('mat_heli_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTire = makeMat('mat_heli_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_heli_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotorDisc = makeMat('mat_heli_brake_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_heli_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_heli_glass', 'glass_clear', {
        color: '#78BFE0', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matSpotlight = makeMat('mat_heli_spotlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_heli_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_heli_nav_green', 'emissive_core', {
        color: '#22E566', roughness: 0.14, metalness: 0.05,
        emissive: '#22E566', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#22E566', dayEmissiveIntensity: 0.3,
        nightEmissive: '#22E566', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matThruster = makeMat('mat_heli_thruster', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.22, metalness: 0.10,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matCabinLamp = makeMat('mat_heli_cabin_lamp', 'emissive_core', {
        color: hudHex, roughness: 0.16, metalness: 0.05,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.18,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalSideMat = makeCanvasDecal('decal_heli_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(16, 26, w - 32, 22);
        ctx.fillRect(16, h - 42, w - 32, 12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 28, h * 0.50, 220);
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('HEAVY LIFT', w - 28, h * 0.44, 210);
        ctx.fillStyle = stripeHex;
        ctx.fillText('RESCUE // CARGO', w - 28, h * 0.64, 210);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.05 });

    const decalTopMat = makeCanvasDecal('decal_heli_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = stripeHex;
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(36 + i * 74, 34, 42, 22);
            ctx.fillRect(36 + i * 74, h - 56, 42, 22);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO STEP // ROTOR', w * 0.5, h * 0.5, w - 72);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04 });

    const decalHudMat = makeCanvasDecal('decal_heli_hud', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = hudHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 16, 146, h - 32);
        ctx.strokeRect(182, 16, 148, h - 32);
        ctx.strokeRect(352, 16, 146, h - 32);
        ctx.beginPath();
        ctx.arc(87, h * 0.5, 48, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(44, h * 0.5);
        ctx.lineTo(130, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = hudHex;
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('RPM 100%', 256, 72, 130);
        ctx.fillText('ALT 0000', 256, 128, 130);
        ctx.fillText('CARGO OK', 256, 184, 130);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(374, 62, 102, 22);
        ctx.fillRect(374, 106, 78, 22);
        ctx.fillRect(374, 150, 92, 22);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.45,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const hx = rHex(applied.accentColor, p.hud);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_heli_body) matByName.mat_heli_body.color.set(p.body);
        if (matByName.mat_heli_secondary) matByName.mat_heli_secondary.color.set(p.secondary);
        if (matByName.mat_heli_trim) matByName.mat_heli_trim.color.set(p.trim);
        if (matByName.mat_heli_stripe) matByName.mat_heli_stripe.color.set(sx);
        if (matByName.mat_heli_rim) matByName.mat_heli_rim.color.set(p.rim);
        if (matByName.mat_heli_caliper) matByName.mat_heli_caliper.color.set(p.caliper);
        if (matByName.mat_heli_cabin_lamp) {
            matByName.mat_heli_cabin_lamp.color.set(hx);
            setDayEmissive(matByName.mat_heli_cabin_lamp, hx, 0.18);
            setNightEmissive(matByName.mat_heli_cabin_lamp, hx, 1.25);
        }
        if (matByName.decal_heli_hud) {
            setDayEmissive(matByName.decal_heli_hud, hx, 0.45);
            setNightEmissive(matByName.decal_heli_hud, hx, 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    const hullSec = (hw, yBot, yChine, yShoulder, yTop, topW) => [
        [0, yBot],
        [hw * 0.72, yBot],
        [hw, yChine],
        [hw, yShoulder],
        [topW, yTop],
        [0, yTop],
        [-topW, yTop],
        [-hw, yShoulder],
        [-hw, yChine],
        [-hw * 0.72, yBot]
    ];

    const sRearBay = hullSec(L.bodyHalfW * 0.94, L.bellyY + 0.10 * S, L.bellyY + 0.34 * S, L.roofY - 0.32 * S, L.roofY, L.bodyHalfW * 0.66);
    const sAftMid = hullSec(L.bodyHalfW, L.bellyY, L.bellyY + 0.24 * S, L.roofY - 0.30 * S, L.roofY, L.bodyHalfW * 0.70);
    const sFwdMid = hullSec(L.bodyHalfW, L.bellyY, L.bellyY + 0.24 * S, L.roofY - 0.30 * S, L.roofY, L.bodyHalfW * 0.70);
    const sCockpit = hullSec(L.bodyHalfW * 0.88, L.bellyY + 0.08 * S, L.bellyY + 0.30 * S, L.roofY - 0.44 * S, L.roofY - 0.16 * S, L.bodyHalfW * 0.58);
    const sNoseMid = hullSec(L.bodyHalfW * 0.62, L.bellyY + 0.22 * S, L.bellyY + 0.40 * S, L.bellyY + 0.78 * S, L.bellyY + 0.94 * S, L.bodyHalfW * 0.38);
    const sNoseTip = hullSec(L.bodyHalfW * 0.24, L.bellyY + 0.38 * S, L.bellyY + 0.48 * S, L.bellyY + 0.64 * S, L.bellyY + 0.72 * S, L.bodyHalfW * 0.14);

    const hullPath = [
        [0, 0, L.cargoBayZ],
        [0, 0, -L.halfL * 0.32],
        [0, 0, L.halfL * 0.34],
        [0, 0, L.halfL * 0.62],
        [0, 0, L.halfL * 0.85],
        [0, 0, L.halfL * 0.98]
    ];
    const hullGeo = makeLoftSurface(hullPath, [
        { t: 0.0, profile: sRearBay },
        { t: 0.22, profile: sAftMid },
        { t: 0.62, profile: sFwdMid },
        { t: 0.78, profile: sCockpit },
        { t: 0.92, profile: sNoseMid },
        { t: 1.0, profile: sNoseTip }
    ], { tubularSeg: lodSeg(22, 12), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const hullMesh = markNamedPart(makeMesh('heli_main_fuselage', hullGeo, matBody));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.25 * S, 0.06 * S], [0.20 * S, 0.18 * S], [0.10 * S, 0.26 * S], [0, 0.29 * S]
    ], lodSeg(14, 10));
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = makeMesh('nose_radome', radomeGeo, matTrim);
    radome.position.set(0, L.bellyY + 0.54 * S, L.halfL * 0.94);
    fuselagePivot.add(radome);
    radomeGeo.dispose();

    const cockpitDeck = makeMesh('cockpit_brow_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.76, 0.14 * S, 0.66 * S, 0.03 * S, 2, 2.4)), matSecondary);
    cockpitDeck.position.set(0, L.roofY - 0.14 * S, L.halfL * 0.56);
    cockpitDeck.rotation.x = 0.24;
    fuselagePivot.add(cockpitDeck);

    const cockpitTub = makeMesh('cockpit_interior_tub', makeRoundedBox(L.bodyW * 0.74, 0.42 * S, 0.74 * S, 0.02 * S, 1, 2.6), matInterior);
    cockpitTub.position.set(0, L.bellyY + 0.68 * S, L.halfL * 0.66);
    fuselagePivot.add(cockpitTub);

    const dashPanel = makeMesh('cockpit_dash_console', makeRoundedBox(L.bodyW * 0.66, 0.22 * S, 0.22 * S, 0.02 * S, 1, 2.6), matTrim);
    dashPanel.position.set(0, L.bellyY + 0.84 * S, L.halfL * 0.78);
    fuselagePivot.add(dashPanel);
    mountSurfaceDecal('decal_cockpit_hud', dashPanel, decalHudMat, [0.88 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.005 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBack = makeMesh(`pilot_seat_${tag}`, makeRoundedBox(0.32 * S, 0.44 * S, 0.12 * S, 0.025 * S, 2, 2.4), matTrim);
        seatBack.position.set(sgn * 0.34 * S, L.bellyY + 0.92 * S, L.halfL * 0.56);
        seatBack.rotation.x = -0.14;
        const stick = makeMesh(`cyclic_stick_${tag}`, makeTaperedTube([[0, 0, 0], [0, 0.24 * S, -0.05 * S]], [0.022 * S, 0.018 * S], 6, 6), matDarkMetal);
        stick.position.set(sgn * 0.34 * S, L.bellyY + 0.72 * S, L.halfL * 0.68);
        fuselagePivot.add(seatBack, stick);
    }

    const windscreen = makeMesh('cockpit_windscreen_glass', makeRoundedBox(L.bodyW * 0.72, 0.50 * S, 0.04 * S, 0.015 * S, 2, 2.6), matGlass, false);
    windscreen.position.set(0, L.bellyY + 1.06 * S, L.halfL * 0.78);
    windscreen.rotation.x = -0.58;
    const centerMullion = makeMesh('cockpit_center_mullion', makeRoundedBox(0.065 * S, 0.54 * S, 0.07 * S, 0.012 * S, 1, 2.6), matTrim);
    centerMullion.position.set(0, L.bellyY + 1.06 * S, L.halfL * 0.79);
    centerMullion.rotation.x = -0.58;
    fuselagePivot.add(windscreen, centerMullion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const aPillar = makeMesh(`cockpit_pillar_${tag}`, makeRoundedBox(0.075 * S, 0.54 * S, 0.075 * S, 0.014 * S, 1, 2.6), matTrim);
        aPillar.position.set(sgn * L.bodyHalfW * 0.74, L.bellyY + 1.04 * S, L.halfL * 0.75);
        aPillar.rotation.set(-0.56, sgn * 0.24, 0);
        const sideGlass = makeMesh(`cockpit_side_glass_${tag}`, makeRoundedBox(0.04 * S, 0.44 * S, 0.56 * S, 0.012 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * L.bodyHalfW * 0.84, L.bellyY + 0.98 * S, L.halfL * 0.61);
        sideGlass.rotation.y = sgn * 0.22;
        const chinGlass = makeMesh(`cockpit_chin_glass_${tag}`, makeRoundedBox(0.28 * S, 0.16 * S, 0.035 * S, 0.010 * S, 1, 2.6), matGlass, false);
        chinGlass.position.set(sgn * 0.34 * S, L.bellyY + 0.44 * S, L.halfL * 0.88);
        chinGlass.rotation.x = 0.52;
        fuselagePivot.add(aPillar, sideGlass, chinGlass);
    }

    const cargoBayWall = markNamedPart(makeMesh('rear_cargo_bay_recess', makeRecessedPanel(
        L.bodyW * 0.82, 1.04 * S, 0.62 * S, 0.12 * S, 0.50 * S, 0.016 * S, { upAxis: '-z' }
    ), matInterior));
    cargoBayWall.position.set(0, L.rampHingeY + 0.48 * S, L.cargoBayZ - 0.18 * S);
    fuselagePivot.add(cargoBayWall);

    const cargoLamp = makeMesh('cargo_bay_work_lamp', makeRoundedBox(0.46 * S, 0.06 * S, 0.10 * S, 0.014 * S, 1, 2.6), matCabinLamp, false);
    cargoLamp.position.set(0, L.rampHingeY + 0.92 * S, L.cargoBayZ - 0.12 * S);
    fuselagePivot.add(cargoLamp);

    const rearBoomHood = makeMesh('rear_tail_boom_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.46 * S, 0.86 * S, 0.05 * S, 2, 2.3)), matBody);
    rearBoomHood.position.set(0, L.roofY - 0.14 * S, L.cargoBayZ - 0.28 * S);
    fuselagePivot.add(rearBoomHood);

    const cargoRampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.rampHingeY, L.cargoBayZ - 0.44 * S], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const cargoRampOffset = makeOffsetGroup(cargoRampPivot, 'cargo_ramp_offset', { rot: [-openAmount * 1.18, 0, 0] });
    const rampSlab = markNamedPart(makeMesh('cargo_ramp_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.rampLen, 0.10 * S, 0.02 * S, 2, 2.5)), matSecondary));
    rampSlab.position.set(0, L.rampLen * 0.5, 0);
    cargoRampOffset.add(rampSlab);

    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`ramp_tread_rib_${i}`, makeRoundedBox(L.bodyW * 0.62, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.6), matDarkMetal);
        rib.position.set(0, (0.18 + i * 0.22) * L.rampLen, 0.052 * S);
        cargoRampOffset.add(rib);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`ramp_guard_rail_${tag}`, makeRoundedBox(0.055 * S, L.rampLen * 0.90, 0.14 * S, 0.012 * S, 1, 2.6), matTrim);
        rail.position.set(sgn * L.bodyHalfW * 0.68, L.rampLen * 0.48, 0.03 * S);
        cargoRampOffset.add(rail);
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            fuselagePivot, [sgn * L.bodyHalfW * 0.64, L.rampHingeY + 0.88 * S, L.cargoBayZ - 0.34 * S],
            cargoRampOffset, [sgn * L.bodyHalfW * 0.62, L.rampLen * 0.56, 0.04 * S],
            [0.028 * S, 0.016 * S],
            { cylinder: matDarkMetal, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    const dorsalSpineGeo = makeLoftSurface([
        [0, L.roofY - 0.02 * S, L.rearHubZ + 0.18 * S],
        [0, L.roofY + 0.02 * S, 0],
        [0, L.roofY - 0.02 * S, L.frontHubZ - 0.16 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.38 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.34 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.36 * S }
    ], { tubularSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const dorsalSpine = markNamedPart(makeMesh('dorsal_transmission_spine', dorsalSpineGeo, matSecondary));
    fuselagePivot.add(dorsalSpine);
    dorsalSpineGeo.dispose();
    mountSurfaceDecal('decal_top_livery', dorsalSpine, decalTopMat, [0.56 * S, 1.35 * S], { face: '+y', surfaceOffset: 0.008 * S, conformToSurface: 'auto' });

    const frontPylon = markNamedPart(makeMesh('front_rotor_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.56 * S, 0.92 * S, 0.08 * S, 2, 2.3, 0.78)), matSecondary));
    frontPylon.position.set(0, L.roofY + 0.16 * S, L.frontHubZ);
    const rearPylon = markNamedPart(makeMesh('rear_rotor_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 1.12 * S, 1.18 * S, 0.09 * S, 2, 2.3, 0.72)), matBody));
    rearPylon.position.set(0, L.roofY + 0.44 * S, L.rearHubZ);
    const rearBeacon = makeMesh('rear_pylon_beacon', makeRoundedBox(0.12 * S, 0.10 * S, 0.12 * S, 0.03 * S, 2, 2.4), matNavRed, false);
    rearBeacon.position.set(0, L.roofY + 0.94 * S, L.rearHubZ - 0.44 * S);
    fuselagePivot.add(frontPylon, rearPylon, rearBeacon);

    const turbineGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.27 * S, 0.14 * S], [0.30 * S, 0.46 * S],
        [0.29 * S, 1.02 * S], [0.24 * S, 1.24 * S], [0.18 * S, 1.32 * S], [0, 1.32 * S]
    ], lodSeg(14, 10));
    turbineGeo.rotateX(Math.PI * 0.5);
    const intakeConeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.10 * S], [0, 0.16 * S]
    ], 10);
    intakeConeGeo.rotateX(Math.PI * 0.5);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * (L.bodyHalfW + 0.10 * S);
        const ty = L.roofY - 0.14 * S;
        const tz = L.rearHubZ + 0.12 * S;
        const nacelle = markNamedPart(makeMesh(`turbine_nacelle_${tag}`, turbineGeo, matSecondary));
        nacelle.position.set(tx, ty, tz - 0.64 * S);
        const intake = makeMesh(`turbine_intake_${tag}`, intakeConeGeo, matDarkMetal);
        intake.position.set(tx, ty, tz + 0.64 * S);
        const exhaustCore = makeMesh(`turbine_exhaust_core_${tag}`, makeRoundedBox(0.24 * S, 0.24 * S, 0.08 * S, 0.08 * S, 2, 2.4), matThruster, false);
        exhaustCore.position.set(tx, ty, tz - 0.66 * S);
        makeStrutBetween(`turbine_mount_${tag}`, [sgn * L.bodyHalfW * 0.68, ty - 0.04 * S, tz], [tx, ty, tz], 0.09 * S, matDarkMetal, { parent: fuselagePivot, embed: 0.04 * S });
        fuselagePivot.add(nacelle, intake, exhaustCore);
        addSocket(`thruster_fx_${idx + 1}`, fuselagePivot, [tx, ty, tz - 0.72 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    turbineGeo.dispose();
    intakeConeGeo.dispose();

    const sponsonLen = L.len * 0.56;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.bodyHalfW + 0.14 * S);
        const sy = L.bellyY + 0.26 * S;
        const sponson = markNamedPart(makeMesh(`fuel_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW, L.sponsonH, sponsonLen, 0.08 * S, 2, 2.3)), matSecondary));
        sponson.position.set(sx, sy, -L.halfL * 0.04);
        const intakeVent = makeMesh(`sponson_vent_${tag}`, makeRecessedPanel(
            0.09 * S, 0.24 * S, 0.52 * S, 0.026 * S, 0.05 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }
        ), matTrim);
        intakeVent.position.set(sx + sgn * (L.sponsonW * 0.5 - 0.02 * S), sy + 0.06 * S, L.halfL * 0.16);
        const navLamp = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.12 * S, 0.02 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navLamp.position.set(sx + sgn * (L.sponsonW * 0.52), sy + 0.14 * S, sponsonLen * 0.44 - L.halfL * 0.04);
        fuselagePivot.add(sponson, intakeVent, navLamp);

        mountSurfaceDecal(`decal_side_${tag}`, sponson, decalSideMat, [1.55 * S, 0.38 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [0, -0.02 * S]
        });

        for (let w = 0; w < 4; w++) {
            const wz = -L.halfL * 0.28 + w * (L.len * 0.125);
            if (sgn > 0 && w === 3) continue;
            const winFrame = makeMesh(`cabin_win_frame_${tag}_${w}`, makeRoundedBox(0.05 * S, 0.30 * S, 0.36 * S, 0.03 * S, 2, 2.4), matTrim);
            winFrame.position.set(sgn * (L.bodyHalfW - 0.004 * S), L.bellyY + 0.88 * S, wz);
            const winGlass = makeMesh(`cabin_win_glass_${tag}_${w}`, makeRoundedBox(0.026 * S, 0.22 * S, 0.28 * S, 0.02 * S, 1, 2.6), matGlass, false);
            winGlass.position.set(sgn * (L.bodyHalfW + 0.016 * S), L.bellyY + 0.88 * S, wz);
            fuselagePivot.add(winFrame, winGlass);
        }
    }

    const doorJamb = makeMesh('crew_door_jamb_l', makeRecessedPanel(
        0.16 * S, 0.92 * S, 0.68 * S, 0.05 * S, 0.12 * S, 0.012 * S, { upAxis: '+x' }
    ), matInterior);
    doorJamb.position.set(L.bodyHalfW - 0.04 * S, L.bellyY + 0.72 * S, L.doorZ);
    fuselagePivot.add(doorJamb);

    const crewDoorPivot = markNamedPart(mountPivotAtLocal('crew_door_l_pivot', fuselagePivot, [L.bodyHalfW + 0.045 * S, L.bellyY + 0.72 * S, L.doorZ], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.66 * S, 0] }, defaultOpenRatio: openAmount
    }));
    const crewDoorOffset = makeOffsetGroup(crewDoorPivot, 'crew_door_l_offset', { pos: [0, 0, -openAmount * 0.60 * S] });
    const crewDoorPanel = makeMesh('crew_door_panel_l', bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.88 * S, 0.66 * S, 0.02 * S, 2, 2.4)), matBody);
    const crewDoorGlass = makeMesh('crew_door_glass_l', makeRoundedBox(0.03 * S, 0.28 * S, 0.34 * S, 0.02 * S, 1, 2.6), matGlass, false);
    crewDoorGlass.position.set(0.032 * S, 0.16 * S, 0);
    const crewDoorRail = makeMesh('crew_door_track_rail', makeRoundedBox(0.05 * S, 0.05 * S, 1.38 * S, 0.01 * S, 1, 2.6), matDarkMetal);
    crewDoorRail.position.set(L.bodyHalfW + 0.02 * S, L.bellyY + 1.18 * S, L.doorZ - 0.32 * S);
    crewDoorOffset.add(crewDoorPanel, crewDoorGlass);
    fuselagePivot.add(crewDoorRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spotBezel = makeMesh(`nose_spot_bezel_${tag}`, makeRoundedBox(0.18 * S, 0.12 * S, 0.12 * S, 0.025 * S, 1, 2.6), matTrim);
        spotBezel.position.set(sgn * 0.30 * S, L.bellyY + 0.22 * S, L.halfL * 0.84);
        const spotLens = makeMesh(`nose_spot_lens_${tag}`, makeRoundedBox(0.13 * S, 0.08 * S, 0.04 * S, 0.015 * S, 1, 2.6), matSpotlight, false);
        spotLens.position.set(sgn * 0.30 * S, L.bellyY + 0.22 * S, L.halfL * 0.84 + 0.06 * S);
        fuselagePivot.add(spotBezel, spotLens);
    }

    const whipAntenna = makeMesh('comms_whip_antenna', makeTaperedTube([
        [0, 0, 0], [-0.04 * S, 0.36 * S, -0.22 * S], [-0.06 * S, 0.62 * S, -0.52 * S]
    ], [0.022 * S, 0.014 * S, 0.008 * S], 8, 6), matDarkMetal);
    whipAntenna.position.set(-0.24 * S, L.roofY + 0.16 * S, -0.10 * S);
    const pitotTube = makeMesh('nose_pitot_probe', makeTaperedTube([[0, 0, 0], [0, 0, 0.34 * S]], [0.018 * S, 0.009 * S], 6, 6), matChrome);
    pitotTube.position.set(0.32 * S, L.bellyY + 0.56 * S, L.halfL * 0.90);
    fuselagePivot.add(whipAntenna, pitotTube);

    if (hasHeavyKit) {
        const winchHost = makeGroup('rescue_winch_assembly');
        winchHost.position.set(-L.bodyHalfW - 0.04 * S, L.roofY - 0.28 * S, L.doorZ);
        const winchArm = makeMesh('winch_gantry_arm', makeTaperedTube([
            [0.06 * S, 0, 0], [-0.28 * S, 0.12 * S, 0], [-0.46 * S, 0.06 * S, 0]
        ], [0.055 * S, 0.042 * S, 0.036 * S], 8, 8), matDarkMetal);
        const drumGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.085 * S, 0.05 * S],
            [0.085 * S, 0.18 * S], [0.11 * S, 0.19 * S], [0.11 * S, 0.23 * S], [0, 0.23 * S]
        ], 12);
        drumGeo.rotateX(Math.PI * 0.5);
        const winchDrum = makeMesh('winch_motor_drum', drumGeo, matStripe);
        winchDrum.position.set(-0.36 * S, 0.04 * S, -0.115 * S);
        const winchHook = makeMesh('winch_cable_hook', makeRoundedBox(0.06 * S, 0.16 * S, 0.06 * S, 0.016 * S, 1, 2.6), matChrome);
        winchHook.position.set(-0.46 * S, -0.06 * S, 0);
        winchHost.add(winchArm, winchDrum, winchHook);
        fuselagePivot.add(winchHost);
        drumGeo.dispose();

        const podGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0.14 * S], [0.19 * S, 0.36 * S], [0.19 * S, 1.48 * S],
            [0.12 * S, 1.72 * S], [0, 1.86 * S]
        ], lodSeg(12, 8));
        podGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.sponsonHalfW + 0.34 * S);
            const py = L.bellyY + 0.30 * S;
            const pod = markNamedPart(makeMesh(`aux_fuel_pod_${tag}`, podGeo, matBody));
            pod.position.set(px, py, -0.96 * S);
            const podBand = makeMesh(`aux_pod_band_${tag}`, makeRoundedBox(0.40 * S, 0.40 * S, 0.14 * S, 0.12 * S, 2, 2.4), matStripe);
            podBand.position.set(px, py, -0.04 * S);
            makeStrutBetween(`aux_pod_pylon_f_${tag}`, [sgn * L.sponsonHalfW, py + 0.04 * S, 0.32 * S], [px, py, 0.32 * S], 0.045 * S, matDarkMetal, { parent: fuselagePivot, embed: 0.04 * S });
            makeStrutBetween(`aux_pod_pylon_r_${tag}`, [sgn * L.sponsonHalfW, py + 0.04 * S, -0.40 * S], [px, py, -0.40 * S], 0.045 * S, matDarkMetal, { parent: fuselagePivot, embed: 0.04 * S });
            fuselagePivot.add(pod, podBand);
        }
        podGeo.dispose();

        const flirPivot = markNamedPart(mountPivotAtLocal('sensor_turret_pivot', fuselagePivot, [0, L.bellyY + 0.14 * S, L.halfL * 0.72], {
            role: 'sensor_turret', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
        }));
        const flirMount = makeMesh('flir_mount_neck', makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.03 * S, 1, 2.6), matDarkMetal);
        flirMount.position.set(0, 0.06 * S, 0);
        const flirBall = makeMesh('flir_sensor_ball', makeRoundedBox(0.26 * S, 0.24 * S, 0.26 * S, 0.09 * S, 2, 2.4), matTrim);
        flirBall.position.set(0, -0.08 * S, 0);
        const flirLens = makeMesh('flir_optic_lens', makeRoundedBox(0.12 * S, 0.10 * S, 0.04 * S, 0.03 * S, 2, 2.4), matGlass, false);
        flirLens.position.set(0, -0.08 * S, 0.13 * S);
        flirPivot.add(flirMount, flirBall, flirLens);
    }

    const hubGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.16 * S], [0.24 * S, 0.22 * S],
        [0.24 * S, 0.34 * S], [0.16 * S, 0.42 * S], [0, 0.46 * S]
    ], lodSeg(14, 10));
    const bladeGeo = makeLoftSurface([
        [0.20 * S, 0, 0],
        [L.rRotor * 0.45, -0.02 * S, 0],
        [L.rRotor, -0.05 * S, 0]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.24 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.045 * S, chord: 0.23 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.20 * S }
    ], { tubularSeg: lodSeg(10, 6), normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });

    const rotorDefs = [
        { name: 'rotor_front', y: L.frontHubY, z: L.frontHubZ, rpm: 180, phaseRad: 0.0, mastBotY: L.roofY + 0.34 * S },
        { name: 'rotor_rear', y: L.rearHubY, z: L.rearHubZ, rpm: -180, phaseRad: Math.PI / 3, mastBotY: L.roofY + 0.82 * S }
    ];
    for (const rd of rotorDefs) {
        makeStrutBetween(`${rd.name}_mast_shaft`, [0, rd.mastBotY, rd.z], [0, rd.y + 0.06 * S, rd.z], 0.11 * S, matDarkMetal, { parent: fuselagePivot, embed: 0.04 * S });
        const rPivot = markNamedPart(mountPivotAtLocal(`${rd.name}_pivot`, fuselagePivot, [0, rd.y, rd.z], {
            role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: rd.rpm, spinAxis: 'y' }
        }));
        const rHost = rd.phaseRad !== 0 ? makeOffsetGroup(rPivot, `${rd.name}_phase_offset`, { rot: [0, rd.phaseRad, 0] }) : rPivot;
        const hubMesh = makeMesh(`${rd.name}_hub`, hubGeo, matDarkMetal);
        hubMesh.position.set(0, -0.14 * S, 0);
        rHost.add(hubMesh);

        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const bArm = makeGroup(`${rd.name}_blade_grp_${b}`);
            bArm.rotation.y = ang;
            const cuff = makeMesh(`${rd.name}_cuff_${b}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.12 * S, 0.02 * S, 1, 2.6), matMetal);
            cuff.position.set(0.18 * S, 0.08 * S, 0);
            const blade = makeMesh(`${rd.name}_blade_${b}`, bladeGeo, matTrim);
            blade.position.set(0, 0.08 * S, 0);
            const tipStripe = makeMesh(`${rd.name}_tip_${b}`, makeRoundedBox(0.22 * S, 0.042 * S, 0.21 * S, 0.01 * S, 1, 2.6), matStripe);
            tipStripe.position.set(L.rRotor - 0.14 * S, 0.032 * S, 0);
            bArm.add(cuff, blade, tipStripe);
            rHost.add(bArm);
        }
    }
    hubGeo.dispose();
    bladeGeo.dispose();

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wx = sgn * L.trackHalfW;
            const innerAxleX = wx - sgn * (L.tireW * 0.52);
            const hipX = sgn * (L.bodyHalfW + 0.06 * S);
            const hipY = L.bellyY + 0.16 * S;

            makeStrutBetween(`gear_oleo_${axleTag}${side}`, [hipX, hipY, zPos], [innerAxleX, L.rWheel, zPos], [0.048 * S, 0.036 * S], matMetal, { parent: fuselagePivot, embed: 0.03 * S });
            makeStrutBetween(`gear_brace_${axleTag}${side}`, [sgn * L.bodyHalfW * 0.72, L.bellyY + 0.04 * S, zPos - 0.24 * S], [innerAxleX, L.rWheel + 0.04 * S, zPos], 0.028 * S, matDarkMetal, { parent: fuselagePivot, embed: 0.03 * S });
            makeStrutBetween(`gear_axle_${axleTag}${side}`, [innerAxleX, L.rWheel, zPos], [wx, L.rWheel, zPos], 0.036 * S, matChrome, { parent: fuselagePivot, embed: 0.02 * S });

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, fuselagePivot, [wx, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper });
        }
    }

    addSocket('driver_seat', fuselagePivot, [0.34 * S, L.bellyY + 0.74 * S, L.halfL * 0.58], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.rampHingeY + 0.10 * S, L.cargoBayZ - 0.08 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_heli_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.bellyY + L.roofY) * 0.5, 0],
        halfExtents: [L.sponsonHalfW + (hasHeavyKit ? 0.36 * S : 0.04 * S), (L.roofY - L.bellyY) * 0.52, L.halfL * 0.98],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_rotor_front', type: 'box', parentNode: fuselagePivot,
        center: [0, L.frontHubY + 0.06 * S, L.frontHubZ],
        halfExtents: [L.rRotor, 0.14 * S, L.rRotor],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_rotor_rear', type: 'box', parentNode: fuselagePivot,
        center: [0, L.rearHubY + 0.06 * S, L.rearHubZ],
        halfExtents: [L.rRotor, 0.14 * S, L.rRotor],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_cargo_ramp', type: 'box', parentNode: cargoRampOffset,
        center: [0, L.rampLen * 0.5, 0],
        halfExtents: [L.bodyHalfW * 0.72, L.rampLen * 0.5, 0.08 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number((L.rRotor * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}