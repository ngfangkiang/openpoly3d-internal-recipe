// Asset: candy_shell_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Glossy candy-coated hero stylized coupe with icing trim, openable doors, donut-alloy wheels, and optional airfoil candy spoiler.
export const meta = {
    id: 'candy_shell_car',
    name: 'Candy Shell Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'candy', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_glaze', options: ['strawberry_glaze', 'mint_cream', 'blueberry_pop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.92, min: 3.6, max: 4.24, step: 0.16 },
        hasCandySpoiler: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Glaze', values: { colorway: 'strawberry_glaze', accentColor: '', chassisLength: 3.92, hasCandySpoiler: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Compact', values: { colorway: 'mint_cream', accentColor: '', chassisLength: 3.6, hasCandySpoiler: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Sugar GT Open', values: { colorway: 'strawberry_glaze', accentColor: '#FFD166', chassisLength: 4.24, hasCandySpoiler: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Blueberry Night Glow', values: { colorway: 'blueberry_pop', accentColor: '#00E5FF', chassisLength: 3.92, hasCandySpoiler: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Roadster Open', values: { colorway: 'mint_cream', accentColor: '#FF5D8F', chassisLength: 4.08, hasCandySpoiler: true, openAmount: 0.5, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['candy_wafer_racetrack', 'peppermint_pit_stop', 'sugar_cone_driver', 'gummy_turbo_scooter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_glaze', 'mint_cream', 'blueberry_pop'], 'strawberry_glaze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.6, 4.24, 3.92);
    const hasCandySpoiler = options.hasCandySpoiler !== undefined ? Boolean(options.hasCandySpoiler) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasCandySpoiler, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_glaze: { body: '#F25C78', icing: '#FFF6E5', swirl: '#FF8FA3', trim: '#3B2824', rim: '#F2C97D', caliper: '#FF3B6B', light: '#FFE599' },
        mint_cream: { body: '#4CC9A6', icing: '#FFF8EC', swirl: '#FF7AA2', trim: '#2B3038', rim: '#E6EEF5', caliper: '#FF5D8F', light: '#A8FFF0' },
        blueberry_pop: { body: '#4361EE', icing: '#F4F8FF', swirl: '#FF66B3', trim: '#23263A', rim: '#D4A24C', caliper: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_glaze;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.88 * S,
        roofY: 1.60 * S,
        rWheel: 0.40 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.26 * S,
        rearDeckZ: -chassisLength * 0.43 * S,
        hasCandySpoiler
    });

    const matBody = makeMat('mat_candy_body', 'primary_surface', { color: pal.body, roughness: 0.16, metalness: 0.10, hdrClearcoat: 0.92, clearcoatRoughness: 0.08 });
    const matIcing = makeMat('mat_candy_icing', 'secondary_trim', { color: pal.icing, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.35 });
    const matSwirl = makeMat('mat_candy_swirl', 'cloth_accent', { color: pal.swirl, roughness: 0.20, metalness: 0.08, hdrClearcoat: 0.85 });
    const matTrim = makeMat('mat_candy_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'rubber' });
    const matTire = makeMat('mat_candy_tire', 'secondary_trim', { color: '#222028', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_candy_rim', 'metal_hardware', { color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_candy_rotor', 'metal_hardware', { color: '#78808C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_candy_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.24, metalness: 0.18, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_candy_chrome', 'metal_hardware', { color: '#E8DFD0', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlass = makeMat('mat_candy_glass', 'glass_clear', { color: '#A5E3FA', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_candy_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_candy_taillight', 'emissive_core', {
        color: '#FF2A55', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A55', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A55', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A55', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHoodMat = makeCanvasDecal('mat_candy_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.34, 0, w * 0.11, h);
        ctx.fillRect(w * 0.55, 0, w * 0.11, h);
        const sprinkles = [
            [0.24, 0.26, '#FFD166', 0.4], [0.76, 0.32, '#06D6A0', -0.5],
            [0.28, 0.70, '#72EFDD', -0.3], [0.74, 0.68, '#FFBE0B', 0.6],
            [0.50, 0.48, '#FF5D8F', 0.2], [0.20, 0.50, '#FFF6E5', 0.8],
            [0.80, 0.52, '#FF8FA3', -0.7]
        ];
        for (const [sx, sy, col, rot] of sprinkles) {
            ctx.save();
            ctx.translate(w * sx, h * sy);
            ctx.rotate(rot);
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.roundRect(-w * 0.038, -h * 0.015, w * 0.076, h * 0.03, h * 0.015);
            ctx.fill();
            ctx.restore();
        }
    }, { width: 512, height: 512, roughness: 0.22, metalness: 0.06, transparent: true });

    const decalRoofMat = makeCanvasDecal('mat_candy_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FF5D8F';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3B2824';
        ctx.font = `bold ${Math.round(w * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.53, w * 0.58);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.04, transparent: true, clipCircle: true });

    const decalPlateMat = makeCanvasDecal('mat_candy_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FF5D8F';
        ctx.lineWidth = h * 0.12;
        ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
        ctx.fillStyle = '#3B2824';
        ctx.font = `bold ${Math.round(h * 0.46)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUGAR-07', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_glaze;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_candy_body) matByName.mat_candy_body.color.set(p.body);
        if (matByName.mat_candy_icing) matByName.mat_candy_icing.color.set(p.icing);
        if (matByName.mat_candy_swirl) matByName.mat_candy_swirl.color.set(p.swirl);
        if (matByName.mat_candy_trim) matByName.mat_candy_trim.color.set(p.trim);
        if (matByName.mat_candy_rim) matByName.mat_candy_rim.color.set(p.rim);
        if (matByName.mat_candy_caliper) matByName.mat_candy_caliper.color.set(p.caliper);
        if (matByName.mat_candy_light) {
            matByName.mat_candy_light.color.set(lx);
            setDayEmissive(matByName.mat_candy_light, lx, 0.32);
            setNightEmissive(matByName.mat_candy_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S, trunkSlopeDrop: 0.05 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('candy_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_icing_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.075 * S, 0.25 * S, 0.022 * S, 2, 2.4)), matIcing);
    splitter.position.set(0, L.groundClearance + 0.03 * S, L.length * 0.5 - 0.035 * S);
    const grille = makeMesh('front_wafer_grille', makeRecessedPanel(L.width * 0.54, 0.22 * S, 0.08 * S, 0.026 * S, 0.044 * S, 0.010 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.5 - 0.008 * S);
    const grilleBar = makeMesh('front_grille_chrome_bar', makeRoundedBox(L.width * 0.46, 0.036 * S, 0.04 * S, 0.014 * S, 2, 2.4), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.5 + 0.018 * S);
    const diffuser = makeMesh('rear_icing_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matIcing);
    diffuser.position.set(0, L.groundClearance + 0.07 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(splitter, grille, grilleBar, diffuser);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.048 * S, 0.025 * S], [0.048 * S, 0.155 * S], [0.036 * S, 0.16 * S], [0, 0.155 * S]
    ], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipe = makeMesh(`exhaust_tip_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.50 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.055 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const skirtLen = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.28;
    const pearlGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.008 * S], [0.022 * S, 0.022 * S], [0, 0.030 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`candy_side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.095 * S, skirtLen, 0.024 * S, 2, 2.4)), matIcing);
        skirt.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.groundClearance + 0.055 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        chassisPivot.add(skirt);
        for (const [idx, frac] of [-0.36, 0, 0.36].entries()) {
            const pearl = makeMesh(`skirt_sugar_pearl_${tag}_${idx}`, pearlGeo, matSwirl);
            pearl.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            pearl.position.set(sgn * (L.width * 0.5 + 0.042 * S), L.groundClearance + 0.055 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5 + frac * skirtLen);
            chassisPivot.add(pearl);
        }
    }
    pearlGeo.dispose();

    const gh = buildVehicleGreenhouse('candy_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.24 * S, rearBotZ: -1.14 * S, rearTopZ: -0.82 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matIcing, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matIcing, interior: matTrim, glass: matGlass, accent: matSwirl });
        buildVehicleSideMirror(side, door, { body: matIcing, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matIcing, body: matBody, hardware: matChrome });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.012 * S), matChrome);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.032 * S, 0.022 * S, 2, 2.4), matLight, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.016 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.14 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.010 * S), matChrome);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.17 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.08 * S, 0.028 * S, 0.018 * S, 2, 2.4), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.17 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const caneCollarGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const caneCollar = makeMesh('candy_cane_collar', caneCollarGeo, matChrome);
    caneCollar.position.set(-0.66 * S, L.beltlineY - 0.055 * S, L.rearDeckZ + 0.14 * S);
    const canePts = [
        [-0.66 * S, L.beltlineY - 0.03 * S, L.rearDeckZ + 0.14 * S],
        [-0.68 * S, L.beltlineY + 0.28 * S, L.rearDeckZ + 0.08 * S],
        [-0.70 * S, L.beltlineY + 0.56 * S, L.rearDeckZ + 0.02 * S],
        [-0.70 * S, L.beltlineY + 0.67 * S, L.rearDeckZ - 0.05 * S],
        [-0.70 * S, L.beltlineY + 0.62 * S, L.rearDeckZ - 0.13 * S]
    ];
    const caneGeo = makeTaperedTube(canePts, [0.020 * S, 0.019 * S, 0.018 * S, 0.017 * S, 0.015 * S], 14, 8, { capEnds: true });
    const caneAntenna = makeMesh('candy_cane_antenna', caneGeo, matIcing);
    chassisPivot.add(caneCollar, caneAntenna);
    caneCollarGeo.dispose();
    caneGeo.dispose();

    if (L.hasCandySpoiler) {
        const spoilerY = L.beltlineY + 0.22 * S;
        const spoilerPts = [
            [-L.width * 0.44, spoilerY, L.rearDeckZ],
            [0, spoilerY + 0.02 * S, L.rearDeckZ - 0.02 * S],
            [L.width * 0.44, spoilerY, L.rearDeckZ]
        ];
        const spoilerStations = [
            { t: 0, profile: 'airfoil', thickness: 0.044 * S, chord: 0.24 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.050 * S, chord: 0.27 * S },
            { t: 1, profile: 'airfoil', thickness: 0.044 * S, chord: 0.24 * S }
        ];
        const spoilerGeo = makeLoftSurface(spoilerPts, spoilerStations, {
            tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        const spoilerWing = markNamedPart(makeMesh('candy_spoiler_wing', spoilerGeo, matSwirl));
        chassisPivot.add(spoilerWing);
        spoilerGeo.dispose();

        const endplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.14 * S, 0.28 * S, 0.012 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `spoiler_pylon_${tag}`,
                [sgn * 0.46 * S, L.beltlineY - 0.06 * S, L.rearDeckZ + 0.04 * S],
                [sgn * 0.46 * S, spoilerY, L.rearDeckZ],
                [0.028 * S, 0.022 * S], matIcing, { embed: 0.022 * S, parent: chassisPivot }
            );
            const ep = makeMesh(`spoiler_endplate_${tag}`, endplateGeo, matIcing);
            ep.position.set(sgn * (L.width * 0.44 + 0.012 * S), spoilerY + 0.01 * S, L.rearDeckZ);
            chassisPivot.add(ep);
        }
        endplateGeo.dispose();

        const swirlCollarGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.15 * S, 0.045 * S], [0, 0.045 * S]], 14);
        const swirlCollar = makeMesh('roof_swirl_collar', swirlCollarGeo, matIcing);
        swirlCollar.position.set(0, L.roofY - 0.012 * S, -0.54 * S);
        const swirlDomeGeo = makeLatheProfile([
            [0, 0], [0.125 * S, 0.01 * S], [0.132 * S, 0.055 * S], [0.095 * S, 0.105 * S], [0.036 * S, 0.142 * S], [0, 0.155 * S]
        ], 16);
        const swirlDome = makeMesh('roof_candy_swirl_crest', swirlDomeGeo, matSwirl);
        swirlDome.position.set(0, L.roofY + 0.02 * S, -0.54 * S);
        chassisPivot.add(swirlCollar, swirlDome);
        swirlCollarGeo.dispose();
        swirlDomeGeo.dispose();
    }

    mountSurfaceDecal('decal_hood_stripe', lowerChassisMesh, decalHoodMat, [L.width * 0.56, L.length * 0.24], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -L.length * 0.30], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_roof_roundel', gh.roofMesh, decalRoofMat, [0.46 * S, 0.46 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.14 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_rear_plate', lowerChassisMesh, decalPlateMat, [0.44 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.045 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matIcing);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0.50 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.50 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_candy_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}